import { chromium } from "playwright";
import { strict as assert } from "node:assert";

// Only a disposable, loopback production build. No real leads or pixel hits.
const host = process.env.QA_HOST || "http://127.0.0.1:9444";
if (!/^http:\/\/(127\.0\.0\.1|localhost):[0-9]+$/.test(host)) throw Error("Use somente QA local");
const tags = new URLSearchParams({
  utm_source: "qa_annual",
  utm_medium: "qa",
  utm_campaign: "annual_fast_paint",
  utm_content: "mobile",
  utm_term: "site",
  gclid: "qa-g",
  fbclid: "qa-f",
});
const url = `${host}/site-90-por-ano?${tags}`;
const browser = await chromium.launch({
  executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE,
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const videoPath = /\/pousada-navegacao\.(webm|mp4)$/;
async function setup(width, consent, javascriptEnabled = true) {
  const context = await browser.newContext({
    viewport: { width, height: 844 },
    reducedMotion: "reduce",
    serviceWorkers: "block",
    javaScriptEnabled: javascriptEnabled,
  });
  const stats = { pixel: 0, video: 0, writes: 0 };
  await context.route("**/*", (route) => {
    const req = route.request();
    const target = new URL(req.url());
    if (target.hostname === "connect.facebook.net") {
      stats.pixel++;
      return route.fulfill({ body: "", contentType: "application/javascript" });
    }
    if (target.origin !== host) return route.abort();
    if (!["GET", "HEAD"].includes(req.method())) {
      stats.writes++;
      return route.abort();
    }
    if (videoPath.test(target.pathname)) stats.video++;
    return route.continue();
  });
  if (consent)
    await context.addInitScript(
      (c) => localStorage.setItem("0web_consent_v1", JSON.stringify(c)),
      consent,
    );
  const page = await context.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const response = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  assert(response?.ok());
  return { context, page, stats, errors };
}
const rejected = { decided: true, analytics_storage: "denied", ad_storage: "denied" };
const granted = { decided: true, analytics_storage: "granted", ad_storage: "granted" };
try {
  // Native SSR remains useful before React / on slow in-app browsers.
  const raw = await setup(390, null, false);
  await raw.page.locator("main h1").waitFor();
  assert.match(await raw.page.locator("main h1").innerText(), /90/);
  assert.equal(await raw.page.locator('style[id="0web-annual-first-frame"]').count(), 1);
  const full = raw.page.locator('link[id="0web-full-portfolio-css"]');
  assert.equal(await full.getAttribute("media"), "print");
  const action = await raw.page.locator(".z90-hero form").getAttribute("action");
  assert(action);
  const native = await raw.context.request.post(new URL(action, host).href, {
    form: { _wizard: "1", offer: "site-90-por-ano" },
  });
  assert(native.ok());
  const html = await native.text();
  assert.match(html, /O que você precisa agora\?/);
  assert.match(html, /name="offer" value="site-90-por-ano"/);
  for (const [key, value] of tags) assert.equal(new URL(action, host).searchParams.get(key), value);
  assert.equal(raw.stats.video, 0);
  assert.equal(raw.stats.pixel, 0);
  await raw.context.close();

  for (const width of [390, 768, 1440]) {
    const s = await setup(width, rejected);
    const { page, stats, errors, context } = s;
    await page.waitForFunction(
      () =>
        window.__0WEB_RENDER_MODE__ === "ssr-hydrated" && document.querySelector(".z90-hero form"),
    );
    await page.locator(".z90-hero form button").waitFor();
    await page.waitForFunction(
      () => document.getElementById("0web-full-portfolio-css")?.media === "all",
    );
    assert.equal(stats.pixel, 0);
    assert.equal(stats.video, 0);
    const button = page.locator(".z90-hero form button");
    const box = await button.boundingBox();
    assert(
      box && box.y + box.height <= 844,
      `CTA fora da primeira dobra em ${width}px: ${JSON.stringify(box)}`,
    );
    await button.click();
    await page.locator(".z90-quiz dialog[open] .sp-quiz").waitFor();
    assert.match(await page.locator("#sp-dialog-title").innerText(), /O que você precisa agora\?/);
    await page.getByRole("button", { name: "Preciso de um site", exact: true }).click();
    assert.match(await page.locator("#sp-dialog-title").innerText(), /Qual o tipo/);
    await page.getByRole("button", { name: "Fechar formulário", exact: true }).click();
    await page.locator("#exemplos").scrollIntoViewIfNeeded();
    assert.equal(stats.video, 0, "video transferred without explicit play");
    await page.getByRole("button", { name: "Ver o site em movimento" }).click();
    await page.waitForFunction(
      () => {
        const v = document.querySelector(".z90-screen video");
        return v && v.currentTime > 0.15 && !v.error;
      },
      undefined,
      { timeout: 15000 },
    );
    assert(stats.video > 0);
    await page.getByRole("button", { name: "Pausar vídeo" }).click();
    await page.getByRole("button", { name: /Gastronomia/ }).click();
    assert.match(await page.locator(".z90-description h3").innerText(), /Old School/);
    assert.equal(errors.length, 0, errors.join("; "));
    console.log(
      JSON.stringify({
        viewport: width,
        SSR: true,
        firstFold: true,
        noVideoBeforePlay: true,
        playback: true,
        quiz: true,
        noMetaDenied: true,
        pageErrors: errors.length,
      }),
    );
    await context.close();
  }
  const opt = await setup(390, granted);
  await opt.page.waitForFunction(
    () =>
      window.__0WEB_RENDER_MODE__ === "ssr-hydrated" && window.__0web_analytics_loaded?.metaPixel,
  );
  await opt.page.waitForTimeout(600);
  const hits = await opt.page.evaluate(
    () => window.fbq?.queue?.filter((args) => args[0] === "track" && args[1] === "PageView").length,
  );
  assert.equal(opt.stats.pixel, 1);
  assert.equal(hits, 1);
  console.log(
    JSON.stringify({ returningOptIn: true, onePageView: true, noActualExternalDelivery: true }),
  );
  await opt.context.close();
} finally {
  await browser.close();
}
