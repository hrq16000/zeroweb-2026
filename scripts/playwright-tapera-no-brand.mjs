import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";
const baseUrl = process.env.PREVIEW_BASE_URL || process.env.E2E_BASE_URL || process.env.BASE_URL || "http://127.0.0.1:4173";
const output = "docs/portfolio/qa/tapera-velha";
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of [{width:390,height:844,name:"390"},{width:1440,height:900,name:"1440"}]) {
    const page = await browser.newPage({viewport:{width:viewport.width,height:viewport.height},deviceScaleFactor:1,reducedMotion:"reduce"});
    await page.goto(`${baseUrl}/portfolio/tapera-velha?0web_preview=1`,{waitUntil:"networkidle",timeout:60000});
    await page.evaluate(async()=>{await document.fonts.ready;for(const image of document.images)image.loading="eager";await Promise.all([...document.images].map(image=>image.decode().catch(()=>undefined)));});
    await page.addStyleTag({content:`
      html{filter:grayscale(1)!important}
      .tv-page{--tv-ink:#111827!important;--tv-night:#111827!important;--tv-panel:#d1d5db!important;--tv-cream:#e5e7eb!important;--tv-paper:#f3f4f6!important;--tv-copper:#9ca3af!important;--tv-amber:#9ca3af!important;--tv-muted:#6b7280!important;--tv-line:#9ca3af!important}
      .tv-page img,.tv-page svg,.tv-page .tv-brand,.tv-page .tv-logo,.tv-page .tv-stamp{visibility:hidden!important}
      .tv-page *,.tv-page *::before,.tv-page *::after{color:transparent!important;text-shadow:none!important;background-image:none!important;-webkit-text-fill-color:transparent!important}
      [data-portfolio-client-content] ~ *{visibility:hidden!important}.portfolio-standard-shell [data-portfolio-seo-network],.portfolio-standard-shell [data-portfolio-canonical-footer],.portfolio-standard-shell [data-portfolio-upsell-widget]{visibility:hidden!important}
    `});
    await page.screenshot({path:`${output}/no-brand-${viewport.name}.png`,fullPage:true,animations:"disabled"});
    await page.close();
  }
} finally { await browser.close(); }
