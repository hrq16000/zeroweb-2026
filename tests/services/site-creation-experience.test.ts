import { expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";

const route = readFileSync("src/routes/servicos.$slug.tsx", "utf8");
const view = readFileSync("src/components/site/SiteCreationExperience.tsx", "utf8");
const css = readFileSync("src/components/site/site-creation-experience.css", "utf8");

test("editorial experience is exclusive to creation of sites and keeps the transactional route", () => {
  expect(route).toContain('const isSiteCreation = slug === "criacao-de-sites";');
  expect(route).toContain("{isSiteCreation && <SiteCreationShowcase />}");
  expect(route).toContain("title={data.h1}");
  expect(route).toContain("priceLabel={priceLabel}");
  expect(route).toContain("<ServicePurchasePanel");
  expect(route).toContain("<ProductActionGate");
  expect(route).toContain("<ServiceKnowledge serviceSlug={slug}");
  expect(route).toContain("const url = absUrl(");
  expect(view).not.toMatch(/wa\.me|api\.whatsapp|tel:|<form/);
  expect(view).toContain('href="#contratar-site"');
});
test("uses existing project media and no autoplay or fabricated claims", () => {
  for (const slug of ["jkl-decor","old-school-bakecheri","pousada-azul-atlantica","barbearia-do-guizao"]) {
    expect(existsSync(`public/images/site-profissional/editorial/${slug}-390.webp`)).toBe(true);
    expect(existsSync(`public/images/site-profissional/editorial/${slug}-640.webp`)).toBe(true);
  }
  expect(existsSync("public/images/site-profissional/galeria/pousada-navegacao.webm")).toBe(true);
  expect(view).toContain('preload="none"');
  expect(view).not.toContain("autoPlay");
  expect(view).toContain("esboço ilustrativo");
});
test("keyboard and motion alternatives are preserved", () => {
  expect(view).toContain('aria-pressed={index === active}');
  expect(view).toContain('type="range"');
  expect(view).toContain('htmlFor="sce-reveal"');
  expect(css).toContain("prefers-reduced-motion:reduce");
  expect(css).toContain(":focus-visible");
  expect(css).toContain("@supports(animation-timeline:view())");
});

test("hero copy is concise and the complete catalog description remains available", () => {
  const summary = view.match(/<p className="sce-summary">([^<]+)<\/p>/)?.[1];
  expect(summary).toBeDefined();
  expect(summary!.length).toBeLessThan(160);
  expect(route).toContain('<p className="text-base text-muted-foreground leading-relaxed">{data.description}</p>');
  expect(view).not.toContain("{description}");
});
