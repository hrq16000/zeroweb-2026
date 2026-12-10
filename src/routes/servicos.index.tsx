import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useMemo, useState, useTransition } from "react";
import { ArrowRight, Sparkles, Search, AlertCircle, Globe, MapPin, Target, Palette, Workflow, SwatchBook, CheckCircle2, Calculator } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { ServiceCoverImage } from "@/components/site/ServiceCoverImage";
import { Skeleton } from "@/components/ui/skeleton";
import { absUrl, ORIGIN, breadcrumbLd, DEFAULT_OG_IMAGE } from "@/lib/seo";

import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";
import { AddToCartButton } from "@/components/site/AddToCartButton";
import { COMMERCIAL_FAMILIES, COMMERCIAL_SCOPE_RULE, normalizeCatalogText } from "@/lib/service-commercial-scope";

const ServicesWebMcpRegistration = lazy(() =>
  import("@/components/site/ServicesWebMcpRegistration").then(({ ServicesWebMcpRegistration }) => ({ default: ServicesWebMcpRegistration })),
);

/** Produtos com mais de uma opção comercial real exigem escolha do plano. */
const MULTI_VARIANT_SERVICE_SLUGS = new Set([
  "google-meu-negocio",
  "gestao-redes-sociais",
]);

type ServicosSearch = { q?: string; cat?: string; sort?: SortKey; page?: number };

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
    return { q, cat, sort, page };
  },
  head: ({ match, loaderData }) => {
    const search = (match.search ?? {}) as ServicosSearch;
    const hasFilter = Boolean(search.q || search.cat || (search.sort && search.sort !== "shop"));
    const perPage = 12;
    const totalServices = loaderData?.services?.length ?? 0;
    const totalPages = Math.max(1, Math.ceil(totalServices / perPage));
    const requestedPage = search.page ?? 1;
    const page = Math.min(Math.max(requestedPage, 1), totalPages);
    const paginated = !hasFilter && page > 1;
    const url = paginated ? absUrl(`/servicos?page=${page}`) : absUrl("/servicos");
    const baseTitle = "Serviços da 0WEB · Sites, SEO, IA, Marketing Digital e Sistemas";
    const title = paginated ? `${baseTitle} · Página ${page}` : baseTitle;
    const desc =
      paginated
        ? `Página ${page} da catálogo de serviços digitais da 0WEB: produtos, projetos sob medida e contratação assistida.`
        : "Catálogo de serviços digitais da 0WEB: produtos, projetos sob medida e contratação assistida.";

    // A lista real da loja vem do loader/Supabase. Para não publicar schema
    // divergente do catálogo vivo, o índice declara somente a CollectionPage;
    // cada produto mantém seu próprio schema na rota dedicada.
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
  type Svc = (typeof services)[number];
  const [q, setQ] = useState(search.q ?? "");
  const [page, setPage] = useState(search.page ?? 1);
  const [sort, setSort] = useState<SortKey>(search.sort ?? "shop");
  const [activeCat, setActiveCat] = useState<string>(search.cat ?? "all");
  const [isPending, startTransition] = useTransition();
  const PER_PAGE = 12;

  // Sincroniza estado → URL (debounced para a busca) para preservar SEO,
  // navegação back/forward e compartilhamento de links filtrados.
  useEffect(() => {
    const t = setTimeout(() => {
      navigate({
        search: () => ({
          q: q.trim() ? q.trim() : undefined,
          cat: activeCat !== "all" ? activeCat : undefined,
          sort: sort !== "shop" ? sort : undefined,
          page: page > 1 ? page : undefined,
        }),
        replace: true,
        resetScroll: false,
      });
    }, 250);
    return () => clearTimeout(t);
  }, [q, activeCat, sort, page, navigate]);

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
  const changePage = (nextPage: number) => {
    setPage(nextPage);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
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
        {webMcpReady ? <ServicesWebMcpRegistration isPending={isPending} services={paginated} /> : null}
      </Suspense>
      <main>
        <section className="relative overflow-hidden border-b border-border bg-gradient-to-br from-primary/10 via-background to-muted/40">
          <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 sm:px-8 sm:py-16 lg:grid-cols-[1.25fr_0.75fr] lg:items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase tracking-[0.16em] text-primary"><Sparkles className="size-3.5" /> Agência digital integrada</p>
              <h1 className="mt-5 max-w-3xl text-4xl font-black tracking-tight sm:text-5xl lg:text-6xl">Tudo para o próximo avanço do seu negócio.</h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">Do primeiro site à operação digital completa. Escolha o serviço que precisa, combine opções ou solicite uma proposta personalizada, sem pagar por entregas desnecessárias.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#catalogo" className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground">Explorar serviços <ArrowRight className="size-4" /></a>
                <FunnelCTAButton intent={{ purpose: "diagnosis", source: "servicos_diagnostico_integrado", pagePath: "/servicos", placement: "hero" }} label="Montar minha solução" location="servicos_diagnostico_integrado" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-5 py-3 text-sm font-semibold hover:border-primary" />
              </div>
            </div>
            <div className="rounded-3xl border border-border bg-card/95 p-5 shadow-elegant sm:p-7">
              <p className="text-xs font-bold uppercase tracking-wider text-primary">Escolha com clareza</p>
              <div className="mt-4 grid gap-3">
                {[["Serviço com preço publicado", "Contrate o escopo descrito e confira as condições."], ["Projeto sob medida", "Receba uma proposta com entregáveis e investimento próprios."], ["Operação recorrente", "Defina volume, frequência, suporte e adicionais no contrato."]].map(([label, description]) => (
                  <div key={label} className="flex gap-3 rounded-2xl border border-border bg-background p-3">
                    <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-primary" />
                    <div><p className="font-semibold">{label}</p><p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{description}</p></div>
                  </div>
                ))}
              </div>
              <Link to="/calculadora-orcamento" className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary"><Calculator className="size-4" /> Simular investimento <ArrowRight className="size-4" /></Link>
            </div>
          </div>
        </section>

        <section aria-labelledby="objetivos-title" className="py-10 sm:py-14">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Encontre por objetivo</p>
            <h2 id="objetivos-title" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Por onde você quer começar?</h2>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {COMMERCIAL_FAMILIES.map((family, index) => {
                const Icon = [Globe, MapPin, Target, Palette, Workflow, SwatchBook][index];
                return (
                  <Link key={family.id} to="/servicos/$slug" params={{ slug: family.slug }} className="group flex min-h-36 flex-col rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring">
                    <div className="flex items-center gap-3">
                      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary"><Icon className="size-5" /></span>
                      <span className="text-xs font-bold uppercase tracking-wide text-muted-foreground">{family.title}</span>
                    </div>
                    <h3 className="mt-3 text-lg font-bold">{family.goal}</h3>
                    <p className="mt-1 flex-1 text-sm text-muted-foreground">{family.detail}</p>
                    <span className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-primary">Conhecer opções <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" /></span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="py-6 sm:py-8" aria-labelledby="pwe-featured-title">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="flex flex-col gap-5 rounded-3xl border border-primary/20 bg-gradient-to-br from-primary/10 via-card to-card p-5 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">Pacote em destaque</p>
                <h2 id="pwe-featured-title" className="mt-2 text-2xl font-bold tracking-tight">Presença Web Essencial</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Uma opção integrada da 0WEB para organizar site, conteúdo e presença digital da sua empresa.</p>
              </div>
              <Link to="/presenca-web-essencial" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
                Conhecer o pacote <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </section>

        <section className="py-10 sm:py-12" id="catalogo" aria-labelledby="catalogo-title">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="mb-6 flex flex-col gap-5">
              <div>
                <h2 id="catalogo-title" className="text-2xl sm:text-3xl font-bold">
                  Catálogo de serviços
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
                    value={q}
                    onChange={(e) => {
                      const v = e.target.value;
                      startTransition(() => {
                        setQ(v);
                        setPage(1);
                      });
                    }}
                    placeholder="Buscar serviço, solução ou objetivo..."
                    className="h-11 w-full rounded-xl border border-border bg-background pl-9 pr-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </label>
                <label className="relative">
                  <span className="sr-only">Ordenar serviços</span>
                  <select
                    value={sort}
                    onChange={(e) => {
                      const v = e.target.value as SortKey;
                      startTransition(() => {
                        setSort(v);
                        setPage(1);
                      });
                    }}
                    className="h-11 rounded-xl border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="shop">Ordem padrão</option>
                    <option value="recent">Mais recentes</option>
                    <option value="alpha">Alfabética (A→Z)</option>
                    <option value="relevance">Relevância</option>
                  </select>
                </label>
              </div>
            </div>

            <div className="mb-8 flex gap-2 overflow-x-auto pb-1" role="group" aria-label="Filtrar por categoria">
              <button
                type="button"
                onClick={() => startTransition(() => { setActiveCat("all"); setPage(1); })}
                aria-pressed={activeCat === "all"}
                className={`px-3 h-8 text-xs rounded-full border transition-colors ${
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
                  onClick={() => startTransition(() => { setActiveCat(c); setPage(1); })}
                  aria-pressed={activeCat === c}
                  className={`px-3 h-8 text-xs rounded-full border transition-colors ${
                    activeCat === c
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border hover:border-primary"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {isPending ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4" aria-busy="true" aria-live="polite">
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="rounded-2xl border border-border bg-card overflow-hidden">
                    <Skeleton className="aspect-video w-full rounded-none" />
                    <div className="p-5 space-y-2">
                      <Skeleton className="h-3 w-20" />
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-full" />
                      <Skeleton className="h-4 w-5/6" />
                    </div>
                  </div>
                ))}
              </div>
            ) : services.length === 0 ? (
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
                  onClick={() => { setQ(""); setActiveCat("all"); setPage(1); }}
                  className="mt-3 text-sm text-primary underline"
                >
                  Limpar filtros
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-2.5 sm:gap-4">
                {paginated.map((s) => {
                  const coverUrl = s.imageUrl;
                  const coverAlt = s.imageAlt || s.name;
                  return (
                  <article
                    key={s.slug}
                    className="group relative flex flex-col rounded-2xl border border-border bg-card hover:border-primary hover:-translate-y-1 hover:shadow-elegant transition-all duration-300 overflow-hidden focus-within:ring-2 focus-within:ring-ring"
                  >
                    <Link
                      to="/servicos/$slug"
                      params={{ slug: s.slug }}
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
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>
                      ) : null}
                      <div className="p-3 sm:p-4 flex-1 flex flex-col">
                        <p className="text-[9px] sm:text-[10px] uppercase tracking-wider text-primary font-bold line-clamp-1">{s.category}</p>
                        <h4 className="mt-1 font-semibold text-sm sm:text-base leading-snug line-clamp-2">{s.name}</h4>
                        <p className="mt-1 text-xs sm:text-sm text-muted-foreground line-clamp-2">{s.description}</p>

                        <div className="mt-auto pt-3">
                          <p className="text-base font-bold text-foreground">
                            {s.slug === "gestao-redes-sociais" ? "A partir de " : ""}R$ {Number(s.price).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}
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
              <nav
                className="mt-10 flex items-center justify-center gap-2"
                aria-label="Paginação do catálogo"
              >
                  <button
                    type="button"
                  onClick={() => changePage(Math.max(1, safePage - 1))}
                  disabled={safePage === 1}
                  className="px-3 h-9 rounded-full border border-border text-sm disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Anterior
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                  <button
                    key={p}
                    type="button"
                  onClick={() => changePage(p)}
                    aria-current={p === safePage ? "page" : undefined}
                    className={`w-9 h-9 rounded-full border text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                      p === safePage
                        ? "border-primary bg-primary text-primary-foreground"
                        : "border-border"
                    }`}
                  >
                    {p}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => changePage(Math.min(totalPages, safePage + 1))}
                  disabled={safePage === totalPages}
                  className="px-3 h-9 rounded-full border border-border text-sm disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Próxima
                </button>
              </nav>
            )}
          </div>
        </section>

        <section id="servicos-complementares" aria-labelledby="directory-title" className="border-t border-border bg-muted/20 py-12 sm:py-16">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <p className="text-xs font-bold uppercase tracking-wider text-primary">Catálogo complementar</p>
            <h2 id="directory-title" className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">Soluções, projetos e outros serviços</h2>
            <p className="mt-2 max-w-3xl text-sm text-muted-foreground">Encontre também as opções que não aparecem na vitrine de compra. O preço, quando cadastrado, e as condições permanecem na página de cada serviço.</p>
            {filteredDirectory.length > 0 ? (
              <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {filteredDirectory.map((item) => (
                  <Link key={item.slug} to="/servicos/$slug" params={{ slug: item.slug }} className="group flex flex-col rounded-2xl border border-border bg-card p-5 hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-ring">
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
