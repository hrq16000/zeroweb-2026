import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
const baseUrl = process.env.PREVIEW_BASE_URL || process.env.E2E_BASE_URL || process.env.BASE_URL || "http://127.0.0.1:4173";
const output = "docs/portfolio/qa/tapera-velha";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of [{width:390,height:844,name:"390"},{width:1440,height:900,name:"1440"}]) {
    const page = await browser.newPage({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1,reducedMotion:"reduce"});
    await page.goto(`${baseUrl}/portfolio/tapera-velha`,{waitUntil:"networkidle",timeout:60000});
    await page.evaluate(async()=>{await document.fonts.ready;for(const image of document.images)image.loading="eager";await Promise.all([...document.images].map(image=>image.decode().catch(()=>undefined)));});
    await page.addStyleTag({content:`
      html{filter:grayscale(1)!important}
      .tv-page{--tv-cream:#e5e7eb!important;--tv-red:#9ca3af!important;--tv-green:#9ca3af!important;--tv-ink:#111827!important;--tv-gold:#9ca3af!important;--tv-wood:#6b7280!important}
      .tv-page img,.tv-page svg,.tv-page .tv-brand,.tv-page .tv-logo,.tv-page .tv-stamp{visibility:hidden!important}
      .tv-page *,.tv-page *::before,.tv-page *::after{color:transparent!important;text-shadow:none!important;background-image:none!important;-webkit-text-fill-color:transparent!important}
      .portfolio-standard-shell [data-portfolio-seo-network],.portfolio-standard-shell [data-portfolio-canonical-footer],.portfolio-standard-shell [data-portfolio-upsell-widget]{visibility:hidden!important}
    `});
    await page.screenshot({path:`${output}/no-brand-${viewport.name}.png`,fullPage:true,animations:"disabled"});
    await page.close();
  }
  await mkdir("reports/portfolio-shots", { recursive: true });
  for (const viewport of [{width:1440,height:900,name:"desktop"},{width:390,height:844,name:"mobile"}]) {
    const scenePage = await browser.newPage({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1,reducedMotion:"no-preference"});
    await scenePage.goto(baseUrl + "/portfolio/tapera-velha",{waitUntil:"networkidle",timeout:60000});
    await scenePage.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(image=>image.decode().catch(()=>undefined)));});
    await scenePage.locator(".tv-cinematic-scene").scrollIntoViewIfNeeded();
    await scenePage.waitForTimeout(900);
    await scenePage.screenshot({path:"reports/portfolio-shots/tapera-velha-scroll-3d-"+viewport.name+".png",animations:"allow"});
    await scenePage.close();
  }
} finally { await browser.close(); }
