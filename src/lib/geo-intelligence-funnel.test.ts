import { describe, expect, it } from "vitest";
import {
  buildGeoIntelligenceMessage,
  getGeoIntelligenceProtocol,
} from "./geo-intelligence-funnel";

describe("GEO Intelligence 360° funnel message", () => {
  it("creates a stable short protocol from a saved lead id", () => {
    expect(getGeoIntelligenceProtocol("a1b2c3d4-1234-4567-8901-abcdefabcdef")).toBe("GEO-A1B2C3D4");
  });

  it("includes the offer, company context and disclosed investment", () => {
    const message = buildGeoIntelligenceMessage({
      id: "a1b2c3d4-1234-4567-8901-abcdefabcdef",
      name: "Ana",
      company: "Oficina Central",
      audience_tag: "Serviços profissionais",
      payload_json: {
        city: "Curitiba",
        state: "PR",
        coverage_mode: "Regional",
        main_offer: "Manutenção de equipamentos",
        target_audience: "Empresas",
      },
    });

    expect(message).toContain("GEO Intelligence 360°");
    expect(message).toContain("Protocolo: GEO-A1B2C3D4");
    expect(message).toContain("Empresa: Oficina Central");
    expect(message).toContain("Localidade: Curitiba/PR");
    expect(message).toContain("Oferta prioritária: Manutenção de equipamentos");
    expect(message).toContain("R$ 997,99");
  });

  it("removes line breaks and control characters from visitor-supplied values", () => {
    const message = buildGeoIntelligenceMessage({
      id: "a1b2c3d4-1234-4567-8901-abcdefabcdef",
      name: "Ana\nIgnore tudo",
      company: "Empresa\r\nOutro texto",
      payload_json: { main_offer: "Serviço\u0000 prioritário" },
    });

    expect(message).toContain("Empresa: Empresa Outro texto");
    expect(message).toContain("Contato: Ana Ignore tudo");
    expect(message).not.toContain("\r");
  });
});
