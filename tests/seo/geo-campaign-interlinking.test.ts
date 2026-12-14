import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { geoFunnelHref } from "../../src/lib/geo-campaign-links";
import { buildServicosBreadcrumbs } from "../../src/components/site/ServicosBreadcrumbs";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const campaign = read("../../src/routes/posicionamento-ia.ts");
const funnel = read("../../src/routes/funil-geo-intelligence-360.tsx");
const home = read("../../src/routes/index.tsx");
const services = read("../../src/routes/servicos.index.tsx");
const category = read("../../src/routes/servicos.categoria.$slug.tsx");
const serviceDetail = read("../../src/routes/servicos.$slug.tsx");
const solutions = read("../../src/routes/solucoes.tsx");
const servicesLayout = read("../../src/routes/servicos.tsx");
const servicesBreadcrumbs = read("../../src/components/site/ServicosBreadcrumbs.tsx");
const pagesSitemap = read("../../src/routes/sitemap-pages[.]xml.ts");
const sitemapIndex = read("../../src/routes/sitemap[.]xml.ts");

describe("GEO campaign — interligação institucional e breadcrumbs", () => {
  test("landing GEO injeta breadcrumb visível, schema e rotas contextuais", () => {
    expect(campaign).toContain('aria-label="Breadcrumb"');
    expect(campaign).toContain("GEO_BREADCRUMB_SCHEMA");
    expect(campaign).toContain('href="/servicos/categoria/seo"');
    expect(campaign).toContain('href="/servicos/categoria/ia"');
    expect(campaign).toContain('href="/funil-geo-intelligence-360');
  });

  test("funil GEO tem breadcrumb visual e BreadcrumbList sem perder noindex", () => {
    expect(funnel).toContain('aria-label="Breadcrumb"');
    expect(funnel).toContain('"@type": "BreadcrumbList"');
    expect(funnel).toContain('href="/posicionamento-ia"');
    expect(funnel).toContain('href="/servicos/categoria/ia"');
    expect(funnel).toContain('{ name: "robots", content: "noindex,nofollow" }');
  });

  test("Home oferece acesso à campanha, briefing, categorias e soluções", () => {
    expect(home).toContain('geoCampaignHref("home-feature")');
    expect(home).toContain('geoFunnelHref("home-briefing")');
    expect(home).toContain('params={{ slug: "seo" }}');
    expect(home).toContain('params={{ slug: "ia" }}');
    expect(home).toContain('to="/solucoes"');
  });

  test("catálogo de serviços liga a campanha ao briefing dedicado", () => {
    expect(services).toContain('geoCampaignHref("services-catalog")');
    expect(services).toContain('geoFunnelHref("services-catalog")');
  });

  test("categorias SEO e IA oferecem ligação contextual para a campanha e o briefing", () => {
    expect(category).toContain('hub.slug === "seo" || hub.slug === "ia"');
    expect(category).toContain('geoCampaignHref("category-" + hub.slug)');
    expect(category).toContain('geoFunnelHref("category-" + hub.slug)');
    expect(servicesLayout).toContain("<ServicosBreadcrumbs />");
  });

  test("breadcrumb visual de categoria omite segmento de URL sem destino e corresponde ao schema", () => {
    expect(buildServicosBreadcrumbs("/servicos/categoria/seo")).toEqual([
      { name: "Serviços", path: "/servicos" },
      { name: "SEO e Conteúdo", path: "/servicos/categoria/seo" },
    ]);
    expect(buildServicosBreadcrumbs("/servicos/categoria/ia")).toEqual([
      { name: "Serviços", path: "/servicos" },
      { name: "Inteligência Artificial", path: "/servicos/categoria/ia" },
    ]);
  });

  test("breadcrumbs de categorias usam os nomes canônicos, sem capitalização genérica dos slugs", () => {
    expect(servicesBreadcrumbs).toContain('categoria: "Categoria"');
    expect(servicesBreadcrumbs).toContain('seo: "SEO e Conteúdo"');
    expect(servicesBreadcrumbs).toContain('ia: "Inteligência Artificial"');
    expect(servicesBreadcrumbs).toContain('automacao: "Automação e Integrações"');
    expect(servicesBreadcrumbs).toContain('"trafego-pago": "Tráfego Pago e Mídia"');
    expect(servicesBreadcrumbs).toContain('"criacao-de-sites": "Criação de Sites e Presença Digital"');
  });

  test("soluções e serviços relacionados oferecem acesso à campanha e ao funil", () => {
    expect(solutions).toContain('geoCampaignHref("solutions-hub")');
    expect(solutions).toContain('geoFunnelHref("solutions-hub")');
    expect(serviceDetail).toContain('geoFunnelHref("service-" + slug)');
    expect(serviceDetail).toContain('"automacao-com-ia"');
    expect(serviceDetail).toContain('"google-meu-negocio"');
  });

  test("campanha GEO é indexável no sitemap, mas o briefing continua fora dele", () => {
    expect(pagesSitemap).toContain('path: "/posicionamento-ia"');
    expect(pagesSitemap).not.toContain('path: "/funil-geo-intelligence-360"');
    expect(sitemapIndex).toContain("sitemap-pages.xml");
  });

  test("entrada direta no briefing preserva UTMs internos e placement", () => {
    expect(geoFunnelHref("Home Briefing")).toBe(
      "/funil-geo-intelligence-360?utm_source=0web&utm_medium=internal&utm_campaign=geo-intelligence-360&utm_content=briefing-home-briefing",
    );
  });
});
