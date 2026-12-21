/**
 * Inventario da malha de sitemaps de dois ambientes.
 * Uma rota presente no domínio publico e ausente no preview nao pode ser
 * ocultada por uma comparacao que olha apenas as paginas HTML da galeria.
 *
 * Páginas locais e categorias sao dependentes de publicação dinâmica; sua
 * ausência no preview gera PENDENCIA VISIVEL, nao uma aprovação de remoção.
 */
const CANONICAL = "https://0web.com.br";
// Redirecionamento 301 comprovado em src/routes/marketplace.tsx.
// Só classifica como correção se o destino canônico existia antes e permanece depois.
const KNOWN_CANONICAL_REDIRECTS = new Map([["/marketplace", "/servicos/marketplace"]]);

function keyFromUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return (url.pathname.replace(/\/$/, "") || "/") + url.search;
  } catch {
    return null;
  }
}

function readInventory(urls) {
  const keys = new Set();
  const duplicatePaths = new Set();
  const nonCanonical = [];
  const invalid = [];
  for (const url of urls) {
    const key = keyFromUrl(url);
    if (!key) {
      invalid.push(url);
      continue;
    }
    if (keys.has(key)) duplicatePaths.add(key);
    keys.add(key);
    if (!url.startsWith(CANONICAL + "/") && url !== CANONICAL) {
      nonCanonical.push(url);
    }
  }
  return {
    keys,
    duplicatePaths: [...duplicatePaths].sort(),
    nonCanonical: nonCanonical.sort(),
    invalid: invalid.sort(),
  };
}

export function classifySitemapInventoryDelta(beforeUrls, afterUrls, {
  verifiedRedirects = [],
  verifiedGone = [],
  intentionalNoindexRoutes = [],
} = {}) {
  if (!Array.isArray(beforeUrls) || !Array.isArray(afterUrls)) {
    throw new TypeError("comparacao exige listas de URLs");
  }
  const before = readInventory(beforeUrls);
  const after = readInventory(afterUrls);
  const disappeared = [...before.keys].filter((key) => !after.keys.has(key)).sort();
  const added = [...after.keys].filter((key) => !before.keys.has(key)).sort();
  // Somente categorias publicadas dinamicamente e capitais institucionais
  // recebem classificação de pendencia. Nenhum portfolio é dispensado.
  const dynamicLocal = disappeared.filter((p) =>
    /^\/criacao-de-site-institucional\/[a-z0-9-]+$/.test(p));
  const dynamicCategories = disappeared.filter((p) =>
    /^\/categoria\/[a-z0-9-]+$/.test(p));
  const uncertain = new Set([...dynamicLocal, ...dynamicCategories]);
  const verifiedRedirectMap = new Map(
    verifiedRedirects.map(({ source, target }) => [source, target]),
  );
  const resolvedRedirects = disappeared.filter((p) => {
    const verifiedTarget = verifiedRedirectMap.get(p);
    if (verifiedTarget) {
      const sourcePath = new URL(p, CANONICAL).pathname;
      const targetPath = verifiedTarget.replace(/\/$/, "") || "/";
      const editorialSource = /^\/(?:blog(?:\/|$)|blog-skyscraper(?:\/|$))/.test(sourcePath);
      const serviceTarget = targetPath === "/servicos" || targetPath.startsWith("/servicos/");
      return editorialSource && serviceTarget &&
        before.keys.has(targetPath) && after.keys.has(targetPath);
    }
    const knownTarget = KNOWN_CANONICAL_REDIRECTS.get(p);
    return Boolean(knownTarget && before.keys.has(knownTarget) && after.keys.has(knownTarget));
  });
  const resolvedGone = disappeared.filter((p) =>
    verifiedGone.includes(p) && new URL(p, CANONICAL).pathname === "/rss.xml");
  const resolvedNoindex = disappeared.filter((p) => intentionalNoindexRoutes.includes(p));
  const noindexStillPublished = intentionalNoindexRoutes.filter((p) => after.keys.has(p));
  const knownRetirements = new Set([...resolvedRedirects, ...resolvedGone, ...resolvedNoindex]);
  const missingProtected = disappeared.filter((p) => !uncertain.has(p) && !knownRetirements.has(p));
  const hardProblems = [
    ...missingProtected.map((p) => "URL estática ausente no preview: " + p),
    ...noindexStillPublished.map((p) => "URL noindex ainda presente no sitemap do preview: " + p),
    ...after.nonCanonical.map((p) => "URL não canônica no preview: " + p),
    ...after.invalid.map((p) => "URL inválida no preview: " + p),
    ...after.duplicatePaths.map((p) => "URL duplicada no preview: " + p),
  ];

  return {
    beforeCount: beforeUrls.length,
    afterCount: afterUrls.length,
    disappeared,
    added,
    dynamicLocal,
    dynamicCategories,
    missingProtected,
    resolvedRedirects,
    resolvedGone,
    resolvedNoindex,
    noindexStillPublished,
    nonCanonical: after.nonCanonical,
    invalid: after.invalid,
    duplicatePaths: after.duplicatePaths,
    hardProblems,
    warnings: [
      ...dynamicLocal.map((p) => "Publicação da capital não verificável no preview: " + p),
      ...dynamicCategories.map((p) => "Categoria dinâmica não verificável no preview: " + p),
    ],
  };
}
