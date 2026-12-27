import { createServerFn } from "@tanstack/react-start";
import {
  getRequestHeader,
  setResponseHeader,
} from "@tanstack/react-start/server";
import { z } from "zod";
import {
  listGeoIntelligenceMunicipalitiesForState,
  resolveGeoIntelligenceIpHint,
  searchGeoIntelligenceMunicipalityOptions,
} from "./geo-intelligence-location.server";

/** Resolve the visitor's approximate edge GeoIP city/UF without exposing IP or coordinates. */
export const getGeoIntelligenceLocation = createServerFn({
  method: "GET",
}).handler(async () => {
  setResponseHeader("Cache-Control", "private, no-store");
  try {
    return (
      (await resolveGeoIntelligenceIpHint({
        country: getRequestHeader("x-vercel-ip-country") ?? null,
        region: getRequestHeader("x-vercel-ip-country-region") ?? null,
        city: getRequestHeader("x-vercel-ip-city") ?? null,
      })) ??
      (await resolveGeoIntelligenceIpHint({
        country: getRequestHeader("cf-ipcountry") ?? null,
        region:
          getRequestHeader("cf-region-code") ??
          getRequestHeader("cf-region") ??
          null,
        city: getRequestHeader("cf-ipcity") ?? null,
      }))
    );
  } catch {
    // GeoIP is a suggestion only; never block the form or invent a locality.
    return null;
  }
});

/** Search the official IBGE municipality catalogue for the single combined locality field. */
/** Search text travels in the POST body, never in a request URL. */
export const searchGeoIntelligenceMunicipalities = createServerFn({
  method: "POST",
})
  .validator(z.object({ query: z.string().trim().min(2).max(100) }))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    return await searchGeoIntelligenceMunicipalityOptions(data.query);
  });

/** The explicit fallback lists only the state the visitor selects, never a guessed city. */
export const listGeoIntelligenceMunicipalitiesByUf = createServerFn({
  method: "GET",
})
  .validator(z.object({ state: z.string().trim().length(2) }))
  .handler(async ({ data }) => {
    setResponseHeader("Cache-Control", "private, no-store");
    return await listGeoIntelligenceMunicipalitiesForState(data.state);
  });
