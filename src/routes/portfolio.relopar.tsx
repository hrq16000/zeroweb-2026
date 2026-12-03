import { createFileRoute } from "@tanstack/react-router";
import { ReloparPage } from "@/components/site/ReloparPage";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { PortfolioCompositionRoot } from "@/components/portfolio/composition/PortfolioCompositionRoot";
import { graph, breadcrumbNode, organizationNode } from "@/lib/portfolio-seo";
import type { PortfolioComposition } from "@/lib/portfolio-composition";
const slug="relopar";
const url="https://0web.com.br/portfolio/relopar";
const title="Relopar Curitiba | Relógios de Ponto e Assistência Técnica";
const description="Conheça a Relopar na Rua Cruz Machado, 344, Centro de Curitiba: relógios de ponto, controle de acesso e consulta sobre assistência técnica. Portfólio demonstrativo 0WEB.";
const social="https://0web.com.br/images/relopar/social-og-og.jpg";
export const composition: PortfolioComposition = {
 slug, motionIntensity:"BALANCED",
 renderCta:({children,placement})=><a href="#solucoes" data-cta-placement={placement}>{children}</a>,
 brief:{
  businessPersonality:"Comércio técnico local, precisão, conhecimento de equipamentos empresariais.",
  creativeConcept:"Precisão que vira clareza: uma ficha técnica editorial de soluções de ponto.",
  visualMetaphor:"Relógio de ponto e tela de marcação com serial 344.",
  spatialLanguage:"Alto contraste, grids técnicos assimétricos e divisórias numeradas.",
  heroConcept:"Tipografia monumental industrial à esquerda, placa de identificação 344 à direita.",
  navigationConcept:"Wordmark compacto, âncoras curtas e CTA de triagem.",
  contentRhythm:"Engineering hero → linha de precisão → soluções numeradas → arte editorial → guia de consulta → endereço → dúvidas → fechamento.",
  mediaNarrative:"Arte vetorial autoral existente; fotografias originais ainda não disponíveis.",
  proofNarrative:"Endereço registrado na pesquisa anterior; escopo e disponibilidade sujeitos a confirmação.",
  conversionNarrative:"Assunto → necessidade → revisão → simulação local sem envio ou armazenamento.",
  motionNarrative:"Elevação sutil de CTA e microfeedback, sem movimento automático obrigatório.",
  signatureMoments:["Placa de serial 344 amarela no hero","Serviços como matriz técnica com índices 01–04","Arte editorial com identidade demonstrativa"],
  compositionFingerprint:{
   heroGeometry:"dark technical editorial huge left typography and yellow serial plate right",
   headerTreatment:"compact squared R monogram and blue wordmark with navigation",
   sectionGraph:"dark-serial-hero→precision-ribbon→indexed-services→editorial-reference→yellow-technical-intake→location-344→faq→dark-close",
   contentOrder:["proposta","serviços","evidências","triagem","endereço","dúvidas"],
   gridTopology:"hero 1.08/.92, numbered service list rows, editorial figure split, 3 steps, location split, FAQ columns",
   mediaDistribution:"editorial vector in reference band; no simulated documentary photographs",
   backgroundRhythm:"navy→stone→ink→yellow→paper→white→navy",
   proofPlacement:"explicit illustrative caption, sourced location and disclaimers",
   ctaDistribution:"header, hero, service rows, technical step, close and floating button",
   navigationPattern:"small industrial header and contextual jump anchors",
   motionSignature:"micro lift on yellow CTA, no automatic parallax, reduced motion safe",
   closingStructure:"dark editorial manifesto with demo disclaimer",
   roleGraph:["industrial introduction","service selection","documentary proof","technical triage","local wayfinding","FAQ"],
   mediaCadence:["technical graphic","icon service rows","editorial SVG","typographic map"],
   interactionLoci:["local demo modal","service consultation","FAQ","maps link"],
   decisionAidPlacement:["service descriptions","three-step triage guide"],
   densityRhythm:["bold","measured","proof-led","compact","open","quiet"],
   mobileCompositionStrategy:"stacked hero, full-width service rows, illustration scales proportionally, sticky floating consult CTA"
  }
 }
};
export const Route=createFileRoute("/portfolio/relopar")({
 head:()=>({
  meta:[
   {title},{name:"description",content:description},{name:"robots",content:"index,follow,max-image-preview:large,max-snippet:-1"},
   {property:"og:title",content:title},{property:"og:description",content:description},{property:"og:type",content:"website"},
   {property:"og:url",content:url},{property:"og:locale",content:"pt_BR"},{property:"og:site_name",content:"Relopar — Portfólio demonstrativo"},
   {property:"og:image",content:social},{name:"twitter:card",content:"summary_large_image"},
   {name:"twitter:title",content:title},{name:"twitter:description",content:description},{name:"twitter:image",content:social}
  ],
  links:[{rel: "canonical",href:url},{rel:"alternate",hrefLang:"pt-BR",href:url},{rel:"icon",type:"image/svg+xml",href:"/images/relopar/logo.svg"}],
  scripts:[{type:"application/ld+json",children:graph([
   organizationNode(),
   {"@type":"WebPage","@id":`${url}#webpage`,url,name:title,description,image:social,inLanguage:"pt-BR",genre:"Demonstração editorial independente da 0WEB; não é site oficial"},
   breadcrumbNode([{name:"Início",path:"/"},{name:"Portfólio",path:"/portfolio"},{name:"Relopar",path:"/portfolio/relopar"}])
  ])}]
 }),
 component:ReloparPortfolio
});
function ReloparPortfolio(){return <PortfolioStandardShell conversionNarrativeEnabled={false} contactFloatingEnabled={false} slug={slug} clientKeyOverride="relopar" siteNameOverride="Relopar — Relógios de Ponto" contactLabelOverride="Consultar serviços" seoContextOverride={{city:"Curitiba",state:"PR",neighborhood:"Centro"}}><PortfolioCompositionRoot composition={composition}><ReloparPage/></PortfolioCompositionRoot></PortfolioStandardShell>}
