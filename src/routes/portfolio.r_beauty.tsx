import { createFileRoute } from "@tanstack/react-router";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { RBeautyEditorialView } from "@/components/site/RBeautyEditorialView";

const TITLE = "R_Beauty Haute Studio · Cílios, unhas e sobrancelhas";
const DESC = "Conheça os procedimentos de cílios, unhas, sobrancelhas e autocuidado do R_Beauty Haute Studio no Boneca do Iguaçu.";
const URL = "https://0web.com.br/portfolio/r_beauty";
const SOCIAL_IMAGE = "https://0web.com.br/images/r-beauty-cilios.jpg";
const ICON = "/images/r-beauty-icon-192.webp";

export const Route = createFileRoute("/portfolio/r_beauty")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "R_Beauty Haute Studio" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:alt", content: "R_Beauty Studio com destaque para cílios" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: SOCIAL_IMAGE },
    ],
    links: [{ rel: "canonical", href: URL }, { rel: "preload", as: "image", imageSrcSet: "/images/r-beauty/flyer-360.webp 360w, /images/r-beauty/flyer-440.webp 440w, /images/r-beauty/flyer-520.webp 520w, /images/r-beauty/flyer-682.webp 682w", imageSizes: "(min-width: 1280px) 440px, (min-width: 1024px) 37vw, calc(100vw - 64px)", fetchPriority: "high" }, { rel: "icon", type: "image/webp", href: ICON }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({ "@context": "https://schema.org", "@type": "WebPage", "@id": URL, url: URL, name: TITLE, description: DESC, image: SOCIAL_IMAGE, inLanguage: "pt-BR", about: { "@type": "BeautySalon", name: "R_Beauty Studio" } }),
    }],
  }),
  component: RBeautyEditorialViewRoute,
});

function RBeautyEditorialViewRoute() {
  return (
    <PortfolioStandardShell slug="r_beauty">
      <RBeautyEditorialView />
    </PortfolioStandardShell>
  );
}
