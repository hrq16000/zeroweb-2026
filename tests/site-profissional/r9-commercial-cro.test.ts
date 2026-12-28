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
    expect(route).toContain("perde o direito de usá-lo e a 0WEB não o transfere para você");
    expect(route).toContain("Ao completar 12 meses de assinatura ativa do site");
    expect(route).toContain("sem custo de transferência");
    expect(route).toContain("Não oferecemos garantia comercial de reembolso do mês já pago");
    expect(route).toContain("Você paga um mês por vez");
    expect(route).not.toMatch(
      /não há transferência automática|Domínio incluído no anual|Domínio em seu nome<|garantia de 7 dias/i,
    );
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
test("R1–R4: o pedido da prévia continua no funil com município selecionado e opções fechadas", () => {
  const quiz = readFileSync("src/lib/site-profissional/Quiz.tsx", "utf8");
  expect(quiz).toContain("const gps = deviceCity()");
  expect(quiz).toContain("await networkCity(");
  expect(quiz).toContain("<Picker cities={cities} onSelect={chooseCity} />");
  expect(quiz).toContain("items={needs}");
  expect(quiz).toContain('items={other ? extra : [...primary, "Outro"]}');
  expect(quiz).toContain("items={priorities(need)}");
  expect(quiz).toContain("setPhone(mask(e.target.value))");
  expect(route).toContain("Mais clientes. <span>Mais credibilidade.</span> <em>Mais vendas.</em>");
});
