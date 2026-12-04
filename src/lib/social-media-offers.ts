// Contrato comercial 0WEB — aprovado em 04/12/2026.
// Criação de artes não equivale a publicação, gestão ou reestruturação.
export const SOCIAL_MEDIA_SLUG = "gestao-redes-sociais";

export type SocialMediaOffer = {
  id: string;
  name: string;
  price: number;
  period: "mês" | "único";
  mode: "fixed" | "quote";
  tagline: string;
  features: string[];
  exclusions: string[];
  highlight?: boolean;
  badge?: string;
};

const ART_EXCLUSIONS = [
  "Legendas, pesquisa de temas e planejamento editorial",
  "Publicação, agendamento e gestão do perfil",
  "Stories, carrosséis, reels e vídeos",
  "Reestruturação de perfil, criação de identidade visual e tráfego pago",
];

export const SOCIAL_MEDIA_OFFERS: SocialMediaOffer[] = [
  {
    id: "artes-4",
    name: "4 artes",
    price: 150,
    period: "mês",
    mode: "fixed",
    tagline: "Criação de artes estáticas para quem administra o próprio Instagram.",
    features: [
      "4 artes estáticas personalizadas por mês",
      "Temas, textos, fotos e materiais fornecidos pelo cliente",
      "Imagens prontas para o cliente publicar",
    ],
    exclusions: ART_EXCLUSIONS,
  },
  {
    id: "artes-8",
    name: "8 artes",
    price: 300,
    period: "mês",
    mode: "fixed",
    tagline: "Mais peças visuais, mantendo o mesmo escopo de criação.",
    features: [
      "8 artes estáticas personalizadas por mês",
      "Temas, textos, fotos e materiais fornecidos pelo cliente",
      "Imagens prontas para o cliente publicar",
    ],
    exclusions: ART_EXCLUSIONS,
  },
  {
    id: "conteudo",
    name: "Produção de conteúdo",
    price: 300,
    period: "mês",
    mode: "quote",
    tagline: "Artes e textos prontos para você publicar, sem gestão da conta.",
    features: [
      "Referência inicial: 4 conteúdos estáticos com criação de texto e legenda",
      "Definição de temas em alinhamento com a marca",
      "Entrega das peças e legendas para aprovação e publicação pelo cliente",
    ],
    exclusions: ["Publicação, agendamento e gestão de perfil", "Reels, carrosséis, stories e captação: sob orçamento", "Reestruturação e tráfego pago"],
  },
  {
    id: "reestruturacao",
    name: "Reestruturação",
    price: 300,
    period: "único",
    mode: "quote",
    tagline: "Organização inicial do Instagram, contratada separadamente.",
    features: [
      "Análise do perfil e revisão da biografia",
      "Organização dos destaques e capas conforme escopo",
      "Orientação sobre publicações antigas e harmonização visual",
    ],
    exclusions: ["Produção mensal de artes", "Gestão contínua", "Anúncios e produção de vídeos"],
  },
  {
    id: "gestao",
    name: "Gestão profissional",
    price: 450,
    period: "mês",
    mode: "quote",
    highlight: true,
    badge: "Sob medida",
    tagline: "Para delegar a rotina de conteúdo, com orçamento definido após briefing.",
    features: [
      "Referência inicial: uma rede e até quatro conteúdos estáticos por mês",
      "Planejamento editorial e criação de conteúdo",
      "Redação de legendas e programação de publicações",
      "Acompanhamento do perfil conforme escopo aprovado",
      "Quantidade de peças, canais e frequência definidos na proposta",
    ],
    exclusions: [
      "Reestruturação inicial, salvo contratação expressa",
      "Vídeos, captação, atendimento a mensagens, relatórios avançados e tráfego pago: sob orçamento",
    ],
  },
];

export function socialOfferPrice(offer: SocialMediaOffer) {
  const value = offer.price.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  });
  return `${offer.mode === "quote" ? "A partir de " : ""}${value}${offer.period === "mês" ? "/mês" : " · pagamento único"}`;
}

export const SOCIAL_MEDIA_DESCRIPTION =
  "Somente criação de 4 artes estáticas por R$ 150/mês ou 8 por R$ 300/mês (sem publicação). Produção de conteúdo a partir de R$ 300/mês, reestruturação a partir de R$ 300 em pagamento único e gestão profissional a partir de R$ 450/mês, mediante proposta.";

export const SOCIAL_MEDIA_SEO_DESCRIPTION =
  "Artes para Instagram: 4 por R$ 150/mês ou 8 por R$ 300/mês. Conteúdo com legendas, reestruturação de perfil e gestão profissional sob proposta.";

export const SOCIAL_MEDIA_CONDITIONS =
  "Pacotes de artes: cliente fornece temas, textos e materiais e publica por conta própria. Não incluem legendas, stories, carrosséis, publicação, planejamento, gestão ou reestruturação. Produção de conteúdo, reestruturação e gestão têm escopo e valor final definidos em proposta.";

export const SOCIAL_MEDIA_CATALOG = {
  price: SOCIAL_MEDIA_OFFERS[0].price,
  price_period: "mês",
  description: SOCIAL_MEDIA_DESCRIPTION,
};

export const SOCIAL_MEDIA_FAQ = [
  {
    q: "O que está incluso no pacote de R$ 150 por mês?",
    a: "Somente 4 artes estáticas personalizadas, produzidas com os temas, textos e materiais enviados pelo cliente. A publicação fica por conta do cliente. Não inclui legendas, stories, vídeos, planejamento, gestão ou reestruturação.",
  },
  {
    q: "Quanto custa produzir oito artes por mês?",
    a: "R$ 300 por mês, somente criação de 8 artes estáticas nas mesmas condições do pacote de 4 artes.",
  },
  {
    q: "E se eu precisar das artes e das legendas prontas?",
    a: "Produção de conteúdo a partir de R$ 300/mês, com referência inicial de quatro conteúdos estáticos, temas e legendas. Você publica. Formatos adicionais e quantidade final são definidos na proposta.",
  },
  {
    q: "Vocês organizam a bio, os destaques e as publicações antigas?",
    a: "Sim, como serviço de reestruturação separado, a partir de R$ 300 em pagamento único. O escopo final depende da análise do perfil. Nenhuma publicação antiga é alterada ou removida sem aprovação.",
  },
  {
    q: "Quanto custa a gestão profissional das redes sociais?",
    a: "A partir de R$ 450 por mês, como referência inicial para uma rede e até quatro conteúdos estáticos. Planejamento, legenda, publicação e acompanhamento têm entregáveis e frequência definidos na proposta. Não é o pacote de criação de artes.",
  },
  {
    q: "Preciso fornecer os materiais?",
    a: "Nos pacotes de artes, sim: você fornece temas, textos, fotos e materiais autorizados para uso. Produção de textos, captação de imagens e vídeos são serviços adicionais.",
  },
  {
    q: "Reels, atendimento a mensagens e tráfego pago estão inclusos?",
    a: "Não nos pacotes de artes. Na gestão, esses serviços e a verba de anúncios dependem de contratação específica.",
  },
];

export function isCurrentSocialMediaCartItem(item: {
  slug: string;
  variantId?: string | null;
  price?: number | null;
  pricePeriod?: string | null;
  qty: number;
}) {
  if (item.slug !== SOCIAL_MEDIA_SLUG) return true;
  return SOCIAL_MEDIA_OFFERS.some(
    (offer) =>
      offer.mode === "fixed" &&
      offer.id === item.variantId &&
      offer.price === item.price &&
      offer.period === item.pricePeriod &&
      item.qty === 1,
  );
}

export const SOCIAL_MEDIA_CART_RESELECT =
  "As ofertas de redes sociais foram atualizadas. Selecione novamente um pacote na página do serviço antes de concluir.";
