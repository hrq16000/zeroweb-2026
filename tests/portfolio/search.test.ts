import { describe, it, expect } from "vitest";
import catalog from "../../src/config/portfolio-catalog.json";
import { matchPortfolioRegionForVisitor, searchItems, scoreItem } from "../../src/lib/portfolio-search";

type Item = {
  slug: string;
  title: string;
  segment?: string;
  city?: string;
  state?: string;
  subtitle?: string;
  summary?: string;
  tags: string[];
};

const items = (catalog as Item[]).map((c) => ({ ...c, tags: c.tags ?? [] }));
const slugs = (q: string) => searchItems(q, items).map((i) => i.slug);

describe("busca inteligente do portfólio", () => {
  it("sem busca devolve todo o catálogo", () => {
    expect(searchItems("", items)).toHaveLength(items.length);
  });

  it.each(["lanche", "pastel", "comida", "fome", "almoço"])(
    "%s encontra a pastelaria Route 66",
    (q) => {
      expect(slugs(q)).toContain("pastelaria-route-66");
    },
  );

  it("tolera erro de digitação", () => {
    expect(slugs("pastelaira")).toContain("pastelaria-route-66");
  });

  it("busca por cidade funciona", () => {
    expect(slugs("curitiba").length).toBeGreaterThan(3);
  });

  it("prefere a região exata do visitante quando cidade e UF coincidem", () => {
    expect(matchPortfolioRegionForVisitor("Curitiba", "PR", [
      "Curitiba e região — PR",
      "Curitiba — PR",
      "São Paulo — SP",
    ])).toBe("Curitiba — PR");
  });

  it("usa a região mais específica que contém a cidade e a UF", () => {
    expect(matchPortfolioRegionForVisitor("Curitiba", "PR", [
      "Curitiba e região metropolitana — PR",
      "São Paulo — SP",
    ])).toBe("Curitiba e região metropolitana — PR");
  });

  it("não inventa uma região quando o catálogo não cobre a cidade detectada", () => {
    expect(matchPortfolioRegionForVisitor("Quatro Barras", "PR", [
      "Curitiba e região — PR",
      "São Paulo — SP",
    ])).toBeNull();
  });

  it("distingue municípios homônimos pela UF", () => {
    expect(matchPortfolioRegionForVisitor("Palmas", "TO", [
      "Palmas — PR",
      "Palmas — TO",
    ])).toBe("Palmas — TO");
  });

  it("termo sem relação não devolve tudo", () => {
    expect(slugs("xyzabcqwe")).toHaveLength(0);
  });

  it("pontua o projeto mais aderente acima dos demais", () => {
    const route66 = items.find((i) => i.slug === "pastelaria-route-66")!;
    const outro = items.find((i) => i.segment !== "restaurantes")!;
    expect(scoreItem("pastel", route66)).toBeGreaterThan(scoreItem("pastel", outro));
  });

  it.each([
    "careca",
    "carecas infotec",
    "assistência técnica",
    "conserto de notebook",
    "meu computador não liga",
    "recarga de toner",
    "impressora não imprime",
    "tela de celular quebrada",
    "informática são josé dos pinhais",
    "videogame",
  ])("%s encontra a Careca's Infotec", (q) => {
    expect(slugs(q)).toContain("carecas-infotec");
  });

  it("intenção de tecnologia ranqueia a Careca's Infotec em primeiro", () => {
    expect(slugs("conserto de notebook")[0]).toBe("carecas-infotec");
  });
});
