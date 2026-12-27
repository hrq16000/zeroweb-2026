import { createFileRoute, notFound } from "@tanstack/react-router";
import { SegmentAcquisition } from "@/components/site-profissional/SegmentPortal";
import { editorialFor } from "@/lib/site-profissional/segment-portal";
import { segmentPortalHead } from "@/lib/site-profissional/segment-portal-seo";
import { parseCampaignSearch } from "@/lib/site-config";
export const Route = createFileRoute("/site-profissional_/segmentos/$ramo")({
  validateSearch: parseCampaignSearch,
  loader: ({ params }) => {
    const segment = editorialFor(params.ramo);
    if (!segment) throw notFound();
    return { segment };
  },
  head: ({ loaderData }) =>
    loaderData
      ? segmentPortalHead(loaderData.segment)
      : { meta: [{ name: "robots", content: "noindex,follow" }] },
  component: () => (
    <SegmentAcquisition segment={Route.useLoaderData().segment} search={Route.useSearch()} />
  ),
});
