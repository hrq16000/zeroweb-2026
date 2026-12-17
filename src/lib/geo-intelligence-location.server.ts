import { getRequestHeader } from "@tanstack/react-start/server";
import { resolveCoreGeoIntelligenceMunicipality, searchCoreGeoIntelligenceMunicipalityOptions } from "./core-location.server";
import {
  normalizeGeoIntelligenceMunicipalities,
  findExactGeoIntelligenceMunicipality,
  parseGeoIntelligenceLocationQuery,
  parseVercelGeoIntelligenceHint,
  normalizeGeoIntelligenceText,
  normalizeGeoIntelligenceUF,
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
          // The production edge runtime rejects force-cache; reuse the six-hour cache above.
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

export async function listGeoIntelligenceMunicipalitiesForState(value: string) {
  const state = normalizeGeoIntelligenceUF(value);
  if (!state) return [];
  const municipalities = await loadMunicipalities(state);
  return [...municipalities].sort((a, b) => a.city.localeCompare(b.city, "pt-BR"));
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
  const municipality = await resolveGeoIntelligenceMunicipality(hint.city, hint.state);
  return municipality ? { ...municipality, source: "ip" } : null;
}

export async function searchGeoIntelligenceMunicipalityOptions(query: string) {
  const parsed = parseGeoIntelligenceLocationQuery(query);
  const [shared, local] = await Promise.all([
    parsed.state
      ? searchCoreGeoIntelligenceMunicipalityOptions(parsed.city, parsed.state)
      : Promise.resolve(null),
    loadMunicipalities(parsed.state ?? undefined).catch(() => null),
  ]);
  const municipalities = shared ?? local ?? [];
  return suggestGeoIntelligenceMunicipalities(query, municipalities);
}

/** Server-side acceptance gate: a city/UF pair must exist in the official IBGE catalogue. */
export async function resolveGeoIntelligenceMunicipality(
  city: string,
  state: string,
): Promise<GeoIntelligenceMunicipality | null> {
  const uf = normalizeGeoIntelligenceUF(state) ?? state.trim().toUpperCase();
  const [shared, local] = await Promise.all([
    resolveCoreGeoIntelligenceMunicipality(city, uf),
    loadMunicipalities(uf).catch(() => null),
  ]);
  if (shared) return shared;
  return local ? findExactGeoIntelligenceMunicipality(city, uf, local) : null;
}


export type VerifiedGeoIntelligenceLocation = GeoIntelligenceMunicipality & {
  source: "ip" | "ibge" | "manual" | "gps";
};

function requestGeoIntelligenceHint() {
  try {
    return parseVercelGeoIntelligenceHint({
      country: getRequestHeader("x-vercel-ip-country") ?? null,
      region: getRequestHeader("x-vercel-ip-country-region") ?? null,
      city: getRequestHeader("x-vercel-ip-city") ?? null,
    });
  } catch {
    return null;
  }
}

/** Request-scoped GeoIP, accepted only after exact IBGE municipality/UF resolution. */
export async function resolveRequestGeoIntelligenceLocation(): Promise<VerifiedGeoIntelligenceLocation | null> {
  const hint = requestGeoIntelligenceHint();
  if (!hint) return null;
  try {
    const municipality = await resolveGeoIntelligenceMunicipality(hint.city, hint.state);
    return municipality ? { ...municipality, source: "ip" } : null;
  } catch {
    return null;
  }
}

/** Validate client locality against IBGE; IP claims must also match the current request headers. */
export async function verifySubmittedGeoIntelligenceLocation(value: unknown): Promise<VerifiedGeoIntelligenceLocation | null> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const raw = value as Record<string, unknown>;
  const rawCity = raw.city ?? raw.geo_city;
  const rawState = raw.state ?? raw.geo_region;
  const rawId = raw.municipality_ibge_id ?? raw.municipalityIbgeId ?? raw.geo_municipality_ibge_id;
  const city = typeof rawCity === "string" ? rawCity.trim() : "";
  const state = normalizeGeoIntelligenceUF(typeof rawState === "string" ? rawState : null);
  const id = Number(rawId);
  const source = raw.source ?? raw.geo_source;
  if (!city || !state || !Number.isSafeInteger(id) || id <= 0 ||
    (source !== "ip" && source !== "ibge" && source !== "manual" && source !== "gps")) return null;

  try {
    const municipality = await resolveGeoIntelligenceMunicipality(city, state);
    if (!municipality || municipality.id !== id) return null;
    if (source === "ip") {
      const hint = requestGeoIntelligenceHint();
      if (!hint || hint.state !== municipality.state ||
        normalizeGeoIntelligenceText(hint.city) !== normalizeGeoIntelligenceText(municipality.city)) return null;
    }
    return { ...municipality, source };
  } catch {
    return null;
  }
}

/** Stable slug generated from the verified IBGE municipality, never from client text. */
export function slugifyGeoIntelligenceCity(value: string): string {
  return value.normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Safe metadata shape: municipality only, no raw IP, coordinates, or street address. */
export function serializeGeoIntelligenceLocation(location: VerifiedGeoIntelligenceLocation) {
  return {
    city: location.city,
    state: location.state,
    municipality_ibge_id: location.id,
    source: location.source,
  };
}
