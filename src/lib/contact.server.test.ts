import { describe, expect, it } from "bun:test";
import { getOperationalContact } from "./contact.server";
import {
  getPortfolioContactClientKeys,
  getVersionedPortfolioWhatsAppClientKeys,
  getWhatsAppNotApplicableClientKeys,
  isPortfolioWhatsAppNotApplicable,
  resolveVersionedPortfolioWhatsApp,
} from "./portfolio-whatsapp-registry.server";

describe("portfolio WhatsApp data", () => {
  it("preserva os clientes anteriores e registra novos portfolios sem criar números fictícios", () => {
    const keys = getPortfolioContactClientKeys();
    expect(keys.length).toBeGreaterThanOrEqual(98);
    expect(new Set(keys).size).toBe(keys.length);
    expect(keys).toContain("dona-garimpeira-brecho");
    expect(keys).toContain("agropet-filt");
    expect(resolveVersionedPortfolioWhatsApp("agropet-filt")).toBeNull();
  });

  it("preserva destinos comprovados e mantém Fran e Doce Coração sem encaminhamento", () => {
    const keys = getVersionedPortfolioWhatsAppClientKeys();
    expect(keys).toHaveLength(71);
    expect(keys.filter((key) => key !== "dona-garimpeira-brecho")).toHaveLength(70);
    expect(new Set(keys).size).toBe(keys.length);
    expect(resolveVersionedPortfolioWhatsApp("salgados-da-fran")).toBeNull();
    expect(keys).not.toContain("salgados-da-fran");
    expect(resolveVersionedPortfolioWhatsApp("panificadora-doce-coracao-santo-antonio")).toBeNull();
    expect(keys).not.toContain("panificadora-doce-coracao-santo-antonio");
    expect(resolveVersionedPortfolioWhatsApp("dona-garimpeira-brecho")).toBe("5541995523363");
    expect(resolveVersionedPortfolioWhatsApp("cliente-inexistente")).toBeNull();
    expect(resolveVersionedPortfolioWhatsApp("carecas-infotec")).toBe("5541995072700");
    expect(resolveVersionedPortfolioWhatsApp("jkl-decor")).toBe("5541991425088");
    expect(resolveVersionedPortfolioWhatsApp("adhonep-curitiba")).toBe("5541995610718");
    expect(resolveVersionedPortfolioWhatsApp("arildo-madeiras")).toBe("5541991671593");
    // r-beauty não possui número próprio comprovado (variante derivada de
    // renata-beauty foi removida): portfolio lead-only.
    expect(resolveVersionedPortfolioWhatsApp("r-beauty")).toBeNull();
    expect(resolveVersionedPortfolioWhatsApp("simone-lacerda-vaz")).toBe("5541995129384");
  });

  it("trata portfolio sem número como estado normal", () => {
    expect(resolveVersionedPortfolioWhatsApp("marido-de-aluguel")).toBeNull();
    expect(resolveVersionedPortfolioWhatsApp("kitutes-na-mesa")).toBeNull();
    expect(resolveVersionedPortfolioWhatsApp("auto-socorro-dentinho")).toBeNull();
    expect(resolveVersionedPortfolioWhatsApp("woodhouse-hamburgueres")).toBeNull();
  });

  it("não cria fallback entre clientes", () => {
    expect(resolveVersionedPortfolioWhatsApp("angel-mix-brecho")).toBeNull();
    expect(resolveVersionedPortfolioWhatsApp("cliente-inexistente")).toBeNull();
  });

  it("mantém classificação de auditoria sem interferir na conclusão do funil", () => {
    for (const key of [
      "angel-mix-brecho",
      "bh-barreiro-marmitas",
      "guaratuba-atelie-presentes",
      "guaratuba-oficina-nautica",
      "guaratuba-reparos-residenciais",
      "guaratuba-sabores-da-baia",
      "mirassol-conserta-celular",
      "mirassol-delicias-caseiras",
      "uberlandia-eletrica-residencial",
      "papelemi-personalizados",
    ]) {
      expect(isPortfolioWhatsAppNotApplicable(key)).toBe(true);
    }
    expect(isPortfolioWhatsAppNotApplicable("r-beauty")).toBe(false);
  });

  it("não permite sobreposição entre destino real e NOT_APPLICABLE", () => {
    const configured = new Set(getVersionedPortfolioWhatsAppClientKeys());
    const overlap = getWhatsAppNotApplicableClientKeys().filter((key) => configured.has(key));
    expect(overlap).toEqual([]);
  });
});


describe("contato institucional 0WEB", () => {
  it("lê SUPPORT_WHATSAPP_NUMBER exclusivamente do ambiente do servidor", () => {
    const previous = process.env.SUPPORT_WHATSAPP_NUMBER;
    try {
      delete process.env.SUPPORT_WHATSAPP_NUMBER;
      expect(getOperationalContact().whatsappNumber).toBe("");

      process.env.SUPPORT_WHATSAPP_NUMBER = "5511999990000";
      expect(getOperationalContact().whatsappNumber).toBe("5511999990000");
    } finally {
      if (previous === undefined) delete process.env.SUPPORT_WHATSAPP_NUMBER;
      else process.env.SUPPORT_WHATSAPP_NUMBER = previous;
    }
  });
});
