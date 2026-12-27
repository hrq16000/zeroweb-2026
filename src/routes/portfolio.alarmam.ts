import { createFileRoute } from "@tanstack/react-router";

// A proposta tem documento próprio, sem o JSON-LD, funil ou links do portal.
export const Route = createFileRoute("/portfolio/alarmam")({
  server: {
    handlers: {
      GET: async () => {
        const { alarmamResponse } = await import("@/components/alarmam/page.server");
        return alarmamResponse();
      },
    },
  },
});
