import { createFileRoute, notFound, Link, redirect } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle2, XCircle, HelpCircle, MapPin, Timer, BadgeCheck } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CTA } from "@/components/site/CTA";
import { ServiceCTA } from "@/components/site/ServiceCTA";
import { ProductActionGate } from "@/components/site/ProductActionGate";
import { absUrl, ORIGIN, DEFAULT_OG_IMAGE, breadcrumbLd } from "@/lib/seo";
import { GEO_SERVICE_SLUGS, SERVICES, relatedServices } from "@/lib/services-data";
import { posts } from "@/lib/blog-data";
import { ServiceKnowledge } from "@/components/site/ServiceKnowledge";
import { CITIES } from "@/lib/geo-data";
import type { PublicServiceFull, GalleryItem } from "@/lib/services-public.functions";
import { AddToCartButton } from "@/components/site/AddToCartButton";
import { ServicePurchasePanel } from "@/components/site/ServicePurchasePanel";
import { ProductGallery } from "@/components/site/ProductGallery";
import { SiteCreationExperience, SiteCreationShowcase } from "@/components/site/SiteCreationExperience";
import { SiteCreationFunnel, SiteCreationFunnelCTA } from "@/components/site/SiteCreationFunnel";
import { SeoExperience } from "@/components/site/SeoExperience";
import { LojaVirtualExperience } from "@/components/site/LojaVirtualExperience";
import { AutomacaoIaExperience } from "@/components/site/AutomacaoIaExperience";
import { SEO_SERVICE_EDITORIAL } from "@/lib/seo-service-editorial";
import { ServiceCoverImage } from "@/components/site/ServiceCoverImage";
import { serviceCoverFallback } from "@/lib/service-cover-fallback";
import { WorkProcess } from "@/components/site/WorkProcess";
import "@/components/site/service-editorial-refinement.css";
import { COMMERCIAL_APPROVAL_RULE, COMMERCIAL_SCOPE_RULE, serviceScopeConfirmations } from "@/lib/service-commercial-scope";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { geoCampaignHref, geoFunnelHref } from "@/lib/geo-campaign-links";

const RelatedServicesCarousel = lazy(() =>
  import("@/components/site/RelatedServicesCarousel").then(({ RelatedServicesCarousel }) => ({ default: RelatedServicesCarousel })),
);


const PWE_RELATED_SERVICE_SLUGS = new Set([
  "criacao-de-sites",
  "landing-pages",
  "seo",
  "marketing-digital",
  "gestao-redes-sociais",
  "automacao-com-ia",
]);

const GEO_RELATED_SERVICE_SLUGS = new Set([
  "seo",
  "marketing-digital",
  "criacao-de-sites",
  "landing-pages",
  "automacao-com-ia",
  "chatbot-whatsapp",
  "google-meu-negocio",
]);

// Garante que toda Offer emitida no JSON-LD tenha priceValidUntil + seller,
// evitando erros intermitentes no Schema Validator caso algum bloco extra
// (vindo do painel SEO) ou variação futura omita esses campos.
const DEFAULT_PRICE_VALID_UNTIL = "2026-12-31";
const SELLER_REF = { "@id": `${ORIGIN}/#org` };

type OfferLike = Record<string, unknown> & {
  "@type"?: string;
  price?: string | number;
  priceCurrency?: string;
  availability?: string;
  priceValidUntil?: string;
  seller?: unknown;
  url?: string;
};

function withOfferDefaults(offer: OfferLike, fallbackUrl: string): OfferLike {
  return {
    "@type": "Offer",
    priceCurrency: "BRL",
    availability: "https://schema.org/InStock",
    url: fallbackUrl,
    ...offer,
    priceValidUntil: offer.priceValidUntil || DEFAULT_PRICE_VALID_UNTIL,
    seller: offer.seller ?? SELLER_REF,
  };
}

function buildSingleOffer(basePrice: number, url: string): OfferLike[] {
  // Serviços digitais têm preço único por escopo — sem inventar variantes
  // "Essencial/Pro/Avançado" no schema (o Google reprova Offers fictícias).
  return [withOfferDefaults({ price: basePrice.toString() }, url)];
}

export const Route = createFileRoute("/servicos/$slug")({
  beforeLoad: ({ params }) => {
    if (params.slug === "site-24h") {
      throw redirect({ to: "/servicos/site-express", statusCode: 301, replace: true });
    }
  },
  loader: async ({ params }) => {
    const { getServicePublic } = await import("@/lib/services-public.functions");
    const { service } = await getServicePublic({ data: { slug: params.slug } });
    if (!service) throw notFound();
    return params.slug === "seo" ? {
      ...service,
      ...SEO_SERVICE_EDITORIAL,
      // Explicit managed SEO metadata remains the panel contract; editorial values are fallbacks.
      title: service.seoTitle || SEO_SERVICE_EDITORIAL.title,
      seoDescription: service.seoDescription || SEO_SERVICE_EDITORIAL.seoDescription,
    } : service;
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) return { meta: [{ title: "Serviço · 0WEB" }] };
    const url = absUrl(`/servicos/${params.slug}`);
    // Página editorial aprovada: oferta avulsa continua no catálogo, não nesta apresentação.
    const showDirectOffer = params.slug !== "criacao-de-sites";
    const knowledgePosts = posts.filter((post) => post.relatedServiceSlug === params.slug);
    // Crawlers não resolvem `data:` nem caminhos relativos: só publicamos
    // uma imagem social absoluta, senão caímos no share padrão da 0WEB.
    const shareCandidates = [loaderData.ogImageUrl, loaderData.imageUrl];
    const ogImage =
      shareCandidates
        .filter((c): c is string => typeof c === "string" && c.length > 0 && !c.startsWith("data:"))
        .map((c) => (c.startsWith("http") ? c : c.startsWith("/") ? absUrl(c) : null))
        .find((c): c is string => Boolean(c)) ?? DEFAULT_OG_IMAGE;
    const ogAlt = loaderData.imageAlt || loaderData.h1;
    const ogType = loaderData.ogType || "website";
    const baseGraph = [
      {
        "@type": "WebPage",
        "@id": url,
        url,
        name: loaderData.title,
        description: loaderData.description,
        inLanguage: "pt-BR",
        isPartOf: { "@type": "WebSite", "@id": `${ORIGIN}/#website` },
        publisher: { "@id": `${ORIGIN}/#org` },
        primaryImageOfPage: loaderData.imageUrl ? { "@type": "ImageObject", url: loaderData.imageUrl } : undefined,
        mainEntity: { "@id": `${url}#service` },
        ...(loaderData.faq?.length ? { hasPart: { "@id": `${url}#faq` } } : {}),
      },
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: loaderData.h1,
        description: loaderData.description,
        serviceType: loaderData.serviceType,
        category: loaderData.category,
        url,
        ...(loaderData.imageUrl ? { image: loaderData.imageUrl } : {}),
        areaServed: { "@type": "Country", name: "BR" },
        provider: { "@id": `${ORIGIN}/#org` },
        ...(showDirectOffer && typeof loaderData.price === "number" && loaderData.price > 0
          ? { offers: buildSingleOffer(loaderData.price, url) }
          : {}),
      },
      // Product/Offer só para itens realmente transacionais (preço > 0).
      // Sem AggregateRating: não há avaliações reais cadastradas e schema
      // de nota inventada viola as diretrizes do Google.
      ...(showDirectOffer && typeof loaderData.price === "number" && loaderData.price > 0
        ? [{
            "@type": "Product",
            "@id": `${url}#product`,
            name: loaderData.name,
            description: loaderData.seoDescription || loaderData.description,
            category: loaderData.category,
            url,
            ...(loaderData.imageUrl ? { image: [loaderData.imageUrl] } : {}),
            brand: { "@id": `${ORIGIN}/#org` },
            offers: buildSingleOffer(loaderData.price, url),
          }]
        : []),

      ...(loaderData.faq?.length
        ? [{
            "@type": "FAQPage",
            "@id": `${url}#faq`,
            inLanguage: "pt-BR",
            about: { "@id": `${url}#service` },
            isPartOf: { "@id": url },
            mainEntity: loaderData.faq.map((f: { q: string; a: string }) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }]
        : []),
      breadcrumbLd([
        { name: "Serviços", path: "/servicos" },
        { name: loaderData.name, path: `/servicos/${params.slug}` },
      ]),
    ];
    // Blocos JSON-LD adicionais editáveis pelo painel (aba SEO).
    // Normaliza qualquer Offer presente para garantir priceValidUntil + seller.
    const rawExtra = Array.isArray(loaderData.schemaJsonLd) ? loaderData.schemaJsonLd : [];
    const extraGraph = rawExtra.filter((node: Record<string, unknown>) => {
      if (!node || typeof node !== "object") return true;
      const kinds = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
      if (params.slug === "seo" && kinds.includes("FAQPage")) return false; // FAQ shown above and emitted once
      if (showDirectOffer) return true;
      return !kinds.some(kind => kind === "Product" || kind === "Offer" || kind === "AggregateOffer");
    }).map((node: Record<string, unknown>) => {
      if (!node || typeof node !== "object") return node;
      if (!showDirectOffer && "offers" in node) {
        const { offers: _hiddenOffer, ...editorialNode } = node;
        return editorialNode;
      }
      const offers = (node as { offers?: unknown }).offers;
      if (Array.isArray(offers)) {
        return { ...node, offers: offers.map((o) => withOfferDefaults(o as OfferLike, url)) };
      }
      if (offers && typeof offers === "object") {
        return { ...node, offers: withOfferDefaults(offers as OfferLike, url) };
      }
      return node;
    });
    const metaDescription = loaderData.seoDescription || loaderData.description;
    return {
      meta: [
        { title: loaderData.title },
        { name: "description", content: metaDescription },
        { name: "keywords", content: loaderData.keywords.join(", ") },
        { property: "og:title", content: loaderData.title },
        { property: "og:description", content: metaDescription },
        { property: "og:type", content: ogType },
        { property: "og:url", content: url },
        { property: "og:image", content: ogImage },
        { property: "og:image:alt", content: ogAlt },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: loaderData.title },
        { name: "twitter:description", content: metaDescription },
        { name: "twitter:image", content: ogImage },
        { name: "robots", content: "index, follow, max-image-preview:large" },
      ],
      links: [
        { rel: "canonical", href: url },
        ...(params.slug === "criacao-de-sites" ? [
          { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/service-detail/inter.woff2", crossOrigin: "anonymous" as const },
          { rel: "preload", as: "font", type: "font/woff2", href: "/fonts/service-detail/space-grotesk.woff2", crossOrigin: "anonymous" as const },
        ] : []),
        { rel: "alternate", hrefLang: "pt-BR", href: url },
        { rel: "alternate", hrefLang: "x-default", href: url },
      ],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              ...baseGraph,
              ...knowledgePosts.map((post) => ({
                "@type": "Article",
                "@id": `${url}#guia-${post.slug}`,
                headline: post.title,
                description: post.excerpt,
                datePublished: new Date(`${post.date}T09:00:00-03:00`).toISOString(),
                dateModified: new Date(`${post.updatedAt ?? post.date}T09:00:00-03:00`).toISOString(),
                articleSection: post.category,
                inLanguage: "pt-BR",
                isAccessibleForFree: true,
                isPartOf: { "@id": url },
                about: { "@id": `${url}#service` },
                mainEntityOfPage: { "@id": url },
              })),
              ...extraGraph,
            ],
          }),
        },
      ],
    };
  },
  component: ServicePage,
});

function ServicePage() {
  const data = Route.useLoaderData() as PublicServiceFull;
  const { slug } = Route.useParams();
  const geoSet = new Set(GEO_SERVICE_SLUGS);
  const showPweCrossLink = PWE_RELATED_SERVICE_SLUGS.has(slug);
  const showGeoCampaignCrossLink = GEO_RELATED_SERVICE_SLUGS.has(slug);
  type AiItem = Awaited<ReturnType<typeof import("@/lib/services-public.functions").listServicesStorefront>>["services"][number];
  const [aiItems, setAiItems] = useState<AiItem[] | null>(null);
  const relatedRef = useRef<HTMLDivElement | null>(null);
  const [relatedReadySlug, setRelatedReadySlug] = useState<string | null>(null);
  const relatedReady = relatedReadySlug === slug;
  useEffect(() => {
    let alive = true;
    setAiItems(null);
    // Recommendations are below the fold; do not fetch AI recommendations before the visitor approaches them.
    if (!relatedReady) return;
    const timer = window.setTimeout(() => {
      void (async () => {
        try {
          const [aiModule, servicesModule] = await Promise.all([
            import("@/lib/ai-recommendations.functions"),
            import("@/lib/services-public.functions"),
          ]);
          const [r, store] = await Promise.all([
            aiModule.getAiRecommendations({ data: { slug } }),
            servicesModule.listServicesStorefront(),
          ]);
          if (!alive || !r) return;
          const bySlug = new Map(store.services.map((s) => [s.slug, s]));
          const picked = r.slugs.map((s) => bySlug.get(s)).filter((s): s is AiItem => Boolean(s));
          if (picked.length >= 3) setAiItems(picked);
        } catch {
          // O catálogo local de relacionados continua disponível como fallback.
        }
      })();
    }, 900);
    return () => {
      alive = false;
      window.clearTimeout(timer);
    };
  }, [slug, relatedReady]);
  // Padrão por categoria no primeiro render; troca pela escolha da IA quando chega.
  const otherSvcs = aiItems
    ? aiItems.map((s) => ({ ...(SERVICES[s.slug] ?? {}), ...s }) as unknown as ReturnType<typeof relatedServices>[number] & { price: number; imageUrl: string })
    : relatedServices(slug, 6);
  const hasGeo = geoSet.has(slug);
  const funnels = data.funnels ?? {};
  const isTrafegoPago = slug === "trafego-pago";
  const [failedImageUrls, setFailedImageUrls] = useState<string[]>([]);
  useEffect(() => setFailedImageUrls([]), [slug]);
  useEffect(() => {
    setRelatedReadySlug(null);
    const target = relatedRef.current;
    if (!target) return;
    if (typeof IntersectionObserver === "undefined") {
      setRelatedReadySlug(slug);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setRelatedReadySlug(slug);
        observer.disconnect();
      }
    }, { rootMargin: "480px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, [slug]);
  const institutionalCover = serviceCoverFallback(slug, data.category);
  const imageHref = (url: string | null | undefined) =>
    [url, institutionalCover].find((candidate): candidate is string =>
      Boolean(candidate) && !failedImageUrls.includes(candidate!),
    );
  const onImageFailure = (url: string) =>
    setFailedImageUrls((previous) => previous.includes(url) ? previous : [...previous, url]);

  const priceLabel =
    isTrafegoPago
      ? "Sob consulta"
      : data.price == null
      ? null
      : data.price === 0
        ? "Sob consulta"
        : `R$ ${Number(data.price).toLocaleString("pt-BR", { minimumFractionDigits: 0 })}`;

  const isProduct = !isTrafegoPago && data.price != null && data.price > 0;
  const isSiteCreation = slug === "criacao-de-sites";
  const isSeo = slug === "seo";
  const isLojaVirtual = slug === "loja-virtual";
  const isAutomacaoIa = slug === "automacao-com-ia";
  const isPersonalized = isSiteCreation || isSeo || isLojaVirtual || isAutomacaoIa;

  // Constrói galeria do serviço: imagem principal + imagens da galeria (sem duplicar).
  const shopImages = (() => {
    const arr: { url: string; alt?: string }[] = [];
    if (data.imageUrl) arr.push({ url: data.imageUrl, alt: data.imageAlt || data.h1 });
    for (const g of data.gallery) {
      if (g.url && !arr.some((a) => a.url === g.url)) {
        arr.push({ url: g.url, alt: g.alt || data.name });
      }
    }
    return arr;
  })();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className={`pt-6${isPersonalized ? " service-editorial-anchor" : ""}${isSiteCreation ? " service-font-local" : slug === "automacao-com-ia" ? " service-font-system" : ""}`}>
        {isSiteCreation ? (
          <SiteCreationExperience title={data.h1} />
        ) : isSeo ? (
          <>
            <SeoExperience />
            <section className="seo-intake-stage"><SiteCreationFunnel profile="seo" /></section>
            <section className="seo-plan" id="seo-plano" aria-labelledby="seo-plan-title">
              <div className="seo-shell seo-plan-grid">
                <div><p className="seo-kicker">CONTRATAÇÃO EXPLÍCITA</p><h2 id="seo-plan-title">Um plano de evolução contínua.</h2><p>Conheça as condições do serviço antes de contratar. O diagnóstico é gratuito, sem compra automática.</p>
                  {data.deliveryDays && <p>Prazo informado no catálogo: {data.deliveryDays}.</p>}
                  {data.conditions && <p>{data.conditions}</p>}
                  <a href="#seo-diagnostico" className="seo-plan-link">Começar pelo diagnóstico ↗</a>
                </div>
                {isProduct ? <ServicePurchasePanel item={{slug,name:data.name,category:data.category,price:data.price!,pricePeriod:data.pricePeriod??null,imageUrl:data.imageUrl??null}} /> : <div className="seo-plan-consult"><p>Escopo e investimento sob consulta.</p><a href="#seo-diagnostico" className="seo-plan-link">Solicitar proposta ↗</a></div>}
              </div>
            </section>
          </>
        ) : isLojaVirtual ? (
          <>
            <LojaVirtualExperience title={data.h1} description={data.description} />
            <section className="loja-plan" id="loja-contratar" aria-labelledby="loja-plan-title">
              <div className="loja-shell loja-plan-grid">
                <div><p className="loja-kicker">CONTRATAÇÃO EXPLÍCITA</p><h2 id="loja-plan-title">Sua loja, com escopo claro antes de contratar.</h2><p>Conheça as condições do serviço antes de contratar. O diagnóstico é gratuito, sem compra automática.</p>
                  {priceLabel && <p>Valor do catálogo: {priceLabel}{data.pricePeriod ? `/${data.pricePeriod}` : ""}.</p>}
                  {data.deliveryDays && <p>Prazo informado no catálogo: {data.deliveryDays}.</p>}
                  {data.conditions && <p className="whitespace-pre-line">{data.conditions}</p>}
                  <div className="loja-plan-actions">
                    {isProduct ? <ProductActionGate product={{slug,name:data.name,category:data.category,price:data.price!,pricePeriod:data.pricePeriod??null,imageUrl:data.imageUrl??null}} intent={{purpose:"diagnosis",source:`product_${slug}_hero`,pagePath:`/servicos/${slug}`,placement:"hero",serviceSlug:slug}} label="Tirar dúvida sobre este serviço" variant="outline" className="w-full" /> : <ServiceCTA serviceSlug={slug} funnels={funnels} location="hero" label={data.ctaLabel} />}
                  </div>
                </div>
                {isProduct ? <ServicePurchasePanel item={{slug,name:data.name,category:data.category,price:data.price!,pricePeriod:data.pricePeriod??null,imageUrl:data.imageUrl??null}} /> : <div className="loja-plan-consult"><p>Escopo e investimento sob consulta.</p><ServiceCTA serviceSlug={slug} funnels={funnels} location="detail" label={data.ctaLabel} /></div>}
              </div>
            </section>
          </>
        ) : isAutomacaoIa ? (
          <>
            <AutomacaoIaExperience title={data.h1} description={data.description} />
            <section className="auto-plan" id="automacao-contratar" aria-labelledby="auto-plan-title">
              <div className="auto-shell auto-plan-grid">
                <div><p className="auto-kicker">CONTRATAÇÃO EXPLÍCITA</p><h2 id="auto-plan-title">Monte o seu cenário, com escopo claro.</h2><p>Conheça as condições do serviço antes de contratar. O diagnóstico é gratuito, sem compra automática — primeiro o seu processo, depois a tecnologia.</p>
                  {priceLabel && <p>Valor do catálogo: {priceLabel}{data.pricePeriod ? `/${data.pricePeriod}` : ""}.</p>}
                  {data.deliveryDays && <p>Prazo informado no catálogo: {data.deliveryDays}.</p>}
                  {data.conditions && <p className="whitespace-pre-line">{data.conditions}</p>}
                  <div className="auto-plan-actions">
                    {isProduct ? <ProductActionGate product={{slug,name:data.name,category:data.category,price:data.price!,pricePeriod:data.pricePeriod??null,imageUrl:data.imageUrl??null}} intent={{purpose:"diagnosis",source:`product_${slug}_hero`,pagePath:`/servicos/${slug}`,placement:"hero",serviceSlug:slug}} label="Tirar dúvida sobre este serviço" variant="outline" className="w-full" /> : <ServiceCTA serviceSlug={slug} funnels={funnels} location="hero" label={data.ctaLabel} />}
                  </div>
                </div>
                {isProduct ? <ServicePurchasePanel item={{slug,name:data.name,category:data.category,price:data.price!,pricePeriod:data.pricePeriod??null,imageUrl:data.imageUrl??null}} /> : <div className="auto-plan-consult"><p>Escopo e investimento sob consulta.</p><ServiceCTA serviceSlug={slug} funnels={funnels} location="detail" label={data.ctaLabel} /></div>}
              </div>
            </section>
          </>
        ) : isProduct ? (
          // Layout de detalhe comercial: galeria à esquerda, informações do serviço à direita.
          <section className="py-10 lg:py-14 scroll-mt-28">
            <div className="mx-auto max-w-6xl px-5 lg:px-8">
              <p className="text-xs uppercase tracking-wider text-primary font-semibold mb-2">{data.category}</p>
              <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] gap-8 lg:gap-12 items-start">
                <div>
                  <ProductGallery key={slug} images={shopImages} productName={data.name} slug={slug} category={data.category} />
                </div>
                <aside className="space-y-5 lg:sticky lg:top-24">
                  <h1 className="text-3xl lg:text-4xl font-bold tracking-tight leading-tight">{data.h1}</h1>
                  <p className="text-base text-muted-foreground leading-relaxed">{data.description}</p>

                  <div className="flex flex-wrap gap-2">
                    {priceLabel && (
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                        <BadgeCheck className="w-4 h-4" />
                        {slug === "site-express" ? "A partir de " : ""}{priceLabel}
                        {data.pricePeriod ? <span className="opacity-70">/{data.pricePeriod}</span> : null}
                      </span>
                    )}
                    {data.deliveryDays && (
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted text-muted-foreground text-sm">
                        <Timer className="w-4 h-4" /> {data.deliveryDays}
                      </span>
                    )}
                  </div>

                  <ServicePurchasePanel
                    item={{
                      slug,
                      name: data.name,
                      category: data.category,
                      price: data.price!,
                      pricePeriod: data.pricePeriod ?? null,
                      imageUrl: data.imageUrl ?? null,
                    }}
                  />

                  <div className="pt-1">
                    <ProductActionGate
                      product={{
                        slug,
                        name: data.name,
                        category: data.category,
                        price: data.price!,
                        pricePeriod: data.pricePeriod ?? null,
                        imageUrl: data.imageUrl ?? null,
                      }}
                      intent={{
                        purpose: "diagnosis",
                        source: `product_${slug}_hero`,
                        pagePath: `/servicos/${slug}`,
                        placement: "hero",
                        serviceSlug: slug,
                      }}
                      label="Tirar dúvida sobre este serviço"
                      variant="outline"
                      className="w-full"
                    />
                  </div>

                  {data.conditions && (
                    <p className="text-xs text-muted-foreground whitespace-pre-line pt-2 border-t border-border">
                      {data.conditions}
                    </p>
                  )}
                </aside>
              </div>
            </div>
          </section>
        ) : (
          <section className="py-16 bg-hero scroll-mt-28">
            <div className="mx-auto max-w-5xl px-5 lg:px-8 text-center">
              <p className="text-xs uppercase tracking-wider text-primary font-semibold">{data.category}</p>
              <h1 className="mt-3 text-4xl lg:text-6xl font-bold tracking-tight">
                {data.h1.split(" ").slice(0, -2).join(" ")}{" "}
                <span className="text-gradient">{data.h1.split(" ").slice(-2).join(" ")}</span>
              </h1>
              <p className="mt-5 text-lg text-muted-foreground max-w-2xl mx-auto">{data.description}</p>

              {(priceLabel || data.deliveryDays) && (
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  {priceLabel && (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary font-semibold text-sm">
                      <BadgeCheck className="w-4 h-4" />
                      {priceLabel}
                      {data.pricePeriod ? <span className="opacity-70">/{data.pricePeriod}</span> : null}
                    </span>
                  )}
                  {data.deliveryDays && (
                    <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-muted text-muted-foreground text-sm">
                      <Timer className="w-4 h-4" /> {data.deliveryDays}
                    </span>
                  )}
                </div>
              )}

              <a
                href={imageHref(data.imageUrl)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Abrir imagem em tamanho real: ${data.imageAlt || data.h1}`}
                className="mt-8 mx-auto max-w-3xl block overflow-hidden rounded-3xl border border-border shadow-elegant bg-muted group"
              >
                <ServiceCoverImage
                  src={data.imageUrl}
                  slug={slug}
                  name={data.name}
                  category={data.category}
                  alt={data.imageAlt || data.h1}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  width={1280}
                  height={720}
                  onImageError={onImageFailure}
                  className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.01]"
                />
              </a>
              <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-3">
                <ServiceCTA
                  serviceSlug={slug}
                  funnels={funnels}
                  location="hero"
                  label={data.ctaLabel}
                />
              </div>
              {data.conditions && (
                <p className="mt-4 text-xs text-muted-foreground max-w-2xl mx-auto whitespace-pre-line">
                  {data.conditions}
                </p>
              )}
            </div>
          </section>
        )}




        {isSiteCreation && <SiteCreationShowcase />}
        <div className={isSiteCreation ? "service-editorial-tail service-editorial-creation" : isSeo ? "service-editorial-tail service-editorial-seo" : undefined}>
        <section className="py-8" aria-labelledby="service-scope-title">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <div className="grid gap-4 rounded-3xl border border-primary/20 bg-card p-6 sm:p-8 lg:grid-cols-[1fr_1fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">Clareza comercial</p>
                <h2 id="service-scope-title" className="mt-2 text-xl font-bold">Escopo e contratação</h2>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{isProduct && !isSiteCreation ? COMMERCIAL_SCOPE_RULE : COMMERCIAL_APPROVAL_RULE}</p>
              </div>
              <div className="rounded-2xl bg-muted/40 p-4">
                <p className="flex items-center gap-2 font-semibold text-sm"><CheckCircle2 className="size-4 text-primary" /> Pontos a confirmar</p>
                <p className="mt-2 text-sm text-muted-foreground">{serviceScopeConfirmations(data.category)}</p>
                <p className="mt-2 text-xs text-muted-foreground">Recursos de terceiros e adicionais somente entram quando expressamente contratados.</p>
              </div>
            </div>
          </div>
        </section>

        {data.problems.length > 0 && <section className="py-12 bg-muted/30">
          <div className="mx-auto max-w-4xl px-5 lg:px-8">
            <h2 className="text-2xl lg:text-3xl font-bold mb-6">O que costuma travar o resultado</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {data.problems.map((p: string) => (
                <div key={p} className="flex items-start gap-3 p-4 rounded-2xl border border-border bg-card">
                  <XCircle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </div>
        </section>}

        {data.benefits.length > 0 && <section className="py-16">
          <div className="mx-auto max-w-4xl px-5 lg:px-8">
            <h2 className="text-2xl lg:text-3xl font-bold mb-6">Possibilidades e benefícios conforme o escopo</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              {data.benefits.map((b: string) => (
                <div key={b} className="flex items-start gap-3 p-4 rounded-2xl border border-border bg-card">
                  <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                  <span className="font-medium">{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>}

        {data.process.length > 0 && <section className="py-16 bg-muted/30">
          <div className="mx-auto max-w-5xl px-5 lg:px-8">
            <h2 className="text-2xl lg:text-3xl font-bold mb-8">Como entregamos</h2>
            <ol className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {data.process.map((p: { step: string; desc: string }, i: number) => (
                <li key={p.step} className="p-5 rounded-2xl border border-border bg-card">
                  <span className="text-xs font-mono text-primary">0{i + 1}</span>
                  <h3 className="mt-2 font-semibold text-lg">{p.step}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">{p.desc}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>}

        {data.richHtml && data.richHtml.trim().length > 0 && (
          <section className="py-16">
            <div className="mx-auto max-w-3xl px-5 lg:px-8">
              {/* Bloco rico migrado de rotas literais; editável no painel (aba SEO). */}
              <div
                className="prose prose-neutral dark:prose-invert max-w-none leading-relaxed"
                // eslint-disable-next-line react/no-danger
                dangerouslySetInnerHTML={{ __html: data.richHtml }}
              />
            </div>
          </section>
        )}


        {!isSiteCreation && (!isProduct || isLojaVirtual || isAutomacaoIa) && data.gallery.length > 0 && (
          <section className="py-16">
            <div className="mx-auto max-w-6xl px-5 lg:px-8">
              <h2 className="text-2xl lg:text-3xl font-bold mb-6">Galeria</h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.gallery
                  .filter((g: GalleryItem) => g.url)
                  .map((g: GalleryItem, i: number) => (
                    <a
                      key={`${g.path}-${i}`}
                      href={imageHref(g.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Abrir em tamanho real: ${g.alt || `${data.name} — imagem ${i + 1}`}`}
                      className="block overflow-hidden rounded-2xl border border-border bg-muted cursor-zoom-in group"
                    >
                      <ServiceCoverImage
                        src={g.url}
                        slug={slug}
                        name={data.name}
                        category={data.category}
                        alt={g.alt || `${data.name} — imagem ${i + 1}`}
                        loading="lazy"
                        width={640}
                        height={400}
                        onImageError={onImageFailure}
                        className="w-full h-auto object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                    </a>
                  ))}
              </div>
            </div>
          </section>
        )}

        {data.sections.length > 0 && (
          <section className="py-16 bg-muted/20">
            <div className="mx-auto max-w-3xl px-5 lg:px-8 space-y-10">
              {data.sections.map((sec: { title: string; body: string }, i: number) => (
                <article key={`${sec.title}-${i}`}>
                  {sec.title && <h2 className="text-2xl lg:text-3xl font-bold mb-4">{sec.title}</h2>}
                  {sec.body && (
                    <div className="prose prose-neutral dark:prose-invert max-w-none whitespace-pre-line text-muted-foreground leading-relaxed">
                      {sec.body}
                    </div>
                  )}
                </article>
              ))}
            </div>
          </section>
        )}



        <WorkProcess className="bg-muted/20" />

        <ServiceKnowledge serviceSlug={slug} />

        {data.faq.length > 0 && <section className="py-16">
          <div className="mx-auto max-w-3xl px-5 lg:px-8">
            <h2 className="text-2xl lg:text-3xl font-bold mb-8 flex items-center gap-3">
              <HelpCircle className="w-7 h-7 text-primary" /> Perguntas frequentes
            </h2>
            <Accordion type="single" collapsible className="space-y-3">
              {data.faq.map((f: { q: string; a: string }, i: number) => (
                <AccordionItem
                  key={f.q}
                  value={`faq-${i}`}
                  className="rounded-2xl border border-border bg-card px-5 border-b"
                >
                  <AccordionTrigger className="text-left font-semibold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground leading-relaxed">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>

          </div>
        </section>}

        {hasGeo && (
          <section className="py-16 bg-muted/30">
            <div className="mx-auto max-w-5xl px-5 lg:px-8">
              <h2 className="text-2xl lg:text-3xl font-bold mb-2 flex items-center gap-3">
                <MapPin className="w-6 h-6 text-primary" /> {data.name} por cidade
              </h2>
              <p className="text-muted-foreground mb-6">Páginas dedicadas com contexto local para empresas em cada região.</p>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {Object.values(CITIES).map((c) => (
                  <Link
                    key={c.slug}
                    to="/$city/$service"
                    params={{ city: c.slug, service: slug }}
                    className="flex items-center justify-between p-4 rounded-2xl border border-border bg-card hover:border-primary transition-colors"
                  >
                    <div>
                      <p className="font-semibold">{data.name} em {c.name}</p>
                      <p className="text-xs text-muted-foreground">{c.state} · {c.region}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </Link>
                ))}
              </div>
              <div className="mt-6 text-sm">
                <Link to="/cidades" className="text-primary story-link">Ver todas as cidades</Link>
              </div>
            </div>
          </section>
        )}

        <section className="py-16">
          <div className="mx-auto max-w-6xl px-5 lg:px-8">
            <div className="flex items-end justify-between mb-6 gap-4">
              <div>
                <h2 className="text-2xl lg:text-3xl font-bold">Você também pode gostar</h2>
                <p className="text-sm text-muted-foreground mt-1">
                  Recomendações que combinam com {data.name.toLowerCase()}.
                </p>
              </div>
            </div>
            <div ref={relatedRef} className="min-h-[18rem]">
              {relatedReady ? (
                <Suspense fallback={<div className="min-h-[18rem]" aria-hidden="true" />}>
                  <RelatedServicesCarousel items={otherSvcs} />
                </Suspense>
              ) : (
                <div className="min-h-[18rem]" aria-hidden="true" />
              )}
            </div>
            {showPweCrossLink ? (
              <aside className="mt-8 flex flex-col gap-4 rounded-2xl border border-primary/20 bg-primary/[0.04] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary">Pacote complementar</p>
                  <h3 className="mt-2 text-xl font-bold">Presença Web Essencial</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Conheça uma opção integrada da 0WEB para estruturar site, conteúdo e presença digital.</p>
                </div>
                <Link to="/presenca-web-essencial" className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full border border-primary/30 px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">
                  Conhecer pacote <ArrowRight className="h-4 w-4" />
                </Link>
              </aside>
            ) : null}
            {showGeoCampaignCrossLink ? (
              <aside className="mt-6 flex flex-col gap-4 rounded-2xl border border-cyan-500/25 bg-gradient-to-br from-slate-950 to-blue-950 p-5 text-white sm:flex-row sm:items-center sm:justify-between sm:p-6">
                <div className="max-w-2xl">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">Estratégia complementar</p>
                  <h3 className="mt-2 text-xl font-bold">GEO Intelligence 360°</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-200">
                    Conheça uma estratégia complementar de pesquisa, conteúdo e referências públicas para ampliar a preparação da sua empresa para experiências de busca com inteligência artificial. Não substitui SEO nem garante citações ou posições.
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-2">
                  <a href={geoCampaignHref("service-" + slug)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
                    Conhecer GEO <ArrowRight className="h-4 w-4" />
                  </a>
                  {isSeo ? <a href="#seo-diagnostico" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white">Diagnóstico de SEO ↗</a> : isSiteCreation ? <SiteCreationFunnelCTA entry="footer" need="invisivel" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white">Preencher briefing ↗</SiteCreationFunnelCTA> : (
                  <a href={geoFunnelHref("service-" + slug)} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-200 hover:text-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
                    Preencher briefing
                  </a>
                  )}
                </div>
              </aside>
            ) : null}
            <div className="mt-10 flex justify-center">
              {isSeo ? (
                <a href="#seo-diagnostico" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Solicitar diagnóstico de SEO ↗</a>
              ) : isProduct && !isSiteCreation ? (
                <ProductActionGate
                  product={{
                    slug,
                    name: data.name,
                    category: data.category,
                    price: data.price!,
                    pricePeriod: data.pricePeriod ?? null,
                    imageUrl: data.imageUrl ?? null,
                  }}
                  intent={{
                    purpose: "diagnosis",
                    source: `product_${slug}_related`,
                    pagePath: `/servicos/${slug}`,
                    placement: "section",
                    serviceSlug: slug,
                  }}
                  label="Tirar dúvida sobre este serviço"
                  variant="outline"
                />
              ) : isSiteCreation ? (
                <SiteCreationFunnelCTA entry="footer" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground">Solicitar diagnóstico ↗</SiteCreationFunnelCTA>
              ) : (
                <ServiceCTA
                  serviceSlug={slug}
                  funnels={funnels}
                  location="detail"
                  label={data.ctaLabel}
                />
              )}
            </div>
          </div>
        </section>

        {!isSiteCreation && !isSeo && !isLojaVirtual && !isAutomacaoIa && (
          <>{!isProduct && <CTA />}</>
        )}
        </div>
      </main>
      <Footer />
</div>
  );
}
