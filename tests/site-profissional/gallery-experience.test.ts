import { describe, expect, test } from "bun:test";
import { readFileSync, statSync } from "node:fs";
const route = readFileSync("src/routes/site-profissional.tsx", "utf8");
const gallery = readFileSync("src/components/site-profissional/CampaignGallery.tsx", "utf8");
const css = readFileSync("src/styles/site-profissional-gallery.css", "utf8");
describe("Galeria viva de projetos 0WEB", () => {
  test("11 casos com slugs próprios, CTA do diagnóstico preservado", () => {
    const slugs = [...gallery.matchAll(/slug: "([^"]+)"/g)].map((m) => m[1]);
    expect(slugs).toHaveLength(11);
    expect(new Set(slugs).size).toBe(11);
    expect(route).toContain("<CampaignGallery />");
    expect(route).toContain("<CampaignCreationScene step={i} />");
    expect(route).toContain("siteProfessionalNativeAction(Route.useSearch())");
    expect(route.match(/<SiteQuiz\b/g)?.length).toBe(1);
  });
  test("mídia própria, vídeo condicionado a clique, sem reprodução no carregamento", () => {
    expect(gallery).toContain("{playing ? (");
    expect(gallery).toContain("onClick={() => startAt(0)}");
    expect(gallery).toContain("flushSync(() => setPlaying(true))");
    expect(gallery).toContain("media.play().catch");
    expect(gallery).toContain("sp-film-retry");
    expect(gallery).toContain("Abrir vídeo MP4 em outra aba");
    expect(gallery).toContain("onLoadedMetadata");
    expect(gallery).toContain("onTimeUpdate");
    expect(gallery).not.toContain("autoPlay");
    expect(gallery).toContain('loading="lazy"');
    expect(gallery).toContain("playsInline");
    expect(gallery).toContain('preload="metadata"');
    expect(gallery).not.toMatch(/youtube\.com|vimeo\.com|wa\.me|https?:\/\//);
    expect(
      statSync("public/images/site-profissional/galeria/pousada-navegacao.mp4").size,
    ).toBeLessThan(1_500_000);
    expect(
      statSync("public/images/site-profissional/galeria/pousada-poster.webp").size,
    ).toBeLessThan(60_000);
  });
  test("capítulos reais e mídia leve, sem dependência nova", () => {
    for (const n of [0, 3, 6]) {
      expect(gallery).toContain(`pousada-scene-${n}.webp`);
      expect(
        statSync(`public/images/site-profissional/galeria/pousada-scene-${n}.webp`).size,
      ).toBeLessThan(20_000);
    }
    expect(gallery).toContain("Capítulos da demonstração");
    expect(css).toContain(".sp-film-scenes");
  });
  test("filtros, navegação acessível por teclado, movimento reduzido e scroll local", () => {
    expect(gallery).toContain("aria-pressed={g === group}");
    expect(gallery).toContain('aria-live="polite"');
    expect(gallery).toContain("tabIndex={0}");
    expect(css).toContain("scroll-snap-type: x mandatory");
    expect(css).toContain("prefers-reduced-motion: reduce");
  });
});
