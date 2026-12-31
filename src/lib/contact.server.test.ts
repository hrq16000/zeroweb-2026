import { getOperationalContact } from "./contact.server";
import { describe, expect, it } from "bun:test";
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
    expect(keys).toContain("pousada-azul-atlantica");
    const added = {
      "mikaela-diarista": getOperationalContact().whatsappNumber,
      "amadu-cafe": "5541988915268",
      "barbearia-do-guizao": "5541996873334",
      "fonte-construcoes-pintura": "5548998458006",
      "brecho-do-vidro": "5541984781959",
      "gosto-de-verao": "5541920002931",
      "acai-cremoso": "5541984940772",
      alarmam: "5541995396941",
      "campanella-pizzaria": "5541984378922",
    };
    expect(keys).toHaveLength(77 + Object.keys(added).length);
    for (const [key, phone] of Object.entries(added)) {
      expect(keys).toContain(key);
      expect(resolveVersionedPortfolioWhatsApp(key)).toBe(phone);
    }
    const previousAdditions = new Set(["pousada-azul-atlantica", "dona-garimpeira-brecho", "jk-delicias-gourmet", ...Object.keys(added)]);
    expect(keys.filter((key) => !previousAdditions.has(key))).toHaveLength(74);
    expect(new Set(keys).size).toBe(keys.length);
    expect(resolveVersionedPortfolioWhatsApp("salgados-da-fran")).toBeNull();
    expect(keys).not.toContain("salgados-da-fran");
    expect(resolveVersionedPortfolioWhatsApp("panificadora-doce-coracao-santo-antonio")).toBeNull();
    expect(keys).not.toContain("panificadora-doce-coracao-santo-antonio");
    expect(resolveVersionedPortfolioWhatsApp("jk-delicias-gourmet")).toBe("554198798191");
    expect(resolveVersionedPortfolioWhatsApp("delicias-da-cami")).toBe("555484007453");
    expect(resolveVersionedPortfolioWhatsApp("dona-garimpeira-brecho")).toBe("5541995523363");
    expect(resolveVersionedPortfolioWhatsApp("bruna-oliveira-studio-de-beleza")).toBe("5541996087171");
    expect(resolveVersionedPortfolioWhatsApp("cliente-inexistente")).toBeNull();
    expect(resolveVersionedPortfolioWhatsApp("carecas-infotec")).toBe("5541995072700");
    expect(resolveVersionedPortfolioWhatsApp("jkl-decor")).toBe("5541991425088");
    expect(resolveVersionedPortfolioWhatsApp("adhonep-curitiba")).toBe("5541995610718");
    expect(resolveVersionedPortfolioWhatsApp("arildo-madeiras")).toBe("5541991671593");
    // r-beauty não possui número próprio comprovado (variante derivada de
    // renata-beauty foi removida): portfolio lead-only.
    expect(resolveVersionedPortfolioWhatsApp("r-beauty")).toBeNull();
    expect(resolveVersionedPortfolioWhatsApp("simone-lacerda-vaz")).toBe("5541995129384");
    expect(resolveVersionedPortfolioWhatsApp("poda-arvores-curitiba")).toBe("5541998145163");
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


describe("lote #708 — destinos comerciais ainda não confirmados", () => {
  it("registra cada portfólio sem destino nem fallback intercliente", () => {
    const keys = getPortfolioContactClientKeys();
    const configured = getVersionedPortfolioWhatsAppClientKeys();
    for (const key of ["rota-888-pastelaria", "sorveteria-do-parque-ii", "bem-me-cotton"]) {
      expect(keys).toContain(key);
      expect(configured).not.toContain(key);
      expect(resolveVersionedPortfolioWhatsApp(key)).toBeNull();
    }
  });
});
