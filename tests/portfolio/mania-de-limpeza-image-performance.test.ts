import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const page = readFileSync("src/components/site/ManiaDeLimpezaPage.tsx", "utf8");
const generator = readFileSync("scripts/generate-portfolio-perf-images.mjs", "utf8");
const tags = [...page.matchAll(/<PortfolioImage\b[^>]*\/>/gs)].map(([tag]) => tag);

describe("Performance das imagens — Mania de Limpeza", () => {
  it("preserva os PNGs e usa variantes de verdade no tamanho de cada slot", () => {
    for (const [name, widths, field] of [["hero", [480,768,960,1200,1672], "heroImageUrl"], ["logo", [96,144,216,288], "logoUrl"]] as const) {
      const source = `public/images/mania-de-limpeza/${name}.png`;
      const base = `/images/_generated/mania-de-limpeza/${name}.webp`;
      expect(existsSync(source)).toBe(true);
      const tag = tags.find(t => t.includes(`managedField="${field}"`));
      expect(tag).toBeDefined();
      expect(tag).toContain(`src="${base}"`);
      expect(tag).toContain(`widths={[${widths.join(", ")}]}`);
      expect(tag).toContain('sizes="');
      expect(generator).toContain(`source: "${source}"`);
      expect(generator).toContain(`output: "public${base}"`);
      for (const width of widths) expect(generator).toContain(`output: "public${base.replace(".webp", `-${width}.webp`)}"`);
    }
  });
  it("prioriza só o hero e reserva a proporção de ambas as imagens", () => {
    const priorities = tags.filter(tag => /\bpriority(?:\s|=|\/>)/.test(tag));
    expect(priorities).toHaveLength(1);
    expect(priorities[0]).toContain('managedField="heroImageUrl"');
    expect(priorities[0]).toContain("width={1672} height={941}");
    const logo = tags.find(tag => tag.includes('managedField="logoUrl"'))!;
    expect(logo).toContain("width={288} height={192}");
    expect(logo).toContain('sizes="72px"');
    expect(logo).toContain('loading="eager" fetchPriority="low"');
  });
});
