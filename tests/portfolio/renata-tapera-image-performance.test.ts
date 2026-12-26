import { describe, expect, it } from "bun:test";
import { readFileSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import sharp from "sharp";

const renata = readFileSync("src/components/site/RenataBeautyView.tsx", "utf8");
const route = readFileSync("src/routes/portfolio.renata-beauty.tsx", "utf8");
const tapera = readFileSync("src/components/site/TaperaVelhaPage.tsx", "utf8");
const dir = "public/images/renata-beauty";
const sha = (path: string) => createHash("sha256").update(readFileSync(path)).digest("hex");

describe("Performance focal — Renata Beauty e Tapera Velha", () => {
  it("mantém o srcset da hero e preload sincronizados, com variante 400w para o slot 394px", async () => {
    const srcset = '/images/renata-beauty/hero-384.webp 384w, /images/renata-beauty/hero-400.webp 400w, /images/renata-beauty/hero-640.webp 640w, /images/renata-beauty/hero.webp 1024w';
    const sizes = '(min-width: 640px) 394px, min(354px, calc(100vw - 56px))';
    expect(renata).toContain(`srcSet="${srcset}"`);
    expect(route).toContain(`imageSrcSet: "${srcset}"`);
    expect(renata).toContain(`sizes="${sizes}"`);
    expect(route).toContain(`imageSizes: "${sizes}"`);
    expect(route).toContain('href: "/images/renata-beauty/hero-400.webp"');
    const hero = await sharp(`${dir}/hero-400.webp`).metadata();
    expect(hero.width).toBe(400); expect(hero.height).toBe(600);
    expect(statSync(`${dir}/hero-400.webp`).size).toBeLessThan(statSync(`${dir}/hero-640.webp`).size);
    expect(renata).toContain('loading="eager"\n                  fetchPriority="high"');
  });
  it("preserva o JPG legado e usa derivados WebP somente no simulador da Renata", async () => {
    expect(renata).toContain('currentServiceObj.id === "egipcio" ? <PortfolioImage');
    expect(renata).toContain('src="/images/renata-beauty/volume-egipcio.webp" widths={[360,480,640,960,1200]}');
    expect(renata).toContain('src={currentServiceObj.image}');
    const original = 'public/images/volume-egipcio-fios-w.jpg';
    const info = await sharp(original).metadata(); expect(info.width).toBe(1200); expect(info.height).toBe(800);
    for (const width of [360,480,640,960,1200]) {
      const file = `${dir}/volume-egipcio-${width}.webp`;
      const data = await sharp(file).metadata(); expect(data.width).toBe(width);
      expect(Math.abs((data.height ?? 0) - width*2/3)).toBeLessThan(1);
      expect(statSync(file).size).toBeLessThan(statSync(original).size);
    }
    expect(sha(`${dir}/volume-egipcio.webp`)).toBe(sha(`${dir}/volume-egipcio-1200.webp`));
  });
  it("mantém IDs e qualidade da galeria e seleciona a dimensão do slot", () => {
    expect(renata).toContain('[320, 400, 480, 600].map(width =>');
    expect(renata).toContain('fit=crop&w=${width}&q=80 ${width}w');
    for (const id of ['photo-1522337360788-8b13dee7a37e','photo-1512496015851-a90fb38ba796','photo-1632345031435-8727f6897d53']) {
      expect(renata).toContain(`${id}?auto=format&fit=crop&w=600&q=80`);
      expect(renata).toContain(`srcSet={gallerySrcSet("${id}")}`);
    }
  });
  it("estima os slots reais dos grids Tapera sem adicionar novas larguras Cloudinary", () => {
    const comboTag = tapera.match(/<PortfolioImage src=\{combo.image\}[^>]+\/>/)?.[0] ?? "";
    const pizzaTag = tapera.match(/<PortfolioImage src=\{pizza.image\}[^>]+\/>/)?.[0] ?? "";
    expect(comboTag).toContain('cloudinaryWidths={[320, 480, 560]}');
    expect(pizzaTag).toContain('cloudinaryWidths={[240, 320, 360]}');
    expect(comboTag).toContain('(min-width:1101px) calc(22vw - 12px)');
    expect(pizzaTag).toContain('(min-width:1101px) calc(17.6vw - 11px)');
    expect(comboTag).toContain('(min-width:781px)'); expect(pizzaTag).toContain('(min-width:781px)');
    const desktop = 1350;
    expect(0.22 * desktop - 12).toBeLessThanOrEqual(320);
    expect(0.176 * desktop - 11).toBeLessThanOrEqual(240);
  });
});
