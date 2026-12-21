import { describe, expect, test } from "bun:test";
import { selectEditorialServiceSitemapSlugs } from "../../src/lib/sitemap-publication-policy";

describe("editorial service sitemap ownership", () => {
  test("adds missing canonical knowledge owners without duplicating solution sitemap URLs", () => {
    const slugs = selectEditorialServiceSitemapSlugs({
      sitemapSlugs: ["marketing-digital", "criacao-de-sites"],
      solutionSitemapSlugs: ["landing-pages"],
      editorialOwnerSlugs: ["marketing-digital", "landing-pages", "chatbot-whatsapp"],
      fallbackSlugs: ["fallback-service"],
    });
    expect(slugs).toEqual(["chatbot-whatsapp", "criacao-de-sites", "marketing-digital"]);
  });

  test("keeps the existing static fallback when the database has no sitemap rows", () => {
    const slugs = selectEditorialServiceSitemapSlugs({
      sitemapSlugs: [],
      solutionSitemapSlugs: [],
      editorialOwnerSlugs: ["chatbot-whatsapp"],
      fallbackSlugs: ["fallback-service", "chatbot-whatsapp"],
    });
    expect(slugs).toEqual(["chatbot-whatsapp", "fallback-service"]);
  });
});
