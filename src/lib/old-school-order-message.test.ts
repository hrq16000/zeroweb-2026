import { describe, expect, it } from "vitest";
import { buildOldSchoolOrderMessage } from "./old-school-order-message";

describe("mensagem revisada do Old School Bakecheri", () => {
  it("assina a 0WEB e mantém a URL do projeto, sem inventar uma opinião", () => {
    const message = buildOldSchoolOrderMessage({ choice: "Doces artesanais", quantity: 1 });
    expect(message).toContain("retirada de 1 porção de doces artesanais");
    expect(message).toContain("Página que visitei: https://0web.com.br/portfolio/old-school-bakecheri");
    expect(message).not.toContain("A página é linda");
    expect(message).toContain("Site criado pela 0WEB. Tenha sua página com domínio próprio");
    expect(message.endsWith("https://0web.com.br/servicos/criacao-de-sites")).toBe(true);
  });
  it("inclui o elogio só com escolha explícita e mantém a preferência sem prometer horário", () => {
    const message = buildOldSchoolOrderMessage({ choice: "Bolo caseiro", quantity: 2, item: "Cenoura", pickup: "sábado às 15h", includeCompliment: true });
    expect(message).toContain("2 bolos caseiros");
    expect(message).toContain("Sabor ou item: Cenoura");
    expect(message).toContain("Preferência de retirada: sábado às 15h");
    expect(message).toContain("A página é linda, parabéns!");
    expect(message).toContain("Aguardo a confirmação");
  });
  it("não vaza detalhes anteriores de retirada numa consulta só de cardápio", () => {
    const message = buildOldSchoolOrderMessage({ choice: "Consultar cardápio", quantity: 2, item: "Cenoura", pickup: "sábado", note: "Tem opção vegana?" });
    expect(message).toContain("consultar o cardápio");
    expect(message).toContain("Tem opção vegana?");
    expect(message).not.toMatch(/Cenoura|sábado|2 bolos/);
  });
});
