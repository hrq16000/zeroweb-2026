import { mkdirSync } from "node:fs";
import { chromium } from "playwright";

const baseUrl = (process.env.E2E_BASE_URL || "http://127.0.0.1:8080").replace(/\/$/, "");
const viewports = [
  { name: "375x667", width: 375, height: 667, isMobile: true, hasTouch: true },
  { name: "390x844", width: 390, height: 844, isMobile: true, hasTouch: true },
  { name: "768x1024", width: 768, height: 1024, isMobile: false, hasTouch: true },
  { name: "1440x900", width: 1440, height: 900, isMobile: false, hasTouch: false },
  { name: "390x844-reduced-motion", width: 390, height: 844, isMobile: true, hasTouch: true, reducedMotion: "reduce" },
];

mkdirSync("artifacts", { recursive: true });

const browser = await chromium.launch({ headless: true });
try {
  for (const viewport of viewports) {
    const context = await browser.newContext({
      viewport: { width: viewport.width, height: viewport.height },
      deviceScaleFactor: 1,
      isMobile: viewport.isMobile,
      hasTouch: viewport.hasTouch,
      reducedMotion: viewport.reducedMotion ?? "no-preference",
    });
    const page = await context.newPage();
    const pageErrors = [];

    await page.addInitScript(() => {
      const samples = [];
      window.__pweEventDurations = samples;
      try {
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            if (entry.interactionId) samples.push(entry.duration);
          }
        });
        observer.observe({ type: "event", buffered: true, durationThreshold: 16 });
      } catch {
        window.__pweEventTimingUnavailable = true;
      }
    });
    page.on("pageerror", (error) => pageErrors.push(error.message));

    const response = await page.goto(
      `${baseUrl}/presenca-web-essencial?utm_source=qa&utm_medium=ci&utm_campaign=pwe-mobile-qa`,
      { waitUntil: "domcontentloaded" },
    );
    if (!response || response.status() !== 200) {
      throw new Error(`PWE route did not return HTTP 200 at ${viewport.name}`);
    }

    const robots = response.headers()["x-robots-tag"] || "";
    if (!/noindex,\s*nofollow/i.test(robots)) {
      throw new Error(`Staging response missing X-Robots-Tag at ${viewport.name}: ${robots}`);
    }
    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    if (canonical !== "https://0web.com.br/presenca-web-essencial") {
      throw new Error(`Unexpected canonical at ${viewport.name}: ${canonical}`);
    }
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth,
    );
    if (hasOverflow) throw new Error(`Horizontal overflow at ${viewport.name}`);

    await page.screenshot({
      path: `artifacts/pwe-${viewport.name}-route.png`,
      fullPage: true,
    });

    await page.locator('[data-testid="pwe-open-funnel"]').first().click();
    const dialog = page.locator('[data-testid="pwe-dialog"]');
    await dialog.waitFor({ state: "visible" });

    if (viewport.reducedMotion === "reduce") {
      const motion = await page.locator(".pwe-hero-enter").evaluate((el) => getComputedStyle(el).animationName);
      if (motion !== "none") throw new Error(`Hero continues animating with reduced motion: ${motion}`);
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      const trigger = page.locator('[data-testid="pwe-open-funnel"]').first();
      await trigger.focus();
      await page.keyboard.press("Enter");
      await dialog.waitFor({ state: "visible" });
      await page.keyboard.press("Escape");
      await dialog.waitFor({ state: "hidden" });
      await page.waitForFunction(() => document.activeElement === document.querySelector('[data-testid="pwe-open-funnel"]'));
      await page.keyboard.press("Enter");
      await dialog.waitFor({ state: "visible" });
    }

    const modalBox = await dialog.boundingBox();
    if (
      !modalBox ||
      modalBox.x < 0 ||
      modalBox.y < 0 ||
      modalBox.x + modalBox.width > viewport.width ||
      modalBox.y + modalBox.height > viewport.height ||
      modalBox.height > viewport.height - 24
    ) {
      throw new Error(`Dialog escapes the viewport at ${viewport.name}: ${JSON.stringify(modalBox)}`);
    }

    const actions = dialog.locator('[data-testid="pwe-dialog-actions"]');
    const scrollArea = dialog.locator('[data-testid="pwe-dialog-scroll"]');

    await dialog.locator('button[aria-pressed]').first().click();
    await actions.getByRole("button", { name: /continuar/i }).click();

    await dialog.locator('button[aria-pressed]').first().click();
    await actions.getByRole("button", { name: /continuar/i }).click();

    await page.waitForFunction(() => document.querySelector('input[name="utm_source"]')?.value === "qa");
    await dialog.locator("#pwe-name").fill("Pessoa Teste E2E");
    await dialog.locator("#pwe-whatsapp").fill("41999990000");
    await dialog.locator("#pwe-email").fill("teste-pwe@example.test");
    await dialog.locator('input[name="consent"]').check();

    const leadIdBefore = await dialog.locator('input[name="lead_id"]').inputValue();
    if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(leadIdBefore)) {
      throw new Error(`Missing UUID lead_id at ${viewport.name}`);
    }

    const footerBefore = await actions.boundingBox();
    if (
      !footerBefore ||
      footerBefore.y < 0 ||
      footerBefore.y + footerBefore.height > viewport.height
    ) {
      throw new Error(`Action bar is not visible in the viewport at ${viewport.name}: ${JSON.stringify({ modalBox, footerBefore })}`);
    }

    await actions.getByRole("button", { name: /voltar e editar/i }).click();
    await actions.getByRole("button", { name: /continuar/i }).click();

    if ((await dialog.locator("#pwe-name").inputValue()) !== "Pessoa Teste E2E") {
      throw new Error(`Name was lost after back/forward at ${viewport.name}`);
    }
    if ((await dialog.locator("#pwe-whatsapp").inputValue()) !== "41999990000") {
      throw new Error(`WhatsApp was lost after back/forward at ${viewport.name}`);
    }
    if ((await dialog.locator("#pwe-email").inputValue()) !== "teste-pwe@example.test") {
      throw new Error(`Email was lost after back/forward at ${viewport.name}`);
    }
    if (!(await dialog.locator('input[name="consent"]').isChecked())) {
      throw new Error(`Consent was lost after back/forward at ${viewport.name}`);
    }
    const leadIdAfter = await dialog.locator('input[name="lead_id"]').inputValue();
    if (leadIdAfter !== leadIdBefore) {
      throw new Error(`lead_id changed during retryable back/forward flow at ${viewport.name}`);
    }

    const consent = dialog.locator('input[name="consent"]');
    await consent.scrollIntoViewIfNeeded();
    const consentBox = await consent.boundingBox();
    const scrollBox = await scrollArea.boundingBox();
    if (
      !consentBox ||
      !scrollBox ||
      consentBox.y < scrollBox.y ||
      consentBox.y + consentBox.height > scrollBox.y + scrollBox.height + 1
    ) {
      throw new Error(`Consent is not reachable inside the scroll area at ${viewport.name}`);
    }
    const footerAfterScroll = await actions.boundingBox();
    const submitButton = actions.getByRole("button", { name: /confirmar e falar no whatsapp/i });
    const submitBox = await submitButton.boundingBox();
    if (
      !footerAfterScroll ||
      footerAfterScroll.y < 0 ||
      footerAfterScroll.y + footerAfterScroll.height > viewport.height ||
      !submitBox ||
      submitBox.y < 0 ||
      submitBox.y + submitBox.height > viewport.height ||
      Math.abs(footerAfterScroll.y - footerBefore.y) > 2
    ) {
      throw new Error(`Submit actions are not fixed/visible after scrolling at ${viewport.name}: ${JSON.stringify({ footerBefore, footerAfterScroll, submitBox })}`);
    }

    await page.screenshot({
      path: `artifacts/pwe-${viewport.name}-dialog.png`,
      fullPage: false,
    });

    let capturedParams = null;
    await page.route("**/r/presenca-web-essencial", async (route) => {
      if (route.request().method() !== "POST") return route.continue();
      capturedParams = new URLSearchParams(route.request().postData() || "");
      await route.fulfill({
        status: 303,
        headers: {
          location: "https://example.test/whatsapp-handoff",
          "cache-control": "no-store",
        },
      });
    });
    await page.route("https://example.test/whatsapp-handoff", (route) =>
      route.fulfill({ status: 200, body: "mocked WhatsApp handoff" }),
    );

    const postRequestPromise = page.waitForRequest(
      (request) =>
        request.method() === "POST" &&
        request.url().endsWith("/r/presenca-web-essencial"),
    );
    await actions.getByRole("button", { name: /confirmar e falar no whatsapp/i }).click();
    const postRequest = await postRequestPromise;
    const params = capturedParams || new URLSearchParams(postRequest.postData() || "");

    for (const [key, expected] of [
      ["lead_id", leadIdBefore],
      ["name", "Pessoa Teste E2E"],
      ["whatsapp", "41999990000"],
      ["email", "teste-pwe@example.test"],
      ["consent", "yes"],
      ["utm_source", "qa"],
      ["utm_medium", "ci"],
      ["utm_campaign", "pwe-mobile-qa"],
    ]) {
      if (params.get(key) !== expected) {
        throw new Error(`POST field ${key} was not preserved at ${viewport.name}`);
      }
    }

    await page.evaluate(
      () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))),
    );
    const eventTimingUnavailable = await page.evaluate(
      () => Boolean(window.__pweEventTimingUnavailable),
    );
    if (eventTimingUnavailable) {
      throw new Error(`Event Timing API unavailable; INP lab gate cannot be evaluated at ${viewport.name}`);
    }
    const eventDurations = await page.evaluate(() => window.__pweEventDurations || []);
    const maxInteractionMs = eventDurations.length ? Math.max(...eventDurations) : 0;
    if (maxInteractionMs > 200) {
      throw new Error(`Mobile interaction event exceeded 200ms at ${viewport.name}: ${maxInteractionMs}ms`);
    }

    if (pageErrors.length) {
      throw new Error(`Browser page errors at ${viewport.name}: ${pageErrors.join(" | ")}`);
    }

    console.log(
      `PASS ${viewport.name}: dialog, scroll, fixed actions, back/forward data, UUID, UTM, noindex/canonical; max Event Timing ${maxInteractionMs.toFixed(1)}ms`,
    );
    await context.close();
  }
} finally {
  await browser.close();
}
