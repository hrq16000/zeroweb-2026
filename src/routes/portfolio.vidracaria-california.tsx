import { createFileRoute } from "@tanstack/react-router";
import { VidracariaCaliforniaDemoPage } from "@/components/site/VidracariaCaliforniaDemoPage";

const url = "https://0web.com.br/portfolio/vidracaria-california";
const title = "Vidraçaria Califórnia no Bairro Alto | Demonstração 0WEB";
const description = "Estudo independente da 0WEB para uma vidraçaria no Bairro Alto, Curitiba. Experimente a simulação de orçamento sem enviar dados à loja.";
const image = "https://0web.com.br/images/vidracaria-california/capa-demonstracao.jpg";

export const Route = createFileRoute("/portfolio/vidracaria-california")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:alt", content: "Ilustração editorial de painéis de vidro para a demonstração da 0WEB" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "WebPage",
        "@id": url + "#webpage",
        url,
        name: title,
        description,
        inLanguage: "pt-BR",
        genre: "Portfólio demonstrativo, não é o site oficial do estabelecimento",
        publisher: { "@type": "Organization", name: "0WEB", url: "https://0web.com.br" },
      }),
    }],
  }),
  component: VidracariaCaliforniaDemoPage,
});
