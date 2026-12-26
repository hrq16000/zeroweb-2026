import { SITE_EXPRESS_PRICE } from "@/lib/service-commercial-scope";
import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  MessageCircle,
  Rocket,
  Smartphone,
  Sparkles,
  Zap,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { WhatsAppFloat } from "@/components/site/WhatsAppFloat";
import { RelatedLinksGrid } from "@/components/site/RelatedLinksGrid";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { absUrl, ORIGIN, ORG_REF, breadcrumbLd } from "@/lib/seo";
import { SITE_EXPRESS_FAQ as FAQ } from "@/lib/site-express-faq";
import { ServicePurchasePanel } from "@/components/site/ServicePurchasePanel";
import { ProductActionGate } from "@/components/site/ProductActionGate";
import "@/styles/site-express.css";

const SLUG = "site-express";
const PATH = `/servicos/${SLUG}`;
const URL = absUrl(PATH);
const TITLE = "Site Express a partir de R$ 499 | Criação de Site · 0WEB";
const DESC =
  "Criação de site profissional para pequenos negócios a partir de R$ 499: design sob medida, WhatsApp, domínio e hospedagem inclusos no primeiro ano.";
const PRICE = SITE_EXPRESS_PRICE.toFixed(2);
const PRICE_LABEL = `R$ ${SITE_EXPRESS_PRICE.toLocaleString("pt-BR")}`;
const SOCIAL = absUrl("/images/servicos/site-express-r1-social.jpg");

export const Route = createFileRoute("/servicos/site-express")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESC },
      {
        name: "keywords",
        content:
          "site express, criação de site profissional, site para pequenos negócios, site para prestador de serviços, site para comércio local, site com WhatsApp e domínio próprio, site profissional com hospedagem inclusa, site chave-na-mão",
      },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESC },
      { property: "og:type", content: "product" },
      { property: "og:url", content: URL },
      { property: "og:site_name", content: "0WEB" },
      { property: "og:image", content: SOCIAL },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Site Express 0WEB, criação de site profissional e oferta de entrada a partir de R$ 499" },
      { property: "og:locale", content: "pt_BR" },
      { property: "product:price:amount", content: PRICE },
      { property: "product:price:currency", content: "BRL" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESC },
      { name: "twitter:image", content: SOCIAL },
      { name: "twitter:image:alt", content: "Site Express 0WEB, seu negócio, seu site" },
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
          "@graph": [
            {
              "@type": "Service",
              "@id": `${URL}#service`,
              name: "Site Express",
              description: DESC,
              serviceType: "Web Design Express",
              image: SOCIAL,
              category: "Web Development",
              url: URL,
              areaServed: { "@type": "Country", name: "BR" },
              provider: ORG_REF,
              offers: {
                "@type": "Offer",
                price: PRICE,
                priceCurrency: "BRL",
                availability: "https://schema.org/InStock",
                url: URL,
                priceValidUntil: "2026-12-31",
                seller: ORG_REF,
              },
            },
            {
              "@type": "Product",
              "@id": `${URL}#product`,
              name: "Site Express",
              description: DESC,
              brand: { "@type": "Brand", name: "0WEB" },
              image: SOCIAL,
              offers: {
                "@type": "Offer",
                price: PRICE,
                priceCurrency: "BRL",
                availability: "https://schema.org/InStock",
                url: URL,
              },
            },
            {

              "@type": "FAQPage",
              "@id": `${URL}#faq`,
              mainEntity: FAQ.map((f) => ({
                "@type": "Question",
                name: f.q,
                acceptedAnswer: { "@type": "Answer", text: f.a },
              })),
            },
            {
              "@type": "WebPage",
              "@id": URL,
              url: URL,
              name: TITLE,
              description: DESC,
              inLanguage: "pt-BR",
              isPartOf: { "@type": "WebSite", url: ORIGIN, name: "0WEB" },
            },
            breadcrumbLd([
              { name: "Serviços", path: "/servicos" },
              { name: "Site Express", path: PATH },
            ]),
          ],
        }),
      },
    ],
  }),
  component: SiteExpressPage,
});

const PROOF = [
  {
    name: "Amadú Café", kind: "01 / Gastronomia",
    description: "Identidade, ambiente e contato organizados em uma história visual.",
    href: "/portfolio/amadu-cafe", image: "/images/amadu-cafe/social-editorial.jpg",
    alt: "Xícara de espresso em fotografia editorial", width: 1200, height: 630,
    credit: "Deerpeter / Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Espresso_shot_close-up.jpg",
    license: "https://creativecommons.org/licenses/by-sa/4.0/", licenseName: "CC BY-SA 4.0",
  },
  {
    name: "Barbearia do Guizão", kind: "02 / Serviços locais",
    description: "Apresentação de serviços, identidade própria e caminho de contato diretamente na página.",
    href: "/portfolio/barbearia-do-guizao", image: "/images/barbearia-do-guizao/social-editorial.jpg",
    alt: "Interior de barbearia com cadeiras e espelhos, fotografia editorial", width: 1200, height: 630,
    credit: "Barney Goodman / Unsplash", source: "https://unsplash.com/photos/an-empty-barbershop-interior-with-several-chairs-and-mirrors-AXurvQTtO3Y",
    license: "https://unsplash.com/license", licenseName: "Licença Unsplash",
  },
  {
    name: "Mikaela Diarista", kind: "03 / Prestadores de serviços",
    description: "Uma jornada que apresenta escopo, condições e solicitação de atendimento com revisão.",
    href: "/portfolio/mikaela-diarista", image: "/images/mikaela-diarista/foto-sala-640.webp",
    alt: "Sala residencial iluminada, referência fotográfica editorial", width: 640, height: 426,
    credit: "Nenad Stojković / Wikimedia Commons", source: "https://commons.wikimedia.org/wiki/File:Cozy_living_room_with_a_gray_sofa.jpg",
    license: "https://creativecommons.org/licenses/by/2.0/", licenseName: "CC BY 2.0",
  },
] as const;

function SiteExpressPage() {
  const product = {
    slug: SLUG,
    name: "Site Express",
    category: "Sites",
    price: Number(PRICE),
    pricePeriod: null,
    imageUrl: null,
  };
  const ctaFinalClass =
    "mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-white text-orange-600 hover:bg-orange-50 font-bold uppercase tracking-wide px-8 py-4 text-sm shadow-xl transition";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Header />
      <main>
        {/* HERO · Oferta + compra canônica no primeiro bloco */}
        <section className="sx-hero" aria-labelledby="sx-title">
          <div className="sx-wrap">
            <div className="sx-kicker">
              <span><Zap aria-hidden="true" /> Site Express · Turnkey profissional</span>
              <span className="sx-edition">Briefing / Prévia / Publicação</span>
            </div>
            <div className="sx-hero-grid">
              <div className="sx-pitch">
                <h1 id="sx-title">Seu negócio.<br /><strong>Seu site profissional.</strong></h1>
                <p className="sx-lead">Criação de site profissional sob medida para pequenos negócios. Você conta o que faz, nós cuidamos do design, textos, fotos e publicação.</p>
                <p className="sx-tagline">Seu endereço próprio na internet, integrado ao WhatsApp.</p>
                <div className="sx-hero-links">
                  <a href="#comprar" className="sx-hero-cta">Comprar Site Express <ArrowRight aria-hidden="true" /></a>
                  <a href="#exemplos" className="sx-secondary-link">Ver exemplos da vitrine</a>
                </div>
              </div>
              <aside id="comprar" className="sx-offer" aria-labelledby="sx-offer-title">
                <header className="sx-offer-head">
                  <span>Oferta de lançamento</span>
                  <h2 id="sx-offer-title">Site Express</h2>
                  <p className="sx-price"><span>A partir de</span><strong>{PRICE_LABEL}</strong></p>
                  <p>Pagamento único · sem mensalidade no primeiro ano.</p>
                </header>
                <ul className="sx-offer-list">
                  {["Domínio e hospedagem inclusos no 1º ano", "Design exclusivo, responsivo e sob medida", "Prévia para revisão antes da publicação", "Suporte pós-entrega"].map((item) => (
                    <li key={item}><Check aria-hidden="true" />{item}</li>
                  ))}
                </ul>
                <div className="sx-purchase">
                  <ServicePurchasePanel item={product} />
                  <ProductActionGate product={product}
                    intent={{ purpose: "diagnosis", source: "product_site-express_pricing", pagePath: PATH, placement: "section", serviceSlug: SLUG }}
                    label="Tirar dúvida antes de comprar" variant="outline"
                    className="mt-3 w-full bg-white text-gray-900 border-gray-300 hover:bg-gray-50"
                  />
                </div>
                <p className="sx-condition">Escopo confirmado no briefing. Adicionais orçados separadamente. A partir do segundo ano, renovação de domínio e hospedagem de R$ 29/mês, conforme as condições da contratação.</p>
              </aside>
            </div>
            <div className="sx-steps" aria-label="Como seu site entra no ar">
              <div><span>01</span><strong>Você conta.</strong><p>Briefing de 5 minutos pelo WhatsApp.</p></div>
              <div><span>02</span><strong>Nós criamos.</strong><p>Design, conteúdo e prévia sob medida.</p></div>
              <div><span>03</span><strong>Você aprova.</strong><p>Publicação e suporte pós-entrega.</p></div>
            </div>
          </div>
        </section>
        {/* EXEMPLOS · Vitrine publicada, não depoimentos nem prova de contratação */}
        <section id="exemplos" className="sx-proof" aria-labelledby="sx-examples-title">
          <div className="sx-wrap">
            <div className="sx-proof-head">
              <div><p className="sx-overline">Projetos da vitrine 0WEB</p><h2 id="sx-examples-title">Não precisa imaginar.<br />Explore páginas publicadas.</h2></div>
              <p>Veja como uma presença digital pode organizar seus serviços, informações e contato com identidade própria.</p>
            </div>
            <div className="sx-proof-grid">
              {PROOF.map((project) => (
                <article key={project.href} className="sx-proof-card">
                  <figure>
                    <div className="sx-proof-frame"><img src={project.image} width={project.width} height={project.height} alt={project.alt} loading="lazy" decoding="async" /></div>
                    <figcaption>Foto editorial: <a href={project.source} rel="nofollow noopener noreferrer">{project.credit}</a> · <a href={project.license} rel="nofollow noopener noreferrer">{project.licenseName}</a>.</figcaption>
                  </figure>
                  <p className="sx-overline">{project.kind}</p>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <a className="sx-example-link" href={project.href}>Ver projeto <ArrowRight aria-hidden="true" /></a>
                </article>
              ))}
            </div>
            <p className="sx-proof-note">Projetos demonstrativos da vitrine 0WEB, não depoimentos de clientes nem prova de contratação. As fotografias são referências editoriais e não comprovam instalações, equipe ou produtos dos negócios.</p>
            <a className="sx-all-projects" href="/portfolio">Explorar o portfólio completo <ArrowRight aria-hidden="true" /></a>
          </div>
        </section>

        {/* PROBLEMA */}
        <section className="py-16 px-5">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900">
              Seu concorrente já está na internet.{" "}
              <span className="text-orange-600">E você?</span>
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Redes sociais e indicações ajudam, mas um site reúne seus serviços, informações e canais de contato em um endereço próprio. Uma página bem organizada facilita que potenciais clientes entendam sua oferta e solicitem orçamento.
            </p>
          </div>
        </section>

        {/* DIFERENCIAIS */}
        <section className="py-16 px-5 bg-gray-50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-2xl mx-auto">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Por que Site Express
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
                Menos etapas entre a sua ideia e a publicação.
                <br />A 0WEB entrega com fluxo enxuto.
              </h2>
            </div>

            <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { icon: Zap, title: "Entrega chave-na-mão", desc: "Nosso time faz tudo: design, copy, fotos e publicação. Sem reuniões longas." },
                { icon: TrendingUp, title: "Feito para vender", desc: "Copy persuasiva que leva o visitante direto pro WhatsApp." },
                { icon: Smartphone, title: "100% mobile-first", desc: "Design responsivo pensado para carregamento, navegação e conversão no celular." },
                { icon: MessageCircle, title: "Briefing de 5 min", desc: "Conta no WhatsApp o que faz. A gente cuida do resto." },
              ].map((b) => (
                <div
                  key={b.title}
                  className="rounded-2xl bg-white border border-gray-100 p-6 shadow-sm hover:shadow-md transition"
                >
                  <div className="grid place-items-center w-11 h-11 rounded-xl bg-orange-100 text-orange-600">
                    <b.icon className="w-5 h-5" />
                  </div>
                  <h3 className="mt-4 font-bold text-gray-900">{b.title}</h3>
                  <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{b.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PACOTE */}
        <section className="py-16 px-5">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                  O que está incluso
                </span>
                <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
                  Pacote completo. Sem pegadinha.
                </h2>
                <p className="mt-3 text-gray-600">
                  Tudo o que seu negócio precisa para começar a receber clientes pela internet,
                  já configurado.
                </p>
              </div>
              <ul className="space-y-3">
                {[
                  "Site profissional sob medida para o seu segmento",
                  "Design responsivo (perfeito no celular)",
                  "Copy persuasiva focada em WhatsApp",
                  "Hospedagem e domínio configurados",
                  "Integração com WhatsApp e Google Maps",
                  "SEO básico para aparecer no Google",
                  "Suporte pós-entrega",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="grid place-items-center w-6 h-6 rounded-full bg-orange-100 text-orange-600 shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5" strokeWidth={3} />
                    </span>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* PROCESSO 3 PASSOS */}
        <section className="py-16 px-5 bg-gray-50">
          <div className="max-w-5xl mx-auto">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">
                Como funciona
              </span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
                Em 3 passos simples
              </h2>
            </div>

            <div className="mt-12 grid md:grid-cols-3 gap-4">
              {[
                { n: "1", t: "Briefing de 5 min", d: "Você manda um áudio no WhatsApp contando o nome do negócio, o que faz e o que quer comunicar.", icon: MessageCircle },
                { n: "2", t: "Construção pelo nosso time", d: "Nosso time monta seu site sob medida. Você recebe um link de prévia para revisar.", icon: Rocket },
                { n: "3", t: "No ar e pronto para divulgação", d: "Aprovou? Publicamos. Seu site fica pronto para apresentar sua oferta e receber contatos.", icon: Sparkles },
              ].map((s) => (
                <div key={s.n} className="relative rounded-2xl bg-white border border-gray-100 p-6 shadow-sm">
                  <div className="absolute -top-3 -left-3 grid place-items-center w-9 h-9 rounded-full bg-orange-600 text-white text-sm font-bold shadow-md">
                    {s.n}
                  </div>
                  <s.icon className="w-7 h-7 text-orange-600" />
                  <h3 className="mt-3 font-bold text-gray-900 text-lg">{s.t}</h3>
                  <p className="mt-2 text-sm text-gray-600 leading-relaxed">{s.d}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PARA QUEM É */}
        <section className="py-16 px-5 bg-gray-50">
          <div className="max-w-4xl mx-auto text-center">
            <span className="text-xs font-bold uppercase tracking-wider text-orange-600">Para quem é</span>
            <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
              Feito para quem não tem tempo a perder
            </h2>
            <div className="mt-8 flex flex-wrap justify-center gap-2">
              {[
                "Assistência técnica","Eletricistas","Instaladores","Salões de beleza","Construção civil",
                "Consultores","Autônomos","Montadores de móveis","Pequenos comércios","Prestadores de serviço",
              ].map((p) => (
                <span key={p} className="px-4 py-2 rounded-full bg-white border border-gray-200 text-sm text-gray-700">{p}</span>
              ))}
            </div>
          </div>
        </section>

        {/* Infraestrutura: condições confirmadas para este serviço */}
        <section className="sx-infra" aria-labelledby="sx-infra-title">
          <div className="sx-wrap">
            <p className="sx-overline">Infraestrutura e suporte</p>
            <h2 id="sx-infra-title">Seu site pronto para entrar no ar.</h2>
            <div className="sx-infra-grid">
              <div><ShieldCheck aria-hidden="true" /><h3>Domínio e SSL</h3><p>Registro do domínio, configuração DNS e certificado SSL no escopo inicial.</p></div>
              <div><Smartphone aria-hidden="true" /><h3>Hospedagem e responsividade</h3><p>Hospedagem no primeiro ano, design mobile-first e adaptação ao desktop.</p></div>
              <div><MessageCircle aria-hidden="true" /><h3>Revisão e suporte</h3><p>Prévia para sua aprovação e suporte a ajustes pontuais por até 30 dias após a entrega.</p></div>
            </div>
          </div>
        </section>

        {/* FAQ (12 Q&A) — âncora #faq com offset para o header fixo (scroll suave herdado de html{scroll-behavior:smooth}). */}
        <section id="faq" className="py-16 px-5 scroll-mt-28 lg:scroll-mt-32">
          <div className="max-w-3xl mx-auto">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-wider text-orange-600">FAQ</span>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-gray-900">
                Perguntas frequentes sobre o Site Express
              </h2>
              <p className="mt-3 text-gray-600">Tudo que você precisa saber antes de pedir.</p>
            </div>

            <Accordion type="single" collapsible className="mt-10 space-y-3">
              {FAQ.map((f, i) => {
                const anchor = `faq-${f.q
                  .toLowerCase()
                  .normalize("NFD")
                  .replace(/[\u0300-\u036f]/g, "")
                  .replace(/[^a-z0-9]+/g, "-")
                  .replace(/^-+|-+$/g, "")
                  .slice(0, 60)}`;
                return (
                  <AccordionItem
                    key={f.q}
                    id={anchor}
                    value={`item-${i}`}
                    className="rounded-2xl bg-gray-50 border border-gray-100 px-5 data-[state=open]:bg-white data-[state=open]:shadow-sm transition scroll-mt-28 lg:scroll-mt-32"
                  >
                    <AccordionTrigger className="text-left font-semibold text-gray-900 hover:no-underline py-5">
                      {f.q}
                    </AccordionTrigger>
                    <AccordionContent className="text-gray-600 leading-relaxed pb-5">
                      {f.a}
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </section>


        {/* CTA FINAL */}
        <section className="py-20 px-5 bg-gradient-to-br from-orange-600 to-orange-500 text-white text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-bold">
              Seu próximo cliente precisa entender o que você faz.
            </h2>
            <p className="mt-4 text-lg opacity-95">
              Site Express chave-na-mão: nossa equipe entrega uma página sob medida para apresentar seu negócio e facilitar o contato.
            </p>
            <a href="#comprar" className={ctaFinalClass}>
              Comprar Site Express <ArrowRight className="w-4 h-4" />
            </a>
            <p className="mt-6 text-sm opacity-90">
              <Link to="/servicos" className="underline hover:opacity-100">Ver todos os serviços da 0WEB</Link>
            </p>
          </div>
        </section>
      </main>
      <RelatedLinksGrid
        title="Serviços relacionados"
        subtitle="Acelere o crescimento depois que o seu site estiver no ar."
        only={["/servicos/criacao-de-sites", "/servicos/landing-pages", "/servicos/site-pro"]}
      />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
