import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { computeCanonicalRedirect } from "../../src/lib/canonical-redirect.helpers";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const blogData = read("../../src/lib/blog-data.ts");
const servicesData = read("../../src/lib/services-data.ts");
const header = read("../../src/components/site/Header.tsx");
const footer = read("../../src/components/site/Footer.tsx");
const serviceRoute = read("../../src/routes/servicos.$slug.tsx");
const articleRoute = read("../../src/routes/blog.$slug.tsx");
const serviceKnowledge = read("../../src/components/site/ServiceKnowledge.tsx");
const blogCards = read("../../src/components/site/Blog.tsx");
const hero = read("../../src/components/site/Hero.tsx");
const aboutPage = read("../../src/routes/sobre.tsx");
const thankYouContent = read("../../src/lib/thank-you-content.ts");
const portfolioIndex = read("../../src/routes/portfolio.index.tsx");
const socialProof = read("../../src/components/site/SocialProof.tsx");
const socialProofFn = read("../../src/lib/social-proof.functions.ts");
const localPageEnrichment = read("../../src/lib/local-page-enrichment.ts");
const cityCwb = read("../../src/routes/bairros-cwb.$slug.tsx");
const cityBh = read("../../src/routes/bairros-bh.$slug.tsx");
const casesPage = read("../../src/routes/cases.index.tsx");
const portfolioAuthority = read("../../src/lib/portfolio-authority.ts");
const portfolioCatalog = read("../../src/config/portfolio-catalog.json");
const socialMediaOffers = read("../../src/lib/social-media-offers.ts");
const skyscraperRoute = read("../../src/routes/blog-skyscraper.$slug.tsx");
const skyscraperCalendar = read("../../src/lib/skyscraper-calendar.ts");
const skyscraperRenderer = read("../../src/lib/skyscraper-render.ts");
const legacyEditorialRoutes = [
  read("../../src/routes/blog.index.tsx"),
  read("../../src/routes/blog.automacao.tsx"),
  read("../../src/routes/blog.conversao.tsx"),
  read("../../src/routes/blog.google-meu-negocio.tsx"),
  read("../../src/routes/blog.ia.tsx"),
  read("../../src/routes/blog.landing-pages.tsx"),
  read("../../src/routes/blog.mapa.tsx"),
  read("../../src/routes/blog.marketing-local.tsx"),
  read("../../src/routes/blog.seo.tsx"),
  read("../../src/routes/blog.sites.tsx"),
  read("../../src/routes/blog.trafego-pago.tsx"),
  read("../../src/routes/blog.vendas.tsx"),
  read("../../src/routes/blog.cluster.$cluster.tsx"),
  read("../../src/routes/blog-skyscraper.index.tsx"),
  read("../../src/routes/blog-skyscraper.$slug.tsx"),
];
const sitemapIndex = read("../../src/routes/sitemap[.]xml.ts");
const sitemapPages = read("../../src/routes/sitemap-pages[.]xml.ts");
const sitemapServices = read("../../src/routes/sitemap-services[.]xml.ts");
const blogContent = read("../../src/components/site/BlogContent.tsx");
const markdownParser = read("../../src/lib/blog-markdown.ts");
const retiredSitemaps = [
  read("../../src/routes/sitemap-blog[.]xml.ts"),
  read("../../src/routes/sitemap-editorial[.]xml.ts"),
  read("../../src/routes/sitemap-skyscraper[.]xml.ts"),
  read("../../src/routes/rss[.]xml.ts"),
];

describe("0WEB editorial information architecture R1", () => {
  test("32 editorial records resolve to 22 canonical guides and 10 legacy aliases", () => {
    const postSource = blogData.slice(blogData.indexOf("export const posts: BlogPost[]"));
    const blocks = [...postSource.matchAll(/^  \{\n([\s\S]*?)^  \},/gm)].map((match) => match[1] ?? "");
    const serviceSlugs = new Set([...servicesData.matchAll(/^  "([^"]+)": \{/gm)].map((match) => match[1]));
    const aliases = blocks.filter((item) => /canonicalSlug:\s*"[^"]+"/.test(item));
    const canonical = blocks.filter((item) => !/canonicalSlug:\s*"[^"]+"/.test(item));
    const unmapped = blocks.filter((item) => !/relatedServiceSlug:\s*"[^"]+"/.test(item));
    const invalid = blocks
      .map((item) => item.match(/relatedServiceSlug:\s*"([^"]+)"/)?.[1] ?? "")
      .filter((service) => service && !serviceSlugs.has(service));
    const slugs = new Set(blocks.map((item) => item.match(/slug:\s*"([^"]+)"/)?.[1] ?? ""));
    const invalidAliases = aliases
      .map((item) => item.match(/canonicalSlug:\s*"([^"]+)"/)?.[1] ?? "")
      .filter((target) => !slugs.has(target));
    expect(blocks).toHaveLength(32);
    expect(canonical).toHaveLength(22);
    expect(aliases).toHaveLength(10);
    expect(unmapped).toEqual([]);
    expect(invalid).toEqual([]);
    expect(invalidAliases).toEqual([]);
  });
  test("Blog is absent from desktop, mobile and footer navigation", () => {
    expect(header).not.toContain('to: "/blog"');
    expect(footer).not.toContain('to: "/blog"');
    expect(footer).not.toContain('label: "Blog"');
  });

  test("service pages render integrated knowledge and old article routes preserve anchors", () => {
    expect(serviceRoute).toContain("<ServiceKnowledge serviceSlug={slug} />");
    expect(articleRoute).toContain("const anchor = post.relatedServiceSlug ? `#guia-${post.slug}` : \"\";");
    expect(articleRoute).toContain("href: `${target}${location.searchStr}${anchor}`");
    expect(articleRoute).toContain("getCanonicalPost(params.slug)");
    expect(articleRoute).toContain("statusCode: 301");
  });

  test("all legacy editorial hubs redirect during client-side navigation and preserve query attribution", () => {
    for (const source of legacyEditorialRoutes) {
      expect(source).toContain("beforeLoad:");
      expect(source).toContain("location.searchStr");
      expect(source).toContain("statusCode: 301");
    }
  });

  test("public editorial corpus excludes unsupported case metrics, testimonial blocks and legacy price promises", () => {
    const postSource = blogData.slice(blogData.indexOf("export const posts: BlogPost[]"));
    const blocks = [...postSource.matchAll(/^  \{\n([\s\S]*?)^  \},/gm)].map((match) => match[1] ?? "");
    const canonicalSource = blocks.filter((item) => !/canonicalSlug:\s*"[^"]+"/.test(item)).join("\n");
    expect(canonicalSource).not.toMatch(/^\s*>\s*["“]/m);
    expect(canonicalSource).not.toMatch(/\+312%|\+287%|\+401%|300% de aumento|3 cases reais/i);
    expect(canonicalSource).not.toMatch(/R\$\s?(?:399|499|397|247)\b/i);
    expect(canonicalSource).not.toMatch(/Edelman 2025|Statista|McKinsey|Akamai|HubSpot 2025|Gartner|Kaspersky BR|Sebrae 2025/i);
    expect(canonicalSource).not.toMatch(/meta de ranking Google posição|ranking garantido|garantimos? (?:top|posição)/i);
  });

  test("public proof surfaces contain no unverified metrics and retain only grounded commercial offers", () => {
    for (const claim of ["+500", "+20", "95%", "+312%", "2.8k", "R$ 99,99", "72 horas"]) {
      expect(hero).not.toContain(claim);
    }
    for (const claim of ["18+", "300+", "1M+", "centenas de", "em até 24 horas", "desde 2006", "foundingDate"]) {
      expect(aboutPage).not.toContain(claim);
    }
    for (const claim of ["R$499/mês", "a partir de R$499/mês", "Tráfego pago a partir"]) {
      expect(thankYouContent).not.toContain(claim);
    }
    expect(portfolioIndex).not.toContain("+300% cliques no WhatsApp");
    expect(portfolioIndex).not.toContain("Promoção R$ 100");
    expect(socialProof).toContain("data?.items ?? []");
    expect(socialProof).toContain("sem evento real, não existe prova social para exibir");
    expect(socialProofFn).toContain('return "Visitante"');
    expect(socialProofFn).toContain("demonstrou interesse em");
    expect(socialProofFn).not.toContain("solicitou proposta de");
    expect(localPageEnrichment).toContain("nada de métrica, depoimento ou resultado inventado");
    for (const claim of ["+287%", "+312%", "ROI 4,8x", "ROI 5,2x", "Top 3"]) {
      expect(cityCwb + cityBh + localPageEnrichment).not.toContain(claim);
    }
    expect(casesPage).toContain("não provas de contratação,");
    expect(portfolioAuthority).toContain("not of a paid contract or ROI");
    expect(portfolioCatalog).not.toContain("Nota 5,0 no Google");
    for (const claim of ["4x maior", "Topo do Google", "60-90 dias", "R$ 3.000/mês", "50.000 pessoas por dia", "120 vezes por dia", "Performance 95+"]) {
      expect(servicesData).not.toContain(claim);
    }
    expect(servicesData).toContain("R$499 à vista.");
    expect(socialMediaOffers).toContain("4 artes estáticas por R$ 150/mês");
  });

  test("integrated articles retain their configured conversion landing cards", () => {
    expect(serviceKnowledge).toContain("canonicalPosts.filter");
    expect(blogCards).toContain("canonicalPosts.slice(0, 6)");
    expect(sitemapServices).toContain("canonicalPosts");
    expect(serviceKnowledge).toContain("post.landingLink &&");
    expect(serviceKnowledge).toContain("post.landingLink.path");
    expect(serviceKnowledge).toContain("Ver a página e fazer o diagnóstico");
  });

  test("editorial knowledge is rendered as semantic headings, lists and working contextual links", () => {
    expect(blogContent).toContain("parseBlogMarkdown");
    expect(blogContent).toContain("normalizeEditorialHref");
    expect(blogContent).toContain("resolveEditorialContactIntent(href, context)");
    expect(blogContent).toContain("<FunnelCTAButton");
    expect(markdownParser).toContain('params.set("pagePath", context.pagePath)');
    expect(markdownParser).toContain('type: "heading"');
    expect(markdownParser).toContain('type: "unordered-list"');
    expect(markdownParser).toContain('type: "table"');
    expect(markdownParser).toContain('type: "link"');
    expect(serviceKnowledge).toContain('data-testid="service-knowledge-index"');
    expect(serviceKnowledge).toContain('data-testid="editorial-related-links"');
    expect(serviceKnowledge).toContain("<h3");
  });

  test("Skyscraper blueprints redirect to the relevant knowledge section but are not promoted as finished articles", () => {
    expect(skyscraperCalendar).toContain("export const SKYSCRAPER_CALENDAR");
    expect(skyscraperRoute).toContain("hasIntegratedKnowledge");
    expect(skyscraperRoute).toContain("#conhecimento-integrado");
    expect(skyscraperRenderer).toContain("Editar com dados reais antes de publicar");
    expect(skyscraperRenderer).toContain("Estrutura sugerida");
  });

  test("canonical editorial owner services are included in the service sitemap", () => {
    expect(sitemapServices).toContain("relatedServiceSlug");
    expect(sitemapServices).toContain("editorialOwnerSlugs");
    expect(blogData).not.toContain("https://contato?purpose=diagnosis");
    expect(sitemapServices).toContain("selectEditorialServiceSitemapSlugs");
    expect(sitemapServices).toContain("solutionSitemapSlugs: nav.solutionsSitemap");
  });

  test("the sitemap index no longer advertises editorial-only sitemaps", () => {
    expect(sitemapIndex).not.toContain("sitemap-blog.xml");
    expect(sitemapIndex).not.toContain("sitemap-editorial.xml");
    expect(sitemapIndex).not.toContain("sitemap-skyscraper.xml");
    for (const source of retiredSitemaps) expect(source).toContain("status: 410");
    expect(sitemapPages).not.toContain('path: "/rss.xml"');
    expect(sitemapPages).not.toContain('path: "/blog"');
    expect(sitemapPages).not.toContain('path: "/blog-skyscraper"');
  });

  test.each([
    ["/blog", "/servicos"],
    ["/blog/seo", "/servicos/criacao-de-sites"],
    ["/blog/google-meu-negocio", "/servicos/marketing-digital"],
    ["/blog/sites", "/servicos/criacao-de-sites"],
    ["/blog/landing-pages", "/servicos/landing-pages"],
    ["/blog/ia", "/servicos/automacao-com-ia"],
    ["/blog/trafego-pago", "/servicos/marketing-digital"],
    ["/blog/marketing-local", "/servicos/marketing-digital"],
    ["/blog/automacao", "/servicos/automacao-com-ia"],
    ["/blog/conversao", "/servicos/landing-pages"],
    ["/blog/vendas", "/servicos/marketing-digital"],
    ["/blog/mapa", "/servicos"],
    ["/blog-skyscraper", "/servicos"],
  ])("permanently redirects %s to %s", (from, to) => {
    const decision = computeCanonicalRedirect({
      method: "GET",
      url: `https://0web.com.br${from}?utm_source=legacy`,
      forwardedProto: "https",
      redirects: new Map(),
    });
    expect(decision?.status).toBe(301);
    expect(decision?.location).toBe(`https://0web.com.br${to}?utm_source=legacy`);
  });
});
