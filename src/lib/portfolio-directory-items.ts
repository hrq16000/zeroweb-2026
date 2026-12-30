// Directory-specific data. Load only from the directory head/component, not the shared entry bundle.
import portfolioCatalog from "@/config/portfolio-catalog.json";
import portfolioCatalogStandalone from "@/config/portfolio-catalog-standalone.json";
import portfolioCoverPlan from "@/config/portfolio-cover-plan.json";
import { resolvePortfolioAssets } from "@/lib/portfolio-assets";
import { getProjectManifest } from "@/lib/portfolio-project-lifecycle";
import { isPublicPortfolioCatalogItem } from "@/lib/portfolio-public-catalog";

const LEGACY_PORTFOLIO_ITEMS = [
  {
    id: "marido-de-aluguel",
    live: true,
    slug: "/portfolio/marido-de-aluguel",
    category: "servicos",
    title: "Mestre dos Serviços",
    subtitle: "Reparos Residenciais & Manutenção",
    location: "Curitiba e região — PR",
    badge: "Projeto publicado",
    image: "/images/mestre-dos-servicos-logo.jpg",
    tags: ["Reparos", "Instalações", "Manutenção Local"],
    metrics: "SEO local",
    summary:
      "Landing page estruturada para captar pedidos de pequenos reparos, instalações e manutenção residencial por cidade e bairro.",
  },
  {
    id: "dyzpromo",
    live: true,
    slug: "/portfolio/dyzpromo",
    category: "servicos",
    title: "D.Y.Z Promo",
    subtitle: "Divulgação, Panfletagem & Ações Promocionais",
    location: "Curitiba e região — PR",
    badge: "Cliente 0WEB",
    image: "/images/dyzpromo/faixa-equipe.jpeg",
    tags: ["Panfletagem", "Ações de Rua", "Brindes", "Marketing Promocional"],
    metrics: "Presença local",
    summary:
      "Página publicada para apresentar a operação de divulgação da D.Y.Z Promo, com cobertura por bairros e contato direto para orçamento.",
  },
  {
    id: "emporio-lelecute",
    live: true,
    slug: "/portfolio/emporio-lelecute",
    category: "servicos",
    title: "Empório LeleCute",
    subtitle: "Lembrancinhas Artesanais & Presentes Personalizados",
    location: "São José dos Pinhais — PR",
    badge: "Projeto publicado",
    image: "/images/emporio-lelecute-og.webp",
    tags: ["Sabonetes", "Mini-velas", "Casamentos", "Presentes"],
    metrics: "Catálogo local",
    summary:
      "Experiência editorial para apresentar criações artesanais, ocasiões especiais e orçamento personalizado.",
  },
  {
    id: "rm-fretes",
    live: true,
    slug: "/portfolio/rm-fretes",
    category: "servicos",
    title: "RM Fretes",
    subtitle: "Fretes, Carretos & Pequenas Mudanças",
    location: "Curitiba e Região Metropolitana — PR",
    badge: "Projeto publicado",
    image: "/images/rm-fretes-hero.webp",
    tags: ["Fretes", "Carretos", "Mudanças", "Orçamento rápido"],
    metrics: "Orçamento por funil",
    summary:
      "Landing page direta para pedidos de frete e carreto, com orçamento guiado e atendimento local em Curitiba e região.",
  },

  {
    id: "paraiso-do-hot-dog",
    live: true,
    slug: "/portfolio/paraiso-do-hot-dog",
    category: "servicos",
    title: "Paraíso do Hot Dog",
    subtitle: "Pedidos Online · Hot Dogs, Pastéis & Porções",
    location: "São José dos Pinhais — PR",
    badge: "Projeto real",
    image: "/images/paraiso-hot-dog-cover.webp",
    tags: ["Cardápio Online", "Entrega", "Retirada", "WhatsApp"],
    metrics: "Pedido funcional",
    summary:
      "Catálogo interativo com montagem do pedido, adicionais, escolha de entrega ou retirada e envio organizado pelo WhatsApp.",
  },
  {
    id: "renata-beauty",
    live: true,
    slug: "/portfolio/renata-beauty",
    category: "beleza",
    title: "Renata Beauty Studio (Versão Oficial)",
    subtitle: "Lash Designer, Unhas de Fibra & Estética",
    location: "Boneca do Iguaçu — PR",
    badge: "Promoção R$ 100",
    image: "/images/volume-egipcio-fios-w.jpg",
    fallbackImage: "/images/r-beauty-cilios.jpg",
    tags: ["Volume Egípcio", "Unhas de Fibra", "WhatsApp Direct", "Design Dark Luxury"],
    metrics: "+300% cliques no WhatsApp",
    summary:
      "Landing page oficial criada para a inauguração do novo espaço físico, com visual fiel ao flyer original, mapa e agendamento instantâneo.",
  },
  {
    id: "r_beauty",
    live: true,
    slug: "/portfolio/r_beauty",
    category: "beleza",
    title: "R_Beauty Studio & Spa (Versão Editorial)",
    subtitle: "Haute Esthetics & Cuidados VIP",
    location: "Boneca do Iguaçu — PR",
    badge: "Design Editorial",
    image: "/images/r-beauty-cilios.jpg",
    tags: ["Tipografia Cinética", "Comparador Antes/Depois", "Champagne Gold"],
    metrics: "Experiência VIP",
    summary:
      "Versão com estética de alta costura, slider interativo de antes e depois, e tipografia cinética para posicionamento premium.",
  },
  {
    id: "clinica-sorriso",
    live: true,
    slug: "/portfolio/clinica-integrada",
    category: "saude",
    title: "Clínica Integrada de Saúde",
    subtitle: "Odontologia, Harmonização & Implantes",
    location: "Curitiba — PR",
    badge: "Projeto publicado",
    image:
      "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80",
    tags: ["Agendamento Online", "SEO Local", "Google Meu Negócio"],
    metrics: "Projeto publicado",
    summary:
      "Estrutura completa com páginas de procedimentos, depoimentos em vídeo e captação de pacientes para tratamentos de alto ticket.",
  },
  {
    id: "advocacia-pro",
    live: true,
    slug: "/portfolio/almeida-torres",
    category: "juridico",
    title: "Escritório de Advocacia & Consultoria",
    subtitle: "Direito Empresarial, Trabalhista e Previdenciário",
    location: "São Paulo — SP",
    badge: "Projeto publicado",
    image:
      "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
    tags: ["Provimento 205 OAB", "Artigos Jurídicos", "Formulário LGPD"],
    metrics: "Projeto publicado",
    summary:
      "Site institucional sóbrio e moderno com autoridade técnica, artigos que ranqueiam no Google e conformidade ética total.",
  },
  {
    id: "restaurante-express",
    live: true,
    slug: "/portfolio/casa-nativa",
    category: "servicos",
    title: "Bistrô & Gastronomia Artesanal",
    subtitle: "Cardápio Digital, Reservas & Delivery",
    location: "Belo Horizonte — MG",
    badge: "Projeto publicado",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=800&q=80",
    tags: ["Cardápio Interativo", "Sem Taxas de iFood", "Google Maps"],
    metrics: "Projeto publicado",
    summary:
      "Página leve com carregamento em menos de 1 segundo, cardápio direto no celular e integração com pedidos no WhatsApp.",
  },
];

// O registro canônico controla identidade e descoberta; estes campos visuais
// históricos serão migrados para o catálogo no ciclo de conteúdo.
type LegacyItem = (typeof LEGACY_PORTFOLIO_ITEMS)[number];
type CatalogItem = (typeof portfolioCatalog)[number] & { referenceVisible?: boolean };
export type PortfolioItem = Partial<LegacyItem> &
  CatalogItem & {
    id: string;
    slug: string;
    category: string;
    image?: string;
    objectPosition?: string;
  };

// Capas curadas: recorte 16:10 gerado do asset do próprio cliente, com focal point.
const COVER_PLAN = (portfolioCoverPlan as {
  projects: Record<string, { focal?: { x: number; y: number } }>;
}).projects;

function coverFor(slug: string) {
  const planned = COVER_PLAN[slug];
  if (!planned) return null;
  const focal = planned.focal ?? { x: 0.5, y: 0.5 };
  return {
    image: `/images/${slug}/capa-card.jpg`,
    objectPosition: `${Math.round(focal.x * 100)}% ${Math.round(focal.y * 100)}%`,
  };
}

const PORTFOLIO_ITEMS: PortfolioItem[] = portfolioCatalog.map((canonical) => {
  const legacy = LEGACY_PORTFOLIO_ITEMS.find(
    (item) => item.slug === `/portfolio/${canonical.slug}`,
  ) as Partial<LegacyItem> | undefined;
  const assetConfig = resolvePortfolioAssets(canonical.slug);
  return {
    ...(legacy ?? {}),
    ...canonical,
    id: canonical.slug,
    slug: `/portfolio/${canonical.slug}`,
    category: canonical.segment,
    image:
      coverFor(canonical.slug)?.image ??
      canonical.image ??
      assetConfig?.socialImage ??
      assetConfig?.icon ??
      "/og-default.jpg",
    objectPosition: coverFor(canonical.slug)?.objectPosition,
    fallbackImage:
      canonical.fallbackImage ?? assetConfig?.icon ?? assetConfig?.socialImage ?? "/og-default.jpg",
    /**
     * PORTFOLIO_EMBED_GATE (adendo de autonomia §24–§26): o visualizador do
     * catálogo precisa abrir toda página que já tem rota própria funcionando.
     * Projeto gerenciado em `ready` (ainda não publicado) também é embutível —
     * sem isso o card abre um modal vazio, classificado como P0.
     */
    live:
      canonical.live ??
      (canonical.status === "published" ||
        ["ready", "published"].includes(getProjectManifest(canonical.slug)?.stage ?? "")),
  } as PortfolioItem;
});

// Projetos com rota própria publicada que ainda não constam no catálogo
// canônico. Entram na vitrine e na busca sem alterar o registro canônico.
const STANDALONE_ITEMS = (portfolioCatalogStandalone as unknown as (CatalogItem & { canonicalPath?: string })[])
  .filter((item) => !portfolioCatalog.some((canonical) => canonical.slug === item.slug))
  .map(
    (item) =>
      ({ ...item, id: item.slug, slug: item.canonicalPath ?? `/portfolio/${item.slug}`, category: item.segment }) as PortfolioItem,
  );

export function getVisiblePortfolioItems(referenceVisibility: Record<string, boolean> = {}): PortfolioItem[] {
  return [...PORTFOLIO_ITEMS, ...STANDALONE_ITEMS].filter((item) => {
    const referenceVisible = referenceVisibility[item.id] ?? (item.referenceVisible !== false);
    return isPublicPortfolioCatalogItem({ ...item, referenceVisible });
  });
}
