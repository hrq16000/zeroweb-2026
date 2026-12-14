export const GEO_INTELLIGENCE_UFS = new Set([
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO",
  "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI",
  "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
]);

export type GeoIntelligenceMunicipality = {
  id: number;
  city: string;
  state: string;
};

export type GeoIntelligenceLocation = GeoIntelligenceMunicipality & {
  source: "ip";
};

export function normalizeGeoIntelligenceText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

export function normalizeGeoIntelligenceUF(value: string | null | undefined): string | null {
  const raw = value?.trim().toUpperCase() ?? "";
  const uf = raw.startsWith("BR-") ? raw.slice(3) : raw;
  return GEO_INTELLIGENCE_UFS.has(uf) ? uf : null;
}

export function isGeoIntelligenceUF(value: string): boolean {
  return normalizeGeoIntelligenceUF(value) !== null;
}

export function parseGeoIntelligenceLocationQuery(value: string): {
  city: string;
  state: string | null;
} {
  const query = value.trim();
  const match = /^(.*?)(?:\s*\/\s*|\s*,\s*|\s+-\s+)([a-z]{2})$/i.exec(query);
  const city = (match?.[1] ?? query).trim();
  return {
    city,
    state: match ? normalizeGeoIntelligenceUF(match[2]) : null,
  };
}

export function parseVercelGeoIntelligenceHint(headers: {
  country: string | null;
  region: string | null;
  city: string | null;
}): { city: string; state: string } | null {
  if (headers.country?.trim().toUpperCase() !== "BR") return null;
  const state = normalizeGeoIntelligenceUF(headers.region);
  if (!state || !headers.city) return null;

  let city = headers.city;
  try {
    city = decodeURIComponent(city);
  } catch {
    return null;
  }
  city = city.trim().replace(/\s+/g, " ");
  if (!/^[\p{L}\p{M}0-9 .'-]{2,100}$/u.test(city)) return null;
  return { city, state };
}

type IbgeMunicipalityRecord = {
  id?: unknown;
  nome?: unknown;
  microrregiao?: { mesorregiao?: { UF?: { sigla?: unknown } | null } | null } | null;
  "regiao-imediata"?: { "regiao-intermediaria"?: { UF?: { sigla?: unknown } | null } | null } | null;
  UF?: { sigla?: unknown } | null;
};

export function normalizeGeoIntelligenceMunicipalities(value: unknown): GeoIntelligenceMunicipality[] {
  if (!Array.isArray(value)) return [];
  const result: GeoIntelligenceMunicipality[] = [];

  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as IbgeMunicipalityRecord;
    const id = Number(item.id);
    const city = typeof item.nome === "string" ? item.nome.trim() : "";
    const rawUF =
      item.microrregiao?.mesorregiao?.UF?.sigla ??
      item["regiao-imediata"]?.["regiao-intermediaria"]?.UF?.sigla ??
      item.UF?.sigla;
    const state = normalizeGeoIntelligenceUF(typeof rawUF === "string" ? rawUF : null);
    if (!Number.isSafeInteger(id) || id <= 0 || !state ||
      !/^[\p{L}\p{M}0-9 .'-]{2,100}$/u.test(city)) continue;
    result.push({ id, city, state });
  }

  return result;
}

export function findExactGeoIntelligenceMunicipality(
  city: string,
  state: string | null,
  municipalities: GeoIntelligenceMunicipality[],
): GeoIntelligenceMunicipality | null {
  const normalizedCity = normalizeGeoIntelligenceText(city);
  const normalizedState = state ? normalizeGeoIntelligenceUF(state) : null;
  if (!normalizedCity || (state && !normalizedState)) return null;

  const matches = municipalities.filter((item) =>
    normalizeGeoIntelligenceText(item.city) === normalizedCity &&
    (!normalizedState || item.state === normalizedState),
  );
  return matches.length === 1 ? matches[0] : null;
}

export function findUnambiguousGeoIntelligenceSelection(
  query: string,
  matches: GeoIntelligenceMunicipality[],
): GeoIntelligenceMunicipality | null {
  const parsed = parseGeoIntelligenceLocationQuery(query);
  const normalizedCity = normalizeGeoIntelligenceText(parsed.city);
  if (!normalizedCity) return null;
  const exact = matches.filter((item) =>
    normalizeGeoIntelligenceText(item.city) === normalizedCity &&
    (!parsed.state || item.state === parsed.state),
  );
  const hasLongerPrefix = matches.some((item) => {
    const candidate = normalizeGeoIntelligenceText(item.city);
    return candidate.startsWith(normalizedCity) && candidate !== normalizedCity;
  });
  return exact.length === 1 && (parsed.state !== null || !hasLongerPrefix)
    ? exact[0]
    : null;
}

/** GeoIP may prefill only when its city/UF pair resolves to one official IBGE municipality. */
export function resolveGeoIntelligenceIpHintFromCatalog(
  headers: { country: string | null; region: string | null; city: string | null },
  municipalities: GeoIntelligenceMunicipality[],
): GeoIntelligenceLocation | null {
  const hint = parseVercelGeoIntelligenceHint(headers);
  if (!hint) return null;
  const municipality = findExactGeoIntelligenceMunicipality(hint.city, hint.state, municipalities);
  return municipality ? { ...municipality, source: "ip" } : null;
}

export function suggestGeoIntelligenceMunicipalities(
  query: string,
  municipalities: GeoIntelligenceMunicipality[],
  limit = 8,
): GeoIntelligenceMunicipality[] {
  const parsed = parseGeoIntelligenceLocationQuery(query);
  const term = normalizeGeoIntelligenceText(parsed.city);
  const suffix = /^(.*?)(?:\s*\/\s*|\s*,\s*|\s+-\s+)([a-z]{2})$/i.exec(query.trim());
  if (term.length < 2 || (suffix && !normalizeGeoIntelligenceUF(suffix[2]))) return [];

  return municipalities
    .filter((item) =>
      (!parsed.state || item.state === parsed.state) &&
      normalizeGeoIntelligenceText(item.city).includes(term),
    )
    .sort((a, b) => {
      const aStarts = normalizeGeoIntelligenceText(a.city).startsWith(term) ? 0 : 1;
      const bStarts = normalizeGeoIntelligenceText(b.city).startsWith(term) ? 0 : 1;
      return aStarts - bStarts || a.city.localeCompare(b.city, "pt-BR") || a.state.localeCompare(b.state);
    })
    .slice(0, Math.max(1, Math.min(limit, 12)));
}
