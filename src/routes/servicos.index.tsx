import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Sparkles, Search, AlertCircle, Calculator } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ServiceCoverImage } from "@/components/site/ServiceCoverImage";
import { absUrl, ORIGIN, breadcrumbLd, DEFAULT_OG_IMAGE } from "@/lib/seo";

import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";
import { AddToCartButton } from "@/components/site/AddToCartButton";
import { parseCampaignSearch, type CampaignSearch } from "@/lib/site-config";
import { COMMERCIAL_SCOPE_RULE, normalizeCatalogText } from "@/lib/service-commercial-scope";
import { geoCampaignHref, geoFunnelHref } from "@/lib/geo-campaign-links";

const ServicesWebMcpRegistration = lazy(() =>
  import("@/components/site/ServicesWebMcpRegistration").then(({ ServicesWebMcpRegistration }) => ({ default: ServicesWebMcpRegistration })),
);

/** Produtos com mais de uma opção comercial real exigem escolha do plano. */
const MULTI_VARIANT_SERVICE_SLUGS = new Set([
  "google-meu-negocio",
  "gestao-redes-sociais",
]);

const PER_PAGE = 12;

type ServicosSearch = CampaignSearch & { q?: string; cat?: string; sort?: SortKey; page?: number };

export const Route = createFileRoute("/servicos/")({
  validateSearch: (raw: Record<string, unknown>): ServicosSearch => {
    const q = typeof raw.q === "string" ? raw.q.slice(0, 100) : undefined;
    const cat = typeof raw.cat === "string" ? raw.cat.slice(0, 60) : undefined;
    const sortRaw = typeof raw.sort === "string" ? raw.sort : undefined;
    const sort: SortKey | undefined =
      sortRaw === "shop" || sortRaw === "recent" || sortRaw === "alpha" || sortRaw === "relevance"
        ? sortRaw
        : undefined;
    const pageNum = Number(raw.page);
    const page = Number.isFinite(pageNum) && pageNum >= 1 ? Math.floor(pageNum) : undefined;
    return { ...parseCampaignSearch(raw), q, cat, sort, page };
  },
  head: ({ match, loaderData }) => {
    const search = (match.search ?? {}) as ServicosSearch;
    const hasFilter = Boolean(search.q || search.cat || (search.sort && search.sort !== "shop"));
    const totalServices = loaderData?.services?.length ?? 0;
    const totalPages = Math.max(1, Math.ceil(totalServices / PER_PAGE));
    const requestedPage = search.page ?? 1;
    const page = Math.min(Math.max(requestedPage, 1), totalPages);
    const paginated = !hasFilter && page > 1;
    const url = paginated ? absUrl(`/servicos?page=${page}`) : absUrl("/servicos");
    const baseTitle = "Catálogo de Serviços da 0WEB · Sites, SEO, IA, Marketing Digital e Sistemas";
    const title = paginated ? `${baseTitle} · Página ${page}` : baseTitle;
    const desc =
      paginated
        ? `Página ${page} do catálogo de serviços digitais da 0WEB: serviços, projetos sob medida e contratação assistida.`
        : "Catálogo de serviços digitais da 0WEB: serviços com preço publicado, projetos sob medida e contratação assistida.";

    // A lista real do catálogo vem do loader/Supabase. Para não publicar schema
    // divergente do catálogo vivo, o índice declara somente a CollectionPage;
    // cada serviço mantém seu próprio schema na rota dedicada.
    const graph: unknown[] = [
      {
        "@type": "CollectionPage",
        "@id": url,
        url,
        name: title,
        description: desc,
        inLanguage: "pt-BR",
        isPartOf: { "@type": "WebSite", "@id": `${ORIGIN}/#website` },
        publisher: { "@id": `${ORIGIN}/#org` },
      },
      breadcrumbLd([{ name: "Serviços", path: "/servicos" }]),
    ];

    return {
      meta: [
        { title },
        { name: "description", content: desc },
        { name: "keywords", content: "serviços digitais, criação de sites, SEO, marketing digital, automação IA, chatbot WhatsApp, e-commerce, landing page, 0WEB" },
        { property: "og:title", content: title },
        { property: "og:description", content: desc },
        { property: "og:url", content: url },
        { property: "og:type", content: "website" },
        { property: "og:site_name", content: "0WEB" },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:image", content: DEFAULT_OG_IMAGE },
        { property: "og:image:alt", content: "Catálogo de serviços da 0WEB" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: desc },
        { name: "twitter:image", content: DEFAULT_OG_IMAGE },
        {
          name: "robots",
          content: hasFilter
            ? "noindex, follow, max-image-preview:large, max-snippet:-1"
            : "index, follow, max-image-preview:large, max-snippet:-1",
        },
      ],
      links: [
        { rel: "canonical", href: url },
        { rel: "alternate", hrefLang: "pt-BR", href: url },
        { rel: "alternate", hrefLang: "x-default", href: url },
        ...(!hasFilter && page > 1
          ? [{ rel: "prev", href: page === 2 ? absUrl("/servicos") : absUrl(`/servicos?page=${page - 1}`) }]
          : []),
        ...(!hasFilter && page < totalPages
          ? [{ rel: "next", href: absUrl(`/servicos?page=${page + 1}`) }]
          : []),
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }),
        },
      ],
    };
  },
  loader: async () => {
    const { listServicesStorefront } = await import("@/lib/services-public.functions");
    return listServicesStorefront();
  },
  errorComponent: ({ error }) => (
    <div className="min-h-screen grid place-items-center p-8 text-center">
      <div>
        <AlertCircle className="w-10 h-10 text-destructive mx-auto" />
        <h1 className="mt-4 text-2xl font-bold">Não foi possível carregar o catálogo</h1>
        <p className="mt-2 text-sm text-muted-foreground">{(error instanceof Error ? error.message : String(error))}</p>
        <Link to="/" className="mt-4 inline-block text-primary underline">Voltar ao início</Link>
      </div>
    </div>
  ),
  component: ServicosHub,
});

type SortKey = "shop" | "recent" | "alpha" | "relevance";

function ServicosHub() {
  const { services, directory, directorySource } = Route.useLoaderData();
  const search = Route.useSearch();
  const navigate = useNavigate({ from: "/servicos" });
  const campaign = parseCampaignSearch(search);
  type Svc = (typeof services)[number];
  const { q = "", cat: activeCat = "all", sort = "shop", page = 1 } = search;
  const [queryInput, setQueryInput] = useState(q);
  const searchTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => {
    setQueryInput(q);
  }, [q]);
  useEffect(() => () => clearTimeout(searchTimer.current), [search]);

  const updateFilters = (filters: Pick<ServicosSearch, "q" | "cat" | "sort">, replace = false) => {
    clearTimeout(searchTimer.current);
    void navigate({
      search: (current) => ({ ...current, ...filters, page: undefined }),
      replace,
      resetScroll: false,
    });
  };

  const allCategories = useMemo(() => {
    const s = new Set<string>();
    [...services, ...directory].forEach((x) => s.add(x.category));
    return Array.from(s).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [services, directory]);

  const filtered = useMemo<Svc[]>(() => {
    const term = normalizeCatalogText(q);
    let list = services as Svc[];
    if (activeCat !== "all") list = list.filter((s) => s.category === activeCat);
    if (term) {
      list = list.filter((s) =>
        normalizeCatalogText([s.name, s.description, s.category, ...(s.keywords ?? [])].join(" "))
          .includes(term),
      );
    }
    // Base "recentes primeiro" (loader vem em display_order asc → invertemos)
    const recentFirst = [...list].reverse();
    if (sort === "alpha") return [...list].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
    if (sort === "relevance") return list;
    if (sort === "recent") return recentFirst;
    // "shop" (default): vitrine em ordem estável, sem embaralhar.
    return recentFirst;
  }, [services, q, sort, activeCat]);

  const filteredDirectory = useMemo(() => {
    const term = normalizeCatalogText(q);
    const list = directory.filter((item) =>
      (activeCat === "all" || activeCat === item.category) &&
      (!term || normalizeCatalogText([item.name, item.description, item.category, ...item.keywords].join(" ")).includes(term)),
    );
    return sort === "alpha"
      ? [...list].sort((a, b) => a.name.localeCompare(b.name, "pt-BR"))
      : list;
  }, [directory, activeCat, q, sort]);
  const totalCount = services.length + directory.length;
  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const paginated = filtered.slice((safePage - 1) * PER_PAGE, safePage * PER_PAGE);
  const pageSearch = (nextPage: number): ServicosSearch => ({
    ...search,
    page: nextPage === 1 ? undefined : nextPage,
  });
  // Index global (na lista filtrada) para badge "Novo" nos 3 primeiros.
  const newSet = new Set(filtered.slice(0, 3).map((s) => s.slug));
  const [webMcpReady, setWebMcpReady] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setWebMcpReady(true), 1200);
    return () => window.clearTimeout(timer);
  }, []);




  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Suspense fallback={null}>
        {webMcpReady ? <ServicesWebMcpRegistration isPending={false} services={paginated} /> : null}
      </Suspense>
      <main>
        <section className="border-b border-border bg-gradient-to-br from-primary/10 via-background to-muted/40">
          <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-8 sm:px-8 sm:py-10 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Serviços digitais 0WEB</p>
              <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Catálogo de Serviços</h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                Compare serviços, consulte escopo e condições e contrate diretamente quando houver preço publicado. Outras opções ficam disponíveis para consulta ou proposta.
              </p>
            </div>
            <div className="flex shrink-0 flex-wrap gap-2">
              <Link to="/calculadora-orcamento" className="inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-sm font-semibold hover:border-primary">
                <Calculator className="size-4" /> Simular investimento
              </Link>
              <FunnelCTAButton
                intent={{ purpose: "diagnosis", source: "servicos_diagnostico_integrado", pagePath: "/servicos", placement: "hero" }}
                label="Montar minha solução"
                fallbackCampaign={campaign}
                location="servicos_diagnostico_integrado"
                className="inline-flex min-h-10 items-center gap-2 rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground"
              />
            </div>
          </div>
        </section>

        <section className="py-6 sm:py-8" aria-labelledby="pwe-featured-title">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="flex flex-col gap-5 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Serviço em destaque</p>
                <h2 id="pwe-featured-title" className="mt-2 text-2xl font-bold tracking-tight">Presença Web Essencial</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Uma opção integrada da 0WEB para organizar site, conteúdo e presença digital da sua empresa.</p>
              </div>
              <Link to="/presenca-web-essencial" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                Ver serviço <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="pb-6 sm:pb-8" aria-labelledby="geo-featured-title" data-geo-crosslink="services-catalog">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="flex flex-col gap-5 rounded-3xl border border-cyan-500/25 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 p-5 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-200">Estratégia em destaque · SEO e IA</p>
                <h2 id="geo-featured-title" className="mt-2 text-2xl font-bold tracking-tight">GEO Intelligence 360°</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-200">Conecte pesquisa, conteúdo e referências públicas para preparar a presença digital da sua empresa para experiências de busca com inteligência artificial.</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                <a href={geoCampaignHref("services-catalog")} className="inline-flex min-h-11 items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-100">Conhecer estratégia</a>
                <a href={geoFunnelHref("services-catalog")} className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white hover:border-cyan-200 hover:text-cyan-100">Preencher briefing</a>
              </div>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-12" id="catalogo" aria-labelledby="catalogo-title">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="mb-6 flex flex-col gap-5">
              <div>
                <h2 id="catalogo-title" className="text-2xl sm:text-3xl font-bold">
                  Serviços com contratação direta
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {filtered.length} serviços com contratação direta · {filteredDirectory.length} outras opções
                  {directorySource === "file" ? " · Consulte disponibilidade" : ""}
                </p>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <label className="relative flex-1">
                  <span className="sr-only">Buscar serviço</span>
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none" />
                  <input
                    type="search"
                    value={queryInput}
                    maxLength={100}
                    onChange={(e) => {
                      const value = e.target.value;
                      setQueryInput(value);
                      clearTimeout(searchTimer.current);
                      if (value.trim() === q) return;
                      searchTimer.current = setTimeout(() => {
                        updateFilters({ q: value.trim() || undefined }, true);
                      }, 250);
                    }}
                    placeholder="Buscar serviço, solução ou objetivo..."
                    className="h-11 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </label>
                <label className="relative">
                  <span className="sr-only">Ordenar serviços</span>
                  <select
                    value={sort === "recent" ? "shop" : sort}
                    onChange={(e) => {
                      const value = e.target.value as SortKey;
                      updateFilters({ q: queryInput.trim() || undefined, sort: value === "shop" ? undefined : value });
                    }}
                    className="h-11 rounded-xl border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="shop">Ordem padrão</option>
                    <option value="alpha">Alfabética (A→Z)</option>
                    <option value="relevance">Relevância</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="mb-8 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por categoria">
              <button
                type="button"
                onClick={() => updateFilters({ q: queryInput.trim() || undefined, cat: undefined })}
                aria-pressed={activeCat === "all"}
                className={`shrink-0 px-3 min-h-10 text-xs rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
                  activeCat === "all"
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border hover:border-primary"
                }`}
              >
                Todas ({totalCount})
              </button>
              {allCategories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => updateFilters({ q: queryInput.trim() || undefined, cat: c })}
                  aria-pressed={activeCat === c}
                  className={`shrink-0 px-3 min-h-10 text-xs rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-ring ${
                    activeCat === c
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:border-primary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {services.length === 0 ? (
              <div className="mx-auto max-w-2xl text-center py-14 rounded-3xl border border-dashed border-border bg-card px-6">
                <AlertCircle className="w-9 h-9 text-muted-foreground mx-auto" />
                <h3 className="mt-4 text-xl font-bold">Nenhum serviço com preço publicado</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  Serviços com preço e imagem publicados aparecem no catálogo. Para demandas sob medida, consulte as outras opções ou solicite uma proposta.
                </p>
                <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <FunnelCTAButton
                    intent={{ purpose: "proposal", source: "servicos_empty_state", pagePath: "/servicos", placement: "section" }}
                    label="Solicitar proposta"
                    location="servicos_empty_state"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold"
                  />
                  <Link to="/solucoes" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
                    Ver soluções sob medida
                  </Link>
                </div>
              </div>
            ) : filtered.length === 0 ? (
              <div className="text-center py-12">
                <AlertCircle className="w-8 h-8 text-muted-foreground mx-auto" />
                <p className="mt-3 text-muted-foreground">
                  {filteredDirectory.length > 0 ? "Veja as opções complementares logo abaixo." : `Nenhum serviço encontrado${q ? ` para "${q}"` : ""}.`}
                </p>
                <button
                  type="button"
                  onClick={() => { setQueryInput(""); updateFilters({ q: undefined, cat: undefined, sort: undefined }); }}
                  className="mt-3 text-sm text-primary underline"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 min-[480px]:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {paginated.map((s) => {
                  const coverUrl = s.imageUrl;
                  const coverAlt = s.imageAlt || s.name;
                  return (
                  <article
                    key={s.slug}
                    className="group relative flex flex-col rounded-2xl border border-border bg-card hover:border-primary motion-safe:hover:-translate-y-1 hover:shadow-elegant transition-colors duration-300 motion-reduce:transition-none overflow-hidden focus-within:ring-2 focus-within:ring-ring"
                  >
                    <Link
                      to="/servicos/$slug"
                      params={{ slug: s.slug }}
                      search={campaign}
                      className="flex flex-col flex-1 focus-visible:outline-none"
                      aria-label={`Ver detalhes do serviço ${s.name}`}
                    >
                      {newSet.has(s.slug) && (
                        <span className="absolute top-3 left-3 z-10 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-700 text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                          <Sparkles className="w-3 h-3" /> Novo
                        </span>
                      )}
                      {coverUrl ? (
                        <div className="aspect-video overflow-hidden bg-muted">
                          <ServiceCoverImage
                            src={coverUrl}
                            slug={s.slug}
                            name={s.name}
                            category={s.category}
                            alt={coverAlt}
                            loading="lazy"
                            className="w-full h-full object-cover motion-safe:group-hover:scale-105 motion-safe:transition-transform motion-safe:duration-500"
                          />
                        </div>
                      ) : null}
                      <div className="p-3 sm:p-4 flex-1 flex flex-col">
                        <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-primary font-bold line-clamp-1">{s.category}</p>
                        <h3 className="mt-1 font-semibold text-sm sm:text-base leading-snug line-clamp-2">{s.name}</h3>
                        <p className="mt-1 text-xs sm:text-sm text-muted-foreground line-clamp-2">{s.description}</p>

                        <div className="mt-auto pt-3">
                          <p className="text-base font-bold text-foreground">
                            {s.slug === "gestao-redes-sociais" || s.slug === "site-express" ? "A partir de " : ""}R$ {Number(s.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
                            {s.pricePeriod ? <span className="ml-1 text-xs font-medium text-muted-foreground">/{s.pricePeriod}</span> : null}
                          </p>

                          <span
                            className="inline-flex items-center justify-center w-full gap-1 text-sm font-semibold rounded-full bg-foreground text-background px-3 py-2 group-hover:bg-primary group-hover:text-primary-foreground transition-colors"
                            title={s.name}
                          >
                            <span className="truncate">Ver detalhes</span>
                            <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                          </span>
                        </div>
                      </div>
                    </Link>
                    <div className="px-3 pb-3 sm:px-4 sm:pb-4">
                      {MULTI_VARIANT_SERVICE_SLUGS.has(s.slug) ? (
                        <Link
                          to="/servicos/$slug"
                          params={{ slug: s.slug }}
                      search={campaign}
                          className="inline-flex h-9 w-full items-center justify-center gap-1 rounded-full border border-primary/35 bg-primary/5 px-3 text-sm font-semibold text-primary hover:bg-primary/10 transition"
                        >
                          Escolher plano <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ) : (
                        <AddToCartButton
                          item={{
                            slug: s.slug,
                            name: s.name,
                            category: s.category,
                            price: s.price,
                            pricePeriod: s.pricePeriod ?? null,
                            imageUrl: coverUrl,
                          }}
                          size="sm"
                          className="w-full rounded-full"
                        />
                      )}
                    </div>
                  </article>
                  );
                })}

              </div>
            )}

            <div className="mt-10 flex flex-col items-start justify-between gap-3 rounded-xl border border-dashed border-border bg-muted/30 px-4 py-4 text-sm sm:flex-row sm:items-center">
              <span className="text-muted-foreground">Precisa de algo sob medida ou ainda sem preço?</span>
              <Link to="/solucoes" className="inline-flex items-center gap-1 font-semibold text-primary">Ver soluções consultivas <ArrowRight className="h-4 w-4" /></Link>
            </div>

            {totalPages > 1 && (
              <nav className="mt-10 flex flex-wrap items-center justify-center gap-2" aria-label="Paginação do catálogo">
                {safePage > 1 && (
                  <Link to="/servicos" search={pageSearch(safePage - 1)} className="rounded-full border border-border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring">
                    Anterior
                  </Link>
                )}
                {Array.from({ length: totalPages }, (_, index) => index + 1).map((number) => (
                  <Link
                    key={number}
                    to="/servicos"
                    search={pageSearch(number)}
                    aria-current={number === safePage ? "page" : undefined}
                    className={`inline-flex size-9 items-center justify-center rounded-full border text-sm focus-visible:ring-2 focus-visible:ring-ring ${
                      number === safePage ? "border-primary bg-primary text-primary-foreground" : "border-border"
                    }`}
                  >
                    {number}
                  </Link>
                ))}
                {safePage < totalPages && (
                  <Link to="/servicos" search={pageSearch(safePage + 1)} className="rounded-full border border-border px-3 py-2 text-sm focus-visible:ring-2 focus-visible:ring-ring">
                    Próxima
                  </Link>
                )}
              </nav>
            )}
          </div>
        </section>

        <section id="servicos-complementares" aria-labelledby="directory-title" className="border-t border-border bg-muted/20 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Outras opções de serviço</p>
            <h2 id="directory-title" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Serviços sob consulta ou proposta</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">Encontre serviços que exigem análise ou proposta. Preço e condições, quando publicados, ficam na página de cada serviço.</p>
            {filteredDirectory.length > 0 ? (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDirectory.map((item) => (
                  <Link key={item.slug} to="/servicos/$slug" params={{ slug: item.slug }} search={campaign} className="group flex flex-col rounded-2xl border border-border bg-card p-5 hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring">
                    <span className="text-xs font-semibold uppercase tracking-wide text-primary">{item.category}</span>
                    <h3 className="mt-2 text-lg font-bold">{item.name}</h3>
                    <p className="mt-2 flex-1 text-sm text-muted-foreground">{item.description}</p>
                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">{item.hasPublishedPrice ? "Valor na página" : "Consultar escopo e valor"}</span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-primary">Ver serviço <ArrowRight className="size-4" /></span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : <p className="mt-6 rounded-2xl border border-dashed border-border p-5 text-sm text-muted-foreground">Não há opções complementares para os filtros atuais.</p>}
            <div className="mt-8 rounded-3xl border border-primary/20 bg-card p-6 sm:p-8">
              <h3 className="text-xl font-bold">Precisa combinar vários serviços?</h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{COMMERCIAL_SCOPE_RULE}</p>
              <div className="mt-4 flex flex-wrap items-center gap-4">
                <FunnelCTAButton intent={{ purpose: "proposal", source: "servicos_proposta_integrada", pagePath: "/servicos", placement: "section" }} label="Solicitar proposta integrada" location="servicos_proposta_integrada" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground" />
                <Link to="/solucoes" className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-primary">Todas as soluções <ArrowRight className="size-4" /></Link>
              </div>
            </div>
          </div>
        </section>

      </main>
      <Footer />
</div>
  );
}
