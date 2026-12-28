import { createFileRoute } from "@tanstack/react-router";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { AlarmamDocument } from "@/components/alarmam/AlarmamDocument";
import { projeto } from "@/components/alarmam/project";
import css from "@/components/alarmam/page.css?url";
import { breadcrumbNode, graph } from "@/lib/portfolio-seo";

const title = "ALARMAM | Monitoramento e câmeras para lojas em Curitiba";
const description = projeto.descricao.valor;
const url = "https://0web.com.br/portfolio/alarmam";
const image = "https://0web.com.br/alarmam/social.jpg";
export const Route = createFileRoute("/portfolio/alarmam")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "stylesheet", href: css },
      ...["barlow", "source"].map((font) => ({
        rel: "preload",
        as: "font",
        type: "font/woff2",
        crossOrigin: "anonymous" as const,
        href: "/alarmam/" + font + ".woff2",
      })),
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          { "@type": "WebPage", name: title, url, description, image },
          breadcrumbNode([
            { name: "Início", path: "/" },
            { name: "Portfólio", path: "/portfolio" },
            { name: "ALARMAM", path: "/portfolio/alarmam" },
          ]),
        ]),
      },
    ],
  }),
  component: () => (
    <PortfolioStandardShell
      shareButtonInClientContent
      slug="alarmam"
      siteNameOverride="ALARMAM Monitoramento"
    >
      <AlarmamDocument />
    </PortfolioStandardShell>
  ),
});
