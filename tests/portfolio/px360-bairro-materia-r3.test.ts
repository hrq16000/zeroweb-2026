import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
const read = (f: string) => readFileSync(f, "utf8");
describe("PX360 R3 — três narrativas autorais", () => {
  test("Old School preserva trilha com fotografias reais e atribuição", () => {
    const page = read("src/routes/-old-school-street.tsx");
    expect(page).toContain("parque-lake.webp");
    expect(page).toContain("parque-portal.webp");
    expect(page).toContain("cafe-1280.webp");
    expect(page).toContain("Nenad Stojković / Shixart1985");
    expect(page).not.toContain("garage.webp");
    const hero = read("src/routes/portfolio.old-school-bakecheri.tsx");
    expect(hero).toContain("cafe-640.webp 640w");
    expect(hero).not.toContain("garage.webp");
    expect(existsSync("public/images/old-school-bakecheri/social-editorial.jpg")).toBe(true);
    expect(existsSync("public/images/old-school-bakecheri/parque-lake.webp")).toBe(true);
    expect(existsSync("public/images/old-school-bakecheri/parque-portal.webp")).toBe(true);
    expect(read("src/routes/old-school-bakecheri.css")).toContain("prefers-reduced-motion");
  });
  test("Parque II integra fotografia histórica independente e progressão sem alterar consulta", () => {
    const page = read("src/routes/portfolio.sorveteria-do-parque-ii.tsx");
    const style = read("src/routes/sorveteria-parque-ii.css");
    expect(page).toContain("amanhecer-bacacheri.webp");
    expect(page).toContain("Jcschena");
    expect(page).toContain("loading={ch.key===\"sorvete\"?\"eager\":\"lazy\"}");
    expect(page).toContain("portfolioMessageFrame");
    expect(style).toContain("--landscape-p");
    expect(style).toContain("minmax(0,58fr) minmax(0,42fr)");
    expect(existsSync("public/images/sorveteria-do-parque-ii/amanhecer-bacacheri.webp")).toBe(true);
  });
  test("Brechó preserva funil e adiciona camadas óticas e preload", () => {
    const page = read("src/routes/portfolio.brecho-do-vidro.tsx");
    const style = read("src/routes/brecho-do-vidro-portfolio.css");
    expect(page).toContain('rel:"preload",as:"image"');
    expect(page).toContain("bdv-optical-stack");
    expect(page).toContain("handlePortfolioMessageHandoff");
    expect(style).toContain("var(--glass-scroll)*22deg");
    expect(style).toContain("prefers-reduced-motion:reduce");
  });
});
