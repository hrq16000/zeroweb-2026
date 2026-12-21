// Sprint 12 — Hub dedicado /blog/conversao
import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { HubPage, buildHubHead } from "@/components/site/HubPage";
import { findCluster } from "@/lib/content-taxonomy";

const CLUSTER_SLUG = "conversao";

export const Route = createFileRoute("/blog/conversao")({
  beforeLoad: ({ location }) => {
    throw redirect({ href: `/servicos/landing-pages${location.searchStr}`, statusCode: 301, replace: true });
  },
  loader: () => {
    const cluster = findCluster(CLUSTER_SLUG);
    if (!cluster) throw notFound();
    return { cluster };
  },
  head: ({ loaderData }) => (loaderData ? buildHubHead(loaderData.cluster) : { meta: [{ title: "Hub" }] }),
  component: HubRoute,
});

function HubRoute() {
  const { cluster } = Route.useLoaderData();
  return <HubPage cluster={cluster} />;
}
