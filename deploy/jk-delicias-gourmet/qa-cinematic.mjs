import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const base = new URL(process.env.JK_PREVIEW || "http://127.0.0.1:4198");
assert(["127.0.0.1", "localhost"].includes(base.hostname), "Run against a local SSR build");
const slug = "jk-delicias-gourmet";
const path = "/portfolio/" + slug;
const canonical = "https://0web.com.br" + path;
const evidence = process.env.JK_EVIDENCE;
if (evidence) await mkdir(evidence, { recursive: true });
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH,
  args: ["--no-sandbox", "--disable-dev-shm-usage", "--disable-gpu", "--no-zygote"],
});
async function capture(page, name) {
  if (evidence) await page.screenshot({ path: evidence + "/" + name + ".png" });
}

try {
  for (const [width, height] of [[390, 844], [768, 1024], [1440, 900]]) {
    const ctx = await browser.newContext({ viewport: { width, height }, serviceWorkers: "block" });
    const page = await ctx.newPage();
    const errors = [];
    let handoff;
    await ctx.route("**/*", route => {
      const target = new URL(route.request().url());
      if (target.hostname === "wa.me") {
        handoff = target;
        return route.fulfill({ status: 200, body: "Interceptado localmente." });
      }
      return target.origin === base.origin ? route.continue() : route.abort();
    });
    page.on("pageerror", err => errors.push(err.message));
    const res = await page.goto(base.origin + path);
    assert.equal(res.status(), 200);
    assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), canonical);
    assert.match(await page.locator('meta[name="robots"]').getAttribute("content"), /index,follow/);
    assert((await page.locator('script[type="application/ld+json"]').allTextContents()).some(v => v.includes("FoodEstablishment") && v.includes("MenuItem")));
    await page.locator('[data-cinematic-motion="active"]').waitFor();
    assert.equal(await page.locator(".jk-product").count(), 23);
    assert.equal(await page.locator(".jk-shelf").count(), 7);
    const tab = page.getByRole("button", { name: "0WEB — Quero um site assim" });
    await tab.click();
    await page.getByTestId("portfolio-host-lead-dialog").waitFor();
    await page.keyboard.press("Escape");
    assert(await tab.evaluate(el => el === document.activeElement));
    const noOverflow = () => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth);
    assert(await noOverflow());

    const scrollMask = async fraction => {
      await page.evaluate(f => {
        const rect = document.querySelector(".jk-bread-story").getBoundingClientRect();
        window.scrollTo({ top: scrollY + rect.top - innerHeight * f, behavior: "instant" });
      }, fraction);
      await page.evaluate(() => new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done))));
      return page.locator(".jk-bread-cut").evaluate(el => getComputedStyle(el).clipPath);
    };
    const initialMask = await scrollMask(.7);
    const finalMask = await scrollMask(-.15);
    assert.notEqual(initialMask, finalMask);
    assert.equal(await scrollMask(.7), initialMask);
    await scrollMask(.22);
    await capture(page, "fornada-" + width);

    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.locator('[data-cinematic-motion="static"]').waitFor();
    assert.equal(await scrollMask(-.15), await scrollMask(.7));
    assert.equal(await page.locator(".jk-bread-cut").evaluate(el => getComputedStyle(el).animationName), "none");
    await page.getByRole("link", { name: "Escolher meu pão" }).click();
    assert.equal(await page.locator(".jk-product").count(), 3);
    await page.getByRole("button", { name: "Todos", exact: true }).click();
    const search = page.getByRole("searchbox");
    await search.fill("chineque");
    assert.equal(await page.locator(".jk-product").count(), 3);
    await search.fill("nenhum-produto");
    await page.getByRole("button", { name: "Ver cardápio completo" }).click();
    assert.equal(await page.locator(".jk-product").count(), 23);
    const addBread = page.getByRole("button", { name: "Adicionar Pães caseiros Caseiro tradicional", exact: true });
    await addBread.click();
    await page.getByRole("button", { name: "Remover uma unidade de Pães caseiros Caseiro tradicional", exact: true }).click();
    assert.match(await page.locator(".jk-cart-header").innerText(), /Cesta \(0\)/);
    for (const [item, count] of [[addBread, 2], [page.getByRole("button", {name:"Adicionar Mini pizzas Carne com batata palha", exact:true}), 3], [page.getByRole("button", {name:"Adicionar Chinéque Amendoim", exact:true}), 1]]) {
      for (let n = 0; n < count; n++) await item.click();
    }
    assert.match(await page.locator(".jk-floater").innerText(), /32,50/);
    await page.reload();
    await page.getByRole("button", { name: /6 itens/ }).waitFor();
    await page.locator(".jk-floater button").click();
    const dialog = page.locator("dialog.jk-dialog");
    await dialog.getByRole("button", { name: "Continuar", exact: true }).click();
    await dialog.getByLabel("Seu nome").fill("Teste local");
    await dialog.getByLabel(width === 390 ? "Consultar entrega" : /retirada/i).check();
    if (width === 390) {
      for (const [field, value] of [["Rua / avenida", "Rua de teste"], ["Número","12"], ["Bairro","Bairro de teste"], ["Cidade","Curitiba"]]) {
        await dialog.getByLabel(field, {exact:true}).fill(value);
      }
    }
    await dialog.getByRole("button", { name: "Revisar pedido" }).click();
    assert.match(await dialog.innerText(), /32,50/);
    const send = dialog.getByRole("button", {name: "Enviar pedido pelo WhatsApp"});
    assert(await send.isDisabled());
    await dialog.getByRole("checkbox").check();
    await capture(page, "revisao-" + width);
    await send.click();
    await page.waitForURL("https://wa.me/**");
    assert.equal(handoff.pathname, "/554198798191");
    assert.match(handoff.searchParams.get("text"), /32,50/);
    assert.deepEqual(errors, []);
    await ctx.close();
    console.log("PASS", width, "px: SSR, máscara reversível, redução, widget, filtros, cesta, consentimento e handoff interceptado");
  }

  const staticPage = await browser.newPage({javaScriptEnabled: false});
  await staticPage.goto(base.origin + path);
  assert.equal(await staticPage.locator(".jk-product").count(), 23);
  assert(await staticPage.locator("#jk-oven-title").isVisible());
  assert(await staticPage.getByText(/Para montar a cesta e revisar/).isVisible());
  await staticPage.locator('.jk-oven a[href="#cardapio"]').click();
  assert.equal(new URL(staticPage.url()).hash, "#cardapio");
  await staticPage.goto(base.origin + "/portfolio?q=JK%20Del%C3%ADcias%20Gourmet");
  assert(await staticPage.locator('a[href="' + path + '"]').count() > 0);
  const popupPage = await browser.newPage();
  await popupPage.goto(base.origin + path + "?force_0web_popup_qa=1");
  const popup = popupPage.getByTestId("portfolio-upsell");
  await popup.waitFor();
  await popup.getByRole("button", {name:"Fechar aviso"}).click();
  await popup.waitFor({state:"hidden"});
  console.log("PASS fallback SSR, catálogo pesquisável e pop-up institucional dispensável");
} finally {
  await browser.close();
}
