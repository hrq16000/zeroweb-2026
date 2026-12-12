import { useCallback, useEffect, useRef, useState } from "react";
import { PortfolioHostLeadDialog } from "@/components/site/PortfolioHostLeadDialog";
import { shouldSuppressPortfolioHostOverlays } from "@/lib/portfolio-preview";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { prepareJkOrder } from "@/lib/jk-handoff.functions";
import { JkDeliciasGourmetPage, type JkHandoffInput } from "@/components/site/JkDeliciasGourmetPage";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { graph, breadcrumbNode, organizationNode } from "@/lib/portfolio-seo";
import { jkMenu, jkCategories } from "@/lib/jk-order";
import { jkFaq } from "@/lib/jk-portfolio-experience";
import { PortfolioShareButton } from "@/components/site/PortfolioShareButton";

const slug = "jk-delicias-gourmet";
const url = "https://0web.com.br/portfolio/jk-delicias-gourmet";
const title = "JK Delícias Gourmet | Cardápio em São José dos Pinhais";
const description =
  "Pães caseiros, salgados, hambúrguer artesanal, mini pizzas e doces da JK Delícias Gourmet, na Colônia Rio Grande. Monte seu pedido e envie à JK.";
const social = "https://0web.com.br/images/jk-delicias-gourmet/social-og.jpg";
const icon = "/images/jk-delicias-gourmet/logo.webp";
export const Route = createFileRoute("/portfolio/jk-delicias-gourmet")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:site_name", content: "JK Delícias Gourmet" },
      { property: "og:image", content: social },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "JK Delícias Gourmet e pães assados" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: social },
    ],
    links: [
      { rel: "canonical", href: url },
      { rel: "alternate", hrefLang: "pt-BR", href: url },
      { rel: "icon", type: "image/webp", href: icon },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          organizationNode(),
          {
            "@type": "FoodEstablishment",
            "@id": url + "#business",
            name: "JK Delícias Gourmet",
            url,
            description,
            image: social,
            logo: "https://0web.com.br" + icon,
            address: {
              "@type": "PostalAddress",
              streetAddress: "Avenida Rui Barbosa, 12069, Colônia Rio Grande",
              addressLocality: "São José dos Pinhais",
              addressRegion: "PR",
              postalCode: "83025-613",
              addressCountry: "BR",
            },
            hasMenu: {
              "@type": "Menu",
              name: "Cardápio do dia",
              hasMenuSection: jkCategories.map((category) => ({
                "@type": "MenuSection",
                name: category,
                hasMenuItem: jkMenu
                  .filter((p) => p.category === category)
                  .map((p) => ({
                    "@type": "MenuItem",
                    name: p.name,
                    offers: {
                      "@type": "Offer",
                      priceCurrency: "BRL",
                      price: (p.cents / 100).toFixed(2),
                    },
                  })),
              })),
            },
          },
          {
            "@type": "FAQPage",
            "@id": url + "#faq",
            mainEntity: jkFaq.map(({ question, answer }) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          },
          breadcrumbNode([
            { name: "Início", path: "/" },
            { name: "Portfólio", path: "/portfolio" },
            { name: "JK Delícias Gourmet", path: "/portfolio/jk-delicias-gourmet" },
          ]),
        ]),
      },
    ],
  }),
  component: JkPortfolio,
});
function JkPortfolio() {
  const prepare = useServerFn(prepareJkOrder);
  const [hostOpen, setHostOpen] = useState(false);
  const [showHostTab, setShowHostTab] = useState(false);
  const hostTrigger = useRef<HTMLButtonElement>(null);
  useEffect(() => setShowHostTab(!shouldSuppressPortfolioHostOverlays()), []);
  const closeHost = useCallback(() => {
    setHostOpen(false);
    hostTrigger.current?.focus({ preventScroll: true });
  }, []);
  async function assistedHandoff(data: JkHandoffInput) {
    const result = await prepare({ data });
    const target = new URL(result.redirect);
    if (target.protocol !== "https:") throw new Error("Destino inválido.");
    return target.href;
  }
  return (
    <PortfolioStandardShell
      slug={slug}
      siteNameOverride="JK Delícias Gourmet"
      shareButtonInClientContent
      seoContextOverride={{
        city: "São José dos Pinhais",
        state: "PR",
        neighborhood: "Colônia Rio Grande",
      }}
    >
      <JkDeliciasGourmetPage
        assistedHandoff={assistedHandoff}
        hostTab={showHostTab && (
          <button className="jk-host-tab" ref={hostTrigger} type="button" aria-haspopup="dialog"
            aria-label="0WEB — Quero um site assim" onClick={() => setHostOpen(true)}>
            Site por 0WEB
          </button>
        )}
        shareControls={
          <PortfolioShareButton
            slug={slug}
            siteName="JK Delícias Gourmet"
            placement="inline"
            className="jk-outline jk-share"
            shareClassName="jk-outline jk-share"
          />
        }
      />
      {hostOpen && <PortfolioHostLeadDialog open onClose={closeHost} slug={slug} businessName="JK Delícias Gourmet" />}
    </PortfolioStandardShell>
  );
}
