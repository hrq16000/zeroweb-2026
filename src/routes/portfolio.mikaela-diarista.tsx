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
    creativeConcept: "Janela de descanso: luz, cuidado e uma diária clara.",
    visualMetaphor: "Janela em camadas sobre fotografia residencial, caderno do cuidado.",
    spatialLanguage: "Creme, verde profundo, luz natural, molduras retas e serifas editoriais.",
    heroConcept: "Título centrado, faixa horizontal de oferta acima da fotografia panorâmica com camadas de janela.",
    navigationConcept: "Três âncoras, sem caminhos concorrentes.",
    contentRhythm: "Título → oferta → janela residencial → cuidado em fotografia e compromissos → solicitação e revisão → dúvidas.",
    mediaNarrative: "Marca gráfica original, duas fotografias editoriais licenciadas de ambiente e limpeza; retrato não publicado.",
    proofNarrative: "Compromissos declarados pela profissional, sem avaliações inventadas.",
    conversionNarrative: "Formulário de dois passos, checklist de prioridades, materiais, referência de diária, consentimento explícito e confirmação externa.",
    motionNarrative: "Luz de janela em profundidade vinculada à rolagem de foto real, camadas móveis e fotografia de cuidado com parallax independente; movimento reduzido estático.",
    signatureMoments: ["Janela fotográfica em profundidade", "Oferta legível em faixa de preço e duração", "Cuidado visual e compromissos em registro contínuo"],
    compositionFingerprint: {
      heroGeometry: "centered serif promise, horizontal offer ribbon, panoramic room window",
      headerTreatment: "house monogram, compact wordmark and three text anchors",
      sectionGraph: "cream centered editorial title→deep green offer ribbon→parallax room window→care photo and line ledger→inline booking→quiet FAQ",
      contentOrder: ["promessa", "oferta", "compromissos", "solicitação", "dúvidas"],
      gridTopology: "horizontal price ribbon, panoramic window, care statement and line ledger, booking split",
      mediaDistribution: "monogram in header, photo-led window, documentary care close-up, typographic offer ribbon",
      backgroundRhythm: "creme→verde profundo→luz da foto→verde suave→creme",
      proofPlacement: "compromissos em registro de três linhas após a foto de cuidado",
      ctaDistribution: "hero and floating anchor to single inline form",
      navigationPattern: "three page anchors",
      motionSignature: "scroll-linked window planes and care image with resting static frame",
      closingStructure: "accessible native FAQ",
      roleGraph: ["clareza", "confiança", "solicitação", "confirmação"],
      mediaCadence: ["marca", "faixa da oferta", "janela fotográfica", "foto editorial de cuidado"],
      interactionLoci: ["checklist de ambientes", "formulário", "revisão", "consentimento", "FAQ"],
      decisionAidPlacement: ["preço e duração acima da dobra", "preparação da visita", "resumo antes de sair"],
      densityRhythm: ["aberto", "compacto", "guiado", "quieto"],
      mobileCompositionStrategy: "centered title, wide photo with mobile source, offer stacked, care ledger two columns, form preserved",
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
