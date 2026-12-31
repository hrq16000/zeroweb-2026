import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
import { chromium } from "playwright";
import { readEvidence, validateEvidence } from "./portfolio-evidence.mjs";
const slug="campanella-pizzaria";
const base=new URL(process.env.E2E_BASE_URL??"http://127.0.0.1:8080").origin;
const menu="https://pedido.brendi.com.br/campanella-centro?utm_source=brendi&v=PECAPELOLINK";
assert.deepEqual(validateEvidence(slug,readEvidence(slug)),[]);
mkdirSync("artifacts/campanella-r1",{recursive:true});
const browser=await chromium.launch({args:["--disable-gpu"]});
try {
 for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"no-preference"});
  const errs=[];page.on("pageerror",e=>errs.push(e.message));
  await page.route("**/*",r=>{const req=r.request();return new URL(req.url()).origin===base&&req.method()==="GET"?r.continue():r.abort()});
  const res=await page.goto(base+"/portfolio/"+slug+"?0web_preview=1",{waitUntil:"domcontentloaded",timeout:60000});
  assert.equal(res?.status(),200);
  const content=page.locator("[data-portfolio-client-content] .cp-page");
  await content.waitFor({timeout:30000});
  assert.equal(await page.locator("h1").count(),1);
  await content.locator(".cp-hero-art img").evaluate(x=>x.decode());
  await page.evaluate(()=>document.fonts.ready);
  assert(await content.locator(".cp-hero-art img").evaluate(x=>x.naturalWidth>0));
  const links=await content.locator("a[href*='pedido.brendi.com.br']").evaluateAll(as=>as.map(a=>a.getAttribute("href")));
  assert(links.length>=5&&links.every(h=>h===menu));
  assert.equal(await content.locator("form").count(),0);
  assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
  assert.equal(await content.locator(".cp-cut-lines line").count(),8);
  await page.screenshot({path:"artifacts/campanella-r1/"+width+".png",animations:"disabled"});
  if(width===1440){
   const tilt=content.locator(".cp-hero-art");
   await tilt.hover({position:{x:100,y:100}});
   assert.notEqual(await content.locator(".cp-hero").evaluate(el=>el.style.getPropertyValue("--ry")),"");
   await page.mouse.move(1,1);
  }
  await content.locator("button",{hasText:"Master"}).click();
  assert.equal(await content.locator(".cp-cut-lines line").count(),16);
  assert.equal(await content.locator(".cp-number").innerText(),"16");
  await content.locator("button",{hasText:"Pequena"}).focus();
  await page.keyboard.press("Enter");
  assert.equal(await content.locator(".cp-cut-lines line").count(),4);
  assert.equal(await content.locator(".cp-number").innerText(),"4");
  await content.locator(".cp-wheel-stage").scrollIntoViewIfNeeded();
  await page.screenshot({path:"artifacts/campanella-r1/roda-"+width+".png",animations:"disabled"});
  await content.locator(".cp-faq details summary").first().click();
  assert(await content.locator(".cp-faq details").first().evaluate(el=>el.open));
  assert(!errs.length,errs.join(";"));
  await page.close();console.log("PASS Campanella",width,"marca real, 8→16→4 fatias, teclado, FAQ, menu oficial, nenhum formulário, sem overflow");
 }
 const mobile=await browser.newPage({viewport:{width:390,height:844},reducedMotion:"reduce"});
 await mobile.route("**/*",r=>new URL(r.request().url()).origin===base&&r.request().method()==="GET"?r.continue():r.abort());
 await mobile.goto(base+"/portfolio/"+slug+"?0web_preview=1",{waitUntil:"domcontentloaded"});
 assert.equal(await mobile.locator(".cp-scroll-indicator i").evaluate(el=>getComputedStyle(el).animationName),"none");
 await mobile.locator(".cp-page button",{hasText:"Big"}).click();
 assert.equal(await mobile.locator(".cp-cut-lines line").count(),12);
 await mobile.close();console.log("PASS reduced motion e seleção de fatias");
 const ssr=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});
 await ssr.route("**/*",r=>new URL(r.request().url()).origin===base&&r.request().method()==="GET"?r.continue():r.abort());
 const res=await ssr.goto(base+"/portfolio/"+slug+"?0web_preview=1",{waitUntil:"domcontentloaded"});
 assert.equal(res?.status(),200);
 assert(await ssr.locator(".cp-page h1").isVisible());
 assert(await ssr.locator(".cp-page .cp-brand img").first().isVisible());
 assert.equal(await ssr.locator(".cp-hero a[href*='pedido.brendi.com.br']").count(),1);
 await ssr.close();console.log("PASS SSR sem JS e menu externo sem pedido real");
}finally{await browser.close()}
