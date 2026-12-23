#!/usr/bin/env node
/**
 * Evidência PX360 nativa: 390/768/1440, mídia real, título legível e largura.
 * Usa somente o preview local; não envia mensagens, não cria baseline nem aprova hashes.
 */
import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
const base = process.env.E2E_BASE_URL || "http://127.0.0.1:8080";
const root = "seo-reports/visual/px360-native";
const widths = [[390,844],[768,1024],[1440,900]];
const routes = [
  ["old-school-bakecheri",".os-hero img","cafe-1280.webp","#os-rua"],
  ["sorveteria-do-parque-ii",".spii-hero > img","hero.webp",'img[src*="amanhecer-bacacheri.webp"]'],
  ["brecho-do-vidro",".bdv-photo img","hero.webp",".bdv-material"],
  ["barbearia-do-guizao",".gz-page .depth img.set","cadeira-editorial.webp",'.bench-inline img[src*="oficio-razor.webp"]'],
  ["amadu-cafe",".ad-page .film-shot img","foto-rua.webp",".ad-page [data-scene]"],
  ["mikaela-diarista",'img[src*="foto-sala.webp"]',"foto-sala.webp",".mikaela-care"]
];
if (!["127.0.0.1","localhost","[::1]"].includes(new URL(base).hostname)) {
  throw new Error("PX360 QA deve usar apenas o preview local");
}
const browser = await chromium.launch({ headless: true });
const report = [];
try {
  for (const [slug,selector,expected,chapter] of routes) {
    await mkdir(root + "/" + slug,{recursive:true});
    for (const [width,height] of widths) {
      const page = await browser.newPage({viewport:{width,height},deviceScaleFactor:1,reducedMotion:"reduce"});
      const item = {slug,width,height};
      try {
        const response = await page.goto(base + "/portfolio/" + slug,{waitUntil:"domcontentloaded",timeout:30000});
        if (!response?.ok() || new URL(page.url()).origin !== new URL(base).origin) throw new Error("Rota local indisponível: "+response?.status());
        await page.waitForFunction(({selector,expected})=>{
          const title = document.querySelector("h1");
          const photo = document.querySelector(selector);
          if (!(photo instanceof HTMLImageElement) || !title) return false;
          const bounds = title.getBoundingClientRect(), imageBounds = photo.getBoundingClientRect();
          let shown=true;
          for(let node=title;node;node=node.parentElement){
            const style=getComputedStyle(node);
            if(style.display==="none" || style.visibility==="hidden" || Number(style.opacity)===0){shown=false;break;}
          }
          return shown && title.textContent.trim().length>=5 && bounds.width>0 && bounds.height>0 &&
            photo.getAttribute("src")?.includes(expected) && photo.complete && photo.naturalWidth>0 &&
            imageBounds.width>0 && imageBounds.height>0;
        },{selector,expected},{timeout:30000});
        await page.evaluate(()=>document.fonts?.ready);
        const metrics=await page.evaluate((selector)=>{
          const title=document.querySelector("h1"), image=document.querySelector(selector);
          return {title:title.textContent.trim(),currentSrc:image.currentSrc,naturalWidth:image.naturalWidth,
            pageWidth:document.documentElement.scrollWidth,viewport:innerWidth};
        },selector);
        Object.assign(item,metrics);
        if (metrics.pageWidth>width+2) throw new Error("Overflow horizontal: "+metrics.pageWidth+" > "+width);
        await page.screenshot({path:root+"/"+slug+"/"+width+"-hero.jpg",type:"jpeg",quality:79,animations:"disabled",timeout:20000});
        const target=page.locator(chapter).first();
        await target.scrollIntoViewIfNeeded({timeout:10000});
        // Guizão oferece uma imagem inline estática no modo reduzido; o quadro
        // sticky decorativo é ocultado intencionalmente. Valide a foto visível.
        if (slug === "barbearia-do-guizao") {
          await target.evaluate(img => img.decode());
          const visible = await target.evaluate(img => img.naturalWidth > 0 && img.getBoundingClientRect().width > 0);
          if (!visible) throw new Error("Foto de referência do ofício indisponível no modo reduzido");
          await page.screenshot({path:root+"/"+slug+"/"+width+"-reduced-chapter.jpg",type:"jpeg",quality:79,timeout:20000});
        }
        await page.emulateMedia({reducedMotion:"no-preference"});
        await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))));
        await page.screenshot({path:root+"/"+slug+"/"+width+"-chapter.jpg",type:"jpeg",quality:79,timeout:20000});
        item.status="PASS";
        console.log("[px360-native]",slug,width,"PASS",metrics.title);
      } catch (error) {
        item.status="FAIL";item.error=String(error);
        console.error("[px360-native]",slug,width,item.error);
        await page.screenshot({path:root+"/"+slug+"/"+width+"-error.jpg",type:"jpeg",quality:70,timeout:10000}).catch(()=>{});
      } finally {
        report.push(item);await page.close();
      }
    }
  }
} finally {
  await browser.close();
  await writeFile(root+"/report.json",JSON.stringify(report,null,2)+"\n");
}
if (report.some(row=>row.status!=="PASS") || report.length!==routes.length*widths.length) process.exitCode=1;
