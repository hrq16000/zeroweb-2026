import { describe, expect, it } from "vitest";
import {
  applyPortfolioRuntime,
  sanitizePortfolioRuntimeRow,
  type PortfolioRuntimeBase,
} from "./portfolio-runtime";

const base: PortfolioRuntimeBase = {
  slug: "paulo-mestre-de-obras",
  title: "Paulo Mestre de Obras",
  description: "Descrição do registry.",
  canonicalUrl: "https://0web.com.br/portfolio/paulo-mestre-de-obras",
  socialImage: "https://0web.com.br/images/paulo-mestre-de-obras/capa.webp",
  logoUrl: "https://0web.com.br/images/paulo-mestre-de-obras/logo.webp",
};

describe("resolver de runtime do portfólio", () => {
  it("sem linha no banco mantém exatamente o registry e segue indexável", () => {
    const eff = applyPortfolioRuntime(base, null);
    expect(eff.title).toBe(base.title);
    expect(eff.description).toBe(base.description);
    expect(eff.socialImage).toBe(base.socialImage);
    expect(eff.robots).toContain("index,follow");
    expect(eff.overriddenFields).toEqual([]);
  });

  it("registry não indexável mantém noindex mesmo sem override ou com override publicado", () => {
    const draftBase: PortfolioRuntimeBase = {
      ...base,
      lifecycle: "draft",
      published: false,
      indexable: false,
    };
    const withoutOverride = applyPortfolioRuntime(draftBase, null);
    expect(withoutOverride.lifecycle).toBe("draft");
    expect(withoutOverride.published).toBe(false);
    expect(withoutOverride.indexable).toBe(false);
    expect(withoutOverride.robots).toBe("noindex,nofollow");

    const publishedOverride = sanitizePortfolioRuntimeRow("paulo-mestre-de-obras", {
      lifecycle_status: "published",
      published: true,
    });
    const protectedByRegistry = applyPortfolioRuntime(draftBase, publishedOverride);
    expect(protectedByRegistry.indexable).toBe(false);
    expect(protectedByRegistry.robots).toBe("noindex,nofollow");
  });

  it("demonstração editorial não promove o estado comercial nem adota canonical divergente", () => {
    const ov = sanitizePortfolioRuntimeRow("paulo-mestre-de-obras", {
      lifecycle_status: "draft", published: false, canonical_url: "https://0web.com.br/portfolio/outro",
    });
    const eff = applyPortfolioRuntime({ ...base, lifecycle: "draft", published: false, indexable: true, editorialIndexable: true }, ov);
    expect(eff.robots).toContain("index,follow");
    expect(eff.published).toBe(false);
    expect(eff.lifecycle).toBe("draft");
    expect(eff.canonicalUrl).toBe(base.canonicalUrl);
  });

  it("override do banco tem precedência sobre o registry", () => {
    const ov = sanitizePortfolioRuntimeRow("paulo-mestre-de-obras", {
      seo_title: "Novo título administrado",
      seo_description: "Nova descrição vinda do painel.",
      lifecycle_status: "published",
      published: true,
    });
    const eff = applyPortfolioRuntime(base, ov);
    expect(eff.title).toBe("Novo título administrado");
    expect(eff.description).toBe("Nova descrição vinda do painel.");
    expect(eff.overriddenFields).toContain("title");
  });

  it("campo vazio no banco faz rollback automático para o registry", () => {
    const ov = sanitizePortfolioRuntimeRow("paulo-mestre-de-obras", {
      seo_title: "   ",
      published: true,
      lifecycle_status: "published",
    });
    const eff = applyPortfolioRuntime(base, ov);
    expect(eff.title).toBe(base.title);
  });


  it("rejeita overrides SEO acima dos limites e preserva fallback versionado", () => {
    const ov = sanitizePortfolioRuntimeRow("paulo-mestre-de-obras", {
      seo_title: "T".repeat(66),
      seo_description: "D".repeat(166),
      published: true,
      lifecycle_status: "published",
    });
    expect(ov?.seoTitle).toBeUndefined();
    expect(ov?.seoDescription).toBeUndefined();

    const eff = applyPortfolioRuntime(base, ov);
    expect(eff.title).toBe(base.title);
    expect(eff.description).toBe(base.description);
  });

  it("normaliza metadata base longa sem alterar a fonte editorial", () => {
    const longDescription =
      "Descrição editorial completa com contexto suficiente para ultrapassar o limite de metadata, mantendo fatos úteis e sem cortar palavras no meio durante a normalização do head da página.";
    expect(longDescription.length).toBeGreaterThan(165);

    const eff = applyPortfolioRuntime(
      { ...base, description: longDescription, title: "T".repeat(70) },
      null,
    );

    expect(eff.description.length).toBeLessThanOrEqual(165);
    expect(eff.description.endsWith(" ")).toBe(false);
    expect(eff.title.length).toBeLessThanOrEqual(65);
    expect(longDescription.length).toBeGreaterThan(eff.description.length);
  });

  it("social image override e socialVersion chegam ao og:image", () => {
    const ov = sanitizePortfolioRuntimeRow("paulo-mestre-de-obras", {
      social_image_url: "/api/public/portfolio-asset/paulo/social-2.webp",
      social_version: "v7",
      published: true,
      lifecycle_status: "published",
    });
    const eff = applyPortfolioRuntime(base, ov);
    expect(eff.socialImage).toBe("/api/public/portfolio-asset/paulo/social-2.webp?v=v7");
  });

  it("bloqueia contato operacional, HTML e URL externa", () => {
    const ov = sanitizePortfolioRuntimeRow("paulo-mestre-de-obras", {
      seo_title: "Fale https://wa.me/5541999999999",
      seo_description: "<script>alert(1)</script>",
      logo_url: "https://evil.example.com/logo.png",
      canonical_url: "https://concorrente.com/",
      published: true,
    });
    expect(ov?.seoTitle).toBeUndefined();
    expect(ov?.seoDescription).toBeUndefined();
    expect(ov?.logoUrl).toBeUndefined();
    expect(ov?.canonicalUrl).toBeUndefined();
    const eff = applyPortfolioRuntime(base, ov);
    expect(eff.canonicalUrl).toBe(base.canonicalUrl);
    expect(eff.logoUrl).toBe(base.logoUrl);
  });

  it("draft e archived saem do índice", () => {
    for (const status of ["draft", "archived"] as const) {
      const ov = sanitizePortfolioRuntimeRow("x", { lifecycle_status: status, published: false });
      const eff = applyPortfolioRuntime({ ...base, slug: "x" }, ov);
      expect(eff.indexable).toBe(false);
      expect(eff.robots).toBe("noindex,nofollow");
    }
  });

  it("share copy administrável válida fica restrita ao próprio slug", () => {
    const shareCopy = `🔥 A Heloá Gás está de site novo!

Agora ficou mais fácil conhecer os produtos e iniciar o pedido com a equipe.

🌐 Confira:
https://0web.com.br/portfolio/heloa-gas

📲 Consulte disponibilidade pelo site.

#HeloaGas #Piraquara #0WEB`;
    const ov = sanitizePortfolioRuntimeRow("heloa-gas", {
      share_copy: shareCopy,
      published: true,
      lifecycle_status: "published",
    });
    const eff = applyPortfolioRuntime({ ...base, slug: "heloa-gas" }, ov);
    expect(eff.slug).toBe("heloa-gas");
    expect(eff.shareCopy).toBe(shareCopy);
  });

  it("galeria aceita apenas assets internos", () => {
    const ov = sanitizePortfolioRuntimeRow("x", {
      gallery: ["/images/x/a.webp", "https://evil.com/b.png", 42],
      published: true,
    });
    expect(ov?.gallery).toEqual(["/images/x/a.webp"]);
  });
});
