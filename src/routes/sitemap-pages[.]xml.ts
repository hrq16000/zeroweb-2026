import { createFileRoute } from "@tanstack/react-router";
import { resolveBaseUrl, renderSitemap } from "@/lib/sitemap-utils";
import { SATELLITES } from "@/lib/sites-robustos";
import { portalSegmentPaths } from "@/lib/site-profissional/segment-portal";
import { SERVICE_CATEGORY_HUBS } from "@/lib/service-categories";

export const Route = createFileRoute("/sitemap-pages.xml")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        return renderSitemap(resolveBaseUrl(request), [
          { path: "/", changefreq: "weekly", priority: "1.0" },
          { path: "/site-profissional", changefreq: "weekly", priority: "0.95" },
          ...portalSegmentPaths.map((path) => ({
            path,
            changefreq: "weekly" as const,
            priority: "0.8",
          })),
          { path: "/servicos", changefreq: "weekly", priority: "0.95" },
          // Historical snapshot requested by the owner; not an active service/product.
          { path: "/servicos/criacao-de-sites_2", changefreq: "yearly", priority: "0.2", lastmod: "2026-12-30" },
          { path: "/sobre", changefreq: "monthly", priority: "0.7" },
          { path: "/contato", changefreq: "monthly", priority: "0.8" },
          { path: "/presenca-web-essencial", changefreq: "monthly", priority: "0.9" },
          { path: "/posicionamento-ia", changefreq: "monthly", priority: "0.9" },
          { path: "/infraestrutura", changefreq: "monthly", priority: "0.8" },
          { path: "/sites", changefreq: "weekly", priority: "0.85" },
          { path: "/sites/restaurantes", changefreq: "monthly", priority: "0.75" },
          { path: "/marketing-juridico", changefreq: "monthly", priority: "0.85" },
          { path: "/sites/advocacia", changefreq: "monthly", priority: "0.75" },
          { path: "/sites/imobiliarias", changefreq: "monthly", priority: "0.75" },
          { path: "/sites/clinicas", changefreq: "monthly", priority: "0.75" },
          { path: "/sites/oficinas", changefreq: "monthly", priority: "0.75" },
          { path: "/sites/lojas", changefreq: "monthly", priority: "0.75" },
          { path: "/sites/comercios", changefreq: "monthly", priority: "0.75" },
          { path: "/sites/prestadores-de-servicos", changefreq: "monthly", priority: "0.75" },
          { path: "/planos-comparativo", changefreq: "monthly", priority: "0.9" },
          { path: "/areas-de-atendimento", changefreq: "weekly", priority: "0.9" },
          { path: "/sites-robustos", changefreq: "weekly", priority: "0.95" },
          ...SERVICE_CATEGORY_HUBS.map((c) => ({
            path: `/servicos/categoria/${c.slug}`,
            changefreq: "weekly" as const,
            priority: "0.85",
          })),
          ...SATELLITES.map((s) => ({
            path: `/sites-robustos/${s.slug}`,
            changefreq: "monthly" as const,
            priority: "0.8",
          })),
          { path: "/cidades", changefreq: "weekly", priority: "0.85" },
          { path: "/estados", changefreq: "weekly", priority: "0.75" },

          { path: "/cases", changefreq: "weekly", priority: "0.8" },
          { path: "/planos", changefreq: "monthly", priority: "0.8" },
          { path: "/faq", changefreq: "monthly", priority: "0.7" },
          { path: "/mapa-do-site", changefreq: "monthly", priority: "0.4" },
          { path: "/calculadora-orcamento", changefreq: "monthly", priority: "0.8" },
          { path: "/solicitar-diagnostico", changefreq: "monthly", priority: "0.85" },
          { path: "/politica-privacidade", changefreq: "yearly", priority: "0.2" },
          { path: "/lgpd", changefreq: "yearly", priority: "0.3" },

          { path: "/termos", changefreq: "yearly", priority: "0.2" },
        ]);
      },
    },
  },
});
