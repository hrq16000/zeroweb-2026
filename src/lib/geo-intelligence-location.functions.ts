import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader, setResponseHeader } from "@tanstack/react-start/server";
import { z } from "zod";
import {
  resolveGeoIntelligenceIpHint,
  searchGeoIntelligenceMunicipalityOptions,
} from "./geo-intelligence-location.server";

/** Resolve the visitor's approximate Vercel GeoIP city/UF without exposing IP or coordinates. */
export const getGeoIntelligenceLocation = createServerFn({ method: "GET" })
  .handler(async () => {
    setResponseHeader("Cache-Control", "private, no-store");
    try {
      return await resolveGeoIntelligenceIpHint({
        country: getRequestHeader("x-vercel-ip-country") ?? null,
        region: getRequestHeader("x-vercel-ip-country-region") ?? null,
        city: getRequestHeader("x-vercel-ip-city") ?? null,
      });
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
    try {
      return await searchGeoIntelligenceMunicipalityOptions(data.query);
    } catch {
      return [];
    }
  });
