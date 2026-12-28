import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { nativeStep } from "../../src/lib/site-profissional/native.server";
const route = readFileSync("src/routes/site-profissional.tsx", "utf8");
const quiz = readFileSync("src/lib/site-profissional/Quiz.tsx", "utf8");
describe("Hero de conversão — entrega após briefing e primeira etapa real", () => {
  test("prazo e preço explícitos, prévia e formulário acessível, mesma rota canônica", () => {
    expect(route).toContain("Resolva em 2 dias.");
    expect(route).toContain("2 dias corridos após o briefing completo");
    expect(route).toContain('id="sp-intro-name"');
    expect(route).toContain('method="post" action={nativeAction} onSubmit={startWithName}');
    expect(route).toContain("initialName={quizName}");
    expect(route).toContain("<details key={q} open>");
    expect(route).toContain("sp-mobile-sticky");
    expect(route).toContain("04 / HOSPITALIDADE");
    expect(route).toContain("Captura de tela do projeto");
    expect(route.match(/<SiteQuiz\b/g)?.length).toBe(1);
    expect(route).not.toMatch(/wa\.me|api\.whatsapp\.com/);
    expect(route).toContain('price: "99.99"');
  });
  test("nome permanece no POST nativo, com escape HTML e sem PII no href", async () => {
    const req = new Request("https://0web.com.br/api/public/site-profissional?utm_source=meta");
    const name = 'QA "<script>alert(1)</script>" & Silva';
    const escaped = "QA &quot;&lt;script&gt;alert(1)&lt;/script&gt;&quot; &amp; Silva";
    const first = await nativeStep(req, { name }).text();
    expect(first).toContain('name="name" value="' + escaped + '"');
    expect(first).toContain("Passo 2 de 6");
    expect(first).not.toContain("<script>alert(1)</script>");
    const final = await nativeStep(req, {
      name,
      services: "Preciso de um site",
      segment: "Serviços",
      ibge: "2611606",
      priority: "Mais clientes",
    }).text();
    expect(final).toContain('value="' + escaped + '" required');
    expect(final).not.toContain("name=QA");
    expect(final).toContain("utm_source=meta");
  });
  test("pixel somente após novo lead confirmado, sem telefone/nome e sem duplicar GTM", () => {
    expect(quiz).toContain("if (result.created === true)");
    expect(quiz).toContain('meta_event_name: "Lead"');
    expect(quiz).toContain('consent.ad_storage === "granted"');
    expect(quiz).toContain("!pixel.google_tag_manager");
    expect(quiz).toContain('pixel.fbq("track", "Lead", { source: "site-profissional" })');
  });
});
