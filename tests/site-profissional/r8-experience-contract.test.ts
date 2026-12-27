import { describe, expect, test } from "bun:test";
import { readFileSync, statSync } from "node:fs";
import sharp from "sharp";
const route = readFileSync("src/routes/site-profissional.tsx", "utf8");
const css = readFileSync("src/styles/site-profissional.css", "utf8");
describe("R8 — campanha com prova real e comparação nativa", () => {
  test("abandona a foto genérica no hero e usa capturas de projeto real", async () => {
    expect(route).not.toContain("loja-460.webp");
    expect(route).toContain("Projeto real JKL Decor em duas telas");
    expect(route).toContain("jkl-decor-260.webp");
    const file = "public/images/site-profissional/editorial/jkl-decor-260.webp";
    const info = await sharp(file).metadata();
    expect(info.width).toBe(260);
    expect(info.format).toBe("webp");
    expect(statSync(file).size).toBeLessThan(20 * 1024);
  });
  test("compara ilustração e projeto real sem simular resultados de clientes", () => {
    expect(route).toContain("EXEMPLO ILUSTRATIVO");
    expect(route).toContain("PROJETO REAL · OLD SCHOOL BAKECHERI");
    expect(route).toContain('id="sp-presence-basic"');
    expect(route).toContain('id="sp-presence-site"');
    expect(css).toContain("#sp-presence-basic:checked");
    expect(css).toContain("#sp-presence-site:checked");
    expect(css).toContain("#sp-presence-site:focus-visible");
    expect(route).not.toMatch(/\d+% de (vendas|clientes)|garantia de vendas/);
  });
  test("preserva o único diagnóstico e torna o próximo passo explícito", () => {
    expect(route).toContain("siteProfessionalNativeAction(Route.useSearch())");
    expect(route).toContain("Pedir diagnóstico gratuito");
    expect(route).toContain('title="Iniciar diagnóstico gratuito"');
    expect(route).not.toContain("Falar pelo WhatsApp");
    expect(route).not.toMatch(/https?:\/\/wa\.me/);
    expect(route.match(/<SiteQuiz\b/g)?.length).toBe(1);
    expect(css).toContain("animation-timeline: scroll()");
    expect(css).toContain("prefers-reduced-motion: reduce");
  });
});
