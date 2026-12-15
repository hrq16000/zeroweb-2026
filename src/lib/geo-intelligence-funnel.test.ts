import { describe, expect, it } from "vitest";
import {
  buildGeoIntelligenceLeadRecord,
  GEO_INTELLIGENCE_FUNNEL_SLUG,
  GEO_INTELLIGENCE_LEAD_SOURCE,
  GEO_INTELLIGENCE_PRICE_CENTS,
  hasGeoIntelligenceContact,
  type GeoIntelligenceFormAnswers,
} from "./geo-intelligence-funnel";

const answers: GeoIntelligenceFormAnswers = {
  companyName: "  Empresa Exemplo  ",
  segment: "Serviços profissionais",
  mainOffer: "Consultoria e serviços especializados",
  city: "Curitiba",
  state: "pr",
  municipalityIbgeId: 4106902,
  locationSource: "ibge",
  coverage: "regional",
  website: "https://empresa.example",
  instagram: "@empresa",
  customerQuestion: "Quem oferece consultoria na minha cidade?",
  objective: "Gerar oportunidades qualificadas",
  digitalPresence: ["site", "instagram"],
  contactName: "  Ana  ",
  consent: true,
  email: " ana@example.com ",
  phone: " (41) 99999-0000 ",
};

describe("GEO Intelligence 360° dedicated funnel contract", () => {
  it("uses the dedicated funnel identity and the approved offer price", () => {
    expect(GEO_INTELLIGENCE_FUNNEL_SLUG).toBe("funnel-geo-intelligence-360");
    expect(GEO_INTELLIGENCE_LEAD_SOURCE).toBe("geo-intelligence-360");
    expect(GEO_INTELLIGENCE_PRICE_CENTS).toBe(99799);
  });

  it("requires at least one valid return channel", () => {
    expect(hasGeoIntelligenceContact({ email: "", phone: "  " })).toBe(false);
    expect(hasGeoIntelligenceContact({ email: "ana@example.com", phone: "" })).toBe(true);
    expect(hasGeoIntelligenceContact({ email: "", phone: "(41) 99999-0000" })).toBe(true);
  });

  it("refuses to build a lead without explicit consent", () => {
    expect(() =>
      buildGeoIntelligenceLeadRecord({ ...answers, consent: false }, {}, "2026-12-12T04:00:00.000Z"),
    ).toThrow("GEO Intelligence consent is required.");
  });


  it("stores an IP-suggested city/UF pair without inventing an IBGE id", () => {
    const record = buildGeoIntelligenceLeadRecord(
      { ...answers, municipalityIbgeId: null, locationSource: "ip" },
      {},
      "2026-12-14T12:00:00.000Z",
    );
    const payload = record.payload_json as Record<string, any>;
    expect(payload.answers.cidade).toBe("Curitiba");
    expect(payload.answers.uf).toBe("PR");
    expect(payload.answers.municipio_ibge_id).toBeNull();
    expect(payload.answers.origem_localidade).toBe("ip");
  });

  it("persists a dedicated CRM lead with offer, answers, consent and attribution", () => {
    const record = buildGeoIntelligenceLeadRecord(
      answers,
      { utm_source: "instagram", utm_campaign: "dezembro", fbclid: "fb-test" },
      "2026-12-12T04:00:00.000Z",
    );
    const payload = record.payload_json as Record<string, any>;

    expect(record.source).toBe("geo-intelligence-360");
    expect(record.offer_slug).toBe("posicionamento-ia");
    expect(record.name).toBe("Ana");
    expect(record.email).toBe("ana@example.com");
    expect(record.phone).toBe("(41) 99999-0000");
    expect(record.company).toBe("Empresa Exemplo");
    expect(payload.funnel_slug).toBe(GEO_INTELLIGENCE_FUNNEL_SLUG);
    expect(payload.package.price_cents).toBe(99799);
    expect(payload.answers.uf).toBe("PR");
    expect(payload.answers.municipio_ibge_id).toBe(4106902);
    expect(payload.answers.origem_localidade).toBe("ibge");
    expect(payload.answers.presenca_digital).toEqual(["site", "instagram"]);
    expect(payload.consent.accepted).toBe(true);
    expect(payload.consent.accepted_at).toBe("2026-12-12T04:00:00.000Z");
    expect(payload.attribution.utm_source).toBe("instagram");
    expect(payload.answers).not.toHaveProperty("email");
    expect(payload.answers).not.toHaveProperty("telefone");
  });
});
