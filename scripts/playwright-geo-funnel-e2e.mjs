import assert from "node:assert/strict";
import { chromium } from "playwright";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";

const baseUrl = process.env.E2E_BASE_URL || "http://localhost:8080";
const bundled = chromium.executablePath();
const root = "/opt/ms-playwright";
const installed = existsSync(root)
  ? readdirSync(root)
      .filter((name) => name.startsWith("chromium-") && !name.includes("headless"))
      .map((name) => join(root, name, "chrome-linux", "chrome"))
      .find((path) => existsSync(path))
  : undefined;

const browser = await chromium.launch({
  headless: true,
  executablePath: existsSync(bundled) ? bundled : installed,
});

try {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 } });
  const page = await context.newPage();
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(String(error)));
  page.on("console", (message) => {
    if (message.type() === "error" && !/favicon|third-party|ResizeObserver/i.test(message.text())) {
      pageErrors.push(message.text());
    }
  });

  const url = baseUrl + "/funil-geo-intelligence-360?utm_source=geo-funnel-e2e&utm_campaign=ci-validation";
  await page.goto(url, { waitUntil: "domcontentloaded" });
  await page.waitForLoadState("networkidle").catch(() => {});
  await page.locator("#geo-company").waitFor({ state: "visible", timeout: 15000 });
  assert.match(page.url(), /utm_source=geo-funnel-e2e/);

  const submit = page.locator('button[type="submit"]');
  await submit.click();
  await page.getByText("Informe o nome da empresa, o segmento e o principal produto ou serviço.").waitFor({ state: "visible" });
  await page.locator("#geo-company").fill("Empresa de Teste GEO");
  await page.locator("#geo-segment").fill("Serviços profissionais");
  await page.locator("#geo-offer").fill("Consultoria e serviços especializados");
  await submit.click();
  await page.getByText(/ETAPA 2 DE 4/).waitFor({ state: "visible" });

  await page.locator("#geo-city").fill("Curitiba");
  await page.locator("#geo-state").fill("PR");
  await page.locator("#geo-coverage").selectOption("local");
  await submit.click();
  await page.getByText(/ETAPA 3 DE 4/).waitFor({ state: "visible" });

  await page.locator("#geo-question").fill("Quem oferece consultoria especializada em Curitiba?");
  await page.locator("#geo-objective").selectOption({ index: 0 });
  await submit.click();
  await page.getByText(/ETAPA 4 DE 4/).waitFor({ state: "visible" });

  await page.locator("#geo-contact-name").fill("Contato de Teste");
  await submit.click();
  await page.getByText("Informe pelo menos um canal de retorno: WhatsApp ou e-mail.").waitFor({ state: "visible" });
  await page.locator("#geo-phone").fill("(41) 99999-0000");
  await submit.click();
  await page.getByText("É necessário autorizar o uso dos dados para responder a esta solicitação.").waitFor({ state: "visible" });

  const consent = page.locator('input[type="checkbox"]').last();
  await consent.check();
  assert.equal(await consent.isChecked(), true);
  assert.equal(await submit.isVisible(), true);
  assert.equal(await submit.isEnabled(), true);
  assert.equal(page.url().includes("utm_campaign=ci-validation"), true);
  assert.deepEqual(pageErrors, [], "GEO funnel must not emit browser errors during the four-step flow");

  console.log("✓ GEO funnel: 4 etapas, validação obrigatória, contato, consentimento e UTMs validados.");
  console.log("✓ Nenhuma solicitação foi enviada; nenhum lead real foi criado por este E2E.");
  await context.close();
} finally {
  await browser.close();
}
