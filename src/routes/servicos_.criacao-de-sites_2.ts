import { createFileRoute } from "@tanstack/react-router";
import historicalPage from "@/lib/archives/criacao-de-sites-20261230.html?raw";

// Immutable historical snapshot. No loader, product data, checkout or tracking.
export const Route = createFileRoute("/servicos_/criacao-de-sites_2")({
  server: {
    handlers: {
      GET: () => new Response(historicalPage, {
        headers: {
          "Content-Type": "text/html; charset=utf-8",
          "Cache-Control": "public, max-age=3600",
          "X-Robots-Tag": "index, follow",
          "X-Content-Type-Options": "nosniff",
          "Content-Security-Policy": "default-src 'none'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; base-uri 'none'; form-action 'none'; frame-ancestors 'self'",
        },
      }),
    },
  },
});
