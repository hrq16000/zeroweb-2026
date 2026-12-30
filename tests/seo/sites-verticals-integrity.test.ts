import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const route = readFileSync("src/routes/sites.$vertical.tsx", "utf8");
const normalizedRoute = route.replace(/\s+/g, " ");
const sitemap = readFileSync("src/routes/sitemap-pages[.]xml.ts", "utf8");
const portfolio = JSON.parse(readFileSync("src/config/portfolio-catalog.json", "utf8")) as Array<{
  slug: string;
  status: string;
  indexable?: boolean;
}>;

const verticalSlugs = ["restaurantes", "advocacia", "clinicas"] as const;
const realProjects = [
  { slug: "jk-delicias-gourmet", image: "public/images/jk-delicias-gourmet/cover.webp" },
  { slug: "tapera-velha", image: "public/images/tapera-velha/capa-card.webp" },
  { slug: "acai-total-araucaria", image: "public/images/acai-total-araucaria/acai.webp" },
  { slug: "almeida-torres", image: "public/images/almeida-torres/hero-og.jpg" },
  { slug: "clinica-integrada", image: "public/images/clinica-integrada/hero-og.jpg" },
  { slug: "denise-gomes-psicologa", image: "public/images/denise-gomes-psicologa/hero-og.jpg" },
  { slug: "simone-lacerda-vaz", image: "public/images/simone-lacerda-vaz/hero-og.jpg" },
] as const;

describe("/sites/:vertical integrity", () => {
  test("replaces fictitious client prototypes and removes guaranteed ranking claims", () => {
    expect(route).not.toContain("PrototypeSite");
    expect(route).not.toContain('isClinic ? "integra"');
    expect(route).not.toContain('isLaw ? "Almeida & Torres"');
    expect(route).not.toContain('isRestaurant ? "casa nativa"');
    expect(route).not.toContain("Apareça em 1º lugar");
    expect(route).not.toContain("Pronto para ser o primeiro do Google");
    expect(route).not.toContain("/portfolio/amadu-cafe");
  });

  test("keeps all three institutional pages self-canonical, indexable, and in sitemap", () => {
    expect(route).toContain('absUrl(`/sites/${v.slug}`)');
    expect(route).toContain('name: "robots", content: "index,follow"');
    for (const slug of verticalSlugs) {
      expect(sitemap).toContain(`path: "/sites/${slug}"`);
    }
  });

  test("links only to published real portfolio projects with present image assets", () => {
    for (const project of realProjects) {
      expect(route).toContain(`/portfolio/${project.slug}`);
      expect(
        portfolio.some((entry) => entry.slug === project.slug && entry.status === "published" && entry.indexable),
      ).toBe(true);
      expect(existsSync(project.image)).toBe(true);
    }
  });

  test("preserves UTM context across relevant links and reuses the official funnel", () => {
    expect(route).toContain('import { carryCampaign } from "@/lib/site-profissional/segment-portal"');
    expect(route).toContain('carryCampaign("/site-profissional", search)');
    expect(route).toContain('carryCampaign("/site-profissional/segmentos", search)');
    expect(route).toContain('carryCampaign("/servicos/criacao-de-sites", search)');
    expect(route).toContain("fallbackCampaign={search}");
    expect(route).toContain('serviceSlug: "criacao-de-sites"');
    expect(route).not.toMatch(/wa\.me|href=["']\/contato/);
  });

  test("provides a business-related accessible interaction on each page", () => {
    expect(route).toContain('aria-label="Escolha uma necessidade de visita"');
    expect(route).toContain('aria-label="Escolha uma necessidade de navegação jurídica"');
    expect(route).toContain('aria-label="Escolha uma dúvida de quem visita o site da clínica"');
    expect(route).toContain("aria-pressed={selected === index}");
    expect(route).toContain('aria-live="polite"');
    expect(route).toContain("focus-visible:ring-2");
  });

  test("labels the monthly Site Profissional offer and preserves its conditions", () => {
    expect(route).toContain("Site Profissional mensal");
    expect(route).toContain("R$ 99,99/mês");
    expect(route).toContain("prévia grátis");
    expect(route).toContain("pagamento somente após");
    expect(route).toContain("2 dias corridos após o briefing completo");
    expect(normalizedRoute).toContain("sem taxa de instalação e sem fidelidade");
    expect(normalizedRoute).not.toContain("R$ 90/ano");
  });
});
