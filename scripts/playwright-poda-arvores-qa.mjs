import { chromium } from "playwright";
import assert from "node:assert/strict";
import { mkdirSync, writeFileSync } from "node:fs";

const base = process.env.E2E_BASE_URL || "http://127.0.0.1:4179";
const out = "qa-poda-arvores";
const SEARCH_QUERIES = [
  "Poda de árvores",
  "Lenha de eucalipto",
  "Lenha para churrasqueira",
  "Lenha para lareira",
  "Serviços de poda em Curitiba",
  "Anita Garibaldi",
  "poda Anita Garibaldi",
];
mkdirSync(out,{recursive:true});
const browser = await chromium.launch({headless:true});
const evidence = {head:process.env.GITHUB_SHA ?? null,mode:"local browser development preview",widths:[],perceptualReview:"PENDING_MANUAL_REVIEW",searchQueries:[]};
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
    const ogImage = await page.locator('meta[property="og:image"]').getAttribute("content");
    assert.equal(ogImage, "https://0web.com.br/images/poda-arvores-curitiba/social-og-og.jpg");
    assert.equal(await page.locator('meta[property="og:image:width"]').getAttribute("content"), "1200");
    assert.equal(await page.locator('meta[property="og:image:height"]').getAttribute("content"), "630");
    assert.equal(await page.locator('meta[property="og:image:type"]').getAttribute("content"), "image/jpeg");
    const ogSource = await page.request.get(new URL("/images/poda-arvores-curitiba/social-og.svg", base).toString());
    assert.equal(ogSource.status(), 200, "fonte vetorial Open Graph deve existir no preview");
    assert.match(ogSource.headers()["content-type"] ?? "", /image\/svg\+xml/i, "content-type da fonte vetorial Open Graph");
    await dismiss();
    await page.getByRole("button",{name:"Abrir atendimento lateral"}).click();
    await page.locator('dialog[data-funnel-provider="assisted_contact"]').waitFor({state:"visible"});
    await page.keyboard.press("Escape");
    await page.locator('dialog[data-funnel-provider="assisted_contact"]').waitFor({state:"hidden"});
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
    const trigger=page.getByRole("button",{name:"Solicitar consulta de lenha",exact:true});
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
    await dialog.getByRole("button",{name:"Preparar WhatsApp"}).click();
    await dialog.getByRole("heading",{name:"Consulta preparada"}).waitFor();
    const link=dialog.getByRole("link",{name:"Abrir WhatsApp"});
    const href=await link.getAttribute("href");
    assert.ok(href?.startsWith("/r/whatsapp/portfolio-poda-arvores-curitiba?"));
    const response=await page.request.get(new URL(href,base).toString(),{maxRedirects:0});
    assert.equal(response.status(),302);
    const destination=new URL(response.headers()["location"]);
    assert.equal(destination.hostname,"wa.me");
    assert.equal(destination.pathname,"/5541998145163");
    assert.match(destination.searchParams.get("text"),/Churrasqueira/);
    await dialog.getByRole("button",{name:"Voltar à página"}).click();
    await dialog.waitFor({state:"hidden"});
    await dismiss();
    await page.getByRole("button",{name:"Solicitar consulta de poda",exact:true}).click();
    await dialog.waitFor({state:"visible"});
    assert.equal(await dialog.getByLabel("Serviço",{exact:true}).inputValue(),"Poda de árvores");
    await dialog.getByLabel("Motivo da avaliação").selectOption("Avaliar copa");
    await dialog.getByRole("button",{name:"Revisar seleção"}).click();
    assert.match(await dialog.innerText(),/Avaliar copa/);
    await dialog.getByRole("button",{name:"Preparar WhatsApp"}).click();
    await dialog.getByRole("heading",{name:"Consulta preparada"}).waitFor();
    await page.keyboard.press("Escape");
    await dialog.waitFor({state:"hidden"});

    const searchEvidence = [];
    for (const query of SEARCH_QUERIES) {
      const response = await page.goto(base + "/portfolio?q=" + encodeURIComponent(query), { waitUntil: "domcontentloaded", timeout: 90000 });
      assert.equal(response?.status(), 200, "Catálogo indisponível para a busca: " + query);
      await dismiss();
      const input = page.getByRole("textbox", { name: "Buscar projetos do portfólio" });
      await input.waitFor({ state: "visible", timeout: 30000 });
      await page.waitForFunction(({ query, title }) => {
        const field = document.querySelector('input[aria-label="Buscar projetos do portfólio"]');
        const first = document.querySelector("#catalogo .grid.grid-cols-1 > div");
        const titleButton = first?.querySelector("button:not([aria-label])");
        return field?.value === query && titleButton?.textContent?.trim() === title;
      }, { query, title: "Poda de Árvores e Lenha de Eucalipto" }, { timeout: 30000 });
      const firstCard = page.locator("#catalogo .grid.grid-cols-1 > div").first();
      await firstCard.getByRole("button", { name: "Poda de Árvores e Lenha de Eucalipto", exact: true }).waitFor({ state: "visible" });
      const href = await firstCard.getByRole("link", { name: /Ver site/ }).getAttribute("href");
      assert.equal(href, "/portfolio/poda-arvores-curitiba", "O primeiro resultado não abre a página da Poda: " + query);
      const countLine = await page.locator("#catalogo p[aria-live='polite']").filter({ hasText: /projetos? encontrados?/ }).first().innerText();
      const resultCount = Number.parseInt(countLine, 10) || 0;
      assert.ok(resultCount > 0, "A busca não retornou resultados: " + query);
      searchEvidence.push({ query, rank: 1, resultCount, href, status: "PASS" });
    }
    evidence.searchQueries.push({ width, results: searchEvidence });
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
