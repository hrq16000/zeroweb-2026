import { createFileRoute, notFound } from "@tanstack/react-router";
import { SegmentAcquisition } from "@/components/site-profissional/SegmentPortal";
import { editorialFor } from "@/lib/site-profissional/segment-portal";
import { segmentPortalHead } from "@/lib/site-profissional/segment-portal-seo";
import { parseCampaignSearch } from "@/lib/site-config";
export const Route = createFileRoute("/site-profissional_/segmentos/$ramo_/$cidade")({
  validateSearch: parseCampaignSearch,
  loader: ({ params }) => {
    const segment = editorialFor(params.ramo);
    const city = segment?.cities.find((c) => c.slug === params.cidade);
    if (!segment || !city) throw notFound();
    return { segment, city };
  },
  head: ({ loaderData }) =>
    loaderData
      ? segmentPortalHead(loaderData.segment, loaderData.city)
      : { meta: [{ name: "robots", content: "noindex,follow" }] },
  component: () => {
    const { segment, city } = Route.useLoaderData();
    return <SegmentAcquisition segment={segment} city={city} search={Route.useSearch()} />;
  },
});
