import { createFileRoute } from "@tanstack/react-router";
import pageHtml from "../content/posicionamento-ia-r7.html?raw";


const GEO_PORTAL_NAVIGATION_HTML = [
  '<div class="geo-portal-nav" data-geo-portal-nav>',
  '<div class="shell geo-portal-nav__inner">',
  '<nav aria-label="Breadcrumb" data-breadcrumbs="1"><ol>',
  '<li><a href="/">Início</a></li>',
  '<li><a href="/solucoes">Soluções</a></li>',
  '<li><a href="/servicos/categoria/seo">SEO e Conteúdo</a></li>',
  '<li><span aria-current="page">Posicionamento em IA</span></li>',
  '</ol></nav>',
  '<nav class="geo-portal-links" aria-label="Explorar temas relacionados">',
  '<a href="/servicos">Todos os serviços</a>',
  '<a href="/servicos/categoria/ia">Inteligência Artificial</a>',
  '<a href="/solucoes">Soluções 0WEB</a>',
  '<a class="geo-portal-links__primary" href="/funil-geo-intelligence-360?source=geo-intelligence-360&amp;campaign=geo-intelligence-360&amp;placement=breadcrumb" data-geo-funnel-cta>Preencher briefing GEO ↗</a>',
  '</nav></div></div>',
].join("");

const GEO_PORTAL_NAV_STYLES = [
  '<style id="geo-portal-navigation">',
  '.geo-portal-nav{position:relative;z-index:40;background:#101b2b;color:#dbe6f4;border-bottom:1px solid #ffffff20;font-size:12px}',
  '.geo-portal-nav__inner{display:flex;flex-direction:column;gap:10px;padding:12px 0}',
  '.geo-portal-nav ol{display:flex;flex-wrap:wrap;align-items:center;gap:6px;list-style:none;margin:0;padding:0}',
  '.geo-portal-nav ol li{display:inline-flex;align-items:center;gap:6px}',
  '.geo-portal-nav ol li+li:before{content:"›";color:#91a5bd}',
  '.geo-portal-nav a{color:#dbe6f4}',
  '.geo-portal-nav a:hover{color:#9ee8ff;text-decoration:underline}',
  '.geo-portal-nav [aria-current="page"]{color:#9ee8ff;font-weight:700}',
  '.geo-portal-links{display:flex;flex-wrap:wrap;gap:8px}',
  '.geo-portal-links a{border:1px solid #ffffff2b;border-radius:999px;padding:7px 11px;font-size:11px}',
  '.geo-portal-links .geo-portal-links__primary{background:#9ee8ff;color:#0b101a;border-color:#9ee8ff;font-weight:800}',
  '@media(max-width:640px){.geo-portal-nav__inner{width:calc(100% - 32px)}.geo-portal-links{gap:6px}.geo-portal-links a{padding:7px 9px}}',
  '</style>',
].join("");

const GEO_BREADCRUMB_SCHEMA =
  '<script type="application/ld+json">' +
  JSON.stringify({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Início", item: "https://0web.com.br/" },
      { "@type": "ListItem", position: 2, name: "Soluções", item: "https://0web.com.br/solucoes" },
      { "@type": "ListItem", position: 3, name: "SEO e Conteúdo", item: "https://0web.com.br/servicos/categoria/seo" },
      { "@type": "ListItem", position: 4, name: "Posicionamento em IA", item: "https://0web.com.br/posicionamento-ia" },
    ],
  }) +
  "</script>";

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

  const withPortalStyles = withDedicatedFunnel.replace("</head>", GEO_PORTAL_NAV_STYLES + GEO_BREADCRUMB_SCHEMA + "</head>");
  if (withPortalStyles === withDedicatedFunnel) throw new Error("GEO campaign document has no closing head marker.");
  const withPortalNavigation = withPortalStyles.replace("</header>", "</header>" + GEO_PORTAL_NAVIGATION_HTML);
  if (withPortalNavigation === withPortalStyles) throw new Error("GEO campaign document has no closing header marker.");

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
  return withPortalNavigation.replace("</body></html>", attributionScript + "</body></html>");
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
