import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { computeCanonicalRedirect } from "../../src/lib/canonical-redirect.helpers";

const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
const blogData = read("../../src/lib/blog-data.ts");
const servicesData = read("../../src/lib/services-data.ts");
const header = read("../../src/components/site/Header.tsx");
const footer = read("../../src/components/site/Footer.tsx");
const serviceRoute = read("../../src/routes/servicos.$slug.tsx");
const articleRoute = read("../../src/routes/blog.$slug.tsx");
const sitemapIndex = read("../../src/routes/sitemap[.]xml.ts");
const retiredSitemaps = [
  read("../../src/routes/sitemap-blog[.]xml.ts"),
  read("../../src/routes/sitemap-editorial[.]xml.ts"),
  read("../../src/routes/sitemap-skyscraper[.]xml.ts"),
  read("../../src/routes/rss[.]xml.ts"),
];

describe("0WEB editorial information architecture R1", () => {
  test("all 30 editorial records belong to a canonical service page", () => {
    const postSource = blogData.slice(blogData.indexOf("export const posts: BlogPost[]"));
    const blocks = [...postSource.matchAll(/^  \{\n([\s\S]*?)^  \},/gm)].map((match) => match[1] ?? "");
    const serviceSlugs = new Set([...servicesData.matchAll(/^  "([^"]+)": \{/gm)].map((match) => match[1]));
    const unmapped = blocks.filter((block) => !/relatedServiceSlug:\s*"[^"]+"/.test(block));
    const invalid = blocks
      .map((block) => block.match(/relatedServiceSlug:\s*"([^"]+)"/)?.[1] ?? "")
      .filter((service) => service && !serviceSlugs.has(service));
    expect(blocks).toHaveLength(30);
    expect(unmapped).toEqual([]);
    expect(invalid).toEqual([]);
  });

  test("Blog is absent from desktop, mobile and footer navigation", () => {
    expect(header).not.toContain('to: "/blog"');
    expect(footer).not.toContain('to: "/blog"');
    expect(footer).not.toContain('label: "Blog"');
  });

  test("service pages render integrated knowledge and old article routes preserve anchors", () => {
    expect(serviceRoute).toContain("<ServiceKnowledge serviceSlug={slug} />");
    expect(articleRoute).toContain("hash: `guia-${post.slug}`");
    expect(articleRoute).toContain("search: (prev) => prev");
    expect(articleRoute).toContain("statusCode: 301");
  });

  test("the sitemap index no longer advertises editorial-only sitemaps", () => {
    expect(sitemapIndex).not.toContain("sitemap-blog.xml");
    expect(sitemapIndex).not.toContain("sitemap-editorial.xml");
    expect(sitemapIndex).not.toContain("sitemap-skyscraper.xml");
    for (const source of retiredSitemaps) expect(source).toContain("status: 410");
  });

  test.each([
    ["/blog", "/servicos"],
    ["/blog/seo", "/servicos/criacao-de-sites"],
    ["/blog/google-meu-negocio", "/servicos/marketing-digital"],
    ["/blog/sites", "/servicos/criacao-de-sites"],
    ["/blog/landing-pages", "/servicos/landing-pages"],
    ["/blog/ia", "/servicos/automacao-com-ia"],
    ["/blog/trafego-pago", "/servicos/marketing-digital"],
    ["/blog/marketing-local", "/servicos/marketing-digital"],
    ["/blog/automacao", "/servicos/automacao-com-ia"],
    ["/blog/conversao", "/servicos/landing-pages"],
    ["/blog/vendas", "/servicos/marketing-digital"],
    ["/blog/mapa", "/servicos"],
    ["/blog-skyscraper", "/servicos"],
  ])("permanently redirects %s to %s", (from, to) => {
    const decision = computeCanonicalRedirect({
      method: "GET",
      url: `https://0web.com.br${from}?utm_source=legacy`,
      forwardedProto: "https",
      redirects: new Map(),
    });
    expect(decision?.status).toBe(301);
    expect(decision?.location).toBe(`https://0web.com.br${to}?utm_source=legacy`);
  });
});
