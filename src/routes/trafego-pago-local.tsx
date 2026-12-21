import { createFileRoute, redirect } from "@tanstack/react-router";
import { parseCampaignSearch } from "@/lib/site-config";

// Permanent 301 — page moved to /servicos/trafego-pago-local
export const Route = createFileRoute("/trafego-pago-local")({
  beforeLoad: ({ location }) => {
    throw redirect({ to: "/servicos/trafego-pago-local", search: parseCampaignSearch(location.search), statusCode: 301 });
  },
  component: () => null,
});
