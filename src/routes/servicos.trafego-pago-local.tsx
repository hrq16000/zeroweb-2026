import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { CheckCircle2, ArrowRight } from "lucide-react";
import trafficCover from "@/assets/cover-trafego-pago.jpg";
import { absUrl } from "@/lib/seo";
import { RelatedLinksGrid } from "@/components/site/RelatedLinksGrid";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";
import { parseCampaignSearch } from "@/lib/site-config";
import { LOCAL_TRAFFIC_OFFER } from "@/lib/service-commercial-scope";

const { slug, minimumMonthlyFee } = LOCAL_TRAFFIC_OFFER;
const PAGE_PATH = "/servicos/trafego-pago-local";
const URL = absUrl(PAGE_PATH);
const PRICE_LABEL = `R$ ${minimumMonthlyFee}/mês`;
const TITLE = `Tráfego Pago para Negócios Locais a partir de ${PRICE_LABEL} · 0WEB`;
const DESC = `Tráfego pago estratégico para negócios locais: gestão de campanhas para atrair oportunidades locais. Gestão a partir de ${PRICE_LABEL}, com verba de mídia à parte e escopo definido na proposta.`;

const FAQ = [
  { question: "Quanto custa a gestão de tráfego pago?", answer: `A gestão parte de ${PRICE_LABEL}. A verba de mídia é paga à parte. Canais, criativos e acompanhamento são definidos na proposta.` },
  { question: "Existe fidelidade?", answer: "A oferta é sem fidelidade. A proposta registra o escopo e as condições do atendimento." },
  { question: "Quando a campanha fica pronta?", answer: "O início depende do briefing, dos acessos e da aprovação. O volume de contatos e vendas varia conforme mercado, oferta e investimento." },
  { question: "Quais plataformas vocês usam?", answer: "Google Ads ou Meta Ads, conforme o objetivo e o escopo contratado. Canais adicionais dependem da proposta." },
  { question: "Como acompanho a campanha?", answer: "A proposta define a frequência dos relatórios e as métricas que serão acompanhadas, como investimento e custo por contato." },
];

export const Route = createFileRoute("/servicos/trafego-pago-local")({
  validateSearch: parseCampaignSearch,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { name: "keywords", content: "tráfego pago, anúncios Instagram, anúncios Facebook, Google Ads, negócios locais, gestão de tráfego, mais clientes, mais vendas, marketing local, 0WEB" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "website" },
      { property: "og:url", content: URL },
      { property: "og:image", content: absUrl(trafficCover) },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: absUrl(trafficCover) },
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
          name: "Tráfego Pago para Negócios Locais",
          description: DESC,
          url: URL,
          provider: { "@type": "Organization", name: "0WEB", url: "https://0web.com.br", logo: absUrl("/0web-logo.png") },
          areaServed: { "@type": "Country", name: "Brasil" },
          serviceType: "Gestão de Tráfego Pago",

          offers: {
            "@type": "Offer",
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              minPrice: minimumMonthlyFee,
              priceCurrency: "BRL",
              unitText: "mês",
            },
            url: URL,
          },
          image: absUrl(trafficCover),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: FAQ.map(({ question, answer }) => ({
            "@type": "Question",
            name: question,
            acceptedAnswer: { "@type": "Answer", text: answer },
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
            { "@type": "ListItem", position: 3, name: "Tráfego Pago Local", item: URL },
          ],
        }),
      },
    ],
  }),
  component: TrafegoPagoLocalPage,
});

function TrafegoPagoLocalPage() {
  const campaign = Route.useSearch();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main className="pt-6">
        <section className="px-6 pb-12">
          <div className="mx-auto grid max-w-6xl items-center gap-8 md:grid-cols-2">
            <div>
              <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">
                Tráfego pago para negócios locais
              </h1>
              <p className="mt-4 max-w-xl text-lg text-muted-foreground">
                Alcance pessoas na sua região com campanhas planejadas para gerar conversas no WhatsApp, ligações ou visitas ao seu site.
              </p>
              <p className="mt-4 font-semibold">Gestão a partir de {PRICE_LABEL}. Verba de mídia à parte.</p>
              <a href="#comprar" className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring">
                Ver escopo e solicitar proposta <ArrowRight className="size-4" />
              </a>
            </div>
            <img
              src={trafficCover}
              alt="Gestão de campanhas de tráfego pago da 0WEB"
              width={1280}
              height={720}
              fetchPriority="high"
              className="mx-auto h-auto w-full max-w-md rounded-2xl border border-border"
            />
          </div>
        </section>

        <section id="comprar" aria-labelledby="trafego-escopo" className="scroll-mt-24 border-y border-border bg-muted/30 px-6 py-12">
          <div className="mx-auto max-w-3xl">
            <h2 id="trafego-escopo" className="font-display text-3xl font-bold">O que a proposta define</h2>
            <ul className="mt-5 space-y-3 text-muted-foreground">
              {[
                "Objetivo, região de atendimento e escolha entre Google Ads e Meta Ads.",
                "Configuração e gestão de campanha, com verba de mídia discriminada à parte.",
                "Quantidade e formatos de criativos, incluindo a necessidade de produção adicional.",
                "Métricas, relatórios e frequência de otimização para o escopo contratado.",
              ].map((item) => (
                <li key={item} className="flex gap-3">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-primary" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-muted-foreground">
              Conte sobre a empresa, a região e o objetivo da campanha para a 0WEB preparar a proposta.
            </p>
            <div className="mt-4">
              <FunnelCTAButton
                intent={{ purpose: "proposal", source: "trafego-pago-local_campaign", pagePath: PAGE_PATH, placement: "section", serviceSlug: slug }}
                serviceSlug={slug}
                context={{ "Serviço": "Tráfego Pago Local" }}
                label="Solicitar proposta de tráfego pago"
                fallbackCampaign={campaign}
                className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground focus-visible:ring-2 focus-visible:ring-ring"
              />
            </div>
          </div>
        </section>

        <section className="px-6 py-12">
          <div className="mx-auto max-w-3xl">
            <h2 className="font-display text-3xl font-bold">Perguntas frequentes</h2>
            <div className="mt-6 space-y-3">
              {FAQ.map(({ question, answer }) => (
                <details key={question} className="group rounded-xl border border-border bg-card p-4">
                  <summary className="cursor-pointer text-sm font-medium">{question}</summary>
                  <p className="mt-3 text-sm text-muted-foreground">{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* LINKS RELACIONADOS */}
        <RelatedLinksGrid
          title="Combine com outros serviços da 0WEB"
          subtitle="Conheça opções para preparar seu site e seu atendimento antes de anunciar."
          only={["/servicos/criacao-de-sites", "/servicos/seo", "/servicos/automacao-com-ia", "/planos", "/cases", "/faq"]}
        />

      </main>
      <Footer />
    </div>
  );
}
