import { createFileRoute } from "@tanstack/react-router";
import { SegmentDirectory } from "@/components/site-profissional/SegmentPortal";
import { SEGMENT_HUB, portalSegments } from "@/lib/site-profissional/segment-portal";
import { absUrl } from "@/lib/seo";
import { parseCampaignSearch } from "@/lib/site-config";
const title = "Criação de sites por segmento | Site Profissional 0WEB";
const description =
  "Encontre um site profissional para o seu ramo: comércio, serviços, alimentação, beleza, tecnologia e mais. Atendimento online no Brasil, prévia grátis, R$ 99,99/mês e até 2 dias após briefing completo.";
export const Route = createFileRoute("/site-profissional_/segmentos/")({
  validateSearch: parseCampaignSearch,
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: absUrl(SEGMENT_HUB) },
      {
        property: "og:image",
        content: absUrl("/images/site-profissional/0web-site-profissional-brasil.jpg"),
      },
    ],
    links: [{ rel: "canonical", href: absUrl(SEGMENT_HUB) }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          itemListElement: portalSegments
            .filter((s) => s.published)
            .map((s, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: "Site para " + s.name,
              url: absUrl(SEGMENT_HUB + "/" + s.slug),
            })),
        }),
      },
    ],
  }),
  component: () => <SegmentDirectory search={Route.useSearch()} />,
});
