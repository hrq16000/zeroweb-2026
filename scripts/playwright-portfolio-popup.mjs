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

// A renderer that stops responding must fail the gate instead of holding the
// entire catalog until GitHub cancels the job. Keep the original assertions.
const SLUG_DEADLINE_MS = 210_000;
const CLOSE_DEADLINE_MS = 12_000;
async function deadline(label, work, ms) {
  let timer;
  try {
    return await Promise.race([
      Promise.resolve().then(work),
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`${label}: prazo de ${ms}ms excedido`)), ms);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}
function createScope(slug) {
  const contexts = new Set();
  let closed = false;
  let phase = "início";
  const diagnostics = new Set();
  return {
    mark(next) { phase = next; },
    note(event) { diagnostics.add(event); },
    phase: () => phase,
    diagnostics: () => [...diagnostics].join(", "),
    async open(active) {
      if (closed) throw Error(`${slug}: tentativa já encerrada`);
      const context = await active.newContext({ viewport: { width: 1280, height: 1200 } });
      if (closed) {
        await deadline(`${slug}: fechar contexto tardio`, () => context.close(), CLOSE_DEADLINE_MS);
        throw Error(`${slug}: contexto aberto após prazo`);
      }
      contexts.add(context);
      context.setDefaultTimeout(15_000);
      context.setDefaultNavigationTimeout(20_000);
      return context;
    },
    async release(context) {
      await deadline(`${slug}: fechar contexto`, () => context.close(), CLOSE_DEADLINE_MS);
      contexts.delete(context);
    },
    async finish() {
      closed = true;
      const pending = [...contexts];
      const results = await Promise.allSettled(pending.map(context =>
        deadline(`${slug}: limpeza de contexto`, () => context.close(), CLOSE_DEADLINE_MS)
      ));
      contexts.clear();
      if (results.some(result => result.status === "rejected")) {
        throw Error(`${slug}: falha de limpeza de contexto`);
      }
    },
  };
}
const CONCURRENCY = Number(process.env.POPUP_CONCURRENCY ?? 6);

/**
 * Exercise the actual production timers. A global timer monkeypatch also
 * compressed the 5s hydration guard to 800ms, causing false blank-screen
 * recovery while lazy routes were still committing. Never compress application
 * timers or use the QA mode that bypasses the preview/suppression rules.
 * Observe the 10s primary timer and 25s fallback with reasonable CI headroom.
 */
const APPEAR_WAIT_MS = 35_000;
const REAPPEAR_WAIT_MS = 28_000;
const SILENT_WAIT_MS = 28_000;

async function countPopups(url, scope, { expect = 1, waitMs = APPEAR_WAIT_MS } = {}) {
  scope.mark(`abrir ${new URL(url).pathname}${new URL(url).search}`);
  const active = await getBrowser();
  const context = await scope.open(active);
  const page = await context.newPage();
  // Collect only classifications; never log query values, messages or PII.
  page.on("console", message => {
    if (/\[hydration\]|\[hydration-fallback\]/i.test(message.text())) scope.note("console:hydration");
  });
  page.on("pageerror", error => {
    if (/\$_TSR|dehydrated|Invariant failed|dynamically imported module/i.test(String(error?.message || ""))) {
      scope.note("pageerror:hydration");
    } else scope.note("pageerror:other");
  });
  page.on("framenavigated", frame => {
    if (frame !== page.mainFrame()) return;
    try { if (new URL(frame.url()).searchParams.has("__hb")) scope.note("navigation:hydration-retry"); } catch {}
  });
  scope.mark(`navegação ${new URL(url).search || "normal"}`);
  const response = await page.goto(url, { waitUntil: "domcontentloaded" });
  if (!response || response.status() !== 200) {
    await scope.release(context);
    throw Error(`${url}: HTTP ${response?.status() ?? "sem resposta"}`);
  }
  scope.mark(`verificação de pop-up ${new URL(url).search || "normal"}`);
  if (expect > 0) {
    // Wait for the real primary or fallback timer. Never alter runtime clocks.
    await page
      .locator('[data-testid="portfolio-upsell"]')
      .first()
      .waitFor({ state: "visible", timeout: waitMs })
      .catch(() => {});
  } else {
    await page.waitForTimeout(waitMs);
  }
  if (await page.locator("#hydration-fallback").isVisible()) {
    throw Error("fallback de hidratação visível na entrada");
  }
  const count = await page.locator('[data-testid="portfolio-upsell"]').count();
  return { context, page, count };
}

async function checkEditorialWithoutCapture(canonical, scope) {
  const local = [];
  for (const query of ["", "?preview=1", "?0web_preview=1"]) {
    const { context, page, count } = await countPopups(baseUrl + canonical + query, scope, {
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
      await scope.release(context);
    }
  }
  return local;
}

async function checkSlug(slug, scope) {
  const editorial = editorialWithoutCapture.get(slug);
  if (editorial) return checkEditorialWithoutCapture(editorial, scope);
  const url = `${baseUrl}/portfolio/${slug}`;
  const local = [];

  const { context, page, count } = await countPopups(url, scope);
  if (count !== 1) {
    local.push(`/portfolio/${slug}: esperado 1 pop-up, encontrado ${count}`);
  } else {
    scope.mark("captura do pop-up");
    await page
      .locator('[data-testid="portfolio-upsell"]')
      .screenshot({ path: join(shotDir, `${slug}.png`), animations: "disabled", timeout: 15_000 });
    const popup = page.getByTestId("portfolio-upsell");
    if (slug === "alarmam") {
      scope.mark("suspensão pelo funil");
      // Nenhum dado preenchido ou enviado durante o teste.
      await page.locator('button[data-funnel-client="alarmam"]:visible').first().click();
      const quiz = page.locator('[aria-labelledby="portfolio-cta-quiz-title"]');
      await quiz.waitFor({ state: "visible", timeout: APPEAR_WAIT_MS });
      if (await popup.isVisible()) local.push("Pop-up concorrendo com o questionário");
      await quiz.getByRole("button", { name: "Fechar mini questionário" }).click();
      await popup.waitFor({ state: "visible", timeout: APPEAR_WAIT_MS });
    }
    scope.mark("rolagem até o rodapé");
    await page.evaluate(() => {
      const root = document.scrollingElement || document.documentElement;
      window.scrollTo({ top: root.scrollHeight, behavior: "instant" });
    });
    // Do not await rAF in background pages: Chromium can suspend it forever.
    // Confirm real scroll position via bounded polling before checking visibility.
    await page.waitForFunction(() => {
      const root = document.scrollingElement || document.documentElement;
      return Math.abs(root.scrollHeight - root.clientHeight - root.scrollTop) <= 4;
    }, undefined, { polling: 100, timeout: 10_000 });
    await page.waitForTimeout(500);
    if (await page.locator("#hydration-fallback").isVisible()) {
      throw Error("fallback de hidratação visível após rolagem");
    }
    if (!(await popup.isVisible())) local.push(`${slug}: o rodapé fechou o pop-up`);
    else {
      scope.mark("fechamento e retorno ao topo");
      await popup.locator("button").first().click();
      await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
      await page.waitForTimeout(REAPPEAR_WAIT_MS);
      if (await popup.count()) local.push(`${slug}: repetição na mesma leitura`);
    }
    scope.mark("recarga e reaparecimento");
    await page.reload({ waitUntil: "domcontentloaded" });
    await popup
      .first()
      .waitFor({ state: "visible", timeout: APPEAR_WAIT_MS })
      .catch(() => {});
    if (await page.locator("#hydration-fallback").isVisible()) {
      throw Error("fallback de hidratação visível após recarga");
    }
    if ((await popup.count()) !== 1 || !(await popup.first().isVisible()))
      local.push(`${slug}: esperado um pop-up visível após recarga`);
  }
  await scope.release(context);

  // Ambiente de preview externo (?preview=1) NÃO pode silenciar o pop-up.
  const previewRun = await countPopups(`${url}?preview=1`, scope);
  if (previewRun.count !== 1) {
    local.push(`/portfolio/${slug}?preview=1: esperado 1 pop-up, encontrado ${previewRun.count}`);
  }
  await scope.release(previewRun.context);

  // Preview interno da 0WEB continua silencioso.
  const internal = await countPopups(`${url}?0web_preview=1`, scope, {
    expect: 0,
    waitMs: SILENT_WAIT_MS,
  });
  if (internal.count !== 0) {
    local.push(`/portfolio/${slug}?0web_preview=1: overlay deveria estar silenciado`);
  }
  await scope.release(internal.context);
  return local;
}

async function runSlug(slug) {
  let result = null;
  for (let attempt = 1; attempt <= 2 && result === null; attempt += 1) {
    const scope = createScope(slug);
    console.log(`[popup:start] ${slug} tentativa ${attempt}`);
    let caught = null;
    try {
      result = await deadline(`/portfolio/${slug}`, () => checkSlug(slug, scope), SLUG_DEADLINE_MS);
    } catch (error) {
      caught = error;
    }
    try {
      await scope.finish();
    } catch (cleanupError) {
      result = [...(result ?? []), `/portfolio/${slug}: ${cleanupError.message}`];
    }
    if (caught) {
      const error = caught;
      if (result === null && isInfraCrash(error) && attempt === 1) {
        // Não fecha o browser compartilhado aqui: outro worker pode estar usando
        // contextos válidos. Se a instância inteira caiu, `disconnected` limpa a
        // referência e `getBrowser()` relança de forma sincronizada no retry.
        if (browser && !browser.isConnected()) browser = null;
        await new Promise((resolveRetry) => setTimeout(resolveRetry, 250));
        continue;
      }
      result = [...(result ?? []), `/portfolio/${slug} [${scope.phase()}; ${scope.diagnostics() || "sem diagnóstico de hidratação"}]: ${error instanceof Error ? error.message : String(error)}`];
    }
  }
  const local = result ?? [`/portfolio/${slug}: falha desconhecida`];
  failures.push(...local);
  const canonical = editorialWithoutCapture.get(slug) ?? `/portfolio/${slug}`;
  if (local.length === 0) console.log(`[popup] ${canonical} OK${editorialWithoutCapture.has(slug) ? " — editorial sem captação" : ""}`);
  else console.error(`[popup] ${canonical} FALHOU`);
}

// O catálogo continua sendo verificado por slug em contextos isolados e
// paralelos. Temporizadores reais e watchdog preservam todos os fluxos.
const queue = [...slugs];
const workers = Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
  for (let slug = queue.shift(); slug; slug = queue.shift()) {
    await runSlug(slug);
  }
});
await Promise.all(workers);

if (browser) {
  try {
    await deadline("encerramento do Chromium", () => browser.close(), CLOSE_DEADLINE_MS);
  } catch (error) {
    failures.push(error instanceof Error ? error.message : String(error));
  }
}

if (failures.length) {
  console.error(`\n[popup] FAIL — ${failures.length} problema(s)`);
  for (const f of failures) console.error(`  - ${f}`);
  process.exit(1);
}
console.log(`\n[popup] OK — ${slugs.length} site(s) auditado(s): pop-up único nas rotas de portfólio; exceção editorial sem captação`);
