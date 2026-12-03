import { createFileRoute, Link } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { FloatingFunnelCTA } from "@/components/funnel/FloatingFunnelCTA";
import { ArrowRight } from "lucide-react";
import { authorityApplications, AUTHORITY_FAQ } from "@/lib/portfolio-authority";
import { getPortfolioRuntimeOverrides } from "@/lib/portfolio-runtime.functions";
import {
  SITE_URL,
  breadcrumbNode,
  graph,
  itemListNode,
  organizationNode,
} from "@/lib/portfolio-seo";

const URL = `${SITE_URL}/cases`;
const TITLE = "Aplicações de presença digital · Projetos e exemplos · 0WEB";
const DESC =
  "Entenda como presença digital, catálogo, agendamento, pedido assistido e atendimento contextual são aplicados em projetos do portfólio 0WEB.";
const TRAIL = [{ name: "Cases e aplicações", path: "/cases" }];

export const Route = createFileRoute("/cases/")({
  loader: async () => {
    const states = Object.fromEntries(
      await Promise.all(
        authorityApplications().map(
          async ({ slug }) =>
            [
              slug,
              await getPortfolioRuntimeOverrides({ data: { slug } }).catch(() => null),
            ] as const,
        ),
      ),
    );
    // Only the whitelisted, public editorial fields are serialized to the client.
    return { applications: authorityApplications(undefined, states) };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          organizationNode(),
          {
            "@type": "CollectionPage",
            "@id": `${URL}#page`,
            url: URL,
            name: TITLE,
            description: DESC,
            inLanguage: "pt-BR",
            publisher: { "@id": `${SITE_URL}/#organization` },
            mainEntity: { "@id": `${URL}#aplicacoes` },
          },
          itemListNode(
            `${URL}#aplicacoes`,
            "Aplicações de presença digital",
            (loaderData?.applications ?? []).map((item) => ({
              url: `${SITE_URL}/portfolio/${item.slug}`,
              name: item.projectName,
            })),
          ),
          breadcrumbNode([{ name: "Início", path: "/" }, ...TRAIL]),
        ]),
      },
    ],
  }),
  component: CasesPage,
});

function CasesPage() {
  const { applications } = Route.useLoaderData();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="mx-auto max-w-6xl px-5 lg:px-8 pb-20">
        <Breadcrumbs items={TRAIL} />
        <header className="max-w-3xl pt-8 pb-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Conhecimento aplicado
          </p>
          <h1 className="mt-3 font-display text-3xl font-bold tracking-tight sm:text-5xl">
            Presença digital na prática
          </h1>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">{DESC}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
            As referências abaixo mostram como uma solução pode atender a uma necessidade de
            negócio. São páginas do portfólio, inclusive demonstrações, não provas de contratação,
            faturamento ou ranking.
          </p>
          <nav aria-label="Formas de explorar" className="mt-6 flex flex-wrap gap-3 text-sm">
            <Link
              to="/portfolio"
              className="rounded-xl border border-border px-4 py-3 font-medium hover:border-primary focus-visible:outline-primary"
            >
              Ver portfólio
            </Link>
            <Link
              to="/portfolio-em"
              className="rounded-xl border border-border px-4 py-3 font-medium hover:border-primary focus-visible:outline-primary"
            >
              Por cidade e bairro
            </Link>
            <Link
              to="/sites"
              className="rounded-xl border border-border px-4 py-3 font-medium hover:border-primary focus-visible:outline-primary"
            >
              Por segmento
            </Link>
          </nav>
        </header>
        <section id="aplicacoes" aria-labelledby="aplicacoes-title">
          <h2 id="aplicacoes-title" className="text-2xl font-bold">
            O que cada solução faz
          </h2>
          <ul className="mt-5 grid gap-5 md:grid-cols-2">
            {applications.map((item) => (
              <li
                key={item.id}
                className="min-w-0 rounded-2xl border border-border bg-card p-5 sm:p-7"
              >
                <article aria-labelledby={`${item.id}-title`} className="h-full flex flex-col">
                  <h3 id={`${item.id}-title`} className="text-xl font-bold">
                    {item.title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{item.explanation}</p>
                  <dl className="mt-5 space-y-2 border-t border-border pt-4 text-sm">
                    <div>
                      <dt className="font-semibold">Exemplo no portfólio</dt>
                      <dd className="mt-1">{item.projectName}</dd>
                    </div>
                    {item.locality && (
                      <div>
                        <dt className="font-semibold">Localidade registrada</dt>
                        <dd className="mt-1">{item.locality}</dd>
                      </div>
                    )}
                    {item.segment && (
                      <div>
                        <dt className="font-semibold">Segmento registrado</dt>
                        <dd className="mt-1 capitalize">{item.segment}</dd>
                      </div>
                    )}
                    {item.projectSubtitle && (
                      <div>
                        <dt className="font-semibold">Atividade apresentada</dt>
                        <dd className="mt-1">{item.projectSubtitle}</dd>
                      </div>
                    )}
                    <div>
                      <dt className="font-semibold">Aplicação documentada</dt>
                      <dd className="mt-1">{item.evidence}</dd>
                    </div>
                    <div>
                      <dt className="font-semibold">Natureza da referência</dt>
                      <dd className="mt-1">
                        {item.demonstration
                          ? "Demonstração de projeto"
                          : "Referência de portfólio; contratação não inferida"}
                      </dd>
                    </div>
                  </dl>
                  <Link
                    to="/portfolio/$slug"
                    params={{ slug: item.slug }}
                    className="mt-auto pt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary underline-offset-4 hover:underline focus-visible:outline-primary"
                  >
                    Conhecer {item.projectName}{" "}
                    <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" />
                  </Link>
                </article>
              </li>
            ))}
          </ul>
          {!applications.length && (
            <p className="mt-4 text-muted-foreground">
              Os exemplos públicos estão temporariamente indisponíveis. Consulte o portfólio.
            </p>
          )}
        </section>
        <section aria-labelledby="duvidas-aplicacoes" className="mt-12 max-w-3xl">
          <h2 id="duvidas-aplicacoes" className="text-2xl font-bold">
            Perguntas sobre projetos e soluções
          </h2>
          <div className="mt-5 space-y-5">
            {AUTHORITY_FAQ.map(({ q, a }) => (
              <article key={q}>
                <h3 className="font-semibold">{q}</h3>
                <p className="mt-2 leading-relaxed text-muted-foreground">{a}</p>
              </article>
            ))}
          </div>
          <p className="mt-7 text-sm">
            <Link to="/sites-robustos" className="text-primary underline underline-offset-4">
              Leia o guia de criação de sites robustos
            </Link>{" "}
            para avaliar as etapas técnicas de um projeto.
          </p>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <FloatingFunnelCTA location="cases_page" />
    </div>
  );
}
