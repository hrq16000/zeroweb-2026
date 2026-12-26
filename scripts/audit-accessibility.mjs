#!/usr/bin/env node
/**
 * Auditoria automática de acessibilidade (axe-core) nas rotas críticas.
 *
 * Falha o CI em violações `serious`/`critical` e reporta as demais.
 * Uso: node scripts/audit-accessibility.mjs [--all]
 */
import { chromium } from "playwright";
import { createRequire } from "node:module";
import { existsSync, mkdirSync, readdirSync, writeFileSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");
const axeSource = readFileSync(axePath, "utf8");

const baseUrl = process.env.E2E_BASE_URL || "http://localhost:8080";
const clients = JSON.parse(readFileSync(resolve(process.cwd(), "src/config/portfolio-clients.json"), "utf8"));
const routes = process.argv.includes("--all")
  ? ["/", "/servicos", "/portfolio", "/funil-geo-intelligence-360", ...clients.map((c) => `/portfolio/${c.slug}`)]
  : ["/", "/servicos", "/funil-geo-intelligence-360"];

const outDir = resolve(process.cwd(), "seo-reports");
mkdirSync(outDir, { recursive: true });

const bundled = chromium.executablePath();
const root = "/opt/ms-playwright";
const installed = existsSync(root)
  ? readdirSync(root)
      .filter((n) => n.startsWith("chromium-") && !n.includes("headless"))
      .map((n) => join(root, n, "chrome-linux", "chrome"))
      .find((p) => existsSync(p))
  : undefined;

const browser = await chromium.launch({
  headless: true,
  executablePath: existsSync(bundled) ? bundled : installed,
});

const report = [];
let blocking = 0;

const cases = routes.flatMap((route) => route === "/"
  ? [1280, 390, 768, 1440].map((width) => ({ route, width }))
  : [{ route, width: 1280 }]);

for (const { route, width } of cases) {
  const height = width === 390 ? 844 : width === 768 ? 1024 : width === 1440 ? 900 : 1200;
  const context = await browser.newContext({ viewport: { width, height } });
  const page = await context.newPage();
  await page.goto(`${baseUrl}${route}?0web_preview=1`, { waitUntil: "domcontentloaded" });
  // Widgets flutuantes entram com fade-in atrasado. Medir contraste no meio da
  // transição gera falso positivo `color-contrast`, então esperamos as
  // animações em curso terminarem antes de rodar o axe.
  await page.waitForTimeout(1500);
  await page
    .evaluate(
      () =>
        Promise.race([
          Promise.allSettled(document.getAnimations().map((a) => a.finished)),
          new Promise((resolve) => setTimeout(resolve, 6000)),
        ]),
    )
    .catch(() => undefined);
  await page.waitForTimeout(500);
  await page.addScriptTag({ content: axeSource });
  const results = await page.evaluate(async () => {
    // @ts-expect-error axe injetado em runtime
    return await window.axe.run(document, {
      runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"] },
    });
  });

  const violations = results.violations.map((v) => ({
    id: v.id,
    impact: v.impact,
    help: v.help,
    nodes: v.nodes.length,
    targets: v.nodes.slice(0, 4).map((n) => n.target.join(" ")),
  }));
  const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
  blocking += serious.length;

  // Explicitly measure the three rail labels, including clipped decorative text.
  // Use browser-resolved colors, not token guesses or an aria-hidden exemption.
  if (route === "/" && await page.locator(".ha-rail").count() === 1) {
    await page.locator(".ha-rail").scrollIntoViewIfNeeded();
    await page.waitForTimeout(500);
  }
  const railContrast = route === "/" ? await page.evaluate(() => {
    const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
    if (!ctx) throw new Error("Canvas unavailable for computed contrast");
    const rgba = (color) => {
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = color;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      return [r / 255, g / 255, b / 255, a / 255];
    };
    const over = (front, back) => {
      const a = front[3] + back[3] * (1 - front[3]);
      return a ? [...front.slice(0, 3).map((v, i) =>
        (v * front[3] + back[i] * back[3] * (1 - front[3])) / a), a] : [0, 0, 0, 0];
    };
    const luminance = (rgb) => rgb.slice(0, 3).map(v =>
      v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
    ).reduce((sum, v, i) => sum + v * [0.2126, 0.7152, 0.0722][i], 0);
    return [1, 3, 5].map((n) => {
      const selector = ".ha-rail-track > span:nth-child(" + n + ")";
      const el = document.querySelector(selector);
      if (!el) return { selector, pass: false, reason: "missing target" };
      const style = getComputedStyle(el);
      let bg = [0, 0, 0, 0];
      // The rail sits over the opaque Home hero background. Fail closed if
      // translucent layers or background images prevent a solid-color proof.
      for (let node = el; node && bg[3] < 1; node = node.parentElement) {
        const s = getComputedStyle(node);
        if (s.backgroundImage !== "none" || Number(s.opacity) !== 1)
          return { selector, pass: false, reason: "non-solid or translucent ancestor" };
        bg = over(bg, rgba(s.backgroundColor));
      }
      if (bg[3] < 1) return { selector, pass: false, reason: "no opaque background" };
      const fg = over(rgba(style.color), bg);
      const a = luminance(fg), b = luminance(bg);
      const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
      const fontSize = parseFloat(style.fontSize);
      const fontWeight = parseInt(style.fontWeight, 10);
      const minimum = fontSize >= 24 || (fontWeight >= 700 && fontSize >= 18.6667) ? 3 : 4.5;
      return { selector, foreground: style.color, background: bg.slice(0, 3).map(v => Math.round(v * 255)),
        fontSize, fontWeight, ratio, minimum, pass: ratio >= minimum };
    });
  }) : [];
  const railFailures = railContrast.filter((item) => !item.pass);
  blocking += railFailures.length;
  report.push({ route, viewport: { width, height }, violations, railContrast });
  console.log(`[a11y] ${route} ${width}px: ${violations.length} violação(ões), ${serious.length} bloqueante(s)`);
  for (const item of railContrast) console.log("[rail-contrast] " + width + "px " + JSON.stringify(item));
  for (const v of violations) {
    console.log(`   - [${v.impact}] ${v.id} (${v.nodes}x): ${v.help}`);
    for (const t of v.targets) console.log(`       ${t}`);
  }

  await context.close();
}

await browser.close();
writeFileSync(join(outDir, "a11y-report.json"), JSON.stringify({ generatedAt: new Date().toISOString(), report }, null, 2));

if (blocking > 0) {
  console.error(`\n[a11y] FAIL — ${blocking} violação(ões) serious/critical`);
  process.exit(1);
}
console.log("\n[a11y] OK — nenhuma violação serious/critical");
