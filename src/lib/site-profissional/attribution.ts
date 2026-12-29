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

/**
 * Which offer the lead came from. The API maps this allowlisted value to the
 * lead_submissions source/landing_page pair; anything else falls back to the
 * recurring /site-profissional offer, so a forged value cannot invent a source.
 */
export const SITE_PROFESSIONAL_OFFERS = {
  "site-profissional": "/site-profissional",
  "site-90-por-ano": "/site-90-por-ano",
} as const;
export type SiteProfessionalOffer = keyof typeof SITE_PROFESSIONAL_OFFERS;
export function resolveSiteProfessionalOffer(value: unknown): SiteProfessionalOffer {
  return value === "site-90-por-ano" ? "site-90-por-ano" : "site-profissional";
}

function campaignHref(
  path: "/api/public/site-profissional" | "/site-profissional" | "/site-90-por-ano",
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

export function siteProfessionalLandingAction(
  input: Partial<Record<CampaignKey, unknown>>,
  offer: SiteProfessionalOffer = "site-profissional",
) {
  return campaignHref(SITE_PROFESSIONAL_OFFERS[offer], input);
}
