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
    // The bootstrap flag is emitted before lazy route chunks finish rendering.
    // Wait for meaningful page content rather than relying on an arbitrary 250ms delay.
    await page.waitForFunction(
      () => (document.body?.innerText.trim().length ?? 0) >= 40,
      undefined,
      { timeout: 10_000 },
    ).catch(() => {});

    const state = await page.evaluate(() => ({
      bodyText: document.body?.innerText.trim() || "",
      hasRouterPayload: Boolean(window.$_TSR?.router),
      renderMode: window.__0WEB_RENDER_MODE__ || "unknown",
    }));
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
      // Verify the complete SSR document and hydrated DOM, not just the
      // selector for the title ID (a visible ID alone does not prove an H1).
      const ssrHeadings = await page.evaluate(html => {
        const doc = new DOMParser().parseFromString(html, "text/html");
        return [...doc.querySelectorAll("h1")].map(node => ({ id: node.id, text: node.textContent, inMain: Boolean(node.closest("main")) }));
      }, ssrHtml);
      if (ssrHeadings.length !== 1 || ssrHeadings[0].id !== "sce-title" || !ssrHeadings[0].inMain) throw new Error(`Criação de sites: H1 SSR inválido ${JSON.stringify(ssrHeadings)}`);
      await page.locator("main h1#sce-title").waitFor({ state: "visible", timeout: 10000 });
      const headingState = await page.evaluate(() => ({
        headings: [...document.querySelectorAll("h1")].map(node => ({ id: node.id, text: node.textContent, visible: node.getClientRects().length > 0, inMain: Boolean(node.closest("main")) })),
        titleTag: document.getElementById("sce-title")?.tagName ?? null,
        mainCount: document.querySelectorAll("main").length,
      }));
      const homeHeadings = headingState.headings;
      if (homeHeadings.length !== 1 || homeHeadings[0].id !== "sce-title" || !homeHeadings[0].inMain || !homeHeadings[0].visible || headingState.titleTag !== "H1") throw new Error(`Criação de sites: H1 hidratado inválido ${JSON.stringify(headingState)}`);
      const rejected = await page.evaluate((html) => {
        const ssr = new DOMParser().parseFromString(html, "text/html");
        const hasLegacy = (doc) => Boolean(doc.querySelector(".sce-offer, #contratar-site")) ||
          [...doc.querySelectorAll("main h2")].some(h => /criação de sites:\s*escopo e contratação/i.test(h.textContent ?? ""));
        const offerNodes = (doc) => [...doc.querySelectorAll('script[type="application/ld+json"]')].flatMap(node => {
          try { const parsed = JSON.parse(node.textContent ?? "{}"); return parsed["@graph"] ?? [parsed]; } catch { return []; }
        }).filter(node => node?.["@type"] === "Product" && node?.url?.endsWith("/servicos/criacao-de-sites") ||
          node?.["@type"] === "Service" && node?.url?.endsWith("/servicos/criacao-de-sites") && node?.offers);
        return { ssr: hasLegacy(ssr), hydrated: hasLegacy(document), ssrOffers: offerNodes(ssr).length, domOffers: offerNodes(document).length };
      }, ssrHtml);
      if (rejected.ssr || rejected.hydrated || rejected.ssrOffers || rejected.domOffers) throw new Error("Criação de sites: blocos comerciais rejeitados ainda presentes " + JSON.stringify(rejected));
      const primary = page.locator('.sce-hero .sce-actions .sce-button').first();
      if (await primary.getAttribute("href") !== "#sce-necessidade" || !(await page.locator("#sce-necessidade").count())) throw new Error("Criação de sites: diagnóstico editorial sem destino");
      for (const width of [390, 768, 1440]) {
        await page.setViewportSize({ width, height: 900 });
        const layout = await page.evaluate(() => ({
          pageWidth: document.documentElement.scrollWidth,
          windowWidth: document.documentElement.clientWidth,
          button: document.querySelector(".sce-hero .sce-button")?.getBoundingClientRect().width ?? 0,
          image: document.querySelector(".sce-film-main img")?.getBoundingClientRect().width ?? 0,
          ctaBottom: document.querySelector(".sce-hero .sce-button")?.getBoundingClientRect().bottom ?? Infinity,
          viewportHeight: window.innerHeight,
        }));
        if (layout.pageWidth > layout.windowWidth + 2 || layout.button < 44 || layout.image < 100 || layout.ctaBottom > layout.viewportHeight) {
          throw new Error(`Criação de sites: layout inválido em ${width}px ${JSON.stringify(layout)}`);
        }
      }
      await page.getByRole("button", { name: /Pareço menor/ }).click();
      await page.locator(".sce-need-panel h3").filter({ hasText: "Site profissional com identidade própria" }).waitFor();
      const needCta = page.locator(".sce-need-panel [data-sce-funnel-entry='recomendador']");
      if (await needCta.getAttribute("href") !== "#sce-funil" ||
          await page.locator(".sce-need-panel a.sce-need-resource").getAttribute("href") !== "/site-profissional") throw new Error("Criação de sites: recomendador não atualizou o funil local e destino editorial");
      await needCta.click();
      await page.locator("#sce-funil .scf-panel h3").filter({hasText:"Qual é o segmento do seu negócio?"}).waitFor();
      if (!(await page.locator("#sce-funil .scf-picked").innerText()).includes("Preciso de um site profissional")) throw new Error("Criação de sites: necessidade não chegou ao funil");
      await page.getByRole("button", { name: "Casa e construção", exact: true }).click();
      await page.locator(".sce-card h3").filter({ hasText: "JKL Decor" }).waitFor();
      if (await page.locator(".sce-card").count() !== 1) throw new Error("Criação de sites: filtro da vitrine não isolou o projeto");
      const link = await page.locator(".sce-card-body a").first().getAttribute("href");
      if (link !== "/portfolio/jkl-decor") throw new Error("Criação de sites: vitrine não aponta ao projeto real");
      await page.getByRole("button", { name: "Celular", exact: true }).click();
      if (!(await page.locator(".sce-cards-phone").count())) throw new Error("Criação de sites: alternância de dispositivo ausente");
      const phoneImage = await page.locator(".sce-cards-phone .sce-shot img").getAttribute("src");
      if (!phoneImage?.endsWith("jkl-decor-390.webp")) throw new Error("Criação de sites: captura móvel incorreta");
      await page.locator("#sce-phone-range").focus();
      await page.locator("#sce-phone-range").press("End");
      if (await page.locator("#sce-phone-range").inputValue() !== "100") throw new Error("Criação de sites: desmontagem não responde ao teclado");
      await page.locator("#sce-stay-range").focus();
      await page.locator("#sce-stay-range").press("End");
      if (await page.locator("#sce-stay-range").inputValue() !== "100") throw new Error("Criação de sites: hospedagem não responde ao teclado");
      await page.locator("#sce-reveal").focus();
      await page.locator("#sce-reveal").press("Home");
      if (await page.locator("#sce-reveal").inputValue() !== "0") throw new Error("Criação de sites: comparador não responde ao teclado");
      await page.locator(".sce-video summary").click();
      await page.locator(".sce-video video").waitFor({ state: "visible" });
      if (!(await page.locator(".sce-video video").evaluate(video => video.controls && !video.autoplay))) throw new Error("Criação de sites: controles de vídeo ausentes");
      await page.locator(".sce-video summary").click();
      await page.emulateMedia({ reducedMotion: "reduce" });
      if (await page.locator(".sce-marquee-track").evaluate(el => getComputedStyle(el).animationName !== "none")) throw new Error("Criação de sites: reduced motion não respeitado");
      const grass = page.locator("canvas.sce-grass");
      await grass.scrollIntoViewIfNeeded();
      await page.mouse.move(1, 1);
      await page.waitForFunction(() => {
        const canvas = document.querySelector("canvas.sce-grass");
        if (!canvas?.width || !canvas.height) return false;
        return canvas.getContext("2d")?.getImageData(0, 0, canvas.width, canvas.height).data.some((n, i) => i % 4 === 3 && n > 0);
      });
      const grassBefore = await grass.evaluate(canvas => canvas.toDataURL());
      const grassBox = await grass.boundingBox();
      if (!grassBox) throw new Error("Criação de sites: gramado não visível");
      await grass.hover({ position: { x: grassBox.width / 2, y: grassBox.height * 0.8 } });
      await page.waitForFunction(before => document.querySelector("canvas.sce-grass")?.toDataURL() !== before, grassBefore);
      console.log("✓ /servicos/criacao-de-sites 390/768/1440, H1, sem bloco comercial rejeitado, CTA 1ª dobra, recomendador, vitrine, comparador, assinaturas, vídeo e reduced motion");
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

    console.log(
      `✓ ${route} ssrPayload=${hasSsrPayload} runtimePayload=${state.hasRouterPayload} mode=${state.renderMode}`,
    );
    if (failedResponses.length) console.warn(`  recursos com erro: ${failedResponses.join(" | ")}`);
    await context.close();
  }
} finally {
  await browser.close();
}