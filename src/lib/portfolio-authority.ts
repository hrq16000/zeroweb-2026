import catalog from "@/config/portfolio-catalog.json";
import {
  isPublicPortfolioCatalogItem,
  type PortfolioCatalogVisibility,
} from "@/lib/portfolio-public-catalog";
import { PORTFOLIO_PROTOTYPES } from "@/lib/portfolio-site-registry";

/** Editorial examples, reviewed against the individual route and its versioned brief.
 * A published demonstration is evidence of an approach, not of a paid contract or ROI.
 * Do not derive a modality from keywords or publish an example without evidence.
 */
export const AUTHORITY_APPLICATIONS = [
  {
    id: "presenca-digital",
    slug: "autoescola-aptos",
    title: "Presença digital e informação institucional",
    explanation:
      "Organizar os serviços de uma empresa, explicar as opções disponíveis e ajudar o visitante a identificar seu objetivo antes de pedir informações.",
    evidence:
      "Apresentação das modalidades de habilitação e percurso de atendimento da autoescola.",
  },
  {
    id: "catalogo",
    slug: "cris-presentes-colonia-rio-grande",
    title: "Catálogo de produtos e categorias",
    explanation:
      "Reunir categorias em uma vitrine consultável, sem prometer disponibilidade, estoque ou preços não confirmados.",
    evidence:
      "Vitrine de categorias da unidade Colônia Rio Grande e intenção de pedido no funil próprio.",
  },
  {
    id: "agendamento",
    slug: "catharine-lima-studio",
    title: "Solicitação de agendamento",
    explanation:
      "Apresentar serviços de beleza e permitir que a pessoa indique o procedimento de interesse antes de solicitar horário. A confirmação depende do estabelecimento.",
    evidence: "Serviços de unhas, cílios e beleza com funil individual de agendamento.",
  },
  {
    id: "pedido-assistido",
    slug: "your-brutus-burguer",
    title: "Cardápio e pedido assistido",
    explanation:
      "Ajudar a consultar o cardápio e organizar a intenção de pedido. Esse fluxo não equivale a checkout, pagamento ou confirmação de entrega.",
    evidence: "Cardápio oficial público e fluxo de intenção de pedido da hamburgueria.",
  },
  {
    id: "atendimento-contextual",
    slug: "carecas-infotec",
    title: "Atendimento contextual e orçamento",
    explanation:
      "Identificar o serviço necessário e reunir o contexto do problema antes de encaminhar a solicitação ao atendimento, sem prometer diagnóstico ou preço.",
    evidence: "Apresentação de serviços de assistência técnica e jornada de orçamento individual.",
  },
] as const;

type CatalogEntry = PortfolioCatalogVisibility & {
  slug: string;
  title: string;
  subtitle?: string;
  city?: string;
  state?: string;
  segment?: string;
};
type RuntimeState = { published: boolean; lifecycle: string };

export function authorityApplications(
  entries: readonly CatalogEntry[] = catalog,
  states: Readonly<Record<string, RuntimeState | null>> = {},
) {
  return AUTHORITY_APPLICATIONS.flatMap((application) => {
    const project = entries.find((entry) => entry.slug === application.slug);
    const prototype = PORTFOLIO_PROTOTYPES.find((entry) => entry.slug === application.slug);
    const runtime = states[application.slug];
    // A vitrine pública também contém demonstrações; estes exemplos de aplicação
    // têm uma seleção comercial própria mais estrita, sem promover um draft.
    if (!project || String(project.status ?? "").trim().toLowerCase() === "draft" ||
      !isPublicPortfolioCatalogItem(project) || prototype?.indexable === false)
      return [];
    if (runtime && (!runtime.published || runtime.lifecycle !== "published")) return [];
    return [
      {
        ...application,
        projectName: project.title,
        projectSubtitle: project.subtitle,
      segment: project.segment?.replace(/-/g, " "),
        locality: [project.city, project.state].filter(Boolean).join(" — "),
        demonstration: prototype?.kind === "prototype",
      },
    ];
  });
}

export const AUTHORITY_FAQ = [
  {
    q: "Qual é a relação da 0WEB com os negócios do portfólio?",
    a: "A 0WEB apresenta projetos e demonstrações de presença digital. A marca e a prestação de serviços pertencem ao respectivo negócio; a publicação não comprova contratação comercial.",
  },
  {
    q: "Qual a diferença entre uma vitrine e uma loja virtual?",
    a: "Uma vitrine apresenta produtos ou serviços e pode organizar solicitações. Uma loja transacional precisa de regras de compra, estoque, pagamento e confirmação de pedidos efetivamente integrados.",
  },
  {
    q: "Uma solicitação de agendamento confirma um horário?",
    a: "Não necessariamente. O fluxo pode registrar a preferência de serviço e horário; a disponibilidade e a confirmação dependem do estabelecimento e da integração existente.",
  },
  {
    q: "Como funciona o atendimento contextual?",
    a: "A página ajuda a identificar a necessidade e reunir informações relevantes para a solicitação. O visitante deve poder revisar o contexto antes de encaminhá-lo pelo canal configurado.",
  },
  {
    q: "Como encontro exemplos de uma cidade ou segmento?",
    a: "O diretório por cidade e bairro organiza projetos a partir das localidades registradas no catálogo. A página de sites por segmento reúne as abordagens de solução. Essas listas não comprovam sede física da 0WEB.",
  },
  {
    q: "Esses exemplos comprovam aumento de vendas ou posição no Google?",
    a: "Não. São referências de estrutura e experiência digital. Resultados comerciais, indexação e posições exigem medições próprias verificáveis; não são garantidos nem inferidos pela publicação de uma página.",
  },
] as const;
