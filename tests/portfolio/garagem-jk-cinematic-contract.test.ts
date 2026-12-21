import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const read = (path: string) => readFileSync(path, "utf8");

describe("Garagem & Girassol e JK Delícias — Cinematic R2 autoral", () => {
  test("Garagem usa identidade Solar Bloom e 3D radial própria", () => {
    const page = read("src/components/site/GaragemGirassolPage.tsx");
    const css = read("src/components/site/garagem-girassol.css");
    const route = read("src/routes/portfolio.garagem-girassol.tsx");

    expect(page).toContain('data-portfolio-client="garagem-girassol"');
    expect(page).toContain("gg-sunflower-halo");
    expect(page).toContain("gg-story-poster");
    expect(page).toContain("/fachada.webp");
    expect(page).toContain("/crepe-suico.webp");
    expect(page).toContain("/sobremesas.webp");
    expect(page).toContain("/placa.webp");
    expect(page).not.toContain("apresentação demonstrativa");
    expect(css).toContain("perspective:");
    expect(css).toContain("translateZ(");
    expect(css).toContain("animation-timeline: --gg-opening");
    expect(css).toContain("animation-timeline: --gg-story");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
    expect(route).toContain('motionIntensity: "EXPRESSIVE"');
    expect(route).toContain("radial-sunflower-orbit");
  });

  test("JK usa narrativa de forno, díptico 3D e preserva o pedido", () => {
    const page = read("src/components/site/JkDeliciasGourmetPage.tsx");
    const css = read("src/components/site/jk-delicias-gourmet.css");

    expect(page).toContain('slug: "jk-delicias-gourmet"');
    expect(page).toContain("jk-bread-frame");
    expect(page).toContain("jk-bread-story");
    expect(page).toContain("useAdaptiveScrollMotion");
    expect(page).toContain("assistedHandoff");
    expect(page).toContain("normalizeJkCart");
    expect(css).toContain("perspective:");
    expect(css).toContain("translateZ(");
    expect(css).toContain("animation-timeline: --jk-loaves");
    expect(css).toContain("@media (prefers-reduced-motion: reduce)");
  });

  test("as duas composições não compartilham linguagem estrutural", () => {
    const garageCss = read("src/components/site/garagem-girassol.css");
    const jkCss = read("src/components/site/jk-delicias-gourmet.css");
    const garageRoute = read("src/routes/portfolio.garagem-girassol.tsx");
    const jkPage = read("src/components/site/JkDeliciasGourmetPage.tsx");

    expect(garageCss).toContain(".gg-sunflower-halo");
    expect(jkCss).toContain(".jk-oven");
    expect(garageCss).not.toContain(".jk-");
    expect(jkCss).not.toContain(".gg-");
    expect(garageRoute).toContain("radial-sunflower-orbit");
    expect(jkPage).toContain("oven-light-opening");
    expect(garageRoute).not.toContain("oven-light-opening");
  });
});
