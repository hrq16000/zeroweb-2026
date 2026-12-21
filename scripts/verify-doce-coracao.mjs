#!/usr/bin/env node
/** QA real; NO-BRAND gera evidência para revisão humana, não PASS automático. */
import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
const base = (process.env.E2E_BASE_URL || "http://127.0.0.1:8080").replace(/\/$/, "");
const slug = "panificadora-doce-coracao-santo-antonio";
const dest = "seo-reports/doce-coracao-visual";
const entry = JSON.parse(readFileSync("src/config/portfolio-catalog.json", "utf8")).find(c => c.slug === slug);
assert.ok(entry, "projeto no catálogo");
const demo = entry.status === "draft";
const indexable = (demo && entry.live === true && entry.indexable === true) ||
  (entry.status === "published" && entry.live === true && entry.indexable !== false);
assert.ok((demo && (entry.indexable !== true || entry.live === true)) ||
  (entry.status === "published" && entry.live === true), "estado comercial e editorial coerente");
mkdirSync(dest, { recursive: true });
const browser = await chromium.launch({ headless: true, args: ["--no-sandbox"] });
const report = { checks: [], noBrand: { status: "REVIEW_REQUIRED", captures: [] } };
let failures = 0;
// CSSOM somente no frame raiz: não interfere nos iframes de mapas sob CSP.
const maskPage = async (page) => page.evaluate(() => {
  document.documentElement.style.setProperty("filter", "grayscale(1)", "important");
  for (const el of document.body.querySelectorAll("*")) {
    el.style.setProperty("color", "transparent", "important");
    el.style.setProperty("text-shadow", "none", "important");
    el.style.setProperty("background-image", "none", "important");
    if (el.matches("img,svg,video,iframe")) el.style.setProperty("opacity", "0", "important");
  }
});
try {
  for (const width of [390, 768, 834, 1440]) {
    const context = await browser.newContext({
      viewport: { width, height: width === 390 ? 844 : width === 768 ? 1000 : width === 834 ? 1112 : 900 },
      reducedMotion: "reduce", colorScheme: "light",
    });
    const page = await context.newPage();
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    let ok = false;
    try {
      const response = await page.goto(base + "/portfolio/" + slug + "?0web_preview=1",
        { waitUntil: "domcontentloaded", timeout: 45000 });
      assert.equal(response?.status(), 200, "HTTP 200 preview");
      await page.locator('[data-portfolio-composition="' + slug + '"]').waitFor({ timeout: 20000 });
      assert.match(await page.locator("h1").first().innerText(), /pão.*pausa.*coração/is);
      const robots = ((await page.locator('meta[name="robots"]').getAttribute("content")) || "")
        .toLowerCase().split(",").map(x => x.trim());
      if (!indexable) {
        assert.ok(robots.includes("noindex") && !robots.includes("index"),
          "revisão sem autorização editorial deve preservar noindex");
      } else {
        assert.ok(robots.includes("index") && robots.includes("follow") && !robots.includes("noindex") && !robots.includes("nofollow"),
          "portfólio público deve ser indexável, inclusive demonstração editorial");
      }
      const sitemap = await context.request.get(base + "/sitemap-portfolio.xml");
      assert.equal(sitemap.status(), 200, "sitemap de portfólios disponível");
      const ownUrl = "https://0web.com.br/portfolio/" + slug;
      assert.equal((await sitemap.text()).includes("<loc>" + ownUrl + "</loc>"), indexable,
        "sitemap deve refletir a autorização de descoberta editorial");
      assert.equal(await page.locator('link[rel="canonical"]').first().getAttribute("href"),
        "https://0web.com.br/portfolio/" + slug);
      assert.ok((await page.locator('meta[property="og:image"]').first().getAttribute("content") || "").includes(slug));
      const schemas = await page.locator('script[type="application/ld+json"]').allTextContents();
      assert.ok(schemas.some(s => s.includes("Bakery")), "schema Bakery");
      // The server-rendered heading can appear before the hydrated sections settle.
      for (const section of ["momentos", "sabores", "localizacao", "redes", "perguntas"]) {
        const target = page.locator("#" + section);
        await target.waitFor({ state: "visible", timeout: 20000 });
        assert.equal(await target.count(), 1, "seção " + section);
      }
      assert.ok(await page.locator('a[href*="google.com/maps"]').count() > 0);
      assert.ok(await page.locator('a[href*="instagram.com/docecoracao.mina"]').count() > 0);
      const hero = page.locator('img[src*="hero-ilustracao.svg"]');
      await hero.scrollIntoViewIfNeeded();
      assert.ok(await hero.evaluate(el => el.complete && el.naturalWidth > 100), "ilustração");
      const overflow = await page.evaluate(() => Math.max(0,document.documentElement.scrollWidth-innerWidth));
      assert.ok(overflow <= 2, "overflow horizontal " + overflow);
      await page.screenshot({ path: dest + "/" + width + ".png", fullPage: true, animations: "disabled" });
      if (width === 834) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: dest + "/834-viewport.png", animations: "disabled" });
      }
      const links = page.locator('[data-portfolio-conversion="static-info"] [data-static-info-link]');
      assert.equal(await links.count(), 4, "quatro CTAs informativos");
      for (let i=0;i<4;i++) {
        const link = links.nth(i);
        const target = await link.getAttribute("href");
        assert.match(target, /^#(?:localizacao|perguntas)$/);
        await link.click();
        assert.equal(await page.locator(target).count(), 1, "seção de destino presente");
      }
      // Repete o contrato de mídia do E2E geral depois da navegação pelos CTAs.
      const images = await page.locator('[data-portfolio-conversion="static-info"] img').all();
      assert.equal(images.length, 4, "quatro imagens editoriais previstas");
      for (const image of images) {
        const source = await image.getAttribute("src");
        await image.scrollIntoViewIfNeeded();
        try {
          const handle = await image.elementHandle();
          await page.waitForFunction(el => el.complete && el.naturalWidth > 0, handle, { timeout: 10000 });
          await image.evaluate(el => el.decode());
        } catch (error) { throw new Error("imagem não carregada/decodificada: " + source + " — " + error); }
      }
      assert.equal(await page.locator('[data-funnel-cta="portfolio"], [data-funnel-provider-trigger], iframe[data-funnel-provider="jotform"]').count(), 0, "sem captação comercial ou Jotform");
      assert.deepEqual(errors, [], "erros JavaScript");
      ok = true;
      console.log("[doce-coracao] PASS "+width+": preview SEO, 4 CTAs informativos, ausência de captação, 4 imagens carregadas/decodificadas, overflow, JS");
    } catch(e) {
      failures++;
      console.error("[doce-coracao] FAIL "+width+": "+e);
      await page.screenshot({path:dest+"/"+width+"-failure.png",fullPage:true}).catch(()=>{});
    }
    report.checks.push({width,result:ok?"PASS":"FAIL"});
    for (const peer of [slug,"cantinho-da-tia-mari","agropet-filt"]) {
      if((width===768||width===834)&&peer!==slug)continue;
      try {
        const response=await page.goto(base+"/portfolio/"+peer+"?0web_preview=1",
          {waitUntil:"domcontentloaded",timeout:30000});
        assert.equal(response?.status(),200);
        await page.waitForLoadState("load",{timeout:10000}).catch(()=>{});
        await maskPage(page);
        const name=width+"-nobrand-"+peer+".png";
        await page.screenshot({path:dest+"/"+name,fullPage:true,animations:"disabled"});
        report.noBrand.captures.push({width,slug:peer,file:name});
      } catch(e) {
        failures++;console.error("[doce-coracao] NO-BRAND capture FAIL "+width+" "+peer+": "+e);
      }
    }
    await context.close();
  }
} finally {
  writeFileSync(dest+"/report.json",JSON.stringify(report,null,2)+"\n");
  await browser.close();
}
console.log("[doce-coracao] NO-BRAND: capturas para revisão; PASS não automático.");
process.exit(failures?1:0);
