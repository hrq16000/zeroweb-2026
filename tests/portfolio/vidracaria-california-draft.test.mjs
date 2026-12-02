import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const read = (path) => readFileSync(new URL("../../" + path, import.meta.url), "utf8");
const slug = "vidracaria-california";

test("the demo route can only load in Vite development and stays noindex", () => {
  const route = read("src/routes/portfolio.$slug.tsx");
  assert.match(route, /if \(params\.slug === vidracariaDraftSlug\) \{\s*if \(!import\.meta\.env\.DEV\) throw notFound\(\);/);
  assert.match(route, /if \(import\.meta\.env\.DEV && loaderData\?\.slug === vidracariaDraftSlug\)/);
  assert.match(route, /name: "robots", content: "noindex, nofollow"/);
});

test("the study does not add a public catalog or sitemap listing", () => {
  for (const file of ["src/config/portfolio-catalog.json", "src/config/portfolio-catalog-standalone.json", "src/lib/portfolio-site-registry.ts"]) {
    assert.ok(!read(file).includes(`"${slug}"`), file);
  }
});

test("the draft asks for no contact data and has no submission or tracking", () => {
  const page = read("src/components/site/VidracariaCaliforniaDraftPage.tsx");
  assert.doesNotMatch(page, /<form\b|fetch\s*\(|localStorage|sessionStorage|wa\.me|submitPublicLead|trackEvent/i);
  assert.match(page, /setApplication\(id\)/);
  assert.match(page, /setStep\(2\)/);
  assert.match(page, /Nenhum orçamento é solicitado à loja/);
});
