import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
const read = (path: string) => readFileSync(path, "utf8");

describe("Fonte e Bem Me Cotton — composição editorial independente", () => {
  test("Bem apresenta planos fotográficos distintos e tipografia responsiva sem cortar a coluna", () => {
    const page = read("src/routes/portfolio.bem-me-cotton.tsx");
    const css = read("src/routes/bem-me-cotton-portfolio.css");
    expect(page).toContain('base+"atelier-editorial.webp"');
    expect(page).toContain("bmc-inset");
    expect(page).toContain("Crew / Unsplash");
    expect(page).toContain("CC0 1.0");
    expect(existsSync("public/images/bem-me-cotton/atelier-editorial.webp")).toBe(true);
    expect(css).toContain("minmax(0,43fr) minmax(0,57fr)");
    expect(css).toContain("container-type: inline-size");
    expect(css).toContain("var(--drift)*-72px");
    expect(css).toContain("prefers-reduced-motion:reduce");
    expect(page).toContain("portfolioMessageFrame");
  });

  test("Fonte mantém o comparador, funil e três etapas com fotos e parallax independente", () => {
    const markup = read("src/routes/-fonte-pintura-markup.html");
    const runtime = read("src/routes/-fonte-pintura-runtime.ts");
    const css = read("src/routes/fonte-pintura-portfolio.css");
    for (const name of ["parede", "ferramentas", "pintura"]) {
      expect(markup).toContain(name + ".webp");
      expect(existsSync("public/images/fonte-construcoes-pintura/" + name + ".webp")).toBe(true);
    }
    expect(markup.match(/data-fonte-stage/g)?.length).toBe(3);
    expect(runtime).toContain("--matte-drift");
    expect(runtime).toContain("--index-drift");
    expect(css).toContain("perspective:900px");
    expect(css).toContain("prefers-reduced-motion:reduce");
    expect(runtime).toContain("function later()");
    expect(markup).toContain('id="quote"');
  });
});
