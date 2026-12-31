import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync } from "node:fs";
const base=new URL(process.env.E2E_BASE_URL??"http://127.0.0.1:8080").origin;
const query="?utm_source=qa-r16&utm_campaign=malha-r16";
const vert=["restaurantes","advocacia","imobiliarias","clinicas","oficinas","lojas","comercios","beleza","prestadores-de-servicos"];
const targets=["/sites","/cases","/portfolio-em","/portfolio"];
mkdirSync("artifacts/r16-editorial",{recursive:true});
const browser=await chromium.launch({args:["--disable-gpu"]});
async function open(page,path){const res=await page.goto(base+path+query,{waitUntil:"domcontentloaded",timeout:60000});assert.equal(res?.status(),200);assert(await page.locator("h1").first().isVisible());}
async function network(page){const as=page.locator(".vertical-network nav a");assert.equal(await as.count(),4);const hrefs=await as.evaluateAll(nodes=>nodes.map(n=>n.getAttribute("href")));for(const path of targets)assert(hrefs.some(h=>{const u=new URL(h,base);return u.pathname===path && u.searchParams.get("utm_source")==="qa-r16"&&u.searchParams.get("utm_campaign")==="malha-r16"}),path);}
try{
 for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
  for(const slug of ["advocacia","comercios"]){
   const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce"});await page.route("**/*",r=>new URL(r.request().url()).origin===base&&r.request().method()==="GET"?r.continue():r.abort());
   const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await open(page,"/sites/"+slug);const legal=slug==="advocacia";
   const section=page.locator(legal?".vertical-legal-depth":".vertical-commerce-depth");await section.waitFor();
   assert.equal(await page.locator("h1").count(),1);
   assert(await section.evaluate(el=>el.scrollWidth<=el.clientWidth+2),"overflow na seção editorial");
   const groups=section.locator("button[aria-pressed]");
    // SSR may hand off to the lazy hydrated route; require the actual controls, not the transient shell.
    await page.waitForFunction(async (selector) => {
      const ready=()=>Boolean(window.__0WEB_RENDER_MODE__)&&document.querySelectorAll(`${selector} button[aria-pressed]`).length===3&&(!document.getElementById("hydration-fallback")||!document.getElementById("hydration-fallback").getClientRects().length);
      if(!ready())return false; await new Promise(requestAnimationFrame); return ready();
    }, legal?".vertical-legal-depth":".vertical-commerce-depth", {timeout:30000});
    // Render-mode is set before React commits. Let deferred route requests finish
    // and use locator's auto-wait on the actual third control before interaction.
    await page.waitForLoadState("networkidle",{timeout:10000}).catch(()=>{});
    await groups.nth(2).waitFor({state:"visible",timeout:30000});
    await groups.nth(1).click({timeout:30000});
    // Inspect the committed interaction, not a pre-hydration SSR snapshot.
    await page.waitForFunction(selector=>{
      const controls=document.querySelectorAll(`${selector} button[aria-pressed]`);
      return controls.length===3&&controls[1].getAttribute("aria-pressed")==="true";
    },legal?".vertical-legal-depth":".vertical-commerce-depth",{timeout:30000});
    assert.equal(await groups.count(),3);
    assert.equal(await groups.nth(1).getAttribute("aria-pressed"),"true");
   assert.equal(await section.locator(legal?".vertical-legal-stack":".vertical-commerce-device").getAttribute(legal?"data-chapter":"data-stage"),"1");
   await groups.nth(2).focus();await page.keyboard.press("Enter");assert.equal(await groups.nth(2).getAttribute("aria-pressed"),"true");
   const detail=section.locator(legal?".vertical-legal-sheet":".vertical-commerce-copy");assert.equal(await detail.evaluate(el=>getComputedStyle(el).animationName),"none");
   if(!legal){assert.equal(await section.locator(".vertical-commerce-project").count(),2);for(const img of await section.locator(".vertical-commerce-project img").all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());assert(await img.evaluate(el=>el.naturalWidth>0));}await section.locator("details summary").first().click();assert(await section.locator("details").first().evaluate(el=>el.open));}
   assert.equal(await section.locator("form").count(),0);
   await network(page);await section.evaluate(el=>el.scrollIntoView({block:"start"}));await page.screenshot({path:"artifacts/r16-editorial/"+slug+"-"+width+".png",animations:"disabled"});
   await detail.scrollIntoViewIfNeeded();await page.screenshot({path:"artifacts/r16-editorial/"+slug+"-interacao-"+width+".png",animations:"disabled"});
   assert.equal(errors.length,0,errors.join(";"));console.log("PASS",slug,width,"3 estágios, teclado, reduced-motion, UTM, sem formulário, sem overflow");
   await page.close();
  }
 }
 const page=await browser.newPage({javaScriptEnabled:false,viewport:{width:390,height:844}});await page.route("**/*",r=>new URL(r.request().url()).origin===base&&r.request().method()==="GET"?r.continue():r.abort());await open(page,"/sites");assert.equal(await page.locator("section[aria-labelledby='segmentos-title'] a[href*='/sites/']").count(),9);
 for(const slug of vert){await open(page,"/sites/"+slug);await network(page);assert.equal(await page.locator('link[rel="canonical"]').count(),1);console.log("PASS SSR rede e canonical",slug);}
 await page.close();
}finally{await browser.close()}
