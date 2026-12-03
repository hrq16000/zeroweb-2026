import { expect, test } from "bun:test";
import {
  buildApprovedPortfolioEntries,
  normalizePortfolioSitemapOverride,
} from "./portfolio-sitemap.server";
import { PORTFOLIO_PROTOTYPES } from "./portfolio-site-registry";
import portfolioCatalog from "@/config/portfolio-catalog.json";

test("sitemap do portfólio é derivado do catálogo aprovado", () => {
  const paths = buildApprovedPortfolioEntries().map((entry) => entry.path);
  expect(paths).toContain("/portfolio");
  expect(paths).toContain("/portfolio/manu-pasteis");
  expect(paths).toContain("/portfolio/confeitaria-sabor-da-realeza");
  expect(paths).toContain("/portfolio/sao-francisco-pet-center"); // portfólio editorial 0WEB
  expect(new Set(paths).size).toBe(paths.length);
});

test("override despublicado remove somente o slug correspondente", () => {
  const paths = buildApprovedPortfolioEntries([{ slug: "manu-pasteis", published: false }]).map(
    (entry) => entry.path,
  );
  expect(paths).not.toContain("/portfolio/manu-pasteis");
  expect(paths).toContain("/portfolio/galileu-locacao-brinquedos");
});

test("demonstração da 0WEB não duplica entrada e admite despublicação explícita", () => {
  const path = "/portfolio/sao-francisco-pet-center";
  const entries = buildApprovedPortfolioEntries();
  expect(entries.filter((entry) => entry.path === path).length).toBe(1);
  const unpublished = buildApprovedPortfolioEntries([{ slug: "sao-francisco-pet-center", published: false }]);
  expect(unpublished.map((entry) => entry.path)).not.toContain(path);
});

test("sitemap e meta robots concordam mesmo com published=true em rascunho/importado/arquivado", () => {
  const path = "/portfolio/manu-pasteis";
  for (const lifecycle_status of ["draft", "imported", "archived"]) {
    const override = normalizePortfolioSitemapOverride({
      slug: "manu-pasteis",
      published: true,
      lifecycle_status,
    });
    expect(buildApprovedPortfolioEntries([override]).map((entry) => entry.path)).not.toContain(path);
  }
  for (const lifecycle_status of ["published", null]) {
    const override = normalizePortfolioSitemapOverride({
      slug: "manu-pasteis",
      published: true,
      lifecycle_status,
    });
    expect(buildApprovedPortfolioEntries([override]).map((entry) => entry.path)).toContain(path);
  }
  const managed = normalizePortfolioSitemapOverride({
    slug: "managed-qa-lifecycle",
    project_kind: "managed",
    published: true,
    lifecycle_status: "draft",
  });
  expect(buildApprovedPortfolioEntries([managed]).map((entry) => entry.path))
    .not.toContain("/portfolio/managed-qa-lifecycle");
});

test("Dona Garimpeira permanece fora do sitemap enquanto o registro for draft", () => {
  const paths = buildApprovedPortfolioEntries().map((entry) => entry.path);
  expect(paths).not.toContain("/portfolio/dona-garimpeira-brecho");
  expect(new Set(paths).size).toBe(paths.length);
});

test("noindex explícito prevalece sobre publicação de catálogo e override runtime", () => {
  const slug = "manu-pasteis";
  const path = `/portfolio/${slug}`;
  const catalog = [{ slug, status: "published", live: true, indexable: false }];
  expect(buildApprovedPortfolioEntries([], catalog).map((entry) => entry.path)).not.toContain(path);
  expect(buildApprovedPortfolioEntries([{ slug, published: true }], catalog).map((entry) => entry.path)).not.toContain(path);
  expect(buildApprovedPortfolioEntries([], [{ ...catalog[0], indexable: true }]).map((entry) => entry.path)).toContain(path);
});

test("F1 — os sete drafts permanecem fora e JK permanece indexável", () => {
  const drafts = [
    "dona-garimpeira-brecho",
    "salgados-da-fran",
    "panificadora-doce-coracao-santo-antonio",
    "infinito-spa",
    "espaco-marli-nails-guaratuba",
    "bpl-locacoes-de-brinquedos",
    "toop-assados",
  ];
  const overrides = drafts.map((slug) => ({ slug, published: true }));
  const paths = buildApprovedPortfolioEntries(overrides).map((entry) => entry.path);
  for (const slug of drafts) {
    expect(paths).not.toContain(`/portfolio/${slug}`);
    expect(portfolioCatalog.find((item) => item.slug === slug)?.status).toBe("draft");
    expect(portfolioCatalog.find((item) => item.slug === slug)?.indexable).toBe(false);
    expect(PORTFOLIO_PROTOTYPES.find((item) => item.slug === slug)?.indexable).toBe(false);
  }
  expect(paths.filter((path) => path === "/portfolio/jk-delicias-gourmet")).toHaveLength(1);
  expect(portfolioCatalog.find((item) => item.slug === "jk-delicias-gourmet")?.status).toBe("published");
  expect(PORTFOLIO_PROTOTYPES.find((item) => item.slug === "jk-delicias-gourmet")?.indexable).toBe(true);
});

test("allowlist editorial não sobrepõe veto explícito do catálogo", () => {
  const slug = "sao-francisco-pet-center";
  const catalog = [{ slug, status: "draft", live: true, indexable: false }];
  const entries = buildApprovedPortfolioEntries([{ slug, published: true }], catalog);
  expect(entries.map((entry) => entry.path)).not.toContain(`/portfolio/${slug}`);
});
