import { mkdir } from "node:fs/promises";
import { chromium } from "playwright";

const baseUrl = process.env.PREVIEW_BASE_URL || process.env.E2E_BASE_URL || process.env.BASE_URL || "http://127.0.0.1:4173";
const output = "docs/portfolio/qa/delicias-da-cami";
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of [
    { width: 390, height: 844, name: "390" },
    { width: 1440, height: 900, name: "1440" },
  ]) {
    const page = await browser.newPage({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
      reducedMotion: "reduce",
    });
    await page.goto(`${baseUrl}/portfolio/delicias-da-cami`, {
      waitUntil: "networkidle",
      timeout: 60000,
    });
    await page.evaluate(async () => {
      await document.fonts.ready;
      for (const image of document.images) image.loading = "eager";
      await Promise.all([...document.images].map((image) => image.decode().catch(() => undefined)));
    });
    await page.addStyleTag({
      content: `
        html { filter: grayscale(1) !important; }
        .dc-page {
          --dc-gold: #9ca3af !important;
          --dc-pink: #9ca3af !important;
          --dc-cream: #e5e7eb !important;
        }
        .dc-page img,
        .dc-page svg,
        .dc-page .dc-brand,
        .dc-page .dc-stamp { visibility: hidden !important; }
        .dc-page *,
        .dc-page *::before,
        .dc-page *::after {
          color: transparent !important;
          text-shadow: none !important;
          background-image: none !important;
          -webkit-text-fill-color: transparent !important;
        }
        .portfolio-standard-shell [data-portfolio-seo-network],
        .portfolio-standard-shell [data-portfolio-canonical-footer],
        .portfolio-standard-shell [data-portfolio-upsell-widget] {
          visibility: hidden !important;
        }
      `,
    });
    await page.screenshot({
      path: `${output}/no-brand-${viewport.name}.png`,
      fullPage: true,
      animations: "disabled",
    });
    await page.close();
  }
} finally {
  await browser.close();
}
