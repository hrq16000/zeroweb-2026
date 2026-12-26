import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync, statSync } from "node:fs";
import sharp from "sharp";

const page = readFileSync("src/components/site/RBeautyEditorialView.tsx", "utf8");
const route = readFileSync("src/routes/portfolio.r_beauty.tsx", "utf8");
const generator = readFileSync("scripts/generate-portfolio-perf-images.mjs", "utf8");

describe("Performance das imagens — R_Beauty", () => {
  it("entrega a foto de resultado em WebP responsivo no tamanho do slot, preservando o JPEG original", async () => {
    const source = "public/images/volume-egipcio-fios-w.jpg";
    expect(existsSync(source)).toBe(true);
    const base = "/images/_generated/r-beauty/volume-egipcio-fios-w";
    const original = await sharp(source).metadata();
    expect(original.format).toBe("jpeg");
    expect(original.width).toBe(1200);
    expect(original.height).toBe(800);
    const originalSize = statSync(source).size;
    // _generated/ é ignorado no Git e o gate de unidades roda antes do prebuild.
    // Valida o contrato exato do gerador e reproduz a mesma conversão na memória,
    // inclusive em checkout limpo; o prebuild valida os arquivos reais no disco.
    let previousSize = 0;
    for (const width of [480, 896]) {
      const file = `public${base}-${width}.webp`;
      const normalizedGenerator = generator.replace(/\s+/g, " ");
      expect(normalizedGenerator).toContain(
        `{ source: "${source}", width: ${width}, quality: 92, output: "${file}", },`,
      );
      const variant = await sharp(source)
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 92, effort: 6 })
        .toBuffer();
      const meta = await sharp(variant).metadata();
      expect(meta.format).toBe("webp");
      expect(meta.width).toBe(width);
      expect(meta.height).toBe(Math.round(width * 800 / 1200));
      expect(variant.length).toBeLessThan(originalSize);
      expect(variant.length).toBeGreaterThan(previousSize);
      previousSize = variant.length;
    }
    const tag = [...page.matchAll(/<img\b[\s\S]*?\/>/g)].map(([t]) => t).find((t) => t.includes("volume-egipcio"))!;
    expect(tag).toContain(`src="${base}-896.webp"`);
    expect(tag).toContain(`${base}-480.webp 480w`);
    expect(tag).toContain(`${base}-896.webp 896w`);
    expect(tag).toContain('sizes="(min-width: 1024px) 896px, calc(100vw - 32px)"');
    expect(tag).toContain('loading="lazy"');
    expect(tag).toContain('decoding="async"');
    expect(tag).toContain("width={1200} height={800}");
    expect(tag).toContain('img.src = "/images/volume-egipcio-fios-w.jpg"');
  });

  it("oferece o flyer no tamanho exato do slot desktop (440w) no srcset e no preload", () => {
    expect(existsSync("public/images/r-beauty/flyer-440.webp")).toBe(true);
    const flyer = [...page.matchAll(/<img\b[\s\S]*?\/>/g)].map(([t]) => t).find((t) => t.includes("flyer-520.webp"))!;
    expect(flyer).toContain("/images/r-beauty/flyer-440.webp 440w");
    expect(flyer).toContain('fetchPriority="high"');
    expect(route).toContain("/images/r-beauty/flyer-440.webp 440w");
    expect(route).toContain('rel: "preload"');
  });

  it("usa um favicon leve em vez do logo de 1254px", () => {
    expect(existsSync("public/images/r-beauty-icon-192.webp")).toBe(true);
    expect(route).toContain('const ICON = "/images/r-beauty-icon-192.webp"');
    expect(route).toContain('rel: "icon"');
  });
});
