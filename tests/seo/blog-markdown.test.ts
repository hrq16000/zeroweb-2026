import { describe, expect, test } from "bun:test";
import {
  normalizeEditorialHref,
  parseBlogMarkdown,
  parseBlogMarkdownInline,
  resolveEditorialContactIntent,
} from "../../src/lib/blog-markdown";

describe("editorial Markdown rendering", () => {
  test("converts headings, paragraphs and lists into semantic blocks", () => {
    const blocks = parseBlogMarkdown("## Guia\n\nTexto introdutório.\n\n- Primeiro\n- Segundo\n\n### Etapa");
    expect(blocks.map((block) => block.type)).toEqual([
      "heading",
      "paragraph",
      "unordered-list",
      "heading",
    ]);
    expect(blocks[0]).toEqual({ type: "heading", level: 2, value: "Guia" });
    expect(blocks[2]).toEqual({ type: "unordered-list", items: ["Primeiro", "Segundo"] });
  });

  test("converts Markdown tables into structured header and row data", () => {
    expect(parseBlogMarkdown("| Canal | Objetivo |\n| --- | :---: |\n| SEO | Aquisição |")).toEqual([{
      type: "table",
      headers: ["Canal", "Objetivo"],
      rows: [["SEO", "Aquisição"]],
    }]);
  });

  test("parses emphasis, code and safe links without executing raw HTML", () => {
    const tokens = parseBlogMarkdownInline("**forte** *ênfase* `código` [serviço](/servicos/criacao-de-sites) [inseguro](javascript:alert(1))");
    expect(tokens.filter((token) => token.type === "link")).toEqual([{
      type: "link",
      value: "serviço",
      href: "/servicos/criacao-de-sites",
    }]);
    expect(tokens.some((token) => token.type === "text" && token.value.includes("inseguro"))).toBe(true);
    expect(tokens.some((token) => token.type === "link" && token.href.startsWith("javascript:"))).toBe(false);
  });

  test("rewrites legacy article links directly to their canonical embedded anchors", () => {
    const editorialPosts = [
      { slug: "seo-tecnico", relatedServiceSlug: "criacao-de-sites" },
      { slug: "google-maps", relatedServiceSlug: "marketing-digital" },
    ];
    expect(normalizeEditorialHref("/blog/seo-tecnico", editorialPosts))
      .toBe("/servicos/criacao-de-sites#guia-seo-tecnico");
    expect(normalizeEditorialHref("https://0web.com.br/blog/google-maps?utm_source=old", editorialPosts))
      .toBe("/servicos/marketing-digital?utm_source=old#guia-google-maps");
    expect(normalizeEditorialHref("/blog?utm_source=legacy&cat=SEO", editorialPosts))
      .toBe("/servicos?utm_source=legacy&cat=SEO");
    expect(normalizeEditorialHref("/blog/slug-inexistente", editorialPosts)).toBeNull();
    expect(normalizeEditorialHref("javascript:alert(1)", editorialPosts)).toBeNull();
  });

  test("routes editorial diagnosis links through the current service context", () => {
    expect(resolveEditorialContactIntent(
      "/contato?purpose=diagnosis&source=blog_site_profissional&pagePath=%2Fblog&placement=article",
      {
        postSlug: "site-profissional",
        pagePath: "/servicos/criacao-de-sites",
        serviceSlug: "criacao-de-sites",
      },
    )).toMatchObject({
      purpose: "diagnosis",
      source: "blog_site_profissional",
      pagePath: "/servicos/criacao-de-sites",
      placement: "article",
      serviceSlug: "criacao-de-sites",
      contentSlug: "site-profissional",
    });
  });

  test("defaults bare editorial contact links to a safe contextual diagnosis", () => {
    expect(resolveEditorialContactIntent("/contato", {
      postSlug: "guia-seo-local",
      pagePath: "/servicos/marketing-digital",
      serviceSlug: "marketing-digital",
    })).toMatchObject({
      purpose: "diagnosis",
      source: "editorial_guia-seo-local",
      pagePath: "/servicos/marketing-digital",
      placement: "article",
      serviceSlug: "marketing-digital",
      contentSlug: "guia-seo-local",
    });
  });

  test("does not convert external or non-contact links into 0WEB funnels", () => {
    const context = { postSlug: "guia", pagePath: "/servicos/seo", serviceSlug: "seo" };
    expect(resolveEditorialContactIntent("https://example.com/contato", context)).toBeNull();
    expect(resolveEditorialContactIntent("/servicos/seo", context)).toBeNull();
  });
});
