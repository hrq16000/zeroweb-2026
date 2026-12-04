// Página dedicada — criação de artes, reestruturação e gestão de redes sociais
import { createFileRoute, Link } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import {
  CheckCircle2, ArrowRight, Sparkles, Instagram, Facebook, Linkedin,
  Calendar, BarChart3, MessageCircle, Camera, Palette, Video, Hash,
  Users, ShieldCheck, Star, Flame,
  FileText, Check, Minus, Heart, Eye, MessageSquare, MousePointerClick,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { trackEvent } from "@/lib/analytics";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";
import { AddToCartButton } from "@/components/site/AddToCartButton";
import {
  SOCIAL_MEDIA_OFFERS as PLANS,
  SOCIAL_MEDIA_DESCRIPTION,
  SOCIAL_MEDIA_FAQ as FAQ,
  socialOfferPrice,
  type SocialMediaOffer,
} from "@/lib/social-media-offers";

const RedesSimulator = lazy(() =>
  import("@/components/site/RedesSimulator").then(({ RedesSimulator }) => ({ default: RedesSimulator })),
);
const TITLE = "Artes para Instagram e Gestão de Redes Sociais · 0WEB";
const DESC = SOCIAL_MEDIA_DESCRIPTION;
const URL = "https://0web.com.br/servicos/gestao-redes-sociais";

// Fotografias editoriais ilustrativas do Unsplash; não documentam a equipe 0WEB.
const HERO_IMG =
  "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=1200&q=80";
const HERO_IMG_720 = "https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?auto=format&fit=crop&w=720&q=80";
const GALLERY = [
  { src: "https://images.unsplash.com/photo-1611605698335-8b1569810432?auto=format&fit=crop&w=900&q=80", alt: "Equipe planejando posts para Instagram" },
  { src: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=900&q=80", alt: "Reunião de planejamento editorial" },
  { src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=900&q=80", alt: "Análise de métricas de redes sociais" },
  { src: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=900&q=80", alt: "Gravação de reels para Instagram" },
  { src: "https://images.unsplash.com/photo-1432888622747-4eb9a8efeb07?auto=format&fit=crop&w=900&q=80", alt: "Smartphone com feed do Instagram" },
  { src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=900&q=80", alt: "Equipe criativa de redes sociais" },
];

function planCartItem(plan: SocialMediaOffer) {
  return {
    slug: "gestao-redes-sociais",
    variantId: plan.id,
    variantLabel: plan.name,
    name: `Criação de artes — ${plan.name}`,
    category: "Social",
    price: plan.price,
    pricePeriod: "mês",
    imageUrl: HERO_IMG,
  };
}

const BENEFITS = [
  { icon: Palette, t: "Criação de artes", d: "Peças estáticas personalizadas com os materiais e textos do cliente." },
  { icon: Calendar, t: "Planejamento editorial", d: "Contratado na gestão, com temas e calendário definidos em proposta." },
  { icon: Video, t: "Vídeos e reels", d: "Produção e edição sob orçamento específico." },
  { icon: MessageCircle, t: "Publicação e gerenciamento", d: "Serviços de gestão separados da criação de artes." },
  { icon: BarChart3, t: "Acompanhamento", d: "Métricas e relatórios conforme o escopo contratado." },
  { icon: ShieldCheck, t: "Escopo transparente", d: "Você escolhe a entrega necessária; serviços adicionais são orçados separadamente." },
];

const PROCESS = [
  { n: "01", t: "Escolha do serviço", d: "Definimos se você precisa somente de artes, reestruturação ou gestão." },
  { n: "02", t: "Materiais e escopo", d: "Confirmamos materiais, quantidade e responsabilidades antes de começar." },
  { n: "03", t: "Produção", d: "Criamos as peças ou executamos os serviços contratados." },
  { n: "04", t: "Aprovação", d: "As artes são entregues ao cliente; programação e publicação somente na gestão contratada." },
  { n: "05", t: "Acompanhamento", d: "Revisão de perfil, métricas e otimizações somente quando previstas na proposta." },
];

export const Route = createFileRoute("/servicos/gestao-redes-sociais")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: HERO_IMG },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: HERO_IMG },
    ],
    links: [
      { rel: "canonical", href: URL },
      { rel: "alternate", hrefLang: "pt-BR", href: URL },
      { rel: "alternate", hrefLang: "x-default", href: URL },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Gestão de Redes Sociais",
          serviceType: "Gestão de Redes Sociais",
          url: URL,
          provider: { "@type": "Organization", name: "0WEB Marketing Digital", url: "https://0web.com.br" },
          areaServed: "BR",
          description: DESC,

          offers: PLANS.filter((p) => p.mode === "fixed").map((p) => ({
            "@type": "Offer",
            name: `Criação de artes — ${p.name}`,
            description: p.features.join(". ") + ". Não inclui " + p.exclusions.join("; "),
            price: p.price,
            priceCurrency: "BRL",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: p.price,
              priceCurrency: "BRL",
              unitText: "MONTH",
            },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Início", item: "https://0web.com.br/" },
            { "@type": "ListItem", position: 2, name: "Serviços", item: "https://0web.com.br/servicos" },
            { "@type": "ListItem", position: 3, name: "Gestão de Redes Sociais", item: URL },
          ],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
    ],
  }),
  component: GestaoRedesSociaisPage,
});

function GestaoRedesSociaisPage() {
  const simulatorSectionRef = useRef<HTMLElement | null>(null);
  const [simulatorReady, setSimulatorReady] = useState(false);

  useEffect(() => {
    const target = simulatorSectionRef.current;
    if (!target) return;
    if (typeof IntersectionObserver === "undefined") {
      setSimulatorReady(true);
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        setSimulatorReady(true);
        observer.disconnect();
      }
    }, { rootMargin: "500px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#1a0b2e] via-[#0f0c29] to-[#1f1147] text-white">
        <div className="absolute inset-0 bg-mesh opacity-20" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <div>
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-fuchsia-400">
              <Flame className="w-3.5 h-3.5" /> Artes, conteúdo e gestão sob medida
            </p>
            <h1 className="mt-4 font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Artes e gestão de <span className="text-fuchsia-400">Redes Sociais</span>
            </h1>
            <p className="mt-5 text-lg text-white/80 max-w-xl">
              <strong className="text-white">4 artes estáticas por R$ 150/mês</strong>, somente criação. Reestruturação do perfil e gestão profissional são serviços separados, com orçamento próprio.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <Instagram className="w-6 h-6 text-fuchsia-300" />
              <Facebook className="w-6 h-6 text-fuchsia-300" />
              <Linkedin className="w-6 h-6 text-fuchsia-300" />
              <span className="text-xs text-white/60 uppercase tracking-wider">Instagram · Facebook · TikTok · LinkedIn</span>
            </div>

            {/* Reserve the same two CTA columns before and after web fonts load. */}
            <div className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap" data-social-hero-actions>
              <a
                href="#planos"
                className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full bg-fuchsia-400 text-slate-900 font-bold px-2 sm:px-6 py-3.5 text-center shadow-glow-primary hover:scale-[1.02] transition"
              >
                Escolher plano <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#planos"
                onClick={() => trackEvent("cta_click", { label: "Ver planos", location: "redes_hero" })}
                className="inline-flex min-w-0 items-center justify-center gap-2 rounded-full border border-white/30 text-white font-semibold px-2 sm:px-6 py-3.5 text-center hover:bg-white/10 transition"
              >
                Ver as 4 opções
              </a>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm text-white/70">
              <Star className="w-4 h-4 text-fuchsia-300 fill-current" />
              <Star className="w-4 h-4 text-fuchsia-300 fill-current" />
              <Star className="w-4 h-4 text-fuchsia-300 fill-current" />
              <Star className="w-4 h-4 text-fuchsia-300 fill-current" />
              <Star className="w-4 h-4 text-fuchsia-300 fill-current" />
              <span className="ml-1">Criação, reestruturação ou gestão · escopos distintos</span>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-6 bg-gradient-to-tr from-fuchsia-500/30 to-primary/30 rounded-[3rem] blur-3xl" />
            <img
              src={HERO_IMG}
              srcSet={`${HERO_IMG_720} 720w, ${HERO_IMG} 1200w`}
              sizes="(min-width: 1024px) 50vw, calc(100vw - 2.5rem)"
              alt="Equipe de social media planejando conteúdo profissional para Instagram"
              width={1200}
              height={1200}
              loading="eager"
              fetchPriority="high"
              decoding="async"
              className="relative w-full aspect-square object-cover rounded-3xl shadow-2xl ring-1 ring-white/10"
            />
          </div>
        </div>
      </section>

      {/* O QUE INCLUI */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Serviços que você pode contratar</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              Opções de conteúdo para <span className="text-gradient">fortalecer sua presença digital</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Escolha apenas as entregas de que precisa. Nem todos os serviços estão incluídos nos pacotes de artes.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {BENEFITS.map((b, i) => (
              <motion.div
                key={b.t}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group rounded-2xl border border-border bg-card p-6 hover:-translate-y-1 hover:shadow-elegant transition"
              >
                <span className="grid place-items-center w-11 h-11 rounded-xl bg-gradient-primary text-primary-foreground shadow-glow-primary">
                  <b.icon className="w-5 h-5" />
                </span>
                <h3 className="mt-4 font-semibold text-lg flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" /> {b.t}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{b.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA EDITORIAL ILUSTRATIVA */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Referências visuais</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              Conteúdo, estratégia e <span className="text-gradient">colaboração</span>
            </h2>
            <p className="mt-3 text-muted-foreground">
              Fotografias ilustrativas do Unsplash. As pessoas e ambientes retratados não representam a equipe, a sede ou trabalhos realizados pela 0WEB.
            </p>
          </div>

          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {GALLERY.map((g, i) => (
              <motion.div
                key={g.src}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group relative overflow-hidden rounded-2xl aspect-[4/3] ring-1 ring-border"
              >
                <img
                  src={g.src}
                  alt={`Fotografia ilustrativa do Unsplash: ${g.alt}. Não retrata a equipe 0WEB.`}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section id="planos" className="py-20 bg-surface scroll-mt-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-fuchsia-700">
              <Sparkles className="w-3.5 h-3.5" /> 4 opções comerciais para sua marca
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              Criação de artes a partir de <span className="text-gradient">R$ 150/mês</span>
            </h2>
            <p className="mt-3 text-muted-foreground">Pacotes de artes mensais · reestruturação pontual · gestão sob proposta</p>
          </div>

          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PLANS.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
                className={[
                  "relative rounded-3xl p-7 flex flex-col",
                  p.highlight
                    ? "bg-gradient-to-br from-slate-950 to-fuchsia-950 text-white ring-2 ring-fuchsia-400 shadow-2xl lg:-translate-y-3"
                    : "bg-card border border-border shadow-elegant",
                ].join(" ")}
              >
                {p.badge && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-fuchsia-400 text-slate-900 text-[11px] font-bold uppercase tracking-wider px-3 py-1 shadow">
                    {p.badge}
                  </span>
                )}
                <h3 className={["text-xl font-bold", p.highlight ? "text-white" : ""].join(" ")}>{p.name}</h3>
                <p className={["mt-2 text-sm leading-relaxed min-h-[3rem]", p.highlight ? "text-white/80" : "text-muted-foreground"].join(" ")}>
                  {p.tagline}
                </p>
                <div className="mt-5 flex flex-wrap items-baseline gap-1">
                  {p.mode === "quote" && <span className="w-full text-xs font-semibold">A partir de</span>}
                  <span className={["text-sm", p.highlight ? "text-white/70" : "text-muted-foreground"].join(" ")}>R$</span>
                  <span className="text-5xl font-display font-black tracking-tight">{p.price.toLocaleString("pt-BR")}</span>
                  <span className={["text-sm ml-1", p.highlight ? "text-white/70" : "text-muted-foreground"].join(" ")}>{p.period === "mês" ? "/mês" : " · único"}</span>
                </div>
                <ul className="mt-6 space-y-2.5 text-sm flex-1">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-start gap-2">
                      <CheckCircle2 className={["w-4 h-4 mt-0.5 shrink-0", p.highlight ? "text-fuchsia-300" : "text-emerald-500"].join(" ")} />
                      <span className={p.highlight ? "text-white/90" : ""}>{f}</span>
                    </li>
                  ))}
                </ul>
                {p.mode === "fixed" && <p className="mt-4 text-xs text-muted-foreground">Somente artes. Não inclui legendas, publicação, gestão ou reorganização do perfil.</p>}
                {p.mode === "fixed" ? (<AddToCartButton
                  item={planCartItem(p)}
                  variant="default"
                  className={[
                    "mt-7 w-full rounded-full font-bold transition hover:scale-[1.02]",
                    p.highlight
                      ? "bg-fuchsia-400 text-slate-900 hover:bg-fuchsia-300"
                      : "bg-foreground text-background",
                  ].join(" ")}
                />) : (
                  <FunnelCTAButton
                    pageType="service"
                    serviceSlug="gestao-redes-sociais"
                    label="Solicitar proposta"
                    location={`redes_sociais_${p.id}`}
                    intent={{ purpose: "proposal", source: `redes_sociais_${p.id}`, pagePath: "/servicos/gestao-redes-sociais", placement: "section", serviceSlug: "gestao-redes-sociais" }}
                    context={{ "Serviço selecionado": p.name, "Investimento inicial": socialOfferPrice(p), "Escopo": p.features.join("; ") }}
                    className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-fuchsia-400 px-4 py-3 font-bold text-slate-900"
                  />
                )}
              </motion.div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3">
            <p className="text-center text-sm text-muted-foreground">
              Precisa de algo personalizado? Monte um plano sob medida em 1 minuto.
            </p>
            <FunnelCTAButton
              pageType="service"
              serviceSlug="gestao-redes-sociais"
              label="Montar plano sob medida"
              location="redes_sociais_plano_custom"
              intent={{
                purpose: "proposal",
                source: "redes_sociais_plano_custom",
                pagePath: "/servicos/gestao-redes-sociais",
                placement: "section",
                serviceSlug: "gestao-redes-sociais",
              }}
            />
            <noscript>
              <a href="/contato?purpose=proposal&source=redes_sociais_plano_custom" className="text-primary font-semibold underline">
                Fale com a gente
              </a>
            </noscript>
          </div>

        </div>
      </section>

      {/* ENTREGÁVEIS DETALHADOS POR PLANO */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Entregáveis reais</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              O que <span className="text-gradient">exatamente</span> cada opção contempla
            </h2>
            <p className="mt-3 text-muted-foreground">
              Pacotes fixos de artes têm quantidade definida. Reestruturação e gestão dependem de proposta aprovada.
            </p>
          </div>

          <div className="mt-10 grid lg:grid-cols-2 gap-5">
            {PLANS.map((p) => (
              <div key={p.id} className={`rounded-3xl border ${p.highlight ? "border-fuchsia-400" : "border-border"} bg-card p-7 shadow-sm`}>
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h3 className="text-2xl font-bold">{p.name}</h3>
                  <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                    {socialOfferPrice(p)}
                  </span>
                </div>

                <div className="mt-5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2">{p.mode === "fixed" ? "Inclui no mês" : "Escopo sujeito à proposta"}</p>
                  <ul className="space-y-2 text-sm">
                    {p.features.map((m) => (
                      <li key={m} className="flex items-start gap-2">
                        <Check className="w-4 h-4 mt-0.5 text-emerald-500 shrink-0" />
                        <span>{m}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {p.exclusions.length > 0 && (
                  <div className="mt-5">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">Não incluso</p>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {p.exclusions.map((n) => (
                        <li key={n} className="flex items-start gap-2">
                          <Minus className="w-3.5 h-3.5 mt-0.5 shrink-0" />
                          <span>{n}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          <CtaStrip
            location="redes_pos_entregaveis"
            title="Quer uma proposta com escopo definido?"
            sub="Solicite uma proposta com entregáveis, responsabilidades e preço final definidos."
          />
        </div>
      </section>


      {/* TABELA COMPARATIVA */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Compare lado a lado</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              O que <span className="text-gradient">muda</span> entre os planos
            </h2>
          </div>

          <div className="mt-10 overflow-x-auto rounded-3xl border border-border bg-card shadow-elegant">
            <table className="w-full text-sm min-w-[820px]">
              <thead>
                <tr className="bg-muted/50 text-left">
                  <th className="p-4 font-semibold">Critério</th>
                  {PLANS.map((p) => <th key={p.id} className="p-4 font-semibold text-center">{p.name}</th>)}
                </tr>
              </thead>
              <tbody className="[&_tr:nth-child(even)]:bg-muted/20">
                {[
                  ["Artes estáticas / mês", "4", "8", "—", "Sob proposta"],
                  ["Cliente fornece temas e textos", "Sim", "Sim", "—", "Conforme proposta"],
                  ["Publicação pela 0WEB", "—", "—", "—", "Conforme proposta"],
                  ["Revisão de bio e destaques", "—", "—", "Conforme proposta", "À parte"],
                  ["Planejamento e legendas", "—", "—", "—", "Conforme proposta"],
                  ["Reels, stories, relatórios e DMs", "—", "—", "—", "Sob orçamento"],
                  ["Tráfego pago e verba de anúncios", "—", "—", "—", "À parte"],
                  ["Investimento", ...PLANS.map(socialOfferPrice)],
                ].map(([crit, ...vals]) => (
                  <tr key={crit} className="border-t border-border">
                    <td className="p-4 font-medium">{crit}</td>
                    {vals.map((v, i) => (
                      <td
                        key={i}
                        className={[
                          "p-4 text-center",
                          i === 1 ? "bg-fuchsia-50/50 dark:bg-fuchsia-950/20 font-semibold" : "",
                          v === "—" ? "text-muted-foreground" : "",
                        ].join(" ")}
                      >
                        {v === "—" ? <Minus className="w-4 h-4 mx-auto" /> : v}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Reestruturação e gestão: valores iniciais, com escopo e condições definidos na proposta.
          </p>

          <CtaStrip
            location="redes_pos_comparativo"
            title="Na dúvida entre criação de artes e gestão?"
            sub="Te ajudamos a escolher com base no seu volume real de conteúdo e canais."
            variant="muted"
          />
        </div>
      </section>

      {/* EXEMPLOS REAIS — calendário, métricas, relatório */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">

          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Como é na prática</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              Veja o que <span className="text-gradient">você recebe</span> de verdade
            </h2>
            <p className="mt-3 text-muted-foreground">
              Modelos ilustrativos de calendário e relatório para serviços de gestão, quando contratados. Não representam resultados reais de clientes.
            </p>
          </div>

          {/* Calendário editorial mockup */}
          <div className="mt-12 grid lg:grid-cols-2 gap-8 items-start">
            <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-fuchsia-500" />
                  <h3 className="font-bold">Calendário editorial · Novembro</h3>
                </div>
                <span className="text-[11px] text-emerald-600 font-semibold bg-emerald-50 dark:bg-emerald-950/30 px-2 py-1 rounded-full">
                  Exemplo ilustrativo
                </span>
              </div>
              <div className="grid grid-cols-7 gap-1 text-[11px]">
                {["S", "T", "Q", "Q", "S", "S", "D"].map((d, i) => (
                  <div key={i} className="text-center font-semibold text-muted-foreground p-1">{d}</div>
                ))}
                {Array.from({ length: 30 }).map((_, i) => {
                  const day = i + 1;
                  const posts: Record<number, { tipo: string; cor: string }> = {
                    3: { tipo: "Reel", cor: "bg-fuchsia-500" },
                    5: { tipo: "Post", cor: "bg-blue-500" },
                    7: { tipo: "Story", cor: "bg-amber-400" },
                    10: { tipo: "Carrossel", cor: "bg-emerald-500" },
                    12: { tipo: "Reel", cor: "bg-fuchsia-500" },
                    14: { tipo: "Post", cor: "bg-blue-500" },
                    17: { tipo: "Story", cor: "bg-amber-400" },
                    19: { tipo: "Carrossel", cor: "bg-emerald-500" },
                    21: { tipo: "Reel", cor: "bg-fuchsia-500" },
                    24: { tipo: "Post", cor: "bg-blue-500" },
                    26: { tipo: "Story", cor: "bg-amber-400" },
                    28: { tipo: "Carrossel", cor: "bg-emerald-500" },
                  };
                  const p = posts[day];
                  return (
                    <div
                      key={day}
                      className="aspect-square rounded-md border border-border p-1 flex flex-col items-start hover:bg-muted/40 transition"
                    >
                      <span className="text-[10px] text-muted-foreground">{day}</span>
                      {p && (
                        <span className={`mt-auto w-full text-[8px] text-white font-bold px-1 py-0.5 rounded ${p.cor} truncate`}>
                          {p.tipo}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4 flex flex-wrap gap-3 text-[11px]">
                {[
                  ["bg-fuchsia-500", "Reels"],
                  ["bg-blue-500", "Posts"],
                  ["bg-emerald-500", "Carrosséis"],
                  ["bg-amber-400", "Stories"],
                ].map(([c, l]) => (
                  <span key={l} className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-sm ${c}`} /> {l}
                  </span>
                ))}
              </div>
            </div>

            {/* Painel de métricas mockup */}
            <div className="rounded-3xl border border-border bg-card p-6 shadow-elegant">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-fuchsia-500" />
                  <h3 className="font-bold">Performance · Últimos 30 dias</h3>
                </div>
                <span className="text-[11px] text-fuchsia-600 font-semibold">@suamarca</span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {[
                  { icon: Eye, label: "Alcance", v: "47.2k", delta: "+38%", color: "text-emerald-500" },
                  { icon: Heart, label: "Curtidas", v: "3.1k", delta: "+22%", color: "text-emerald-500" },
                  { icon: MessageSquare, label: "Comentários", v: "284", delta: "+51%", color: "text-emerald-500" },
                  { icon: MousePointerClick, label: "Cliques no link", v: "612", delta: "+14%", color: "text-emerald-500" },
                ].map((m) => (
                  <div key={m.label} className="rounded-xl border border-border p-3">
                    <div className="flex items-center gap-2 text-muted-foreground text-[11px]">
                      <m.icon className="w-3.5 h-3.5" /> {m.label}
                    </div>
                    <p className="mt-1.5 text-2xl font-display font-black">{m.v}</p>
                    <p className={`text-[11px] font-semibold ${m.color}`}>{m.delta} vs. mês anterior</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-muted/40 p-4">
                <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
                  Engajamento por formato
                </p>
                <div className="space-y-2">
                  {[
                    { l: "Reels", pct: 92 },
                    { l: "Carrosséis", pct: 71 },
                    { l: "Posts", pct: 48 },
                    { l: "Stories", pct: 34 },
                  ].map((b) => (
                    <div key={b.l}>
                      <div className="flex items-center justify-between text-[11px]">
                        <span>{b.l}</span>
                        <span className="font-semibold">{b.pct}%</span>
                      </div>
                      <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-fuchsia-500 to-purple-600"
                          style={{ width: `${b.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <p className="mt-3 text-[10px] text-muted-foreground italic">
                * Dados fictícios, apenas para ilustrar um modelo de relatório.
              </p>
            </div>
          </div>

          {/* Layout de relatório */}
          <div className="mt-8 rounded-3xl border border-border bg-card p-6 lg:p-8 shadow-elegant">
            <div className="flex items-center gap-2 mb-5">
              <FileText className="w-5 h-5 text-fuchsia-500" />
              <h3 className="font-bold">Modelo ilustrativo de relatório · conforme contrato</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {[
                { n: "01", t: "Capa & resumo executivo", d: "Visão de 30 segundos para a diretoria" },
                { n: "02", t: "Métricas principais", d: "Alcance, engajamento, seguidores, mensagens" },
                { n: "03", t: "Top 3 posts do mês", d: "O que mais funcionou e por quê" },
                { n: "04", t: "Análise por formato", d: "Performance de Reels, posts e stories" },
                { n: "05", t: "Comunidade", d: "Crescimento, perfil de quem te segue, principais DMs" },
                { n: "06", t: "Concorrência", d: "O que players do seu nicho estão fazendo" },
                { n: "07", t: "Aprendizados", d: "O que mudamos com base nos dados" },
                { n: "08", t: "Próximos passos", d: "Plano editorial e foco do próximo mês" },
              ].map((s) => (
                <div key={s.n} className="rounded-2xl bg-muted/30 p-4 hover:bg-muted/50 transition">
                  <span className="text-[10px] font-bold text-fuchsia-500">PG {s.n}</span>
                  <p className="mt-1 font-semibold text-sm">{s.t}</p>
                  <p className="mt-1 text-[11px] text-muted-foreground leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>

          <CtaStrip
            location="redes_pos_exemplos"
            title="Precisa de acompanhamento e relatórios?"
            sub="Solicite uma proposta de gestão conforme sua necessidade."
          />
        </div>
      </section>


      {/* SIMULADOR */}
      <section ref={simulatorSectionRef} className="py-20 bg-gradient-to-br from-muted/30 to-fuchsia-50/30 dark:from-slate-900/40 dark:to-fuchsia-950/20">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          {simulatorReady ? (
            <Suspense fallback={<div className="min-h-[42rem]" aria-hidden="true" />}>
              <RedesSimulator />
            </Suspense>
          ) : (
            <div className="min-h-[42rem]" aria-hidden="true" />
          )}
        </div>
      </section>

      {/* PROCESSO */}
      <section className="py-20">

        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Como trabalhamos</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              Do briefing ao <span className="text-gradient">resultado</span>
            </h2>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {PROCESS.map((s) => (
              <div key={s.n} className="rounded-2xl border border-border bg-card p-5">
                <span className="text-xs font-bold text-primary">{s.n}</span>
                <h3 className="mt-2 font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NÚMEROS */}
      <section className="py-16 bg-surface">
        <div className="mx-auto max-w-5xl px-5 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {[
            { icon: Palette, n: "4", t: "Artes por R$ 150/mês" },
            { icon: Hash, n: "8", t: "Artes por R$ 300/mês" },
            { icon: Users, n: "Pontual", t: "Reestruturação sob proposta" },
            { icon: Calendar, n: "Mensal", t: "Gestão sob proposta" },
          ].map((s) => (
            <div key={s.t}>
              <s.icon className="w-7 h-7 mx-auto text-primary" />
              <p className="mt-3 text-3xl font-display font-black">{s.n}</p>
              <p className="text-sm text-muted-foreground">{s.t}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <h2 className="text-3xl font-bold text-center">Perguntas frequentes</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer font-semibold flex items-center justify-between gap-4">
                  <span>{f.q}</span>
                  <ArrowRight className="w-4 h-4 transition group-open:rotate-90 shrink-0" />
                </summary>
                <p className="mt-3 text-muted-foreground leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20 bg-gradient-to-br from-fuchsia-600 to-purple-700 text-white">
        <div className="mx-auto max-w-3xl px-5 lg:px-8 text-center">
          <Camera className="w-10 h-10 mx-auto" />
          <h2 className="mt-4 text-3xl sm:text-4xl font-bold">Pronto para ativar sua marca?</h2>
          <p className="mt-3 text-white/90 max-w-xl mx-auto">
            Escolha 4 artes estáticas por R$ 150/mês ou solicite uma proposta de reestruturação e gestão.
          </p>
          <a
            href="#planos"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-white text-fuchsia-700 font-bold px-7 py-4 hover:scale-[1.02] transition"
          >
            Escolher plano <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </section>

      <Footer />
</div>
  );
}

function CtaStrip({
  location,
  title,
  sub,
  variant = "default",
}: {
  location: string;
  title: string;
  sub: string;
  variant?: "default" | "muted";
}) {
  return (
    <div
      className={[
        "mt-10 rounded-3xl p-6 lg:p-8 flex flex-col lg:flex-row gap-5 lg:items-center lg:justify-between",
        variant === "muted"
          ? "bg-card border border-border shadow-elegant"
          : "bg-gradient-to-br from-fuchsia-600 to-purple-700 text-white shadow-2xl",
      ].join(" ")}
    >
      <div className="max-w-xl">
        <h3 className="text-xl lg:text-2xl font-bold">{title}</h3>
        <p className={["mt-1.5 text-sm", variant === "muted" ? "text-muted-foreground" : "text-white/85"].join(" ")}>
          {sub}
        </p>
      </div>
      <div className="flex flex-wrap gap-3 shrink-0">
        <FunnelCTAButton
          intent={{ purpose: "proposal", source: location, pagePath: "/servicos/gestao-redes-sociais", placement: "section", serviceSlug: "gestao-redes-sociais" }}
          label="Iniciar diagnóstico"
          location={location}
          className={[
            "inline-flex items-center gap-2 rounded-full font-bold px-5 py-3 transition hover:scale-[1.02]",
            variant === "muted"
              ? "bg-fuchsia-500 text-white"
              : "bg-white text-fuchsia-700",
          ].join(" ")}
        />
        <Link
          to="/solicitar-diagnostico"
          onClick={() => trackEvent("cta_click", { label: "Solicitar diagnóstico", location })}
          className={[
            "inline-flex items-center gap-2 rounded-full font-semibold px-5 py-3 transition hover:scale-[1.02] border",
            variant === "muted"
              ? "border-border bg-background hover:bg-muted"
              : "border-white/40 text-white hover:bg-white/10",
          ].join(" ")}
        >
          Solicitar diagnóstico <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
  );
}

