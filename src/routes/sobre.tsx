import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Award, Users, Rocket, Heart, Target, Sparkles } from "lucide-react";
import { Header } from "@/components/site/Header";
import { Breadcrumbs } from "@/components/site/Breadcrumbs";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { FloatingFunnelCTA } from "@/components/funnel/FloatingFunnelCTA";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";

const TITLE = "Sobre a 0WEB · Estratégia, design e tecnologia";
const DESC =
  "Conheça a 0WEB: estratégia, design e tecnologia para organizar a presença digital, os serviços e os canais de atendimento de empresas.";

export const Route = createFileRoute("/sobre")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://0web.com.br/sobre" },
      { property: "og:site_name", content: "0WEB" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: "https://0web.com.br/og-default.jpg" },
      { property: "og:image:alt", content: "0WEB — tecnologia que gera crescimento" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: "https://0web.com.br/og-default.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://0web.com.br/sobre" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "AboutPage",
              "@id": "https://0web.com.br/sobre#aboutpage",
              url: "https://0web.com.br/sobre",
              name: TITLE,
              description: DESC,
              inLanguage: "pt-BR",
              mainEntity: {
                "@type": "Organization",
                name: "0WEB",
                taxID: "41.723.708/0001-58",
                url: "https://0web.com.br/",
                logo: "https://0web.com.br/favicon.ico",
              },
            },
            {
              "@type": "BreadcrumbList",
              itemListElement: [
                { "@type": "ListItem", position: 1, name: "Início", item: "https://0web.com.br/" },
                { "@type": "ListItem", position: 2, name: "Sobre", item: "https://0web.com.br/sobre" },
              ],
            },
          ],
        }),
      },
    ],
  }),
  component: SobrePage,
});

function SobrePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <Breadcrumbs items={[{ name: "Sobre", path: "/sobre" }]} />
      <main className="pt-6 pb-24">
        <section className="mx-auto max-w-5xl px-5 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs uppercase tracking-wider text-primary font-semibold"
          >
            Sobre nós
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="mt-3 text-4xl sm:text-5xl lg:text-6xl font-bold font-display leading-[1.05]"
          >
            Estratégia, design e <span className="text-gradient">tecnologia</span> para o seu negócio.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-5 text-lg text-muted-foreground max-w-3xl"
          >
            A 0WEB combina estratégia, design, desenvolvimento e automação para ajudar empresas
            a organizar sua presença digital e seus canais de atendimento. Cada projeto parte do
            contexto do negócio e define escopo, entregáveis, responsabilidades e critérios de aceite
            antes da execução.
          </motion.p>

          <div className="mt-14 grid sm:grid-cols-3 gap-4">
            {[
              { title: "Estratégia e arquitetura", desc: "Objetivos, públicos, serviços e jornadas organizados antes da implementação." },
              { title: "Experiência e tecnologia", desc: "Interfaces responsivas, acessíveis e preparadas para a operação real." },
              { title: "Medição e evolução", desc: "Indicadores definidos com o cliente, documentação e melhorias conforme o escopo." },
            ].map((item) => (
              <article key={item.title} className="rounded-2xl border border-border bg-card p-6">
                <h2 className="font-semibold">{item.title}</h2>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-24 mx-auto max-w-5xl px-5 lg:px-8">
          <h2 className="text-3xl font-bold font-display">Nossos valores</h2>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { i: <Target className="w-5 h-5" />, t: "Resultado primeiro", d: "Indicadores e critérios de acompanhamento definidos no escopo." },
              { i: <Sparkles className="w-5 h-5" />, t: "Design com propósito", d: "Design que prioriza clareza, acessibilidade e usabilidade." },
              { i: <Rocket className="w-5 h-5" />, t: "Velocidade", d: "Etapas, responsabilidades e prazos definidos antes do início." },
              { i: <Heart className="w-5 h-5" />, t: "Parceria longa", d: "Comunicação transparente ao longo de cada etapa do projeto." },
              { i: <Award className="w-5 h-5" />, t: "Padrão internacional", d: "Boas práticas de UX, acessibilidade, segurança e SEO." },
              { i: <Users className="w-5 h-5" />, t: "Transparência", d: "Escopo documentado, critérios de aceite e decisões rastreáveis." },
            ].map((v) => (
              <div key={v.t} className="rounded-2xl border border-border bg-card p-6 hover:shadow-elegant transition">
                <div className="grid place-items-center w-10 h-10 rounded-xl bg-primary/10 text-primary">{v.i}</div>
                <h3 className="mt-4 font-semibold">{v.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{v.d}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-24 mx-auto max-w-5xl px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-foreground text-background p-10 lg:p-14">
            <div className="absolute inset-0 bg-mesh opacity-40" />
            <div className="relative">
              <h2 className="text-3xl sm:text-4xl font-bold font-display">Vamos conversar?</h2>
              <p className="mt-3 text-background/70 max-w-xl">
                Conte seu desafio. Vamos entender o contexto e indicar o próximo passo adequado.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <FunnelCTAButton
                  intent={{ purpose: "diagnosis", source: "sobre_footer_cta", pagePath: "/sobre", placement: "footer" }}
                  label="Falar com a 0WEB"
                  location="sobre_footer_cta"
                  showArrow={false}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground font-semibold px-6 py-3 shadow-glow-primary"
                />
                <Link
                  to="/cases"
                  className="inline-flex items-center gap-2 rounded-full glass-dark text-background font-semibold px-6 py-3 hover:bg-background/10"
                >
                  Ver projetos e aplicações
                </Link>
              </div>
              <p className="mt-6 text-xs text-background/50">
                0WEB · CNPJ 41.723.708/0001-58 · Estratégia, design e tecnologia.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
      <WhatsAppFloat />
      <FloatingFunnelCTA location="sobre_page" />
    </div>
  );
}
