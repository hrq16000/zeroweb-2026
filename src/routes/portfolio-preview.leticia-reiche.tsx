import { createFileRoute } from "@tanstack/react-router";
import { LeticiaReichePreviewPage } from "@/components/site/LeticiaReichePreviewPage";

/** Demonstração pública não oficial, sem indexação ou captação. Autorizada pelo operador da 0WEB. */

export const Route = createFileRoute("/portfolio-preview/leticia-reiche")({
  head: () => ({
    links: [{ rel: "canonical", href: "https://0web.com.br/portfolio-preview/leticia-reiche" }],
    meta: [
      { title: "Letícia Reiche | Conceito não oficial — prévia 0WEB" },
      { name: "description", content: "Conceito visual 0WEB baseado em briefing não confirmado. Não é site oficial. Demonstração pública, sem formulário, contato, agenda ou coleta de dados." },
      { name: "robots", content: "noindex,nofollow,noarchive,noimageindex" },
      { property: "og:title", content: "Letícia Reiche — conceito visual não oficial | 0WEB" },
      { property: "og:description", content: "Demonstração pública não oficial da 0WEB; identidade e informações aguardam aprovação da profissional." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://0web.com.br/portfolio-preview/leticia-reiche" },
      { property: "og:image", content: "https://0web.com.br/images/leticia-reiche/social-og.svg" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: LeticiaReichePreviewPage,
});
