/** Functional sharing + non-modal agency acquisition (no external sends).
 * node scripts/ci-with-prod-preview.mjs -- node scripts/playwright-portfolio-distribution.mjs
 */
import assert from "node:assert/strict";
import { chromium } from "playwright";

const base = process.env.DISTRIBUTION_BASE ?? process.env.PREVIEW_BASE_URL ?? process.env.E2E_BASE_URL ?? "http://localhost:8080";
const launchOptions = { ...(process.env.DISTRIBUTION_LOW_MEMORY === "1" ? { args: ["--single-process", "--no-zygote"] } : {}), ...(process.env.DISTRIBUTION_CHROMIUM ? { executablePath: process.env.DISTRIBUTION_CHROMIUM } : {}) };
const slug = "catharine-lima-studio";
for (const width of [390, 768, 1440]) {
  const browser = await chromium.launch(launchOptions);
  try {
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const page = await ctx.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    await page.addInitScript(() => {
      try { localStorage.setItem("0web_consent_v1", JSON.stringify({decided:true,analytics_storage:"denied",ad_storage:"denied",functionality_storage:"granted"})); } catch {}
      window.__promotion = "";
      window.__shared = null;
      window.__shareMode = "native";
      window.__copyMode = "clipboard";
      Object.defineProperty(navigator, "clipboard", { configurable: true, value: {
        writeText: async text => {
          if (window.__copyMode !== "clipboard") throw new Error("NotAllowedError");
          window.__promotion = text;
        },
      }});
      Object.defineProperty(navigator, "share", { configurable: true, value: async data => {
        if (window.__shareMode === "cancel") throw new DOMException("Cancelled", "AbortError");
        if (window.__shareMode === "fallback") throw new DOMException("Unsupported", "NotSupportedError");
        window.__shared = data;
      }});
      Object.defineProperty(navigator, "canShare", { configurable: true, value: () => true });
      document.execCommand = command => {
        if (command !== "copy" || window.__copyMode !== "legacy") return false;
        window.__promotion = document.activeElement?.value ?? "";
        return true;
      };
    });
    const response = await page.goto(`${base}/portfolio/${slug}?utm_source=instagram&utm_medium=social&0web_overlays_off=1`, { waitUntil: "domcontentloaded" });
    assert.equal(response?.status(), 200);
    const copy = page.getByRole("button", { name: /Copiar divulgação de Catharine Lima Studio/i }).first();
    const share = page.getByRole("button", { name: /Compartilhar link: Catharine Lima Studio/i }).first();
    await copy.waitFor({ state: "visible", timeout: 30000 });
    await copy.click();
    await page.waitForFunction(() => window.__promotion.includes("Molde F1"));
    const promo = await page.evaluate(() => window.__promotion);
    assert.match(promo, /https:\/\/0web\.com\.br\/portfolio\/catharine-lima-studio\?utm_source=instagram&utm_medium=social/);
    assert.ok(promo.endsWith("#0WEB"));
    await share.click();
    await page.waitForFunction(() => window.__shared !== null);
    const data = await page.evaluate(() => window.__shared);
    assert.match(data.url, /utm_source=instagram/);
    assert.ok(!data.text.includes(data.url));
    await page.evaluate(() => { window.__shareMode = "cancel"; window.__promotion = ""; });
    await share.click();
    assert.equal(await page.evaluate(() => window.__promotion), "");
    await page.evaluate(() => { window.__shareMode = "fallback"; });
    await share.click();
    await page.waitForFunction(() => window.__promotion.startsWith("https://"));
    await page.evaluate(() => { window.__copyMode = "legacy"; window.__promotion = ""; });
    await copy.click();
    await page.waitForFunction(() => window.__promotion.includes("Molde F1"));
    await page.evaluate(() => { window.__copyMode = "manual"; });
    await copy.click();
    const manual = page.getByRole("dialog", { name: "Cópia manual" });
    await manual.waitFor({ state: "visible" });
    assert.match(await manual.locator("textarea").inputValue(), /Molde F1/);
    await page.keyboard.press("Escape");
    await manual.waitFor({ state: "hidden" });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1), false);
    assert.deepEqual(errors.filter(error => /hydrat|React error/i.test(error)), []);
    // Automatic agency card must not steal focus, trap Tab or send a lead.
    await page.goto(`${base}/portfolio/${slug}?force_0web_popup_qa=1`, { waitUntil: "domcontentloaded" });
    const popup = page.getByTestId("portfolio-upsell").first();
    await popup.waitFor({ state: "visible", timeout: 30000 });
    assert.equal(await popup.getAttribute("aria-modal"), "false");
    assert.equal(await popup.evaluate(el => el.contains(document.activeElement)), false);
    const rect = await popup.boundingBox();
    assert.ok(rect && rect.x >= 0 && rect.x + rect.width <= width + 1 && rect.y >= 0);
    await popup.getByRole("button", { name: "Fechar aviso" }).click();
    await popup.waitFor({ state: "hidden" });
    await ctx.close();
    console.log(`PASS distribution ${width}px: copy, native, cancel, link, legacy, manual, popup, no hydration errors observed`);
  } finally {
    await browser.close();
  }
}
