/** Vitrine editorial determinística: SSR e hidratação usam a mesma seleção. */
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ExternalLink } from "lucide-react";
import portfolioCatalog from "@/config/portfolio-catalog.json";
import { PortfolioCover } from "@/components/portfolio/PortfolioCover";
import { HOME_SHOWCASE_SIZE, homeProjectPage, orderHomeProjects, type HomeProject } from "@/lib/home-project-selection";

const LIVE = orderHomeProjects(portfolioCatalog as HomeProject[]);
const PAGE_COUNT = Math.ceil(LIVE.length / HOME_SHOWCASE_SIZE);

export function ProjetosNoAr() {
  const [page, setPage] = useState(0);
  const items = homeProjectPage(LIVE, page);

  if (items.length === 0) return null;

  return (
    <section className="py-16 lg:py-24 bg-muted/20" aria-labelledby="projetos-no-ar-title">
      <div className="max-w-6xl mx-auto px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-primary">Projetos no ar</p>
            <h2 id="projetos-no-ar-title" className="mt-2 text-3xl lg:text-4xl font-display font-bold">
              Projetos publicados que você pode visitar agora
            </h2>
            <p className="mt-3 text-muted-foreground max-w-2xl">
              Explore uma seleção de projetos apresentados pela 0WEB. Abra os exemplos e veja
              diferentes aplicações de presença digital; a seleção não presume contratação comercial.
            </p>
          </div>
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            Ver todos os projetos <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <ul id="home-project-selection" className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.slug}>
              <Link
                to="/portfolio/$slug"
                params={{ slug: item.slug }}
                className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-card transition-colors hover:border-primary"
              >
                <PortfolioCover
                  clientKey={item.clientKey}
                  slug={item.slug}
                  title={item.title}
                  image={item.image}
                  fallbackImage={item.fallbackImage}
                  sizes="(min-width: 1024px) 340px, (min-width: 640px) 50vw, 100vw"
                  className="h-40 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-semibold">{item.title}</h3>
                  {item.subtitle ? (
                    <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{item.subtitle}</p>
                  ) : null}
                  <p className="mt-auto pt-4 text-xs text-muted-foreground">
                    {item.location ?? [item.city, item.state].filter(Boolean).join(" — ")}
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    Abrir site <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
        {PAGE_COUNT > 1 ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              aria-controls="home-project-selection"
              onClick={() => setPage((current) => (current + 1) % PAGE_COUNT)}
              className="min-h-11 rounded-lg border border-primary px-4 py-2 text-sm font-semibold text-primary hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
            >
              {page + 1 === PAGE_COUNT ? "Voltar à primeira seleção" : "Ver mais projetos"}
            </button>
            <span role="status" className="text-sm text-muted-foreground">
              Seleção {page + 1} de {PAGE_COUNT}
            </span>
          </div>
        ) : null}
      </div>
    </section>
  );
}
