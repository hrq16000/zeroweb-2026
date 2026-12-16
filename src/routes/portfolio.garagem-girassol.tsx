import { createFileRoute } from "@tanstack/react-router";
import { GaragemGirassolPage, garagemQuiz } from "@/components/site/GaragemGirassolPage";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { PortfolioCompositionRoot } from "@/components/portfolio/composition/PortfolioCompositionRoot";
import { graph, breadcrumbNode, organizationNode } from "@/lib/portfolio-seo";
import type { PortfolioComposition } from "@/lib/portfolio-composition";

const slug = "garagem-girassol";
const url = "https://0web.com.br/portfolio/garagem-girassol";
const title = "Garagem & Girassol | Espetinhos e crepe suíço em São José dos Pinhais";
const description = "Conheça a Garagem & Girassol, na Rua Quirino Zagonel, 988, em São José dos Pinhais–PR. Espetinhos, crepe suíço, morango e uva com nata. Consulte as opções.";
const social = "https://0web.com.br/images/garagem-girassol/social-og.jpg";
const composition: PortfolioComposition = {
  slug, motionIntensity: "EXPRESSIVE",
  renderCta: ({ children, placement }) => <a href="#gg-sabores" data-cta-placement={placement}>{children}</a>,
  brief: {
    businessPersonality: "Vitrine de comida de bairro, energia solar dos girassóis, cartazes vibrantes e comunicação direta.",
    creativeConcept: "Solar Bloom: a sinalização fotografada floresce em uma cena editorial tridimensional de sabores.",
    visualMetaphor: "Um girassol radial em camadas orbitando a placa real; cartazes verticais como páginas de uma vitrine de rua.",
    spatialLanguage: "Palco café-escuro, papel baunilha, amarelo solar, ferrugem e verde-folha; perspectiva assimétrica, halos radiais e cartazes em planos independentes.",
    heroConcept: "Abertura assimétrica com tipografia editorial monumental, halo radial de girassol e fotografia real da fachada em moldura 3D inclinada.",
    navigationConcept: "Cabeçalho compacto e duas âncoras úteis.",
    contentRhythm: "Abertura solar em profundidade → faixa tipográfica → capítulo sticky de cartaz → três capítulos de produto com topologias distintas → wayfinding fotográfico → FAQ editorial.",
    mediaNarrative: "Quatro fotografias reais do operador: fachada, banner de crepe, placa de sobremesas e segundo ângulo da placa; sem encenar alimentos não fotografados.",
    proofNarrative: "Somente fatos visíveis nos anúncios e endereço indicado pelo operador.",
    conversionNarrative: "Consultar opções no quiz próprio; não promete pedido, pagamento, entrega ou preço.",
    motionNarrative: "Travelling 3D sincronizado ao scroll, planos fotográficos com translateZ, girassol radial em rotação vinculada à rolagem e poster reveal; sem loop obrigatório, com fallback estático e reduced-motion.",
    signatureMoments: ["Halo de girassol radial em perspectiva", "Placa real inclinada em palco multicamada", "Poster de crepe revelado no scroll", "Capítulos gastronômicos assimétricos sem grid de cards repetido"],
    compositionFingerprint: {
      heroGeometry: "asymmetric editorial split with oversized sunlit serif statement, radial sunflower halo and floating tilted landscape sign photograph",
      headerTreatment: "compact horizontal masthead with standalone floral mark, uppercase wordmark and two quiet anchor links",
      sectionGraph: "solar split hero→typographic flavor ribbon→sticky poster reveal→asymmetric editorial food chapters→photographic wayfinding spread→accordion close",
      contentOrder: ["solar identity", "announced food choices", "poster story", "three product chapters", "wayfinding", "factual questions"],
      gridTopology: "overlapping 3D photo stage, sticky split chapter, one tall typographic panel paired with two editorial image spreads",
      mediaDistribution: "facade as landscape hero, crepe as vertical poster, dessert sign as portrait insert, second sign as tilted wayfinding image",
      backgroundRhythm: "deep espresso→sun-yellow ribbon→vanilla paper→ink-and-rust product chapters→warm paper wayfinding→quiet parchment",
      proofPlacement: "sign provenance in hero caption and facts in FAQ",
      ctaDistribution: "hero quiz, poster-story quiz, verified-address quiz and persistent universal shell CTA",
      navigationPattern: "two anchors and map deep link",
      motionSignature: "radial-sunflower-orbit with scroll-scrubbed perspective camera, layered translateZ photo planes and short poster reveal; no continuous ambient loop",
      closingStructure: "large photographic address chapter followed by compact factual accordion and persistent quiz CTA",
      roleGraph: ["brand orientation", "poster immersion", "food choice", "product clarification", "wayfinding", "factual clarity"],
      mediaCadence: ["landscape facade", "radial emblem", "vertical crepe poster", "typographic skewer chapter", "portrait dessert sign", "secondary facade angle"],
      interactionLoci: ["hero consultation quiz", "scroll-revealed poster", "product information chapters", "map deep link", "FAQ disclosures", "persistent universal shell CTA"],
      decisionAidPlacement: ["announced items before CTA", "map beside verified address", "unconfirmed hours/prices/delivery in FAQ"],
      densityRhythm: ["monumental", "breathing", "poster-dense", "chaptered", "spatial", "quiet"],
      mobileCompositionStrategy: "hero becomes text-first with a single full-width facade image; floating planes collapse into the poster chapter; sticky scene becomes natural flow; product chapters stack asymmetrically; no hover dependency"
    }
  }
};

export const Route = createFileRoute("/portfolio/garagem-girassol")({
  head: () => ({
    meta: [
      { title }, { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { property: "og:locale", content: "pt_BR" }, { property: "og:site_name", content: "Garagem & Girassol" },
      { property: "og:image", content: social }, { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Garagem & Girassol, identidade e placa fotografada" },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:title", content: title },
      { name: "twitter:description", content: description }, { name: "twitter:image", content: social }
    ],
    links: [
      { rel: "canonical", href: url }, { rel: "alternate", hrefLang: "pt-BR", href: url },
      { rel: "icon", type: "image/svg+xml", href: "/images/garagem-girassol/logo.svg" }
    ],
    scripts: [{ type: "application/ld+json", children: graph([
      organizationNode(),
      { "@type": "FoodEstablishment", "@id": url+"#business", name: "Garagem & Girassol",
        url, description, image: social,
        address: { "@type": "PostalAddress", streetAddress: "Rua Quirino Zagonel, 988", addressLocality: "São José dos Pinhais", addressRegion: "PR", addressCountry: "BR" }},
      breadcrumbNode([{name:"Início",path:"/"},{name:"Portfólio",path:"/portfolio"},{name:"Garagem & Girassol",path:"/portfolio/garagem-girassol"}])
    ]) }]
  }),
  component: GaragemGirassolPortfolio
});
function GaragemGirassolPortfolio() {
  return <PortfolioStandardShell slug={slug} siteNameOverride="Garagem & Girassol" contactLabelOverride="Consultar cardápio"
    quizConfigOverride={garagemQuiz} seoContextOverride={{city:"São José dos Pinhais",state:"PR"}}>
    <PortfolioCompositionRoot composition={composition}><GaragemGirassolPage/></PortfolioCompositionRoot>
  </PortfolioStandardShell>;
}
