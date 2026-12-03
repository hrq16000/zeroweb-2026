import { createFileRoute } from "@tanstack/react-router";
import { LeticiaReichePreviewPage } from "@/components/site/LeticiaReichePreviewPage";

/** Demonstração editorial pública indexável, sem captação nem aprovação comercial. Autorizada pelo operador da 0WEB. */

export const Route = createFileRoute("/portfolio-preview/leticia-reiche")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://0web.com.br/portfolio-preview/leticia-reiche" }, { rel: "icon", type: "image/svg+xml", href: "https://0web.com.br/images/leticia-reiche/logo.svg" }],
    meta: [
      { title: "Letícia Reiche | Conceito não oficial — prévia 0WEB" },
      { name: "description", content: "Conceito visual 0WEB baseado em briefing não confirmado. Não é site oficial. Demonstração pública, sem formulário, contato, agenda ou coleta de dados." },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
      { property: "og:title", content: "Letícia Reiche — conceito visual não oficial | 0WEB" },
      { property: "og:description", content: "Demonstração pública não oficial da 0WEB; identidade e informações aguardam aprovação da profissional." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://0web.com.br/portfolio-preview/leticia-reiche" },
      { property: "og:image", content: "https://0web.com.br/images/leticia-reiche/social-og.svg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify({
      "@context": "https://schema.org", "@type": "WebPage",
      "@id": "https://0web.com.br/portfolio-preview/leticia-reiche#webpage",
      url: "https://0web.com.br/portfolio-preview/leticia-reiche",
      name: "Letícia Reiche — conceito visual não oficial | 0WEB",
      genre: "Demonstração autoral não oficial, briefing não confirmado",
      inLanguage: "pt-BR", publisher: { "@type": "Organization", name: "0WEB", url: "https://0web.com.br" },
    }) }],
  }),
  component: LeticiaReichePreviewPage,
});
