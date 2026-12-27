import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
const route = readFileSync("src/routes/site-profissional.tsx", "utf8");
const studio = readFileSync("src/components/site-profissional/CampaignPortfolioStudio.tsx", "utf8");
describe("R9 CRO — promessa e regras comerciais", () => {
  test("prévia gratuita e aprovação antes da mensalidade, sem renúncia legal", () => {
    expect(route).toContain("Prévia gratuita");
    expect(route).toContain("Só paga se aprovar");
    expect(route).toContain("a primeira mensalidade só é paga depois de aprovar a prévia");
    expect(route).toContain("direitos legais permanecem preservados");
    expect(route).not.toMatch(
      /7 dias de garantia|devolvemos seu dinheiro|sem direito a reembolso/i,
    );
    expect(route).toContain('price: "99.99"');
  });
  test("domínio do cliente não é confundido com benefício após quarto mês", () => {
    expect(route).toContain("Se registrado no seu CPF/CNPJ, ele continua sendo seu.");
    expect(route).toContain("Benefício após o quarto mês");
    expect(route).toContain("Transferência após 12 meses");
    expect(route).toContain("não há transferência automática");
    expect(route).toContain("Domínios próprios do cliente não são afetados");
    expect(route).not.toContain("Domínio em seu nome</span>");
  });
  test("comparativo educativo e prova verificável, sem números inventados ou falso depoimento", () => {
    expect(route).toContain("Por que escolher");
    expect(route).toContain("Construtores de sites");
    expect(route).toContain("Agência tradicional");
    expect(route).toContain("PROVA DO TRABALHO");
    expect(route).toContain("Exemplos de entregas visuais, não depoimentos");
    expect(route).not.toMatch(
      /Mais de 50 empresas|triplicamos|\+40%|ui-avatars\.com|cobranças escondidas/,
    );
    expect(studio.match(/href: "\/portfolio\//g)?.length).toBe(6);
    expect(studio).toContain("/portfolio/pousada-azul-atlantica");
    expect(studio).toContain("/portfolio/renata-beauty");
  });
  test("único funil, SEO nacional e CTA final", () => {
    expect(route).toContain("QUERO MEU SITE AGORA");
    expect(route).toContain("siteProfessionalNativeAction(Route.useSearch())");
    expect(route.match(/<SiteQuiz\b/g)?.length).toBe(1);
    expect(route).toContain('areaServed: { "@type": "Country", name: "Brasil" }');
    expect(route).toContain("faq.map(([question, answer])");
    expect(route).not.toMatch(/wa\.me|api\.whatsapp\.com/);
  });
});
