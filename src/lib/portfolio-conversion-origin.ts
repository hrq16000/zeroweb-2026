/** Allowlisted commercial attribution, with no questionnaire/contact data in URLs or analytics. */
const ATTRIBUTION_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"] as const;
function safeToken(value: unknown, limit = 160): string | undefined {
  if (typeof value !== "string") return;
  const clean = value.trim().replace(/\s+/g, "_");
  if (!clean || clean.length > limit || !/^[a-zA-Z0-9._~:/-]+$/.test(clean) ||
      /(?:\d[._-]?){10,}/.test(clean)) return;
  return clean;
}
export function portfolioConversionOrigin(url: unknown, cta: unknown, intent: unknown, supplied?: Record<string, unknown>) {
  let pageUrl: string | undefined;
  const attribution: Record<string, string> = {};
  try {
    const parsed = new URL(typeof url === "string" ? url : "");
    if (["https:", "http:"].includes(parsed.protocol) && !parsed.username && !parsed.password &&
        /^\/[a-zA-Z0-9/_.-]*$/.test(parsed.pathname) && !/(?:\d[._-]?){10,}/.test(parsed.pathname)) {
      pageUrl = parsed.origin + parsed.pathname;
      for (const key of ATTRIBUTION_KEYS) {
        const value = safeToken(supplied?.[key] ?? parsed.searchParams.get(key), 180);
        if (value) attribution[key] = value;
      }
    }
  } catch { /* invalid origin is unknown, not inferred */ }
  return { pageUrl, attribution, ctaId: safeToken(cta), intent: safeToken(intent, 80) };
}
