import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const base=new URL(process.env.E2E_BASE_URL??"http://127.0.0.1:8080").origin;
const dir="artifacts/site-creation-r3";mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({args:["--disable-gpu"]});
const headers={"x-vercel-ip-country":"BR","x-vercel-ip-region":"PR","x-vercel-ip-country-region":"PR","x-vercel-ip-city":"Curitiba"};
async function isolatedPage(viewport){const p=await browser.newPage({viewport,deviceScaleFactor:1,reducedMotion:"reduce"});
 await p.route("**/*",async r=>{const req=r.request();if(new URL(req.url()).origin!==base||req.method()!=="GET")return r.abort();return r.continue({headers:{...req.headers(),...headers}})});return p}
try{
 for(const [slug,h1] of [["gosto-de-verao",/O VERÃO/],["alarmam",/Tranquilidade pra você/]]){
   const p=await isolatedPage({width:390,height:844});
   const res=await p.goto(base+"/portfolio/"+slug+"?0web_preview=1",{waitUntil:"domcontentloaded",timeout:60000});assert.equal(res?.status(),200);
   await p.getByRole("heading",{name:h1,level:1}).waitFor({timeout:30000});
   await p.evaluate(()=>document.fonts.ready);
   const close=p.getByRole("button",{name:"Fechar aviso",exact:true}).first();if(await close.isVisible())await close.click();
   await p.waitForFunction(()=>[...document.querySelectorAll("main img")].filter(img=>img.getBoundingClientRect().top<innerHeight&&img.getBoundingClientRect().bottom>0).every(img=>img.complete&&img.naturalWidth>0));
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
   await p.screenshot({path:dir+"/"+slug+"-390.png",animations:"disabled"});
   console.log("PASS captura real mobile",slug);await p.close();
 }
 for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
   const page=await isolatedPage({width,height});const errors=[];page.on("pageerror",e=>errors.push(e.message));
   await page.goto(base+"/servicos/criacao-de-sites?utm_source=synthetic-r3&utm_campaign=fixture",{waitUntil:"domcontentloaded",timeout:60000});
   const scope=page.locator("#sce-funil");await scope.waitFor({timeout:30000});
   await page.getByRole("button",{name:/Pareço menor/}).click();
   const cta=page.locator(".sce-need-panel [data-sce-funnel-entry=recomendador]");assert.equal(await cta.getAttribute("href"),"#sce-funil");await cta.click();
   await scope.getByRole("heading",{name:"Qual é o segmento do seu negócio?"}).waitFor({timeout:30000});
   assert.match(await scope.locator(".scf-picked").innerText(),/Preciso de um site profissional/);
   await scope.getByRole("button",{name:/Outro segmento/}).click();
   await scope.getByRole("button",{name:/Comércio/}).click();
   const confirm=scope.getByRole("button",{name:"Confirmar Curitiba/PR",exact:true});
   if(!await confirm.isVisible())await scope.locator("#sce-criacao-cidade").fill("Curitiba/PR");
   await confirm.waitFor({timeout:30000});
   await page.screenshot({path:dir+"/municipio-"+width+".png",animations:"disabled"});
   await confirm.click();await scope.getByRole("button",{name:/Mais clientes/}).click();
   await scope.getByRole("heading",{name:"Como podemos entrar em contato?"}).waitFor();
   await scope.locator("input[name=name]").fill("QA Sintético Não Enviar");
   await scope.locator("input[name=phone]").fill("41999990000");
   assert.equal(await scope.locator("button[type=submit]").isEnabled(),false);
   await scope.getByRole("checkbox").check();
   assert.equal(await scope.locator("button[type=submit]").isEnabled(),true);
   await page.screenshot({path:dir+"/contato-"+width+".png",animations:"disabled"});
   await scope.getByRole("button",{name:/Enviar meu diagnóstico/}).click();
   await scope.getByRole("alert").waitFor({timeout:30000});
   // All write requests were aborted by the route fence; retain data for retry.
   assert.equal(await scope.locator("input[name=name]").inputValue(),"QA Sintético Não Enviar");
   assert.equal(await scope.locator("button[type=submit]").isEnabled(),true);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2));
   assert.equal(errors.length,0,errors.join(";"));
   console.log("PASS",width,"intent, Outro, GEO, prioridade, consentimento, retry, nenhum envio real");await page.close();
 }
 // No real lead submission: only native wizard state transitions.
 const ctx=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const n=await ctx.newPage();await n.goto(base+"/api/public/criacao-de-sites");
 await n.getByRole("heading",{name:"Qual é a sua necessidade?"}).waitFor();
 await n.getByRole("button",{name:"Preciso de um site profissional"}).click();
 await n.getByRole("heading",{name:"Qual é o segmento do seu negócio?"}).waitFor();
 await n.getByRole("button",{name:"Outro segmento ↗"}).click();
 await n.getByRole("button",{name:"Comércio",exact:true}).click();
 await n.getByRole("heading",{name:"Em qual município você atende?"}).waitFor();
 await n.getByLabel("Escolha o estado").selectOption("PR");await n.getByRole("button",{name:"Mostrar municípios da UF"}).click();
 await n.getByLabel("Município",{exact:true}).selectOption("4106902");await n.getByRole("button",{name:"Confirmar município"}).click();
 await n.getByRole("button",{name:"Mais clientes",exact:true}).click();
 await n.getByRole("heading",{name:"Como podemos entrar em contato?"}).waitFor();
 assert.equal(await n.locator('meta[name=robots]').getAttribute("content"),"noindex,nofollow");
 assert.equal(await n.locator("input[name=ibge]").getAttribute("value"),"4106902");
 // Never submit native final contact in CI.
 console.log("PASS native no-JS 5 etapas, IBGE, noindex");await ctx.close();
}finally{await browser.close()}
