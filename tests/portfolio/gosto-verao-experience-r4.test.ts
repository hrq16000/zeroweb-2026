import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const html = readFileSync("src/routes/-gosto-markup.html", "utf8");
const css = readFileSync("src/routes/gosto-portfolio.css", "utf8");
const runtime = readFileSync("src/routes/-gosto-runtime.ts", "utf8");
const route = readFileSync("src/routes/portfolio.gosto-de-verao.tsx", "utf8");

describe("Gosto de Verão R5 — sol em movimento", () => {
  test("identidade, produto real e fotografias editoriais reconhecíveis", () => {
    expect(html).toContain("logo-restaurada-r4.svg");
    expect(html).toContain("embalagem-real.webp");
    expect(html).toContain("passas ao rum");
    expect(html).toContain("Fotografias editoriais licenciadas");
    expect(html).toContain("hero-grain");
    expect(html.match(/<h1\b/g)?.length).toBe(1);
    for (const asset of ["logo-restaurada-r4.svg", "embalagem-real.webp", "social-r5.jpg"])
      expect(existsSync("public/images/gosto-de-verao/" + asset)).toBe(true);
    expect(route).toContain("social-r5.jpg");
    expect(route).toContain('content: "1200"');
    expect(route).toContain('content: "630"');
  });
  test("funil contextual mantém revisão, GEO e envio server-side", () => {
    expect(html).toContain('data-open="Pote para levar"');
    expect(html).toContain("data-visitor-location");
    expect(html).toContain('action="/portfolio/gosto-de-verao"');
    expect(html).toContain('form="gv-wa"');
    expect(route).toContain("handlePortfolioMessageHandoff");
    expect(route).toContain("useNativePortfolioVisitorLocation");
    expect(route).toContain("PortfolioStandardShell");
    expect(route).toContain("index,follow");
  });
  test("profundidade contextual e fallback acessível", () => {
    expect(css).toContain("--origin-depth");
    expect(css).toContain("--scene-depth");
    expect(css).toContain("gv-brand-flash");
    expect(css).toContain("gv-line-in");
    expect(css).toContain("position:sticky");
    expect(runtime).toContain("pointermove");
    expect(runtime).toContain("requestAnimationFrame(render)");
    expect(css).toContain("prefers-reduced-motion");
    expect(runtime).toContain('set(origin,"--origin-depth"');
    expect(runtime).toContain("if(!reduced.matches) void start()");
    expect(runtime).toContain("wanted=false");
    expect(html).toContain('id="audio"');
    expect(runtime).toContain("Pausar som");
  });
});
