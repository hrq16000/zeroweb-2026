import { createFileRoute } from "@tanstack/react-router";
import pageHtml from "../content/posicionamento-ia-r7.html?raw";

/**
 * GEO Intelligence 360° — R8 cinematic campaign page.
 * The R7 filename is retained to avoid duplicating the 2 MB embedded-media
 * document; the first three approved screens remain preserved.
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
