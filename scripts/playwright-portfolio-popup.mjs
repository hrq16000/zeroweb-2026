#!/usr/bin/env node
/**
 * E2E do pop-up de captação da 0WEB em /portfolio/<slug>.
 *
 * Garante, para todos os clientes registrados:
 *  - o pop-up aparece EXATAMENTE UMA VEZ (nunca duplicado pela rota + cliente);
 *  - aparece tanto em visita normal quanto em ambiente com `?preview=1`
 *    (parâmetro genérico não pode silenciar overlays da hospedagem);
 *  - continua silenciado no preview interno (`?0web_preview=1`);
 *  - dispara uma vez por entrada ou recarga e respeita o fechamento durante a leitura;
 *  - captura screenshot do card para verificação visual.
 *
 * Uso: node scripts/playwright-portfolio-popup.mjs
 */
import { chromium } from "playwright";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const baseUrl = process.env.E2E_BASE_URL || "http://localhost:8080";
const shotDir = resolve(process.cwd(), "seo-reports/popup-shots");
mkdirSync(shotDir, { recursive: true });

const clients = JSON.parse(
  readFileSync(resolve(process.cwd(), "src/config/portfolio-clients.json"), "utf8"),
);
// `POPUP_SLUGS=a,b` limita a execução (auditoria pontual); vazio = todos.
const only = (process.env.POPUP_SLUGS || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);
const native = JSON.parse(
  readFileSync(resolve(process.cwd(), "src/config/portfolio-catalog-standalone.json"), "utf8"),
);
const projects = new Set([
  ...clients.map((c) => c.slug),
  ...native.filter((c) => c.live === true && c.indexable === true).map((c) => c.slug),
]);
// Letícia is explicitly authorized as a public editorial preview, without
// collection or contact (manifest publicationException, 03/12). Test its
// real canonical path and enforce absence of capture, not /portfolio/ 404.
const editorialWithoutCapture = new Map([
  ["leticia-reiche", "/portfolio-preview/leticia-reiche"],
]);
for (const [slug, canonical] of editorialWithoutCapture) {
  const entry = native.find((item) => item.slug === slug);
  if (entry?.canonicalPath !== canonical || entry.live !== true || entry.indexable !== true)
    throw Error("Canonical editorial divergente: " + slug);
}
const slugs = [...projects].filter((s) => only.length === 0 || only.includes(s));
const missing = only.filter((slug) => !projects.has(slug));
if (!slugs.length || missing.length)
  throw Error("Escopo de pop-up inválido: " + missing.join(", "));

const bundled = chromium.executablePath();
const root = "/opt/ms-playwright";
const installed = existsSync(root)
  ? readdirSync(root)
      .filter((n) => n.startsWith("chromium-") && !n.includes("headless"))
      .map((n) => join(root, n, "chrome-linux", "chrome"))
      .find((p) => existsSync(p))
  : undefined;

let browser = null;
let browserLaunch = null;

async function getBrowser() {
  // Sessões longas (dezenas de slugs) podem derrubar o Chromium por consumo de
  // memória. Um lançamento compartilhado evita que workers concorrentes criem
  // múltiplas instâncias ao mesmo tempo durante uma recuperação.
  if (browser && browser.isConnected()) return browser;
  if (browserLaunch) return browserLaunch;

  browserLaunch = chromium
    .launch({
      headless: true,
      executablePath: process.env.CHROME_PATH || (existsSync(bundled) ? bundled : installed),
    })
    .then((instance) => {
      browser = instance;
      instance.on("disconnected", () => {
        if (browser === instance) browser = null;
      });
      return instance;
    })
    .finally(() => {
      browserLaunch = null;
    });

  return browserLaunch;
}

function isInfraCrash(error) {
  const msg = error instanceof Error ? error.message : String(error);
  return /browser has been closed|Target closed|browserContext.*closed|Protocol error/i.test(msg);
}

const failures = [];
const CONCURRENCY = Number(process.env.POPUP_CONCURRENCY ?? 6);

/**
 * O gate verifica estado/comportamento, não a precisão do relógio de 10s.
 * Para o catálogo inteiro, timers longos do browser são comprimidos somente
 * no contexto E2E. Isso mantém as mesmas asserções (inclusive regressões que
 * voltariam a agendar o popup), sem multiplicar 10–25s por slug.
 *
 * POPUP_REAL_TIMING=1 restaura os tempos reais para uma auditoria temporal.
 */
const REAL_TIMING = process.env.POPUP_REAL_TIMING === "1";
const TIMER_FLOOR_MS = Number(process.env.POPUP_TEST_TIMER_FLOOR_MS ?? 5000);
const TIMER_CAP_MS = Number(process.env.POPUP_TEST_TIMER_CAP_MS ?? 800);
const APPEAR_WAIT_MS = Number(process.env.POPUP_APPEAR_MS ?? (REAL_TIMING ? 20000 : 6000));
const REAPPEAR_WAIT_MS = Number(process.env.POPUP_REAPPEAR_MS ?? (REAL_TIMING ? 13000 : 2200));
const SILENT_WAIT_MS = Number(process.env.POPUP_SILENT_MS ?? (REAL_TIMING ? 13000 : 2200));

async function installTimerAcceleration(page) {
  if (REAL_TIMING) return;
  await page.addInitScript(
    ({ floorMs, capMs }) => {
      const nativeSetTimeout = window.setTimeout.bind(window);
      window.setTimeout = (handler, timeout, ...args) => {
        const delay =
          typeof timeout === "number" && timeout >= floorMs ? Math.min(timeout, capMs) : timeout;
        return nativeSetTimeout(handler, delay, ...args);
      };
    },
    { floorMs: TIMER_FLOOR_MS, capMs: TIMER_CAP_MS },
  );
}

async function countPopups(url, { expect = 1, waitMs = APPEAR_WAIT_MS } = {}) {
  const active = await getBrowser();
  const context = await active.newContext({ viewport: { width: 1280, height: 1200 } });
  const page = await context.newPage();
  await installTimerAcceleration(page);
  const response = await page.goto(url, { waitUntil: "domcontentloaded" });
  if (!response || response.status() !== 200) {
    await context.close();
    throw Error(`${url}: HTTP ${response?.status() ?? "sem resposta"}`);
  }
  if (expect > 0) {
    // Timer padrão do pop-up é 10s; espera orientada a evento com folga para
    // compilação a frio do dev server.
    await page
      .locator('[data-testid="portfolio-upsell"]')
      .first()
      .waitFor({ state: "visible", timeout: waitMs })
      .catch(() => {});
  } else {
    await page.waitForTimeout(waitMs);
  }
  const count = await page.locator('[data-testid="portfolio-upsell"]').count();
  return { context, page, count };
}

async function checkEditorialWithoutCapture(canonical) {
  const local = [];
  for (const query of ["", "?preview=1", "?0web_preview=1"]) {
    const { context, page, count } = await countPopups(baseUrl + canonical + query, {
      expect: 0,
      waitMs: SILENT_WAIT_MS,
    });
    try {
      if (count !== 0) local.push(`${canonical}${query}: captação institucional não autorizada`);
      if (await page.locator('form, a[href*="wa.me"], a[href*="api.whatsapp.com"]').count())
        local.push(`${canonical}${query}: canal comercial não autorizado`);
      if (!(await page.locator('[data-page-mode="preview-only"]').count()))
        local.push(`${canonical}${query}: marcador editorial ausente`);
      const options = page.locator('[data-page-mode="preview-only"] button[aria-pressed]');
      if (await options.count() !== 2) local.push(`${canonical}${query}: opções editoriais ausentes`);
      else {
        await options.last().click();
        if ((await options.last().getAttribute("aria-pressed")) !== "true")
          local.push(`${canonical}${query}: interação editorial não hidratada`);
        await page.waitForTimeout(SILENT_WAIT_MS);
        if (await page.getByTestId("portfolio-upsell").count())
          local.push(`${canonical}${query}: pop-up após hidratação editorial`);
      }
      const declared = await page.locator('link[rel="canonical"]').getAttribute("href");
      if (!declared || new URL(declared).pathname !== canonical)
        local.push(`${canonical}${query}: canonical editorial inválida`);
    } finally {
      await context.close();
    }
  }
  return local;
}

async function checkSlug(slug) {
  const editorial = editorialWithoutCapture.get(slug);
  if (editorial) return checkEditorialWithoutCapture(editorial);
  const url = `${baseUrl}/portfolio/${slug}`;
  const local = [];

  const { context, page, count } = await countPopups(url);
  if (count !== 1) {
    local.push(`/portfolio/${slug}: esperado 1 pop-up, encontrado ${count}`);
  } else {
    await page
      .locator('[data-testid="portfolio-upsell"]')
      .screenshot({ path: join(shotDir, `${slug}.png`) });
    const popup = page.getByTestId("portfolio-upsell");
    if (slug === "alarmam") {
      // Nenhum dado preenchido ou enviado durante o teste.
      await page.locator('button[data-funnel-client="alarmam"]:visible').first().click();
      const quiz = page.locator('[aria-labelledby="portfolio-cta-quiz-title"]');
      await quiz.waitFor({ state: "visible", timeout: APPEAR_WAIT_MS });
      if (await popup.isVisible()) local.push("Pop-up concorrendo com o questionário");
      await quiz.getByRole("button", { name: "Fechar mini questionário" }).click();
      await popup.waitFor({ state: "visible", timeout: APPEAR_WAIT_MS });
    }
    await page.evaluate(() =>
      window.scrollTo({ top: document.body.scrollHeight, behavior: "instant" }),
    );
    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
    if (!(await popup.isVisible())) local.push(`${slug}: o rodapé fechou o pop-up`);
    else {
      await popup.locator("button").first().click();
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(REAPPEAR_WAIT_MS);
      if (await popup.count()) local.push(`${slug}: repetição na mesma leitura`);
    }
    await page.reload({ waitUntil: "domcontentloaded" });
    await popup
      .first()
      .waitFor({ state: "visible", timeout: APPEAR_WAIT_MS })
      .catch(() => {});
    if ((await popup.count()) !== 1 || !(await popup.first().isVisible()))
      local.push(`${slug}: esperado um pop-up visível após recarga`);
  }
  await context.close();

  // Ambiente de preview externo (?preview=1) NÃO pode silenciar o pop-up.
  const previewRun = await countPopups(`${url}?preview=1`);
  if (previewRun.count !== 1) {
    local.push(`/portfolio/${slug}?preview=1: esperado 1 pop-up, encontrado ${previewRun.count}`);
  }
  await previewRun.context.close();

  // Preview interno da 0WEB continua silencioso.
  const internal = await countPopups(`${url}?0web_preview=1`, {
    expect: 0,
    waitMs: SILENT_WAIT_MS,
  });
  if (internal.count !== 0) {
    local.push(`/portfolio/${slug}?0web_preview=1: overlay deveria estar silenciado`);
  }
  await internal.context.close();
  return local;
}

async function runSlug(slug) {
  let result = null;
  for (let attempt = 1; attempt <= 2 && result === null; attempt += 1) {
    try {
      result = await checkSlug(slug);
    } catch (error) {
      if (isInfraCrash(error) && attempt === 1) {
        // Não fecha o browser compartilhado aqui: outro worker pode estar usando
        // contextos válidos. Se a instância inteira caiu, `disconnected` limpa a
        // referência e `getBrowser()` relança de forma sincronizada no retry.
        if (browser && !browser.isConnected()) browser = null;
        await new Promise((resolveRetry) => setTimeout(resolveRetry, 250));
        continue;
      }
      result = [`/portfolio/${slug}: ${error instanceof Error ? error.message : String(error)}`];
    }
  }
  const local = result ?? [`/portfolio/${slug}: falha desconhecida`];
  failures.push(...local);
  const canonical = editorialWithoutCapture.get(slug) ?? `/portfolio/${slug}`;
  if (local.length === 0) console.log(`[popup] ${canonical} OK${editorialWithoutCapture.has(slug) ? " — editorial sem captação" : ""}`);
  else console.error(`[popup] ${canonical} FALHOU`);
}

// O catálogo continua sendo verificado por slug em contextos isolados e
// paralelos. Por padrão, apenas os timers longos do browser são comprimidos no
// E2E; use POPUP_REAL_TIMING=1 quando o objetivo for auditar o atraso temporal.
const queue = [...slugs];
const workers = Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
  for (let slug = queue.shift(); slug; slug = queue.shift()) {
    await runSlug(slug);
  }
});
await Promise.all(workers);

if (browser) await browser.close();

if (failures.length) {
  console.error(`\n[popup] FAIL — ${failures.length} problema(s)`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`\n[popup] OK — ${slugs.length} site(s) auditado(s): pop-up único nas rotas de portfólio; exceção editorial sem captação`);
