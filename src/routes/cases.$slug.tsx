import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { motion } from "motion/react";
import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  MessageCircle,
  Sparkles,
  Target,
  Wrench,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { ScrollTracker } from "@/components/site/ScrollTracker";
import { cases, getCase } from "@/lib/cases-data";
import { trackConversion, trackEvent } from "@/lib/analytics";
import { useWaFunnel } from "@/components/site/WaFunnelModal";

export const Route = createFileRoute("/cases/$slug")({
  loader: ({ params }) => {
    const c = getCase(params.slug);
    if (!c) throw notFound();
    return {
      case: {
        slug: c.slug,
        brand: c.brand,
        category: c.category,
        cover: c.cover,
        color: c.color,
        domain: c.domain,
        url: c.url,
        challenges: c.challenges,
        solutions: c.solutions,
      },
    };
  },
  head: ({ loaderData }) => {
    if (!loaderData) return {};
    const c = loaderData.case;
    const url = `https://0web.com.br/cases/${c.slug}`;
    const image = c.cover?.startsWith("http") ? c.cover : `https://0web.com.br${c.cover ?? ""}`;
    const title = `${c.brand} · Referência editorial · 0WEB`;
    const description = `Registro editorial sobre ${c.brand} no segmento ${c.category}. Conheça possibilidades de solução digital; resultados e contratação não verificados nesta página.`;
    return {
      meta: [
        { title: title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "WebPage",
                name: title,
                url,
                inLanguage: "pt-BR",
                description: description,
                image,
                publisher: { "@type": "Organization", name: "0WEB", url: "https://0web.com.br" },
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
                  {
                    "@type": "ListItem",
                    position: 2,
                    name: "Cases",
                    item: "https://0web.com.br/cases",
                  },
                  { "@type": "ListItem", position: 3, name: c.brand, item: url },
                ],
              },
            ],
          }),
        },
      ],
    };
  },
  component: CasePage,
});

function CasePage() {
  const { case: c } = Route.useLoaderData();
  const { open: openFunnel } = useWaFunnel();

  return (
    <div className="min-h-screen bg-background text-foreground scroll-smooth">
      <ScrollTracker />
      <Header />
      <Breadcrumbs
        items={[
          { name: "Cases", path: "/cases" },
          { name: c.brand, path: `/cases/${c.slug}` },
        ]}
      />

      <main className="pt-6 pb-24">
        {/* Hero */}
        <section className={`relative overflow-hidden bg-gradient-to-br ${c.color} text-white`}>
          <div className="absolute inset-0 bg-mesh opacity-30 pointer-events-none" />
          <div className="relative mx-auto max-w-7xl px-5 lg:px-8 py-20 grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-white/80 hover:text-white text-sm"
                onClick={() => trackEvent("case_back", { slug: c.slug })}
              >
                <ArrowLeft className="w-4 h-4" /> Voltar para 0WEB
              </Link>
              <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur px-3 py-1 text-xs font-medium">
                <Sparkles className="w-3.5 h-3.5" /> {c.category} · Registro editorial
              </div>
              <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight">
                {c.brand}
              </h1>
              <p className="mt-3 text-lg sm:text-xl text-white/90 max-w-2xl">
                Referência editorial de solução digital
              </p>
              <p className="mt-5 text-white/90 max-w-2xl">
                Este registro histórico reúne possibilidades de aplicação no segmento. Não há fonte
                pública associada nesta página para comprovar contratação, implementação,
                indicadores ou depoimentos; por isso, não os apresentamos como resultados.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackEvent("case_visit_site", { slug: c.slug, domain: c.domain })}
                  className="inline-flex items-center gap-2 rounded-full bg-white text-foreground font-semibold px-6 py-3.5 hover:bg-white/95 transition"
                >
                  Visitar {c.domain}
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={() => {
                    trackConversion("contact_cta_click", { location: "case_hero", slug: c.slug });
                    openFunnel(`case_${c.slug}`);
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-foreground text-background font-semibold px-6 py-3.5 hover:bg-foreground/90 transition"
                >
                  <MessageCircle className="w-4 h-4 text-accent" />
                  Quero algo parecido
                </button>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.15 }}
              className="lg:col-span-5"
            >
              <div className="relative">
                <div className="absolute -inset-4 bg-white/10 blur-3xl rounded-full" />
                <img
                  src={c.cover}
                  alt={`Imagem ilustrativa do registro editorial ${c.brand}`}
                  width={1280}
                  height={800}
                  loading="eager"
                  className="relative rounded-3xl shadow-2xl ring-1 ring-white/30 w-full h-auto"
                />
              </div>
            </motion.div>
          </div>
        </section>

        <section
          className="mx-auto max-w-7xl px-5 lg:px-8 mt-12"
          aria-labelledby="possiveis-aplicacoes"
        >
          <h2 id="possiveis-aplicacoes" className="text-2xl font-bold">
            Possíveis aplicações no segmento
          </h2>
          <p className="mt-3 max-w-3xl text-muted-foreground">
            Os tópicos abaixo são hipóteses de projeto extraídas do registro editorial, não uma
            comprovação de recursos entregues ou de desempenho.
          </p>
          <div className="mt-5 grid lg:grid-cols-2 gap-6">
            <Block
              icon={<Target className="w-5 h-5" />}
              title="Necessidades a avaliar"
              tone="primary"
              items={c.challenges}
            />
            <Block
              icon={<Wrench className="w-5 h-5" />}
              title="Abordagens possíveis"
              tone="accent"
              items={c.solutions}
            />
          </div>
          <p className="mt-5">
            <Link to="/cases" className="font-semibold text-primary underline underline-offset-4">
              Ver aplicações documentadas no portfólio
            </Link>
          </p>
        </section>

        {/* CTA */}
        <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-20">
          <div className="rounded-3xl bg-foreground text-background p-8 sm:p-12 grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold font-display">
                Quer avaliar uma <span className="text-accent">solução digital</span>?
              </h2>
              <p className="mt-3 text-background/80">
                Descreva o contexto do seu negócio e avalie o escopo de uma solução.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 lg:justify-end">
              <button
                type="button"
                onClick={() => {
                  trackConversion("contact_cta_click", { location: `case_${c.slug}_cta` });
                  openFunnel(`case_${c.slug}_cta`);
                }}
                className="inline-flex items-center gap-2 rounded-full bg-background text-foreground font-semibold px-6 py-3.5"
              >
                <MessageCircle className="w-4 h-4 text-primary" /> Iniciar diagnóstico
              </button>
            </div>
          </div>
        </section>

        {/* Outros cases */}
        <section className="mx-auto max-w-7xl px-5 lg:px-8 mt-20">
          <h2 className="text-2xl font-bold font-display">Outras referências editoriais</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {cases
              .filter((o) => o.slug !== c.slug)
              .slice(0, 3)
              .map((o) => (
                <Link
                  key={o.slug}
                  to="/cases/$slug"
                  params={{ slug: o.slug }}
                  className="group rounded-2xl border border-border overflow-hidden bg-card hover:shadow-elegant transition"
                >
                  <img
                    src={o.cover}
                    alt={o.brand}
                    width={1280}
                    height={800}
                    loading="lazy"
                    className="w-full aspect-[16/10] object-cover group-hover:scale-[1.02] transition"
                  />
                  <div className="p-4">
                    <div className="text-xs text-muted-foreground">{o.category}</div>
                    <div className="font-semibold mt-0.5">{o.brand}</div>
                  </div>
                </Link>
              ))}
          </div>
        </section>
      </main>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

function Block({
  icon,
  title,
  tone,
  items,
}: {
  icon: React.ReactNode;
  title: string;
  tone: "primary" | "accent" | "emerald";
  items: string[];
}) {
  const toneBg = {
    primary: "bg-primary/10 text-primary",
    accent: "bg-accent/20 text-accent-foreground",
    emerald: "bg-emerald-500/10 text-emerald-600",
  }[tone];
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="rounded-2xl border border-border bg-card p-6"
    >
      <div className={`inline-flex items-center justify-center w-10 h-10 rounded-xl ${toneBg}`}>
        {icon}
      </div>
      <h3 className="mt-4 font-semibold text-lg">{title}</h3>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li key={it} className="flex gap-2 text-sm text-muted-foreground">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
            <span>{it}</span>
          </li>
        ))}
      </ul>
    </motion.div>
  );
}
