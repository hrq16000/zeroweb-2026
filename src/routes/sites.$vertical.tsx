import { CommerceEditorialDepth, LegalEditorialDepth, SegmentExploreNetwork } from "@/components/segments/EditorialDepth";
import { SegmentShowcase } from "@/components/segments/SegmentShowcase";
import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import { ArrowRight, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { TrustStrip } from "@/components/site/TrustStrip";
import { absUrl } from "@/lib/seo";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";
import { parseCampaignSearch, type CampaignSearch } from "@/lib/site-config";
import { carryCampaign } from "@/lib/site-profissional/segment-portal";

export type VerticalConfig = {
  slug: string;
  name: string;
  hero: string;
  subheadline: string;
  painPoints: string[];
  services: { title: string; desc: string; to: string }[];
  keywords: string;
};

export const VERTICALS: Record<string, VerticalConfig> = {
  restaurantes: {
    slug: "restaurantes",
    name: "Restaurantes e Food Service",
    hero: "Site para restaurantes com informação clara para escolher",
    subheadline:
      "Apresente cardápio, horários, localização e formas de atendimento em uma experiência digital organizada para o seu restaurante.",
    painPoints: [
      "Cardápio, horários e formas de atendimento podem estar espalhados por canais diferentes.",
      "Uma pessoa pode precisar conferir opções e localização antes de decidir como entrar em contato.",
      "Informações desatualizadas dificultam a escolha do visitante.",
    ],
    services: [
      { title: "Criação de sites", desc: "Conheça o serviço institucional e alinhe o escopo do projeto.", to: "/servicos/criacao-de-sites" },
      { title: "Site Profissional", desc: "Veja a oferta mensal e seus termos na página oficial.", to: "/site-profissional" },
    ],
    keywords: "site para restaurante, cardápio digital, reserva online restaurante",
  },
  advocacia: {
    slug: "advocacia",
    name: "Advocacia e Escritórios Jurídicos",
    hero: "Criação de site para advocacia e escritórios de advogados",
    subheadline:
      "Uma presença institucional pode apresentar áreas de atuação confirmadas, informações do escritório e formas de contato, conforme o escopo e o conteúdo aprovados.",
    painPoints: [
      "Áreas de atuação e informações institucionais podem estar difíceis de localizar.",
      "Conteúdo jurídico precisa ser apresentado com contexto e revisão do próprio escritório.",
      "O próximo passo de contato deve ser claro sem prometer resultado jurídico.",
    ],
    services: [
      { title: "Criação de sites", desc: "Conheça o serviço institucional e alinhe o escopo do projeto.", to: "/servicos/criacao-de-sites" },
      { title: "Site Profissional", desc: "Veja a oferta mensal e seus termos na página oficial.", to: "/site-profissional" },
    ],
    keywords: "site para advogado, marketing jurídico, site escritório de advocacia",
  },
  imobiliarias: {
    slug: "imobiliarias",
    name: "Imobiliárias e Corretores",
    hero: "Site para imobiliárias e corretores com busca de imóveis",
    subheadline:
      "Mostre os ambientes de cada imóvel e ofereça filtros por bairro, valor e tipo. O cliente pode pedir uma visita. Integrações com CRM e WhatsApp dependem do projeto.",
    painPoints: [
      "Catálogo desatualizado afasta o cliente",
      "Lead que veio do anúncio se perde antes de virar visita",
      "Não aparece nas buscas por bairro específico",
      "Concorrente grande domina o Google da sua região",
    ],
    services: [
      { title: "Site Pro (10+ páginas)", desc: "Site com catálogo, busca e CRM integrado.", to: "/servicos/site-pro" },
      { title: "Tráfego pago local", desc: "Anúncios por bairro com captura de WhatsApp.", to: "/servicos/trafego-pago-local" },
      { title: "Google Meu Negócio", desc: "Mapa, fotos da loja e reviews ativos.", to: "/servicos/google-meu-negocio" },
    ],
    keywords: "site para imobiliária, site corretor de imóveis, catálogo de imóveis online",
  },
  clinicas: {
    slug: "clinicas",
    name: "Clínicas e Consultórios",
    hero: "Site para clínicas com informações que orientam o próximo passo",
    subheadline:
      "Organize informações institucionais, serviços confirmados e caminhos de contato; agendamento ou tratamento de dados exige escopo próprio.",
    painPoints: [
      "Serviços, equipe e orientações institucionais podem estar dispersos entre canais.",
      "A pessoa precisa entender o que a clínica oferece antes de escolher um canal de contato.",
      "Formulários e agendamento precisam respeitar a finalidade e o tipo de dado tratado.",
    ],
    services: [
      { title: "Criação de sites", desc: "Conheça o serviço institucional e alinhe o escopo do projeto.", to: "/servicos/criacao-de-sites" },
      { title: "Site Profissional", desc: "Veja a oferta mensal e seus termos na página oficial.", to: "/site-profissional" },
    ],
    keywords: "site para clínica, site para consultório médico, agendamento online clínica",
  },
  oficinas: {
    slug: "oficinas",
    name: "Oficinas Mecânicas e Auto Center",
    hero: "Site para oficina mecânica e auto center",
    subheadline:
      "Mostre quais reparos a oficina faz, os tipos de veículo atendidos e como chegar. Quem busca uma oficina por perto pode conferir o serviço antes de pedir um orçamento.",
    painPoints: [
      "Cliente em emergência acha concorrente primeiro",
      "Não mostra os serviços que você cobra mais caro",
      "Sem reviews no Google é desconfiança imediata",
      "WhatsApp escondido, cliente desiste",
    ],
    services: [
      { title: "Site Express", desc: "Landing com serviços, fotos e WhatsApp em destaque.", to: "/servicos/site-express" },
      { title: "Google Meu Negócio", desc: "Mapa, horário, reviews e fotos da oficina.", to: "/servicos/google-meu-negocio" },
      { title: "Tráfego pago local", desc: "Anúncios para 'oficina perto de mim' no seu raio.", to: "/servicos/trafego-pago-local" },
    ],
    keywords: "site para oficina mecânica, site auto center, oficina perto de mim",
  },
  lojas: {
    slug: "lojas",
    name: "Lojas e Comércio Físico",
    hero: "Site para lojas com vitrine de produtos",
    subheadline:
      "Organize as coleções e mostre a localização e os horários da loja. Combine a vitrine com o Instagram e o atendimento por WhatsApp.",
    painPoints: [
      "Cliente passa na frente mas não conhece a loja",
      "Não aparece no Google Maps quando deveria",
      "Instagram tem público mas não converte em visita",
      "Sem site, parece pequeno demais para confiar",
    ],
    services: [
      { title: "Site Express", desc: "Vitrine, contato e localização da loja.", to: "/servicos/site-express" },
      { title: "Google Meu Negócio", desc: "Informações da loja e dos produtos no mapa.", to: "/servicos/google-meu-negocio" },
      { title: "Gestão de redes sociais", desc: "Conteúdo que vira visita na loja física.", to: "/servicos/gestao-redes-sociais" },
    ],
    keywords: "site para loja, site comércio local, presença digital lojista",
  },
  comercios: {
    slug: "comercios",
    name: "Comércios e Pequenos Negócios",
    hero: "Criação de site para comércio local e pequenos negócios",
    subheadline:
      "Mostre o que está disponível em cada horário na padaria, no mercado, na papelaria ou no pet shop. Reúna endereço, mapa e formas de atendimento.",
    painPoints: [
      "Horários e endereço podem ficar difíceis de encontrar quando as informações estão dispersas.",
      "Produtos e categorias sem vitrine organizada exigem mais perguntas antes da visita.",
      "Mensagens sem contexto tornam o atendimento menos eficiente.",
      "Promoções e novidades precisam de um canal de divulgação atualizado pelo comércio.",
    ],
    services: [
      { title: "Site Express", desc: "Site enxuto, rápido e pronto para vender.", to: "/servicos/site-express" },
      { title: "Presença digital", desc: "Google, redes sociais e site em um pacote.", to: "/servicos/presenca-digital" },
      { title: "Tráfego pago local", desc: "Anúncios direcionados ao seu bairro.", to: "/servicos/trafego-pago-local" },
    ],
    keywords: "site para comércio, site pequeno negócio, presença digital comércio local",
  },
  beleza: {
    slug: "beleza",
    name: "Beleza e Estética",
    hero: "Site para salões, barbearias e profissionais de beleza",
    subheadline: "Apresente seus serviços de beleza, resultados e horários com uma página elegante, rápida e otimizada para buscas locais.",
    painPoints: [
      "Cliente não encontra seus serviços no Google",
      "Instagram não explica preços, localização e agenda",
      "Mensagens chegam sem contexto e dificultam o atendimento",
      "Concorrentes parecem mais profissionais online",
    ],
    services: [
      { title: "Site Express", desc: "Landing com serviços, resultados e agendamento.", to: "/servicos/site-express" },
      { title: "Google Meu Negócio", desc: "Mais descobertas no mapa e nas buscas locais.", to: "/servicos/google-meu-negocio" },
      { title: "Presença digital", desc: "Site, redes e conteúdo em uma experiência coerente.", to: "/servicos/presenca-digital" },
    ],
    keywords: "site para salão de beleza, site para esteticista, extensão de cílios Curitiba, agenda online beleza",
  },
  "prestadores-de-servicos": {
    slug: "prestadores-de-servicos",
    name: "Prestadores de Serviços",
    hero: "Site para prestadores de serviços com pedidos de orçamento",
    subheadline:
      "Da pintura à marcenaria, mostre o antes e depois. Para elétrica, hidráulica, dedetização, jardinagem, personal trainer, estética e beleza, detalhe a região atendida e como pedir orçamento.",
    painPoints: [
      "Cliente urgente busca no Google e acha outro",
      "Sem portfólio visual, perde para concorrente com Insta forte",
      "Orçamento por WhatsApp some no fim do dia",
      "Não cobra o que vale porque parece amador",
    ],
    services: [
      { title: "Site Express", desc: "Landing com serviços, portfólio e WhatsApp.", to: "/servicos/site-express" },
      { title: "Tráfego pago local", desc: "Anúncios geo para sua área de atendimento.", to: "/servicos/trafego-pago-local" },
      { title: "Google Meu Negócio", desc: "Apareça no mapa local com fotos e reviews.", to: "/servicos/google-meu-negocio" },
    ],
    keywords: "site para prestador de serviço, site eletricista encanador, site para autônomo",
  },
};

export const Route = createFileRoute("/sites/$vertical")({
  validateSearch: parseCampaignSearch,
  loader: ({ params }) => {
    const v = VERTICALS[params.vertical];
    if (!v) throw notFound();
    return { vertical: v };
  },
  head: ({ loaderData }) => {
    const v = loaderData?.vertical;
    if (!v) return { meta: [{ title: "Site por segmento · 0WEB" }] };
    const url = absUrl(`/sites/${v.slug}`);
    const title = `${v.hero} · 0WEB`;
    const desc = v.subheadline;
    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { name: "keywords", content: v.keywords },
        { name: "robots", content: "index,follow" },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Início", item: absUrl("/") },
              { "@type": "ListItem", position: 2, name: "Sites por segmento", item: absUrl("/sites") },
              { "@type": "ListItem", position: 3, name: v.name, item: url },
            ],
          }),
        },
      ],
    };
  },
  notFoundComponent: () => (
    <div className="min-h-screen grid place-items-center p-8 text-center">
      <div>
        <h1 className="text-2xl font-bold">Segmento não encontrado</h1>
        <p className="text-muted-foreground mt-2">Veja todos os segmentos disponíveis.</p>
        <Link to="/sites" className="mt-4 inline-block text-primary underline">
          Ver todos os segmentos
        </Link>
      </div>
    </div>
  ),
  errorComponent: ({ reset }) => (
    <div className="min-h-screen grid place-items-center p-8 text-center">
      <div>
        <h1 className="text-2xl font-bold">Erro ao carregar segmento</h1>
        <button onClick={reset} className="mt-4 text-primary underline">Tentar novamente</button>
      </div>
    </div>
  ),
  component: VerticalHub,
});

function VerticalHub() {
  const { vertical: v } = Route.useLoaderData();
  const search = Route.useSearch();
  if (["clinicas", "advocacia", "restaurantes"].includes(v.slug)) {
    return <SegmentInstitutionalPage vertical={v} search={search} />;
  }
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-page-tight">
        <SegmentShowcase key={v.slug} slug={v.slug} search={search} />
        <nav aria-label="Breadcrumb" className="mx-auto flex max-w-5xl flex-wrap items-center gap-2 px-5 pt-5 text-sm lg:px-8">
          <a
            href={carryCampaign("/sites", search)}
            className="font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            ← Todos os segmentos
          </a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="text-muted-foreground">{v.name}</span>
        </nav>
        <section id="solucoes-do-segmento" className="scroll-mt-24 pt-8 pb-12">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Sites por segmento · {v.name}
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">{v.hero}</h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-3xl">{v.subheadline}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <FunnelCTAButton
                fallbackCampaign={search}
                intent={{ purpose: "diagnosis", source: `sites_${v.slug}_hero_diag`, pagePath: `/sites/${v.slug}`, placement: "hero", serviceSlug: "criacao-de-sites" }}
                label="Solicitar diagnóstico grátis"
                location={`sites_${v.slug}_hero_diag`}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground font-semibold px-6 py-3 shadow-glow-primary uppercase text-sm tracking-wide"
              />
              <FunnelCTAButton
                fallbackCampaign={search}
                intent={{ purpose: "proposal", source: `sites_${v.slug}_hero`, pagePath: `/sites/${v.slug}`, placement: "hero", serviceSlug: "criacao-de-sites" }}
                label="Falar com especialista"
                location={`sites_${v.slug}_hero`}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background hover:border-primary font-semibold px-6 py-3 text-sm uppercase tracking-wide"
              />
            </div>
          </div>
        </section>

        <TrustStrip variant="compact" />
        {v.slug === "comercios" && <CommerceEditorialDepth search={search} />}

        <section className="py-16">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold">O que costuma travar nesse segmento</h2>
            <ul className="mt-6 grid sm:grid-cols-2 gap-4">
              {v.painPoints.map((p: string) => (
                <li key={p} className="flex gap-3 rounded-xl border border-border bg-card p-4">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-sm leading-relaxed">{p}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <h2 className="text-2xl sm:text-3xl font-bold">Serviços recomendados para {v.name}</h2>
            <div className="mt-8 grid md:grid-cols-3 gap-5">
              {v.services.map((s: { title: string; desc: string; to: string }) => (
                <a
                  key={s.to}
                  href={carryCampaign(s.to, search)}
                  className="group rounded-2xl border border-border bg-card p-6 hover:border-primary hover:shadow-elegant transition"
                >
                  <h3 className="text-lg font-bold">{s.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Ver serviço <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <h2 className="text-2xl font-bold">Explore outros caminhos</h2>
            <div className="mt-5 flex flex-wrap gap-3">
              {VERTICAL_LIST.filter((item) => item.slug !== v.slug).map((item) => (
                <a
                  key={item.slug}
                  href={carryCampaign(`/sites/${item.slug}`, search)}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  {item.name} <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
              <a
                href={carryCampaign("/site-profissional/segmentos", search)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-semibold hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                Ramos do Site Profissional <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="mx-auto max-w-3xl px-5 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Planeje uma presença digital adequada ao seu segmento
            </h2>
            <p className="mt-4 text-muted-foreground">
              O diagnóstico ajuda a entender a necessidade. Escopo, investimento e prazo são confirmados antes da contratação.
            </p>
            <FunnelCTAButton
              fallbackCampaign={search}
              intent={{ purpose: "diagnosis", source: `sites_${v.slug}_footer`, pagePath: `/sites/${v.slug}`, placement: "footer", serviceSlug: "criacao-de-sites" }}
              label="Solicitar diagnóstico grátis"
              location={`sites_${v.slug}_footer`}
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground font-semibold px-7 py-3.5 shadow-glow-primary uppercase text-sm tracking-wide"
            />
          </div>
        </section>
        <SegmentExploreNetwork search={search} />
      </main>
      <Footer />
    </div>
  );
}

type InstitutionalPageProps = {
  vertical: VerticalConfig;
  search: CampaignSearch;
};

function SegmentInstitutionalPage({ vertical, search }: InstitutionalPageProps) {
  if (vertical.slug === "restaurantes") {
    return <RestaurantSitePage vertical={vertical} search={search} />;
  }
  if (vertical.slug === "advocacia") {
    return <LegalSitePage vertical={vertical} search={search} />;
  }
  if (vertical.slug === "clinicas") {
    return <ClinicSitePage vertical={vertical} search={search} />;
  }
  return null;
}

function SegmentBreadcrumb({
  vertical,
  search,
}: InstitutionalPageProps) {
  return (
    <>
      <Header />
      <div className="mx-auto max-w-7xl px-5 pt-page-tight lg:px-8">
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm">
          <a
            href={carryCampaign("/sites", search)}
            className="inline-flex min-h-11 items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />
            Sites por segmento
          </a>
          <span aria-hidden="true" className="text-muted-foreground">/</span>
          <span aria-current="page" className="text-muted-foreground">{vertical.name}</span>
        </nav>
      </div>
    </>
  );
}

function SegmentFunnelAction({
  vertical,
  search,
  placement,
  className,
  children,
}: InstitutionalPageProps & {
  placement: "hero" | "section" | "footer";
  className: string;
  children: ReactNode;
}) {
  const source = `sites_${vertical.slug}_${placement}`;
  return (
    <FunnelCTAButton
      intent={{
        purpose: "diagnosis",
        source,
        pagePath: `/sites/${vertical.slug}`,
        placement,
        serviceSlug: "criacao-de-sites",
      }}
      fallbackCampaign={search}
      showArrow={false}
      location={source}
      className={className}
    >
      {children}
    </FunnelCTAButton>
  );
}

function SiteProfessionalOffer({ search }: { search: CampaignSearch }) {
  return (
    <section aria-labelledby="site-profissional-offer" className="border-y border-border bg-muted/40 py-12 sm:py-16">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 md:grid-cols-[1fr_auto] md:items-center lg:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Outra modalidade · Site Profissional mensal
          </p>
          <h2 id="site-profissional-offer" className="mt-3 text-3xl font-bold tracking-tight">
            R$ 99,99/mês, com prévia antes de contratar
          </h2>
          <p className="mt-4 leading-7 text-muted-foreground">
            A oferta específica do Site Profissional inclui prévia grátis, pagamento somente após
            aprovação e prazo de até 2 dias corridos após o briefing completo para avaliação, sem
            taxa de instalação e sem fidelidade. Escopos e adicionais são definidos separadamente.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
          <a
            href={carryCampaign("/site-profissional", search)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 font-semibold text-primary-foreground hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 motion-reduce:transition-none"
          >
            Conferir a oferta <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
          <a
            href={carryCampaign("/site-profissional/segmentos", search)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-border px-5 py-3 text-center font-semibold hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            Ver todos os ramos
          </a>
          <a
            href={carryCampaign("/servicos/criacao-de-sites", search)}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Serviço de criação de sites
          </a>
        </div>
      </div>
    </section>
  );
}

type FaqItem = { question: string; answer: string };

function SegmentFaq({
  title,
  items,
}: {
  title: string;
  items: FaqItem[];
}) {
  return (
    <section aria-labelledby="segment-faq-title" className="mx-auto max-w-4xl px-5 py-16 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Dúvidas frequentes</p>
      <h2 id="segment-faq-title" className="mt-3 text-3xl font-bold tracking-tight">{title}</h2>
      <div className="mt-7 divide-y divide-border border-y border-border">
        {items.map((item) => (
          <details key={item.question} className="group py-5">
            <summary className="min-h-11 cursor-pointer pr-6 text-lg font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
              {item.question}
            </summary>
            <p className="max-w-3xl pt-3 leading-7 text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function RestaurantSitePage({ vertical, search }: InstitutionalPageProps) {
  const [selected, setSelected] = useState(0);
  const paths = [
    {
      label: "Consultar cardápio",
      title: "Informação de menu em um só percurso",
      text: "Quando o restaurante fornece um cardápio atualizado, o site pode organizar categorias, descrições e imagens aprovadas para leitura no celular.",
    },
    {
      label: "Planejar uma visita",
      title: "Localização e reserva, quando disponíveis",
      text: "Endereço, horários e instruções podem aparecer com destaque. Reserva online só entra se o estabelecimento já tiver esse processo definido e ele fizer parte do escopo.",
    },
    {
      label: "Fazer um pedido",
      title: "Encaminhamento sem simular uma operação",
      text: "O site pode direcionar para o canal de pedidos existente. Cardápio transacional, integrações, preços, estoque e cobrança exigem definição e validação próprias.",
    },
  ];
  const projects = [
    {
      name: "JK Delícias Gourmet",
      place: "Colônia Rio Grande · São José dos Pinhais — PR",
      image: "/images/jk-delicias-gourmet/cover.webp",
      alt: "Capa do cardápio digital público da JK Delícias Gourmet",
      href: "/portfolio/jk-delicias-gourmet",
    },
    {
      name: "Tapera Velha Restaurante & Pizzaria",
      place: "Veneza · Fazenda Rio Grande — PR",
      image: "/images/tapera-velha/capa-card.webp",
      alt: "Capa pública do site da Tapera Velha Restaurante & Pizzaria",
      href: "/portfolio/tapera-velha",
    },
    {
      name: "Açaí Total",
      place: "Araucária — PR",
      image: "/images/acai-total-araucaria/acai.webp",
      alt: "Imagem pública do projeto Açaí Total",
      href: "/portfolio/acai-total-araucaria",
    },
  ];

  return (
    <div className="min-h-screen bg-[#fff9f0] text-[#29251f]">
      <SegmentBreadcrumb vertical={vertical} search={search} />
      <main>
        <section className="px-5 pb-16 pt-8 sm:pb-24 lg:px-8 lg:pt-14">
          <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#9a4f26]">
                Gastronomia · arquitetura para decidir
              </p>
              <h1 className="mt-5 max-w-2xl font-display text-5xl font-semibold leading-[1.02] tracking-tight max-[380px]:text-4xl sm:text-6xl lg:text-7xl">
                Cardápio claro. Próximo passo à vista.
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-8 max-[380px]:text-base/6 text-[#625a50]">
                Um site de restaurante pode reunir menu, localização e formas de atendimento.
                Primeiro definimos o que o estabelecimento oferece; depois organizamos a experiência
                conforme o material e o escopo aprovados.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <SegmentFunnelAction
                  vertical={vertical}
                  search={search}
                  placement="hero"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#9a4f26] px-6 py-3 font-semibold text-white hover:bg-[#783b1d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a4f26] focus-visible:ring-offset-2 motion-reduce:transition-none"
                >
                  Conversar sobre meu projeto <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SegmentFunnelAction>
                <a
                  href="#restaurante-projetos"
                  className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#9a4f26]/30 px-6 py-3 font-semibold text-[#783b1d] hover:border-[#9a4f26] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a4f26]"
                >
                  Ver projetos publicados
                </a>
              </div>
            </div>
            <figure className="relative min-w-0">
              <img
                src="/images/tapera-velha/capa-card.webp"
                alt="Capa do site da Tapera Velha Restaurante & Pizzaria, projeto publicado pela 0WEB"
                width="960"
                height="640"
                fetchPriority="high"
                decoding="async"
                className="aspect-[4/3] w-full rounded-[2rem] object-cover shadow-[0_24px_70px_-28px_rgba(74,49,26,0.45)] transition-transform duration-300 hover:scale-[1.01] motion-reduce:transform-none motion-reduce:transition-none"
              />
              <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-[#625a50]">
                <span>Imagem de projeto real publicado · Tapera Velha</span>
                <a
                  href={carryCampaign("/portfolio/tapera-velha", search)}
                  className="inline-flex min-h-11 items-center gap-1 font-semibold text-[#783b1d] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a4f26]"
                >
                  Abrir projeto <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </figcaption>
            </figure>
          </div>
        </section>

        <section aria-labelledby="restaurant-path-title" className="bg-[#efe2d1] px-5 py-14 sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#783b1d]">
                Interação · escolha de jornada
              </p>
              <h2 id="restaurant-path-title" className="mt-3 max-w-lg font-display text-3xl font-semibold sm:text-4xl">
                O que a pessoa veio resolver?
              </h2>
              <p className="mt-4 max-w-md leading-7 text-[#625a50]">
                Selecione uma intenção para ver como a informação pode ser organizada. A escolha
                apenas atualiza esta demonstração; nada é enviado nem salvo.
              </p>
              <div role="group" aria-label="Escolha uma necessidade de visita" className="mt-7 flex flex-wrap gap-2">
                {paths.map((path, index) => (
                  <button
                    key={path.label}
                    type="button"
                    aria-pressed={selected === index}
                    onClick={() => setSelected(index)}
                    className={`min-h-12 rounded-full border px-4 py-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a4f26] focus-visible:ring-offset-2 ${selected === index ? "border-[#783b1d] bg-[#783b1d] text-white" : "border-[#9a4f26]/30 bg-white/70 text-[#783b1d] hover:border-[#9a4f26]"}`}
                  >
                    {path.label}
                  </button>
                ))}
              </div>
            </div>
            <div aria-live="polite" className="min-w-0 border-l-2 border-[#9a4f26]/35 pl-6 sm:pl-10">
              <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#9a4f26]">
                Percurso {String(selected + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-4 max-w-2xl font-display text-3xl font-semibold">{paths[selected].title}</h3>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-[#625a50]">{paths[selected].text}</p>
              <p className="mt-6 text-sm font-semibold text-[#783b1d]">
                O formato final depende do processo e dos materiais do restaurante.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[1fr_0.8fr] lg:px-8 lg:py-24">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a4f26]">Possibilidades conforme escopo</p>
            <h2 className="mt-3 max-w-2xl font-display text-4xl font-semibold sm:text-5xl">
              A operação do restaurante guia a estrutura.
            </h2>
            <ul className="mt-8 space-y-5">
              {[
                "Menu e imagens fornecidos pelo estabelecimento, organizados para leitura em telas pequenas.",
                "Informações de visita, localização e atendimento quando confirmadas e atualizadas pelo negócio.",
                "Links para reserva ou pedido já existentes; integrações e transações são avaliadas separadamente.",
              ].map((item) => (
                <li key={item} className="flex gap-3 border-b border-[#9a4f26]/20 pb-5 leading-7">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#9a4f26]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="self-center rounded-[2rem] bg-[#29251f] p-7 text-[#fff9f0] sm:p-9">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#edbd91]">Diferencial de execução</p>
            <h3 className="mt-4 font-display text-2xl font-semibold">Conteúdo e mecanismo no mesmo contexto.</h3>
            <p className="mt-4 leading-7 text-white/75">
              A página conecta o que o cliente precisa saber ao canal já utilizado pelo restaurante.
              Não presume cardápio, horário, integração ou entrega sem validação do negócio.
            </p>
            <SegmentFunnelAction
              vertical={vertical}
              search={search}
              placement="section"
              className="mt-7 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#edbd91] px-5 py-3 font-semibold text-[#29251f] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#29251f]"
            >
              Planejar a estrutura <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SegmentFunnelAction>
          </aside>
        </section>

        <section id="restaurante-projetos" aria-labelledby="restaurant-projects-title" className="bg-white px-5 py-16 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="flex flex-col gap-4 border-b border-[#29251f]/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#9a4f26]">Portfólio · gastronomia</p>
                <h2 id="restaurant-projects-title" className="mt-3 font-display text-4xl font-semibold">Projetos publicados, negócios reais.</h2>
              </div>
              <p className="max-w-md leading-7 text-[#625a50]">
                Cada projeto tem identidade e conteúdo próprios. Os exemplos não representam resultados de busca nem promessa de desempenho.
              </p>
            </div>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {projects.map((project) => (
                <a
                  key={project.name}
                  href={carryCampaign(project.href, search)}
                  className="group min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9a4f26] focus-visible:ring-offset-4"
                >
                  <img
                    src={project.image}
                    alt={project.alt}
                    width="960"
                    height="640"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/2] w-full rounded-2xl object-cover transition-transform duration-300 group-hover:scale-[1.01] motion-reduce:transform-none motion-reduce:transition-none"
                  />
                  <div className="mt-4 flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#9a4f26]">Projeto real · 0WEB</p>
                      <h3 className="mt-1 text-2xl font-semibold">{project.name}</h3>
                      <p className="mt-1 text-sm text-[#625a50]">{project.place}</p>
                    </div>
                    <ArrowUpRight className="mt-2 h-5 w-5 shrink-0 text-[#783b1d] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none" aria-hidden="true" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <SiteProfessionalOffer search={search} />
        <SegmentFaq
          title="Perguntas sobre sites para restaurantes"
          items={[
            {
              question: "O site substitui o sistema de pedidos ou o marketplace?",
              answer: "Não por padrão. O projeto pode apontar para um canal que o restaurante já use; pedidos online, integrações, estoque e cobrança precisam de escopo e validação próprios.",
            },
            {
              question: "O cardápio e os horários ficam atualizados automaticamente?",
              answer: "Não presumimos atualização automática. A fonte, a responsabilidade de atualização e qualquer integração são combinadas antes da contratação.",
            },
            {
              question: "A 0WEB garante o primeiro lugar no Google?",
              answer: "Não. Nenhum posicionamento pode ser garantido; a exibição e a ordem dependem de sistemas de busca e fatores externos.",
            },
          ]}
        />
        <section className="bg-[#29251f] px-5 py-14 text-center text-[#fff9f0] sm:py-18">
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold sm:text-4xl">
            Vamos organizar a presença digital do seu restaurante?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/75">
            Conte o segmento pelo funil oficial. A conversa começa pelo diagnóstico; não há envio direto a um número público.
          </p>
          <SegmentFunnelAction
            vertical={vertical}
            search={search}
            placement="footer"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#edbd91] px-6 py-3 font-semibold text-[#29251f] hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#29251f]"
          >
            Iniciar diagnóstico <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </SegmentFunnelAction>
        </section>
        <SegmentExploreNetwork search={search} />
      </main>
      <Footer />
    </div>
  );
}

function LegalSitePage({ vertical, search }: InstitutionalPageProps) {
  const [selected, setSelected] = useState(0);
  const priorities = [
    {
      label: "Áreas de atuação",
      title: "Comece pelo que o escritório confirma.",
      text: "Páginas de área podem explicar serviços efetivamente prestados, com textos revisados pelo escritório e sem generalizar especialidades.",
    },
    {
      label: "Perfil institucional",
      title: "Credenciais só com fonte aprovada.",
      text: "Biografias, registros, equipe e experiência devem vir de informações fornecidas e aprovadas pelo próprio escritório.",
    },
    {
      label: "Primeiro contato",
      title: "Um caminho claro, sem aconselhamento automático.",
      text: "A navegação pode orientar como iniciar o contato. O site não substitui consulta jurídica nem deve prometer resultado ou prazo de processo.",
    },
  ];
  const lawPhoto =
    "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=1400&q=85";

  return (
    <div className="min-h-screen bg-[#f2efe9] text-[#1e2932]">
      <SegmentBreadcrumb vertical={vertical} search={search} />
      <main>
        <section className="px-5 pb-16 pt-8 lg:px-8 lg:pb-24 lg:pt-12">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="relative z-10 pb-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#8b6735]">
                Presença institucional · advocacia
              </p>
              <h1 className="mt-5 max-w-3xl font-display text-5xl font-medium leading-[0.98] tracking-tight max-[380px]:text-4xl sm:text-6xl lg:text-7xl">
                Informação jurídica pede contexto.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 max-[380px]:text-base/6 text-[#4d5b63]">
                Apresente a atuação confirmada, as informações do escritório e como iniciar contato.
                O conteúdo, as áreas e os recursos são definidos com o escritório antes da publicação.
              </p>
              <SegmentFunnelAction
                vertical={vertical}
                search={search}
                placement="hero"
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-[#1e2932] px-6 py-3 font-semibold text-white hover:bg-[#334650] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b6735] focus-visible:ring-offset-2"
              >
                Conversar sobre um site jurídico <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </SegmentFunnelAction>
            </div>
            <figure className="min-w-0">
              <img
                src={lawPhoto}
                srcSet={`${lawPhoto.replace("w=1400", "w=720")} 720w, ${lawPhoto} 1400w`}
                sizes="(min-width: 1024px) 46vw, 100vw"
                alt="Fotografia de contexto jurídico; não representa escritório ou cliente da 0WEB"
                width="1400"
                height="933"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="aspect-[1.18/1] w-full object-cover grayscale-[18%]"
              />
              <figcaption className="mt-2 border-l-2 border-[#8b6735] pl-3 text-xs leading-5 text-[#4d5b63]">
                Fotografia de contexto com licença Unsplash; não é imagem do projeto real abaixo.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-[#1e2932] px-5 py-14 text-white sm:py-20 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d9bd88]">
                Interação · hierarquia da informação
              </p>
              <h2 className="mt-3 max-w-md font-display text-3xl font-medium sm:text-4xl">
                O que a pessoa precisa compreender primeiro?
              </h2>
              <div role="group" aria-label="Escolha uma necessidade de navegação jurídica" className="mt-7 grid gap-2">
                {priorities.map((item, index) => (
                  <button
                    key={item.label}
                    type="button"
                    aria-pressed={selected === index}
                    onClick={() => setSelected(index)}
                    className={`min-h-12 border-l-2 px-4 py-3 text-left font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9bd88] ${selected === index ? "border-[#d9bd88] bg-white/10 text-white" : "border-white/20 text-white/70 hover:border-white/60 hover:text-white"}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div aria-live="polite" className="self-center border-t border-white/20 pt-7 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
              <p className="font-mono text-sm text-[#d9bd88]">LEITURA / 0{selected + 1}</p>
              <h3 className="mt-4 max-w-2xl font-display text-3xl font-medium">{priorities[selected].title}</h3>
              <p className="mt-4 max-w-2xl text-lg leading-8 text-white/75">{priorities[selected].text}</p>
            </div>
          </div>
        </section>

        <LegalEditorialDepth search={search} />

        <section className="mx-auto grid max-w-7xl gap-10 px-5 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:px-8 lg:py-24">
          <div className="max-w-xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8b6735]">Projeto real publicado pela 0WEB</p>
            <h2 className="mt-3 font-display text-4xl font-medium sm:text-5xl">Almeida Torres Advocacia</h2>
            <p className="mt-5 text-lg leading-8 text-[#4d5b63]">
              O portfólio público apresenta um projeto institucional de advocacia em São Paulo, com
              áreas e orientação inicial organizadas. É um exemplo de trabalho publicado, não uma
              promessa de resultado ou de especialização da 0WEB.
            </p>
            <a
              href={carryCampaign("/portfolio/almeida-torres", search)}
              className="mt-6 inline-flex min-h-12 items-center gap-2 font-semibold text-[#1e2932] underline decoration-[#8b6735] decoration-2 underline-offset-4 hover:text-[#8b6735] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b6735]"
            >
              Ver o projeto real <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <a
            href={carryCampaign("/portfolio/almeida-torres", search)}
            className="group min-w-0 border border-[#1e2932]/15 bg-white p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8b6735] focus-visible:ring-offset-4"
          >
            <img
              src="/images/almeida-torres/hero-og.jpg"
              alt="Capa pública do site de Almeida Torres Advocacia"
              width="1200"
              height="630"
              loading="lazy"
              decoding="async"
              className="aspect-[1.9/1] w-full object-cover"
            />
            <span className="flex flex-wrap items-center justify-between gap-2 px-3 py-4">
              <span>
                <span className="block text-xs font-bold uppercase tracking-[0.15em] text-[#8b6735]">Caso real · São Paulo — SP</span>
                <span className="mt-1 block text-xl font-semibold">Almeida Torres Advocacia</span>
              </span>
              <ArrowUpRight className="h-5 w-5 shrink-0 text-[#8b6735] transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none" aria-hidden="true" />
            </span>
          </a>
        </section>

        <section className="border-y border-[#1e2932]/10 bg-white px-5 py-14 sm:py-18 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-3">
            {[
              ["Precisão editorial", "Publicar somente áreas, credenciais e textos aprovados pelo escritório."],
              ["Arquitetura clara", "Separar atuação, informações institucionais e próximos passos sem misturar intenções."],
              ["Transparência", "Sem promessa de posição no Google, captação garantida ou resultado jurídico."],
            ].map(([title, copy], index) => (
              <article key={title} className="border-t-2 border-[#8b6735] pt-5">
                <p className="font-mono text-sm text-[#8b6735]">0{index + 1}</p>
                <h3 className="mt-3 text-xl font-semibold">{title}</h3>
                <p className="mt-3 leading-7 text-[#4d5b63]">{copy}</p>
              </article>
            ))}
          </div>
        </section>

        <SiteProfessionalOffer search={search} />
        <SegmentFaq
          title="Perguntas sobre sites para advocacia"
          items={[
            {
              question: "O site garante consultas ou resultados jurídicos?",
              answer: "Não. O site organiza informações e caminhos de contato; não há garantia de captação, posição em buscadores, desfecho ou prazo de processo.",
            },
            {
              question: "A 0WEB define áreas de atuação e escreve orientações jurídicas?",
              answer: "As áreas e informações devem ser fornecidas ou aprovadas pelo escritório. Qualquer conteúdo jurídico requer revisão profissional antes de publicação.",
            },
            {
              question: "A página garante conformidade com regras profissionais?",
              answer: "Não oferecemos certificação automática. O escritório precisa revisar e aprovar conteúdo e divulgação conforme as regras que se aplicam à sua atividade.",
            },
          ]}
        />
        <section className="bg-[#d9bd88] px-5 py-14 text-[#1e2932] sm:py-18">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em]">Próximo passo</p>
              <h2 className="mt-3 font-display text-3xl font-medium sm:text-4xl">Uma proposta começa pelo escopo, não por uma promessa.</h2>
            </div>
            <SegmentFunnelAction
              vertical={vertical}
              search={search}
              placement="footer"
              className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-sm bg-[#1e2932] px-6 py-3 font-semibold text-white hover:bg-[#334650] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1e2932] focus-visible:ring-offset-2"
            >
              Solicitar diagnóstico <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </SegmentFunnelAction>
          </div>
        </section>
        <SegmentExploreNetwork search={search} />
      </main>
      <Footer />
    </div>
  );
}

function ClinicSitePage({ vertical, search }: InstitutionalPageProps) {
  const [selected, setSelected] = useState(0);
  const journeys = [
    {
      label: "Conhecer serviços",
      title: "Descrições claras, com conteúdo aprovado pela clínica.",
      text: "A página pode apresentar serviços e especialidades confirmados, sem ampliar a atuação ou substituir orientação clínica.",
    },
    {
      label: "Entender a equipe",
      title: "Perfis e credenciais só entram com validação.",
      text: "A clínica escolhe quais profissionais e informações publicar; registros e qualificações devem ser conferidos antes de aparecer no site.",
    },
    {
      label: "Iniciar contato",
      title: "Um próximo passo que respeita a finalidade.",
      text: "O CTA leva ao funil institucional da 0WEB. Agendamento, formulários clínicos e tratamento de dados de saúde exigem escopo e revisão específicos.",
    },
  ];
  const clinicPhoto =
    "https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=1400&q=85";
  const projects = [
    {
      name: "Clínica Integrada de Saúde",
      place: "Curitiba — PR",
      image: "/images/clinica-integrada/hero-og.jpg",
      alt: "Capa pública do site da Clínica Integrada de Saúde",
      href: "/portfolio/clinica-integrada",
    },
    {
      name: "Denise Gomes · Psicóloga",
      place: "São José dos Pinhais — PR",
      image: "/images/denise-gomes-psicologa/hero-og.jpg",
      alt: "Capa pública do site de Denise Gomes, psicóloga",
      href: "/portfolio/denise-gomes-psicologa",
    },
    {
      name: "Simone Lacerda Vaz · Nutricionista",
      place: "Atendimento online · Brasil",
      image: "/images/simone-lacerda-vaz/hero-og.jpg",
      alt: "Capa pública do site de Simone Lacerda Vaz, nutricionista",
      href: "/portfolio/simone-lacerda-vaz",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f8f6] text-[#17322f]">
      <SegmentBreadcrumb vertical={vertical} search={search} />
      <main>
        <section className="px-5 pb-16 pt-8 lg:px-8 lg:pb-20 lg:pt-12">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="relative min-w-0">
              <div className="absolute -left-3 top-2 h-24 w-24 rounded-full border border-[#7abfa9]/50 sm:-left-7 sm:h-36 sm:w-36" aria-hidden="true" />
              <div className="relative pt-7">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#247766]">
                  Informação institucional · saúde
                </p>
                <h1 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[1.01] tracking-tight max-[380px]:text-4xl sm:text-6xl lg:text-7xl">
                  A jornada começa por entender onde seguir.
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 max-[380px]:text-base/6 text-[#49625c]">
                  Organize serviços confirmados, informações da equipe e caminhos de contato em um
                  site pensado para a rotina da clínica. Recursos de agendamento ou dados de saúde
                  não são presumidos.
                </p>
                <SegmentFunnelAction
                  vertical={vertical}
                  search={search}
                  placement="hero"
                  className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#247766] px-6 py-3 font-semibold text-white hover:bg-[#18584d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#247766] focus-visible:ring-offset-2"
                >
                  Conversar sobre um site para clínica <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </SegmentFunnelAction>
              </div>
              <div className="mt-10 grid grid-cols-3 border-y border-[#247766]/20 py-4 text-center text-sm font-semibold text-[#49625c]">
                <span className="px-2">Informação</span>
                <span className="border-x border-[#247766]/20 px-2">Orientação</span>
                <span className="px-2">Contato</span>
              </div>
            </div>
            <figure className="min-w-0 self-center">
              <img
                src={clinicPhoto}
                srcSet={`${clinicPhoto.replace("w=1400", "w=720")} 720w, ${clinicPhoto} 1400w`}
                sizes="(min-width: 1024px) 40vw, 100vw"
                alt="Fotografia de contexto de atendimento em saúde; não representa clínica ou equipe cliente"
                width="1400"
                height="933"
                fetchPriority="high"
                decoding="async"
                referrerPolicy="no-referrer"
                className="aspect-[4/5] max-h-[34rem] w-full rounded-t-[45%] rounded-b-2xl object-cover"
              />
              <figcaption className="mt-3 text-xs leading-5 text-[#49625c]">
                Fotografia de contexto com licença Unsplash; não representa os projetos publicados abaixo.
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="bg-[#e2f0eb] px-5 py-14 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <div className="grid gap-8 lg:grid-cols-[0.55fr_1.45fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#247766]">Interação · percurso do visitante</p>
                <h2 className="mt-3 font-display text-3xl font-semibold sm:text-4xl">
                  Uma página pode responder a uma dúvida por vez.
                </h2>
              </div>
              <div>
                <div role="group" aria-label="Escolha uma dúvida de quem visita o site da clínica" className="grid gap-2 sm:grid-cols-3">
                  {journeys.map((journey, index) => (
                    <button
                      key={journey.label}
                      type="button"
                      aria-pressed={selected === index}
                      onClick={() => setSelected(index)}
                      className={`min-h-12 border-b-2 px-3 py-3 text-left font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#247766] ${selected === index ? "border-[#247766] bg-white text-[#17322f]" : "border-[#247766]/20 text-[#49625c] hover:border-[#247766]/60"}`}
                    >
                      {journey.label}
                    </button>
                  ))}
                </div>
                <div aria-live="polite" className="mt-7 grid gap-4 border-l-4 border-[#7abfa9] bg-white p-6 sm:grid-cols-[auto_1fr] sm:p-8">
                  <span className="font-mono text-sm font-bold text-[#247766]">0{selected + 1}</span>
                  <div>
                    <h3 className="text-2xl font-semibold">{journeys[selected].title}</h3>
                    <p className="mt-3 max-w-3xl leading-7 text-[#49625c]">{journeys[selected].text}</p>
                  </div>
                </div>
                <p className="mt-4 text-xs leading-5 text-[#49625c]">
                  A seleção é uma demonstração de navegação: não coleta nem envia informações do visitante.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
          <div className="flex flex-col gap-5 border-b border-[#247766]/20 pb-7 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#247766]">Projetos reais · saúde</p>
              <h2 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
                Presenças publicadas em contextos diferentes.
              </h2>
            </div>
            <p className="max-w-lg leading-7 text-[#49625c]">
              Estes são projetos reais do portfólio da 0WEB. As imagens mostram as capas públicas; não constituem depoimentos ou resultados clínicos.
            </p>
          </div>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {projects.map((project, index) => (
              <a
                key={project.name}
                href={carryCampaign(project.href, search)}
                className={`group min-w-0 rounded-2xl border border-[#247766]/15 bg-white p-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#247766] focus-visible:ring-offset-4 ${index === 0 ? "md:translate-y-8" : ""} motion-reduce:transform-none`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  width="1200"
                  height="630"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[1.9/1] w-full rounded-xl object-cover"
                />
                <span className="block px-2 pb-2 pt-4">
                  <span className="block text-xs font-bold uppercase tracking-[0.14em] text-[#247766]">{project.place}</span>
                  <span className="mt-2 flex items-start justify-between gap-2 text-lg font-semibold">
                    {project.name}
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 motion-reduce:transform-none" aria-hidden="true" />
                  </span>
                </span>
              </a>
            ))}
          </div>
          <p className="mt-12 max-w-3xl leading-7 text-[#49625c]">
            Em um novo projeto, a clínica define quais serviços, profissionais, convênios ou orientações pode divulgar. Nada é copiado dos exemplos.
          </p>
        </section>

        <section className="bg-[#17322f] px-5 py-14 text-white sm:py-18 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1fr_1fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#8ed2bc]">Diferenciais de uma presença organizada</p>
              <h2 className="mt-3 max-w-2xl font-display text-3xl font-semibold sm:text-4xl">
                Clareza sem expor o que não precisa ser público.
              </h2>
            </div>
            <ul className="space-y-4">
              {[
                "Conteúdo institucional separado de informações clínicas individuais.",
                "Dados de profissionais e serviços publicados apenas após confirmação da clínica.",
                "Agendamento, integrações e formulários com dados de saúde avaliados como escopo próprio.",
              ].map((item) => (
                <li key={item} className="flex gap-3 border-b border-white/20 pb-4 leading-7 text-white/80">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-[#8ed2bc]" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SiteProfessionalOffer search={search} />
        <SegmentFaq
          title="Perguntas sobre sites para clínicas"
          items={[
            {
              question: "O site inclui agendamento ou prontuário?",
              answer: "Não por padrão. Agendamento, prontuário, integrações e armazenamento de dados de saúde exigem definição de escopo, finalidade e requisitos próprios.",
            },
            {
              question: "A página pode divulgar especialidades, equipe ou convênios?",
              answer: "Pode apresentar informações que a clínica confirmar e aprovar. A 0WEB não inventa especialidades, profissionais, credenciais ou convênios.",
            },
            {
              question: "A 0WEB garante primeiro lugar no Google?",
              answer: "Não. Buscadores definem a exibição e o posicionamento; nenhuma posição específica pode ser garantida.",
            },
          ]}
        />
        <section className="px-5 py-14 text-center sm:py-18">
          <h2 className="mx-auto max-w-3xl font-display text-3xl font-semibold sm:text-4xl">
            Desenhe a informação antes de escolher os recursos.
          </h2>
          <p className="mx-auto mt-4 max-w-2xl leading-7 text-[#49625c]">
            O funil oficial ajuda a organizar o diagnóstico sem pedir informações clínicas nesta página.
          </p>
          <SegmentFunnelAction
            vertical={vertical}
            search={search}
            placement="footer"
            className="mt-7 inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#247766] px-6 py-3 font-semibold text-white hover:bg-[#18584d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#247766] focus-visible:ring-offset-2"
          >
            Solicitar diagnóstico <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </SegmentFunnelAction>
        </section>
        <SegmentExploreNetwork search={search} />
      </main>
      <Footer />
    </div>
  );
}

export const VERTICAL_SLUGS = Object.keys(VERTICALS);
export const VERTICAL_LIST = Object.values(VERTICALS).map((v) => ({
  slug: v.slug,
  name: v.name,
  hero: v.hero,
  subheadline: v.subheadline,
}));
