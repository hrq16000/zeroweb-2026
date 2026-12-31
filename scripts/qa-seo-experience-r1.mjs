import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const base=new URL(process.env.E2E_BASE_URL??"http://127.0.0.1:8080").origin;
const dir="artifacts/site-creation-r3";mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({args:["--disable-gpu"]});
const headers={"x-vercel-ip-country":"BR","x-vercel-ip-region":"PR","x-vercel-ip-country-region":"PR","x-vercel-ip-city":"Curitiba"};
try{
 for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
  const page=await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce"});
  try{
   await page.route("**/*",r=>new URL(r.request().url()).origin===base&&r.request().method()==="GET"?r.continue({headers:{...r.request().headers(),...headers}}):r.abort());
   const response=await page.goto(base+"/servicos/seo?utm_source=synthetic-seo&utm_campaign=fixture",{waitUntil:"domcontentloaded",timeout:60000});
   assert.equal(response?.status(),200);
   await page.waitForFunction(()=>Boolean(window.__0WEB_RENDER_MODE__),{},{timeout:30000});
   await page.waitForLoadState("networkidle",{timeout:10000}).catch(()=>{});
   const hero=page.locator(".seo-hero");await hero.waitFor();
   const cta=hero.getByRole("link",{name:/Solicitar diagnóstico de SEO/});
   assert.equal(await cta.getAttribute("href"),"#seo-diagnostico");
   const ctaBounds=await cta.evaluate(el=>({top:el.getBoundingClientRect().top,bottom:el.getBoundingClientRect().bottom,viewport:innerHeight}));
   console.log("SEO CTA first fold",width,JSON.stringify(ctaBounds));
   assert(ctaBounds.top>=0&&ctaBounds.bottom<=ctaBounds.viewport,"CTA integral na primeira dobra");
   await page.screenshot({path:dir+"/seo-hero-"+width+".png",animations:"disabled"});
   await hero.getByRole("button",{name:/Cidade e região/}).click();assert.equal(await hero.getByRole("button",{name:/Cidade e região/}).getAttribute("aria-pressed"),"true");
   assert.match(await hero.locator(".seo-instrument-caption").innerText(),/SEO local/);
   const ex=page.locator(".seo-example");await ex.getByRole("button",{name:/Busca longa · serviço/}).click();
   await ex.getByRole("button",{name:"Sem contexto",exact:true}).click();
   assert.match(await ex.locator(".seo-search-result h3").innerText(),/Página inicial/);
   await ex.getByRole("button",{name:"Com contexto",exact:true}).click();
   assert.match(await ex.locator(".seo-search-result h3").innerText(),/São José dos Pinhais/);
   await ex.evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}));await page.screenshot({path:dir+"/seo-comparativo-"+width+".png",animations:"disabled"});
   assert.equal(await page.locator(".seo-network-links a").count(),6);
   assert.equal(await page.locator("link[rel=canonical]").getAttribute("href"),"https://0web.com.br/servicos/seo");
   assert.match(await page.locator("meta[name=robots]").getAttribute("content"),/index, follow/);
   const scope=page.locator("#seo-diagnostico");
   await cta.click(); await scope.getByRole("button",{name:"Meu site não aparece no Google",exact:false}).click();
   await scope.getByRole("button",{name:/Outro segmento/}).click();
   await scope.getByRole("button",{name:/Comércio/}).click();
   const confirm=scope.getByRole("button",{name:"Confirmar Curitiba/PR",exact:true});
   if(!await confirm.isVisible())await scope.locator("#seo-cidade").fill("Curitiba/PR");
   await confirm.waitFor({timeout:30000});await confirm.click();
   await scope.getByRole("button",{name:/Mais clientes/}).click();
   await scope.locator("input[name=name]").fill("QA Sintético Não Enviar");
   await scope.locator("input[name=phone]").fill("41999990000");
   assert.equal(await scope.locator("button[type=submit]").isEnabled(),false);
   await scope.getByRole("checkbox").check();assert.equal(await scope.locator("button[type=submit]").isEnabled(),true);
   await scope.locator(".scf-panel").evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}));await page.screenshot({path:dir+"/seo-funil-"+width+".png",animations:"disabled"});
   // Network fence above blocks every write, including simulated final click.
   await scope.getByRole("button",{name:/Enviar meu diagnóstico/}).click();await scope.getByRole("alert").waitFor({timeout:30000});
   assert.equal(await scope.locator("input[name=name]").inputValue(),"QA Sintético Não Enviar");
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"overflow horizontal");
   assert(await page.locator("#seo-plano").isVisible());
   console.log("PASS SEO",width,"radar, SERP, GEO, consentimento, retry e plano; nenhum envio real");
  }catch(error){await page.screenshot({path:dir+"/seo-falha-"+width+".png",animations:"disabled"}).catch(()=>{});throw error}finally{await page.close()}
 }
 const context=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const n=await context.newPage();await n.route("**/*",r=>{
   const req=r.request();if(new URL(req.url()).origin!==base)return r.abort();
   if(req.method()==="GET")return r.continue();
   if(req.method()==="POST"&&req.url()===base+"/api/public/seo"&&!new URLSearchParams(req.postData()??"").has("_submit"))return r.continue();
   return r.abort();
 });
 await n.goto(base+"/api/public/seo");
 assert.equal(await n.locator("meta[name=robots]").getAttribute("content"),"noindex,nofollow");
 await n.getByRole("button",{name:"Meu site não aparece no Google",exact:true}).click();
 await n.getByRole("button",{name:"Outro segmento ↗"}).click();
 await n.getByRole("button",{name:"Comércio",exact:true}).click();
 await n.getByLabel("Escolha o estado").selectOption("PR");await n.getByRole("button",{name:"Mostrar municípios da UF"}).click();
 await n.getByRole("combobox",{name:"Município",exact:true}).selectOption("4106902");await n.getByRole("button",{name:"Confirmar município"}).click();
 await n.getByRole("button",{name:"Mais clientes",exact:true}).click();
 await n.getByRole("heading",{name:"Como podemos entrar em contato?"}).waitFor();
 for(const field of await n.locator("input[name=ibge]").all())assert.equal(await field.getAttribute("value"),"4106902");
 console.log("PASS SEO fallback nativo, sem POST final");await context.close();
}finally{await browser.close()}
