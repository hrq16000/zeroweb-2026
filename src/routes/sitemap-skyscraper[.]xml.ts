import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

// sitemap-skyscraper.xml foi descontinuado na reorganização editorial 0WEB R1.
// As URLs antigas recebem redirecionamentos 301 para as páginas de serviço.
export const Route = createFileRoute("/sitemap-skyscraper.xml")({
  server: {
    handlers: {
      GET: async () =>
        new Response(null, {
          status: 410,
          headers: { "Cache-Control": "public, max-age=86400" },
        }),
    },
  },
});
