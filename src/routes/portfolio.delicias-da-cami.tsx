import {createFileRoute} from "@tanstack/react-router";
import {DeliciasDaCamiPage} from "@/components/site/DeliciasDaCamiPage";
import {PortfolioStandardShell} from "@/components/portfolio/PortfolioStandardShell";
import {graph,breadcrumbNode,organizationNode} from "@/lib/portfolio-seo";
import {deliciasFaq,deliciasMenu,deliciasCategories} from "@/lib/delicias-da-cami-order";
const slug="delicias-da-cami";
const url="https://0web.com.br/portfolio/delicias-da-cami";
const title="Delícias da Cami | Doces, Salgados e Tortas em Caxias do Sul";
const description="Encomende combos de doces, salgados e tortas em Jardim América, Caxias do Sul/RS. Cardápio com combos para festas, cento de salgados e docinhos, tele-entrega e retirada.";
const social="https://res.cloudinary.com/dqnwlodjs/image/upload/c_fill,w_1200,h_630,g_auto,q_auto,f_jpg/v1797376990/0web/portfolio/delicias-da-cami/combos-doces-salgados-torta.jpg";
const imageUrls=["https://res.cloudinary.com/dqnwlodjs/image/upload/v1797376961/0web/portfolio/delicias-da-cami/combos-doces-salgados.webp","https://res.cloudinary.com/dqnwlodjs/image/upload/v1797376977/0web/portfolio/delicias-da-cami/combos-salgados-torta.webp","https://res.cloudinary.com/dqnwlodjs/image/upload/v1797376990/0web/portfolio/delicias-da-cami/combos-doces-salgados-torta.webp","https://res.cloudinary.com/dqnwlodjs/image/upload/v1797377001/0web/portfolio/delicias-da-cami/combos-rosa-doces-salgados-torta.webp","https://res.cloudinary.com/dqnwlodjs/image/upload/v1797377013/0web/portfolio/delicias-da-cami/cardapio-salgados-doces.webp"];
export const Route=createFileRoute("/portfolio/delicias-da-cami")({
 head:()=>({
  meta:[
   {title},{name:"description",content:description},{name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"},
   {property:"og:title",content:title},{property:"og:description",content:description},{property:"og:type",content:"website"},{property:"og:url",content:url},{property:"og:locale",content:"pt_BR"},{property:"og:site_name",content:"Delícias da Cami"},
   {property:"og:image",content:social},{property:"og:image:width",content:"1200"},{property:"og:image:height",content:"630"},{property:"og:image:alt",content:"Combos de torta, doces e salgados da Delícias da Cami"},
   {name:"twitter:card",content:"summary_large_image"},{name:"twitter:title",content:title},{name:"twitter:description",content:description},{name:"twitter:image",content:social},{name:"twitter:image:alt",content:"Combos de torta, doces e salgados da Delícias da Cami"}
  ],
  links:[{rel: "canonical",href:url},{rel:"alternate",hrefLang:"pt-BR",href:url},{rel:"icon",type:"image/svg+xml",href:"https://0web.com.br/images/delicias-da-cami/brand-mark.svg"}],
  scripts:[{type:"application/ld+json",children:graph([
   organizationNode(),
   {
    "@type":"FoodEstablishment","@id":url+"#business","name":"Delícias da Cami","url":url,"description":description,"image":imageUrls,
    "telephone":"+55 54 8400-7453","sameAs":["https://www.instagram.com/deliciasdacamiii/"],
    "address":{"@type":"PostalAddress","streetAddress":"Rua Ceará, 87, Jardim América","addressLocality":"Caxias do Sul","addressRegion":"RS","postalCode":"95050-110","addressCountry":"BR"},
    "areaServed":{"@type":"City","name":"Caxias do Sul"},"priceRange":"R$ 80,00–R$ 525,00",
    "hasMenu":{"@type":"Menu","name":"Cardápio de encomendas — doces, salgados e tortas","hasMenuSection":deliciasCategories.map((category)=>({
     "@type":"MenuSection","name":category,"hasMenuItem":deliciasMenu.filter((item)=>item.category===category).map((item)=>({
      "@type":"MenuItem","name":item.name+" — "+item.description,
      "offers":{"@type":"Offer","priceCurrency":"BRL","price":(item.cents/100).toFixed(2),"availability":"https://schema.org/PreOrder"}
     }))
    }))},
    "potentialAction":{"@type":"OrderAction","target":{"@type":"EntryPoint","urlTemplate":url+"#cardapio","actionPlatform":["https://schema.org/DesktopWebPlatform","https://schema.org/MobileWebPlatform"]}}
   },
   {"@type":"FAQPage","@id":url+"#faq","mainEntity":deliciasFaq.map(({question,answer})=>({"@type":"Question","name":question,"acceptedAnswer":{"@type":"Answer","text":answer}}))},
   breadcrumbNode([{name:"Início",path:"/"},{name:"Portfólio",path:"/portfolio"},{name:"Delícias da Cami",path:"/portfolio/delicias-da-cami"}])
  ])}]
 }),
 component:DeliciasPortfolio
});
function DeliciasPortfolio(){
 return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride="Delícias da Cami" shareButtonInClientContent contactFloatingEnabled={false} conversionNarrativeEnabled={false} seoContextOverride={{city:"Caxias do Sul",state:"RS",neighborhood:"Jardim América"}}>
  <DeliciasDaCamiPage/>
 </PortfolioStandardShell>;
}
