import { SegmentShowcase } from "@/components/segments/SegmentShowcase";
import { parseCampaignSearch } from "@/lib/site-config";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { graph, breadcrumbNode } from "@/lib/portfolio-seo";
import { Footer } from "@/components/site/Footer";
import { VERTICAL_LIST } from "./sites.$vertical";
import { absUrl } from "@/lib/seo";
import { carryCampaign } from "@/lib/site-profissional/segment-portal";

const TITLE = "Sites por segmento · Soluções por nicho · 0WEB";
const DESC =
  "Sites profissionais para restaurantes, advocacia, clínicas, imobiliárias, oficinas, lojas, comércios e prestadores de serviço. Soluções por segmento com SEO local incluso.";
const URL = absUrl("/sites");

export const Route = createFileRoute("/sites/")({
  validateSearch: parseCampaignSearch,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "robots", content: "index,follow" },
      { name: "description", content: DESC },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:url", content: URL },
    ],
    links: [{ rel: "canonical", href: URL }],
    scripts: [
      {
        type: "application/ld+json",
        children: graph([
          breadcrumbNode([
            { name: "Início", path: "/" },
            { name: "Sites por segmento", path: "/sites" },
          ]),
        ]),
      },
    ],
  }),
  component: SitesIndex,
});

function SitesIndex() {
  const search = Route.useSearch();
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-page-tight">
        <SegmentShowcase search={search} />
        <Breadcrumbs compact items={[{ name: "Sites por segmento", path: "/sites" }]} />
        <section className="pt-8 pb-12">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">
              Sites por segmento
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold leading-tight">
              Site sob medida para o seu segmento
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-3xl">
              Cada nicho tem suas particularidades. Escolha seu segmento para conhecer abordagens de
              presença digital. O escopo e as integrações dependem da necessidade do negócio.
            </p>
          </div>
        </section>

        <section aria-labelledby="segmentos-title" className="pb-10">
          <h2 id="segmentos-title" className="mx-auto max-w-5xl scroll-mt-28 px-5 pb-6 text-2xl font-bold lg:px-8">
            Explore as soluções por segmento
          </h2>
          <div className="mx-auto max-w-5xl px-5 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {VERTICAL_LIST.map((v) => (
              <Link
                key={v.slug}
                to="/sites/$vertical"
                params={{ vertical: v.slug }}
                search={search}
                className="group rounded-2xl border border-border bg-card p-6 hover:border-primary hover:shadow-elegant transition"
              >
                <h3 className="text-lg font-bold">{v.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{v.subheadline}</p>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                  Ver soluções{" "}
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section
          aria-labelledby="explorar-solucao"
          className="mx-auto max-w-5xl px-5 lg:px-8 pb-20"
        >
          <h2 id="explorar-solucao" className="text-2xl font-bold">
            Compare aplicações e projetos
          </h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            O segmento ajuda a definir a linguagem e a necessidade determina a solução. Conheça
            exemplos de vitrines, solicitações de agendamento, cardápios e atendimento contextual,
            sem confundir demonstrações com resultados de clientes.
          </p>
          <ul className="mt-5 flex flex-wrap gap-4 text-sm">
            <li>
              <a href={carryCampaign("/cases", search)} className="font-semibold text-primary underline underline-offset-4">
                Aplicações de presença digital
              </a>
            </li>
            <li>
              <a
                href={carryCampaign("/portfolio-em", search)}
                className="font-semibold text-primary underline underline-offset-4"
              >
                Projetos por cidade e bairro
              </a>
            </li>
            <li>
              <a
                href={carryCampaign("/portfolio", search)}
                className="font-semibold text-primary underline underline-offset-4"
              >
                Portfólio completo
              </a>
            </li>
          </ul>
        </section>
      </main>
      <Footer />
    </div>
  );
}
