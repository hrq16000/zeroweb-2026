// Centralized site configuration.
// GA4/GTM IDs default to placeholders here and can be overridden at runtime
// from the admin painel — values persist in localStorage and the analytics
// scripts are injected client-side by <AnalyticsBootstrap/>.
// The Meta Pixel ID comes from the build-time env var below, falling back to
// the real 0WEB dataset ID (a public identifier, not a secret). The live
// site is built by Lovable/Cloudflare, not Vercel, so an env var set only in
// Vercel never reaches the production bundle — the fallback keeps PageView/
// Lead firing there. Set VITE_META_PIXEL_ID to override.

export const SITE = {
  GA4_ID: import.meta.env.VITE_GA4_ID || "G-XXXXXXXXXX",
  GTM_ID: import.meta.env.VITE_GTM_ID || "GTM-XXXXXXX",
  META_PIXEL_ID: import.meta.env.VITE_META_PIXEL_ID || "1154892290642859",
  domain: "0web.com.br",
  origin: "https://0web.com.br",
};

const LS_GA4 = "0web_ga4_id";
const LS_GTM = "0web_gtm_id";

export function isValidGa4(id: string | null | undefined) {
  if (!id || !/^G-[A-Z0-9]{6,}$/.test(id)) return false;
  return !/^G-X+$/i.test(id);
}
export function isValidGtm(id: string | null | undefined) {
  if (!id || !/^GTM-[A-Z0-9]{5,}$/.test(id)) return false;
  return !/^GTM-X+$/i.test(id);
}
export function isValidMetaPixelId(id: string | null | undefined) {
  // Meta dataset/pixel IDs are numeric. Anything else (empty, placeholder,
  // pasted label) keeps the pixel off instead of loading a wrong dataset.
  return !!id && /^\d{5,20}$/.test(id.trim());
}
export function getMetaPixelId(): string {
  return isValidMetaPixelId(SITE.META_PIXEL_ID) ? SITE.META_PIXEL_ID.trim() : "";
}

export function getGa4Id(): string {
  if (typeof window === "undefined") return SITE.GA4_ID;
  const v = localStorage.getItem(LS_GA4);
  return isValidGa4(v) ? (v as string) : SITE.GA4_ID;
}
export function getGtmId(): string {
  if (typeof window === "undefined") return SITE.GTM_ID;
  const v = localStorage.getItem(LS_GTM);
  return isValidGtm(v) ? (v as string) : SITE.GTM_ID;
}
export function setAnalyticsIds(ga4: string, gtm: string) {
  if (typeof window === "undefined") return;
  if (ga4) localStorage.setItem(LS_GA4, ga4.trim());
  else localStorage.removeItem(LS_GA4);
  if (gtm) localStorage.setItem(LS_GTM, gtm.trim());
  else localStorage.removeItem(LS_GTM);
  window.dispatchEvent(new Event("0web:analytics-ids"));
}

export const DEFAULT_UTM = {
  utm_source: "site",
  utm_medium: "0web",
  utm_campaign: "diagnostico",
};

export const CAMPAIGN_UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const CAMPAIGN_KEYS = [...CAMPAIGN_UTM_KEYS, "gclid", "fbclid"] as const;
export type CampaignSearch = Partial<Record<(typeof CAMPAIGN_KEYS)[number], string | number>>;

export function parseCampaignSearch(search: Record<string, unknown>): CampaignSearch {
  const campaign: CampaignSearch = {};
  for (const key of CAMPAIGN_KEYS) {
    const value = search[key];
    if (typeof value === "string" && value) campaign[key] = value.slice(0, 255);
    // Preserva números no roteador para que a URL canônica não adicione aspas.
    if (typeof value === "number" && Number.isFinite(value)) campaign[key] = value;
  }
  return campaign;
}

const ATTR_STORAGE = "0web_attr_v1";

type StoredAttribution = Record<string, string>;

function readStoredAttribution(): StoredAttribution {
  if (typeof window === "undefined") return {};
  try {
    return JSON.parse(localStorage.getItem(ATTR_STORAGE) || "{}");
  } catch {
    return {};
  }
}

function writeStoredAttribution(attr: StoredAttribution) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(ATTR_STORAGE, JSON.stringify(attr));
  } catch {
    /* ignore */
  }
}

/** Captures + persists 1st-touch attribution (utms + gclid/fbclid + referrer). */
export function captureAttribution(): StoredAttribution {
  if (typeof window === "undefined") return {};
  const stored = readStoredAttribution();
  const url = new URL(window.location.href);
  const current: StoredAttribution = {};
  CAMPAIGN_KEYS.forEach((k) => {
    const v = url.searchParams.get(k);
    if (v) current[k] = v;
  });
  if (document.referrer && !stored.referrer) current.referrer = document.referrer;
  if (!stored.landing_page) current.landing_page = window.location.pathname;
  const merged = { ...current, ...stored }; // 1st-touch wins
  if (Object.keys(current).length) writeStoredAttribution(merged);
  return merged;
}

export function getActiveUtms(): Record<string, string> {
  if (typeof window === "undefined") return { ...DEFAULT_UTM };
  const stored = readStoredAttribution();
  const url = new URL(window.location.href);
  const utms: Record<string, string> = { ...DEFAULT_UTM };
  CAMPAIGN_UTM_KEYS.forEach((k) => {
    const v = url.searchParams.get(k) || stored[k];
    if (v) utms[k] = v;
  });
  return utms;
}

export function getAttributionPayload(): Record<string, string | null> {
  const stored = readStoredAttribution();
  const url = typeof window !== "undefined" ? new URL(window.location.href) : null;
  const pick = (k: string) => (url?.searchParams.get(k) || stored[k] || null);
  return {
    utm_source: pick("utm_source"),
    utm_medium: pick("utm_medium"),
    utm_campaign: pick("utm_campaign"),
    utm_term: pick("utm_term"),
    utm_content: pick("utm_content"),
    gclid: pick("gclid"),
    fbclid: pick("fbclid"),
    referrer: stored.referrer || (typeof document !== "undefined" ? document.referrer || null : null),
    landing_page: stored.landing_page || (typeof window !== "undefined" ? window.location.pathname : null),
  };
}

export function withUtms(href: string, extra: Record<string, string> = {}) {
  const utms = { ...getActiveUtms(), ...extra };
  try {
    const u = new URL(href, typeof window !== "undefined" ? window.location.href : "https://0web.com.br");
    Object.entries(utms).forEach(([k, v]) => u.searchParams.set(k, v));
    return u.toString();
  } catch {
    return href;
  }
}

