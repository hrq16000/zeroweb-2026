import { createFileRoute } from "@tanstack/react-router";
import pageHtml from "../content/posicionamento-ia-r7.html?raw";

/**
 * GEO Intelligence 360° — R7 campaign page.
 * Serve the approved standalone document directly so its native motion,
 * embedded media and interactions remain intact without an iframe.
 */
export const Route = createFileRoute("/posicionamento-ia")({
  server: {
    handlers: {
      GET: async () =>
        new Response(pageHtml, {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "public, max-age=0, s-maxage=300, stale-while-revalidate=86400",
            "X-Content-Type-Options": "nosniff",
          },
        }),
    },
  },
});
