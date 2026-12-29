import assert from "node:assert/strict";
import { chromium } from "playwright";
import { readEvidence } from "./portfolio-evidence.mjs";

const base = new URL(process.env.E2E_BASE_URL ?? "http://127.0.0.1:4173").origin;
const slugs = process.argv
  .slice(2)
  .flatMap((arg) => arg.split(","))
  .filter(Boolean);
assert(slugs.length, "Informe os slugs da revisão.");
const browser = await chromium.launch({
  executablePath: process.env.CHROME_PATH || undefined,
  args: ["--disable-gpu"],
});
const normalize = (text) => text.replace(/\s+/g, " ").trim().toLowerCase();
try {
  for (const slug of slugs) {
    const entry = readEvidence(slug);
    const page = await browser.newPage({
      javaScriptEnabled: false,
      viewport: { width: 390, height: 844 },
    });
    await page.route("**/*", (route) =>
      route.request().method() === "GET" && new URL(route.request().url()).origin === base
        ? route.continue()
        : route.abort(),
    );
    const response = await page.goto(base + "/portfolio/" + slug, {
      waitUntil: "load",
      timeout: 60000,
    });
    assert.equal(response.status(), 200);
    assert.equal(await page.locator("h1").count(), 1);
    const main = page.locator("[data-portfolio-client-content]").first();
    assert(await main.isVisible(), "Área pública do cliente ausente");
    for (const question of await main.locator("details > summary").all())
      if (!(await question.evaluate((el) => el.parentElement.open))) await question.click();
    const content = normalize(await main.innerText());
    for (const phrase of [...entry.search.short, ...entry.search.long])
      assert(content.includes(normalize(phrase)), slug + " sem resposta visível para " + phrase);
    const verifyImage = async (parent, src) => {
      const img = parent.locator('img[src="' + src + '"]').first();
      assert(await img.isVisible(), src + " não aparece");
      await img.scrollIntoViewIfNeeded();
      await img.evaluate((el) => el.decode());
      assert(await img.evaluate((el) => el.naturalWidth > 0));
    };
    if (entry.brand.asset) await verifyImage(main, entry.brand.asset);
    for (const feed of [entry.instagram, entry.facebook]) {
      if (feed?.status !== "VERIFIED") continue;
      assert(
        await main
          .locator('a[href="' + feed.officialProfileUrl + '"]')
          .first()
          .isVisible(),
      );
      for (const post of feed.posts) {
        const link = main.locator('a[href="' + post.permalink + '"]').first();
        await verifyImage(link, post.mediaUrl);
        assert(normalize(await link.innerText()).includes(normalize(post.captionSummary)));
      }
    }
    if (entry.google.status === "VERIFIED") {
      assert(
        await main
          .locator('a[href="' + entry.google.mapsUrl + '"]')
          .first()
          .isVisible(),
      );
      for (const review of entry.google.reviews ?? []) {
        assert(
          content.includes(normalize(review.author)) && content.includes(normalize(review.text)),
          "Comentário ou autor ausente",
        );
      }
    }
    console.log("HTML, marca, publicações, Google e buscas conferidos:", slug);
    await page.close();
  }
} finally {
  await browser.close();
}
