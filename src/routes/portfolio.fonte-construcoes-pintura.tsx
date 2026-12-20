import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useNativePortfolioVisitorLocation } from "@/components/portfolio/NativePortfolioVisitorLocation";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
import markup from "./-fonte-pintura-markup.html?raw";
import { mountFonte } from "./-fonte-pintura-runtime";
import "./fonte-pintura-portfolio.css";

const slug = "fonte-construcoes-pintura";
const name = "Fonte Construções e Reformas";
const url = "https://0web.com.br/portfolio/" + slug;
const title = "Fonte Construções | Pintura residencial na Grande Florianópolis";
const description = "Pintura e restauração interna e externa na Grande Florianópolis. Veja a campanha para casas de até 100 m², com material e mão de obra, e solicite orçamento.";
const image = "https://0web.com.br/images/" + slug + "/social.jpg";

export const Route = createFileRoute("/portfolio/fonte-construcoes-pintura")({
  server: { handlers: { POST: async ({ request }) => {
    const { handlePortfolioMessageHandoff } = await import("@/lib/portfolio-message-handoff.server");
    return handlePortfolioMessageHandoff(request, slug);
  } } },
  head: () => ({
    meta: [
      { title }, { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:url", content: url }, { property: "og:type", content: "website" },
      { property: "og:image", content: image }, { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Estudo conceitual de fachada residencial renovada" },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }, { rel: "icon", type: "image/svg+xml", href: "/images/" + slug + "/icon.svg" }],
    scripts: [{ type: "application/ld+json", children: graph([
      organizationNode(),
      breadcrumbNode([{ name: "Início", path: "/" }, { name: "Portfólio", path: "/portfolio" }, { name, path: "/portfolio/" + slug }]),
      { "@type": "WebPage", "@id": url + "#page", url, name: title, description, inLanguage: "pt-BR", about: { "@id": url + "#pintura" } },
      { "@type": "Service", "@id": url + "#pintura", name: "Pintura e restauração residencial", provider: { "@type": "Organization", name },
        areaServed: ["Palhoça", "São José", "Florianópolis", "Biguaçu", "Santo Amaro da Imperatriz", "São Pedro de Alcântara"].map((name) => ({ "@type": "City", name })) },
    ]) }],
  }),
  component: FontePortfolio,
});

const content = { __html: markup }; // Static versioned content, not user/server input.
function FontePortfolio() {
  const root = useRef<HTMLDivElement>(null);
  const visitor = useNativePortfolioVisitorLocation(root, "fonte-pintura-visitor-geo", "light");
  const locationRef = visitor.read;
  useEffect(() => {
    if (root.current) return mountFonte(root.current, () => locationRef.current);
  }, [locationRef]);
  return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name}
    contactFloatingEnabled={false} conversionNarrativeEnabled={false}>
    <div className="fonte-page" ref={root} dangerouslySetInnerHTML={content} />
    {visitor.field}
  </PortfolioStandardShell>;
}
