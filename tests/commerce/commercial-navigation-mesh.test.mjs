/**
 * Validador puro da malha comercial 0WEB — auditoria R4 (2026-12-30).
 * Protocolo: 0WEB-EXPERIENCIA-COMERCIAL-360-20261229-R4-QWEN
 * Documento: docs/0WEB-SITE-PROFISSIONAL-PORTAL-MACHINE-20261227-R1.md
 *
 * Execução econômica, sem dependências e sem rede:
 *   node --test tests/commerce/commercial-navigation-mesh.test.mjs
 *
 * Fontes de verdade reutilizadas (nenhum catálogo novo é criado aqui):
 *   - src/routeTree.gen.ts            → rotas reais geradas pelo router
 *   - src/lib/services-data.ts        → catálogo editorial estático + GEO
 *   - src/lib/service-categories.ts   → hubs de categoria da loja
 *   - src/lib/service-commercial-scope.ts → COMMERCIAL_FAMILIES (6 famílias)
 *   - src/lib/site-profissional/segment-portal.ts → diretório de ramos + editoriais
 *   - src/lib/site-profissional/municipios.json   → pares IBGE oficiais
 *   - scripts/validate-navigation.mjs → mapa de redirects legados (reutilizado)
 *
 * Convenção: testes de contrato verificam invariantes que valem hoje.
 * Lacunas conhecidas desta auditoria ficam como contratos PENDENTES (`skip`
 * com motivo): não são declaradas resolvidas e devem ser ativadas na fase
 * de correção. Nenhum teste desta suíte é ligado ao prebuild nesta rodada.
 */
import assert from "node:assert/strict";
import test from "node:test";
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";

const read = (p) => readFileSync(p, "utf8");

function walk(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) out.push(...walk(full));
    else if (full.endsWith(".tsx") || full.endsWith(".ts")) out.push(full);
  }
  return out;
}

// ---------------------------------------------------------------------------
// Fontes de verdade
// ---------------------------------------------------------------------------

const routeTree = read("src/routeTree.gen.ts");
const ROUTE_PATHS = new Set();
for (const m of routeTree.matchAll(/path: '(\/[^']*)'/g)) ROUTE_PATHS.add(m[1]);
for (const m of routeTree.matchAll(/'(\/[^']*)': typeof/g)) ROUTE_PATHS.add(m[1]);

const segmentPortalSrc = read("src/lib/site-profissional/segment-portal.ts");
const segmentPortalSeoSrc = read("src/lib/site-profissional/segment-portal-seo.ts");
const segmentComponentSrc = read("src/components/site-profissional/SegmentPortal.tsx");
const servicesDataSrc = read("src/lib/services-data.ts");
const categoriesSrc = read("src/lib/service-categories.ts");
const scopeSrc = read("src/lib/service-commercial-scope.ts");
const sitesVerticalSrc = read("src/routes/sites.$vertical.tsx");
const sitesIndexSrc = read("src/routes/sites.index.tsx");
const sitemapPagesSrc = read("src/routes/sitemap-pages[.]xml.ts");
const sitemapIndexSrc = read("src/routes/sitemap[.]xml.ts");
const navValidatorSrc = read("scripts/validate-navigation.mjs");
const homeSrc = read("src/routes/index.tsx");
const headerSrc = read("src/components/site/Header.tsx");
const footerSrc = read("src/components/site/Footer.tsx");
const humanSitemapSrc = read("src/routes/mapa-do-site.tsx");
const dynamicServiceSrc = read("src/routes/servicos.$slug.tsx");
const offerSrc = read("src/routes/site-profissional.tsx");
const flashOfferSrc = read("src/routes/site-90-por-ano.tsx");
const capitalCitySrc = read("src/routes/criacao-de-site-institucional.$cidade.tsx");
const robustosIndexSrc = read("src/routes/sites-robustos.index.tsx");
const robustosSlugSrc = read("src/routes/sites-robustos.$slug.tsx");

/** Resolve um path interno contra o routeTree (literal ou dinâmico). */
function resolves(target) {
  const path = target.split(/[?#]/)[0];
  if (!path.startsWith("/") || path.startsWith("//")) return true; // externo/âncora
  const clean = path.length > 1 ? path.replace(/\/+$/, "") : path;
  if (ROUTE_PATHS.has(clean) || ROUTE_PATHS.has(clean + "/")) return true;
  const parts = clean.split("/").filter(Boolean);
  for (const candidate of ROUTE_PATHS) {
    const candParts = candidate.replace(/\/+$/, "").split("/").filter(Boolean);
    if (candParts.length !== parts.length) continue;
    if (
      candParts.every((seg, i) =>
        seg.startsWith("$") ? parts[i].length > 0 : seg === parts[i],
      )
    )
      return true;
  }
  return false;
}

/** Extrai navegação estática. Preload de fonte não é um link navegável;
 * valida o arquivo público exato em vez de exigir routeTree para um asset.
 * Um href/to comum para o mesmo caminho ainda passa pelo contrato de rotas.
 */
function staticTargets(src) {
  const navigable = src.replace(/\{\s*rel:\s*["']preload["']\s*,\s*as:\s*["']font["']\s*,\s*type:\s*["']font\/woff2["']\s*,\s*href:\s*["'](\/fonts\/[a-zA-Z0-9_/-]+\.woff2)["'][^}]*\}/g, (_, path) => {
    const file = join("public", path.slice(1));
    assert.ok(statSync(file).isFile(), `preload não resolve para arquivo: ${path}`);
    assert.ok(statSync(file).size > 0, `preload vazio: ${path}`);
    return "";
  });
  const out = [];
  for (const m of navigable.matchAll(/\b(?:to|href)\s*[:=]\s*["'](\/[^"']*)["']/g)) {
    out.push(m[1]);
  }
  return out;
}

test("preload de fonte é validado como asset real, não como rota de navegação", () => {
  const preload = '{ rel: "preload", as: "font", type: "font/woff2", href: "/fonts/service-detail/inter.woff2" }';
  assert.deepEqual(staticTargets(preload), []);
  assert.throws(() => staticTargets(preload.replace("inter.woff2", "inexistente.woff2")));
  assert.deepEqual(staticTargets('<a href="/fonts/service-detail/inter.woff2">link</a>'), ["/fonts/service-detail/inter.woff2"]);
});

// Arquivos da malha comercial auditada (rotas + chrome institucional).
const MESH_FILES = [
  "src/routes/index.tsx",
  "src/routes/servicos.tsx",
  "src/routes/servicos.index.tsx",
  "src/routes/servicos.$slug.tsx",
  "src/routes/servicos.categoria.$slug.tsx",
  "src/routes/servicos.site-express.tsx",
  "src/routes/servicos.site-pro.tsx",
  "src/routes/servicos.presenca-digital.tsx",
  "src/routes/servicos.consultoria.tsx",
  "src/routes/servicos.gestao-redes-sociais.tsx",
  "src/routes/servicos.google-meu-negocio.tsx",
  "src/routes/servicos.trafego-pago.tsx",
  "src/routes/servicos.trafego-pago-local.tsx",
  "src/routes/servicos.marketplace.tsx",
  "src/routes/servicos.parceiros.tsx",
  "src/routes/sites.index.tsx",
  "src/routes/sites.$vertical.tsx",
  "src/routes/sites-robustos.index.tsx",
  "src/routes/sites-robustos.$slug.tsx",
  "src/routes/site-profissional.tsx",
  "src/routes/site-profissional_.segmentos.index.tsx",
  "src/routes/site-profissional_.segmentos.$ramo.tsx",
  "src/routes/site-profissional_.segmentos.$ramo_.$cidade.tsx",
  "src/routes/site-profissional_.obrigado.tsx",
  "src/routes/criacao-de-site-institucional.index.tsx",
  "src/routes/criacao-de-site-institucional.$cidade.tsx",
  "src/routes/solucoes.tsx",
  "src/routes/planos.tsx",
  "src/routes/planos-comparativo.tsx",
  "src/routes/presenca-web-essencial.tsx",
  "src/routes/marketing-juridico.tsx",
  "src/routes/mapa-do-site.tsx",
  "src/routes/cases.index.tsx",
  "src/routes/contato.tsx",
  "src/routes/categoria.$slug.tsx",
  "src/routes/marketplace.tsx",
  "src/routes/criacao-sites.tsx",
  "src/routes/presenca-digital.tsx",
  "src/components/site/Header.tsx",
  "src/components/site/Footer.tsx",
  "src/components/site/HomeAgencyExperienceR1.tsx",
  "src/components/site/RelatedLinksGrid.tsx",
  "src/components/site/IntentLanding.tsx",
  "src/components/site-profissional/SegmentPortal.tsx",
];

// ---------------------------------------------------------------------------
// 1. Rotas reais da malha comercial
// ---------------------------------------------------------------------------

test("routeTree contém todas as rotas-núcleo da malha comercial", () => {
  const required = [
    "/",
    "/servicos",
    "/servicos/$slug",
    "/servicos/categoria/$slug",
    "/sites",
    "/sites/$vertical",
    "/site-profissional",
    "/site-profissional/segmentos",
    "/site-profissional/segmentos/$ramo",
    "/site-profissional/segmentos/$ramo/$cidade",
    "/site-profissional/obrigado",
    "/api/public/site-profissional",
    "/criacao-de-site-institucional",
    "/criacao-de-site-institucional/$cidade",
    "/sites-robustos",
    "/sites-robustos/$slug",
    "/solucoes",
    "/portfolio",
    "/portfolio/$slug",
    "/checkout",
    "/contato",
    "/f/$slug",
    "/planos",
    "/planos-comparativo",
    "/presenca-web-essencial",
    "/site-90-por-ano",
  ];
  for (const path of required) {
    assert.ok(
      ROUTE_PATHS.has(path) || ROUTE_PATHS.has(path + "/"),
      `rota ausente no routeTree: ${path}`,
    );
  }
});

test("links internos estáticos da malha comercial resolvem para rotas reais", () => {
  const broken = [];
  for (const file of MESH_FILES) {
    for (const target of staticTargets(read(file))) {
      if (!resolves(target)) broken.push(`${file} → ${target}`);
    }
  }
  assert.deepEqual(broken, [], `links quebrados:\n${broken.join("\n")}`);
});

test("relatedServicePaths das landings consultivas resolvem para rotas reais", () => {
  const broken = [];
  for (const file of MESH_FILES) {
    const src = read(file);
    for (const m of src.matchAll(/relatedServicePaths=\{\[([\s\S]*?)\]\}/g)) {
      for (const p of m[1].matchAll(/["'](\/[^"']*)["']/g)) {
        if (!resolves(p[1])) broken.push(`${file} → ${p[1]}`);
      }
    }
  }
  assert.deepEqual(broken, []);
});

// ---------------------------------------------------------------------------
// 2. Portal Site Profissional: diretório, editoriais, cidades e sitemap
// ---------------------------------------------------------------------------

function slugifySegment(value) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const groupsBlock = segmentPortalSrc.slice(
  segmentPortalSrc.indexOf("export const segmentGroups"),
  segmentPortalSrc.indexOf("] as const;"),
);
const directoryItems = [...groupsBlock.matchAll(/items:\s*\[([\s\S]*?)\]/g)].flatMap(
  (m) => [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]),
);
const directorySlugs = directoryItems.map((name) =>
  name === "Assistência técnica de celular e notebook"
    ? "assistencia-tecnica-de-celular-notebook"
    : slugifySegment(name),
);

const editorialsBlock = segmentPortalSrc.slice(
  segmentPortalSrc.indexOf("export const segmentEditorials"),
  segmentPortalSrc.indexOf("export function editorialFor"),
);
const editorialSlugs = [...editorialsBlock.matchAll(/^    slug: "([a-z0-9-]+)"/gm)].map(
  (m) => m[1],
);
const cityEntries = [...editorialsBlock.matchAll(
  /^        slug: "([a-z0-9-]+)",\s*\n\s*name: "([^"]+)",\s*\n\s*uf: "([A-Z]{2})",\s*\n\s*ibge: (\d+)/gm,
)].map((m) => ({ slug: m[1], name: m[2], uf: m[3], ibge: Number(m[4]) }));

test("diretório de ramos é amplo, único e não publica ramo sem editorial", () => {
  assert.ok(directoryItems.length > 66, `diretório pequeno: ${directoryItems.length}`);
  assert.equal(new Set(directorySlugs).size, directorySlugs.length, "slugs duplicados");
  assert.deepEqual(editorialSlugs, [
    "pizzaria",
    "assistencia-tecnica-de-celular-notebook",
  ]);
  for (const slug of editorialSlugs) assert.ok(directorySlugs.includes(slug));
  // 1 hub + 2 ramos + 4 cidades = 7 URLs elegíveis (piloto R10).
  assert.equal(1 + editorialSlugs.length + cityEntries.length, 7);
});

test("cidades do portal usam par IBGE oficial do catálogo compartilhado", () => {
  const rows = JSON.parse(read("src/lib/site-profissional/municipios.json"));
  const byId = new Map(rows.map(([id, city, state]) => [Number(id), { city, state }]));
  assert.equal(cityEntries.length, 4);
  for (const c of cityEntries) {
    const official = byId.get(c.ibge);
    assert.ok(official, `IBGE ausente: ${c.ibge}`);
    assert.equal(official.city, c.name);
    assert.equal(official.state, c.uf);
  }
});

test("sitemap-pages publica exatamente o registro aprovado do portal", () => {
  assert.ok(sitemapPagesSrc.includes('import { portalSegmentPaths }'));
  assert.ok(sitemapPagesSrc.includes("...portalSegmentPaths.map"));
  assert.ok(segmentPortalSrc.includes("export const portalSegmentPaths"));
  // O registro deriva apenas dos editoriais publicados, nunca do diretório inteiro.
  assert.ok(segmentPortalSrc.includes("segmentEditorials.flatMap"));
  assert.ok(!segmentPortalSrc.includes("portalSegments.flatMap"));
});

test("ramo/cidade inexistente responde 404 e ramo sem página vai ao diagnóstico", () => {
  const ramoRoute = read("src/routes/site-profissional_.segmentos.$ramo.tsx");
  const cityRoute = read("src/routes/site-profissional_.segmentos.$ramo_.$cidade.tsx");
  assert.ok(ramoRoute.includes("if (!segment) throw notFound()"));
  assert.ok(cityRoute.includes("if (!segment || !city) throw notFound()"));
  assert.ok(segmentComponentSrc.includes("x.published"));
  assert.ok(segmentComponentSrc.includes("segmentDiagnostic(x.slug, search)"));
  assert.ok(!segmentComponentSrc.includes('SEGMENT_HUB + "/" + x.slug + "/" + "'));
});

test("páginas de ramo/cidade preservam retorno, relacionados e os 7 parâmetros", () => {
  // Retorno: breadcrumb → oferta + hub; relacionados → outros ramos + hub + oferta.
  assert.ok(segmentComponentSrc.includes('link("/site-profissional")'));
  assert.ok(segmentComponentSrc.includes("link(SEGMENT_HUB)"));
  assert.ok(segmentComponentSrc.includes("spm-related"));
  assert.ok(segmentComponentSrc.includes("spm-cities"));
  assert.ok(segmentComponentSrc.includes("spm-breadcrumb"));
  // Campanha: os sete identificadores via carryCampaign.
  const attributionSrc = read("src/lib/site-profissional/attribution.ts");
  const keys = [...attributionSrc.matchAll(/^\s*"(utm_[a-z]+|gclid|fbclid)"/gm)].map(
    (m) => m[1],
  );
  assert.equal(keys.length, 7);
  assert.ok(segmentPortalSrc.includes("SITE_PROFESSIONAL_ATTRIBUTION_KEYS"));
  // SEO: canonical próprio + index,follow + breadcrumb schema.
  assert.ok(segmentPortalSeoSrc.includes('content: "index,follow,max-image-preview:large"'));
  assert.ok(segmentPortalSeoSrc.includes('rel: "canonical"'));
  assert.ok(segmentPortalSeoSrc.includes('"@type": "BreadcrumbList"'));
});

test("casos reais citados pelo portal resolvem (projeto público ou ecossistema)", () => {
  const hrefs = [...editorialsBlock.matchAll(/href: "([^"]+)"/g)].map((m) => m[1]);
  assert.equal(hrefs.length, 2);
  for (const href of hrefs) {
    if (href.startsWith("https://")) {
      assert.ok(href.startsWith("https://otecnicodeinformatica.com.br/"));
    } else {
      assert.ok(resolves(href), `caso sem rota: ${href}`);
      assert.ok(href.startsWith("/portfolio/"));
    }
  }
  // Imagens do caso existem no diretório público.
  const images = [...editorialsBlock.matchAll(/(?:image|mobile): "([^"]+)"/g)].map(
    (m) => m[1],
  );
  for (const img of images) {
    statSync(join("public/images/site-profissional/segmentos", img));
  }
});

// ---------------------------------------------------------------------------
// 3. /sites: hub de verticais
// ---------------------------------------------------------------------------

const verticalsBlock = sitesVerticalSrc.slice(
  sitesVerticalSrc.indexOf("export const VERTICALS"),
  sitesVerticalSrc.indexOf("export const Route"),
);
const verticalSlugs = [...verticalsBlock.matchAll(/^\s{2}(?:"([a-z-]+)"|([a-z-]+)):\s*\{/gm)]
  .map((m) => m[1] ?? m[2]);

test("/sites lista as 9 verticais e todas resolvem para a rota dinâmica", () => {
  assert.equal(verticalSlugs.length, 9);
  assert.ok(sitesIndexSrc.includes("VERTICAL_LIST"));
  for (const slug of verticalSlugs) assert.ok(resolves(`/sites/${slug}`));
});

test("sitemap-pages lista apenas verticais reais de /sites", () => {
  const listed = [...sitemapPagesSrc.matchAll(/path: "\/sites\/([a-z-]+)"/g)].map(
    (m) => m[1],
  );
  assert.deepEqual([...listed].sort(), [...verticalSlugs].sort());
  for (const slug of listed) {
    assert.ok(verticalSlugs.includes(slug), `vertical fantasma no sitemap: ${slug}`);
    assert.ok(resolves(`/sites/${slug}`));
  }
});

test(
  "/sites/beleza consta do sitemap-pages",
  () => {
    assert.ok(sitemapPagesSrc.includes('path: "/sites/beleza"'));
  },
);

test.skip(
  "PENDENTE R4: /sites/$vertical precisa de retorno visível ao hub e relacionados",
  () => {
    assert.ok(/Breadcrumbs|to="\/sites"/.test(sitesVerticalSrc.split("function VerticalHub")[1]?.split("export function PrototypeSite")[0] ?? ""));
  },
);

test.skip(
  "PENDENTE R4: verticais protótipo (clinicas/advocacia/restaurantes) devem ser captação institucional, não cliente fictício",
  () => {
    assert.ok(!sitesVerticalSrc.includes("PrototypeSite"));
  },
);

test.skip(
  "PENDENTE R4: promessas de 1º lugar no Google e prazo de 24h nas verticais precisam de revisão factual",
  () => {
    assert.ok(!sitesVerticalSrc.includes("Apareça em 1º lugar"));
    assert.ok(!sitesVerticalSrc.includes("primeiro do Google"));
  },
);

// ---------------------------------------------------------------------------
// 4. Redirects legados e catálogo editorial
// ---------------------------------------------------------------------------

const legacyBlock = navValidatorSrc.slice(
  navValidatorSrc.indexOf("const LEGACY_REDIRECTS = {"),
  navValidatorSrc.indexOf("};", navValidatorSrc.indexOf("const LEGACY_REDIRECTS = {")),
);
const LEGACY_REDIRECTS = JSON.parse(
  (legacyBlock.slice(legacyBlock.indexOf("{")) + "}").replace(/,\s*}$/, "}"),
);

const routeFileById = new Map();
for (const file of walk("src/routes")) {
  const src = read(file);
  const m = src.match(/createFileRoute\(\s*["']([^"']+)["']\s*\)/);
  if (m) routeFileById.set(m[1], { file, src });
}

test("redirects legados do validador de navegação existem e apontam para rota real", () => {
  for (const [from, to] of Object.entries(LEGACY_REDIRECTS)) {
    const entry = routeFileById.get(from);
    assert.ok(entry, `rota legada ausente: ${from}`);
    assert.ok(entry.src.includes("301"), `${from} sem 301`);
    assert.ok(resolves(to), `${from} → destino inexistente ${to}`);
    const slug = to.split("/").pop();
    assert.ok(
      entry.src.includes(`"${slug}"`) || entry.src.includes(`"/${slug}"`) || entry.src.includes(to),
      `${from} não redireciona para ${to}`,
    );
  }
});

test("/$service só redireciona slugs do catálogo editorial; desconhecido é 404", () => {
  const entry = routeFileById.get("/$service");
  assert.ok(entry);
  assert.ok(entry.src.includes("if (!SERVICES[params.service]) throw notFound()"));
  assert.ok(entry.src.includes("statusCode: 301"));
});

const servicesBlock = servicesDataSrc.slice(
  servicesDataSrc.indexOf("export const SERVICES"),
  servicesDataSrc.indexOf("export const ALL_SERVICE_SLUGS"),
);
const serviceSlugs = [...servicesBlock.matchAll(/^  "?([a-z0-9-]+)"?:\s*\{/gm)].map(
  (m) => m[1],
);
const geoBlock = servicesDataSrc.slice(
  servicesDataSrc.indexOf("export const GEO_SERVICE_SLUGS"),
  servicesDataSrc.indexOf("];", servicesDataSrc.indexOf("export const GEO_SERVICE_SLUGS")),
);
const geoSlugs = [...geoBlock.matchAll(/"([a-z0-9-]+)"/g)].map((m) => m[1]);

test("catálogo editorial: 19 slugs, GEO subset, site-24h com 301 canônico", () => {
  assert.equal(serviceSlugs.length, 19);
  assert.equal(new Set(serviceSlugs).size, serviceSlugs.length);
  assert.equal(geoSlugs.length, 8);
  for (const slug of geoSlugs) assert.ok(serviceSlugs.includes(slug));
  // O slug legado site-24h não pode virar 404 no fallback do sitemap.
  assert.ok(serviceSlugs.includes("site-24h"));
  assert.ok(dynamicServiceSrc.includes('params.slug === "site-24h"'));
  assert.ok(dynamicServiceSrc.includes('to: "/servicos/site-express"'));
  assert.ok(dynamicServiceSrc.includes("statusCode: 301"));
  // Todo slug editorial resolve pela rota dinâmica da loja.
  for (const slug of serviceSlugs) assert.ok(resolves(`/servicos/${slug}`));
});

test("famílias comerciais canônicas (6) apontam para rotas reais da loja", () => {
  const familiesBlock = scopeSrc.slice(
    scopeSrc.indexOf("export const COMMERCIAL_FAMILIES"),
    scopeSrc.indexOf("] as const;"),
  );
  const familySlugs = [...familiesBlock.matchAll(/slug: "([a-z0-9-]+)"/g)].map(
    (m) => m[1],
  );
  assert.equal(familySlugs.length, 6);
  assert.equal(new Set(familySlugs).size, 6);
  // Mesmo critério do teste bun existente: catálogo editorial OU rota real.
  for (const slug of familySlugs) {
    assert.ok(
      serviceSlugs.includes(slug) || resolves(`/servicos/${slug}`),
      `família sem destino real: ${slug}`,
    );
  }
  // Observação R4: trafego-pago é família canônica sem entrada no catálogo
  // editorial estático (só rota literal + banco). Registrado na matriz.
});

test("hubs de categoria (5) têm rota e entram no sitemap-pages", () => {
  const hubSlugs = [...categoriesSrc.matchAll(/^\s{4}slug: "([a-z-]+)"/gm)].map(
    (m) => m[1],
  );
  assert.deepEqual(hubSlugs, ["seo", "ia", "automacao", "trafego-pago", "criacao-de-sites"]);
  assert.ok(ROUTE_PATHS.has("/servicos/categoria/$slug"));
  assert.ok(sitemapPagesSrc.includes("...SERVICE_CATEGORY_HUBS.map"));
  for (const slug of hubSlugs) assert.ok(resolves(`/servicos/categoria/${slug}`));
});

test.skip(
  "PENDENTE R4: fallback do sitemap-services não deve listar slug que responde 301 (site-24h)",
  () => {
    const sitemapServices = read("src/routes/sitemap-services[.]xml.ts");
    assert.ok(!sitemapServices.includes("fallbackSlugs: ALL_SERVICE_SLUGS"));
  },
);

// ---------------------------------------------------------------------------
// 5. Canonical, indexação e fronteiras de campanha
// ---------------------------------------------------------------------------

test("canonicals literais da malha usam o host canônico sem www/http", () => {
  const bad = [];
  for (const file of MESH_FILES) {
    const src = read(file);
    for (const m of src.matchAll(/\{\s*rel:\s*["']canonical["']\s*,\s*href:\s*["']([^"']+)["']/g)) {
      const href = m[1];
      if (!href.startsWith("https://0web.com.br")) bad.push(`${file}: ${href}`);
      else if (href !== "https://0web.com.br/" && href.endsWith("/")) bad.push(`${file}: ${href}`);
    }
  }
  assert.deepEqual(bad, []);
});

test("rotas dinâmicas da malha não fixam canonical estático", () => {
  const dynamicFiles = MESH_FILES.filter((f) => f.includes("$"));
  const bad = [];
  for (const file of dynamicFiles) {
    const src = read(file);
    if (/\{\s*rel:\s*["']canonical["']\s*,\s*href:\s*["']https:/.test(src)) {
      bad.push(file);
    }
  }
  assert.deepEqual(bad, []);
});

test("oferta relâmpago /site-90-por-ano permanece noindex e fora do sitemap", () => {
  assert.ok(flashOfferSrc.includes('content: "noindex,follow"'));
  assert.ok(!sitemapPagesSrc.includes("/site-90-por-ano"));
  assert.ok(!sitemapIndexSrc.includes("site-90"));
});

test("home2/home3 são experimentos noindex; sitemaps aposentados respondem 410", () => {
  for (const f of ["src/routes/home2.tsx", "src/routes/home3.tsx"]) {
    assert.ok(read(f).includes('content: "noindex, nofollow"'));
  }
  assert.ok(!sitemapIndexSrc.includes("sitemap-blog.xml"));
  assert.ok(!sitemapIndexSrc.includes("sitemap-editorial.xml"));
  assert.ok(!sitemapIndexSrc.includes("sitemap-skyscraper.xml"));
  for (const f of [
    "src/routes/sitemap-blog[.]xml.ts",
    "src/routes/sitemap-editorial[.]xml.ts",
    "src/routes/sitemap-skyscraper[.]xml.ts",
  ]) {
    assert.ok(read(f).includes("status: 410"));
  }
});

test("rotas transacionais permanecem noindex,nofollow", () => {
  for (const f of [
    "src/routes/checkout.tsx",
    "src/routes/obrigado.tsx",
    "src/routes/pedido.$id.tsx",
  ]) {
    assert.match(
      read(f),
      /name:\s*"robots",\s*content:\s*"noindex,\s*nofollow"/,
      f,
    );
  }
});

test.skip(
  "PENDENTE R4: páginas de capital não devem declarar PostalAddress sem endereço comprovado",
  () => {
    assert.ok(!capitalCitySrc.includes('"@type": "PostalAddress"'));
  },
);

// ---------------------------------------------------------------------------
// 6. Funis e fronteiras de CTA
// ---------------------------------------------------------------------------

test("portal de segmentos usa funil nativo, sem contato direto no bundle", () => {
  assert.ok(segmentPortalSrc.includes("siteProfessionalNativeAction"));
  for (const src of [segmentPortalSrc, segmentComponentSrc, offerSrc]) {
    assert.ok(!/wa\.me|api\.whatsapp\.com|href=["'`]tel:/.test(src));
  }
  assert.ok(offerSrc.includes("siteProfessionalNativeAction(Route.useSearch())"));
});

test("página de produto separa compra (ProductActionGate) de consultivo (ServiceCTA)", () => {
  assert.ok(dynamicServiceSrc.includes("<ProductActionGate"));
  assert.ok(dynamicServiceSrc.includes("<ServiceCTA"));
  assert.ok(dynamicServiceSrc.includes("{!isProduct && <CTA />}"));
});

test("chrome institucional mantém a fronteira da loja (isLojaArea)", () => {
  assert.ok(headerSrc.includes("const isLojaArea ="));
  assert.ok(footerSrc.includes("const isLojaArea ="));
  assert.ok(headerSrc.includes("!isLojaArea &&"));
});

test.skip(
  "PENDENTE R4: home/header/footer/mapa-do-site precisam expor descoberta de /site-profissional e /sites",
  () => {
    for (const src of [homeSrc, headerSrc, footerSrc, humanSitemapSrc]) {
      assert.ok(/\/site-profissional|\/sites["'/]/.test(src));
    }
  },
);

test.skip(
  "PENDENTE R4: mapa-do-site deve listar as famílias de criação de sites e evitar destinos 301",
  () => {
    assert.ok(humanSitemapSrc.includes('to: "/site-profissional"'));
    assert.ok(humanSitemapSrc.includes('to: "/sites"'));
    assert.ok(humanSitemapSrc.includes('to: "/sites-robustos"'));
    assert.ok(humanSitemapSrc.includes('to: "/criacao-de-site-institucional"'));
    assert.ok(!humanSitemapSrc.includes('to: "/blog"'));
    assert.ok(!humanSitemapSrc.includes('to: "/marketplace"'));
    assert.ok(!humanSitemapSrc.includes('to: "/parceiros"'));
  },
);

test.skip(
  "PENDENTE R4: validate-navigation.mjs deve refletir /blog como 301 pós-reorganização editorial",
  () => {
    assert.ok(!navValidatorSrc.includes('"/blog"'));
  },
);

// ---------------------------------------------------------------------------
// 7. Interligação: retorno e caminhos relacionados
// ---------------------------------------------------------------------------

test("cluster sites-robustos tem ida e volta entre pilar e satélites", () => {
  assert.ok(robustosIndexSrc.includes('params={{ slug: "criacao-de-sites" }}') || robustosIndexSrc.includes('slug: "criacao-de-sites"'));
  assert.ok(robustosIndexSrc.includes('to="/sites-robustos/$slug"'));
  assert.ok(robustosSlugSrc.includes('to="/sites-robustos"'));
});

test("malha institucional de capitais tem retorno ao índice e irmãs", () => {
  assert.ok(capitalCitySrc.includes('to="/criacao-de-site-institucional"'));
  assert.ok(capitalCitySrc.includes('to="/criacao-de-site-institucional/$cidade"'));
  const indexSrc = read("src/routes/criacao-de-site-institucional.index.tsx");
  assert.ok(indexSrc.includes('to="/criacao-de-site-institucional/$cidade"'));
});

test("página de produto mantém relacionados editoriais e malha geo", () => {
  assert.ok(dynamicServiceSrc.includes("relatedServices(slug, 6)"));
  assert.ok(dynamicServiceSrc.includes("GEO_SERVICE_SLUGS"));
});

test.skip(
  "PENDENTE R4: /sites/$vertical deve interligar com o plano Site Profissional e ramos dedicados",
  () => {
    assert.ok(sitesVerticalSrc.includes("/site-profissional"));
  },
);

test.skip(
  "PENDENTE R4: oferta /site-profissional ↔ /sites precisa de via de mão dupla",
  () => {
    assert.ok(sitesIndexSrc.includes("/site-profissional"));
  },
);
