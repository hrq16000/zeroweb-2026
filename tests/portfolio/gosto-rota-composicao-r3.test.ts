import { describe, test, expect } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
const read = (path: string) => readFileSync(path,"utf8");

describe("Gosto de Verão e Rota 888 — composições não equivalentes", () => {
  test("Gosto dispõe de marca restaurada aprovada e cartaz solar, com cenas verticais", () => {
    const markup = read("src/routes/-gosto-markup.html");
    const style = read("src/routes/gosto-portfolio.css");
    const runtime = read("src/routes/-gosto-runtime.ts");
    expect(markup).toContain("hero-stage");
    expect(markup).toContain("solar-index");
    expect(markup).toContain("logo-restaurada-360.webp");
    expect(existsSync("public/images/gosto-de-verao/logo-restaurada-720.webp")).toBe(true);
    expect(style).toContain("--scene-depth");
    expect(runtime).toContain("setProperty(\"--scene-depth\"");
    expect(style).toContain("prefers-reduced-motion:reduce");
    expect(markup).toContain('form="gv-wa"');
    expect(markup).not.toContain("r88-stop");
  });
  test("Rota usa painel estrada de três paradas e faixa-bilhete, não arco e texto lateral", () => {
    const page = read("src/routes/portfolio.rota-888-pastelaria.tsx");
    const style = read("src/routes/rota-888-portfolio.css");
    expect(page).toContain("r88-titleboard");
    expect(page).toContain("r88-stop-main");
    expect(page).toContain("r88-stop-lunch");
    expect(page).toContain("r88-stop-salgado");
    expect(page).toContain("r88-receipt");
    expect(page).toContain("portfolioMessageFrame");
    expect(style).toContain("grid-template-columns:minmax(0,1fr)");
    expect(style).toContain("rotateY(calc(13deg + var(--scroll-p)*8deg))");
    expect(style).toContain("prefers-reduced-motion:reduce");
    expect(page).not.toContain("hero-stage");
  });
});
