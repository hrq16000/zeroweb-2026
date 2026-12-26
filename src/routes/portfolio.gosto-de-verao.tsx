import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useNativePortfolioVisitorLocation } from "@/components/portfolio/NativePortfolioVisitorLocation";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
import markup from "./-gosto-markup.html?raw";
import { mountGosto } from "./-gosto-runtime";
import "./gosto-portfolio.css";

const slug = "gosto-de-verao";
const name = "Gosto de Verão";
const url = "https://0web.com.br/portfolio/" + slug;
const title = name + " | Sorveteria em São José dos Pinhais";
const description = "Sorveteria Gosto de Verão na Rua José Pedro Andriguetto, 137, Águas Belas, São José dos Pinhais/PR. Consulte sabores e atendimento.";
const social = "https://0web.com.br/images/gosto-de-verao/social-r4.jpg";
export const Route = createFileRoute("/portfolio/gosto-de-verao")({
  server: { handlers: { POST: async ({ request }) => {
    const { handlePortfolioMessageHandoff } = await import("@/lib/portfolio-message-handoff.server");
    return handlePortfolioMessageHandoff(request, slug);
  } } },
  head: () => ({
    meta: [
      { title }, { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { property: "og:image", content: social }, { property: "og:image:alt", content: "Marca Gosto de Verão e sorvete em casquinha, fotografia editorial licenciada" },
      { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:image", content: social },
    ],
    links: [{ rel: "canonical", href: url }, { rel: "icon", type: "image/svg+xml", href: "/images/gosto-de-verao/icon.svg" }],
    scripts: [{ type: "application/ld+json", children: graph([
      organizationNode(), breadcrumbNode([{ name: "Início", path: "/" }, { name: "Portfólio", path: "/portfolio" }, { name, path: "/portfolio/" + slug }]),
      { "@type": "WebPage", "@id": url + "#page", url, name: title, description, inLanguage: "pt-BR", about: { "@id": url + "#sorveteria" } },
      { "@type": "IceCreamShop", "@id": url + "#sorveteria", name, address: { "@type": "PostalAddress", streetAddress: "Rua José Pedro Andriguetto, 137", addressLocality: "São José dos Pinhais", postalCode: "83040-600", addressRegion: "PR", addressCountry: "BR" } },
    ]) }],
  }),
  component: GostoPortfolio,
});

const content = { __html: markup };
function GostoPortfolio() {
  const root = useRef<HTMLDivElement>(null);
  const visitor = useNativePortfolioVisitorLocation(root, "gosto-visitor-geo", "light");
  const locationRef = visitor.read;
  useEffect(() => {
    if (root.current) return mountGosto(root.current, () => locationRef.current);
  }, [locationRef]);
  return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name}
    contactFloatingEnabled={false} conversionNarrativeEnabled={false}
    seoContextOverride={{ city: "São José dos Pinhais", state: "PR", neighborhood: "Águas Belas" }}>
    {/* Markup is authored, versioned and contains no user or server input. */}
    <div className="gv-page" ref={root} dangerouslySetInnerHTML={content} />
    {visitor.field}
  </PortfolioStandardShell>;
}

