/**
 * Política de descoberta para páginas locais quando a fonte de publicação
 * fica indisponível. Não publica uma capital presumida sem confirmação.
 */
export function selectInstitutionalCapitals<T extends { slug: string }>(
  capitals: readonly T[],
  publishedSlugs: ReadonlySet<string>,
  unpublishedSlugs: ReadonlySet<string> | null,
): T[] {
  // Consulta de exclusões confirmada: preserva o comportamento normal.
  if (unpublishedSlugs !== null) {
    return capitals.filter((capital) => !unpublishedSlugs.has(capital.slug));
  }
  // Sem confirmação das exclusões: apenas publicações comprovadas.
  return capitals.filter((capital) => publishedSlugs.has(capital.slug));
}


/**
 * Garante descoberta dos serviços que são proprietários de conhecimento editorial.
 * Artigos antigos não entram no sitemap: entram seus destinos canônicos.
 */
export function selectEditorialServiceSitemapSlugs({
  sitemapSlugs,
  solutionSitemapSlugs,
  editorialOwnerSlugs,
  fallbackSlugs,
}: {
  sitemapSlugs: readonly string[];
  solutionSitemapSlugs: readonly string[];
  editorialOwnerSlugs: readonly string[];
  fallbackSlugs: readonly string[];
}): string[] {
  const base = sitemapSlugs.length > 0 ? sitemapSlugs : fallbackSlugs;
  const alreadyInSolutions = new Set(solutionSitemapSlugs);
  const missingEditorialOwners = editorialOwnerSlugs.filter((slug) => !alreadyInSolutions.has(slug));
  return [...new Set([...base, ...missingEditorialOwners])].sort();
}
