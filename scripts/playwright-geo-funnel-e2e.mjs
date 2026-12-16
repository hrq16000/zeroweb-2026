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
  // R8 campaign: public proof, channel examples, responsive section and direct CTAs.
  const campaign = await context.newPage();
  await campaign.goto(baseUrl + "/posicionamento-ia?utm_source=geo-r8-e2e", { waitUntil: "domcontentloaded" });
  const channels = campaign.locator("#canais-e-entregas");
  await channels.waitFor({ state: "visible" });
  for (const name of ["Reddit", "LinkedIn", "Facebook", "Wix"]) {
    assert.equal(await channels.getByRole("heading", { name, exact: true }).count(), 1);
  }
  assert.match(await channels.innerText(), /Exemplos de plataformas a avaliar/);
  assert.match(await channels.innerText(), /relatório com o que foi realizado/);
  assert.match(await channels.innerText(), /R\$ 997,99/);
  const links = campaign.locator("a[data-geo-funnel-cta]");
  assert.equal(await links.count(), 7);
  for (const href of await links.evaluateAll((anchors) => anchors.map((anchor) => anchor.href))) {
    const destination = new URL(href);
    assert.equal(destination.pathname, "/funil-geo-intelligence-360");
    assert.equal(destination.searchParams.get("utm_source"), "geo-r8-e2e");
    assert.equal(destination.searchParams.get("campaign"), "geo-intelligence-360");
  }
  for (const width of [390, 768, 1440]) {
    await campaign.setViewportSize({ width, height: 900 });
    const fits = await channels.evaluate((element) => {
      const rect = element.getBoundingClientRect();
      return [...element.querySelectorAll(".geo-r8-channels li, .geo-r8-proof, .geo-r8-proof a")].every((child) => {
        const box = child.getBoundingClientRect();
        return box.left >= rect.left - 1 && box.right <= rect.right + 1 && child.scrollWidth <= child.clientWidth + 1;
      });
    });
    assert.ok(fits, `Commercial section must fit at ${width}px`);
  }
  await campaign.locator(".hero a[data-geo-funnel-cta]").click();
  await campaign.locator("#geo-company").waitFor({ state: "visible", timeout: 15000 });
  assert.match(campaign.url(), /placement=hero/);
  await campaign.close();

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

  // Layout contract: desktop keeps the package summary beside the form;
  // tablet/mobile stack it below without horizontal overflow.
  for (const viewport of [
    { width: 390, height: 844, desktop: false },
    { width: 768, height: 1024, desktop: false },
    { width: 1440, height: 900, desktop: true },
  ]) {
    await page.setViewportSize({ width: viewport.width, height: viewport.height });
    const layout = await page.evaluate(() => {
      const header = document.querySelector("header > div");
      const main = document.querySelector("main");
      const section = main?.querySelector(":scope > section");
      const aside = main?.querySelector(":scope > aside");
      if (!header || !section || !aside) return null;
      const rect = (element) => {
        const box = element.getBoundingClientRect();
        return { left: box.left, right: box.right, top: box.top, bottom: box.bottom, width: box.width };
      };
      return {
        headerOverflow: header.scrollWidth > header.clientWidth + 1,
        section: rect(section),
        aside: rect(aside),
      };
    });
    assert.ok(layout, "GEO form and package summary must both render.");
    assert.equal(layout.headerOverflow, false, `Header must fit at ${viewport.width}px.`);
    assert.ok(layout.aside.width > 0, "Package summary must remain visible.");
    if (viewport.desktop) {
      assert.ok(layout.aside.left >= layout.section.right - 1, "Desktop package summary must sit beside the form.");
      assert.ok(Math.abs(layout.aside.top - layout.section.top) < 24, "Desktop columns must share the same top alignment.");
    } else {
      assert.ok(layout.aside.top >= layout.section.bottom - 1, "Tablet/mobile package summary must stack after the form.");
    }
  }

  await page.setViewportSize({ width: 1280, height: 900 });
  assert.match(page.url(), /utm_source=geo-funnel-e2e/);

  const checkStepFocus = async (firstField) => {
    await page.locator("form h2:focus").waitFor({ state: "visible", timeout: 5000 });
    await page.keyboard.press("Tab");
    assert.equal(await page.evaluate(() => document.activeElement?.id), firstField);
  };
  const submit = page.locator('button[type="submit"]');
  await submit.click();
  await page.getByText("Informe o nome da empresa, o segmento e o principal produto ou serviço.").waitFor({ state: "visible" });
  await page.locator("#geo-company").fill("Empresa de Teste GEO");
  await page.locator("#geo-segment").fill("Serviços profissionais");
  await page.locator("#geo-offer").fill("Consultoria e serviços especializados");
  await submit.click();
  await page.getByText(/ETAPA 2 DE 4/).waitFor({ state: "visible" });

  await checkStepFocus("geo-city");
  await page.waitForFunction(
    () => document.querySelector("#geo-city")?.getAttribute("data-location-source") === "ip" &&
      document.querySelector("#geo-city")?.value === "Curitiba/PR" &&
      document.querySelector("#geo-city")?.getAttribute("data-municipality-ibge-id") === "4106902",
    undefined,
    { timeout: 15000 },
  );

  // Prefix ambiguity must keep the visitor's text; selection must be keyboard-accessible.
  await page.locator("#geo-city").fill("São Paulo");
  await page.getByRole("option", { name: "São Paulo/SP" }).waitFor({ state: "visible", timeout: 15000 });
  assert.equal(await page.locator("#geo-city").inputValue(), "São Paulo");
  assert.equal(await page.locator("#geo-city").getAttribute("data-municipality-ibge-id"), "");
  await page.keyboard.press("ArrowDown");
  assert.ok(await page.locator("#geo-city").getAttribute("aria-activedescendant"));
  await page.keyboard.press("Enter");
  await page.waitForFunction(() => Boolean(document.querySelector("#geo-city")?.getAttribute("data-municipality-ibge-id")));

  await page.locator("#geo-city").fill("Bom Jesus");
  await page.getByRole("listbox").waitFor({ state: "visible", timeout: 15000 });
  await page.keyboard.press("Escape");
  await page.getByRole("listbox").waitFor({ state: "hidden", timeout: 5000 });
  assert.equal(await page.getByRole("listbox").count(), 0);

  // Restore the verified IP suggestion before testing back/forward preservation.
  await page.locator("#geo-city").fill("Curitiba/PR");
  await page.waitForFunction(
    () => document.querySelector("#geo-city")?.getAttribute("data-location-source") === "ip" &&
      document.querySelector("#geo-city")?.getAttribute("data-municipality-ibge-id") === "4106902",
    undefined,
    { timeout: 5000 },
  );
  await page.getByRole("button", { name: "Voltar", exact: true }).click();
  await checkStepFocus("geo-company");
  assert.equal(await page.locator("#geo-company").inputValue(), "Empresa de Teste GEO");
  await page.setViewportSize({ width: 390, height: 844 });
  await submit.click();
  await checkStepFocus("geo-city");
  await page.locator("#geo-city").fill("Curitiba/SP");
  await submit.click();
  await page.getByRole("alert").filter({ hasText: "Selecione uma cidade e UF compatíveis na lista oficial" }).waitFor({ state: "visible", timeout: 5000 });
  assert.equal(await page.evaluate(() => document.activeElement?.id), "geo-city");
  assert.equal(await page.locator("#geo-city").getAttribute("data-municipality-ibge-id"), "");
  await page.locator("#geo-city").fill("Palmas/RS");
  await submit.click();
  await page.getByRole("alert").filter({ hasText: "Selecione uma cidade e UF compatíveis na lista oficial" }).waitFor({ state: "visible", timeout: 5000 });
  assert.equal(await page.locator("#geo-city").getAttribute("data-municipality-ibge-id"), "");
  await page.locator("#geo-city").fill("Curitiba/PR");
  await page.waitForFunction(
    () => document.querySelector("#geo-city")?.getAttribute("data-location-source") === "ip",
    undefined,
    { timeout: 5000 },
  );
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
  const phone = page.locator("#geo-phone");
  const email = page.locator("#geo-email");
  await email.fill("teste@example.org");
  for (const invalid of ["00000000000", "abc41999990000", "1234567890123456", "4199"]) {
    await phone.fill(invalid);
    await submit.click();
    await page.getByRole("alert").filter({ hasText: "Confira o WhatsApp" }).waitFor({ state: "visible", timeout: 5000 });
    assert.equal(await page.evaluate(() => document.activeElement?.id), "geo-phone");
  }
  await phone.fill("");
  await submit.click();
  await page.getByText("É necessário autorizar o uso dos dados para responder a esta solicitação.").waitFor({ state: "visible" });
  await email.fill("");
  await phone.fill("+55 (41) 99999-0000");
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
