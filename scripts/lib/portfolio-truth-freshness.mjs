// Contrato opt-in dos novos projetos. Os campos descrevem decisões já
// verificadas pelo responsável, sem inferir fatos a partir do texto da página.
const present = (value) => typeof value === "string" && value.trim().length > 0;
const list = (value) => Array.isArray(value) && value.every(present);
const key = (value) => value.trim().toLowerCase().replace(/\s+/g, " ");
const date = (value) => present(value) && /^\d{4}-\d{2}-\d{2}(?:T.*(?:Z|[+-]\d{2}:\d{2}))?$/.test(value)
  ? Date.parse(value) : NaN;
const fallbackStates = new Set(["HIDE_UNTIL_REFRESHED", "ASK_FOR_CURRENT_AVAILABILITY", "STALE_BLOCKED"]);

export function evaluateTruthFreshness(matrix, { version, now = Date.now() } = {}) {
  const failures = [];
  const contract = version ?? matrix?.truthFreshnessContract;
  if (contract == null) return failures;
  if (contract !== 1) return ["SCOPE_OVERCLAIM: versão de contrato inválida"];

  const scope = matrix?.scopeTruth;
  const groups = ["supported", "notSupported", "conditional", "requiresDiagnosis"];
  if (!groups.every((name) => list(scope?.[name])) || !list(scope?.claims)
      || !present(scope?.evidence) || !present(scope?.customerImpact)
      || !["geography", "availabilityDependency"].every((name) =>
        Object.hasOwn(scope, name) && (scope[name] === null || present(scope[name])))) {
    failures.push("SCOPE_OVERCLAIM: faltam escopo, limites ou evidência");
  } else {
    const allowed = new Set(scope.supported.map(key));
    const limits = groups.slice(1).flatMap((name) => scope[name]);
    if (!allowed.size || limits.some((name) => allowed.has(key(name)))
        || scope.claims.some((name) => !allowed.has(key(name)))) {
      failures.push("SCOPE_OVERCLAIM: promessa incondicional fora do escopo confirmado");
    }
    if ((limits.length || scope.geography || scope.availabilityDependency)
        && !["AT_CLAIM", "BEFORE_DECISION"].includes(scope.placement)) {
      failures.push("MATERIAL_LIMIT_HIDDEN: apresentar os limites junto à oferta ou antes da decisão");
    }
  }

  if (!Array.isArray(matrix?.freshness)) {
    failures.push("VOLATILE_CLAIM_WITHOUT_SOURCE: declarar a matriz de dados variáveis");
    return failures;
  }
  for (const [index, row] of matrix.freshness.entries()) {
    const label = present(row?.field) ? row.field : "item " + (index + 1);
    const fallback = fallbackStates.has(row?.state);
    if (fallback && row.state === row.fallbackWhenStale && present(row.field)
        && !row.advertisedAsLive && !row.displaysValue) continue;
    if (row?.advertisedAsLive && (row.state !== "DYNAMIC_VERIFIED" || !present(row.source))) {
      failures.push("FAKE_LIVE_AVAILABILITY: " + label);
    }
    if (!["field", "volatility", "source", "refreshStrategy", "owner"].every((name) => present(row?.[name]))
        || !fallbackStates.has(row?.fallbackWhenStale)) {
      failures.push("VOLATILE_CLAIM_WITHOUT_SOURCE: " + label);
    }
    const verified = date(row?.verifiedAt);
    const expires = date(row?.staleAfter);
    if (!["DYNAMIC_VERIFIED", "STATIC_VERIFIED"].includes(row?.state)
        || !(verified <= now && now < expires)) {
      failures.push("STALE_DECISION_DATA: " + label);
    }
  }
  return failures;
}
