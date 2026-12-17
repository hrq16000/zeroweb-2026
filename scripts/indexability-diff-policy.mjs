export function classifyIndexabilityDelta(before, after, {
  expectedUnpublishedDraft = false,
  newDraft = false,
  beforeInSitemap = false,
  afterInSitemap = false,
  redirectTargetInSitemap = false,
  allowIntentionalNoindex = false,
} = {}) {
  if (before && !after) return { hard: true, reason: "rota removida", schemaDelta: 0 };
  if (!before || !after) return { hard: false, reason: "", schemaDelta: 0 };

  // Uma rota nova de demonstração pode nascer somente como rascunho protegido.
  // A exceção nunca se aplica a uma página que já foi pública.
  const draftTransition =
    (expectedUnpublishedDraft === true || newDraft === true) &&
    before.status === 404 &&
    after.status === 200;
  if (draftTransition) {
    const reasons = [];
    if (beforeInSitemap || afterInSitemap) reasons.push("rascunho presente no sitemap");
    if (!after.noindex) reasons.push("rascunho sem noindex");
    if (!after.route?.startsWith("/portfolio/") ||
        after.canonical !== `https://0web.com.br${after.route}`) reasons.push("canonical inválida no rascunho");
    if (before.redirectedTo || after.redirectedTo) reasons.push("rascunho redirecionado");
    for (const problem of after.problems ?? []) {
      if (!["noindex", "nofollow"].includes(problem)) reasons.push(problem);
    }
    return {
      hard: reasons.length > 0,
      reason: reasons.join("; ") || "novo rascunho não indexável; publicação ainda pendente",
      schemaDelta: (after.schemas?.length ?? 0) - (before.schemas?.length ?? 0),
    };
  }

  const redirectTarget = after.redirectedTo?.replace(/\/$/, "") || after.redirectedTo;
  let redirectCanonicalPath = null;
  try {
    const canonicalUrl = new URL(after.canonical);
    if (canonicalUrl.origin === "https://0web.com.br") {
      redirectCanonicalPath = canonicalUrl.pathname.replace(/\/$/, "") || "/";
    }
  } catch {
    // Canonical inválida continua sendo tratada pelo gate abaixo.
  }
  const editorialSource = typeof after.route === "string" &&
    /^\/(?:blog(?:\/|$)|blog-skyscraper(?:\/|$))/.test(after.route);
  const verifiedEditorialRedirect =
    editorialSource &&
    beforeInSitemap === true &&
    after.redirectStatus === 301 &&
    after.status === 200 &&
    typeof redirectTarget === "string" &&
    (redirectTarget === "/servicos" || redirectTarget.startsWith("/servicos/")) &&
    redirectCanonicalPath === redirectTarget &&
    redirectTargetInSitemap === true &&
    !after.noindex &&
    !after.nofollow;
  if (verifiedEditorialRedirect) {
    return {
      hard: false,
      reason: `redirect 301 verificado para ${redirectTarget}`,
      schemaDelta: (after.schemas?.length ?? 0) - (before.schemas?.length ?? 0),
    };
  }

  // Uma página explicitamente allowlisted pode sair do sitemap ao virar noindex,follow,
  // desde que continue respondendo 200 e já estivesse publicada antes. A exceção
  // não permite nofollow, erro HTTP, reindexação no sitemap nem perda de canonical existente.
  const verifiedNoindexRetirement =
    allowIntentionalNoindex === true &&
    beforeInSitemap === true &&
    afterInSitemap === false &&
    before.status === 200 &&
    after.status === 200 &&
    after.noindex === true &&
    after.nofollow === false &&
    (!before.canonical || before.canonical === after.canonical);
  if (verifiedNoindexRetirement) {
    return {
      hard: false,
      reason: "noindex,follow intencional verificado; página permanece acessível e fora do sitemap",
      schemaDelta: (after.schemas?.length ?? 0) - (before.schemas?.length ?? 0),
    };
  }

  const reasons = [];
  if (before.status === 200 && after.status !== 200) reasons.push(`status ${before.status}→${after.status}`);
  if (before.canonical && !after.canonical) reasons.push("canonical removida");
  if (before.canonical && after.canonical && before.canonical !== after.canonical) reasons.push("canonical alterada");
  if (!before.noindex && after.noindex) reasons.push("noindex introduzido");
  if (!before.nofollow && after.nofollow) reasons.push("nofollow introduzido");

  const beforeProblems = new Set(before.problems ?? []);
  const afterProblems = new Set(after.problems ?? []);
  if (!beforeProblems.has("ausente do sitemap") && afterProblems.has("ausente do sitemap")) {
    reasons.push("removida do sitemap");
  }

  return {
    hard: reasons.length > 0,
    reason: reasons.join("; "),
    schemaDelta: (after.schemas?.length ?? 0) - (before.schemas?.length ?? 0),
  };
}
