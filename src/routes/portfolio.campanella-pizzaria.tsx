import { createFileRoute } from "@tanstack/react-router";
import { PortfolioShareButton } from "@/components/site/PortfolioShareButton";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { CampanellaPage } from "@/components/portfolio/campanella/CampanellaPage";
import { CAMPANELLA_FAQ, CAMPANELLA_MENU, CAMPANELLA_MAP } from "@/components/portfolio/campanella/campanella-content";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
const slug = "campanella-pizzaria";
const name = "Campanella Disk Pizzas";
const path = "/portfolio/campanella-pizzaria";
const url = "https://0web.com.br" + path;
const title = "Campanella Pizzaria | Pizza e calzone em São José dos Pinhais";
const description = "Conheça a Campanella Disk Pizzas, no Centro de São José dos Pinhais: tradição desde 1994, pizzas, calzones, tamanhos, localização e acesso ao cardápio oficial de delivery.";
const image = "https://0web.com.br/images/campanella-pizzaria/social.jpg";
const logo = "/images/campanella-pizzaria/logo.webp";

export const Route = createFileRoute("/portfolio/campanella-pizzaria")({
  head: () => ({
    meta: [
      { title }, { name:"description", content:description }, { name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1" },
      { property:"og:type",content:"website" }, { property:"og:title",content:title }, { property:"og:description",content:description },
      { property:"og:url",content:url }, { property:"og:locale",content:"pt_BR" }, { property:"og:site_name",content:name },
      { property:"og:image",content:image }, { property:"og:image:width",content:"1200" }, { property:"og:image:height",content:"630" }, { property:"og:image:alt",content:"Campanella e pizza em fotografia editorial ilustrativa" },
      { name:"twitter:card",content:"summary_large_image" }, { name:"twitter:title",content:title }, { name:"twitter:description",content:description }, { name:"twitter:image",content:image },
    ],
    links: [ {rel:"canonical",href:url}, {rel:"alternate",hrefLang:"pt-BR",href:url}, {rel:"icon",type:"image/webp",href:logo} ],
    scripts: [{type:"application/ld+json",children:graph([
      organizationNode(),
      { "@type":"WebPage","@id":url+"#page",url,name:title,description,inLanguage:"pt-BR",about:{"@id":url+"#pizzaria"},publisher:{"@id":"https://0web.com.br/#organization"} },
      { "@type":"Restaurant","@id":url+"#pizzaria",name,description:"Pizzaria e calzones no Centro de São José dos Pinhais com cardápio digital para entrega.",logo:"https://0web.com.br"+logo,servesCuisine:"Pizza",hasMenu:CAMPANELLA_MENU,hasMap:CAMPANELLA_MAP,address:{"@type":"PostalAddress",streetAddress:"Rua Joaquim Nabuco, 1840",addressLocality:"São José dos Pinhais",addressRegion:"PR",postalCode:"83040-210",addressCountry:"BR"} },
      { "@type":"FAQPage","@id":url+"#faq",mainEntity:CAMPANELLA_FAQ.map(({question,answer})=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}})) },
      breadcrumbNode([{name:"Início",path:"/"},{name:"Portfólio",path:"/portfolio"},{name,path}]),
    ])}],
  }),
  component: CampanellaPortfolio,
});
function CampanellaPortfolio() {
  return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name}
    contactFloatingEnabled={false} conversionNarrativeEnabled={false} shareButtonInClientContent
    seoContextOverride={{city:"São José dos Pinhais",state:"PR",neighborhood:"Centro"}}>
      <CampanellaPage shareControls={<PortfolioShareButton slug={slug} siteName={name} placement="inline" variant="dark" className="cp-share-btn" shareClassName="cp-share-btn"/>}/>
  </PortfolioStandardShell>;
}
