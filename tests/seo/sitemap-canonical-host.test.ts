import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const sitemapIndex = readFileSync(new URL("../../src/routes/sitemap[.]xml.ts", import.meta.url), "utf8");
const sitemapPages = readFileSync(new URL("../../src/routes/sitemap-pages[.]xml.ts", import.meta.url), "utf8");
const privacyRoute = readFileSync(new URL("../../src/routes/privacidade.tsx", import.meta.url), "utf8");
const primaryPrivacyRoute = readFileSync(new URL("../../src/routes/politica-privacidade.tsx", import.meta.url), "utf8");
const retired = [
  ["/sitemap-blog.xml", "../../src/routes/sitemap-blog[.]xml.ts"],
  ["/sitemap-editorial.xml", "../../src/routes/sitemap-editorial[.]xml.ts"],
  ["/sitemap-skyscraper.xml", "../../src/routes/sitemap-skyscraper[.]xml.ts"],
  ["/rss.xml", "../../src/routes/rss[.]xml.ts"],
] as const;

describe("sitemap editorial retirement R1", () => {
  test("sitemap index publishes only active sitemap families", () => {
    for (const [path] of retired) expect(sitemapIndex).not.toContain(path);
    expect(sitemapIndex).toContain("sitemap-services.xml");
    expect(sitemapIndex).toContain("sitemap-pages.xml");
  });

  test("active pages sitemap excludes retired Blog and RSS URLs", () => {
    expect(sitemapPages).not.toContain('path: "/rss.xml"');
    expect(sitemapPages).not.toContain('path: "/blog"');
    expect(sitemapPages).not.toContain('path: "/blog-skyscraper"');
  });

  test.each(retired)("returns 410 for retired endpoint %s", (_path, file) => {
    const source = readFileSync(new URL(file, import.meta.url), "utf8");
    expect(source).toContain("status: 410");
  });

  test("legacy privacy summary remains accessible but is excluded from indexation", () => {
    expect(privacyRoute).toContain('{ name: "robots", content: "noindex,follow" }');
    expect(sitemapPages).not.toContain('path: "/privacidade"');
    expect(sitemapPages).toContain('path: "/politica-privacidade"');
    expect(primaryPrivacyRoute).toContain('{ name: "robots", content: "index,follow" }');
    expect(primaryPrivacyRoute).toContain('href: "https://0web.com.br/politica-privacidade"');
  });

  test("CI checks active sitemap index and retired endpoints over HTTP", () => {
    const workflow = readFileSync(new URL("../../.github/workflows/portfolio-gates.yml", import.meta.url), "utf8");
    expect(workflow).toContain("scripts/check-sitemap-canonical-host.mjs");
  });
});
