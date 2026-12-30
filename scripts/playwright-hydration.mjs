import { chromium } from "playwright";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const baseUrl = process.env.E2E_BASE_URL || "http://localhost:8080";
const routes = [
  "/",
  "/servicos",
  "/servicos/google-ads-299",
  "/servicos/criacao-de-sites",
  "/solucoes",
  "/blog",
  "/sobre",
  "/lgpd",
  "/politica-privacidade",
  "/funil-geo-intelligence-360",
];
const invariant = /Expected to find a dehydrated data|Invariant failed.*dehydrated|\$_TSR\.router/i;
const bundledExecutable = chromium.executablePath();
const browserRoot = "/opt/ms-playwright";
const installedExecutable = existsSync(browserRoot)
  ? readdirSync(browserRoot)
      .filter((name) => name.startsWith("chromium-") && !name.includes("headless"))
      .map((name) => join(browserRoot, name, "chrome-linux", "chrome"))
      .find((path) => existsSync(path))
  : undefined;
const browser = await chromium.launch({
  headless: true,
  executablePath: existsSync(bundledExecutable) ? bundledExecutable : installedExecutable,
});

try {
  for (const route of routes) {
    const context = await browser.newContext({ viewport: { width: 1280, height: 1800 } });
    await context.route("**/_serverFn/**", async (route) => {
      await route.continue({
        headers: {
          ...route.request().headers(),
          "x-vercel-ip-country": "BR",
          "x-vercel-ip-country-region": "PR",
          "x-vercel-ip-city": "Curitiba",
        },
      });
    });
    const page = await context.newPage();
    const consoleErrors = [];
    const pageErrors = [];
    const failedResponses = [];

    // Só interessam erros originados na própria aplicação. Falhas de rede de
    // terceiros (ex.: rate limit de um serviço externo de geolocalização) não
    // são regressão de hidratação e não podem derrubar o gate.
    const isThirdParty = (url) => Boolean(url) && !url.startsWith(baseUrl);
    page.on("console", (message) => {
      if (message.type() !== "error") return;
      const text = message.text();
      const isResourceFailure = text.startsWith("Failed to load resource");
      if (isResourceFailure && isThirdParty(message.location()?.url)) return;
      consoleErrors.push(text);
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));
    page.on("response", (resourceResponse) => {
      if (resourceResponse.status() >= 400) {
        failedResponses.push(`${resourceResponse.status()} ${resourceResponse.url()}`);
      }
    });

    const ssrResponse = await context.request.get(`${baseUrl}${route}`, { timeout: 30_000 });
    const ssrHtml = await ssrResponse.text();
    const hasSsrPayload = ssrHtml.includes("$_TSR.router");
    if (!ssrResponse.ok()) throw new Error(`${route}: SSR HTTP ${ssrResponse.status()}`);
    if (!hasSsrPayload) throw new Error(`${route}: HTML SSR sem dehydrated state`);

    const response = await page.goto(`${baseUrl}${route}`, {
      waitUntil: "domcontentloaded",
      timeout: 30_000,
    });
    if (route === "/funil-geo-intelligence-360") {
      // The route chunk can still be resolving after the bootstrap flag is set.
      // Wait for the actual first-step control before checking or interacting.
      await page.waitForLoadState("networkidle", { timeout: 10_000 }).catch(() => {});
      await page.locator("#geo-company").waitFor({ state: "visible", timeout: 10_000 });
    }
    await page.waitForFunction(
      () => Boolean(window.__0WEB_RENDER_MODE__),
      undefined,
      { timeout: 10_000 },
    );
    // The bootstrap flag marks the start, not the commit, of hydration. SSR
    // content can briefly disappear while the lazy route is being reconciled.
    // Observe the actual route and capture a stable snapshot in the same poll,
    // avoiding the race between waitForFunction and a separate evaluate.
    const stateHandle = await page.waitForFunction((target) => {
      const snapshot = () => ({
        bodyText: document.body?.innerText.trim() || "",
        hasRouterPayload: Boolean(window.$_TSR?.router),
        renderMode: window.__0WEB_RENDER_MODE__ || "unknown",
      });
      const routeReady = () => {
        if (target === "/servicos/criacao-de-sites") {
          const headings = document.querySelectorAll("main h1");
          return headings.length === 1 && headings[0].id === "sce-title" &&
            Boolean(document.querySelector("#contratar-site"));
        }
        if (target === "/solucoes") {
          const headings = document.querySelectorAll("main h1");
          return headings.length === 1 &&
            headings[0].textContent.includes("Você não precisa chegar com a solução pronta.");
        }
        return true;
      };
      const state = snapshot();
      if (state.bodyText.length < 40 || !routeReady()) {
        delete window.__0WEB_E2E_READY_SINCE__;
        return false;
      }
      // Playwright polls this synchronous predicate on painted frames.
      // Do not return a Promise: a resolved false is not a valid snapshot.
      const now = performance.now();
      if (window.__0WEB_E2E_READY_SINCE__ === undefined) {
        window.__0WEB_E2E_READY_SINCE__ = now;
        return false;
      }
      if (now - window.__0WEB_E2E_READY_SINCE__ < 150) return false;
      delete window.__0WEB_E2E_READY_SINCE__;
      return state;
    }, route, { timeout: 10_000 }).catch(async error => {
      const diagnostics = await page.evaluate(() => ({
        bodyLength: document.body?.innerText.trim().length ?? 0,
        headings: [...document.querySelectorAll("main h1")].map(h => ({ id: h.id, text: h.textContent })),
        renderMode: window.__0WEB_RENDER_MODE__ || "unknown",
      }));
      throw new Error(`${route}: conteúdo estável não encontrado: ${JSON.stringify(diagnostics)}; ${error.message}; ${[...consoleErrors, ...pageErrors, ...failedResponses].join(" | ")}`);
    });
    const state = await stateHandle.jsonValue();
    await stateHandle.dispose();
    if (!state || typeof state.bodyText !== "string") {
      throw new Error(`${route}: snapshot de hidratação inválido`);
    }
    const hydrationErrors = [...consoleErrors, ...pageErrors].filter((message) => invariant.test(message));

    const actionableConsoleErrors = consoleErrors.filter(
      (message) => !message.startsWith("Failed to load resource: the server responded with a status of 404"),
    );
    if (!response?.ok()) throw new Error(`${route}: HTTP ${response?.status() ?? "sem resposta"}`);
    if (hydrationErrors.length) throw new Error(`${route}: invariant de hidratação: ${hydrationErrors.join(" | ")}`);
    if (state.renderMode === "unknown") throw new Error(`${route}: bootstrap não concluiu`);
    if (state.bodyText.length < 40) {
      const diagnostics = [...actionableConsoleErrors, ...pageErrors, ...failedResponses].join(" | ");
      throw new Error(`${route}: blank screen (${state.bodyText.length} caracteres)${diagnostics ? `: ${diagnostics}` : ""}`);
    }
    if (actionableConsoleErrors.length) throw new Error(`${route}: console errors: ${actionableConsoleErrors.join(" | ")}`);
    if (pageErrors.length) throw new Error(`${route}: page errors: ${pageErrors.join(" | ")}`);

    if (route === "/servicos/criacao-de-sites") {
      await page.locator("#sce-title").waitFor({ state: "visible", timeout: 10000 });
      if (await page.locator("main h1").count() !== 1) throw new Error("Criação de sites: H1 não único");
      if (!(await page.locator("#contratar-site").count())) throw new Error("Criação de sites: âncora de contratação ausente");
      for (const width of [390, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const layout = await page.evaluate(() => ({
          pageWidth: document.documentElement.scrollWidth,
          windowWidth: document.documentElement.clientWidth,
          button: document.querySelector(".sce-hero .sce-button")?.getBoundingClientRect().width ?? 0,
          image: document.querySelector(".sce-screen-main img")?.getBoundingClientRect().width ?? 0,
          ctaBottom: document.querySelector(".sce-hero .sce-button")?.getBoundingClientRect().bottom ?? Infinity,
          viewportHeight: window.innerHeight,
        }));
        if (layout.pageWidth > layout.windowWidth + 2 || layout.button < 44 || layout.image < 100 || layout.ctaBottom > layout.viewportHeight) {
          throw new Error(`Criação de sites: layout inválido em ${width}px ${JSON.stringify(layout)}`);
        }
      }
      await page.getByRole("button", { name: "Interiores", exact: true }).click();
      await page.locator(".sce-feature-copy h3").filter({ hasText: "JKL Decor" }).waitFor();
      const link = await page.locator(".sce-feature-copy a").getAttribute("href");
      if (link !== "/portfolio/jkl-decor") throw new Error("Criação de sites: seletor não atualizou o destino");
      await page.locator("#sce-reveal").focus();
      await page.locator("#sce-reveal").press("Home");
      if (await page.locator("#sce-reveal").inputValue() !== "0") throw new Error("Criação de sites: comparador não responde ao teclado");
      await page.locator(".sce-video summary").click();
      await page.locator(".sce-video video").waitFor({ state: "visible" });
      if (!(await page.locator(".sce-video video").evaluate(video => video.controls && !video.autoplay))) throw new Error("Criação de sites: controles de vídeo ausentes");
      await page.locator(".sce-video summary").click();
      await page.emulateMedia({ reducedMotion: "reduce" });
      if (await page.locator(".sce-screen-main").evaluate(el => getComputedStyle(el).transform !== "none")) throw new Error("Criação de sites: reduced motion não respeitado");
      console.log("✓ /servicos/criacao-de-sites 390/768/1440, H1, contratação, galeria, comparador, vídeo e reduced motion");
    }

    if (route === "/funil-geo-intelligence-360") {
      await page.locator("#geo-company").fill("Empresa de Teste");
      await page.locator("#geo-segment").fill("Serviços profissionais");
      await page.locator("#geo-offer").fill("Consultoria e serviços especializados");
      await page.getByRole("button", { name: "Continuar" }).click();
      // Confirm React handled the submit and AnimatePresence mounted step 2;
      // do not race the transition by querying the next field immediately.
      await page.getByText(/ETAPA 2 DE 4/).waitFor({ state: "visible", timeout: 10_000 });
      await page.locator("#geo-city").waitFor({ state: "visible", timeout: 10_000 });

      // This gate validates hydration, not the live external IBGE dependency.
      // Full four-step locality selection and server acceptance are covered by
      // the dedicated GEO funnel E2E in build-validate.
      await page.locator("#geo-city").fill("Curitiba/PR");
      if (await page.locator("#geo-city").inputValue() !== "Curitiba/PR") {
        throw new Error("Funil GEO: campo combinado cidade/UF não aceitou edição.");
      }
      await page.locator("#geo-coverage").waitFor({ state: "visible" });
      console.log("✓ /funil-geo-intelligence-360 hydrated=ok combined-locality=editable");
    }

    // Recheck late errors and the final heading; a successful initial poll
    // cannot hide an error or duplicated heading during interactions.
    if (route === "/servicos/criacao-de-sites" || route === "/solucoes") {
      const headings = await page.locator("main h1").count();
      if (headings !== 1) throw new Error(`${route}: H1 final não único (${headings})`);
    }
    const lateErrors = consoleErrors.filter(message =>
      !message.startsWith("Failed to load resource: the server responded with a status of 404"));
    if (lateErrors.length || pageErrors.length) throw new Error(`${route}: erros após hidratação: ${[...lateErrors, ...pageErrors].join(" | ")}`);

    console.log(
      `✓ ${route} ssrPayload=${hasSsrPayload} runtimePayload=${state.hasRouterPayload} mode=${state.renderMode}`,
    );
    if (failedResponses.length) console.warn(`  recursos com erro: ${failedResponses.join(" | ")}`);
    await context.close();
  }
} finally {
  await browser.close();
}