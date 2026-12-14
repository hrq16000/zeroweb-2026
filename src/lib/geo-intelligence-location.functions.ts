import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import {
  findExactGeoIntelligenceMunicipality,
  normalizeGeoIntelligenceMunicipalities,
  parseGeoIntelligenceLocationQuery,
  parseVercelGeoIntelligenceHint,
  suggestGeoIntelligenceMunicipalities,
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

/** Resolve a visitor's approximate Vercel GeoIP city/UF without exposing IP or coordinates. */
export const getGeoIntelligenceLocation = createServerFn({ method: "GET" })
  .handler(async () => {
    setResponseHeader("Cache-Control", "private, no-store");
    const hint = parseVercelGeoIntelligenceHint({
      country: getRequestHeader("x-vercel-ip-country") ?? null,
      region: getRequestHeader("x-vercel-ip-country-region") ?? null,
      city: getRequestHeader("x-vercel-ip-city") ?? null,
    });
    if (!hint) return null;

    try {
      const municipalities = await loadMunicipalities(hint.state);
      const municipality = findExactGeoIntelligenceMunicipality(
        hint.city,
        hint.state,
        municipalities,
      );
      return municipality ? { ...municipality, source: "ip" as const } : null;
    } catch {
      // GeoIP is a suggestion only; never block the form or invent a locality.
      return null;
    }
  });

/** Search the official IBGE municipality catalogue for the single combined locality field. */
export const searchGeoIntelligenceMunicipalities = createServerFn({ method: "GET" })
  .inputValidator((input: unknown) =>
    z.object({ query: z.string().trim().min(2).max(100) }).parse(input),
  )
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    const parsed = parseGeoIntelligenceLocationQuery(data.query);
    try {
      const municipalities = await loadMunicipalities(parsed.state ?? undefined);
      return suggestGeoIntelligenceMunicipalities(data.query, municipalities);
    } catch {
      return [];
    }
  });

/** Server-side acceptance gate: a city/UF pair must exist in the official IBGE catalogue. */
export async function resolveGeoIntelligenceMunicipality(
  city: string,
  state: string,
): Promise<GeoIntelligenceMunicipality | null> {
  const uf = state.trim().toUpperCase();
  const municipalities = await loadMunicipalities(uf);
  return findExactGeoIntelligenceMunicipality(city, uf, municipalities);
}
