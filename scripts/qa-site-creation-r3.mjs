import assert from "node:assert/strict";
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const base=new URL(process.env.E2E_BASE_URL??"http://127.0.0.1:8080").origin;
const dir="artifacts/site-creation-r3";mkdirSync(dir,{recursive:true});
const browser=await chromium.launch({args:["--disable-gpu"]});
const headers={"x-vercel-ip-country":"BR","x-vercel-ip-region":"PR","x-vercel-ip-country-region":"PR","x-vercel-ip-city":"Curitiba"};
async function isolatedPage(viewport){const p=await browser.newPage({viewport,deviceScaleFactor:1,reducedMotion:"reduce"});
 await p.route("**/*",async r=>{const req=r.request();if(new URL(req.url()).origin!==base||req.method()!=="GET")return r.abort();return r.continue({headers:{...req.headers(),...headers}})});return p}
const failures=[];
async function check(name,page,body){
 try{await body();console.log("PASS",name)}
 catch(error){failures.push(name+": "+String(error.message??error));console.error("FAIL",name,String(error.message??error));await page.screenshot({path:dir+"/failure-"+name+".png",animations:"disabled"}).catch(()=>{});}
}
async function feature(width,height,name,run){
 const page=await isolatedPage({width,height});const errors=[];page.on("pageerror",e=>errors.push(e.message));
 await check(name+"-"+width,page,async()=>{
   await page.goto(base+"/servicos/criacao-de-sites?utm_source=synthetic-r3&utm_campaign=fixture",{waitUntil:"domcontentloaded",timeout:60000});
   await page.waitForFunction(()=>Boolean(window.__0WEB_RENDER_MODE__),{},{timeout:30000});
   await page.waitForLoadState("networkidle",{timeout:10000}).catch(()=>{});
   const scope=page.locator("#sce-funil");await scope.waitFor({timeout:30000});
   await run(page,scope);
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),"overflow horizontal");
   assert.equal(errors.length,0,errors.join(";"));
 });
 await page.close();
}
try{
 for(const [slug,h1] of [["gosto-de-verao",/O VERÃO/],["alarmam",/Tranquilidade pra você/]]){
   const p=await isolatedPage({width:390,height:844});
   await check("capture-"+slug,p,async()=>{
   const res=await p.goto(base+"/portfolio/"+slug+"?0web_preview=1",{waitUntil:"domcontentloaded",timeout:60000});assert.equal(res?.status(),200);
   const heading=p.getByRole("heading",{name:h1,level:1});
   await p.waitForFunction(()=>Boolean(window.__0WEB_RENDER_MODE__),{},{timeout:30000});
   await p.waitForLoadState("networkidle",{timeout:10000}).catch(()=>{});
   await heading.waitFor({timeout:30000});
   await p.evaluate(()=>document.fonts.ready);
   const close=p.getByRole("button",{name:"Fechar aviso",exact:true}).first();if(await close.isVisible())await close.click();
   await p.evaluate(()=>window.scrollTo(0,0));
   await p.waitForFunction(()=>{
     const h=document.querySelector("main h1")??document.querySelector("h1");
     const visible=img=>img.getBoundingClientRect().top<innerHeight&&img.getBoundingClientRect().bottom>0;
     const imgs=[...document.querySelectorAll("main img")].filter(visible);
     const heroMedia=imgs.length>0||Boolean(document.querySelector(".alarmam .hero svg.plan g"));
     return h&&h.getClientRects().length>0&&document.body.innerText.trim().length>200&&heroMedia&&imgs.every(img=>img.complete&&img.naturalWidth>0)&&(!document.getElementById("hydration-fallback")||!document.getElementById("hydration-fallback").getClientRects().length);
   },{},{timeout:30000});
   await heading.waitFor();
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true);
   const png=await p.screenshot({path:dir+"/"+slug+"-390.png",animations:"disabled"});
   assert(png.byteLength>10000,"captura vazia ou transição de hidratação: "+slug);
   console.log("PASS captura real mobile",slug);
   });await p.close();
 }
 for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
 await feature(width,height,"modal",async(page)=>{
   const works=page.locator("#sce-projetos");
   await works.getByRole("button",{name:"Beleza e serviços",exact:true}).click();
   const card=works.locator(".sce-card").getByRole("link",{name:"Abrir projeto real ↗",exact:true});await card.waitFor();assert.equal(await card.count(),1);
   assert.equal(await card.getAttribute("target"),"_blank");
   await card.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
   await card.scrollIntoViewIfNeeded();
   const previousScroll=await page.evaluate(()=>scrollY);
   // Record the exact scroll position of the actual activation, before React
   // opens the dialog. Playwright may independently scroll to make a click actionable.
   await card.evaluate(el=>el.addEventListener("click",()=>{
     document.documentElement.dataset.qaModalActivationY=String(window.scrollY);
   },{capture:true,once:true}));
   await card.click();const activation=await page.evaluate(()=>Number(document.documentElement.dataset.qaModalActivationY));assert(Number.isFinite(activation),"capturar posição exata da ativação");const dialog=page.locator(".sce-project-dialog[open]");await dialog.waitFor();
   assert.match(await dialog.getByRole("heading",{level:2}).innerText(),/Barbearia do Guizão/);
   await dialog.getByRole("button",{name:"Celular",exact:true}).click();
   const picture=dialog.locator(".sce-project-preview img");await picture.evaluate(img=>img.decode());assert(await picture.evaluate(img=>img.naturalWidth>0));
   const live=dialog.getByRole("link",{name:/Prévia ao vivo/});assert.equal(await live.getAttribute("target"),"_blank");assert.equal(await live.getAttribute("href"),"/portfolio/barbearia-do-guizao");
   await page.screenshot({path:dir+"/ficha-"+width+".png",animations:"disabled"});
   await page.keyboard.press("Escape");await dialog.waitFor({state:"hidden"});
   await page.waitForFunction(()=>document.activeElement?.matches(".sce-card a[aria-haspopup=dialog]"));
   const recovered=await page.waitForFunction(y=>Math.abs(scrollY-y)<8,activation,{timeout:5000}).then(()=>true,()=>false);
   const after=await page.evaluate(()=>scrollY);
   console.log("modal scroll",width,JSON.stringify({beforeActionableClick:previousScroll,activation,after,delta:after-activation}));
   assert(recovered&&Math.abs(after-activation)<8,"preservar rolagem exata da vitrine na ativação");
   assert.equal(await works.getByRole("button",{name:"Beleza e serviços",exact:true}).getAttribute("aria-pressed"),"true");
   await works.getByRole("button",{name:"Todos",exact:true}).click();

 });
 await feature(width,height,"comparador-guias-teia",async(page)=>{
   const comparison=page.locator(".sce-cmp");await comparison.scrollIntoViewIfNeeded();
   for(const img of await comparison.locator("img").all()){await img.evaluate(el=>el.decode());assert(await img.evaluate(el=>el.naturalWidth>0));}
   const slider=comparison.locator("input[type=range]");await slider.focus();await page.keyboard.press("Home");
   assert.equal(await slider.inputValue(),"0");await page.keyboard.press("End");assert.equal(await slider.inputValue(),"100");await page.keyboard.press("ArrowLeft");
   assert.equal(await slider.inputValue(),"99");const bar=await slider.boundingBox();assert(bar);await slider.click({position:{x:bar.width/2,y:bar.height/2}});assert(Number(await slider.inputValue())>=40&&Number(await slider.inputValue())<=60);
   await page.screenshot({path:dir+"/comparador-"+width+".png",animations:"disabled"});
   const guides=page.locator(".sce-ed-grid .sce-guide-cover");assert.equal(await guides.count(),3);
   for(const img of await guides.all()){await img.scrollIntoViewIfNeeded();await img.evaluate(el=>el.decode());assert(await img.evaluate(el=>el.naturalWidth>0));}
   await page.locator(".sce-ed-grid").evaluate(el=>el.scrollIntoView({block:"start"}));
   await page.screenshot({path:dir+"/guias-"+width+".png",animations:"disabled"});
   const mesh=page.locator(".sce-network a");assert.equal(await mesh.count(),12);
   assert.equal(await page.locator("[data-sce-motion-ready]").count(),0,"reduced motion deve evitar armar animações");

 });
 await feature(width,height,"assinaturas-r42",async(page)=>{
   const canvas=page.locator(".sce-grass");
   await canvas.scrollIntoViewIfNeeded();
   await page.waitForFunction(()=>{const c=document.querySelector(".sce-grass");return c instanceof HTMLCanvasElement && c.getContext("2d").getImageData(0,0,1,1).data[3]===255});
   const before=await canvas.evaluate(c=>c.toDataURL());
   await page.getByRole("button",{name:"Cortar faixa",exact:true}).click();
   assert.notEqual(await canvas.evaluate(c=>c.toDataURL()),before,"corte acessível realmente altera a superfície");
   await page.getByRole("button",{name:"Restaurar",exact:true}).click();
   assert.equal(await canvas.evaluate(c=>c.toDataURL()),before,"restauração determinística");
   await canvas.evaluate(c=>c.scrollIntoView({block:"center",behavior:"instant"}));
   const b=await canvas.boundingBox();assert(b);
   await page.mouse.move(b.x+b.width*.2,b.y+b.height*.55);await page.mouse.move(b.x+b.width*.8,b.y+b.height*.55,{steps:8});
   assert.notEqual(await canvas.evaluate(c=>c.toDataURL()),before,"ponteiro muda os pixels do gramado");
   await page.screenshot({path:dir+"/gramado-"+width+".png",animations:"disabled"});
   const phone=page.locator("#sce-phone-range");await phone.focus();await page.keyboard.press("Home");
   const assembled=await page.locator(".sce-layer-4").evaluate(el=>getComputedStyle(el).transform);
   await page.keyboard.press("End");
   assert.equal(await phone.inputValue(),"100");
   assert.notEqual(await page.locator(".sce-layer-4").evaluate(el=>getComputedStyle(el).transform),assembled,"camadas separam em profundidade");
   await page.locator(".sce-phone-stage").evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
   await page.screenshot({path:dir+"/aparelho-"+width+".png",animations:"disabled"});
   const stay=page.locator("#sce-stay-range"), photo=page.locator(".sce-stay-photo");
   await photo.scrollIntoViewIfNeeded();await photo.evaluate(el=>el.decode());assert(await photo.evaluate(el=>el.naturalWidth>0));
   await stay.focus();await page.keyboard.press("Home");
   const day=await photo.evaluate(el=>getComputedStyle(el).filter);
   await page.keyboard.press("End");assert.equal(await stay.inputValue(),"100");
   assert.notEqual(await photo.evaluate(el=>getComputedStyle(el).filter),day,"iluminação muda com slider");
   await page.locator(".sce-stay-stage").evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
   await page.screenshot({path:dir+"/hospedagem-"+width+".png",animations:"disabled"});
 });
 await feature(width,height,"funil",async(page,scope)=>{
   await page.getByRole("button",{name:/Pareço menor/}).click();
   const cta=page.locator(".sce-need-panel [data-sce-funnel-entry=recomendador]");assert.equal(await cta.getAttribute("href"),"#sce-funil");await cta.click();
   await scope.getByRole("heading",{name:"Qual é o segmento do seu negócio?"}).waitFor({timeout:30000});
   assert.match(await scope.locator(".scf-picked").innerText(),/Preciso de um site profissional/);
   await scope.getByRole("button",{name:/Outro segmento/}).click();
   await scope.getByRole("button",{name:/Comércio/}).click();
   const confirm=scope.getByRole("button",{name:"Confirmar Curitiba/PR",exact:true});
   if(!await confirm.isVisible())await scope.locator("#sce-criacao-cidade").fill("Curitiba/PR");
   await confirm.waitFor({timeout:30000});
   await scope.locator(".scf-panel").evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}));
   await page.screenshot({path:dir+"/municipio-"+width+".png",animations:"disabled"});
   await confirm.click();await scope.getByRole("button",{name:/Mais clientes/}).click();
   await scope.getByRole("heading",{name:"Como podemos entrar em contato?"}).waitFor();
   await scope.locator("input[name=name]").fill("QA Sintético Não Enviar");
   await scope.locator("input[name=phone]").fill("41999990000");
   assert.equal(await scope.locator("button[type=submit]").isEnabled(),false);
   await scope.getByRole("checkbox").check();
   assert.equal(await scope.locator("button[type=submit]").isEnabled(),true);
   await scope.locator(".scf-panel").evaluate(el=>el.scrollIntoView({block:"start",behavior:"instant"}));
   await page.screenshot({path:dir+"/contato-"+width+".png",animations:"disabled"});
   await scope.getByRole("button",{name:/Enviar meu diagnóstico/}).click();
   await scope.getByRole("alert").waitFor({timeout:30000});
   // All write requests were aborted by the route fence; retain data for retry.
   assert.equal(await scope.locator("input[name=name]").inputValue(),"QA Sintético Não Enviar");
   assert.equal(await scope.locator("button[type=submit]").isEnabled(),true);

   console.log("PASS",width,"intent, Outro, GEO, prioridade, consentimento, retry, nenhum envio real");
 });
 }
 const touch=await browser.newPage({viewport:{width:390,height:844},hasTouch:true,reducedMotion:"reduce"});
 await check("gramado-toque",touch,async()=>{
   await touch.route("**/*",r=>new URL(r.request().url()).origin===base&&r.request().method()==="GET"?r.continue():r.abort());
   await touch.goto(base+"/servicos/criacao-de-sites",{waitUntil:"domcontentloaded"});
   const canvas=touch.locator(".sce-grass");await canvas.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
   await touch.waitForFunction(()=>document.querySelector(".sce-grass")?.getContext("2d").getImageData(0,0,1,1).data[3]===255);
   const before=await canvas.evaluate(c=>c.toDataURL());const b=await canvas.boundingBox();assert(b);
   await touch.touchscreen.tap(b.x+b.width*.5,b.y+b.height*.55);
   assert.notEqual(await canvas.evaluate(c=>c.toDataURL()),before,"toque real altera pixels");
 });await touch.close();
 // Motion is progressive, reversible and never required for content.
 const moving=await browser.newPage({viewport:{width:1440,height:900},reducedMotion:"no-preference"});
 await check("motion",moving,async()=>{
 await moving.route("**/*",r=>new URL(r.request().url()).origin===base&&r.request().method()==="GET"?r.continue():r.abort());
 await moving.goto(base+"/servicos/criacao-de-sites",{waitUntil:"domcontentloaded"});
 await moving.locator(".sce-showcase[data-sce-motion-ready=true]").waitFor({timeout:30000});
 const chapter=moving.locator(".sce-need-panel");
 await chapter.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
 await moving.waitForFunction(()=>document.querySelector(".sce-need-panel")?.getAttribute("data-sce-in")==="true");
 await moving.evaluate(()=>window.scrollTo({top:0,behavior:"instant"}));
 await moving.waitForFunction(()=>document.querySelector(".sce-need-panel")?.getAttribute("data-sce-in")==="false");
 await chapter.evaluate(el=>el.scrollIntoView({block:"center",behavior:"instant"}));
 await moving.waitForFunction(()=>document.querySelector(".sce-need-panel")?.getAttribute("data-sce-in")==="true");
 assert(await chapter.getByRole("heading",{level:3}).isVisible());
 console.log("PASS motion entrada, saída, reentrada");
 });await moving.close();
 const ctx=await browser.newContext({javaScriptEnabled:false,viewport:{width:390,height:844}});
 const n=await ctx.newPage();
 await check("native",n,async()=>{
 await n.route("**/*",r=>{
   const req=r.request();if(new URL(req.url()).origin!==base)return r.abort();
   if(req.method()==="GET")return r.continue();
   if(req.method()==="POST"&&req.url()===base+"/api/public/criacao-de-sites"&&!new URLSearchParams(req.postData()??"").has("_submit"))return r.continue();
   return r.abort();
 });
 await n.goto(base+"/api/public/criacao-de-sites");
 await n.getByRole("heading",{name:"Qual é a sua necessidade?"}).waitFor();
 await n.getByRole("button",{name:"Preciso de um site profissional"}).click();
 await n.getByRole("heading",{name:"Qual é o segmento do seu negócio?"}).waitFor();
 await n.getByRole("button",{name:"Outro segmento ↗"}).click();
 await n.getByRole("button",{name:"Comércio",exact:true}).click();
 await n.getByRole("heading",{name:"Em qual município você atende?"}).waitFor();
 await n.getByLabel("Escolha o estado").selectOption("PR");await n.getByRole("button",{name:"Mostrar municípios da UF"}).click();
 await n.getByRole("combobox",{name:"Município",exact:true}).waitFor();await n.getByRole("combobox",{name:"Município",exact:true}).selectOption("4106902");await n.getByRole("button",{name:"Confirmar município"}).click();
 await n.getByRole("button",{name:"Mais clientes",exact:true}).click();
 await n.getByRole("heading",{name:"Como podemos entrar em contato?"}).waitFor();
 assert.equal(await n.locator('meta[name=robots]').getAttribute("content"),"noindex,nofollow");
 const ibgeFields=await n.locator("input[name=ibge]").all();assert(ibgeFields.length>=1);for(const field of ibgeFields)assert.equal(await field.getAttribute("value"),"4106902");
 // Never submit native final contact in CI.
 console.log("PASS native no-JS 5 etapas, IBGE, noindex");
 });await ctx.close();
 if(failures.length)throw new Error("Falhas independentes de QA ("+failures.length+"):\n"+failures.join("\n"));
}finally{await browser.close()}
