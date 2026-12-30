import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { ServiceCTA } from "@/components/site/ServiceCTA";
import { ServiceImageFallback } from "@/components/site/ServiceImageFallback";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";
import { MotionReveal, MotionScope } from "@/components/motion";
import { absUrl, ORIGIN, breadcrumbLd, DEFAULT_OG_IMAGE } from "@/lib/seo";
import { geoCampaignHref, geoFunnelHref } from "@/lib/geo-campaign-links";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Compass,
  Cpu,
  Layers3,
  Network,
  Sparkles,
  Workflow,
} from "lucide-react";

export const Route = createFileRoute("/solucoes")({
  loader: async () => {
    const { listServicesPublic } = await import("@/lib/services-public.functions");
    const { services: all } = await listServicesPublic();
    const solutions = all.filter((service) => service.isSolution);
    return { solutions };
  },
  head: ({ loaderData }) => {
    const url = absUrl("/solucoes");
    const title = "Soluções digitais sob medida para empresas · 0WEB";
    const desc =
      "A 0WEB conecta criação de sites institucionais, estratégia, desenvolvimento de sistemas e produtos digitais para transformar desafios empresariais em projetos sob medida.";
    const items = loaderData?.solutions ?? [];
    const itemList = {
      "@type": "ItemList",
      "@id": `${url}#solutions`,
      name: "Soluções sob medida 0WEB",
      numberOfItems: items.length,
      itemListElement: items.map((service, index) => {
        const serviceUrl = absUrl(`/servicos/${service.slug}`);
        return {
          "@type": "ListItem",
          position: index + 1,
          url: serviceUrl,
          item: {
            "@type": "Service",
            "@id": `${serviceUrl}#service`,
            name: service.name,
            serviceType: service.serviceType,
            description: service.description,
            category: service.category,
            url: serviceUrl,
            areaServed: { "@type": "Country", name: "Brasil" },
            provider: { "@id": `${ORIGIN}/#org` },
          },
        };
      }),
    };
    const graph = [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: title,
        description: desc,
        inLanguage: "pt-BR",
        isPartOf: { "@type": "WebSite", "@id": `${ORIGIN}/#website` },
        publisher: { "@id": `${ORIGIN}/#org` },
        mainEntity: { "@id": `${url}#solutions` },
      },
      breadcrumbLd([{ name: "Soluções", path: "/solucoes" }]),
      itemList,
    ];

    return {
      meta: [
        { title },
        { name: "description", content: desc },
        {
          name: "keywords",
          content:
            "soluções digitais, criação de sites institucionais, sites profissionais para empresas, consultoria estratégica, desenvolvimento SaaS, sistemas web, projetos sob medida, 0WEB",
        },
        { name: "robots", content: "index, follow, max-image-preview:large" },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "0WEB" },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:image", content: DEFAULT_OG_IMAGE },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: DEFAULT_OG_IMAGE },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
        },
      ],
    };
  },
  component: SolucoesPage,
});

const pillars = [
  {
    icon: Compass,
    name: "Estratégia",
    description: "Entender o cenário, as prioridades e o resultado que precisa mudar.",
  },
  {
    icon: Cpu,
    name: "Tecnologia",
    description: "Escolher a estrutura, os sistemas e as integrações que fazem sentido.",
  },
  {
    icon: Workflow,
    name: "Execução",
    description: "Transformar o plano em entregas conectadas à operação do negócio.",
  },
];

function SolutionNetwork() {
  return (
    <div
      aria-label="A 0WEB conecta estratégia, tecnologia e execução em torno do objetivo do negócio"
      role="img"
      className="relative mx-auto aspect-[1.08] w-full max-w-[620px] [perspective:1200px]"
    >
      <div className="absolute inset-[8%_5%_7%_6%] rounded-[2.2rem] border border-white/15 bg-white/[0.045] shadow-[0_35px_100px_-45px_rgba(0,0,0,.8)] backdrop-blur-sm [transform:rotateY(-8deg)_rotateX(4deg)]" />
      <div
        className="absolute inset-[8%_5%_7%_6%] rounded-[2.2rem] opacity-25"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,190,255,.22) 1px, transparent 1px), linear-gradient(90deg, rgba(148,190,255,.22) 1px, transparent 1px)",
          backgroundSize: "34px 34px",
          maskImage: "linear-gradient(135deg, black, transparent 82%)",
        }}
      />
      <svg
        aria-hidden="true"
        viewBox="0 0 600 540"
        className="absolute inset-0 h-full w-full overflow-visible"
        fill="none"
      >
        <path d="M300 258 145 132M300 258 455 132M300 258 455 400" stroke="url(#solution-line)" strokeWidth="2" strokeDasharray="5 8" />
        <circle cx="300" cy="258" r="154" stroke="rgba(126,190,255,.18)" strokeWidth="1.2" />
        <circle cx="300" cy="258" r="214" stroke="rgba(126,190,255,.1)" strokeWidth="1" strokeDasharray="3 10" />
        <defs>
          <linearGradient id="solution-line" x1="145" y1="132" x2="455" y2="400" gradientUnits="userSpaceOnUse">
            <stop stopColor="#66B9FF" />
            <stop offset="1" stopColor="#35D5C0" />
          </linearGradient>
        </defs>
      </svg>

      <div className="absolute left-1/2 top-1/2 z-10 flex size-[174px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-[2rem] border border-sky-200/30 bg-[#102b50]/95 text-center shadow-[0_24px_70px_-24px_rgba(0,0,0,.9)]">
        <span className="grid size-11 place-items-center rounded-2xl bg-sky-300 text-[#08203d]">
          <Network className="size-5" />
        </span>
        <span className="mt-3 text-[11px] font-bold uppercase tracking-[.22em] text-sky-200">0WEB</span>
        <strong className="mt-1 max-w-[130px] text-sm leading-snug text-white">Objetivo do negócio</strong>
      </div>

      <div className="absolute left-[2%] top-[12%] z-20 w-[42%] rounded-2xl border border-white/15 bg-[#102542]/95 p-4 shadow-2xl [transform:rotate(-5deg)] sm:p-5">
        <span className="grid size-9 place-items-center rounded-xl bg-sky-300/15 text-sky-200">
          <Compass className="size-4" />
        </span>
        <strong className="mt-3 block text-sm text-white">Estratégia</strong>
        <span className="mt-1 block text-xs text-slate-300">Direção e prioridades</span>
      </div>

      <div className="absolute right-[1%] top-[12%] z-20 w-[42%] rounded-2xl border border-white/15 bg-[#102542]/95 p-4 shadow-2xl [transform:rotate(5deg)] sm:p-5">
        <span className="grid size-9 place-items-center rounded-xl bg-cyan-300/15 text-cyan-200">
          <Cpu className="size-4" />
        </span>
        <strong className="mt-3 block text-sm text-white">Tecnologia</strong>
        <span className="mt-1 block text-xs text-slate-300">Sistemas e integrações</span>
      </div>

      <div className="absolute bottom-[5%] right-[11%] z-20 w-[48%] rounded-2xl border border-emerald-200/20 bg-[#102d3b]/95 p-4 shadow-2xl [transform:rotate(-3deg)] sm:p-5">
        <span className="grid size-9 place-items-center rounded-xl bg-emerald-300/15 text-emerald-200">
          <Workflow className="size-4" />
        </span>
        <strong className="mt-3 block text-sm text-white">Execução conectada</strong>
        <span className="mt-1 block text-xs text-slate-300">Do plano à operação</span>
      </div>

      <div className="absolute right-[17%] top-[48%] size-3 rounded-full bg-cyan-300 shadow-[0_0_26px_8px_rgba(34,211,238,.25)]" />
      <div className="absolute bottom-[22%] left-[13%] size-2 rounded-full bg-sky-300 shadow-[0_0_22px_7px_rgba(96,165,250,.25)]" />
      <div className="absolute left-[48%] top-[4%] size-2 rounded-full bg-emerald-300 shadow-[0_0_20px_6px_rgba(52,211,153,.25)]" />
    </div>
  );
}

function SolucoesPage() {
  const { solutions } = Route.useLoaderData();
  type Solution = (typeof solutions)[number];

  return (
    <div className="min-h-screen overflow-x-clip bg-[#f4f7fb] text-[#102039]">
      <Header />
      <Breadcrumbs items={[{ name: "Soluções", path: "/solucoes" }]} />

      <MotionScope intensity="EXPRESSIVE">
        <main>
          <section className="relative isolate overflow-hidden bg-[#07172e] text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-80"
              style={{
                background:
                  "radial-gradient(ellipse at 76% 42%, rgba(20,116,202,.34), transparent 42%), radial-gradient(ellipse at 18% 0%, rgba(35,92,176,.25), transparent 38%), linear-gradient(120deg, #07172e 0%, #0a1f3b 55%, #092c43 100%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[.16]"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(173,211,255,.16) 1px, transparent 1px), linear-gradient(90deg, rgba(173,211,255,.16) 1px, transparent 1px)",
                backgroundSize: "64px 64px",
                maskImage: "linear-gradient(110deg, transparent 4%, black 58%, transparent 100%)",
              }}
            />
            <div className="pointer-events-none absolute -right-36 top-12 size-[34rem] rounded-full border border-sky-300/10" />
            <div className="pointer-events-none absolute -right-8 top-28 size-[23rem] rounded-full border border-sky-300/10" />

            <div className="relative mx-auto grid max-w-[1440px] items-center gap-6 px-5 pb-20 pt-16 sm:px-8 sm:pb-24 sm:pt-20 lg:min-h-[650px] lg:grid-cols-[.9fr_1.1fr] lg:gap-0 lg:px-12 lg:pt-12">
              <div className="relative z-10 max-w-[690px]">
                <MotionReveal variant="left" delay={50}>
                  <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/20 bg-sky-200/[.08] px-3.5 py-2 text-[11px] font-semibold uppercase tracking-[.18em] text-sky-100">
                    <Sparkles className="size-3.5" />
                    Soluções sob medida · 0WEB
                  </div>
                </MotionReveal>
                <MotionReveal variant="up" delay={130}>
                  <h1 className="mt-7 max-w-[680px] font-display text-[clamp(2.8rem,5.7vw,5.5rem)] font-semibold leading-[.99] tracking-[-.065em] text-white">
                    Você não precisa chegar com a solução pronta.
                  </h1>
                </MotionReveal>
                <MotionReveal variant="up" delay={220}>
                  <p className="mt-7 max-w-[570px] text-base leading-8 text-slate-300 sm:text-lg">
                    Quando o desafio envolve estratégia, tecnologia e execução, a 0WEB ajuda a
                    entender o cenário e construir um caminho sob medida para o seu negócio.
                  </p>
                </MotionReveal>
                <MotionReveal variant="up" delay={300}>
                  <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <FunnelCTAButton
                      intent={{
                        purpose: "diagnosis",
                        source: "solucoes_hero_cta",
                        pagePath: "/solucoes",
                        placement: "hero",
                      }}
                      label="Quero entender o melhor caminho"
                      location="solucoes_hero_cta"
                      className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#35b8f4] px-6 py-3.5 text-sm font-bold text-[#06203a] shadow-[0_16px_42px_-18px_rgba(53,184,244,.85)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#6acbfa] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-200"
                    />
                    <Link
                      to="/servicos"
                      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-white/50 hover:bg-white/[.07]"
                    >
                      Já sei o que procuro <ArrowUpRight className="size-4" />
                    </Link>
                  </div>
                </MotionReveal>
                <MotionReveal variant="fade" delay={380}>
                  <div className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/15 pt-5 text-xs font-medium text-slate-400">
                    <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-sky-300" /> Estratégia</span>
                    <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-cyan-300" /> Tecnologia</span>
                    <span className="inline-flex items-center gap-2"><span className="size-1.5 rounded-full bg-emerald-300" /> Execução</span>
                  </div>
                </MotionReveal>
              </div>

              <MotionReveal variant="scale" delay={160} className="relative z-0 -mx-2 sm:mx-0">
                <SolutionNetwork />
              </MotionReveal>
            </div>
            <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-sky-300/40 to-transparent" />
          </section>

          <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-20">
              <MotionReveal variant="right" className="max-w-xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#1677bd]">
                  <span className="h-px w-8 bg-[#1677bd]" />
                  O ponto de partida
                </span>
                <h2 className="mt-5 font-display text-3xl font-semibold leading-[1.08] tracking-[-.045em] text-[#102039] sm:text-5xl">
                  Primeiro entendemos o que precisa mudar.
                </h2>
                <p className="mt-6 text-base leading-8 text-slate-600">
                  Nem todo desafio se resolve com uma ferramenta isolada. Às vezes, a resposta
                  está em combinar direção, desenvolvimento e operação — na medida certa para
                  o momento da empresa.
                </p>
                <Link
                  to="/portfolio"
                  className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#126eb4] transition-colors hover:text-[#084b82]"
                >
                  Veja como projetos ganham forma <ArrowUpRight className="size-4" />
                </Link>
              </MotionReveal>

              <div className="grid gap-3 sm:grid-cols-3">
                {pillars.map((pillar, index) => {
                  const Icon = pillar.icon;
                  return (
                    <MotionReveal key={pillar.name} variant={index === 1 ? "up" : "scale"} delay={index * 90}>
                      <article className="group h-full border-t-2 border-[#d9e7f4] bg-[#f6f9fc] px-5 pb-6 pt-5 transition-colors duration-300 hover:border-[#1598df] hover:bg-[#eff7fd] sm:px-6">
                        <span className="grid size-11 place-items-center rounded-2xl bg-[#e3f1fb] text-[#126eb4] transition-transform duration-300 group-hover:-translate-y-1">
                          <Icon className="size-5" />
                        </span>
                        <h3 className="mt-7 font-display text-xl font-semibold tracking-tight text-[#102039]">{pillar.name}</h3>
                        <p className="mt-3 text-sm leading-6 text-slate-600">{pillar.description}</p>
                      </article>
                    </MotionReveal>
                  );
                })}
              </div>
            </div>
          </section>

          <section aria-labelledby="solutions-sites-title" className="relative isolate overflow-hidden bg-[#eef5fb] px-5 py-16 sm:px-8 sm:py-24" id="criacao-de-sites">
            <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-[28rem] rounded-full border border-sky-300/30" />
            <div className="relative mx-auto grid max-w-7xl items-start gap-10 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
              <MotionReveal variant="left">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#126eb4]">
                  <span className="h-px w-8 bg-[#126eb4]" /> Presença digital e aquisição
                </span>
                <h2 id="solutions-sites-title" className="mt-5 max-w-2xl font-display text-3xl font-semibold leading-[1.08] tracking-[-.045em] text-[#102039] sm:text-5xl">
                  Criação de sites que vendem
                </h2>
                <p className="mt-6 max-w-2xl text-base leading-8 text-slate-700">
                  A 0WEB desenvolve sites institucionais com foco em performance e resultados.
                  Para empresas que precisam de uma presença digital robusta, criamos uma estrutura
                  que apresenta seus serviços, traduz a identidade da marca e facilita a aquisição
                  de clientes. Do conteúdo ao formulário, cada etapa é pensada para transformar
                  interesse em oportunidades de negócio.
                </p>
                <p className="mt-4 max-w-2xl text-base leading-8 text-slate-700">
                  Um site profissional precisa carregar rápido no celular, organizar informações
                  com clareza e oferecer caminhos de contato simples. Trabalhamos SEO técnico,
                  conteúdo relevante e páginas interligadas para ampliar a visibilidade nas buscas,
                  sem prometer posições garantidas. No projeto avulso de criação de sites, a entrega
                  é prevista em até 15 dias conforme briefing completo e escopo combinado.
                  Atendemos empresas de todo o Brasil, de forma remota.
                </p>
                <div className="mt-7 flex flex-col flex-wrap gap-3 sm:flex-row">
                  <Link to="/servicos/$slug" params={{ slug: "criacao-de-sites" }} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#102d50] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#175a89] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#126eb4]">
                    Conhecer criação de sites <ArrowRight aria-hidden="true" className="size-4" />
                  </Link>
                  <Link to="/criacao-de-site-institucional" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#b2cce5] px-6 py-3 text-sm font-bold text-[#102d50] hover:border-[#126eb4]">
                    Sites institucionais por região <ArrowUpRight aria-hidden="true" className="size-4" />
                  </Link>
                </div>
              </MotionReveal>
              <MotionReveal variant="up" delay={120} className="border-t-2 border-[#83b8df] bg-white p-6 sm:p-8">
                <h3 className="font-display text-2xl font-semibold tracking-tight text-[#102039]">Um ativo digital feito para crescer</h3>
                <ul className="mt-5 space-y-4 text-sm leading-7 text-slate-700">
                  {[
                    "Design responsivo e identidade visual definida para a marca.",
                    "Arquitetura de conteúdo e SEO para os serviços e cidades relevantes.",
                    "Jornada de conversão com chamadas claras e funil de contato.",
                    "Portfólio, provas reais e indicadores de performance conforme o escopo.",
                  ].map((item) => (
                    <li className="flex items-start gap-3" key={item}>
                      <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-[#126eb4]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/portfolio" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#126eb4] hover:text-[#084b82]">
                  Explorar projetos reais <ArrowUpRight aria-hidden="true" className="size-4" />
                </Link>
              </MotionReveal>
            </div>
          </section>

          <section aria-labelledby="solutions-geo-title" className="bg-[#0a1b31] px-5 py-12 text-white sm:px-8 sm:py-16" data-geo-crosslink="solutions-hub">
            <div className="mx-auto flex max-w-7xl flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-3xl">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-cyan-200"><Sparkles className="size-4" /> Visibilidade nas buscas com IA</span>
                <h2 id="solutions-geo-title" className="mt-3 font-display text-3xl font-semibold tracking-[-.04em] sm:text-4xl">GEO Intelligence 360°</h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">Uma frente especializada que conecta estratégia, perguntas do mercado, conteúdo e referências públicas para organizar a presença da sua empresa nas experiências de busca com inteligência artificial.</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <a href={geoCampaignHref("solutions-hub")} className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-bold text-slate-950 hover:bg-cyan-100">Conhecer estratégia</a>
                <a href={geoFunnelHref("solutions-hub")} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-200 hover:text-cyan-100">Preencher briefing</a>
                <Link to="/servicos/categoria/$slug" params={{ slug: "seo" }} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 px-4 py-3 text-sm font-semibold text-white hover:border-white/50">SEO e Conteúdo</Link>
              </div>
            </div>
          </section>

          <section id="possibilidades" className="scroll-mt-24 bg-[#edf3f8] px-5 py-20 sm:px-8 sm:py-28">
            <div className="mx-auto max-w-7xl">
              <div className="mb-12 grid gap-6 lg:grid-cols-[1fr_.65fr] lg:items-end">
                <MotionReveal variant="left">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-[#1677bd]">
                    <Layers3 className="size-4" />
                    Possibilidades
                  </span>
                  <h2 className="mt-4 max-w-3xl font-display text-3xl font-semibold leading-[1.08] tracking-[-.05em] text-[#102039] sm:text-5xl">
                    Projetos diferentes pedem caminhos diferentes.
                  </h2>
                </MotionReveal>
                <MotionReveal variant="right">
                  <p className="max-w-xl text-base leading-7 text-slate-600 lg:justify-self-end">
                    Conheça algumas frentes consultivas da 0WEB. Cada uma tem uma página própria
                    com mais detalhes e um próximo passo direcionado.
                  </p>
                </MotionReveal>
              </div>

              {solutions.length === 0 ? (
                <div className="border border-dashed border-slate-300 bg-white/70 px-6 py-16 text-center">
                  <p className="font-display text-xl font-semibold text-[#102039]">Estamos organizando novas possibilidades.</p>
                  <p className="mt-2 text-sm text-slate-600">Enquanto isso, explore o catálogo completo de serviços.</p>
                  <Link to="/servicos" className="mt-5 inline-flex items-center gap-2 font-semibold text-[#126eb4]">
                    Ver serviços <ArrowRight className="size-4" />
                  </Link>
                </div>
              ) : (
                <div className="space-y-5">
                  {solutions.map((service: Solution, index: number) => {
                    const reverse = index % 2 === 1;
                    const problems = service.problems?.slice(0, 2) ?? [];
                    const benefits = service.benefits?.slice(0, 2) ?? [];
                    return (
                      <MotionReveal
                        key={service.slug}
                        variant={reverse ? "left" : "right"}
                        delay={Math.min(index * 70, 210)}
                      >
                        <article
                          className="group grid overflow-hidden border border-[#dce6ef] bg-white shadow-[0_18px_50px_-38px_rgba(12,40,72,.45)] transition-shadow duration-300 hover:shadow-[0_28px_65px_-38px_rgba(12,40,72,.5)] lg:grid-cols-2"
                        >
                        <div className={`relative min-h-[250px] overflow-hidden bg-[#dceaf5] sm:min-h-[340px] ${reverse ? "lg:order-2" : ""}`}>
                          <Link
                            to="/servicos/$slug"
                            params={{ slug: service.slug }}
                            aria-label={`Conhecer ${service.name}`}
                            className="absolute inset-0 z-10 rounded-none focus-visible:outline focus-visible:outline-4 focus-visible:outline-inset focus-visible:outline-[#168bd0]"
                          />
                          {service.imageUrl ? (
                            <img
                              src={service.imageUrl}
                              alt={service.imageAlt ?? service.name}
                              width={1200}
                              height={800}
                              loading="lazy"
                              decoding="async"
                              className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.035]"
                            />
                          ) : (
                            <ServiceImageFallback slug={service.slug} name={service.name} category={service.category} className="absolute inset-0 h-full w-full" />
                          )}
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06182d]/75 via-transparent to-transparent" />
                          <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white sm:bottom-7 sm:left-7 sm:right-7">
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-[.18em] text-sky-100">{service.category}</span>
                              <p className="mt-1 text-lg font-semibold leading-tight sm:text-2xl">{service.name}</p>
                            </div>
                            <span className="grid size-11 shrink-0 place-items-center rounded-full border border-white/35 bg-white/10 backdrop-blur-md transition-transform duration-300 group-hover:translate-x-1">
                              <ArrowUpRight className="size-5" />
                            </span>
                          </div>
                        </div>

                        <div className="flex flex-col justify-center p-6 sm:p-9 lg:p-11">
                          <span className="inline-flex w-fit items-center gap-2 rounded-full bg-[#eaf4fb] px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.14em] text-[#126eb4]">
                            <Sparkles className="size-3" />
                            Caminho consultivo
                          </span>
                          <h3 className="mt-5 font-display text-2xl font-semibold leading-tight tracking-[-.04em] text-[#102039] sm:text-3xl">
                            {service.name}
                          </h3>
                          <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">{service.description}</p>

                          {problems.length > 0 || benefits.length > 0 ? (
                            <div className="mt-6 grid gap-5 sm:grid-cols-2">
                              {problems.length > 0 ? (
                                <div>
                                  <h4 className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-500">Quando faz sentido</h4>
                                  <ul className="mt-3 space-y-2">
                                    {problems.map((problem) => (
                                      <li key={problem} className="flex gap-2 text-xs leading-5 text-slate-600">
                                        <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[#168bd0]" />
                                        {problem}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ) : null}
                              {benefits.length > 0 ? (
                                <div>
                                  <h4 className="text-[10px] font-bold uppercase tracking-[.14em] text-slate-500">O que pode entregar</h4>
                                  <ul className="mt-3 space-y-2">
                                    {benefits.map((benefit) => (
                                      <li key={benefit} className="flex gap-2 text-xs leading-5 text-slate-600">
                                        <Check className="mt-0.5 size-3.5 shrink-0 text-emerald-600" />
                                        {benefit}
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ) : null}
                            </div>
                          ) : null}

                          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200 pt-5">
                            <Link
                              to="/servicos/$slug"
                              params={{ slug: service.slug }}
                              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-[#126eb4] transition-colors hover:text-[#084b82]"
                            >
                              Conhecer esta solução <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                            </Link>
                            <ServiceCTA
                              serviceSlug={service.slug}
                              funnels={service.funnels}
                              location="detail"
                              label="Falar sobre o projeto"
                              className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-slate-600 transition-colors hover:text-[#126eb4]"
                              showArrow
                            />
                          </div>
                        </div>
                        </article>
                      </MotionReveal>
                    );
                  })}
                </div>
              )}
            </div>
          </section>

          <section className="relative isolate overflow-hidden bg-[#07172e] px-5 py-20 text-white sm:px-8 sm:py-28">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-40 size-[34rem] rounded-full border border-sky-300/10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-4 -top-24 size-[23rem] rounded-full border border-sky-300/10"
            />
            <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.8fr_1.2fr] lg:items-center">
              <MotionReveal variant="right">
                <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-sky-200">
                  <Network className="size-4" />
                  Um caminho claro
                </span>
                <h2 className="mt-5 max-w-xl font-display text-3xl font-semibold leading-[1.08] tracking-[-.05em] sm:text-5xl">
                  A melhor solução começa com as perguntas certas.
                </h2>
                <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
                  Você pode chegar com uma ideia, um processo que precisa melhorar ou apenas
                  a percepção de que algo precisa mudar. O primeiro passo é organizar esse contexto.
                </p>
              </MotionReveal>

              <div className="relative grid gap-3 sm:grid-cols-3">
                {[
                  { title: "O cenário", text: "O que existe hoje e onde estão os obstáculos." },
                  { title: "A prioridade", text: "O que precisa mudar primeiro e por quê." },
                  { title: "O próximo passo", text: "Qual caminho faz sentido explorar agora." },
                ].map((item, index) => (
                  <MotionReveal key={item.title} variant={index === 1 ? "up" : "scale"} delay={index * 100}>
                    <div className="relative h-full border border-white/15 bg-white/[.045] p-5 backdrop-blur-sm sm:p-6">
                      <span className="mb-6 block h-1 w-10 bg-gradient-to-r from-sky-300 to-emerald-300" />
                      <h3 className="font-display text-lg font-semibold text-white">{item.title}</h3>
                      <p className="mt-3 text-sm leading-6 text-slate-300">{item.text}</p>
                    </div>
                  </MotionReveal>
                ))}
              </div>
            </div>
          </section>

          <section className="bg-white px-5 py-16 sm:px-8 sm:py-20">
            <div className="mx-auto flex max-w-7xl flex-col gap-7 border-b border-slate-200 pb-12 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-[.16em] text-[#1677bd]">Você já sabe o que precisa?</span>
                <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-.04em] text-[#102039] sm:text-3xl">
                  Vá direto ao serviço que procura.
                </h2>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
                  Se sua necessidade já está definida, o catálogo reúne as especialidades e suas páginas próprias.
                </p>
              </div>
              <Link
                to="/servicos"
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 rounded-full bg-[#0e6eaf] px-6 py-3 text-sm font-bold text-white transition duration-200 hover:-translate-y-0.5 hover:bg-[#09578e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168bd0]"
              >
                Explorar catálogo <ArrowRight className="size-4" />
              </Link>
            </div>
          </section>

          <section className="relative overflow-hidden bg-[#e8f2fa] px-5 py-20 sm:px-8 sm:py-28">
            <div className="absolute -left-20 top-0 size-72 rounded-full bg-sky-200/50 blur-3xl" />
            <div className="relative mx-auto max-w-4xl text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#bdd8ec] bg-white/70 px-3.5 py-2 text-[11px] font-bold uppercase tracking-[.16em] text-[#126eb4]">
                <Sparkles className="size-3.5" />
                Comece pelo seu desafio
              </span>
              <h2 className="mt-6 font-display text-3xl font-semibold leading-[1.08] tracking-[-.05em] text-[#102039] sm:text-5xl">
                Conte o que precisa mudar. A gente ajuda a desenhar o caminho.
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-slate-600">
                Não é necessário chegar com escopo técnico ou pacote escolhido. Começamos pelo contexto do seu negócio.
              </p>
              <FunnelCTAButton
                intent={{
                  purpose: "diagnosis",
                  source: "solucoes_footer_cta",
                  pagePath: "/solucoes",
                  placement: "footer",
                }}
                label="Conversar sobre meu projeto"
                location="solucoes_footer_cta"
                className="mt-8 inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#0e6eaf] px-7 py-3.5 text-sm font-bold text-white shadow-[0_18px_42px_-20px_rgba(14,110,175,.7)] transition duration-200 hover:-translate-y-0.5 hover:bg-[#09578e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#168bd0]"
              />
            </div>
          </section>
        </main>
      </MotionScope>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
