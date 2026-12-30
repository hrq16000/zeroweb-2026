/** The annual campaign may reach its first paint before React hydrates.
 * Only a previously explicit marketing opt-in can start the same direct
 * Meta pixel in the document head. AnalyticsBootstrap owns subsequent consent
 * changes and sees the shared marker, so it never initializes twice.
 * The identifier is the same validated public dataset as AnalyticsBootstrap.
 */
export function earlyCampaignMetaPixelScript(pixelId: string): string {
  if (!/^\d{5,20}$/.test(pixelId)) return "";
  return `(() => {
    try {
      const c = JSON.parse(localStorage.getItem("0web_consent_v1") || "null");
      if (!c || c.decided !== true || c.ad_storage !== "granted") return;
      const w = window;
      const pixelId = ${JSON.stringify(pixelId)};
      w.__0web_analytics_loaded = w.__0web_analytics_loaded || {};
      if (w.__0web_analytics_loaded.metaPixel === pixelId || w.fbq) return;
      const fbq = function (...args) {
        if (fbq.callMethod) fbq.callMethod(...args);
        else fbq.queue.push(args);
      };
      fbq.queue = [];
      fbq.loaded = true;
      fbq.version = "2.0";
      w.fbq = fbq;
      w._fbq = w._fbq || fbq;
      w.__0web_meta_pixel_id = pixelId;
      w.__0web_analytics_loaded.metaPixel = pixelId;
      fbq("init", pixelId);
      fbq("track", "PageView");
      const s = document.createElement("script");
      s.async = true;
      s.fetchPriority = "low";
      s.src = "https://connect.facebook.net/en_US/fbevents.js";
      s.dataset.zeroweb = "meta-pixel";
      document.head.appendChild(s);
    } catch { /* optional measurement must never block the landing */ }
  })();`;
}
