import { useWebMCP } from "use-webmcp-tool";
import { runWebMCPTool } from "@/lib/webmcp-telemetry";

type VisibleService = {
  slug: string;
  name: string;
  price: number | string | null;
  pricePeriod?: string | null;
  description: string;
};

export function ServicesWebMcpRegistration({
  isPending,
  services,
}: {
  isPending: boolean;
  services: VisibleService[];
}) {
  useWebMCP({
    name: "list_visible_products",
    description: "Consulte somente os produtos visíveis na página atual, respeitando os filtros e a paginação.",
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true, untrustedContentHint: true },
    execute: () => runWebMCPTool("list_visible_products", () => {
      if (isPending) return "Catálogo carregando.";
      if (!services.length) return "Nenhum produto nesta página.";
      return services.map((s) => `${s.slug}: ${s.name} — R$ ${Number(s.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}${s.pricePeriod ? `/${s.pricePeriod}` : ""} — ${s.description}`).join("\n");
    }),
  });
  return null;
}
