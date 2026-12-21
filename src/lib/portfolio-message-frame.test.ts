import { describe, expect, it } from "bun:test";
import { portfolioCompliment, portfolioMessageFrame } from "./portfolio-message-frame";
import { buildOldSchoolOrderMessage } from "./old-school-order-message";
import { buildWhatsAppLeadMessage, WHATSAPP_MESSAGE_MAX_LENGTH } from "./whatsapp-redirect.helpers";
import { buildJkHandoff } from "./jk-handoff.server";
import { jkMenu } from "./jk-order";

describe("moldura institucional da mensagem do portfólio", () => {
  it("usa a origem canônica e não encaminha parâmetros ou âncoras", () => {
    const frame = portfolioMessageFrame("https://www.0web.com.br/portfolio/renata-beauty/?utm_source=qa#topo");
    expect(frame.opening).toEqual(["🔗 URL completa: https://0web.com.br/portfolio/renata-beauty", portfolioCompliment]);
    expect(frame.footer).toContain("https://0web.com.br/servicos/criacao-de-sites");
  });
  it("não oferece a 0WEB em domínio próprio ou rota institucional", () => {
    expect(portfolioMessageFrame("https://minhaloja.com.br/").footer).toBe("");
    expect(portfolioMessageFrame("https://0web.com.br/servicos/criacao-de-sites").footer).toBe("");
    const msg = buildOldSchoolOrderMessage({ choice: "Bolo caseiro", quantity: 2, originUrl: "https://minhaloja.com.br/" });
    expect(msg).toContain("https://minhaloja.com.br/");
    expect(msg).toContain("2 bolos caseiros");
    expect(msg).not.toContain("0WEB");
  });
  it("mantém o rodapé dentro do limite no funil dinâmico", () => {
    const answers = Object.fromEntries(Array.from({ length: 20 }, (_, i) => [`q${i}`, "texto ".repeat(100)]));
    const questions = Object.keys(answers).map((key) => ({ key, label: key, options: [] }));
    const msg = buildWhatsAppLeadMessage({ protocol: "PROTO-QA", brandName: "Loja", pageUrl: "https://0web.com.br/portfolio/loja", answers, questions });
    expect(msg.length).toBeLessThanOrEqual(WHATSAPP_MESSAGE_MAX_LENGTH);
    expect(msg).toContain("PROTO-QA");
    expect(msg).toContain(portfolioCompliment);
    expect(msg.endsWith("https://0web.com.br/servicos/criacao-de-sites")).toBe(true);
  });
  it("preserva a comanda e o destino da JK", () => {
    const item = jkMenu[0];
    const result = buildJkHandoff({ consent: true, cart: { [item.id]: 2 }, name: "QA", mode: "retirada" });
    const url = new URL(result.redirect);
    expect(url.pathname).toBe("/554198798191");
    const msg = url.searchParams.get("text")!;
    expect(msg).toContain(item.name);
    expect(msg).toContain("Modalidade: retirada a confirmar");
    expect(msg).toContain("https://0web.com.br/portfolio/jk-delicias-gourmet");
    expect(msg).toContain(portfolioCompliment);
    expect(msg.endsWith("https://0web.com.br/servicos/criacao-de-sites")).toBe(true);
  });
});
