import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";

const base = process.env.E2E_BASE_URL || "http://127.0.0.1:4179";
const out = "qa-poda-arvores";
mkdirSync(out,{recursive:true});
const browser = await chromium.launch({headless:true});
const evidence = {head:process.env.GITHUB_SHA ?? null,mode:"local browser development preview",widths:[],perceptualReview:"PENDING_MANUAL_REVIEW"};
try {
  for (const width of [390,768,1440]) {
    const context=await browser.newContext({viewport:{width,height:width===390?844:900},reducedMotion:"reduce"});
    await context.route("**/*",route=>new URL(route.request().url()).origin===new URL(base).origin?route.continue():route.abort());
    const page=await context.newPage();
    const failures=[];
    page.on("pageerror",error=>failures.push(error.message));
    const dismiss=async()=>{for (const name of ["Fechar aviso","Fechar prova social"]) {const close=page.getByRole("button",{name,exact:true});if(await close.isVisible())await close.click();}};
    const open=async slug=>{
      const response=await page.goto(base+"/portfolio/"+slug,{waitUntil:"domcontentloaded",timeout:90000});
      assert.equal(response?.status(),200);
      await page.locator("main h1").first().waitFor({state:"visible",timeout:30000});
      await page.waitForLoadState("load");
      await page.evaluate(()=>document.fonts.ready);
      await dismiss();
    };
    await open("poda-arvores-curitiba");
    await page.locator('[data-poda-ready="true"]').waitFor({state:"attached",timeout:90000});
    await dismiss();
    await page.locator("#servicos article").first().waitFor();
    assert.equal(await page.locator("#servicos article").count(),2);
    assert.equal(await page.locator("main h1").count(),1);
    assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1),false);
    await page.locator('img[src="/images/poda-arvores-curitiba/poda.webp"]').evaluate(img=>img.decode());
    for (const name of ["poda","lenha","lareira","fogao","churrasqueira"]) {
      const photo=page.locator('img[src="/images/poda-arvores-curitiba/'+name+'.webp"]');
      await photo.scrollIntoViewIfNeeded();
      await photo.evaluate(img=>img.decode());
      assert.equal(await photo.evaluate(img=>img.naturalWidth),960);
    }
    await page.evaluate(()=>window.scrollTo(0,0));
    await dismiss();
    await page.screenshot({path:out+"/"+width+".png",fullPage:true,animations:"disabled"});
    await page.locator("#lenha h2").scrollIntoViewIfNeeded();
    await page.locator("[data-poda-floating]").filter({hasText:"Consultar lenha"}).waitFor({state:"visible",timeout:10000});
    await page.getByRole("button",{name:"Consultar churrasqueira",exact:true}).click();
    const contextual=page.locator('dialog[data-client-key="poda-arvores-curitiba"]');
    await contextual.waitFor({state:"visible"});
    assert.equal(await contextual.getByLabel("Finalidade").inputValue(),"Churrasqueira");
    assert.equal(await page.locator("[data-poda-floating]").count(),0);
    await page.keyboard.press("Escape");
    await contextual.waitFor({state:"hidden"});
    await dismiss();
    await dismiss();
    const trigger=page.getByRole("button",{name:"Simular consulta de lenha",exact:true});
    await trigger.click();
    const dialog=page.locator('dialog[data-client-key="poda-arvores-curitiba"]');
    await dialog.waitFor({state:"visible"});
    assert.equal(await dialog.getByLabel("Serviço",{exact:true}).inputValue(),"Lenha de eucalipto");
    await dialog.getByLabel("Quantidade estimada").selectOption("2 a 5 pacotes");
    await dialog.getByLabel("Finalidade").selectOption("Churrasqueira");
    await dialog.getByRole("button",{name:"Revisar seleção"}).click();
    assert.match(await dialog.innerText(),/Churrasqueira/);
    assert.match(await dialog.innerText(),/2 a 5 pacotes/);
    await page.screenshot({path:out+"/funil-"+width+".png",animations:"disabled"});
    await dialog.getByRole("button",{name:"Editar"}).click();
    assert.equal(await dialog.getByLabel("Finalidade").inputValue(),"Churrasqueira");
    await dialog.getByRole("button",{name:"Revisar seleção"}).click();
    await dialog.getByRole("button",{name:"Concluir simulação"}).click();
    await dialog.getByRole("heading",{name:"Simulação concluída"}).waitFor();
    await dialog.getByRole("button",{name:"Voltar à página"}).click();
    await dialog.waitFor({state:"hidden"});
    await dismiss();
    await page.getByRole("button",{name:"Simular consulta de poda",exact:true}).click();
    await dialog.waitFor({state:"visible"});
    assert.equal(await dialog.getByLabel("Serviço",{exact:true}).inputValue(),"Poda de árvores");
    await dialog.getByLabel("Motivo da avaliação").selectOption("Avaliar copa");
    await dialog.getByRole("button",{name:"Revisar seleção"}).click();
    assert.match(await dialog.innerText(),/Avaliar copa/);
    await dialog.getByRole("button",{name:"Concluir simulação"}).click();
    await dialog.getByRole("heading",{name:"Simulação concluída"}).waitFor();
    await page.keyboard.press("Escape");
    await dialog.waitFor({state:"hidden"});
    assert.deepEqual(failures,[]);
    const neutralize=async()=>{
      await page.addStyleTag({content:"html { filter: grayscale(1); } header img, header a:first-child, [data-portfolio-host-credit] { visibility:hidden!important; } img { visibility:hidden!important; }"});
      await page.evaluate(()=>window.scrollTo(0,0));
      await dismiss();
    };
    await neutralize();
    await page.screenshot({path:out+"/no-brand-"+width+".png",fullPage:true,animations:"disabled"});
    await open("jkl-decor");
    await neutralize();
    await page.screenshot({path:out+"/no-brand-jkl-decor-"+width+".png",fullPage:true,animations:"disabled"});
    evidence.widths.push({width,poda:"PASS",lenha:"PASS",ctaContextual:"PASS",layout:"no horizontal overflow",captures:true});
    await context.close();
    console.log("[poda-qa] "+width+"px: duas jornadas e capturas concluídas");
  }
} finally {
  await browser.close();
  writeFileSync(out+"/evidence.json",JSON.stringify(evidence,null,2)+"\n");
}
