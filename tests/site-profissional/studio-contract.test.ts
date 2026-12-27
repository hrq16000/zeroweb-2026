import { describe, expect, test } from "bun:test";
import { readFileSync, statSync } from "node:fs";
import sharp from "sharp";

const route = readFileSync("src/routes/site-profissional.tsx", "utf8");
const studio = readFileSync("src/components/site-profissional/CampaignPortfolioStudio.tsx", "utf8");
const stylesheet = readFileSync("src/styles/site-profissional-studio.css", "utf8");
const slugs = [
  "jkl-decor",
  "old-school-bakecheri",
  "barbearia-do-guizao",
  "pousada-azul-atlantica",
  "renata-beauty",
];
describe("Site Profissional / campanha — estúdio de projetos", () => {
  test("mantém o mesmo diagnóstico e o acesso nativo com atribuição", () => {
    expect(route).toMatch(/requestHref=\{nativeAction\}/);
    expect(route).toMatch(/onOpenRequest=\{openRequest\}/);
    expect(studio).toContain("href={requestHref}");
    expect(studio).toContain("onClick={onOpenRequest}");
    expect(studio).not.toMatch(/https?:\/\/wa\.me|fetch\(|<form\b|<iframe\b/);
  });
  test("links públicos dos seis projetos estão no HTML pelo mapa de links nativos", () => {
    for (const slug of [...slugs, "gosto-de-verao"]) expect(studio).toContain("/portfolio/" + slug);
    expect(studio).toContain('aria-label="Acesse os projetos apresentados"');
    expect(studio).toContain("href={item.href}");
    expect(studio).toContain("Projeto autoral 0WEB");
    expect(studio).not.toMatch(/\d+% de (clientes|vendas)|retorno garantido/);
  });
  test("só o par selecionado usa imagens e nenhuma compete com o hero", () => {
    expect(studio.match(/loading="lazy"/g)?.length).toBe(2);
    expect(studio.match(/fetchPriority="low"/g)?.length).toBe(2);
    expect(studio).not.toContain('fetchPriority="high"');
    expect(studio).toContain("const project = projects[current]");
    expect(stylesheet).toContain("prefers-reduced-motion: reduce");
    expect(stylesheet).toContain("animation-timeline: --sp-project-scroll");
  });
  test("a campanha expõe metadados sociais, indexação e FAQ existente", async () => {
    expect(route).toContain("index,follow,max-image-preview:large");
    expect(route).toContain('name: "twitter:image"');
    expect(route).toContain('"@type": "FAQPage"');
    expect(route).toContain("faq.map(");
    const og = await sharp(
      "public/images/site-profissional/0web-site-profissional-brasil.jpg",
    ).metadata();
    expect(og.width).toBe(1200);
    expect(og.height).toBe(630);
  });
  test("capturas reais têm dimensões estáveis, WebP e orçamento de peso", async () => {
    for (const slug of slugs) {
      for (const [w, h, max] of [
        [1060, 679, 85],
        [640, 410, 55],
        [390, 844, 65],
      ]) {
        const p = "public/images/site-profissional/editorial/" + slug + "-" + w + ".webp";
        const info = await sharp(p).metadata();
        expect(info.format).toBe("webp");
        expect(info.width).toBe(w);
        expect(info.height).toBe(h);
        expect(statSync(p).size).toBeLessThan(max * 1024);
      }
    }
  });
});

test("a página de aquisição entra no Lighthouse global sem flexibilizar os budgets", () => {
  const config = readFileSync(".lighthouserc.cjs", "utf8");
  expect(config).toContain("`${TARGET_URL}/site-profissional`");
  expect(config).toContain('"categories:performance": ["error", { minScore: 0.9 }]');
  expect(config).toContain('"largest-contentful-paint": ["error", { maxNumericValue: 2500 }]');
  expect(config).toContain('"total-blocking-time": ["error", { maxNumericValue: 200 }]');
});
