import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const route = readFileSync("src/routes/servicos.$slug.tsx", "utf8");
const seo = readFileSync("src/components/site/SeoExperience.tsx", "utf8");
const loja = readFileSync("src/components/site/LojaVirtualExperience.tsx", "utf8");
const automacao = readFileSync("src/components/site/AutomacaoIaExperience.tsx", "utf8");

describe("teia de serviços R3 — experiências personalizadas", () => {
  test("rota integra as três experiências sem tocar criação de sites", () => {
    expect(route).toContain('slug === "loja-virtual"');
    expect(route).toContain('slug === "automacao-com-ia"');
    expect(route).toContain("<LojaVirtualExperience");
    expect(route).toContain("<AutomacaoIaExperience");
    expect(route).toContain("<SeoExperience />");
    expect(route).toContain("<SiteCreationExperience");
  });

  test("contratação e cadastro reais preservados nas páginas personalizadas", () => {
    expect(route).toContain('id="loja-contratar"');
    expect(route).toContain('id="automacao-contratar"');
    // Painel de compra + gate de cadastro continuam presentes para produto.
    expect(route.match(/ServicePurchasePanel/g)?.length).toBeGreaterThanOrEqual(3);
    expect(route.match(/ProductActionGate/g)?.length).toBeGreaterThanOrEqual(3);
    // Cauda rica preservada: escopo, problemas, benefícios, processo, FAQ, cidades, relacionados.
    for (const marker of ["Escopo e contratação", "O que costuma travar o resultado", "Como entregamos", "Perguntas frequentes", "Você também pode gostar"]) {
      expect(route).toContain(marker);
    }
  });

  test("SEO enriquecido com simulador, comparador e recomendador do protótipo", () => {
    expect(seo).toContain("Veja seu negócio subindo na busca");
    expect(seo).toContain("Visibilidade estimada na simulação");
    expect(seo).toContain("O mesmo negócio, duas realidades na busca");
    expect(seo).toContain("QUAL É A SUA DOR?");
    expect(seo).toContain("/servicos/google-meu-negocio");
    // Conteúdo anterior preservado (enriquecer, nunca capar).
    expect(seo).toContain("MAPA DE DESCOBERTA");
    expect(seo).toContain("Uma página não trabalha sozinha.");
  });

  test("loja: prateleira simulada rotulada, sem pedido real", () => {
    expect(loja).toContain("Monte a loja por frentes");
    expect(loja).toContain("nenhum pedido é feito e nenhum pagamento acontece aqui");
    expect(loja).toContain("Recuperação de carrinho");
    expect(loja).toContain("/servicos/catalogo-digital");
  });

  test("automação: circuito com bastidores, sem envio real", () => {
    expect(automacao).toContain("Simulador de atendimento");
    expect(automacao).toContain("Nos bastidores, ao mesmo tempo");
    expect(automacao).toContain("nenhum dado é enviado");
    expect(automacao).toContain("/servicos/chatbot-whatsapp");
  });

  test("sem palavra proibida para cliente nem WhatsApp direto nas experiências", () => {
    for (const source of [seo, loja, automacao]) {
      expect(source.toLowerCase()).not.toContain("funil");
      expect(source).not.toContain("wa.me");
    }
  });
});
