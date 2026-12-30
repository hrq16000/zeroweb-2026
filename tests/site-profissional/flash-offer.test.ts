import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { nativeStep } from "../../src/lib/site-profissional/native.server";
import { siteProfessionalNativeAction } from "../../src/lib/site-profissional/attribution";

const offer = "site-90-por-ano";
const request = new Request(
  "https://0web.com.br" +
    siteProfessionalNativeAction({
      utm_campaign: "amostra",
      fbclid: "teste",
    }),
);
const landing = readFileSync("src/routes/site-90-por-ano.tsx", "utf8");
const fields = {
  offer,
  services: "Preciso de um site",
  segment: "Tecnologia",
  ibge: "1721000",
  priority: "Orçamentos",
};

describe("Amostra de R$ 90 por ano", () => {
  test("o CTA SSR usa a mesma oferta que a janela interativa", () => {
    expect(landing).toContain('<form method="post" action={nativeAction}');
    expect(landing).toContain('name="_wizard" value="1"');
    expect(landing).toContain('name="offer" value="site-90-por-ano"');
    expect(landing).toContain('<SiteQuiz action={nativeAction} offer="site-90-por-ano"');
    expect(landing).not.toMatch(/wa\.me|fbq\(|generate_lead/);
  });
  test("avanço e retorno nativos preservam oferta e atribuição inclusive em Outro", async () => {
    for (const step of [
      { offer },
      { offer, services: fields.services },
      { offer, services: fields.services, segment: "Outro" },
      { ...fields, ibge: "", uf: "TO" },
      { ...fields, priority: "" },
      fields,
      { ...fields, _back: "3" },
    ]) {
      const html = await nativeStep(request, step).text();
      expect(html).toContain('href="/site-90-por-ano?utm_campaign=amostra&amp;fbclid=teste"');
      for (const form of html.matchAll(/<form\b[^>]*>([\s\S]*?)<\/form>/g)) {
        expect(form[1]).toContain('name="offer" value="site-90-por-ano"');
      }
      expect(html).toContain('name="offer" value="site-90-por-ano"');
      if (step === fields) {
        expect(html).toContain("Palmas/TO");
        expect(html).toContain('name="phone"');
      } else expect(html).not.toContain('name="phone"');
    }
  });
  test("uma oferta desconhecida não altera a página de retorno", async () => {
    const html = await nativeStep(request, { offer: "outra" }).text();
    expect(html).toContain('href="/site-profissional?utm_campaign=amostra&amp;fbclid=teste"');
    expect(html).toContain('name="offer" value="site-profissional"');
  });
  test("a confirmação distingue o plano mensal e a oferta anual", () => {
    const quiz = readFileSync("src/lib/site-profissional/Quiz.tsx", "utf8");
    const receipt = readFileSync("src/routes/site-profissional_.obrigado.tsx", "utf8");
    expect(quiz).toContain("/site-profissional/obrigado?offer=site-90-por-ano");
    expect(receipt).toContain("siteProfessionalLandingAction(tags, campaign)");
    expect(receipt).toContain("R$ 90 por ano");
    expect(receipt).toContain("R$ 99,99/mês");
    expect(receipt).not.toContain("30/12/2026");
    expect(receipt).toContain("cinco primeiros fechamentos");
  });
  test("a jornada editorial não altera a captação e liga soluções existentes", () => {
    expect(landing).toContain("<CustomerJourney />");
    expect(landing).toContain("<RelatedSolutions />");
    for (const href of ["/site-profissional", "/site-profissional/segmentos", "/servicos"]) {
      expect(landing).toContain(`href="${href}"`);
    }
    expect(landing).toContain('aria-label="Capítulos da jornada"');
  });
  test("showreel preserva prova real, primeira imagem e captação", () => {
    expect(landing).toContain("<HeroShowreel />");
    expect(landing).toContain('aria-label="Escolher cena de portfólio"');
    expect(landing).toContain('fetchPriority={first ? "high" : "auto"}');
    expect(landing).toContain("desktop-880.webp");
    expect(landing).toContain("mobile-256.webp");
    expect(landing).toContain('slug: "pousada-azul-atlantica"');
    expect(landing).toContain('slug: "jkl-decor"');
    expect(landing).toContain("Tentar carregar vídeo novamente");
    const styles = readFileSync("src/styles/site-90-por-ano.css", "utf8");
    expect(styles).toContain("prefers-reduced-motion: reduce");
    expect(styles).toContain("z90-floor-scroll");
    expect(styles).toContain("z90-frame-scroll");
  });
  test("primeira pintura e mídia não sacrificam o funil", () => {
    const root = readFileSync("src/routes/__root.tsx", "utf8");
    expect(root).toContain("isSiteCampaign || isSegmentPortal || isAnnualOffer");
    expect(root).toContain("isPwe || isAnnualOffer ? (");
    expect(root).toContain("<AnalyticsBootstrap />");
    expect(landing).toContain('await import("@/styles/site-90-por-ano.css?raw")');
    expect(landing).toContain('id: "0web-annual-first-frame"');
    expect(landing).toContain('preload="none"');
    expect(landing).not.toContain("<source src=");
    expect(landing).toContain("player.src =");
    expect(landing).toContain("await player.play()");
    expect(landing).toContain('poster={media + "galeria/pousada-poster.webp"}');
    for (const width of [320, 480]) {
      expect(
        readFileSync(`public/images/site-profissional/0web-logo-annual-${width}.webp`).length,
      ).toBeLessThan(30000);
    }
  });
  test("compartilhamento tem arte anual e nenhuma data final", () => {
    expect(landing.match(/oferta-90-ano-r2\.jpg/g)).toHaveLength(2);
    for (const obsolete of ["priceValidUntil", "30/12/2026", "2026-12-30"])
      expect(landing).not.toContain(obsolete);
    expect(landing).toContain("5 primeiros fechamentos");
    expect(landing).toContain("o cadastro não reserva uma vaga");
    expect(landing).not.toContain("somente somente");
    expect(landing).toContain("noindex,follow");
    expect(landing).toContain("0web-logo-annual-320.webp");
    expect(landing).toContain("0web-logo-annual-480.webp");
    expect(landing).toContain('alt="0WEB · Do zero ao digital"');
    expect(landing).not.toContain("99,99");
  });
});
