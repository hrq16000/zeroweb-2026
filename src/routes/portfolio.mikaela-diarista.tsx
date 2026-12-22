import { createFileRoute, notFound } from "@tanstack/react-router";
import { MikaelaDiaristaPage } from "@/components/site/MikaelaDiaristaPage";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { PortfolioCompositionRoot } from "@/components/portfolio/composition/PortfolioCompositionRoot";
import { graph, breadcrumbNode, organizationNode } from "@/lib/portfolio-seo";
import type { PortfolioComposition } from "@/lib/portfolio-composition";
import { MIKAELA_SLUG, MIKAELA_PRICE, MIKAELA_HOURS } from "@/lib/mikaela-diarista";
import { getMikaelaPublicState } from "@/lib/mikaela-diarista.functions";

const slug = MIKAELA_SLUG;
const url = "https://0web.com.br/portfolio/" + slug;
const title = "Mikaela Diarista | Limpeza em São José dos Pinhais — R$ 175";
const description = "Diárias de limpeza residencial de até 8 horas por R$ 175,00 em São José dos Pinhais e região. Consulte a disponibilidade e combine os detalhes.";
const social = "https://0web.com.br/images/mikaela-diarista/social-og.jpg";
const composition: PortfolioComposition = {
  slug,
  motionIntensity: "BALANCED",
  renderCta: ({ children, placement }) => <a href="#agenda" data-cta-placement={placement}>{children}</a>,
  brief: {
    businessPersonality: "Cuidado residencial, responsabilidade e comunicação direta.",
    creativeConcept: "Um dia mais leve: a oferta clara organiza a experiência.",
    visualMetaphor: "Casa protegida por um monograma e paleta botânica.",
    spatialLanguage: "Creme, verde profundo, superfícies arredondadas e serifas editoriais.",
    heroConcept: "Promessa em tipografia ampla e cartão independente com preço e duração.",
    navigationConcept: "Três âncoras, sem caminhos concorrentes.",
    contentRhythm: "Promessa e oferta → compromisso → solicitação e revisão → dúvidas.",
    mediaNarrative: "Marca gráfica original e cartão social tipográfico; retrato não publicado.",
    proofNarrative: "Compromissos declarados pela profissional, sem avaliações inventadas.",
    conversionNarrative: "Formulário de dois passos, checklist de prioridades, materiais, referência de diária, consentimento explícito e confirmação externa.",
    motionNarrative: "Ritmo de manhã tranquila: promessa por máscara, cartão da diária que assenta e capítulos de cuidado em revelação curta; sem fotografia de pessoa inventada.",
    signatureMoments: ["Abertura editorial por máscara curta", "Cartão de diária assentando com monograma", "Compromissos em capítulos e revisão sem interrupção"],
    compositionFingerprint: {
      heroGeometry: "editorial serif promise beside deep green rounded monogram and price panel",
      headerTreatment: "house monogram, compact wordmark and three text anchors",
      sectionGraph: "cream split offer→pale green commitment strip→inline two-stage booking→quiet FAQ",
      contentOrder: ["promessa", "oferta", "compromissos", "solicitação", "dúvidas"],
      gridTopology: "asymmetric offer split, three compact commitments, booking split",
      mediaDistribution: "monogram in header and price panel, typography-led offer",
      backgroundRhythm: "creme→verde suave→creme",
      proofPlacement: "compromissos em faixa após oferta",
      ctaDistribution: "hero and floating anchor to single inline form",
      navigationPattern: "three page anchors",
      motionSignature: "editorial reveal, settling offer card, and gentle care chapters",
      closingStructure: "accessible native FAQ",
      roleGraph: ["clareza", "confiança", "solicitação", "confirmação"],
      mediaCadence: ["marca", "cartão de oferta", "ícones de compromisso"],
      interactionLoci: ["checklist de ambientes", "formulário", "revisão", "consentimento", "FAQ"],
      decisionAidPlacement: ["preço e duração acima da dobra", "preparação da visita", "resumo antes de sair"],
      densityRhythm: ["aberto", "compacto", "guiado", "quieto"],
      mobileCompositionStrategy: "stack offer and form without horizontal overflow",
    },
  },
};
export const Route = createFileRoute("/portfolio/mikaela-diarista")({
  loader: async () => {
    const state = await getMikaelaPublicState();
    if (!state.ready) throw notFound();
    return state;
  },
  head: ({ loaderData }) => {
    if (!loaderData?.ready) return { meta: [{ name: "robots", content: "noindex,nofollow" }] };
    return {
      meta: [
        { title }, { name: "description", content: description },
        { name: "robots", content: "index,follow,max-image-preview:large" },
        { property: "og:title", content: title }, { property: "og:description", content: description },
        { property: "og:type", content: "website" }, { property: "og:url", content: url },
        { property: "og:locale", content: "pt_BR" }, { property: "og:site_name", content: "Mikaela Diarista" },
        { property: "og:image", content: social }, { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" }, { property: "og:image:alt", content: "Mikaela Diarista — R$ 175,00 por até 8 horas" },
        { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: title },
        { name: "twitter:description", content: description }, { name: "twitter:image", content: social },
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "alternate", hrefLang: "pt-BR", href: url },
        { rel: "icon", type: "image/svg+xml", href: "/images/mikaela-diarista/logo.svg" },
      ],
      scripts: [{ type: "application/ld+json", children: graph([
        organizationNode(),
        { "@type": "LocalBusiness", "@id": url + "#business", name: "Mikaela Diarista", url, description, image: social,
          areaServed: { "@type": "City", name: "São José dos Pinhais" } },
        { "@type": "Service", "@id": url + "#service", name: "Diária de limpeza residencial",
          description: "Diária promocional de até " + MIKAELA_HOURS + " horas, sujeita a confirmação.",
          provider: { "@id": url + "#business" }, areaServed: { "@type": "City", name: "São José dos Pinhais" },
          offers: { "@type": "Offer", price: MIKAELA_PRICE, priceCurrency: "BRL", url } },
        breadcrumbNode([{ name: "Início", path: "/" }, { name: "Portfólio", path: "/portfolio" }, { name: "Mikaela Diarista", path: "/portfolio/" + slug }]),
      ]) }],
    };
  },
  component: MikaelaPortfolio,
});

function MikaelaPortfolio() {
  return (
    <PortfolioStandardShell slug={slug} siteNameOverride="Mikaela Diarista"
      shareButtonInClientContent contactFloatingEnabled={false} conversionNarrativeEnabled={false}
      seoContextOverride={{ city: "São José dos Pinhais", state: "PR" }}>
      <PortfolioCompositionRoot composition={composition}><MikaelaDiaristaPage /></PortfolioCompositionRoot>
    </PortfolioStandardShell>
  );
}
