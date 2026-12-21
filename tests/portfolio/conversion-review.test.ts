import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { portfolioConversionOrigin } from "../../src/lib/portfolio-conversion-origin";

describe("Conversão comercial: origem, atribuição e revisão privada", () => {
  test("preserva origem, CTA e campanhas autorizadas sem respostas, contato ou fragmentos", () => {
    const source = portfolioConversionOrigin("https://0web.com.br/portfolio/exemplo?utm_source=google&utm_campaign=verao&email=teste%40example.test&phone=41999999999#secret", "hero:oferta", "proposal");
    expect(source).toEqual({ pageUrl: "https://0web.com.br/portfolio/exemplo", attribution: { utm_source: "google", utm_campaign: "verao" }, ctaId: "hero:oferta", intent: "proposal" });
    expect(portfolioConversionOrigin("https://0web.com.br/portfolio/exemplo?utm_source=teste%40example.test&utm_term=41999999999", "private@example.test", "proposal").attribution).toEqual({});
    expect(portfolioConversionOrigin("https://0web.com.br/portfolio/exemplo", "private@example.test", "proposal").ctaId).toBeUndefined();
    expect(portfolioConversionOrigin("https://user:secret@0web.com.br/portfolio/exemplo", null, null).pageUrl).toBeUndefined();
  });
  test("funil dinâmico de portfólio só finaliza depois da revisão e não envia preview da resposta a analytics", () => {
    const runner = readFileSync("src/components/funnel/FunnelRunner.tsx", "utf8");
    expect(runner).toContain("if (portfolioKey) setReviewAnswers(nextAnswers); else void finalize(nextAnswers);");
    expect(runner).toContain('data-testid="funnel-review"');
    expect(runner).toContain("finalize(reviewAnswers)");
    expect(runner).toContain("Voltar e corrigir");
    expect(runner).toContain("!portfolioKey ? { answer_preview:");
    expect(runner).toContain("review_confirmed: true");
    const server = readFileSync("src/lib/dynamic-funnel.functions.ts", "utf8");
    expect(server).toContain("data.client_metadata.review_confirmed !== true");
    expect(server).toContain("data.reviewConfirmed !== true && !assistedOrder");
    const quiz = readFileSync("src/components/site/BeautyBookingQuiz.tsx", "utf8");
    expect(quiz).toContain("pageUrl: originRef.current?.pageUrl");
    expect(quiz).toContain("reviewConfirmed: true");
    expect(quiz).not.toContain('steps: 5, service: answers.service');
  });
});
