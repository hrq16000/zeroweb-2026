import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const generator = readFileSync("scripts/generate-portfolio-perf-images.mjs", "utf8");
const denise = readFileSync("src/components/site/DeniseGomesPsicologaPage.tsx", "utf8");
const santos = readFileSync("src/components/site/AssistenciaMicroondasSantosPage.tsx", "utf8");

const imageTags = (source: string) => [...source.matchAll(/<PortfolioImage\b[^>]*\/>/gs)].map(([tag]) => tag);
const assertVariants = (source: string, slug: string, name: string, widths: number[]) => {
  const original = `public/images/${slug}/${name}.png`;
  const fallback = `/images/_generated/${slug}/${name}.webp`;
  expect(existsSync(original)).toBe(true);
  expect(generator).toContain(`source: "${original}"`);
  const tags = imageTags(source).filter(tag => tag.includes(`src="${fallback}"`));
  expect(tags.length).toBeGreaterThan(0);
  for (const tag of tags) {
    expect(tag).toContain(`widths={[${widths.join(", ")}]}`);
    expect(tag).toContain('sizes="');
  }
  expect(generator).toContain(`output: "public${fallback}"`);
  for (const width of widths) {
    expect(generator).toContain(`output: "public${fallback.replace(".webp", `-${width}.webp`)}"`);
  }
};

describe("Performance das imagens — Denise e Santos", () => {
  it("usa variantes locais do build sem substituir a mídia administrável de Denise", () => {
    assertVariants(denise, "denise-gomes-psicologa", "logo", [100, 200, 300]);
    assertVariants(denise, "denise-gomes-psicologa", "hero", [480, 768, 1024]);
    const logo = imageTags(denise).find(tag => tag.includes('managedField="logoUrl"'))!;
    expect(logo).toContain("w-[100px]");
    expect(logo).toContain('fetchPriority="low"');
    expect(imageTags(denise).some(tag => tag.includes('managedField="heroImageUrl"'))).toBe(true);
  });
  it("prioriza apenas o hero de cada página e reserva a dimensão real do flyer", () => {
    assertVariants(santos, "assistencia-microondas-santos", "hero", [480, 768, 1200]);
    assertVariants(santos, "assistencia-microondas-santos", "flyer", [480, 768, 1040]);
    for (const source of [denise, santos]) {
      const priorities = imageTags(source).filter(tag => /\bpriority(?:\s|=|\/>)/.test(tag));
      expect(priorities).toHaveLength(1);
      expect(priorities[0]).toContain('managedField="heroImageUrl"');
    }
    const flyer = imageTags(santos).find(tag => tag.includes("/flyer.webp"))!;
    expect(flyer).toContain("width={1040}");
    expect(flyer).toContain("height={545}");
  });
});
