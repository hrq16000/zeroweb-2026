import { describe, expect, it } from "vitest";
import {
  findExactGeoIntelligenceMunicipality,
  findUnambiguousGeoIntelligenceSelection,
  normalizeGeoIntelligenceMunicipalities,
  normalizeGeoIntelligenceUF,
  buildGeoIntelligenceLocationPrefill,
  collectGeoIntelligenceLocationAnswerPairs,
  validateGeoIntelligenceLocationAnswerCompleteness,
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

  it("keeps GeoIP city/UF together and rejects incompatible manual pairs", () => {
    expect(parseVercelGeoIntelligenceHint({
      country: "BR", region: "BR-PR", city: "Curitiba",
    })).toEqual({ city: "Curitiba", state: "PR" });
    expect(findExactGeoIntelligenceMunicipality("Curitiba", "SP", municipalities)).toBeNull();
    expect(findExactGeoIntelligenceMunicipality("Palmas", "RS", municipalities)).toBeNull();
  });

  it("normalizes IBGE hierarchy records and ignores malformed values", () => {
    expect(normalizeGeoIntelligenceMunicipalities([
      { id: 4106902, nome: "Curitiba", microrregiao: { mesorregiao: { UF: { sigla: "PR" } } } },
      { id: "bad", nome: "Cidade", microrregiao: { mesorregiao: { UF: { sigla: "PR" } } } },
    ])).toEqual([{ id: 4106902, city: "Curitiba", state: "PR" }]);
    expect(normalizeGeoIntelligenceUF("BR-RS")).toBe("RS");
  });
});


describe("universal locality context for dynamic forms", () => {
  const detected = { id: 4106902, city: "Curitiba", state: "PR" };

  it("normalizes a full Brazilian state name returned by reverse geocoding", () => {
    expect(normalizeGeoIntelligenceUF("Paraná")).toBe("PR");
    expect(normalizeGeoIntelligenceUF("BR-SP")).toBe("SP");
  });

  it("prefills separate municipality and UF questions as one canonical pair", () => {
    expect(buildGeoIntelligenceLocationPrefill([
      { key: "cidade", label: "Cidade de atendimento" },
      { key: "uf", label: "Estado/UF" },
    ], detected)).toEqual({ cidade: "Curitiba", uf: "PR" });
  });

  it("prefills a single municipality field with city and UF together", () => {
    expect(buildGeoIntelligenceLocationPrefill([
      { key: "service_city", label: "Cidade principal" },
    ], detected)).toEqual({ service_city: "Curitiba/PR" });
  });

  it("matches a detected city to the configured value of a radio question", () => {
    expect(buildGeoIntelligenceLocationPrefill([{
      key: "cidade",
      label: "Qual a cidade?",
      type: "radio",
      options: [
        { value: "pinhais", label: "Pinhais" },
        { value: "curitiba", label: "Curitiba" },
        { value: "confirmar", label: "Confirmar" },
      ],
    }], detected)).toEqual({ cidade: "curitiba" });
  });

  it("leaves choice questions unanswered when no unique canonical option matches", () => {
    expect(buildGeoIntelligenceLocationPrefill([{
      key: "cidade",
      label: "Qual a cidade?",
      type: "select",
      options: [
        { value: "pinhais", label: "Pinhais" },
        { value: "confirmar", label: "Confirmar" },
      ],
    }], detected)).toEqual({});
  });

  it("matches UF select options by code or official state name", () => {
    expect(buildGeoIntelligenceLocationPrefill([
      { key: "cidade", label: "Cidade" },
      {
        key: "uf",
        label: "Estado/UF",
        type: "select",
        options: [
          { value: "SP", label: "São Paulo" },
          { value: "PR", label: "Paraná" },
        ],
      },
    ], detected)).toEqual({ cidade: "Curitiba", uf: "PR" });
  });

  it("does not guess a municipality for multi-select checkbox questions", () => {
    expect(buildGeoIntelligenceLocationPrefill([{
      key: "cidade",
      label: "Qual a cidade?",
      type: "checkbox",
      options: [{ value: "curitiba", label: "Curitiba" }],
    }], detected)).toEqual({});
  });

  it("fills a missing UF only when an explicit city matches the detected municipality", () => {
    expect(buildGeoIntelligenceLocationPrefill([
      { key: "cidade", label: "Cidade" },
      { key: "uf", label: "UF" },
    ], detected, { cidade: "Curitiba" })).toEqual({ uf: "PR" });
  });

  it("never combines an explicit city with an incompatible detected UF", () => {
    expect(buildGeoIntelligenceLocationPrefill([
      { key: "cidade", label: "Cidade" },
      { key: "uf", label: "UF" },
    ], { id: 3550308, city: "São Paulo", state: "SP" }, { cidade: "Curitiba" })).toEqual({});
    expect(buildGeoIntelligenceLocationPrefill([
      { key: "cidade", label: "Cidade" },
      { key: "uf", label: "UF" },
    ], detected, { cidade: "Curitiba", uf: "SP" })).toEqual({});
  });

  it("recognizes a combined city/UF answer for server-side IBGE validation", () => {
    expect(collectGeoIntelligenceLocationAnswerPairs([
      { key: "cidade_uf", label: "Cidade/UF" },
    ], { cidade_uf: "Curitiba/SP" })).toEqual([
      { combinedKey: "cidade_uf", city: "Curitiba", state: "SP" },
    ]);
  });

  it("does not treat a city-only answer as a complete municipality/UF pair", () => {
    expect(collectGeoIntelligenceLocationAnswerPairs([
      { key: "cidade", label: "Cidade" },
    ], { cidade: "Curitiba" })).toEqual([]);
  });

  it.each([
    ["Em qual bairro e cidade será o serviço?", "Centro, Curitiba"],
    ["Cidade", "Curitiba"],
    ["Em qual cidade ou região você atua?", "Curitiba e região"],
  ])("accepts legacy text question %s without inventing UF", (label, value) => {
    const questions = [{ key: "local", label, type: "short_text" }];
    const answers = { local: value };
    expect(() => validateGeoIntelligenceLocationAnswerCompleteness(questions, answers, "BR")).not.toThrow();
    expect(collectGeoIntelligenceLocationAnswerPairs(questions, answers)).toEqual([]);
    expect(answers.local).toBe(value);
  });

  it.each(["pinhais", "curitiba", "confirmar"])("accepts legacy radio choice %s without inventing UF", (value) => {
    const questions = [{ key: "local", label: "Qual a cidade?", type: "radio", options: [
      { value: "pinhais", label: "Pinhais" },
      { value: "curitiba", label: "Curitiba e região" },
      { value: "confirmar", label: "Vou confirmar o endereço" },
    ] }];
    expect(() => validateGeoIntelligenceLocationAnswerCompleteness(questions, { local: value }, "BR")).not.toThrow();
    expect(collectGeoIntelligenceLocationAnswerPairs(questions, { local: value })).toEqual([]);
  });

  it("still requires UF when the form explicitly asks for a combined pair", () => {
    const questions = [{ key: "cidade_uf", label: "Cidade/UF" }];
    expect(() => validateGeoIntelligenceLocationAnswerCompleteness(questions, { cidade_uf: "Curitiba" }, "BR")).toThrow("Informe município e UF juntos");
    expect(() => validateGeoIntelligenceLocationAnswerCompleteness(questions, { cidade_uf: "Palmas/TO" }, "BR")).not.toThrow();
  });

  it("still requires UF when the form has a separate state question", () => {
    const questions = [{ key: "cidade", label: "Cidade" }, { key: "uf", label: "UF" }];
    expect(() => validateGeoIntelligenceLocationAnswerCompleteness(questions, { cidade: "Curitiba" }, "BR")).toThrow("Informe município e UF juntos");
    expect(() => validateGeoIntelligenceLocationAnswerCompleteness(questions, { cidade: "Curitiba", uf: "PR" }, "BR")).not.toThrow();
  });

  it("retains explicit city-only UF suffixes for server validation of mismatches", () => {
    const questions = [{ key: "cidade", label: "Cidade" }];
    const answers = { cidade: "Curitiba/SP" };
    validateGeoIntelligenceLocationAnswerCompleteness(questions, answers, "BR");
    const [pair] = collectGeoIntelligenceLocationAnswerPairs(questions, answers);
    expect(pair).toMatchObject({ city: "Curitiba", state: "SP" });
    expect(findExactGeoIntelligenceMunicipality(pair!.city, pair!.state, municipalities)).toBeNull();
  });

  it("pairs separate city and UF answers without losing a mismatched UF", () => {
    expect(collectGeoIntelligenceLocationAnswerPairs([
      { key: "cidade", label: "Cidade" },
      { key: "uf", label: "UF" },
    ], { cidade: "Curitiba", uf: "SP" })).toEqual([
      { cityKey: "cidade", stateKey: "uf", city: "Curitiba", state: "SP" },
    ]);
  });
});
