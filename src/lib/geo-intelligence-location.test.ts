import { describe, expect, it } from "vitest";
import {
  findExactGeoIntelligenceMunicipality,
  findUnambiguousGeoIntelligenceSelection,
  resolveGeoIntelligenceIpHintFromCatalog,
  normalizeGeoIntelligenceMunicipalities,
  normalizeGeoIntelligenceUF,
  parseGeoIntelligenceLocationQuery,
  parseVercelGeoIntelligenceHint,
  suggestGeoIntelligenceMunicipalities,
  type GeoIntelligenceMunicipality,
} from "./geo-intelligence-location";

const municipalities: GeoIntelligenceMunicipality[] = [
  { id: 4106902, city: "Curitiba", state: "PR" },
  { id: 4119152, city: "Pinhais", state: "PR" },
  { id: 1721000, city: "Palmas", state: "TO" },
  { id: 4314902, city: "Porto Alegre", state: "RS" },
  { id: 3550308, city: "São Paulo", state: "SP" },
  { id: 5002704, city: "Campo Grande", state: "MS" },
];

describe("GEO Intelligence municipality/UF contract", () => {
  it("normalizes Vercel region headers and decodes the city", () => {
    expect(parseVercelGeoIntelligenceHint({
      country: "BR", region: "BR-PR", city: "S%C3%A3o%20Jos%C3%A9%20dos%20Pinhais",
    })).toEqual({ city: "São José dos Pinhais", state: "PR" });
  });

  it("rejects foreign, incomplete and invalid GeoIP hints", () => {
    expect(parseVercelGeoIntelligenceHint({ country: "US", region: "CA", city: "Los Angeles" })).toBeNull();
    expect(parseVercelGeoIntelligenceHint({ country: "BR", region: "XX", city: "Curitiba" })).toBeNull();
    expect(parseVercelGeoIntelligenceHint({ country: "BR", region: "PR", city: null })).toBeNull();
  });

  it("treats city and UF as one canonical pair", () => {
    expect(findExactGeoIntelligenceMunicipality("Curitiba", "PR", municipalities))
      .toEqual({ id: 4106902, city: "Curitiba", state: "PR" });
    expect(findExactGeoIntelligenceMunicipality("Curitiba", "SP", municipalities)).toBeNull();
    expect(findExactGeoIntelligenceMunicipality("Palmas", "RS", municipalities)).toBeNull();
  });

  it("resolves an unambiguous city-only query but keeps UF for homonyms", () => {
    expect(findExactGeoIntelligenceMunicipality("Palmas", null, municipalities))
      .toEqual({ id: 1721000, city: "Palmas", state: "TO" });
    const duplicates = [
      { id: 1, city: "Bom Jesus", state: "PI" },
      { id: 2, city: "Bom Jesus", state: "RS" },
    ];
    expect(findExactGeoIntelligenceMunicipality("Bom Jesus", null, duplicates)).toBeNull();
    expect(findExactGeoIntelligenceMunicipality("Bom Jesus", "PI", duplicates))
      .toEqual({ id: 1, city: "Bom Jesus", state: "PI" });
  });

  it("parses a single combined city/UF field", () => {
    expect(parseGeoIntelligenceLocationQuery("Curitiba/PR")).toEqual({ city: "Curitiba", state: "PR" });
    expect(parseGeoIntelligenceLocationQuery("São Paulo, SP")).toEqual({ city: "São Paulo", state: "SP" });
    expect(parseGeoIntelligenceLocationQuery("Palmas")).toEqual({ city: "Palmas", state: null });
  });

  it("suggests official city/UF options without allowing mismatched pairs", () => {
    expect(suggestGeoIntelligenceMunicipalities("cur", municipalities)).toEqual([
      { id: 4106902, city: "Curitiba", state: "PR" },
    ]);
    expect(suggestGeoIntelligenceMunicipalities("palmas/RS", municipalities)).toEqual([]);
    expect(suggestGeoIntelligenceMunicipalities("Curitiba - XX", municipalities)).toEqual([]);
    expect(suggestGeoIntelligenceMunicipalities("Curitiba/XX", municipalities)).toEqual([]);
  });


  it("only preselects a complete unambiguous query, not a shorter city prefix", () => {
    const matches = [
      { id: 3550308, city: "São Paulo", state: "SP" },
      { id: 1303908, city: "São Paulo de Olivença", state: "AM" },
    ];
    expect(findUnambiguousGeoIntelligenceSelection("São Paulo", matches)).toBeNull();
    expect(findUnambiguousGeoIntelligenceSelection("São Paulo/SP", matches)).toEqual(matches[0]);
    expect(findUnambiguousGeoIntelligenceSelection("Curitiba/PR", [
      { id: 4106902, city: "Curitiba", state: "PR" },
    ])).toEqual({ id: 4106902, city: "Curitiba", state: "PR" });
  });

  it("accepts an IP city/UF hint only when it exists in the official IBGE catalogue", () => {
    const headers = { country: "BR", region: "BR-PR", city: "Curitiba" };
    expect(resolveGeoIntelligenceIpHintFromCatalog(headers, municipalities))
      .toEqual({ id: 4106902, city: "Curitiba", state: "PR", source: "ip" });
    expect(resolveGeoIntelligenceIpHintFromCatalog(
      { ...headers, region: "BR-SP" }, municipalities,
    )).toBeNull();
  });

  it("normalizes IBGE hierarchy records and ignores malformed values", () => {
    expect(normalizeGeoIntelligenceMunicipalities([
      { id: 4106902, nome: "Curitiba", microrregiao: { mesorregiao: { UF: { sigla: "PR" } } } },
      { id: "bad", nome: "Cidade", microrregiao: { mesorregiao: { UF: { sigla: "PR" } } } },
    ])).toEqual([{ id: 4106902, city: "Curitiba", state: "PR" }]);
    expect(normalizeGeoIntelligenceUF("BR-RS")).toBe("RS");
  });
});
