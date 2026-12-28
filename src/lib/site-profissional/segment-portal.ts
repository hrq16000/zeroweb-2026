import { SITE_PROFESSIONAL_ATTRIBUTION_KEYS, siteProfessionalNativeAction } from "./attribution";
import type { CampaignSearch } from "@/lib/site-config";

export const SEGMENT_HUB = "/site-profissional/segmentos";
export const segmentGroups = [
  {
    name: "Alimentação e gastronomia",
    items: [
      "Pizzaria",
      "Restaurante",
      "Padaria",
      "Lanchonete",
      "Cafeteria",
      "Confeitaria",
      "Doceria",
      "Sorveteria",
      "Food truck",
      "Marmitaria",
      "Açaí",
      "Buffet",
      "Hamburgueria",
      "Açougue",
      "Mercado",
    ],
  },
  {
    name: "Beleza, saúde e bem-estar",
    items: [
      "Barbearia",
      "Salão de beleza",
      "Estética",
      "Clínica médica",
      "Clínica odontológica",
      "Psicologia",
      "Fisioterapia",
      "Academia",
      "Nutricionista",
      "Tatuagem",
      "Manicure",
      "Design de sobrancelhas",
      "Depilação a laser",
      "Studio de cílios",
      "Massoterapia",
      "Studio de pilates",
      "Yoga",
      "Terapias complementares",
      "Personal trainer autônomo",
      "Petshop",
      "Clínica veterinária",
    ],
  },
  {
    name: "Serviços, tecnologia e manutenção",
    items: [
      "Assistência técnica de celular e notebook",
      "Assistência de informática",
      "Eletricista",
      "Encanador",
      "Ar-condicionado",
      "Limpeza",
      "Jardinagem",
      "Dedetização",
      "Chaveiro 24h",
      "Piscineiro",
      "Vidraçaria",
      "Serralheria",
      "Marcenaria",
      "Construção e reformas",
      "Pintor residencial",
      "Segurança eletrônica",
      "Monitoramento",
      "Instalação de CFTV",
      "Mudanças e carretos",
      "Fotografia",
      "Eventos",
      "Auto center",
      "Lava-rápido",
      "Estética automotiva",
      "Bike shop",
      "Películas e envelopamento",
    ],
  },
  {
    name: "Comércio e varejo",
    items: [
      "Loja de roupas",
      "Ótica",
      "Costura",
      "Papelaria",
      "Joalheria",
      "Floricultura",
      "Móveis planejados",
      "Loja de calçados",
      "Material de construção",
      "Loja de acessórios",
      "Loja de eletrônicos",
      "Loja virtual",
    ],
  },
  {
    name: "Profissões, negócios e educação",
    items: [
      "Advocacia",
      "Contabilidade",
      "Imobiliária",
      "Corretor de imóveis",
      "Corretora de seguros",
      "Consultoria",
      "Marketing",
      "Arquitetura",
      "Engenharia",
      "Escola",
      "Escola de idiomas",
      "Cursos",
      "Turismo",
      "Hotel",
      "Pousada",
      "Transporte",
      "Outro negócio",
    ],
  },
] as const;

export function slugifySegment(value: string) {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}
export type CityEditorial = {
  slug: string;
  name: string;
  uf: string;
  ibge: number;
  paragraph: string;
  next: string;
};
export type SegmentEditorial = {
  slug: string;
  name: string;
  keyword: string;
  label: string;
  heading: string;
  intro: string;
  theme: "food" | "tech";
  features: { heading: string; body: string }[];
  situations: { heading: string; body: string }[];
  choices: { label: string; heading: string; body: string }[];
  faq: { q: string; a: string }[];
  case: { name: string; href: string; caption: string; image: string; mobile: string };
  cities: CityEditorial[];
};
export const segmentEditorials: SegmentEditorial[] = [
  {
    slug: "pizzaria",
    name: "Pizzaria",
    keyword: "criação de site para pizzaria",
    label: "Da primeira busca à próxima pizza",
    heading: "Seu cardápio merece uma experiência à altura.",
    intro:
      "Seu site profissional pode apresentar os sabores, tamanhos, horários e formas de pedir da sua pizzaria. Veja uma prévia gratuita e decida se quer ativar o plano mensal.",
    theme: "food",
    features: [
      {
        heading: "Cardápio que abre no celular",
        body: "Organize pizzas tradicionais e especiais, tamanhos, adicionais e bebidas. Mostre somente preços e disponibilidade que você confirmar.",
      },
      {
        heading: "Delivery e retirada",
        body: "Informe bairros atendidos, formas de retirada e horário de funcionamento. O funil pode encaminhar o cliente ao canal de pedidos escolhido pelo negócio.",
      },
      {
        heading: "Salão, rodízio e reservas",
        body: "Apresente o ambiente, localização e opções de consumo no local. Uma agenda automatizada ou integração de pedidos requer escopo específico.",
      },
      {
        heading: "Buscas locais",
        body: "Títulos e conteúdo para quem busca pizza, pizzaria artesanal, delivery ou rodízio na sua cidade. A indexação e a posição são decisões dos buscadores.",
      },
    ],
    situations: [
      {
        heading: "Quem está decidindo o jantar",
        body: "Da busca por pizza perto de casa, o visitante abre uma página clara, consulta sabores e entende como pedir, sem depender de uma sequência de stories.",
      },
      {
        heading: "O cliente indica a pizzaria",
        body: "Um endereço compartilhável reúne cardápio, horários e localização. O link continua útil mesmo quando a publicação da rede social desaparece.",
      },
      {
        heading: "Campanha de delivery",
        body: "Uma oferta pode levar a uma página dedicada à região e ao horário informados. Pedido, pagamento e distância precisam de regras próprias.",
      },
    ],
    choices: [
      {
        label: "Delivery",
        heading: "Escolha seu sabor",
        body: "Cardápio, região de entrega e próximos passos para pedir.",
      },
      {
        label: "Salão",
        heading: "Venha viver a experiência",
        body: "Ambiente, endereço e informações para planejar a visita.",
      },
      {
        label: "Rodízio",
        heading: "Conheça a experiência",
        body: "Modalidades de atendimento, horários e condições informados pela pizzaria.",
      },
    ],
    faq: [
      {
        q: "Quanto custa um site profissional para pizzaria?",
        a: "O plano de site profissional custa R$ 99,99 por mês, sem taxa de instalação ou fidelidade. A prévia é gratuita; você paga só depois de aprovar.",
      },
      {
        q: "Posso colocar meu cardápio e os preços das pizzas?",
        a: "Sim, a estrutura pode apresentar sabores, preços, tamanhos e imagens que você confirmar. Controle de estoque, carrinho e pagamentos são módulos distintos quando contratados.",
      },
      {
        q: "Meu site funciona para delivery e pedidos pelo WhatsApp?",
        a: "Pode apresentar seu delivery e encaminhar ao canal de pedidos que você indicar. Integrações e checkout são definidos conforme necessidade.",
      },
      {
        q: "O site vai aparecer no Google quando buscarem pizzaria na minha cidade?",
        a: "O plano inclui conteúdo e títulos adequados ao ramo e à região informada. O Google decide indexação e posição, sem garantia de primeiro lugar.",
      },
      {
        q: "Quanto tempo leva para ficar pronto?",
        a: "Seu site fica pronto para aprovação em até 2 dias corridos após o briefing completo. Veja a prévia sem cobrança; publicamos após sua aprovação e as condições de domínio.",
      },
      {
        q: "Posso cancelar o plano mensal?",
        a: "Sim, sem permanência mínima nem multa. As condições de domínio próprio e do benefício custeado após o quarto mês estão na oferta principal, preservados os direitos legais aplicáveis.",
      },
      {
        q: "Preciso pagar por um domínio próprio?",
        a: "Você pode trazer ou registrar seu endereço. O benefício de domínio custeado pela 0WEB é disponibilizado após o quarto mês de assinatura ativa, com transferência gratuita após 12 meses de assinatura ativa, de acordo com as condições da oferta.",
      },
    ],
    case: {
      name: "Tapera Velha",
      href: "/portfolio/tapera-velha",
      caption:
        "Projeto publicado pela 0WEB para restaurante e pizzaria de Fazenda Rio Grande, com apresentação visual e fluxo de consulta ao cardápio. Não representa resultados de vendas.",
      image: "tapera-velha-1060.webp",
      mobile: "tapera-velha-390.webp",
    },
    cities: [
      {
        slug: "fazenda-rio-grande-pr",
        name: "Fazenda Rio Grande",
        uf: "PR",
        ibge: 4107652,
        paragraph:
          "Para uma pizzaria que atende Fazenda Rio Grande, vale distinguir pedidos de entrega e retirada dos clientes que querem visitar o salão. Nosso projeto público Tapera Velha, da cidade, demonstra como apresentar cardápio, experiência e próximos passos em uma página. A 0WEB atende online; a área de entrega de cada estabelecimento é informada pelo próprio negócio.",
        next: "Mostre as regiões que realmente atende e evite prometer entrega em localidades não confirmadas.",
      },
      {
        slug: "curitiba-pr",
        name: "Curitiba",
        uf: "PR",
        ibge: 4106902,
        paragraph:
          "Em Curitiba, uma pizzaria pode atender apenas determinados bairros ou combinar delivery, retirada e salão. Um site organizado ajuda a explicitar essas diferenças. A base da 0WEB é Curitiba e São José dos Pinhais; o briefing identifica os bairros que a sua pizzaria realmente atende, sem criar endereços fictícios.",
        next: "Inclua as condições de pedido e horários por modalidade no cardápio, em vez de anunciar cobertura genérica.",
      },
    ],
  },
  {
    slug: "assistencia-tecnica-de-celular-notebook",
    name: "Assistência técnica de celular e notebook",
    keyword: "criação de site para assistência técnica de celular e notebook",
    label: "Diagnóstico claro desde o primeiro clique",
    heading: "Seu conhecimento técnico precisa ser encontrado.",
    intro:
      "Apresente os reparos que você realiza, marcas atendidas e formas de solicitar diagnóstico para celulares, notebooks e computadores. Veja uma proposta visual antes de pagar.",
    theme: "tech",
    features: [
      {
        heading: "Reparos e especialidades",
        body: "Mostre troca de tela, bateria, conectores, diagnóstico de notebooks e manutenção, somente quando sua assistência oferecer cada serviço.",
      },
      {
        heading: "Orçamento com contexto",
        body: "O cliente pode indicar equipamento, sintoma e urgência antes de entrar em contato. Não é necessário divulgar preço fechado sem diagnóstico.",
      },
      {
        heading: "Localização e logística",
        body: "Esclareça se recebe equipamentos em loja, atende no endereço do cliente ou trabalha com retirada. Mostre endereço real e modalidades disponíveis.",
      },
      {
        heading: "SEO por problema e cidade",
        body: "Conteúdo útil para buscas como notebook que não liga, reparo de celular, troca de tela e manutenção de computador, com o município de atendimento.",
      },
    ],
    situations: [
      {
        heading: "Equipamento parou de funcionar",
        body: "O cliente procura ajuda no celular e encontra uma explicação das etapas de diagnóstico, dos equipamentos atendidos e do canal de solicitação.",
      },
      {
        heading: "Orçamento sem adivinhar o defeito",
        body: "Uma triagem inicial reúne informações relevantes para o técnico avaliar o caso; sem promessa de conserto ou preço antes de verificar.",
      },
      {
        heading: "Mostruário profissional",
        body: "Fotos autorizadas de bancada, ferramentas e trabalhos ajudam a apresentar o cuidado técnico. Não invente certificados, avaliações ou garantias.",
      },
    ],
    choices: [
      {
        label: "Celulares",
        heading: "Seu aparelho precisa de atenção?",
        body: "Tela, bateria, conector e diagnóstico de acordo com os serviços efetivamente oferecidos.",
      },
      {
        label: "Notebooks",
        heading: "Diagnóstico antes do reparo",
        body: "Desempenho, liga/desliga, manutenção e reparos conforme avaliação técnica.",
      },
      {
        label: "Computadores",
        heading: "Encontre a assistência certa",
        body: "Montagem, upgrades e problemas de hardware quando disponíveis no seu negócio.",
      },
    ],
    faq: [
      {
        q: "Quanto custa criar um site para assistência técnica de celular e notebook?",
        a: "O plano custa R$ 99,99 por mês, sem taxa de instalação ou fidelidade. A prévia não custa nada; a primeira mensalidade só é paga após sua aprovação.",
      },
      {
        q: "Em quanto tempo meu site fica pronto?",
        a: "Seu site fica pronto para aprovação em até 2 dias corridos após o briefing completo. Você vê a prévia grátis; a publicação ocorre após sua aprovação.",
      },
      {
        q: "Posso listar reparos de celular, notebook e PC gamer?",
        a: "Sim. A proposta pode organizar as especialidades, marcas e serviços que você atende. Não divulgue reparos que seu estabelecimento não realiza.",
      },
      {
        q: "Dá para pedir orçamento sem divulgar preço fixo de conserto?",
        a: "Sim, a página pode direcionar a uma triagem ou contato, com valores sujeitos à avaliação do aparelho. Recursos de gestão de ordens ou pagamento fazem parte de outro escopo.",
      },
      {
        q: "Como o site ajuda no SEO local de assistência técnica?",
        a: "Estruturamos títulos, textos e páginas do escopo conforme sintomas, serviços e cidade real de atendimento. O buscador decide indexação e posicionamento.",
      },
      {
        q: "O site inclui atendimento automático ou sistema de ordens de serviço?",
        a: "O plano contempla o site institucional, hospedagem e suporte. Integrações, painel administrativo e sistema de ordens têm requisitos específicos e não são automaticamente inclusos.",
      },
      {
        q: "Preciso ter domínio próprio e pagar antes?",
        a: "Não há pagamento antes de aprovar a prévia. Domínio próprio é separado do plano mensal; veja o benefício de domínio custeado e as condições de transferência na oferta principal.",
      },
      {
        q: "Posso cancelar quando quiser?",
        a: "Sim. O mensal não exige permanência mínima nem multa; condições do domínio custeado são distintas, preservados os direitos legais.",
      },
    ],
    case: {
      name: "O Técnico de Informática",
      href: "https://otecnicodeinformatica.com.br/servicos/manutencao-de-notebook",
      caption:
        "Exemplo próprio do ecossistema 0WEB: página pública de manutenção de notebook, com apresentação de sintomas e diagnóstico. Não é alegação de serviço de telefonia nem de resultado comercial.",
      image: "oti-notebook-1060.webp",
      mobile: "oti-notebook-390.webp",
    },
    cities: [
      {
        slug: "curitiba-pr",
        name: "Curitiba",
        uf: "PR",
        ibge: 4106902,
        paragraph:
          "Quem procura assistência técnica em Curitiba precisa saber quais equipamentos são atendidos e se pode levar o aparelho ou solicitar outro formato de atendimento. Veja o projeto O Técnico de Informática, exemplo próprio da presença digital no setor. A 0WEB atende online; cada assistência deve indicar seu endereço e áreas reais.",
        next: "Separe as intenções de celular, notebook e computador quando fizerem parte do atendimento, sem prometer reparo antes do diagnóstico.",
      },
      {
        slug: "sao-jose-dos-pinhais-pr",
        name: "São José dos Pinhais",
        uf: "PR",
        ibge: 4125506,
        paragraph:
          "Para uma assistência técnica em São José dos Pinhais, o conteúdo pode explicar atendimento em loja, retirada ou serviço no endereço confirmado. A 0WEB atende online e possui base na região. O site pode dar clareza a quem busca reparo pela cidade e região metropolitana, sem simular filiais ou endereços.",
        next: "Informe os bairros ou municípios em que atende de fato, modalidades e condições para receber o equipamento.",
      },
    ],
  },
];
export function editorialFor(slug: string) {
  return segmentEditorials.find((s) => s.slug === slug);
}
export const portalSegments = segmentGroups.flatMap((group) =>
  group.items.map((name) => {
    const slug =
      name === "Assistência técnica de celular e notebook"
        ? "assistencia-tecnica-de-celular-notebook"
        : slugifySegment(name);
    return { name, slug, group: group.name, published: Boolean(editorialFor(slug)) };
  }),
);
export const portalSegmentPaths = [
  SEGMENT_HUB,
  ...segmentEditorials.flatMap((s) => [
    SEGMENT_HUB + "/" + s.slug,
    ...s.cities.map((c) => SEGMENT_HUB + "/" + s.slug + "/" + c.slug),
  ]),
];
export function carryCampaign(path: string, search: CampaignSearch) {
  const params = new URLSearchParams();
  for (const key of SITE_PROFESSIONAL_ATTRIBUTION_KEYS) {
    const value = search[key];
    if (value !== undefined && value !== null && value !== "") params.set(key, String(value));
  }
  return path + (params.size ? "?" + params.toString() : "");
}
export function segmentDiagnostic(slug: string, search: CampaignSearch) {
  return siteProfessionalNativeAction({
    ...search,
    utm_content: search.utm_content ?? "segmento_" + slug,
  });
}
