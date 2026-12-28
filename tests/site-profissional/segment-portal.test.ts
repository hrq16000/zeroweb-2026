import { describe, expect, test } from "bun:test";
import {
  portalSegments,
  portalSegmentPaths,
  editorialFor,
  segmentEditorials,
  segmentDiagnostic,
  carryCampaign,
  SEGMENT_HUB,
} from "../../src/lib/site-profissional/segment-portal";
import { byId } from "../../src/lib/site-profissional/catalogue";
describe("Portal Site Profissional por ramo/cidade", () => {
  test("ampla cobertura, sem publicar ramos ainda não homologados", () => {
    expect(portalSegments.length).toBeGreaterThan(66);
    expect(new Set(portalSegments.map((s) => s.slug)).size).toBe(portalSegments.length);
    expect(portalSegments.filter((s) => s.published).length).toBe(2);
    expect(editorialFor("pizzaria")).toBeDefined();
    expect(editorialFor("assistencia-tecnica-de-celular-notebook")).toBeDefined();
    expect(editorialFor("ramo-inexistente")).toBeUndefined();
    expect(portalSegmentPaths.length).toBe(7);
    expect(new Set(portalSegmentPaths).size).toBe(portalSegmentPaths.length);
  });
  test("cidade real, conteúdo local específico e slug inequívoco", () => {
    for (const segment of segmentEditorials) {
      expect(segment.faq.length).toBeGreaterThanOrEqual(7);
      for (const city of segment.cities) {
        expect(byId.get(city.ibge)?.city).toBe(city.name);
        expect(byId.get(city.ibge)?.state).toBe(city.uf);
        expect(city.paragraph).toContain(city.name);
        expect(city.paragraph.length).toBeGreaterThan(180);
        expect(portalSegmentPaths).toContain(SEGMENT_HUB + "/" + segment.slug + "/" + city.slug);
      }
    }
  });
  test("oferta nacional igual à campanha publicada", () => {
    for (const segment of segmentEditorials) {
      const answers = segment.faq.map((item) => item.a).join(" ");
      expect(answers).toContain("R$ 99,99 por mês");
      expect(answers).toContain("2 dias corridos após o briefing completo");
      expect(answers).toContain("aprovação");
      expect(answers).not.toContain("O prazo depende");
    }
  });
  test("todos sete parâmetros de campanha preservados sem enviar dados pessoais", () => {
    const search = {
      utm_source: "meta",
      utm_medium: "ads",
      utm_campaign: "br",
      utm_term: "site",
      utm_content: "criativo-original",
      gclid: "g",
      fbclid: "f",
    };
    for (const path of [
      segmentDiagnostic("pizzaria", search),
      carryCampaign(SEGMENT_HUB, search),
    ]) {
      const a = new URL("https://0web.com.br" + path);
      for (const [key, value] of Object.entries(search))
        expect(a.searchParams.get(key)).toBe(value);
    }
    expect(segmentDiagnostic("pizzaria", {})).toContain("utm_content=segmento_pizzaria");
  });
});
