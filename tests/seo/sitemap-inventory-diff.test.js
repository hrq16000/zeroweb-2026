import { describe, expect, it } from "vitest";
import { classifySitemapInventoryDelta } from "../../scripts/sitemap-inventory-diff-policy.mjs";

const urls = (paths) => paths.map((p) => "https://0web.com.br" + p);

describe("inventario sitemap de producao vs preview", () => {
  it("nao acusa divergencia para as mesmas URLs canonicas", () => {
    const report = classifySitemapInventoryDelta(urls(["/", "/portfolio", "/portfolio/centro-mega"]), urls(["/", "/portfolio", "/portfolio/centro-mega"]));
    expect(report.hardProblems).toEqual([]);
    expect(report.warnings).toEqual([]);
  });

  it("bloqueia qualquer URL de portfolio ou pagina estatica ausente", () => {
    const report = classifySitemapInventoryDelta(
      urls(["/", "/portfolio", "/portfolio/centro-mega", "/servicos", "/blog/seo"]),
      urls(["/", "/portfolio"]),
    );
    expect(report.missingProtected).toEqual(["/blog/seo", "/portfolio/centro-mega", "/servicos"]);
    expect(report.hardProblems).toHaveLength(3);
  });


  it("aceita URLs editoriais aposentadas somente com redirect/410 verificados", () => {
    const before = urls([
      "/",
      "/servicos",
      "/servicos/criacao-de-sites",
      "/blog/seo",
      "/blog-skyscraper/guia",
      "/rss.xml",
    ]);
    const after = urls(["/", "/servicos", "/servicos/criacao-de-sites"]);
    const report = classifySitemapInventoryDelta(before, after, {
      verifiedRedirects: [
        { source: "/blog/seo", target: "/servicos/criacao-de-sites" },
        { source: "/blog-skyscraper/guia", target: "/servicos/criacao-de-sites" },
      ],
      verifiedGone: ["/rss.xml"],
    });
    expect(report.resolvedRedirects).toEqual(["/blog-skyscraper/guia", "/blog/seo"]);
    expect(report.resolvedGone).toEqual(["/rss.xml"]);
    expect(report.missingProtected).toEqual([]);
    expect(report.hardProblems).toEqual([]);
  });

  it("aceita somente a URL explicitamente noindex,follow retirada do sitemap", () => {
    const before = urls(["/", "/privacidade", "/portfolio/centro-mega"]);
    const after = urls(["/", "/portfolio/centro-mega"]);
    const report = classifySitemapInventoryDelta(before, after, {
      intentionalNoindexRoutes: ["/privacidade"],
    });
    expect(report.resolvedNoindex).toEqual(["/privacidade"]);
    expect(report.missingProtected).toEqual([]);
    expect(report.hardProblems).toEqual([]);
  });

  it("bloqueia rota não allowlisted e rota noindex que continua no sitemap", () => {
    const before = urls(["/", "/privacidade", "/termos"]);
    const after = urls(["/", "/termos"]);
    const unapproved = classifySitemapInventoryDelta(before, after);
    expect(unapproved.missingProtected).toEqual(["/privacidade"]);
    expect(unapproved.hardProblems).toHaveLength(1);

    const stillPublished = classifySitemapInventoryDelta(before, before, {
      intentionalNoindexRoutes: ["/privacidade"],
    });
    expect(stillPublished.noindexStillPublished).toEqual(["/privacidade"]);
    expect(stillPublished.hardProblems).toContain(
      "URL noindex ainda presente no sitemap do preview: /privacidade",
    );
  });

  it("não aceita redirect editorial sem destino ainda publicado", () => {
    const report = classifySitemapInventoryDelta(
      urls(["/servicos", "/blog/seo"]),
      urls(["/servicos"]),
      { verifiedRedirects: [{ source: "/blog/seo", target: "/servicos/inexistente" }] },
    );
    expect(report.missingProtected).toEqual(["/blog/seo"]);
    expect(report.hardProblems).toHaveLength(1);
  });

  it("explicita 27 capitais + 6 categorias sem inventar publicacao", () => {
    const caps = Array.from({ length: 27 }, (_, i) => "/criacao-de-site-institucional/capital-" + i);
    const cats = Array.from({ length: 6 }, (_, i) => "/categoria/categoria-" + i);
    const report = classifySitemapInventoryDelta(urls(["/portfolio", ...caps, ...cats]), urls(["/portfolio"]));
    expect(report.disappeared).toHaveLength(33);
    expect(report.dynamicLocal).toHaveLength(27);
    expect(report.dynamicCategories).toHaveLength(6);
    expect(report.warnings).toHaveLength(33);
    expect(report.hardProblems).toEqual([]);
  });

  it("nao dispensa nem mascara rotas adicionais ou query de portfolio", () => {
    const report = classifySitemapInventoryDelta(
      urls(["/portfolio/centro-mega?campanha=abc", "/criacao-de-site-institucional"]),
      [],
    );
    expect(report.missingProtected).toHaveLength(2);
  });

  it("bloqueia hostname temporario e URLs invalidas, mesmo com mesmos caminhos", () => {
    const report = classifySitemapInventoryDelta(
      urls(["/blog/mapa", "/portfolio/centro-mega"]),
      ["https://preview.example.com/blog/mapa", "file:///etc/passwd", "not a url", "https://0web.com.br/portfolio/centro-mega"],
    );
    expect(report.disappeared).toEqual([]);
    expect(report.nonCanonical).toEqual(["https://preview.example.com/blog/mapa"]);
    expect(report.invalid).toHaveLength(2);
    expect(report.hardProblems).toHaveLength(3);
  });


  it("não dispensa portfólios nem páginas comuns com uma declaração de redirect editorial", () => {
    const report = classifySitemapInventoryDelta(
      urls(["/servicos", "/portfolio/centro-mega"]),
      urls(["/servicos"]),
      {
        verifiedRedirects: [{ source: "/portfolio/centro-mega", target: "/servicos" }],
        verifiedGone: ["/portfolio/centro-mega"],
      },
    );
    expect(report.missingProtected).toEqual(["/portfolio/centro-mega"]);
    expect(report.hardProblems).toHaveLength(1);
  });

  it("bloqueia entrada duplicada no preview", () => {
    const report = classifySitemapInventoryDelta(
      urls(["/portfolio/x"]),
      urls(["/portfolio/x", "/portfolio/x"]),
    );
    expect(report.duplicatePaths).toEqual(["/portfolio/x"]);
    expect(report.hardProblems).toHaveLength(1);
  });

  it("lista inclusoes sem puni-las como regressao", () => {
    const report = classifySitemapInventoryDelta(
      urls(["/portfolio"]),
      urls(["/portfolio", "/portfolio/novo"]),
    );
    expect(report.added).toEqual(["/portfolio/novo"]);
    expect(report.hardProblems).toEqual([]);
  });
});
