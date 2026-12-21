import { createFileRoute } from "@tanstack/react-router";
import { resolveBaseUrl, renderSitemap } from "@/lib/sitemap-utils";
import { ALL_SERVICE_SLUGS, SERVICES } from "@/lib/services-data";
import { canonicalPosts } from "@/lib/blog-data";
import { listServicesNav } from "@/lib/services-nav.functions";
import { selectEditorialServiceSitemapSlugs } from "@/lib/sitemap-publication-policy";

export const Route = createFileRoute("/sitemap-services.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        // Banco é fonte de verdade — respeita flag show_in_sitemap.
        // Fallback para slugs estáticos quando o DB não responde.
        let slugs: string[] = [];
        try {
          const nav = await listServicesNav();
          const editorialOwnerSlugs = [...new Set(
            canonicalPosts
              .map((post) => post.relatedServiceSlug)
              .filter((slug): slug is string => Boolean(slug && SERVICES[slug])),
          )];
          slugs = selectEditorialServiceSitemapSlugs({
            sitemapSlugs: nav.sitemap,
            solutionSitemapSlugs: nav.solutionsSitemap,
            editorialOwnerSlugs,
            fallbackSlugs: ALL_SERVICE_SLUGS,
          });
        } catch (err) {
          console.error("[sitemap-services] db read failed, using static slugs", err);
          slugs = [...ALL_SERVICE_SLUGS];
        }
        return renderSitemap(
          resolveBaseUrl(request),
          [...new Set(slugs)].sort().map((s) => ({
            path: `/servicos/${s}`,
            changefreq: "monthly" as const,
            priority: "0.85",
          })),
        );
      },
    },
  },
});
