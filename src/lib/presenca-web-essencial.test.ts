import { describe, expect, it } from "bun:test";
import {
  PWE_FAQ,
  PWE_MOMENTS,
  PWE_OFFER,
  PWE_PLANS,
  buildPresencaWebMessage,
  formatPweCurrency,
} from "./presenca-web-essencial";

describe("Pacote Presença Web Essencial", () => {
  it("mantém os valores comerciais aprovados", () => {
    expect(PWE_OFFER.monthly.installment).toBe(299.99);
    expect(PWE_OFFER.monthly.installments).toBe(12);
    expect(PWE_OFFER.monthly.total).toBe(3599.88);
    expect(PWE_OFFER.annual.price).toBe(2999.9);
    expect(PWE_OFFER.annual.savings).toBe(599.98);
    expect(PWE_OFFER.annual.paidMonths).toBe(10);
    expect(PWE_OFFER.annual.months).toBe(12);
    expect(PWE_OFFER.boostMonthly).toBe(50);
  });

  it("mantém o total mensal e a economia anual coerentes", () => {
    expect(PWE_OFFER.monthly.installment * PWE_OFFER.monthly.installments).toBeCloseTo(
      PWE_OFFER.monthly.total,
      2,
    );
    expect(PWE_OFFER.monthly.total - PWE_OFFER.annual.price).toBeCloseTo(
      PWE_OFFER.annual.savings,
      2,
    );
    expect(PWE_OFFER.monthly.installment * PWE_OFFER.annual.paidMonths).toBeCloseTo(
      PWE_OFFER.annual.price,
      2,
    );
  });

  it("apresenta somente as três opções previstas no funil", () => {
    expect(PWE_MOMENTS).toHaveLength(3);
    expect(PWE_PLANS).toHaveLength(3);
  });

  it("mantém perguntas comerciais sem promessas não confirmadas", () => {
    expect(PWE_FAQ).toHaveLength(6);
    expect(PWE_FAQ.some((item) => /garantid|primeira semana|72h/i.test(item.a))).toBe(false);
  });

  it("formata os preços em moeda brasileira", () => {
    expect(formatPweCurrency(PWE_OFFER.monthly.installment)).toContain("299,99");
    expect(formatPweCurrency(PWE_OFFER.annual.price)).toContain("2.999,90");
  });

  it("monta a mensagem de WhatsApp com contexto e sem inventar dados", () => {
    const message = buildPresencaWebMessage({
      name: "Ana",
      whatsapp: "5541999999999",
      email: "ana@example.com",
      moment: "sem-site",
      plan: "anual",
      utmSource: "whatsapp",
      utmMedium: "broadcast",
      utmCampaign: "presenca-web-essencial",
      utmContent: "criativo-v1",
    });

    expect(message).toContain("Ana");
    expect(message).toContain("Ainda não tenho site");
    expect(message).toContain("Anual à vista");
    expect(message).toContain("utm_source=whatsapp");
    expect(message).toContain("utm_medium=broadcast");
    expect(message).toContain("utm_campaign=presenca-web-essencial");
    expect(message).toContain("utm_content=criativo-v1");
  });
});
