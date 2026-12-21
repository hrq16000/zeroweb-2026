import { createFileRoute } from "@tanstack/react-router";
import { BrunaContact, BrunaOliveiraStudioPage, brunaFaq, brunaQuizConfig, brunaServices } from "@/components/site/BrunaOliveiraStudioPage";
import { PortfolioCompositionRoot } from "@/components/portfolio/composition/PortfolioCompositionRoot";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import type { PortfolioComposition } from "@/lib/portfolio-composition";
import { graph, breadcrumbNode, organizationNode } from "@/lib/portfolio-seo";

const slug = "bruna-oliveira-studio-de-beleza";
const url = "https://0web.com.br/portfolio/bruna-oliveira-studio-de-beleza";
const title = "Bruna Oliveira Studio de Beleza | Santo Antônio, São José dos Pinhais";
const description = "Conheça o Bruna Oliveira Studio de Beleza em Santo Antônio, São José dos Pinhais: cabelo, manicure, sobrancelhas, estética e massagem. Consulte a agenda e localização.";
const social = "https://0web.com.br/images/bruna-oliveira-studio-de-beleza/social-og.jpg";
const icon = "/images/bruna-oliveira-studio-de-beleza/logo.svg";

export const composition: PortfolioComposition = {
  slug,
  motionIntensity: "SUBTLE",
  renderCta: ({ children }) => <BrunaContact>{children}</BrunaContact>,
  brief: {
    businessPersonality: "Elegância acolhedora inspirada na identidade rosé e botânica da placa real.",
    creativeConcept: "Um ritual de cuidado descrito em um índice editorial com evidência documental.",
    visualMetaphor: "Medalhão botânico rosé e moldura de anúncio fotografado.",
    spatialLanguage: "Capa escura de fotografia em moldura, índice em linhas, visita em cartão de endereço.",
    heroConcept: "Abertura tipográfica carvão com marca real enquadrada como peça de fotografia.",
    navigationConcept: "Header compacto fixo com âncoras e consulta.",
    contentRhythm: "Marca→índice de cinco cuidados→entrada real→referência de visita→FAQ→consulta.",
    mediaNarrative: "Recortes de fotografia documental do operador; sem resultados ilustrativos falsos.",
    proofNarrative: "Placa com cinco categorias, conforto anunciado e endereço de ficha pública com ressalva.",
    conversionNarrative: "Escolher categoria, preencher apenas preferências ainda não conhecidas e revisar antes do contato.",
    motionNarrative: "Entrada de fotografia, revelação suave de títulos ao rolar e acesso contextual persistente em desktop.",
    signatureMoments: ["Moldura editorial de marca fotografada", "Índice numerado de cuidados com consulta contextual", "Cartão tipográfico de visita ligado à entrada real"],
    compositionFingerprint: {
      heroGeometry: "dark documentary brand medallion framed beside asymmetric single headline",
      headerTreatment: "charcoal compact sticky wordmark with monogram and champagne booking pill",
      sectionGraph: "framed-signage-cover→indexed-service-ledger→documentary-entrance-split→address-card→accordion→dark-close",
      contentOrder: ["marca reconhecível", "índice de cuidados", "entrada do studio", "referência de endereço", "clareza da consulta", "escolha final"],
      gridTopology: "asymmetric masthead with photo crop then numbered textual rows and alternating editorial splits",
      mediaDistribution: "sign artwork crop above fold; vertical real entry below; branded social crop",
      backgroundRhythm: "charcoal→warm linen→dusty rose→linen→warm sand→charcoal",
      proofPlacement: "service signage provenance, facade caption and address reference note",
      ctaDistribution: "sticky header, masthead, five service-specific actions, visit, closing, lateral floating and desktop scroll-aware center",
      navigationPattern: "three anchored desktop sections, compact booking action mobile",
      motionSignature: "framed image gentle rise; section headings reveal; service rows and native accordion affordance",
      closingStructure: "monogram, editorial invitation and inline promotion copy",
      roleGraph: ["brand recognition", "intent selection", "comfort and place reassurance", "visit planning", "expectation clarification", "contact"],
      mediaCadence: ["signage crop", "text index", "entrance portrait", "typographic address"],
      interactionLoci: ["preselected service quiz", "map reference", "native FAQ", "inline share"],
      decisionAidPlacement: ["category before questions", "location before FAQ", "uncertainty before handoff"],
      densityRhythm: ["large", "indexed compact", "spacious photograph", "address focus", "answers", "closing"],
      mobileCompositionStrategy: "stack documentary image under heading, condensed service index with 44px arrow button and stacked location"
    }
  }
};

export const Route = createFileRoute("/portfolio/bruna-oliveira-studio-de-beleza")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large,max-snippet:-1" },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { property: "og:locale", content: "pt_BR" }, { property: "og:site_name", content: "Bruna Oliveira Studio de Beleza" },
      { property: "og:image", content: social }, { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" }, { property: "og:image:alt", content: "Bruna Oliveira Studio de Beleza e fotografia de sua entrada" },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: title },
      { name: "twitter:description", content: description }, { name: "twitter:image", content: social },
    ],
    links: [{ rel: "canonical", href: url }, { rel: "icon", type: "image/svg+xml", href: icon }],
    scripts: [{
      type: "application/ld+json",
      children: graph([
        organizationNode(),
        {
          "@type": "BeautySalon", "@id": url + "#business",
          name: "Bruna Oliveira Studio de Beleza", url, description, image: social,
          address: { "@type": "PostalAddress", streetAddress: "Rua Tobias da Cruz, 46", addressLocality: "São José dos Pinhais", addressRegion: "PR", addressCountry: "BR" },
          areaServed: { "@type": "Place", name: "Santo Antônio, São José dos Pinhais, PR" },
          hasOfferCatalog: { "@type": "OfferCatalog", name: "Cuidados anunciados", itemListElement: brunaServices.map(({ name }) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name } })) },
        },
        { "@type": "FAQPage", "@id": url + "#faq", mainEntity: brunaFaq.map(({ question, answer }) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) },
        breadcrumbNode([{ name: "Início", path: "/" }, { name: "Portfólio", path: "/portfolio" }, { name: "Bruna Oliveira Studio de Beleza", path: "/portfolio/bruna-oliveira-studio-de-beleza" }]),
      ]),
    }],
  }),
  component: BrunaOliveiraRoute,
});

function BrunaOliveiraRoute() {
  return <PortfolioStandardShell slug={slug} siteNameOverride="Bruna Oliveira Studio de Beleza" shareButtonInClientContent contactLabelOverride="Consultar agenda" funnelIntentOverride="agendamento" quizConfigOverride={brunaQuizConfig} seoContextOverride={{ city: "São José dos Pinhais", neighborhood: "Santo Antônio", state: "PR", services: brunaServices.map(({ name }) => name) }}>
    <PortfolioCompositionRoot composition={composition}><BrunaOliveiraStudioPage /></PortfolioCompositionRoot>
  </PortfolioStandardShell>;
}
