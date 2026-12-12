import { createFileRoute } from "@tanstack/react-router";
import pageHtml from "../content/posicionamento-ia-r7.html?raw";

const GEO_FUNNEL_HREF_RE =
  /href="https:\/\/0web\.com\.br\/contato\?purpose=proposal&amp;source=geo-intelligence-360&amp;placement=(section|footer)&amp;serviceSlug=posicionamento-ia&amp;campaign=geo-intelligence-360"/g;

function buildCampaignHtml() {
  const matches = pageHtml.match(GEO_FUNNEL_HREF_RE) ?? [];
  if (matches.length !== 3) {
    throw new Error(`Expected 3 GEO campaign CTAs, found ${matches.length}.`);
  }

  const withDedicatedFunnel = pageHtml.replace(
    GEO_FUNNEL_HREF_RE,
    (_match, placement: string) =>
      `href="/funil-geo-intelligence-360?source=geo-intelligence-360&amp;campaign=geo-intelligence-360&amp;placement=${placement}" data-geo-funnel-cta`,
  );

  const attributionScript = `<script id="geo-funnel-attribution">
    (() => {
      const sourceUrl = new URL(window.location.href);
      const keys = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term", "gclid", "fbclid"];
      document.querySelectorAll("a[data-geo-funnel-cta]").forEach((link) => {
        const destination = new URL(link.href, window.location.origin);
        keys.forEach((key) => {
          const value = sourceUrl.searchParams.get(key);
          if (value && !destination.searchParams.has(key)) destination.searchParams.set(key, value);
        });
        link.href = destination.pathname + destination.search + destination.hash;
      });
    })();
  </script>`;

  if (!withDedicatedFunnel.includes("</body></html>")) {
    throw new Error("GEO campaign document has no closing body marker.");
  }
  return withDedicatedFunnel.replace("</body></html>", attributionScript + "</body></html>");
}

const campaignHtml = buildCampaignHtml();

/**
 * GEO Intelligence 360° — R7 campaign page.
 * Serve the approved standalone document directly so its native motion,
 * embedded media and interactions remain intact without an iframe.
 */
export const Route = createFileRoute("/posicionamento-ia")({
  server: {
    handlers: {
      GET: async () =>
        new Response(campaignHtml, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
            "X-Content-Type-Options": "nosniff",
          },
        }),
    },
  },
});
