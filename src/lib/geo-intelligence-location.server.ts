import {
  findExactGeoIntelligenceMunicipality,
  normalizeGeoIntelligenceMunicipalities,
  parseGeoIntelligenceLocationQuery,
  parseVercelGeoIntelligenceHint,
  suggestGeoIntelligenceMunicipalities,
  type GeoIntelligenceLocation,
  type GeoIntelligenceMunicipality,
} from "./geo-intelligence-location";

const IBGE_API = "https://servicodados.ibge.gov.br/api/v1/localidades";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const municipalityCache = new Map<string, { expiresAt: number; values: GeoIntelligenceMunicipality[] }>();

async function loadMunicipalities(state?: string): Promise<GeoIntelligenceMunicipality[]> {
  const key = state ?? "BR";
  const cached = municipalityCache.get(key);
  if (cached && cached.expiresAt > Date.now()) return cached.values;

  const endpoint = state
    ? `${IBGE_API}/estados/${state}/municipios?orderBy=nome`
    : `${IBGE_API}/municipios?orderBy=nome`;
  const response = await fetch(endpoint, {
    cache: "force-cache",
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error("IBGE municipality catalogue unavailable");

  const values = normalizeGeoIntelligenceMunicipalities(await response.json())
    .filter((item) => !state || item.state === state);
  if (!values.length) throw new Error("IBGE municipality catalogue returned no valid records");

  municipalityCache.set(key, { expiresAt: Date.now() + CACHE_TTL_MS, values });
  return values;
}

export async function resolveGeoIntelligenceIpHint(headers: {
  country: string | null;
  region: string | null;
  city: string | null;
}): Promise<GeoIntelligenceLocation | null> {
  // City and UF come from the same Vercel GeoIP result and must also
  // resolve to one official IBGE municipality before they are preselected.
  const hint = parseVercelGeoIntelligenceHint(headers);
  if (!hint) return null;
  const municipalities = await loadMunicipalities(hint.state);
  const municipality = findExactGeoIntelligenceMunicipality(hint.city, hint.state, municipalities);
  return municipality ? { ...municipality, source: "ip" } : null;
}

export async function searchGeoIntelligenceMunicipalityOptions(query: string) {
  const parsed = parseGeoIntelligenceLocationQuery(query);
  const municipalities = await loadMunicipalities(parsed.state ?? undefined);
  return suggestGeoIntelligenceMunicipalities(query, municipalities);
}

/** Server-side acceptance gate: a city/UF pair must exist in the official IBGE catalogue. */
export async function resolveGeoIntelligenceMunicipality(
  city: string,
  state: string,
): Promise<GeoIntelligenceMunicipality | null> {
  const uf = state.trim().toUpperCase();
  const municipalities = await loadMunicipalities(uf);
  return findExactGeoIntelligenceMunicipality(city, uf, municipalities);
}
