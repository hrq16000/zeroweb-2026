/**
 * E2E dos funis individuais de /portfolio/*.
 *
 * Cobre TODO o catálogo de clientes (src/config/portfolio-clients.json) em
 * desktop e mobile. Para cada site:
 *  - a página responde sem 5xx;
 *  - existe CTA de funil do próprio cliente ([data-funnel-cta="portfolio"]);
 *  - o clique (sem force) abre o modal do funil, sem "funil indisponível";
 *  - as 5 etapas avançam e chegam à mensagem pronta;
 *  - o envio usa o clientKey do próprio cliente (isolamento);
 *  - com WhatsApp versionado: gera redirect tokenizado para WhatsApp;
 *  - com whatsapp:null: salva/encerra em modo lead-only, sem redirect e sem erro.
 *  - hosted_form declarado: valida CTA/modal/iframe/clientKey/URL do registry e fechamento,
 *    com provedor simulado e sem submissão; distinto da persistência real.
 *
 * Em CI, E2E_DRY_RUN=1 valida o fluxo visual sem executar escrita externa.
 * A persistência real é um gate separado e só pode usar o banco operacional
 * nativo autorizado para o cliente; este E2E nunca grava leads em banco externo.
 *
 * Nenhum número/telefone é impresso: apenas o host de destino é validado.
 *
 * Uso: node scripts/playwright-portfolio-funnels.mjs
 * Sharding CI: E2E_SHARD_COUNT=4 E2E_SHARD_INDEX=0..3
 */
import { chromium } from "playwright";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const baseUrl = process.env.E2E_BASE_URL || "http://localhost:8080";
const configuredBrowser = process.env.E2E_BROWSER_PATH;
const only = process.env.E2E_ONLY_SLUG;
const onlySlugs = (process.env.E2E_ONLY_SLUGS || only || "")
  .split(",")
  .map((slug) => slug.trim())
  .filter(Boolean);
const shardCount = Math.max(1, Number(process.env.E2E_SHARD_COUNT || 1));
const shardIndex = Math.max(0, Number(process.env.E2E_SHARD_INDEX || 0));

const clients = JSON.parse(readFileSync("src/config/portfolio-clients.json", "utf8"));
const catalog = JSON.parse(readFileSync("src/config/portfolio-catalog.json", "utf8"));
const whatsappRegistry = JSON.parse(readFileSync("src/config/portfolio-whatsapp.json", "utf8"));
const hostedForms = JSON.parse(readFileSync("src/config/portfolio-hosted-form-registry.json", "utf8")).forms ?? {};
const DRY_RUN = process.env.E2E_DRY_RUN === "1";
const staticOverrides = JSON.parse(readFileSync("src/config/portfolio-global-config.json", "utf8")).overrides ?? {};
const TARGETS = clients
  .filter((client, index) => (onlySlugs.length === 0 || onlySlugs.includes(client.slug)) && index % shardCount === shardIndex)
  .map((client) => ({
    slug: client.slug,
    clientKey: client.clientKey,
    siteName: client.siteName,
    funnelVariant: staticOverrides[client.clientKey]?.staticPresentation === true ? "static_info" : client.funnelVariant ?? null,
    hostedForm: hostedForms[client.clientKey] ?? null,
    // A fonte canônica é o cadastro versionado por clientKey. Metadados legados
    // em portfolio-clients.json não decidem mais o destino operacional.
    recipientConfigured: Boolean(whatsappRegistry.contacts?.[client.clientKey]?.whatsapp),
  }));


const VIEWPORTS = [
  { name: "desktop", width: 1280, height: 1400 },
  { name: "mobile", width: 393, height: 851 },
];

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
  executablePath:
    configuredBrowser && existsSync(configuredBrowser)
      ? configuredBrowser
      : existsSync(bundled)
        ? bundled
        : installed,
});

const failures = [];
const leadOnly = [];
const dryRunOk = [];
const hostedDryRunOk = [];
const staticInfoOk = [];
const ok = [];

const VALID_DESTINATION = /^https:\/\/(api\.whatsapp\.com|wa\.me|web\.whatsapp\.com)\//;

/**
 * O payload das server functions é serializado pelo TanStack Start em
 * `{ p: { k: [chaves], v: [valores] } }`. Extrai o clientKey enviado.
 */
function extractClientKey(body) {
  let parsed;
  try {
    parsed = JSON.parse(body);
  } catch {
    return undefined;
  }
  const stack = [parsed];
  while (stack.length) {
    const node = stack.pop();
    if (!node || typeof node !== "object") continue;
    const shape = node.p;
    if (shape && Array.isArray(shape.k) && Array.isArray(shape.v)) {
      const index = shape.k.indexOf("clientKey");
      const value = index >= 0 ? shape.v[index] : undefined;
      if (value && typeof value.s === "string") return value.s;
    }
    for (const value of Object.values(node)) stack.push(value);
  }
  return undefined;
}

async function validateDemoSeo(page, slug, robots) {
  const entry = catalog.find(item => item.slug === slug);
  if (!entry || entry.status !== "draft") throw new Error("demonstração deve preservar estado comercial draft");
  const editorial = entry.live === true && entry.indexable === true;
  const directives = (robots ?? "").toLowerCase().split(",").map(value => value.trim());
  if (editorial ? (!directives.includes("index") || !directives.includes("follow") || directives.includes("noindex") || directives.includes("nofollow")) : !directives.includes("noindex")) {
    throw new Error("robots divergente da autorização editorial");
  }
  const sitemap = await page.request.get(baseUrl.replace(/\/$/, "") + "/sitemap-portfolio.xml");
  if (!sitemap.ok() || (await sitemap.text()).includes("<loc>https://0web.com.br/portfolio/" + slug + "</loc>") !== editorial) {
    throw new Error("sitemap divergente da autorização editorial");
  }
}

async function runTarget(target, viewport) {
  if ((target.slug === "relopar" && target.funnelVariant === "local_demo") || (target.slug === "poda-arvores-curitiba" && target.funnelVariant === "assisted_contact")) {
    if (viewport.name === "desktop") viewport = { name: "desktop", width: 1440, height: 900 };
    if (viewport.name === "mobile") viewport = { name: "mobile", width: 390, height: 844 };
  }
  const id = `${target.slug} [${viewport.name}]`;
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    extraHTTPHeaders: target.slug === "delicias-da-cami" ? {
      "x-vercel-ip-country": "BR",
      "x-vercel-ip-country-region": "PR",
      "x-vercel-ip-city": "Curitiba",
    } : undefined,
  });
  const page = await context.newPage();
  const serverErrors = [];
  const submittedKeys = [];
  const pageErrors = [];
  page.on("pageerror", (error) => pageErrors.push(error.message));
  let redirect = null;

  page.on("response", (response) => {
    if (response.status() >= 500) serverErrors.push(`${response.status()} em ${new URL(response.url()).pathname}`);
  });
  page.on("request", (request) => {
    if (request.method() !== "POST") return;
    if (!request.url().includes("/_serverFn/")) return;
    const body = request.postData() || "";
    if (process.env.E2E_DEBUG) console.log("DBG POST", request.url().slice(0, 90), body.slice(0, 200));
    if (!body.includes("clientKey")) return;
    const key = extractClientKey(body);
    if (key) submittedKeys.push(key);

  });

  // O destino final é resolvido no servidor; interceptamos para não sair do host.
  await page.route("**/r/whatsapp/*", async (route) => {
    const response = await page.request.get(route.request().url(), { maxRedirects: 0 });
    redirect = { status: response.status(), location: response.headers()["location"] || "" };
    await route.abort();
  });

  // O provedor hospedado é um contrato separado: nenhuma chamada real ou envio
  // é necessário para provar a ligação do CTA ao formulário cadastrado.
  let hostedStage = null;
  let hostedRequestSeen = false;
  let hostedRequestInvalid = false;
  if (target.funnelVariant === "hosted_form") {
    const form = target.hostedForm;
    if (!DRY_RUN || form?.provider !== "jotform" || form?.clientKey !== target.clientKey ||
        form?.status !== "verified" || !/^https:\/\/form\.jotform\.com\/\d+$/.test(form?.url ?? "")) {
      failures.push(`${id}: contrato hosted_form inválido ou fora do dry-run`);
      await context.close();
      return;
    }
    await page.route((url) => url.hostname === "form.jotform.com", async (route) => {
      const request = route.request();
      if (request.method() !== "GET" || request.url() !== form.url) {
        hostedRequestInvalid = true;
        await route.abort();
        return;
      }
      hostedRequestSeen = true;
      await route.fulfill({ status: 200, contentType: "text/html; charset=utf-8", body: "<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'><title>Fixture de homologação</title></head><body><p data-testid='hosted-form-fixture'>Formulário simulado (sem envio)</p></body></html>" });
    });
  }

  try {
    const response = await page.goto(`${baseUrl}/portfolio/${target.slug}`, { waitUntil: "domcontentloaded" });
    if (!response || response.status() >= 400) {
      failures.push(`${id}: página respondeu ${response ? response.status() : "sem resposta"}`);
      return;
    }
    await page.waitForLoadState("load").catch(() => {});
    await page.waitForTimeout(2500);

    // Popup de captação da hospedagem pode cobrir o CTA: fecha se estiver aberto.
    const dismissOverlays = async () => {
      const close = page.getByRole("button", { name: /^(Fechar|Agora não|Dispensar)/i });
      const count = await close.count();
      for (let i = 0; i < count; i += 1) {
        await close.nth(i).click({ timeout: 1500 }).catch(() => {});
      }
    };
    await dismissOverlays();

    if (target.funnelVariant === "static_info") {
      // A static demo is not a successful funnel: exercise the information
      // journey at all required widths and assert the absence of commercial capture.
      const root = page.locator('[data-client-key="' + target.clientKey + '"][data-portfolio-conversion="static-info"]');
      await root.waitFor({ state: "visible", timeout: 15000 });
      const robots = (await page.locator('meta[name="robots"]').first().getAttribute("content") ?? "").toLowerCase();
      const bad = page.locator('[data-funnel-cta="portfolio"], [data-funnel-provider-trigger="jotform"], iframe[data-funnel-provider="jotform"], a[href*="wa.me/"], a[href*="api.whatsapp.com"], a[href^="tel:"], form[data-client-key="' + target.clientKey + '"]');
      await validateDemoSeo(page, target.slug, robots);
      if (await root.locator("h1").count() !== 1 || await bad.count() || await root.locator("form, iframe").count()) {
        failures.push(`${id}: demonstração sem H1 ou com captação comercial ativa`);
        return;
      }
      const anchors = await root.locator('a[href^="#"]').evaluateAll((nodes) => nodes.map(n => n.getAttribute("href")).filter(Boolean));
      const missing = await page.evaluate((links) => links.filter(h => !document.getElementById(h.slice(1))), anchors);
      const link = root.locator('a[href^="#"]:visible').filter({ hasText: /Ver informa|Ver localiza|Ver informações|Ver localização|Ver información|Conhecer|Onde fica/i }).first();
      if (!anchors.length || missing.length || !(await link.count())) {
        failures.push(`${id}: navegação informativa ausente ou âncoras inválidas ${missing.join(",")}`);
        return;
      }
      await link.scrollIntoViewIfNeeded();
      await link.click({ timeout: 8000 });
      const imageErrors = [];
      for (const image of await root.locator("img").all()) {
        await image.scrollIntoViewIfNeeded();
        try {
          // Lazy images may start loading one rendering tick after scrolling.
          // Wait for the real browser resource, not a synthetic success.
          const handle = await image.elementHandle();
          await page.waitForFunction(el => el.complete && el.naturalWidth > 0, handle, { timeout: 10000 });
          await image.evaluate((element) => element.decode());
        } catch { imageErrors.push(await image.getAttribute("src")); }
      }
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      if (overflow > 2 || imageErrors.length || pageErrors.length || submittedKeys.length || redirect) {
        failures.push(`${id}: overflow=${overflow}; imagens=${imageErrors.length} (${imageErrors.join(", ")}); JS=${pageErrors.length}; envio/redirect=${submittedKeys.length || Boolean(redirect)}`);
        return;
      }
      staticInfoOk.push(id);
      console.log(`✓ ${id} → demonstração editorial: SEO, navegação, mídia, ausência de captação e layout validados`);
      return;
    }

    if (target.slug === "poda-arvores-curitiba" && target.funnelVariant === "assisted_contact") {
      const dialog = page.locator('dialog[data-funnel-provider="assisted_contact"][data-client-key="' + target.clientKey + '"]');
      await page.getByRole("button", { name: "Solicitar consulta de lenha" }).click();
      await dialog.waitFor({ state: "visible" });
      if (await dialog.getByLabel("Serviço", { exact: true }).inputValue() !== "Lenha de eucalipto") throw new Error("contexto da lenha incorreto");
      await dialog.getByLabel("Quantidade estimada").selectOption("2 a 5 pacotes");
      await dialog.getByLabel("Finalidade").selectOption("Churrasqueira");
      await dialog.getByRole("button", { name: "Revisar seleção" }).click();
      if (!(await dialog.innerText()).includes("Churrasqueira") || !(await dialog.innerText()).includes("2 a 5 pacotes")) throw new Error("resumo de lenha incompleto");
      await dialog.getByRole("button", { name: "Editar" }).click();
      if (await dialog.getByLabel("Finalidade").inputValue() !== "Churrasqueira") throw new Error("edição perdeu a finalidade");
      await dialog.getByRole("button", { name: "Revisar seleção" }).click();
      await dialog.getByRole("button", { name: "Preparar WhatsApp" }).click();
      await dialog.getByRole("heading", { name: "Consulta preparada" }).waitFor();
      if (submittedKeys.length || redirect) throw new Error("consulta tentou enviar dados antes da ação explícita");
      const href = await dialog.getByRole("link", { name: "Abrir WhatsApp" }).getAttribute("href");
      const response = await page.request.get(new URL(href, page.url()).toString(), { maxRedirects: 0 });
      const destination = new URL(response.headers()["location"] || "https://invalid.example");
      if (response.status() !== 302 || destination.hostname !== "wa.me" || destination.pathname !== "/" + whatsappRegistry.contacts[target.clientKey].whatsapp || !destination.searchParams.get("text")?.includes("Churrasqueira")) throw new Error("destino ou mensagem de lenha incorretos");
      await dialog.getByRole("button", { name: "Voltar à página" }).click();
      await dialog.waitFor({ state: "hidden" });
      await page.getByRole("button", { name: "Solicitar consulta de poda" }).click();
      await dialog.waitFor({ state: "visible" });
      if (await dialog.getByLabel("Serviço", { exact: true }).inputValue() !== "Poda de árvores") throw new Error("contexto da poda incorreto");
      await dialog.getByLabel("Motivo da avaliação").selectOption("Avaliar copa");
      await dialog.getByRole("button", { name: "Revisar seleção" }).click();
      if (!(await dialog.innerText()).includes("Avaliar copa")) throw new Error("resumo de poda incompleto");
      const bounds = await dialog.boundingBox();
      if (!bounds || bounds.x < 0 || bounds.y < 0 || bounds.x + bounds.width > viewport.width + 1 || bounds.y + bounds.height > viewport.height + 1) throw new Error("modal fora da viewport");
      await dialog.getByRole("button", { name: "Preparar WhatsApp" }).click();
      await dialog.getByRole("heading", { name: "Consulta preparada" }).waitFor();
      if (submittedKeys.length || redirect) throw new Error("consulta tentou enviar dados antes da ação explícita");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)) throw new Error("overflow horizontal");
      const robots = await page.locator('meta[name="robots"]').getAttribute("content");
      await validateDemoSeo(page, target.slug, robots);
      if (serverErrors.length || pageErrors.length) throw new Error("erros durante demonstração: " + [...serverErrors, ...pageErrors].join("; "));
      dryRunOk.push(id);
      console.log("✓ " + id + " — poda e lenha, revisão, edição, fechamento, SEO, destino WhatsApp e zero envio real");
      return;
    }

    if (target.slug === "relopar" && target.funnelVariant === "local_demo") {
      // Demonstrations are functional locally, not lead-only or hosted forms.
      // Exercise the real scoped dialog, without any personal data or network submission.
      const image = page.locator('img[src="/images/relopar/social-og.svg"]');
      const service = page.locator("#solucoes article").filter({ has: page.getByRole("heading", { name: "Assistência técnica", exact: true }) });
      const trigger = service.getByRole("button", { name: "Consultar" });
      const dialog = page.locator('[role="dialog"][data-funnel-provider="local_demo"][data-client-key="' + target.clientKey + '"]');
      await trigger.click({ timeout: 8000 });
      await dialog.waitFor({ state: "visible" });
      const subject = dialog.getByLabel("Qual assunto?");
      const purpose = dialog.getByLabel("Qual sua necessidade?");
      if (await subject.inputValue() !== "Assistência técnica") throw new Error("assunto contextual incorreto");
      await purpose.selectOption("Consultar manutenção");
      await dialog.getByRole("button", { name: "Revisar consulta" }).click();
      const summary = await dialog.innerText();
      if (!summary.includes("Assistência técnica") || !summary.includes("Consultar manutenção")) throw new Error("resumo da consulta incorreto");
      const bounds = await dialog.boundingBox();
      if (!bounds || bounds.x < 0 || bounds.y < 0 || bounds.x + bounds.width > viewport.width + 1 || bounds.y + bounds.height > viewport.height + 1) throw new Error("modal fora da viewport");
      await dialog.getByRole("button", { name: "Editar" }).click();
      if (await purpose.inputValue() !== "Consultar manutenção") throw new Error("edição perdeu a seleção");
      await dialog.getByRole("button", { name: "Revisar consulta" }).click();
      await dialog.getByRole("button", { name: "Concluir simulação" }).click();
      await dialog.getByRole("heading", { name: "Simulação concluída" }).waitFor();
      if (await dialog.locator("form,iframe,input,textarea,a[href]").count() || submittedKeys.length || redirect) throw new Error("simulação tentou expor captação ou encaminhamento");
      await dialog.getByRole("button", { name: "Simular novamente" }).click();
      if (await purpose.inputValue() !== "Pesquisar equipamento") throw new Error("reinício não limpou a seleção");
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      if (await page.evaluate(() => document.documentElement.scrollWidth > document.documentElement.clientWidth + 1)) throw new Error("overflow horizontal da página");
      await image.scrollIntoViewIfNeeded();
      await image.evaluate(el => el.decode());
      const robots = await page.locator('meta[name="robots"]').getAttribute("content");
      await validateDemoSeo(page, target.slug, robots);
      if (serverErrors.length) throw new Error("erros HTTP 5xx durante demonstração");
      dryRunOk.push(id);
      console.log(`✓ ${id} → ${viewport.width}px: CTA contextual, revisão, edição, reinício, Escape, imagem, SEO editorial e ausência de captação`);
      return;
    }

    if (target.funnelVariant === "hosted_form") {
      const form = target.hostedForm;
      const triggers = page.locator('[data-funnel-provider-trigger="jotform"]');
      const owners = await triggers.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("data-funnel-client")));
      if (!owners.length || owners.some((owner) => owner !== target.clientKey)) {
        failures.push(`${id}: CTA hospedado ausente ou de outro clientKey`);
        return;
      }
      let trigger = null;
      for (let i = 0; i < owners.length; i++) {
        const candidate = triggers.nth(i);
        if (await candidate.isVisible()) { trigger = candidate; break; }
      }
      if (!trigger) {
        failures.push(`${id}: nenhum CTA hospedado visível`);
        return;
      }
      hostedStage = "CTA";
      await trigger.scrollIntoViewIfNeeded();
      await trigger.click({ timeout: 8000 });
      hostedStage = "abertura do modal";
      const dialog = page.getByRole("dialog").filter({ has: page.locator('iframe[data-funnel-provider="jotform"]') });
      await dialog.waitFor({ state: "visible", timeout: 8000 });
      hostedStage = "contrato da iframe";
      const iframe = dialog.locator('iframe[data-funnel-provider="jotform"]');
      if ((await iframe.count()) !== 1 ||
          (await iframe.getAttribute("data-client-key")) !== target.clientKey ||
          (await iframe.getAttribute("src")) !== form.url ||
          !(await iframe.getAttribute("title"))) {
        failures.push(`${id}: iframe sem título, URL canônica ou isolamento do clientKey`);
        return;
      }
      // Verifica também que o navegador tentou carregar a URL exata (interceptada).
      hostedStage = "carregamento da fixture interceptada";
      const fixture = iframe.contentFrame().getByTestId("hosted-form-fixture");
      await fixture.waitFor({ state: "visible", timeout: 8000 });
      if ((await fixture.innerText()) !== "Formulário simulado (sem envio)") {
        failures.push(`${id}: conteúdo da fixture não corresponde ao formulário simulado UTF-8`);
        return;
      }
      hostedStage = "fallback e isolamento da submissão";
      const fallback = await dialog.locator('a[href]').evaluateAll((links, url) => links.some((link) =>
        link.getAttribute("href") === url && link.getAttribute("target") === "_blank" &&
        /(?:^|\s)noopener(?:\s|$)/.test(link.getAttribute("rel") ?? "")), form.url);
      if (!fallback || !hostedRequestSeen || hostedRequestInvalid || submittedKeys.length || redirect) {
        failures.push(`${id}: fallback/URL incorreto ou tentativa de envio/redirect`);
        return;
      }
      hostedStage = "fechamento do modal";
      await dialog.getByRole("button", { name: "Fechar formulário" }).click({ timeout: 8000 });
      await dialog.waitFor({ state: "hidden", timeout: 8000 });
      dryRunOk.push(id);
      hostedDryRunOk.push(id);
      console.log(`✓ ${id} → CTA, modal, iframe, destino e fechamento hospedados validados (dry-run sem envio)`);
      return;
    }

    if (target.funnelVariant === "assisted_order") {
      // Pedidos assistidos têm cesta, dados, revisão e consentimento.
      // O teste usa seletores semânticos por item, sem pressupor o catálogo de outro cliente.
      const shop = page.locator(`[data-client-key="${target.clientKey}"][data-funnel-variant="assisted_order"]`);
      await shop.waitFor({ state: "visible" });

      const add = shop.locator('[data-order-add="true"]').first();
      let expectedSubtotal = "20,00";
      if (await add.count()) {
        const unitPriceCents = Number(await add.getAttribute("data-order-unit-price-cents"));
        if (!Number.isFinite(unitPriceCents) || unitPriceCents <= 0) {
          throw new Error("produto sem preço unitário verificável");
        }
        expectedSubtotal = (unitPriceCents * 2 / 100).toLocaleString("pt-BR", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
        await add.click();
        await add.click();
      } else {
        // Compatibilidade temporária com a primeira loja assistida legada.
        const legacyAdd = shop.getByRole("button", { name: "Adicionar Pães caseiros Caseiro tradicional", exact: true });
        await legacyAdd.click();
        await legacyAdd.click();
      }

      const cartTrigger = shop.locator('[data-order-cart="true"]').first();
      if (await cartTrigger.count()) {
        await cartTrigger.click();
      } else {
        await shop.locator('[data-funnel-cta="portfolio"][data-funnel-client="' + target.clientKey + '"]').last().click();
      }

      const order = shop.getByRole("dialog");
      await order.waitFor({ state: "visible" });
      if (!(await order.innerText()).includes(expectedSubtotal)) {
        failures.push(`${id}: subtotal da cesta incorreto (esperado ${expectedSubtotal})`);
        return;
      }
      await order.getByRole("button", { name: "Continuar", exact: true }).click();
      await order.getByLabel("Seu nome").fill("Teste automatizado — não enviar");
      if (target.slug === "delicias-da-cami") {
        await order.getByLabel(/Tele-entrega/i).check();
        const locality = order.locator("#dc-city-uf");
        await locality.waitFor({ state: "visible" });
        await page.waitForFunction(
          (input) => input.value === "Curitiba/PR",
          await locality.elementHandle(),
          { timeout: 12000 },
        );
        await order.getByLabel(/^Rua \/ avenida$/i).fill("Rua das Flores");
        await order.getByLabel(/^Número$/i).fill("100");
        await order.getByLabel(/^Bairro$/i).fill("Centro");
      } else {
        await order.getByLabel(/Retir(?:ar|ada) no local/i).check();
      }
      await order.getByRole("button", { name: /Revisar (?:pedido|encomenda)/i }).click();
      const send = order.getByRole("button", { name: /Enviar (?:pedido|encomenda) pelo WhatsApp/i });
      if (!(await send.isDisabled()) || !(await order.innerText()).includes(expectedSubtotal)) {
        failures.push(`${id}: revisão ou consentimento de pedido inválido`);
        return;
      }
      await order.getByRole("checkbox").check();
      if (!(await send.isEnabled()) || submittedKeys.length || redirect) {
        failures.push(`${id}: consentimento não habilitou ou envio indevido`);
        return;
      }
      dryRunOk.push(id);
      console.log(`✓ ${id} → cesta, subtotal dinâmico, retirada, revisão e consentimento (dry-run sem envio)`);
      return;
    }

    if (target.funnelVariant === "direct_lead_form") {
      if (!DRY_RUN) {
        failures.push(`${id}: formulário direto exige E2E_DRY_RUN; envio real bloqueado neste gate`);
        return;
      }
      const form = page.locator(`form[data-client-key="${target.clientKey}"]`);
      const nameInput = form.locator('input[name="name"]');
      const phoneInput = form.locator('input[name="phone"]');
      const consent = form.locator('input[type="checkbox"][required]');
      const submit = form.locator('button[type="submit"]');
      if (
        !(await form.isVisible().catch(() => false)) ||
        !(await nameInput.count()) ||
        !(await phoneInput.count()) ||
        !(await consent.count()) ||
        !(await submit.count())
      ) {
        failures.push(`${id}: formulário próprio não apresentou campos obrigatórios e clientKey`);
        return;
      }
      await nameInput.fill("Prueba automatizada");
      await phoneInput.fill("+56900000000");
      await consent.check();
      if (!(await submit.isEnabled())) {
        failures.push(`${id}: formulário próprio não habilitou o envio após consentimento`);
        return;
      }
      dryRunOk.push(id);
      console.log(`✓ ${id} → formulário próprio, campos e clientKey validados (dry-run)`);
      return;
    }

    // Premium 360 pilot: same global scroll lifecycle as JKL Decor.
    const isBrunaPilot = target.slug === "bruna-oliveira-studio-de-beleza";
    const brunaCentral = page.locator("[data-bruna-persistent-conversion] [data-blueprint-floating-cta]");
    if (isBrunaPilot) {
      const scrollTo = (position) => page.evaluate((value) => {
        window.scrollTo({ top: value === "footer" ? document.documentElement.scrollHeight : value === "middle" ? window.innerHeight : 0, behavior: "instant" });
      }, position);
      await scrollTo("top");
      if (viewport.width >= 1100) {
        await page.locator('[data-bruna-persistent-conversion] [data-blueprint-floating-cta="hidden"]').waitFor({ state: "attached", timeout: 5000 });
        if (await brunaCentral.getAttribute("inert") === null) throw new Error("CTA central ativo antes da rolagem");
        await scrollTo("middle");
        await page.locator('[data-bruna-persistent-conversion] [data-blueprint-floating-cta="visible"]').waitFor({ state: "visible", timeout: 5000 });
        await scrollTo("footer");
        await page.locator('[data-bruna-persistent-conversion] [data-blueprint-floating-cta="hidden"]').waitFor({ state: "attached", timeout: 5000 });
        if (await brunaCentral.getAttribute("inert") === null) throw new Error("CTA central oculto ainda permite foco");
        await scrollTo("middle");
        await page.locator('[data-bruna-persistent-conversion] [data-blueprint-floating-cta="visible"]').waitFor({ state: "visible", timeout: 5000 });
      } else {
        await scrollTo("middle");
        if (await brunaCentral.isVisible()) throw new Error("CTA central duplicado no mobile");
      }
      await dismissOverlays();
    }

    const ctas = page.locator('[data-funnel-cta="portfolio"]');
    const ctaCount = await ctas.count();
    if (ctaCount === 0) {
      failures.push(`${id}: nenhum CTA de funil encontrado`);
      return;
    }

    const wrongOwner = await ctas.evaluateAll((nodes, expected) =>
      nodes.map((n) => n.getAttribute("data-funnel-client")).filter((k) => k && k !== expected), target.clientKey);
    if (wrongOwner.length) {
      failures.push(`${id}: CTA aponta para outro cliente (${[...new Set(wrongOwner)].join(", ")})`);
      return;
    }

    // Prioriza o botão flutuante padrão da hospedagem; cai para o CTA principal.
    const isStay = target.slug === "pousada-azul-atlantica";
    const dialog = isStay
      ? page.locator('[role=dialog][aria-labelledby="paa-modal-title"][data-client-key="' + target.clientKey + '"]')
      : page.locator('[role=dialog][aria-labelledby="portfolio-cta-quiz-title"]').last();
    let opened = false;
    for (let attempt = 0; attempt < 3 && !opened; attempt += 1) {
      const trigger = isBrunaPilot && viewport.width >= 1100 && attempt === 0
        ? brunaCentral.locator('[data-funnel-cta="portfolio"]')
        : ctas.nth(Math.max(ctaCount - 1 - attempt, 0));
      await trigger.scrollIntoViewIfNeeded().catch(() => {});
      await trigger.click({ timeout: 8000 }).catch(() => {});
      opened = await dialog
        .waitFor({ state: "visible", timeout: 5000 })
        .then(() => true)
        .catch(() => false);
      if (!opened && isBrunaPilot && viewport.width >= 1100 && attempt === 0) {
        throw new Error("CTA central da Bruna não abriu seu próprio funil");
      }
      if (!opened) await dismissOverlays();
    }
    if (!opened) {
      failures.push(`${id}: CTA não abriu o modal do funil`);
      return;
    }


    if (isStay) {
      const advance = dialog.getByRole("button", { name: "Continuar", exact: true });
      const day = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);
      await advance.click();
      await dialog.getByRole("alert").waitFor({ timeout: 5000 });
      await dialog.getByLabel("Check-in").fill(day(8));
      await dialog.getByLabel("Check-out").fill(day(10));
      await advance.click();
      await dialog.getByRole("button", { name: "Aumentar adultos" }).click();
      await dialog.getByText("Vou viajar com pet").click();
      await dialog.getByLabel("Conte um pouco sobre seu pet").fill("Um cão pequeno");
      await advance.click();
      await dialog.getByLabel("Seu nome").fill("Teste de hospedagem");
      await advance.click();
      const recap = await dialog.locator(".paa-review").innerText();
      if (!["2 diárias", "3 adultos", "Um cão pequeno", "Teste de hospedagem"].every(part => recap.includes(part))) {
        throw new Error("A revisão da estadia perdeu dados ou calculou diárias incorretamente");
      }
    } else {
      for (let step = 0; step < 6; step += 1) {
        const text = await dialog.innerText();
        if (/indispon[ií]vel/i.test(text)) {
          failures.push(`${id}: funil indisponível na etapa ${step}`);
          return;
        }
        if (/mensagem est[áa] personalizada/i.test(text)) break;

        const note = dialog.locator("textarea");
        if (await note.count()) {
          await note.first().fill("Teste automatizado de funil.");
          await dialog.getByRole("button", { name: /Ver minha mensagem pronta/i }).click({ timeout: 8000 });
        } else {
          const options = dialog.locator("div.grid > button");
          if (!(await options.count())) {
            failures.push(`${id}: etapa ${step} sem opções clicáveis`);
            return;
          }
          await options.first().click({ timeout: 8000 });
        }
        await page.waitForTimeout(300);
      }
    }

    const finish = dialog.getByRole("button", { name: isStay ? /Enviar consulta pelo WhatsApp/i : /Continuar/i }).first();
    if (!(await finish.count()) || !(await finish.isVisible()) || !(await finish.isEnabled())) {
      failures.push(`${id}: etapa final sem botão de conclusão`);
      return;
    }
    if (DRY_RUN) {
      dryRunOk.push(id);
      console.log(`✓ ${id} → fluxo visual completo até a conclusão (dry-run)`);
      return;
    }

    await finish.click({ timeout: 8000 });
    await page.waitForTimeout(4000);

    const errorText = await dialog.innerText().catch(() => "");
    if (/N[ãa]o foi poss[íi]vel abrir/i.test(errorText)) {
      failures.push(`${id}: erro ao concluir o funil`);
      return;
    }
    const appErrors = serverErrors.filter((entry) => !entry.includes("/r/whatsapp/"));
    if (appErrors.length) {
      failures.push(`${id}: ${[...new Set(appErrors)].join(", ")}`);
      return;
    }
    if (!submittedKeys.length) {
      failures.push(`${id}: envio do funil não chegou ao servidor`);
      return;
    }
    const foreign = submittedKeys.filter((key) => key !== target.clientKey);
    if (foreign.length) {
      failures.push(`${id}: envio usou clientKey de outro cliente`);
      return;
    }
    if (!target.recipientConfigured) {
      if (redirect) {
        failures.push(`${id}: portfolio lead-only gerou redirect indevido`);
        return;
      }
      leadOnly.push(id);
      console.log(`✓ ${id} → funil completo em modo lead-only, sem redirect`);
      return;
    }

    if (!redirect) {
      failures.push(`${id}: funil com WhatsApp configurado não gerou redirect tokenizado`);
      return;
    }
    if (redirect.status >= 500) {
      failures.push(`${id}: redirect respondeu ${redirect.status}`);
      return;
    }
    if (!VALID_DESTINATION.test(redirect.location)) {
      failures.push(`${id}: destino do redirect inválido (status ${redirect.status})`);
      return;
    }
    ok.push(id);
    console.log(`✓ ${id} → funil completo e redirect válido`);

  } catch (error) {
    const phase = hostedStage ? ` [etapa: ${hostedStage}; GET interceptado: ${hostedRequestSeen ? "sim" : "não"}]` : "";
    failures.push(`${id}${phase}: ${String(error).split("\n")[0].slice(0, 180)}`);
  } finally {
    await context.close();
  }
}

const queue = [];
const STATIC_VIEWPORTS = [{ name: "mobile-390", width: 390, height: 844 }, { name: "tablet-768", width: 768, height: 1000 }, { name: "desktop-1440", width: 1440, height: 900 }];
for (const target of TARGETS) for (const viewport of target.funnelVariant === "static_info" ? STATIC_VIEWPORTS : VIEWPORTS) queue.push([target, viewport]);
// Relopar retains the standard desktop/mobile coverage and additionally tests
// its tablet layout. Use exact 390/768/1440 dimensions only for this demo.
for (const target of TARGETS.filter(t => (t.slug === "relopar" && t.funnelVariant === "local_demo") || (t.slug === "poda-arvores-curitiba" && t.funnelVariant === "assisted_contact"))) {
  queue.push([target, { name: "tablet", width: 768, height: 1024 }]);
}

const CONCURRENCY = Number(process.env.E2E_CONCURRENCY || 1);
let cursor = 0;
await Promise.all(
  Array.from({ length: CONCURRENCY }, async () => {
    while (cursor < queue.length) {
      const index = cursor++;
      const [target, viewport] = queue[index];
      await runTarget(target, viewport);
    }
  }),
);

// These authorial portfolios use native dialogs, not the catalog quiz.
const nativeVisitorCases = [
  { slug: "amadu-cafe", trigger: "[data-open-funnel]", form: "#form", day: "#data", message: "#msg" },
  { slug: "barbearia-do-guizao", trigger: "[data-funnel]", form: "#booking", day: "#day", message: "#message" },
  { slug: "fonte-construcoes-pintura", trigger: "[data-quote]", form: "#form", message: "#message" },
];
for (const [index, test] of nativeVisitorCases.entries()) {
  if (index % shardCount !== shardIndex || (onlySlugs.length && !onlySlugs.includes(test.slug))) continue;
  for (const viewport of VIEWPORTS) {
    const context = await browser.newContext({ viewport, reducedMotion: "reduce" });
    const id = test.slug + "/geo/" + viewport.name;
    try {
      await context.addInitScript(() => {
        sessionStorage.setItem("0web_geo_location_v1", JSON.stringify({
          id: 4106902, city: "Curitiba", state: "PR", source: "manual",
        }));
      });
      const page = await context.newPage();
      // Never open a real recipient or submit the handoff from this test.
      const response = await page.goto(baseUrl + "/portfolio/" + test.slug, { waitUntil: "domcontentloaded" });
      if (!response?.ok()) throw new Error("rota nativa não abriu");
      await page.locator("[data-visitor-location] input").waitFor({ state: "attached" });
      await page.locator(test.trigger + ":visible").first().click({ timeout: 10000 });
      const dialog = page.locator("dialog[open]").filter({ has: page.locator("[data-visitor-location]") });
      const form = dialog.locator(test.form);
      const locality = form.getByRole("combobox", { name: "Sua cidade e UF (opcional)" });
      await page.waitForFunction(el => el.value === "Curitiba/PR", await locality.elementHandle());
      if (test.day) {
        const date = new Date();
        date.setDate(date.getDate() + 2);
        while (date.getDay() < 2) date.setDate(date.getDate() + 1);
        const local = [date.getFullYear(), date.getMonth() + 1, date.getDate()].map(n => String(n).padStart(2, "0")).join("-");
        await form.locator(test.day).fill(local);
      } else {
        await form.locator("#city").selectOption("Palhoça");
      }
      const review = form.locator('button[type="submit"]');
      const draft = dialog.locator("#review " + test.message);
      await review.click();
      await draft.waitFor();
      const text = await draft.inputValue();
      if (!text.includes("📍 Sou de Curitiba · PR.")) throw new Error("origem compartilhada ausente na revisão");
      if (!test.day && !text.includes("Cidade do imóvel: Palhoça")) throw new Error("origem do visitante substituiu o local do imóvel");
      await dialog.locator("#review #edit").click();
      await locality.fill("");
      await review.click();
      if ((await draft.inputValue()).includes("📍 Sou de")) throw new Error("não foi possível omitir a origem");
      dryRunOk.push(id);
      console.log("✓ " + id + " — região reaproveitada, omitível e sem envio");
    } catch (error) {
      failures.push(id + ": " + String(error).split("\n")[0]);
    } finally {
      await context.close();
    }
  }
}

await browser.close();

// Relatório de evidência (JSON + HTML). Nenhum número/telefone é gravado:
// apenas identificadores de cenário e o status do contrato.
const report = {
  generatedAt: new Date().toISOString(),
  baseUrl,
  scenarios: queue.length,
  mode: DRY_RUN ? "dry-run" : "write",
  ok: ok.length,
  leadOnly: leadOnly.length,
  dryRunOk: dryRunOk.length,
  hostedDryRunOk: hostedDryRunOk.length,
  staticInfoOk: staticInfoOk.length,
  failed: failures.length,
  details: { ok, leadOnly, dryRunOk, hostedDryRunOk, staticInfoOk, failures },
};
try {
  const { mkdirSync, writeFileSync } = await import("node:fs");
  mkdirSync("seo-reports", { recursive: true });
  writeFileSync("seo-reports/portfolio-funnels-e2e.json", JSON.stringify(report, null, 2));
  const li = (items) => items.map((i) => `<li>${String(i).replace(/[<>&]/g, "")}</li>`).join("");
  writeFileSync(
    "seo-reports/portfolio-funnels-e2e.html",
    `<!doctype html><meta charset="utf-8"><title>E2E funis de portfólio</title>` +
      `<h1>E2E funis de portfólio</h1>` +
      `<p>${report.generatedAt} · base ${baseUrl}</p>` +
      `<p><strong>${report.scenarios}</strong> cenários · modo ${report.mode} · ${report.ok} redirects OK · ${report.leadOnly} lead-only · ${report.dryRunOk} dry-run OK (${report.hostedDryRunOk} hospedados sem envio) · ${report.failed} falhas</p>` +
      `<h2>Redirects OK</h2><ul>${li(ok)}</ul>` +
      `<h2>Lead-only</h2><ul>${li(leadOnly)}</ul>` +
      `<h2>Dry-run OK</h2><ul>${li(dryRunOk)}</ul>` +
      `<h2>Hospedados (sem envio, subconjunto de dry-run)</h2><ul>${li(hostedDryRunOk)}</ul>` +
      `<h2>Demonstrações estáticas (sem captação)</h2><ul>${li(staticInfoOk)}</ul><h2>Falhas</h2><ul>${li(failures)}</ul>`,
  );
} catch (error) {
  console.error(`Aviso: não foi possível gravar o relatório (${String(error).slice(0, 120)})`);
}

console.log(
  `\nResumo: ${ok.length} redirects OK · ${leadOnly.length} lead-only · ${dryRunOk.length} dry-run OK · ${queue.length} executados.`,
);
if (failures.length) {
  console.error("\n✗ Falhas nos funis de portfólio:");
  failures.forEach((f) => console.error(`  - ${f}`));
  process.exit(1);
}
console.log(
  DRY_RUN
    ? "✓ Todos os contratos de funil passaram no gate sem escrita (hospedados: abertura/destino/fechamento; próprios: fluxo aplicável)."
    : "✓ Todos os funis de portfólio respeitaram o contrato de redirect/lead-only.",
);
