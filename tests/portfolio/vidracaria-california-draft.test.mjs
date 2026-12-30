import { readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";
const read = (path) => readFileSync(new URL("../../" + path, import.meta.url), "utf8");
const slug = "vidracaria-california";

test("the standalone editorial card resolves to the dedicated demo and its cover", () => {
  const catalog = JSON.parse(read("src/config/portfolio-catalog-standalone.json"));
  const cards = catalog.filter((item) => item.slug === slug);
  assert.equal(cards.length, 1);
  assert.equal(cards[0].badge, "Demonstração 0WEB");
  assert.equal(cards[0].status, "published");
  assert.equal(cards[0].live, true);
  const route = read("src/routes/portfolio.vidracaria-california.tsx");
  assert.match(route, /createFileRoute\("\/portfolio\/vidracaria-california"\)/);
  assert.match(route, /rel: "canonical", href: url/);
  assert.ok(route.includes(cards[0].image));
  assert.ok(read("src/routeTree.gen.ts").includes(`/portfolio/${slug}`));
  assert.ok(read("src/lib/portfolio-sitemap.server.ts").includes(`"${slug}"`));
  assert.ok(!read("src/config/portfolio-catalog.json").includes(`"${slug}"`));
});

test("the public demo keeps service context and explicitly ends without submission", () => {
  const page = read("src/components/site/VidracariaCaliforniaDemoPage.tsx");
  assert.doesNotMatch(page, /<form\b|fetch\s*\(|localStorage|sessionStorage|wa\.me|submitPublicLead|trackEvent/i);
  assert.match(page, /Não é o site oficial da loja/);
  assert.match(page, /setApplication\(id\)/);
  assert.match(page, /setStep\(2\)/);
  assert.match(page, /setStep\(3\)/);
  assert.match(page, /Nada foi enviado, salvo ou encaminhado à loja/);
});

test("as duas novas apresentações editoriais têm caminho e descoberta coerentes", () => {
  const catalog = JSON.parse(read("src/config/portfolio-catalog-standalone.json"));
  const vidra = catalog.find((item) => item.slug === slug);
  const leticia = catalog.find((item) => item.slug === "leticia-reiche");
  assert.equal(vidra.indexable, true);
  assert.equal(leticia.status, "draft");
  assert.equal(leticia.live, true);
  assert.equal(leticia.indexable, true);
  assert.equal(leticia.canonicalPath, "/portfolio-preview/leticia-reiche");
  const page = read("src/routes/portfolio.index.tsx");
  assert.ok(read("src/lib/portfolio-directory-items.ts").includes("item.canonicalPath ??"));
  assert.ok(page.includes("const visibleItems = getVisiblePortfolioItems"));
  assert.ok(page.includes("visibleItems.map"));
  assert.match(read("src/routes/portfolio-preview.leticia-reiche.tsx"), /index,follow/);
});

test("Vidraçaria usa a casca institucional sem ativar captação da loja", () => {
  const page = read("src/components/site/VidracariaCaliforniaDemoPage.tsx");
  assert.match(page, /<PortfolioStandardShell/);
  assert.match(page, /contactFloatingEnabled=\{false\}/);
  assert.match(page, /conversionNarrativeEnabled=\{false\}/);
  assert.match(page, /seoNetworkEnabled=\{false\}/);
  assert.doesNotMatch(page, /<PortfolioUpsellPopup/);
});
