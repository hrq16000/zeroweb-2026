import hostedFormRegistry from "@/config/portfolio-hosted-form-registry.json";
import portfolioClients from "@/config/portfolio-clients.json";
import { describe, expect, it } from "bun:test";
import {
  listPortfolioClients,
  resolvePortfolioClientKey,
  resolvePortfolioStandards,
} from "./portfolio-global-config";

const staticNoContactSlugs = new Set([
  "bpl-locacoes-de-brinquedos",
  "espaco-marli-nails-guaratuba",
  "infinito-spa",
  "panificadora-doce-coracao-santo-antonio",
  "salgados-da-fran",
  "toop-assados"
]);

const dedicatedFunnelKeys = new Set(
  (portfolioClients as Array<{ clientKey: string; funnelVariant?: string }>)
    .filter((client) => ["direct_lead_form", "assisted_order"].includes(client.funnelVariant ?? ""))
    .map((client) => client.clientKey),
);

describe("padrões globais de /portfolio/:slug", () => {
  it("aplica os elementos essenciais a todos os projetos registrados", () => {
    for (const client of listPortfolioClients()) {
      const standards = resolvePortfolioStandards(client.slug);
      expect(standards.shareButton.enabled).toBe(true);
      // Formulários hospedados verificados e formulários diretos próprios
      // substituem o CTA flutuante genérico, sem desligar a captação da página.
      const hosted = (hostedFormRegistry.forms as Record<string, { status: string } | undefined>)[
        client.clientKey
      ];
      const usesDedicatedLeadForm = dedicatedFunnelKeys.has(client.clientKey);
      expect(standards.contactFloating.enabled).toBe(
        hosted?.status === "verified" || usesDedicatedLeadForm || staticNoContactSlugs.has(client.clientKey) || ["dona-garimpeira-brecho", "poda-arvores-curitiba"].includes(client.clientKey) ? false : true,
      );
      expect(standards.staticPresentation).toBe(staticNoContactSlugs.has(client.clientKey));
      expect(standards.contactFloating.behavior).toBe("funnel-modal");
      expect(standards.footer.enabled).toBe(true);
      expect(standards.footer.hostCredit).toBe(true);
      expect(standards.hostCapturePopup.enabled).toBe(true);
      expect(standards.seo.canonicalRequired).toBe(true);
      expect(resolvePortfolioClientKey(client.slug)).toBe(client.clientKey);
    }
  });

  it("mantém o contato flutuante desativado para Dona Garimpeira enquanto o destino não é verificado", () => {
    const standards = resolvePortfolioStandards("dona-garimpeira-brecho");
    expect(standards.contactFloating.enabled).toBe(false);
    // A camada institucional de hospedagem permanece independente do funil do cliente.
    expect(standards.hostCapturePopup.enabled).toBe(true);
  });

  it("mantém o funil demonstrativo de poda e lenha isolado do contato comercial", () => {
    const standards = resolvePortfolioStandards("poda-arvores-curitiba");
    expect(standards.contactFloating.enabled).toBe(false);
    expect(standards.staticPresentation).toBe(false);
    expect(standards.hostCapturePopup.enabled).toBe(true);
  });

  it("preserva a cesta de pedido da JK como CTA dedicado", () => {
    expect(dedicatedFunnelKeys.has("jk-delicias-gourmet")).toBe(true);
    expect(resolvePortfolioStandards("jk-delicias-gourmet").contactFloating.enabled).toBe(false);
  });

  it("resolve pelo slug ou pela clientKey", () => {
    expect(resolvePortfolioStandards("r_beauty")).toEqual(resolvePortfolioStandards("r-beauty"));
  });

  it("usa o padrão global como fallback para projetos ainda não configurados", () => {
    const standards = resolvePortfolioStandards("cliente-futuro");
    expect(standards.shareButton.enabled).toBe(true);
    expect(standards.contactFloating.label).toBe("Fale conosco");
    expect(standards.footer.variant).toBe("light");
    expect(resolvePortfolioClientKey("cliente-futuro")).toBeUndefined();
  });

  it("aplica overrides do cliente sem quebrar o padrão básico", () => {
    const dyz = resolvePortfolioStandards("dyzpromo");
    expect(dyz.contactFloating.label).toBe("Pedir proposta");
    expect(dyz.footer.variant).toBe("dark");
    expect(dyz.footer.enabled).toBe(true);
    expect(dyz.hostCapturePopup.enabled).toBe(true);
  });

  it("deriva o modo do funil a partir do contrato do cliente", () => {
    expect(resolvePortfolioStandards("renata-beauty").contactFloating.mode).toBe("booking");
    expect(resolvePortfolioStandards("rm-fretes").contactFloating.mode).toBe("proposal");
  });
});
