export type PortfolioCatalogVisibility = {
  status?: string | null;
  live?: boolean | null;
  indexable?: boolean | null;
};

/** Publicação editorial explícita; não equivale a aprovação comercial. */
export function isPublicPortfolioDemo(item: PortfolioCatalogVisibility): boolean {
  return String(item.status ?? "").trim().toLowerCase() === "draft" &&
    item.live === true && item.indexable === true;
}

/** Descoberta da vitrine: sites publicados e demonstrações públicas autorizadas. */
export function isPublicPortfolioCatalogItem(item: PortfolioCatalogVisibility): boolean {
  const status = String(item.status ?? "").trim().toLowerCase();
  return isPublicPortfolioDemo(item) ||
    ((status === "published" || status === "approved") &&
    item.live !== false && item.indexable !== false);
}
