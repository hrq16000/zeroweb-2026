import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import assert from "node:assert/strict";

const base = (process.env.E2E_BASE_URL || "http://127.0.0.1:8080").replace(/\/$/, "");
const origin = new URL(base).origin;
const path = "/servicos/site-express";
const expectedPrice = 499;
const proofs = ["/portfolio/amadu-cafe", "/portfolio/barbearia-do-guizao", "/portfolio/mikaela-diarista"];
const sizes = [[390,844,"reduce"],[768,1024,"no-preference"],[1440,900,"no-preference"]];
mkdirSync("artifacts", { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  for (const [width,height,reducedMotion] of sizes) {
    const context = await browser.newContext({ viewport:{width,height}, reducedMotion });
    // No checkout, lead, WhatsApp or other external request may be sent by QA.
    await context.route("**/*", route => {
      const req = route.request();
      return new URL(req.url()).origin === origin && ["GET","HEAD"].includes(req.method())
        ? route.continue() : route.abort();
    });
    try {
      const page = await context.newPage();
      page.on("pageerror", error=>console.error(`Site Express ${width} pageerror: ${error.message}`));
      const response = await page.goto(base + path, { waitUntil:"domcontentloaded" });
      assert.equal(response?.status(),200,"HTTP SSR");
      // Check server markup independently: the render-mode marker is assigned before
      // hydrateRoot/createRoot, so server DOM may disappear during the transition.
      const html = await response.text();
      // DOMParser ignores literal <h1> text embedded in the global recovery script.
      // This counts actual server-rendered headings, not JavaScript string templates.
      const ssrHeadings = await page.evaluate(markup => {
        const doc = new DOMParser().parseFromString(markup,"text/html");
        return [...doc.querySelectorAll("h1")].map(el=>({id:el.id,text:el.textContent}));
      }, html);
      assert.equal(ssrHeadings.length,1,`H1 no HTML inicial: ${JSON.stringify(ssrHeadings)}`);
      assert.equal(ssrHeadings[0].id,"sx-title","H1 principal no SSR");
      assert.match(ssrHeadings[0].text,/Seu negócio/);
      await page.waitForFunction(() => Boolean(window.__0WEB_RENDER_MODE__));
      await page.waitForLoadState("load");
      // Require one stable, visible H1 throughout browser paint frames before measuring.
      await page.waitForFunction(() => {
        const heading = document.getElementById("sx-title");
        const valid = heading?.tagName === "H1" && document.querySelectorAll("h1").length === 1 && heading.getBoundingClientRect().height > 0;
        if (!valid) {
          delete window.__siteExpressQaHeading;
          return false;
        }
        const previous = window.__siteExpressQaHeading;
        if (!previous || previous.element !== heading) {
          window.__siteExpressQaHeading = {element:heading,since:performance.now()};
          return false;
        }
        return performance.now() - previous.since >= 250;
      },undefined,{timeout:15000});
      await page.evaluate(()=>delete window.__siteExpressQaHeading);
      await page.locator("#sx-title").waitFor({state:"visible"});
      assert.equal(await page.locator("h1").count(),1,"H1 único após hidratação");
      assert.match(await page.locator("#sx-title").innerText(), /Seu negócio/);
      assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"),"https://0web.com.br"+path);
      assert.equal(await page.locator('meta[property="og:image"]').getAttribute("content"),"https://0web.com.br/images/servicos/site-express-r1-social.jpg");
      const social = await context.request.get(base + "/images/servicos/site-express-r1-social.jpg");
      assert.equal(social.status(),200);
      assert.match(social.headers()["content-type"],/image\/jpeg/i);
      const reject = page.getByRole("button", {name:/^Recusar$/i});
      if (await reject.isVisible().catch(()=>false)) await reject.click();
      await page.evaluate(async()=>{await document.fonts.ready;await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))});
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= document.documentElement.clientWidth+1),"overflow horizontal");
      assert.equal(await page.locator("#comprar").count(),1);
      const add = page.getByRole("button",{name:"Adicionar Site Express ao carrinho"});
      assert.equal(await add.count(),1,"painel único");
      assert.equal(await page.locator(".sx-hero").locator("#comprar").count(),1,"oferta no hero");
      await page.screenshot({path:`artifacts/site-express-${width}-hero.jpg`,type:"jpeg",quality:78});
      const offer = await page.locator("#comprar").boundingBox();
      assert(offer && offer.y < height,"início da oferta abaixo da primeira tela");
      if (width === 1440) {
        const box = await add.boundingBox();
        assert(box && box.y >= 0 && box.y+box.height <=height,"CTA desktop fora da primeira tela");
      }
      const question = page.getByRole("button",{name:"Tirar dúvida antes de comprar"});
      await question.click();
      const dialog = page.getByRole("dialog",{name:"Sugestão para sua solicitação"});
      await dialog.waitFor({state:"visible"});
      await dialog.getByRole("button",{name:"Fechar",exact:true}).click();
      await dialog.waitFor({state:"hidden"});
      await add.click();
      await add.focus();
      await page.keyboard.press("Enter");
      const cart = await page.evaluate(()=>JSON.parse(localStorage.getItem("0web_cart")||"[]"));
      assert.deepEqual(cart.filter(x=>x.slug==="site-express").map(x=>({price:x.price,qty:x.qty})),[{price:expectedPrice,qty:1}]);
      await page.locator("#exemplos").scrollIntoViewIfNeeded();
      const media=page.locator(".sx-proof-card img");
      assert.equal(await media.count(),proofs.length);
      for(let i=0;i<proofs.length;i++){
        await media.nth(i).scrollIntoViewIfNeeded();
        await media.nth(i).evaluate(img=>img.decode());
        const href=page.locator(`#exemplos a[href="${proofs[i]}"]`);
        assert.equal(await href.count(),1);
        const proofResponse=await context.request.get(base+proofs[i]);
        assert.equal(proofResponse.status(),200);
      }
      await page.locator("#exemplos").scrollIntoViewIfNeeded();
      await page.screenshot({path:`artifacts/site-express-${width}-proof.jpg`,type:"jpeg",quality:78});
      if(reducedMotion==="reduce") assert.equal(await media.first().evaluate(el=>getComputedStyle(el).transitionDuration),"0s");
      assert.equal(new URL(page.url()).pathname,path);
      console.log(`✓ Site Express ${width}×${height}: SSR, oferta, carrinho unitário, dúvida sem envio, vitrine, no overflow`);
    } finally { await context.close(); }
  }
} finally { await browser.close(); }
