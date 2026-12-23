import { createFileRoute } from "@tanstack/react-router";

// Ação explícita da revisão. Sem persistência, destinatário fixo do cadastro comercial.
export const Route = createFileRoute("/pedido-acai-cremoso")({
  server: { handlers: {
    POST: async ({ request }) => {
      const { redirectAcaiOrder } = await import("@/lib/acai-order.server");
      return redirectAcaiOrder(request);
    }
  }}
});
