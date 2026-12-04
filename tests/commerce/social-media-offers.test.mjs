import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  SOCIAL_MEDIA_OFFERS, SOCIAL_MEDIA_CATALOG, SOCIAL_MEDIA_DESCRIPTION,
  SOCIAL_MEDIA_FAQ, SOCIAL_MEDIA_SLUG, socialOfferPrice,
  isCurrentSocialMediaCartItem,
} from "../../src/lib/social-media-offers.ts";

test("the approved five options distinguish fixed artwork from proposals", () => {
  assert.deepEqual(SOCIAL_MEDIA_OFFERS.map(({ id, price, period, mode }) => [id, price, period, mode]), [
    ["artes-4", 150, "mês", "fixed"],
    ["artes-8", 300, "mês", "fixed"],
    ["conteudo", 300, "mês", "quote"],
    ["reestruturacao", 300, "único", "quote"],
    ["gestao", 450, "mês", "quote"],
  ]);
  assert.equal(SOCIAL_MEDIA_CATALOG.price, 150);
  assert.match(SOCIAL_MEDIA_DESCRIPTION, /Somente criação.*sem publicação/);
  for (const offer of SOCIAL_MEDIA_OFFERS.filter((o) => o.mode === "fixed")) {
    assert.match(offer.features.join(" "), /fornecidos pelo cliente/);
    assert.match(offer.exclusions.join(" "), /Legendas/);
    assert.match(offer.exclusions.join(" "), /Publicação, agendamento e gestão/);
  }
  assert.match(socialOfferPrice(SOCIAL_MEDIA_OFFERS[3]), /pagamento único/);
  assert.match(socialOfferPrice(SOCIAL_MEDIA_OFFERS[4]), /^A partir de/);
  assert.match(SOCIAL_MEDIA_FAQ[0].a, /Somente 4 artes estáticas/);
});

test("stale offers, consultative prices and altered cart prices cannot be submitted as new orders", () => {
  const item = { slug: SOCIAL_MEDIA_SLUG, variantId: "artes-4", price: 150, pricePeriod: "mês", qty: 1 };
  assert.equal(isCurrentSocialMediaCartItem(item), true);
  assert.equal(isCurrentSocialMediaCartItem({ ...item, variantId: "artes-8", price: 300 }), true);
  for (const invalid of [
    { variantId: "essencial", price: 149.99 },
    { variantId: "profissional", price: 349.9 },
    { variantId: "gestao", price: 450 },
    { variantId: "conteudo", price: 300 },
    { variantId: "reestruturacao", price: 300 },
    { variantId: null }, { price: 149.99 }, { qty: 2 }, { pricePeriod: null },
  ]) {
    assert.equal(isCurrentSocialMediaCartItem({ ...item, ...invalid }), false);
  }
  assert.equal(isCurrentSocialMediaCartItem({ ...item, slug: "seo" }), true);
});

test("SSR, comparison, simulator, storefront, navigation, MCP and checkout refer to the same source", () => {
  const src = (path) => readFileSync(path, "utf8");
  const route = src("src/routes/servicos.gestao-redes-sociais.tsx");
  assert.match(route, /PLANS\.filter\(\(p\) => p\.mode === "fixed"\)/);
  assert.match(route, /p\.mode === "fixed" \?/);
  assert.match(route, /context=\{\{/);
  assert.match(route, /SOCIAL_MEDIA_FAQ as FAQ/);
  assert.match(route, /PLANS\.map\(socialOfferPrice\)/);
  for (const path of [
    "src/components/site/RedesSimulator.tsx", "src/lib/services-data.ts",
    "src/lib/services-public.functions.ts", "src/lib/services-nav.functions.ts",
    "src/lib/services-search.functions.ts", "src/lib/mcp/tools/get-product.ts",
    "src/lib/mcp/tools/list-products.ts", "src/lib/orders.functions.ts",
    "src/lib/cart-funnel.functions.ts", "src/components/route-pages/CheckoutPage.tsx",
  ]) assert.match(src(path), /social-media-offers/, path);
  for (const path of ["src/routes/servicos.gestao-redes-sociais.tsx", "src/components/site/RedesSimulator.tsx"]) {
    assert.doesNotMatch(src(path), /149,99|349,90|699,90|R\$1\.290|8 posts no feed|12 stories por mês/);
  }
});
