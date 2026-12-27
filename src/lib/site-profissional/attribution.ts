/** Preserve only campaign tags; never accept contact data as a URL parameter. */
export const SITE_PROFESSIONAL_ATTRIBUTION_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "gclid",
  "fbclid",
] as const;

type CampaignKey = (typeof SITE_PROFESSIONAL_ATTRIBUTION_KEYS)[number];
export type SiteProfessionalAttribution = Record<CampaignKey, string | null>;

export function siteProfessionalAttribution(
  input: Partial<Record<CampaignKey, unknown>>,
): SiteProfessionalAttribution {
  return Object.fromEntries(
    SITE_PROFESSIONAL_ATTRIBUTION_KEYS.map((key) => {
      const raw = input[key];
      const value =
        typeof raw === "string" || (typeof raw === "number" && Number.isFinite(raw))
          ? String(raw).trim().slice(0, 255) || null
          : null;
      return [key, value];
    }),
  ) as SiteProfessionalAttribution;
}

function campaignHref(
  path: "/api/public/site-profissional" | "/site-profissional",
  input: Partial<Record<CampaignKey, unknown>>,
): string {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(siteProfessionalAttribution(input))) {
    if (value !== null) params.set(key, value);
  }
  return path + (params.size ? "?" + params.toString() : "");
}

export function siteProfessionalNativeAction(input: Partial<Record<CampaignKey, unknown>>) {
  return campaignHref("/api/public/site-profissional", input);
}

export function siteProfessionalLandingAction(input: Partial<Record<CampaignKey, unknown>>) {
  return campaignHref("/site-profissional", input);
}
