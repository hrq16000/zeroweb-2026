import { describe, expect, test } from "bun:test";
import { readFileSync, existsSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import {
  LegalEditorialDepth,
  CommerceEditorialDepth,
  SegmentExploreNetwork,
} from "../../src/components/segments/EditorialDepth";

const search = { utm_source: "revisao", utm_campaign: "malha" };
const route = readFileSync("src/routes/sites.$vertical.tsx", "utf8");
const catalog = JSON.parse(readFileSync("src/config/portfolio-catalog.json", "utf8")) as Array<{
  slug: string;
  status: string;
  indexable?: boolean;
}>;

describe("malha de segmentos — profundidade editorial R1", () => {
  test("preserva tour, funil e canonical; adiciona capítulos abaixo do hero", () => {
    expect(route).toContain("SegmentShowcase key={v.slug}");
    expect(route).toContain('v.slug === "comercios" && <CommerceEditorialDepth search={search} />');
    expect(route).toContain("<LegalEditorialDepth search={search} />");
    expect(route.match(/<SegmentExploreNetwork search=\{search\} \/>/g)).toHaveLength(4);
    expect(route).toContain('absUrl(`/sites/${v.slug}`)');
    expect(route).toContain('serviceSlug: "criacao-de-sites"');
  });
  test("advocacia tem navegação por capítulos, contexto e projeto verificável", () => {
    const html = renderToStaticMarkup(<LegalEditorialDepth search={search} />);
    expect(html).toContain("arquitetura");
    expect(html).toContain('aria-label="Explore a arquitetura de um site jurídico"');
    expect(html.match(/aria-pressed=/g)).toHaveLength(3);
    expect(html).toContain('aria-live="polite"');
    expect(html).toContain("Não coleta dados");
    expect(html).toContain("/portfolio/almeida-torres?utm_source=revisao");
  });
  test("comércio apresenta três momentos, perguntas reais e mídia local dos projetos publicados", () => {
    const html = renderToStaticMarkup(<CommerceEditorialDepth search={search} />);
    expect(html.match(/aria-pressed=/g)).toHaveLength(3);
    expect(html.match(/<details>/g)).toHaveLength(4);
    for (const slug of ["cris-presentes-colonia-rio-grande", "papelemi-personalizados"]) {
      expect(html).toContain("/portfolio/" + slug + "?utm_source=revisao");
      expect(catalog.some((p) => p.slug === slug && p.status === "published" && p.indexable)).toBe(true);
    }
    for (const img of html.matchAll(/<img[^>]+src="([^"]+)"/g)) {
      expect(img[1].startsWith("/images/")).toBe(true);
      expect(existsSync("public" + img[1])).toBe(true);
    }
    expect(html).not.toMatch(/wa\.me|tel:|<form/);
  });
  test("a teia preserva campanha nas quatro direções canônicas", () => {
    const html = renderToStaticMarkup(<SegmentExploreNetwork search={search} />);
    for (const path of ["/sites", "/cases", "/portfolio-em", "/portfolio"]) {
      expect(html).toContain('href="' + path + '?utm_source=revisao');
    }
    expect(html).not.toMatch(/wa\.me|tel:|<form/);
  });
});
