import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef } from "react";
import { useNativePortfolioVisitorLocation } from "@/components/portfolio/NativePortfolioVisitorLocation";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
import markup from "./-guizao-markup.html?raw";
import { mountGuizao } from "./-guizao-runtime";
import "./guizao-portfolio.css";
const slug = "barbearia-do-guizao";
const name = "Barbearia do Guizão";
const url = "https://0web.com.br/portfolio/" + slug;
const title = name + " | Ouro Fino, São José dos Pinhais";
const description = "Degradê, fio navalha, design personalizado e corte infantil no Ouro Fino. Escolha o serviço e agende na Barbearia do Guizão pelo WhatsApp.";
const img = "https://0web.com.br/images/barbearia-do-guizao/social-editorial.jpg";
export const Route = createFileRoute("/portfolio/barbearia-do-guizao")({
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
      { property: "og:image", content: img }, { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Fotografia editorial licenciada de cadeiras de barbearia, Barney Goodman; não representa a barbearia" },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:image", content: img },
    ],
    links: [{ rel: "canonical", href: url }, { rel: "icon", type: "image/svg+xml", href: "/images/barbearia-do-guizao/icon.svg" }],
    scripts: [{ type: "application/ld+json", children: graph([
      organizationNode(), breadcrumbNode([{ name: "Início", path: "/" }, { name: "Portfólio", path: "/portfolio" }, { name, path: "/portfolio/" + slug }]),
      { "@type": "WebPage", "@id": url + "#page", url, name: title, description, inLanguage: "pt-BR", about: { "@id": url + "#barbearia" } },
      { "@type": "HairSalon", "@id": url + "#barbearia", name,
        address: { "@type": "PostalAddress", streetAddress: "Rua João Manuel da Silva, 6, Ouro Fino", addressLocality: "São José dos Pinhais", addressRegion: "PR", addressCountry: "BR" },
        sameAs: ["https://www.instagram.com/barbearia.do.guizao/"],
        openingHours: ["Tu-Sa 09:00-20:00"] },
    ]) }],
  }),
  component: GuizaoPortfolio,
});
const content = { __html: markup };
function GuizaoPortfolio() {
  const root = useRef<HTMLDivElement>(null);
  const visitor = useNativePortfolioVisitorLocation(root, "guizao-visitor-geo", "dark");
  const locationRef = visitor.read;
  useEffect(() => {
    if (root.current) return mountGuizao(root.current, () => locationRef.current);
  }, [locationRef]);
  return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name}
    contactFloatingEnabled={false} conversionNarrativeEnabled={false}
    seoContextOverride={{ city: "São José dos Pinhais", state: "PR", neighborhood: "Ouro Fino" }}>
    {/* Markup is static, versioned with the route and contains no user or server input. */}
    <div ref={root} className="gz-page" dangerouslySetInnerHTML={content} />
    {visitor.field}
  </PortfolioStandardShell>;
}
