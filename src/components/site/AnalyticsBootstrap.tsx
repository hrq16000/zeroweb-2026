import { useEffect } from "react";
import {
  getGa4Id,
  getGtmId,
  getMetaPixelId,
  isValidGa4,
  isValidGtm,
  captureAttribution,
} from "@/lib/site-config";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    fbq?: (...args: unknown[]) => void;
    /** Set only when the direct Meta Pixel (VITE_META_PIXEL_ID) was inited here. */
    __0web_meta_pixel_id?: string;
    __0web_analytics_loaded?: { ga4?: string; gtm?: string; metaPixel?: string };
  }
}

/** True only when the visitor explicitly rejected ad storage in the banner. */
function adConsentDenied(): boolean {
  try {
    const c = JSON.parse(localStorage.getItem("0web_consent_v1") || "null");
    return !!c && c.decided && c.ad_storage === "denied";
  } catch {
    return false;
  }
}

/**
 * Client-only injector that loads GA4 + GTM scripts based on IDs in
 * localStorage, plus the direct Meta Pixel when VITE_META_PIXEL_ID is set.
 * The direct pixel is the single source of Meta events (PageView here, Lead
 * in the site-profissional Quiz): GTM must not contain a Meta Pixel/Lead tag,
 * otherwise Lead would duplicate. Without a valid env ID nothing Meta loads.
 */
export function AnalyticsBootstrap() {
  useEffect(() => {
    try { captureAttribution(); } catch { /* noop */ }
    // NB: visit tracking now happens server-side in `visitorTrackingMiddleware`
    // (see src/start.ts) — this avoids duplicate inserts and asset noise.
    const load = () => {
      const ga4 = getGa4Id();
      const gtm = getGtmId();
      window.__0web_analytics_loaded ??= {};
      const loaded = window.__0web_analytics_loaded;

      // dataLayer + gtag shim + consent defaults
      const w = window as unknown as { dataLayer: unknown[]; gtag?: (...a: unknown[]) => void };
      w.dataLayer = w.dataLayer || [];
      if (!w.gtag) {
        w.gtag = function gtag(...args: unknown[]) {
          w.dataLayer.push(args);
        };
        window.gtag = w.gtag;
        window.gtag("consent", "default", {
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          analytics_storage: "denied",
          functionality_storage: "granted",
          security_storage: "granted",
          wait_for_update: 500,
        });
        try {
          const c = JSON.parse(localStorage.getItem("0web_consent_v1") || "null");
          if (c && c.decided) {
            window.gtag("consent", "update", {
              analytics_storage: c.analytics_storage,
              ad_storage: c.ad_storage,
              ad_user_data: c.ad_user_data,
              ad_personalization: c.ad_personalization,
              functionality_storage: c.functionality_storage,
            });
          }
        } catch {
          /* noop */
        }
        window.gtag("js", new Date());
      }

      // GTM
      if (isValidGtm(gtm) && loaded.gtm !== gtm) {
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtm.js?id=${gtm}`;
        s.dataset.zeroweb = "gtm";
        document.head.appendChild(s);
        w.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
        loaded.gtm = gtm;
      }

      // GA4
      if (isValidGa4(ga4) && loaded.ga4 !== ga4) {
        const s = document.createElement("script");
        s.async = true;
        s.src = `https://www.googletagmanager.com/gtag/js?id=${ga4}`;
        s.dataset.zeroweb = "ga4";
        document.head.appendChild(s);
        window.gtag!("config", ga4, { send_page_view: true, anonymize_ip: true });
        loaded.ga4 = ga4;
      }

      // Meta Pixel (direct fbq, env-parametrized with the real 0WEB dataset
      // as fallback in site-config). PageView fires on the visit so campaign
      // delivery/remarketing can measure from the first landing; an explicit
      // banner rejection revokes fbq consent and stops further events, and
      // the "0web:consent" listener re-runs load() on any consent change.
      // The fbq stub queues init/PageView ahead of any later Lead.
      const metaPixelId = getMetaPixelId();
      if (metaPixelId) {
        if (loaded.metaPixel === metaPixelId) {
          window.fbq?.("consent", adConsentDenied() ? "revoke" : "grant");
        } else if (!adConsentDenied()) {
          type Fbq = ((...args: unknown[]) => void) & {
            queue?: unknown[][];
            loaded?: boolean;
            version?: string;
            callMethod?: (...args: unknown[]) => void;
          };
          const win = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
          if (!win.fbq) {
            const fbq: Fbq = function (...args: unknown[]) {
              if (fbq.callMethod) fbq.callMethod(...args);
              else (fbq.queue ??= []).push(args);
            };
            fbq.queue = [];
            fbq.loaded = true;
            fbq.version = "2.0";
            win.fbq = fbq;
            win._fbq ??= fbq;
            const s = document.createElement("script");
            s.async = true;
            s.src = "https://connect.facebook.net/en_US/fbevents.js";
            s.dataset.zeroweb = "meta-pixel";
            document.head.appendChild(s);
          }
          win.fbq?.("init", metaPixelId);
          win.fbq?.("track", "PageView");
          window.__0web_meta_pixel_id = metaPixelId;
          loaded.metaPixel = metaPixelId;
        }
      }
    };
    load();
    window.addEventListener("0web:analytics-ids", load);
    window.addEventListener("0web:consent", load);
    return () => {
      window.removeEventListener("0web:analytics-ids", load);
      window.removeEventListener("0web:consent", load);
    };
  }, []);
  return null;
}
