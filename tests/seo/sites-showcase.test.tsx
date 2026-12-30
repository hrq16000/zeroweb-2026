import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";
import { SegmentShowcase } from "../../src/components/segments/SegmentShowcase";
import { experiences } from "../../src/components/segments/catalog";

import { buildApprovedPortfolioEntries } from "../../src/lib/portfolio-sitemap.server";

const approvedPaths = buildApprovedPortfolioEntries().map(({ path }) => path);
const routes = readFileSync("src/routes/sites.$vertical.tsx", "utf8");
const search = { utm_source: "verificacao", utm_campaign: "segmentos" };
const render = (slug?: string) =>
  renderToStaticMarkup(<SegmentShowcase slug={slug} search={search} />);

describe("0WEB • sites por segmento", () => {
  test("preserva o catálogo, a navegação e os três segmentos editoriais", () => {
    const home = readFileSync("src/routes/index.tsx", "utf8");
    const hub = readFileSync("src/routes/sites.index.tsx", "utf8");
    expect(home).toContain('to="/sites"');
    expect(hub).toContain("VERTICAL_LIST.map");
    expect(hub).toContain("Compare aplicações e projetos");
    expect(routes).toContain("SegmentInstitutionalPage vertical={v}");
    for (const slug of ["advocacia", "clinicas", "restaurantes"]) expect(render(slug)).toBe("");
    expect(experiences).toHaveLength(6);
    expect(new Set(experiences.map((e) => e.project)).size).toBe(6);
  });
  const hub = render();
  for (const entry of experiences) {
    test(entry.slug + " tem navegação SSR e projeto próprio com mídia local", () => {
      const page = render(entry.slug);
      expect(page).toContain('class="scene ' + entry.slug + '"');
      expect(page).toContain('href="/sites?utm_source=verificacao');
      expect(hub).toContain('href="/sites/' + entry.slug + "?utm_source=verificacao");
      expect(page).toContain('href="/portfolio/' + entry.project + "?utm_source=verificacao");
      expect(approvedPaths).toContain("/portfolio/" + entry.project);
      for (const match of (page + hub).matchAll(/<img[^>]+src="([^"]+)"/g)) {
        expect(match[1].startsWith("/images/")).toBe(true);
        expect(existsSync("public" + match[1])).toBe(true);
      }
      expect(page).not.toMatch(/wa\.me|whatsapp\.com|tel:|<iframe/);
      expect(page).toContain('href="#solucoes-do-segmento"');
      expect(page).toMatch(/type="range"|aria-pressed=|aria-label="Próxima foto"/);
    });
  }
});
