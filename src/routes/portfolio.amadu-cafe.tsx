import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useNativePortfolioVisitorLocation } from "@/components/portfolio/NativePortfolioVisitorLocation";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
import markup from "./-amadu-markup.html?raw";
import { mountAmadu } from "./-amadu-runtime";
import "./amadu-portfolio.css";

const slug = "amadu-cafe";
const name = "Amadú Café";
const url = "https://0web.com.br/portfolio/" + slug;
const title = name + " | Brunch em Santa Felicidade, Curitiba";
const description = "Uma pausa com alma latina na Avenida Manoel Ribas. Veja a experiência do Amadú Café e consulte a disponibilidade do brunch.";
const social = "https://0web.com.br/images/amadu-cafe/social-editorial.jpg";
export const Route = createFileRoute("/portfolio/amadu-cafe")({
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
      { property: "og:image", content: social }, { property: "og:image:alt", content: "Fotografia editorial licenciada de xícara de espresso, Deerpeter; não representa produto do Amadú" },
      { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:image", content: social },
    ],
    links: [{ rel: "canonical", href: url }, { rel: "icon", type: "image/svg+xml", href: "/images/amadu-cafe/icon.svg" }],
    scripts: [{ type: "application/ld+json", children: graph([
      organizationNode(), breadcrumbNode([{ name: "Início", path: "/" }, { name: "Portfólio", path: "/portfolio" }, { name, path: "/portfolio/" + slug }]),
      { "@type": "WebPage", "@id": url + "#page", url, name: title, description, inLanguage: "pt-BR", about: { "@id": url + "#cafe" } },
      { "@type": "CafeOrCoffeeShop", "@id": url + "#cafe", name, address: { "@type": "PostalAddress", streetAddress: "Av. Manoel Ribas, 5445, Santa Felicidade", addressLocality: "Curitiba", addressRegion: "PR", addressCountry: "BR" } },
    ]) }],
  }),
  component: AmaduPortfolio,
});

const content = { __html: markup };
function AmaduPortfolio() {
  const root = useRef<HTMLDivElement>(null);
  const visitor = useNativePortfolioVisitorLocation(root, "amadu-visitor-geo", "dark");
  const locationRef = visitor.read;
  useEffect(() => {
    if (root.current) return mountAmadu(root.current, () => locationRef.current);
  }, [locationRef]);
  return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name}
    contactFloatingEnabled={false} conversionNarrativeEnabled={false}
    seoContextOverride={{ city: "Curitiba", state: "PR", neighborhood: "Santa Felicidade" }}>
    {/* Markup is authored, versioned and contains no user or server input. */}
    <div className="ad-page no-film-js" ref={root} dangerouslySetInnerHTML={content} />
    {visitor.field}
  </PortfolioStandardShell>;
}
