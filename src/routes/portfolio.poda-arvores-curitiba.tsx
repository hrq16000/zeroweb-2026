import { createFileRoute } from "@tanstack/react-router";
import { PodaArvoresCuritibaPage } from "@/components/site/PodaArvoresCuritibaPage";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { PortfolioCompositionRoot } from "@/components/portfolio/composition/PortfolioCompositionRoot";
import { graph, breadcrumbNode, organizationNode } from "@/lib/portfolio-seo";
import type { PortfolioComposition } from "@/lib/portfolio-composition";
const slug = "poda-arvores-curitiba";
const url = "https://0web.com.br/portfolio/poda-arvores-curitiba";
const title = "Poda de Árvores e Lenha de Eucalipto em Curitiba | Demonstração 0WEB";
const description = "Poda de árvores e lenha seca de eucalipto em pacotes para lareira, fogão e churrasqueira, anunciadas em Curitiba. Demonstração independente 0WEB.";
const social = "https://0web.com.br/images/poda-arvores-curitiba/social-og.svg";
export const composition: PortfolioComposition = {
  slug, motionIntensity: "BALANCED",
  renderCta: ({ children, placement }) => <a href="#servicos" data-cta-placement={placement}>{children}</a>,
  brief: {
  "businessPersonality": "Prestador local anunciado em placa; serviços de poda e lenha, sem marca formal confirmada.",
  "creativeConcept": "Da copa ao calor: duas jornadas comerciais distintas em uma identidade botânica.",
  "visualMetaphor": "Copa e anéis de crescimento, com madeira e verde profundo.",
  "spatialLanguage": "Composição editorial orgânica e espaçamento amplo.",
  "heroConcept": "Cena fotográfica ilustrativa de poda em composição editorial, com identidade botânica.",
  "navigationConcept": "Âncoras de serviço e consulta.",
  "contentRhythm": "Hero → escolha → contexto → triagem → FAQ → fechamento.",
  "mediaNarrative": "Cinco imagens fotorealistas geradas por IA, identificadas como ilustrativas; marca vetorial preservada.",
  "proofNarrative": "Duas placas comerciais fotografadas; bloco factual e pop-up de informações do anúncio, sem avaliações inferidas.",
  "conversionNarrative": "Escolha → dados não pessoais → revisão → encaminhamento explícito ao WhatsApp anunciado, sem armazenamento central.",
  "motionNarrative": "Profundidade leve, revelação, progresso de leitura e CTA contextual; reduced motion preservado.",
  "signatureMoments": [
    "Anéis de crescimento e copa",
    "Dois percursos de consulta",
    "Resumo condicional"
  ],
  "compositionFingerprint": {
    "heroGeometry": "split editorial title with documentary-style contextual tree image, warm ivory typography",
    "headerTreatment": "forest-green wordmark with amber ring symbol and three anchor links",
    "sectionGraph": "photo-hero→dual-service-path→three-use-photo-gallery→source-trust→guidance→faq→warm-close",
    "contentOrder": ["poda e lenha","duas jornadas","três finalidades da lenha","origem dos anúncios","orientações","FAQ","encerramento"],
    "gridTopology": "asymmetric stacked headline, dual path cards, narrow decision panel",
    "mediaDistribution": "five original photorealistic AI editorial scenes, explicitly illustrative, with botanical brand mark",
    "backgroundRhythm": "deep forest→warm paper→olive→cream→deep forest",
    "proofPlacement": "source-led trust section after wood uses, timed factual toast, explicit limits",
    "ctaDistribution": "two branching service cards, three purpose-specific entries, scroll-aware single CTA, closing",
    "navigationPattern": "short in-page anchors to paths, triage and FAQ",
    "motionSignature": "canopy depth travel, three-purpose illustration zoom, section arrival and reading progress with reduced motion",
    "closingStructure": "warm amber ring and final CTA",
    "roleGraph": [
      "service orientation",
      "choice between tree work and firewood",
      "situational qualification",
      "environmental decision support",
      "review"
    ],
    "mediaCadence": ["tree pruning scene","bundled wood","fireplace, wood stove, barbecue triptych"],
    "interactionLoci": [
      "service CTA",
      "native dialog",
      "review",
      "FAQ"
    ],
    "decisionAidPlacement": [
      "context strip",
      "municipal guidance",
      "conditional intake"
    ],
    "densityRhythm": [
      "immersive",
      "airy",
      "structured",
      "calm",
      "focused"
    ],
    "mobileCompositionStrategy": "stacked botanical use cases, no parallax, single context-sensitive floating CTA hidden near closing and modal"
  }
}
};
export const Route = createFileRoute("/portfolio/poda-arvores-curitiba")({
  head: () => ({
    meta: [{ title }, { name: "description", content: description }, { name: "robots", content: "index,follow,max-image-preview:large" }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:url", content: url }, { property: "og:type", content: "website" }, { property: "og:locale", content: "pt_BR" }, { property: "og:site_name", content: "Poda & Lenha Curitiba — demonstração 0WEB" }, { property: "og:image", content: social }, { property: "og:image:type", content: "image/svg+xml" }, { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" }, { property: "og:image:alt", content: "Arte editorial independente 0WEB para Poda & Lenha em Curitiba" }, { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: title }, { name: "twitter:description", content: description }, { name: "twitter:image", content: social }],
    links: [{ rel: "canonical", href: url }, { rel: "alternate", hrefLang: "pt-BR", href: url }, { rel: "icon", type: "image/svg+xml", href: "/images/poda-arvores-curitiba/logo.svg" }],
    scripts: [{ type: "application/ld+json", children: graph([organizationNode(), { "@type": "WebPage", "@id": url + "#webpage", url, name: title, description, image: social, inLanguage: "pt-BR", genre: "Demonstração editorial independente 0WEB" }, breadcrumbNode([{ name: "Início", path: "/" }, { name: "Portfólio", path: "/portfolio" }, { name: "Poda e lenha em Curitiba", path: "/portfolio/poda-arvores-curitiba" }])]) }]
  }),
  component: PodaPortfolio
});
function PodaPortfolio() {
  return <PortfolioStandardShell slug={slug} clientKeyOverride="poda-arvores-curitiba" siteNameOverride="Poda de Árvores e Lenha de Eucalipto" contactLabelOverride="Solicitar consulta" conversionNarrativeEnabled={false} contactFloatingEnabled={false} seoContextOverride={{ city: "Curitiba", state: "PR" }}><PortfolioCompositionRoot composition={composition}><PodaArvoresCuritibaPage/></PortfolioCompositionRoot></PortfolioStandardShell>;
}
