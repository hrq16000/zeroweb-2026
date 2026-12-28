import { chromium } from "playwright";
import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
import { join } from "node:path";
const require = createRequire(import.meta.url);
const axePath = require.resolve("axe-core/axe.min.js");
const artifactDir = process.env.QA_ARTIFACT_DIR;
if (artifactDir) mkdirSync(artifactDir, { recursive: true });
const host = process.env.QA_HOST || "http://127.0.0.1:9444",
  tags =
    "?utm_source=qa_readonly&utm_medium=ads&utm_campaign=qa&utm_content=film&utm_term=site&gclid=qa-g&fbclid=qa-f";
if (!/^http:\/\/(127\.0\.0\.1|localhost):[0-9]+$/.test(host) && host !== "https://0web.com.br")
  throw new Error("QA_HOST deve ser loopback ou domínio oficial verificado");
const b = await chromium.launch({
  ...(process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE
    ? { executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE }
    : {}),
  ...(host.startsWith("https:") && process.env.HTTPS_PROXY
    ? { proxy: { server: process.env.HTTPS_PROXY } }
    : {}),
  args: ["--no-sandbox", "--disable-dev-shm-usage"],
});
const assert = (v, m) => {
  if (!v) throw Error(m);
};
const snap = (p) =>
  p
    .locator(".sp-gallery-screen video")
    .evaluate((v) => ({
      t: v.currentTime,
      paused: v.paused,
      ended: v.ended,
      ready: v.readyState,
      error: v.error?.code ?? null,
      muted: v.muted,
      src: v.currentSrc.split("/").at(-1),
    }));
async function setup(width, motion, scenario) {
  const c = await b.newContext({
    viewport: { width, height: 844 },
    reducedMotion: motion,
    serviceWorkers: "block",
    ignoreHTTPSErrors: true,
  });
  let requests = 0,
    posts = 0,
    deny = scenario === "error",
    errors = [];
  await c.route("**/*", async (r) => {
    const u = new URL(r.request().url());
    if (!["GET", "HEAD"].includes(r.request().method())) {
      if (u.origin === host && u.pathname === "/api/public/site-profissional") posts++;
      return r.abort();
    }
    if (u.hostname === "ipwho.is")
      return r.fulfill({
        contentType: "application/json",
        body: JSON.stringify({
          success: true,
          country_code: "BR",
          city: "Recife",
          region_code: "PE",
        }),
      });
    if (
      u.origin === host &&
      !u.pathname.startsWith("/__l5e/") &&
      !u.pathname.startsWith("/api/public/portfolio-vitals")
    ) {
      if (/pousada-navegacao\.(webm|mp4)$/.test(u.pathname)) {
        requests++;
        if (deny) return r.abort();
      }
      return r.continue();
    }
    return r.abort();
  });
  await c.addInitScript(() =>
    Object.defineProperty(navigator, "geolocation", {
      configurable: true,
      value: {
        getCurrentPosition: (ok, fail) =>
          queueMicrotask(() => fail({ code: 1, message: "QA no GPS" })),
      },
    }),
  );
  if (scenario === "blocked")
    await c.addInitScript(() => {
      const real = HTMLMediaElement.prototype.play;
      let once = true;
      HTMLMediaElement.prototype.play = function () {
        if (once && this.closest(".sp-gallery-screen")) {
          once = false;
          return Promise.reject(new DOMException("QA autoplay blocked", "NotAllowedError"));
        }
        return real.call(this);
      };
    });
  const p = await c.newPage();
  p.on("pageerror", (e) => errors.push(e.message));
  const r = await p.goto(host + "/site-profissional" + tags, {
    waitUntil: "domcontentloaded",
    timeout: 45000,
  });
  assert(r.ok(), "HTTP " + r.status());
  await p.waitForFunction(
    () =>
      window.__0WEB_RENDER_MODE__ &&
      document.querySelector(".sp-gallery-play") &&
      !document.getElementById("hydration-fallback"),
    undefined,
    { timeout: 25000 },
  );
  await p.waitForTimeout(1500);
  await p.locator(".sp-gallery-play").waitFor();
  const reject = p.getByRole("button", { name: "Rejeitar", exact: true });
  if (await reject.isVisible()) await reject.click();
  const form = await p.locator(".sp-entry form").getAttribute("action");
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "gclid",
    "fbclid",
  ])
    assert(new URL(form, host).searchParams.get(key), "UTM " + key);
  assert(requests === 0, "eager media");
  assert(
    (await p.locator(".sp-gallery-screen video").count()) === 0,
    "video mounted before interaction",
  );
  await p.locator("#galeria").scrollIntoViewIfNeeded();
  assert((await p.locator(".sp-film-scenes button").count()) === 3, "chapters");
  assert((await p.locator(".sp-gallery-card").count()) === 11, "projects");
  return {
    c,
    p,
    allow: () => {
      deny = false;
    },
    count: () => ({ requests, posts, errors }),
  };
}
async function playing(p, minimum = 0) {
  await p.waitForFunction(
    ({ minimum }) => {
      const v = document.querySelector(".sp-gallery-screen video");
      return v && v.readyState >= 2 && !v.paused && v.currentTime >= minimum;
    },
    { minimum },
    { timeout: 20000 },
  );
  let a = await snap(p);
  await p.waitForTimeout(700);
  let z = await snap(p);
  assert(z.t > a.t + 0.3 || z.ended, "clock frozen " + JSON.stringify({ a, z }));
  assert(z.muted && !z.error, "silent/error");
  return z;
}
try {
  for (const [width, motion] of [
    [320, "no-preference"],
    [390, "no-preference"],
    [768, "no-preference"],
    [1440, "no-preference"],
    [390, "reduce"],
  ]) {
    const { c, p, count } = await setup(width, motion, "normal");
    await p.locator(".sp-gallery-play").click();
    const z = await playing(p);
    if (width === 390 && motion === "no-preference") {
      await p.locator(".sp-gallery-screen video").evaluate((v) => v.pause());
      await p.getByRole("button", { name: "Reproduzir vídeo", exact: true }).waitFor();
      await p.getByRole("button", { name: "Reproduzir vídeo", exact: true }).click();
      await playing(p);
      await p.getByRole("button", { name: "Reproduzir cena 3:", exact: false }).click();
      await playing(p, 5.9);
      assert(
        (await p.locator(".sp-film-scenes button").nth(2).getAttribute("aria-pressed")) === "true",
        "active chapter",
      );
      if (artifactDir) await p.screenshot({ path: join(artifactDir, "film-390.png") });
    }
    assert(
      !(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth)),
      "overflow",
    );
    await p.addScriptTag({ path: axePath });
    const issues = await p.evaluate(async () => {
      const a = await window.axe.run(document.querySelector(".sp99"));
      return a.violations
        .filter((v) => ["serious", "critical"].includes(v.impact))
        .map((v) => v.id);
    });
    assert(!issues.length, "axe " + issues);
    const n = count();
    assert(!n.posts && !n.errors.length, "post/pageerror");
    console.log(
      "PASS_PLAY",
      JSON.stringify({ width, motion, time: z.t, requests: n.requests, issues, posts: n.posts }),
    );
    if (width === 1440 && artifactDir)
      await p.screenshot({ path: join(artifactDir, "film-1440.png") });
    await c.close();
  }
  for (const scenario of ["blocked", "error", "direct-chapter"]) {
    const { c, p, allow, count } = await setup(390, "no-preference", scenario);
    if (scenario === "direct-chapter") {
      await p.getByRole("button", { name: /Reproduzir cena 2:/ }).click();
      await playing(p, 2.9);
    } else {
      await p.locator(".sp-gallery-play").click();
      if (scenario === "blocked") {
        await p
          .getByRole("button", { name: "Reproduzir vídeo", exact: true })
          .waitFor({ timeout: 12000 });
        await p.getByRole("button", { name: "Reproduzir vídeo", exact: true }).click();
        await playing(p);
      } else {
        await p.waitForFunction(
          () =>
            ["error", "blocked"].includes(
              document.querySelector(".sp-gallery-film").dataset.filmState,
            ),
          undefined,
          { timeout: 20000 },
        );
        assert(
          await p.getByRole("link", { name: "Abrir vídeo MP4 em outra aba" }).isVisible(),
          "fallback link",
        );
        allow();
        const retry = p.locator(".sp-film-retry");
        await retry.click();
        await playing(p);
      }
    }
    const n = count();
    assert(!n.posts && !n.errors.length, "post/pageerror " + JSON.stringify(n));
    console.log("PASS_RECOVERY", scenario, JSON.stringify(n));
    await c.close();
  }
} finally {
  await b.close();
}
