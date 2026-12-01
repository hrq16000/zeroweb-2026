import { createFileRoute, Link } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { lazy, Suspense } from "react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { MotionChoreo, MotionScope } from "@/components/motion";
import {
  HomeFinalCTAV2,
  HomeHeroV2,
  HomePositioningV2,
  HomeProcessV2,
} from "@/components/site/HomeExperienceV2";
import { getPageSections } from "@/lib/site-sections.functions";
import { servicesNavQuery } from "@/lib/services-nav-query";

const FeaturedServices = lazy(() =>
  import("@/components/site/FeaturedServices").then((m) => ({ default: m.FeaturedServices })),
);
const ProjetosNoAr = lazy(() =>
  import("@/components/site/ProjetosNoAr").then((m) => ({ default: m.ProjetosNoAr })),
);
const WhatsAppFloat = lazy(() =>
  import("@/components/site/WhatsAppFloat").then((m) => ({ default: m.WhatsAppFloat })),
);
const ConsentBanner = lazy(() =>
  import("@/components/site/ConsentBanner").then((m) => ({ default: m.ConsentBanner })),
);
const ScrollTracker = lazy(() =>
  import("@/components/site/ScrollTracker").then((m) => ({ default: m.ScrollTracker })),
);

const Skel = ({ h = "h-64" }: { h?: string }) => (
  <div className={`${h} w-full animate-pulse bg-muted/30`} aria-hidden="true" />
);

const homeSectionsQuery = queryOptions({
  queryKey: ["site-sections", "home"],
  queryFn: () => getPageSections({ data: { page: "home" } }),
  staleTime: 60_000,
});

const TITLE = "0WEB · Criação de Sites, IA e Marketing Digital";
const DESC =
  "Criamos sites, automações, sistemas e estratégias digitais que atraem clientes, aumentam vendas e transformam empresas em máquinas de crescimento.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "criação de sites, desenvolvimento web, landing pages, lojas virtuais, SEO, marketing digital, automação, IA, chatbot, SaaS, hospedagem, tráfego pago",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://0web.com.br/" },
      { property: "og:site_name", content: "0WEB" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: "https://0web.com.br/og-default.jpg" },
      {
        property: "og:image:alt",
        content: "0WEB — Sites otimizados para anúncios, IA e marketing digital",
      },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "article:section", content: "Home · Serviços · Portfólio · Processo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: "https://0web.com.br/og-default.jpg" },
      {
        name: "twitter:image:alt",
        content: "0WEB — Sites otimizados para anúncios, IA e marketing digital",
      },
    ],
    links: [{ rel: "canonical", href: "https://0web.com.br/" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://0web.com.br/#org",
              name: "0WEB",
              url: "https://0web.com.br",
              logo: "https://0web.com.br/favicon.ico",
              slogan: "Tecnologia que gera crescimento",
              taxID: "41.723.708/0001-58",
              foundingDate: "2006",
              sameAs: [],
            },
            {
              "@type": "WebSite",
              "@id": "https://0web.com.br/#website",
              name: "0WEB",
              url: "https://0web.com.br",
              inLanguage: "pt-BR",
              publisher: { "@id": "https://0web.com.br/#org" },
              potentialAction: [
                {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: "https://0web.com.br/portfolio?q={search_term_string}",
                  },
                  "query-input": "required name=search_term_string",
                },
                {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: "https://0web.com.br/servicos?q={search_term_string}",
                  },
                  "query-input": "required name=search_term_string",
                },
              ],
            },
            {
              "@type": "ItemList",
              "@id": "https://0web.com.br/#home-paths",
              name: "Principais caminhos da 0WEB",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Serviços e soluções digitais",
                  url: "https://0web.com.br/servicos",
                },
                {
                  "@type": "ListItem",
                  position: 2,
                  name: "Projetos publicados",
                  url: "https://0web.com.br/portfolio",
                },
              ],
            },
            {
              "@type": "WebPage",
              "@id": "https://0web.com.br/#webpage",
              url: "https://0web.com.br/",
              name: TITLE,
              description: DESC,
              isPartOf: { "@id": "https://0web.com.br/#website" },
              inLanguage: "pt-BR",
            },
            {
              "@type": "FAQPage",
              "@id": "https://0web.com.br/#contact-faq",
              mainEntity: [
                {
                  "@type": "Question",
                  name: "Como falar com a 0WEB pelo WhatsApp?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "O atendimento comercial começa pelo funil da 0WEB. Ele registra o contexto da solicitação e, quando aplicável, direciona para o WhatsApp correto.",
                  },
                },
                {
                  "@type": "Question",
                  name: "Preciso escolher o serviço antes de falar com a 0WEB?",
                  acceptedAnswer: {
                    "@type": "Answer",
                    text: "Não. O funil comercial começa pelo objetivo do projeto e ajuda a organizar a necessidade antes da definição técnica.",
                  },
                },
              ],
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                {
                  "@type": "ListItem",
                  position: 1,
                  name: "Início",
                  item: "https://0web.com.br/",
                },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: Index,
  loader: async ({ context }) => {
    await Promise.allSettled([
      context.queryClient.ensureQueryData(homeSectionsQuery),
      context.queryClient.ensureQueryData(servicesNavQuery),
    ]);
  },
});

function Index() {
  const { data } = useSuspenseQuery(homeSectionsQuery);
  const on = (key: string) => data.map[key] !== false;

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Suspense fallback={null}>
        <ScrollTracker />
      </Suspense>
      <Header />

      <MotionScope intensity="BALANCED">
        <main>
          {on("hero") ? (
            <MotionChoreo surface="root-editorial" role="hero">
              <HomeHeroV2 />
            </MotionChoreo>
          ) : null}

          <section aria-labelledby="pwe-home-link-title" className="mx-auto max-w-7xl px-5 pb-8 lg:px-8">
            <Link
              to="/presenca-web-essencial"
              className="group flex flex-col gap-4 rounded-2xl border border-border bg-card p-5 transition hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-elegant sm:flex-row sm:items-center sm:justify-between sm:p-7"
            >
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Pacote de entrada</p>
                <h2 id="pwe-home-link-title" className="mt-2 text-xl font-bold sm:text-2xl">Presença Web Essencial</h2>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                  Site, hospedagem, manutenção mensal, conteúdo para Instagram e impulsionamento em uma oferta.
                </p>
              </div>
              <span className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition group-hover:opacity-90">
                Conhecer o pacote <span aria-hidden="true">→</span>
              </span>
            </Link>
          </section>

          {on("solutions") ? (
            <MotionChoreo surface="root-editorial" role="answer">
              <HomePositioningV2 />
            </MotionChoreo>
          ) : null}

          {on("featured_services") ? (
            <MotionChoreo surface="root-editorial" role="offer">
              <Suspense key="featured-services-v2" fallback={<Skel />}>
                <FeaturedServices
                  title="Serviços para contratar"
                  subtitle="Uma seleção da loja 0WEB com produtos digitais de escopo claro. O catálogo completo fica em /servicos."
                  limit={4}
                />
              </Suspense>
            </MotionChoreo>
          ) : null}

          {on("projetos_no_ar") ? (
            <MotionChoreo surface="root-editorial" role="showcase">
              <Suspense key="projects-v2" fallback={<Skel />}>
                <ProjetosNoAr />
              </Suspense>
            </MotionChoreo>
          ) : null}

          {on("process") ? (
            <MotionChoreo surface="root-editorial" role="signal">
              <HomeProcessV2 />
            </MotionChoreo>
          ) : null}

          {on("cta") ? (
            <MotionChoreo surface="root-editorial" role="closing">
              <HomeFinalCTAV2 />
            </MotionChoreo>
          ) : null}
        </main>
      </MotionScope>

      <Footer />
      <Suspense fallback={null}>
        <WhatsAppFloat />
        <ConsentBanner />
      </Suspense>
    </div>
  );
}
