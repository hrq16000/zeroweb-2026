import { chromium } from "playwright";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const baseUrl = process.env.E2E_BASE_URL || "http://localhost:8080";
const routes = [
  "/",
  "/servicos",
  "/servicos/google-ads-299",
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
    await page.waitForFunction(
      () => Boolean(window.__0WEB_RENDER_MODE__),
      undefined,
      { timeout: 10_000 },
    );
    await page.waitForTimeout(250);

    const state = await page.evaluate(() => ({
      bodyText: document.body?.innerText.trim() || "",
      hasRouterPayload: Boolean(window.$_TSR?.router),
      renderMode: window.__0WEB_RENDER_MODE__ || "unknown",
    }));
    const hydrationErrors = [...consoleErrors, ...pageErrors].filter((message) => invariant.test(message));

    if (!response?.ok()) throw new Error(`${route}: HTTP ${response?.status() ?? "sem resposta"}`);
    if (hydrationErrors.length) throw new Error(`${route}: invariant de hidratação: ${hydrationErrors.join(" | ")}`);
    if (state.bodyText.length < 40) throw new Error(`${route}: blank screen (${state.bodyText.length} caracteres)`);
    if (state.renderMode === "unknown") throw new Error(`${route}: bootstrap não concluiu`);
    const actionableConsoleErrors = consoleErrors.filter(
      (message) => !message.startsWith("Failed to load resource: the server responded with a status of 404"),
    );
    if (actionableConsoleErrors.length) throw new Error(`${route}: console errors: ${actionableConsoleErrors.join(" | ")}`);
    if (pageErrors.length) throw new Error(`${route}: page errors: ${pageErrors.join(" | ")}`);

    if (route === "/funil-geo-intelligence-360") {
      await page.locator("#geo-company").fill("Empresa de Teste");
      await page.locator("#geo-segment").fill("Serviços profissionais");
      await page.locator("#geo-offer").fill("Consultoria e serviços especializados");
      await page.getByRole("button", { name: "Continuar" }).click();

      await page.locator("#geo-city").fill("Curitiba/PR");
      await page.waitForFunction(
        () => document.querySelector("#geo-city")?.getAttribute("data-municipality-ibge-id") === "4106902",
        undefined,
        { timeout: 15_000 },
      );
      await page.getByRole("button", { name: "Continuar" }).click();

      await page.locator("#geo-question").fill("Quem oferece este serviço em Curitiba?");
      await page.getByRole("button", { name: "Continuar" }).click();

      await page.locator("#geo-contact-name").fill("Teste automatizado");
      await page.locator("#geo-phone").fill("41999999999");
      await page.getByRole("button", { name: "Enviar solicitação" }).click();
      const consentError = await page.getByRole("alert").innerText();
      if (!consentError.includes("É necessário autorizar")) {
        throw new Error("Funil GEO: validação obrigatória de consentimento não foi exibida.");
      }
      console.log("✓ /funil-geo-intelligence-360 wizard=4-etapas consent=server-and-client-gated");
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