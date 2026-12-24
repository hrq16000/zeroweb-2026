import { describe, expect, it } from "bun:test";
import { readFileSync, statSync } from "node:fs";
import sharp from "sharp";

const page = readFileSync("src/components/site/CarecasInfotecPage.tsx", "utf8");
const generator = readFileSync("scripts/generate-portfolio-perf-images.mjs", "utf8").replace(/\s+/g, " ");
const image = readFileSync("src/components/portfolio/PortfolioImage.tsx", "utf8");
const renderer = readFileSync("src/components/portfolio/blueprint/PortfolioBlueprintRenderer.tsx", "utf8");
const sections = readFileSync("src/components/portfolio/blueprint/sections.tsx", "utf8");
const plan = [
  {
    "name": "logo.png",
    "widths": [
      144,
      288,
      432
    ],
    "sizes": "129px",
    "priority": false,
    "q": null
  },
  {
    "name": "gen-hero-editorial.jpg",
    "widths": [
      1440,
      1920
    ],
    "sizes": "(min-width: 1024px) 1920px, 1440px",
    "q": 88
  },
  {
    "name": "gen-desktop-avaliacao.jpg",
    "widths": [
      800,
      1200,
      1600
    ],
    "sizes": "(min-width: 1024px) 1200px, 100vw",
    "q": 88
  },
  {
    "name": "google-notebook-manutencao.jpg",
    "widths": [
      480,
      960
    ],
    "sizes": "(min-width: 1024px) 480px, calc(100vw - 48px)",
    "q": 92
  }
] as const;

describe("Careca's Infotec — mídia responsiva sem alterar a identidade", () => {
  it("preserva originais e testa variantes reais no mesmo pipeline do prebuild", async () => {
    for (const item of plan) {
      const source = `public/images/carecas-infotec/${item.name}`;
      const base = `/images/_generated/carecas-infotec/${item.name.replace(/\.[^.]+$/, "")}`;
      const original = await sharp(source).metadata();
      expect(original.width).toBeGreaterThanOrEqual(Math.max(...item.widths));
      expect(original.height).toBeGreaterThan(0);
      const sourceSize = statSync(source).size;
      expect(page).toContain(`src: "/images/carecas-infotec/${item.name}"`);
      expect(page).toContain(`responsiveBase: "${base}.webp"`);
      expect(page).toContain(`widths: [${item.widths.join(", ")}]`);
      expect(page).toContain(`sizes: "${item.sizes}"`);
      let previousSize = 0;
      for (const width of item.widths) {
        const quality = item.q ? ` quality: ${item.q},` : "";
        expect(generator).toContain(`{ source: "${source}", width: ${width},${quality} output: "public${base}-${width}.webp", },`);
        const pipeline = sharp(source).resize({ width, withoutEnlargement: true });
        const variant = await pipeline.webp(item.q ? { quality: item.q, effort: 6 } : { lossless: true, effort: 6 }).toBuffer();
        const meta = await sharp(variant).metadata();
        expect(meta.format).toBe("webp");
        expect(meta.width).toBe(width);
        expect(meta.height).toBe(Math.round(width * original.height! / original.width!));
        expect(variant.length).toBeLessThan(sourceSize);
        expect(variant.length).toBeGreaterThan(previousSize);
        if (item.name === "logo.png") {
          const expected = await sharp(source).resize({ width, withoutEnlargement: true }).flatten({ background: "#f8fbfc" }).raw().toBuffer();
          const actual = await sharp(variant).flatten({ background: "#f8fbfc" }).raw().toBuffer();
          expect(actual.equals(expected)).toBe(true);
        }
        previousSize = variant.length;
      }
    }
  }, 15000);

  it("preserva o fallback e overrides administráveis, sem alterar prioridade dos demais projetos", () => {
    expect(image).toContain("const isManaged = managedSrc !== src");
    expect(image).toContain("const srcSet = !isManaged");
    expect(image).toContain("variantSrc(responsiveBase ?? managedSrc, w)");
    expect(image).toContain("src={managedSrc}");
    expect(renderer).toContain("priority={identity.logo.priority ?? true}");
    expect(renderer).toContain('loading: "eager" as const, fetchPriority: "low" as const');
    expect(sections).toContain("image={{ ...c.image, priority: true }}");
    expect(page).toContain('sizes: "129px",\n      priority: false,');
    expect(page).toContain('managedField: "logoUrl"');
    expect(page).toContain('managedField: "heroImageUrl"');
  });
});
