import {
  GEO_INTELLIGENCE_UFS,
  type GeoIntelligenceMunicipality,
} from "@/lib/geo-intelligence-location";

export type CampaignMunicipalitySelection = GeoIntelligenceMunicipality & {
  source: "manual" | "gps" | "ip";
};

/**
 * A locality already supplied by the shared GEO provider remains usable if
 * the national catalogue chunk is unavailable. Its shape is checked here;
 * the submission endpoint still validates the complete ID/city/UF tuple.
 */
export function availableSharedMunicipality(
  selection: CampaignMunicipalitySelection | null | undefined,
  catalogue?: ReadonlyMap<number, GeoIntelligenceMunicipality>,
): CampaignMunicipalitySelection | null {
  if (
    !selection ||
    !Number.isSafeInteger(selection.id) ||
    selection.id < 1_000_000 ||
    selection.id > 9_999_999 ||
    typeof selection.city !== "string" ||
    selection.city.trim().length < 2 ||
    !GEO_INTELLIGENCE_UFS.has(selection.state) ||
    !["manual", "gps", "ip"].includes(selection.source)
  ) return null;
  if (!catalogue) return { ...selection };
  const canonical = catalogue.get(selection.id);
  return canonical ? { ...canonical, source: selection.source } : null;
}

/** Do not re-request location or wait for a catalogue for a confirmed tuple. */
export function confirmedSharedMunicipality(
  selection: CampaignMunicipalitySelection | null | undefined,
  force = false,
): CampaignMunicipalitySelection | null {
  if (force || selection?.source === "ip") return null;
  return availableSharedMunicipality(selection);
}
