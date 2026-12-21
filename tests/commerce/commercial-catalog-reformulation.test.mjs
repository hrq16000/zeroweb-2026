import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync } from "node:fs";
import { COMMERCIAL_FAMILIES, normalizeCatalogText, serviceScopeConfirmations } from "../../src/lib/service-commercial-scope.ts";
import { SOCIAL_MEDIA_OFFERS } from "../../src/lib/social-media-offers.ts";

const read = (path) => readFileSync(path, "utf8");

test("families describe the complete agency and have existing canonical service targets", () => {
  assert.equal(COMMERCIAL_FAMILIES.length, 6);
  assert.equal(new Set(COMMERCIAL_FAMILIES.map((family) => family.slug)).size, 6);
  const source = read("src/lib/services-data.ts");
  for (const family of COMMERCIAL_FAMILIES) {
    assert.ok(source.includes(family.slug) || read("src/routeTree.gen.ts").includes(family.slug), family.slug);
    assert.ok(family.confirm.length > 20);
  }
  assert.match(serviceScopeConfirmations("Tráfego"), /verba de mídia/);
  assert.match(serviceScopeConfirmations("IA"), /licenças/);
  assert.match(serviceScopeConfirmations("E-commerce"), /hospedagem/);
  assert.match(serviceScopeConfirmations("Outros"), /Entregáveis/);
  assert.equal(normalizeCatalogText("  Criação de Sites  "), "criacao de sites");
});

test("storefront keeps the original image/price rule and adds a non-transactional directory", () => {
  const source = read("src/lib/services-public.functions.ts");
  assert.match(source, /if \(!imageUrl\) return null/);
  assert.match(source, /!productSlugs.has\(row.slug\)/);
  assert.match(source, /directorySource: "file"/);
  assert.match(source, /eq\("is_active", true\)/);
  const index = read("src/routes/servicos.index.tsx");
  assert.match(index, /filteredDirectory.map/);
  assert.match(index, /normalizeCatalogText/);
  assert.match(index, /AddToCartButton/);
  assert.match(index, /Montar minha solução/);
  assert.match(index, /Solicitar proposta integrada/);
});

test("calculator carries the actual estimate to the contextual funnel without fake comparisons", () => {
  const calc = read("src/routes/calculadora-orcamento.tsx");
  assert.doesNotMatch(calc, /40%|marketMin|marketMax|200 operações/);
  assert.match(calc, /period: "por projeto"/);
  assert.match(calc, /serviceSlug: result.service.slug/);
  assert.match(calc, /context=\{\{ "Serviço": result.service.label/);
  assert.match(calc, /estimativa não vinculante/);
});

test("content creation is a quote, not a discount or management package", () => {
  const content = SOCIAL_MEDIA_OFFERS.find((o) => o.id === "conteudo");
  assert.equal(content.price, 300);
  assert.equal(content.mode, "quote");
  assert.match(content.features.join(" "), /4 conteúdos estáticos/);
  assert.match(content.exclusions.join(" "), /Publicação, agendamento e gestão/);
  assert.deepEqual(SOCIAL_MEDIA_OFFERS.filter((o) => o.mode === "fixed").map((o) => o.price), [150, 300]);
});

test("website comparison follows actual Express and Pro offers, not obsolete price or ranking promises", () => {
  const comparison = read("src/routes/planos-comparativo.tsx");
  assert.match(comparison, /a partir de R\$ 499/);
  assert.match(comparison, /a partir de R\$ 7\.900/);
  assert.doesNotMatch(comparison, /R\$ 1\.500|24h|24 horas|ranking Google 1–5|CWV 95\+/);
  const plans = read("src/routes/planos.tsx");
  assert.match(plans, /verba de até R\$ 5 mil à parte/);
  assert.match(plans, /context=\{\{ "Plano": p.name/);
});
