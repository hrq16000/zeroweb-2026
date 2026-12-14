import {
  normalizeGeoIntelligenceMunicipalities,
  findExactGeoIntelligenceMunicipality,
  parseGeoIntelligenceLocationQuery,
  parseVercelGeoIntelligenceHint,
  suggestGeoIntelligenceMunicipalities,
  type GeoIntelligenceLocation,
  type GeoIntelligenceMunicipality,
} from "./geo-intelligence-location";

const IBGE_API = "https://servicodados.ibge.gov.br/api/v1/localidades";
const CACHE_TTL_MS = 6 * 60 * 60 * 1000;

// Deterministic official records for isolated Playwright previews only.
// Compiled into CI builds via VITE_E2E_GEO_FIXTURE; production never sets it.
const E2E_IBGE_FIXTURE = [
  { id: 4106902, nome: "Curitiba", UF: { sigla: "PR" } },
  { id: 3550308, nome: "São Paulo", UF: { sigla: "SP" } },
  { id: 1303908, nome: "São Paulo de Olivença", UF: { sigla: "AM" } },
  { id: 2201903, nome: "Bom Jesus", UF: { sigla: "PI" } },
  { id: 4302303, nome: "Bom Jesus", UF: { sigla: "RS" } },
  { id: 1721000, nome: "Palmas", UF: { sigla: "TO" } },
] as const;
const municipalityCache = new Map<string, { expiresAt: number; values: GeoIntelligenceMunicipality[] }>();

async function loadMunicipalities(state?: string): Promise<GeoIntelligenceMunicipality[]> {
  const key = state ?? "BR";
  const cached = municipalityCache.get(key);
  if (cached && cached.expiresAt > Date.now()) return cached.values;

  const values = import.meta.env.VITE_E2E_GEO_FIXTURE === "1"
    ? normalizeGeoIntelligenceMunicipalities(E2E_IBGE_FIXTURE)
        .filter((item) => !state || item.state === state)
    : await (async () => {
        const endpoint = state
          ? `${IBGE_API}/estados/${state}/municipios?orderBy=nome`
          : `${IBGE_API}/municipios?orderBy=nome`;
        const response = await fetch(endpoint, {
          cache: "force-cache",
          headers: { Accept: "application/json" },
          signal: AbortSignal.timeout(5000),
        });
        if (!response.ok) throw new Error("IBGE municipality catalogue unavailable");
        return normalizeGeoIntelligenceMunicipalities(await response.json())
          .filter((item) => !state || item.state === state);
      })();
  if (!values.length) throw new Error("IBGE municipality catalogue returned no valid records");

  municipalityCache.set(key, { expiresAt: Date.now() + CACHE_TTL_MS, values });
  return values;
}

export async function resolveGeoIntelligenceIpHint(headers: {
  country: string | null;
  region: string | null;
  city: string | null;
}): Promise<GeoIntelligenceLocation | null> {
  // City and UF arrive together from Vercel GeoIP, then must resolve to
  // one official IBGE municipality before becoming an automatic selection.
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
