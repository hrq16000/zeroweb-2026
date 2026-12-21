import { GOOGLE_BUSINESS_ONE_TIME_PRICE } from "@/lib/service-commercial-scope";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  CheckCircle2, MapPin, MessageCircle, Phone, ShieldCheck,
  TrendingUp, Sparkles, Flame, ArrowRight,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { RelatedLinksGrid } from "@/components/site/RelatedLinksGrid";
import { trackEvent } from "@/lib/analytics";
// JPEG institucional versionado: o antigo asset Lovable da capa retornava HTTP 502.
import coverLocal from "@/assets/cover-local.jpg";
import { absUrl } from "@/lib/seo";
import { AddToCartButton } from "@/components/site/AddToCartButton";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";
import { geoCampaignHref } from "@/lib/geo-campaign-links";

const TITLE = "Google Meu Negócio para Empresas · 0WEB Marketing Digital";
const DESC =
  "A 0WEB configura e otimiza o Google Meu Negócio para sua empresa aparecer no Maps, gerar confiança e atrair clientes. Planos a partir de R$247/mês.";
const URL = "https://0web.com.br/servicos/google-meu-negocio";

const GMB_UNICO_PRODUCT = {
  slug: "google-meu-negocio",
  variantId: "plano-unico",
  variantLabel: "Plano Único",
  name: "Google Meu Negócio — Plano Único",
  category: "Marketing Local",
  price: GOOGLE_BUSINESS_ONE_TIME_PRICE,
  pricePeriod: null,
  imageUrl: coverLocal,
};

const GMB_PRO_PRODUCT = {
  slug: "google-meu-negocio",
  variantId: "plano-pro",
  variantLabel: "Plano PRO · mínimo 3 meses",
  name: "Google Meu Negócio — Plano PRO",
  category: "Marketing Local",
  price: 247,
  pricePeriod: "mês",
  imageUrl: coverLocal,
};

const benefits = [
  { icon: MapPin, t: "Aparecer no Google", d: "Perfil completo para facilitar que clientes encontrem a empresa no Maps e na busca local." },
  { icon: TrendingUp, t: "Ganhar mais visibilidade", d: "Mais impressões, cliques e ligações no perfil." },
  { icon: MessageCircle, t: "Receber mensagens no WhatsApp", d: "Conexão direta entre o perfil e seu WhatsApp comercial." },
  { icon: ShieldCheck, t: "Transmitir mais confiança", d: "Fotos, avaliações reais e informações sempre atualizadas." },
  { icon: Sparkles, t: "Atrair novos clientes diariamente", d: "Fluxo previsível de leads qualificados sem depender de anúncios." },
];

/** Fonte única das perguntas — usada no JSON-LD (FAQPage) e no bloco visual. */
const FAQ: { q: string; a: string }[] = [
  { q: "Em quanto tempo minha empresa começa a aparecer no Google?", a: "Após a configuração e verificação do perfil, os primeiros resultados aparecem em 7 a 30 dias, com crescimento consistente nos meses seguintes." },
  { q: "Preciso já ter um perfil no Google Meu Negócio?", a: "Não. A 0WEB cria, reivindica ou recupera perfis e faz toda a configuração técnica, fotos, categorias, áreas de atuação e integração com WhatsApp." },
  { q: "Qual a diferença entre o Plano Único e o Plano PRO?", a: "O Plano Único (R$397) entrega configuração completa em uma única vez. O Plano PRO (R$247/mês por 3 meses) inclui otimização contínua, postagens, respostas a avaliações e relatórios mensais." },
  { q: "Funciona para qualquer tipo de empresa?", a: "Sim, atende prestadores de serviço, comércios, escritórios, autoescolas, restaurantes, clínicas e qualquer empresa com atendimento local ou regional." },
  { q: "Como o Google Meu Negócio ajuda a aparecer nas buscas do meu bairro?", a: "O perfil concentra os sinais que o Google usa na busca local: categoria principal, área de atuação, horário, fotos, avaliações e postagens recentes. Quando esses sinais estão completos e atualizados, a empresa passa a ser elegível para o pacote de mapas em pesquisas com intenção local, como “serviço perto de mim”." },
  { q: "Preciso ter um site para usar o Google Meu Negócio?", a: "Não é obrigatório, mas ajuda. O perfil resolve a descoberta e o contato; o site sustenta a decisão, apresenta serviços em detalhe e mede a conversão. Perfil e site institucional trabalham juntos e reforçam a mesma autoridade local." },
  { q: "O que é feito na otimização mensal do perfil?", a: "Revisão de categorias e serviços, publicação de novidades, inclusão de fotos, respostas às avaliações e perguntas, verificação de dados (NAP) e leitura das métricas do perfil para ajustar o que está gerando ligações e mensagens." },
  { q: "Como funciona o diagnóstico gratuito?", a: "Você responde a um questionário curto sobre o seu negócio, objetivo, prazo e orçamento. Com isso montamos um plano de presença local sob medida e devolvemos as prioridades — sem compromisso de contratação." },
];

export const Route = createFileRoute("/servicos/google-meu-negocio")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "article" },
      { property: "og:url", content: URL },
      { property: "og:image", content: absUrl(coverLocal) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: absUrl(coverLocal) },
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
          name: "Configuração e Otimização de Google Meu Negócio",
          serviceType: "Google Business Profile",
          url: URL,
          provider: {
            "@type": "Organization",
            name: "0WEB Marketing Digital",
            url: "https://0web.com.br",
          },
          areaServed: "BR",
          description: DESC,

          offers: [
            { "@type": "Offer", name: "Plano Único", price: "397", priceCurrency: "BRL" },
            { "@type": "Offer", name: "Plano PRO", price: "247", priceCurrency: "BRL", priceSpecification: { "@type": "UnitPriceSpecification", price: "247", priceCurrency: "BRL", unitText: "MONTH", referenceQuantity: { "@type": "QuantitativeValue", value: 3, unitCode: "MON" } } },
          ],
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
            { "@type": "ListItem", position: 3, name: "Google Meu Negócio", item: URL },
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
  component: GMBPage,
});

function GMBPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* HERO */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#020617] via-[#0a1330] to-[#0b1a3d] text-white">
        <div className="absolute inset-0 bg-mesh opacity-20" />
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8 py-16 lg:py-24 grid lg:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-400">
              <Flame className="w-3.5 h-3.5" /> Oferta de lançamento · 10 primeiros clientes
            </p>
            <h1 className="mt-4 font-display font-black text-4xl sm:text-5xl lg:text-6xl leading-[1.05]">
              Sua empresa <span className="text-amber-400">NÃO aparece</span> no Google?
            </h1>
            <p className="mt-5 text-lg text-white/80 max-w-xl">
              Enquanto seus concorrentes recebem clientes <strong className="text-amber-300">todos os dias</strong> pelo Google Maps,
              quem não está otimizado simplesmente fica invisível. A 0WEB resolve isso.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href="#planos-gmb"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 text-slate-900 font-bold px-6 py-3.5 shadow-glow-primary hover:scale-[1.02] transition"
              >
                Escolher plano <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#diagnostico-gmb"
                className="inline-flex items-center gap-2 rounded-full border border-white/30 text-white font-semibold px-6 py-3.5 hover:bg-white/10 transition"
              >
                Preciso de orientação
              </a>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/70">
              <span className="inline-flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                Marketing digital desde 2006
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-400" />
                Estratégia de presença local no Google
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            <div className="absolute -inset-6 bg-gradient-to-tr from-amber-400/30 to-primary/30 rounded-[3rem] blur-3xl" />
            <img
              src={coverLocal}
              alt="Sua empresa não aparece no Google? A 0WEB configura e otimiza seu Google Meu Negócio."
              width={1248}
              height={1248}
              fetchPriority="high"
              decoding="async"
              className="relative w-full rounded-3xl shadow-2xl ring-1 ring-white/10"
            />
          </motion.div>
        </div>
      </section>

      {/* WHY */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="rounded-3xl border border-border bg-card p-8 lg:p-10 shadow-elegant">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">Por que isso é urgente</p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold">
              Hoje, quem busca por empresas do seu segmento <span className="text-gradient">vê primeiro quem está no Maps</span>.
            </h2>
            <p className="mt-4 text-muted-foreground text-lg leading-relaxed">
              Se a sua empresa não está otimizada no Google Meu Negócio, ela simplesmente não existe para
              quem procura agora. E cada clique que vai para o concorrente é uma venda que poderia ser sua.
            </p>
          </div>
        </div>
      </section>

      {/* BENEFITS */}
      <section className="py-16 bg-surface">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-wider text-primary">O que entregamos</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              A 0WEB <span className="text-gradient">configura e otimiza</span> seu Google Meu Negócio
            </h2>
          </div>
          <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {benefits.map((b, i) => (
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

      {/* PRICING */}
      <section id="planos-gmb" className="py-20 scroll-mt-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-600">
              <Flame className="w-3.5 h-3.5" /> Oferta para os 10 primeiros clientes
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
              Escolha seu plano e <span className="text-gradient">apareça no Google esta semana</span>
            </h2>
          </div>

          <div className="mt-10 grid md:grid-cols-2 gap-5">
            {/* Único */}
            <div className="rounded-3xl border border-border bg-card p-8 shadow-elegant">
              <div className="text-xs uppercase tracking-wider font-semibold text-muted-foreground">Plano Único</div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-5xl font-display font-black">R$397</span>
                <span className="text-muted-foreground">/ pagamento único</span>
              </div>
              <ul className="mt-6 space-y-3 text-sm">
                {["Criação/reivindicação do perfil","Otimização completa (categorias, áreas, horários)","Inserção de fotos profissionais","Integração com WhatsApp","Primeiras postagens estratégicas"].map((i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5" /> {i}</li>
                ))}
              </ul>
              <AddToCartButton
                item={GMB_UNICO_PRODUCT}
                variant="outline"
                className="mt-8 w-full rounded-full border-foreground"
              />
            </div>

            {/* PRO */}
            <div className="relative rounded-3xl border-2 border-amber-400 bg-gradient-to-br from-slate-950 to-slate-900 text-white p-8 shadow-2xl overflow-hidden">
              <span className="absolute top-4 right-4 rounded-full bg-amber-400 text-slate-900 text-[11px] font-bold uppercase tracking-wider px-2.5 py-1">
                Recomendado
              </span>
              <div className="text-xs uppercase tracking-wider font-semibold text-amber-300">Plano PRO</div>
              <div className="mt-2 flex items-baseline gap-1">
                <span className="text-5xl font-display font-black">R$247</span>
                <span className="text-white/70">/mês</span>
              </div>
              <p className="text-xs text-white/60 mt-1">por 3 meses (tempo mínimo)</p>
              <ul className="mt-6 space-y-3 text-sm">
                {["Tudo do Plano Único","Otimização contínua mensal","Postagens semanais no perfil","Resposta a avaliações","Relatório mensal de performance","Suporte prioritário"].map((i) => (
                  <li key={i} className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5" /> {i}</li>
                ))}
              </ul>
              <AddToCartButton
                item={GMB_PRO_PRODUCT}
                className="mt-8 w-full rounded-full bg-amber-400 text-slate-900 hover:bg-amber-300"
              />
              <p className="mt-2 text-center text-[11px] text-white/60">
                Plano recorrente: a ativação e a cobrança dos 3 meses mínimos são confirmadas no atendimento.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* DIAGNÓSTICO GRATUITO */}
      <section id="diagnostico-gmb" className="py-16 scroll-mt-24">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="rounded-3xl border border-primary/25 bg-gradient-to-r from-primary/10 via-card to-card p-8 lg:p-10 grid lg:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-primary">Diagnóstico gratuito</p>
              <h2 className="mt-2 text-2xl sm:text-3xl font-bold">
                Descubra o que falta na sua presença local
              </h2>
              <p className="mt-3 text-muted-foreground">
                Seis perguntas rápidas sobre o seu negócio, objetivo e prazo. Devolvemos as prioridades
                do perfil no Google e o formato de site que sustenta essa presença — sem compromisso.
              </p>
            </div>
            <FunnelCTAButton
              pageType="service"
              serviceSlug="google-meu-negocio"
              intent={{
                purpose: "proposal",
                source: "gmb_diagnostic",
                pagePath: typeof window === "undefined" ? "/servicos/google-meu-negocio" : window.location.pathname,
                placement: "section",
                serviceSlug: "google-meu-negocio",
              }}
              label="Receber orientação"
              location="gmb_diagnostic"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground font-bold px-7 py-4 hover:scale-[1.02] transition"
            />
          </div>
        </div>
      </section>
      {/* FAQ */}
      <section className="py-20 bg-surface">
        <div className="mx-auto max-w-3xl px-5 lg:px-8">
          <h2 className="text-3xl font-bold text-center">Perguntas frequentes</h2>
          <div className="mt-8 space-y-3">
            {FAQ.map((f) => (
              <details key={f.q} className="group rounded-2xl border border-border bg-card p-5">
                <summary className="cursor-pointer font-semibold flex items-center justify-between">
                  {f.q}
                  <ArrowRight className="w-4 h-4 transition group-open:rotate-90" />
                </summary>
                <p className="mt-3 text-muted-foreground text-sm leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="py-20">
        <div className="mx-auto max-w-5xl px-5 lg:px-8">
          <div className="relative rounded-3xl bg-gradient-to-br from-slate-950 via-[#0b1a3d] to-slate-900 text-white p-10 lg:p-14 overflow-hidden">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-amber-400/20 blur-3xl" />
            <div className="relative grid lg:grid-cols-[1fr_auto] gap-6 items-center">
              <div>
                <p className="text-amber-400 font-semibold uppercase tracking-wider text-xs flex items-center gap-2">
                  <Phone className="w-3.5 h-3.5" /> Escolha um plano ou peça orientação pelo funil
                </p>
                <h2 className="mt-3 text-3xl sm:text-4xl font-bold">
                  Mais visibilidade. Mais confiança. <span className="text-amber-400">Mais clientes!</span>
                </h2>
                <p className="mt-3 text-white/80">
                  Conectamos sua empresa a mais clientes todos os dias.
                </p>
              </div>
              <a
                href="#planos-gmb"
                className="inline-flex items-center gap-2 rounded-full bg-amber-400 text-slate-900 font-bold px-7 py-4 hover:scale-[1.02] transition"
              >
                Escolher plano <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Leia também:{" "}
            <Link
              to="/blog/$slug"
              params={{ slug: "google-meu-negocio-como-aparecer-no-google" }}
              onClick={() => trackEvent("internal_link_click", { from: "gmb_page", to: "blog_post" })}
              className="text-primary font-semibold hover:underline"
            >
              Como aparecer no Google Maps em 2026 →
            </Link>
          </p>
        </div>
      </section>

      <RelatedLinksGrid
        title="Serviços relacionados"
        subtitle="Acelere ainda mais a sua presença no Google."
        only={["/servicos/seo", "/servicos/trafego-pago-local", "/servicos/presenca-digital"]}
      />

      <section className="border-y border-cyan-500/20 bg-gradient-to-br from-slate-950 via-slate-900 to-blue-950 py-10 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-200">Estratégia complementar</p>
            <h2 className="mt-2 text-2xl font-bold">GEO Intelligence 360°</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-200">
              Amplie a preparação da sua empresa para buscas com inteligência artificial, conectando perguntas do mercado, conteúdo e referências públicas. Complementa o trabalho de presença local; não garante citações ou posições.
            </p>
          </div>
          <a href={geoCampaignHref("service-google-meu-negocio")} className="inline-flex min-h-11 shrink-0 items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-200">
            Conhecer GEO <ArrowRight className="h-4 w-4" />
          </a>
        </div>
      </section>

      <Footer />
</div>
  );
}
