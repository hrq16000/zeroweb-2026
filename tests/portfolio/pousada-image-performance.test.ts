import { describe, expect, it } from "bun:test";
import { readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import sharp from "sharp";

const page = readFileSync("src/components/site/PousadaAzulAtlanticaPage.tsx", "utf8");
const route = readFileSync("src/routes/portfolio.$slug.tsx", "utf8");
const intro = readFileSync("src/styles/pousada-azul-atlantica-intro.css", "utf8");
const styles = readFileSync("src/styles/pousada-azul-atlantica.css", "utf8");
const dir = "public/images/pousada-azul-atlantica";
const digest = (path: string) => createHash("sha256").update(readFileSync(path)).digest("hex");

describe("Pousada Azul Atlântica — media and first paint", () => {
  it("selects actual, smaller gallery variants with the original available for high DPR", async () => {
    const tags = [...page.matchAll(/<PortfolioImage\b[^>]*\/>/gs)].map(([tag]) => tag);
    expect(tags).toHaveLength(3);
    for (const name of ["fachada", "casal", "entrada"]) {
      const tag = tags.find(t => t.includes(`src="/images/pousada-azul-atlantica/${name}.webp"`));
      expect(tag).toBeDefined();
      expect(tag).toContain("widths={[320,520,640,800,1000]}");
      expect(tag).toContain('loading="lazy" decoding="async"');
      const original = `${dir}/${name}.webp`;
      const source = await sharp(original).metadata();
      expect(source.width).toBe(1000);
      for (const width of [320,520,640,800]) {
        const variant = `${dir}/${name}-${width}.webp`;
        const image = await sharp(variant).metadata();
        expect(image.width).toBe(width);
        expect(Math.abs((image.height ?? 0) - (source.height ?? 0) * width / 1000)).toBeLessThan(1);
        expect(statSync(variant).size).toBeLessThan(statSync(original).size);
      }
      expect(digest(`${dir}/${name}-1000.webp`)).toBe(digest(original));
    }
    expect(page).toContain('loading="eager" decoding="async" width="520" height="693" src={HERO}');
    expect(page).toContain('fetchPriority="high"');
  });
  it("keeps exact licensed font binaries and no blocking remote font stylesheet in the Pousada head", () => {
    const start = route.indexOf('if (loaderData?.slug === "pousada-azul-atlantica")');
    expect(start).toBeGreaterThan(-1);
    const head = route.slice(start, route.indexOf('// Descoberta editorial', start));
    expect(head).not.toContain('fonts.googleapis.com');
    expect(head).toContain('href:"/fonts/tapera-velha/playfair-latin-500-700.woff2"');
    expect(head).toContain('href:"/fonts/tapera-velha/dm-sans-latin.woff2"');
    expect(intro).toContain('font-family:"PAA Text";font-style:normal;font-weight:400 800;font-display:swap');
    expect(intro).toContain('font-family:"PAA Editorial";font-style:normal;font-weight:500 700;font-display:swap');
    expect(styles).toContain('"PAA Text"');
    expect(styles).toContain('"PAA Editorial"');
    expect(digest("public/fonts/tapera-velha/dm-sans-latin.woff2")).toBe("9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543");
    expect(digest("public/fonts/tapera-velha/playfair-latin-500-700.woff2")).toBe("e0c764a8e9e1cce92163c55bac4b2ad6cd4cf8c696ce2289ab5c41565e65b7e2");
  });
});
