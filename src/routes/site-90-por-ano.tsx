import { createFileRoute } from "@tanstack/react-router";
import { useRef, useState, lazy, Suspense, useEffect, type FormEvent } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  ArrowDownRight,
  ArrowLeft,
  Check,
  Plus,
  X,
  Zap,
  Play,
  Pause,
  ChevronDown,
} from "lucide-react";
import { absUrl } from "@/lib/seo";
import { ConsentBanner } from "@/components/site/ConsentBanner";
import { getMetaPixelId, parseCampaignSearch } from "@/lib/site-config";
import { earlyCampaignMetaPixelScript } from "@/lib/meta-pixel-early";
import { siteProfessionalNativeAction } from "@/lib/site-profissional/attribution";

// This small, route-owned sheet is the entire visual first frame. Inline it
// to remove the render-blocking round trip without changing any design rule.
import css from "@/styles/site-profissional.css?url";

// Same quiz and persistence contract as /site-profissional, with explicit attribution even without JS.
const loadSiteQuiz = () => import("@/lib/site-profissional/Quiz").then(({ SiteQuiz }) => ({ default: SiteQuiz }));
const SiteQuiz = lazy(loadSiteQuiz);
// Warm only on explicit intent; never in the initial render or a scrolling callback.
function prepareSiteQuiz() { void loadSiteQuiz().catch(() => {}); }
const url = absUrl("/site-90-por-ano");
const title = "Site profissional por R$ 90 por ano | Só para os 5 primeiros fechamentos | 0WEB";
const description =
  "Oferta relâmpago 0WEB: site por R$ 90 por ano para os cinco primeiros fechamentos. Amostra antes, sem custo nem compromisso; só paga após aprovado, nada antecipado. Hospedagem inclusa no portfólio 0WEB, 1 atualização por mês, sem domínio.";

const faq: Array<[string, string]> = [
  [
    "Quanto custa e para quem vale?",
    "R$ 90 por ano, para os cinco primeiros fechamentos. Não há data final; o cadastro não reserva uma vaga. A 0WEB confirma a disponibilidade antes da contratação.",
  ],
  [
    "Preciso pagar alguma coisa antes?",
    "Não. Nada antecipado: primeiro você vê a amostra do site, sem custo e sem compromisso, e só paga os R$ 90 do ano se aprovar.",
  ],
  [
    "E se eu não gostar da amostra?",
    "Você não paga nada. A amostra é apresentada antes de qualquer cobrança, justamente para você decidir sem compromisso.",
  ],
  [
    "Onde o site fica hospedado?",
    "A hospedagem está incluída nos R$ 90 por ano. Seu site fica no portfólio da 0WEB, em um endereço como 0web.com.br/portfolio/xxxx.",
  ],
  [
    "Posso pedir alterações depois?",
    "Sim. Você pode pedir qualquer alteração em uma atualização por mês. Se não usar, ela não acumula para o mês seguinte.",
  ],
  ["O domínio está incluso?", "Não. Esta oferta relâmpago não inclui domínio."],
  [
    "Como eu começo?",
    "Clique em “Quero minha amostra grátis” e responda às perguntas sobre o negócio. Depois do cadastro, a 0WEB entra em contato por escrito para acertar os detalhes da amostra.",
  ],
];

export const Route = createFileRoute("/site-90-por-ano")({
  validateSearch: parseCampaignSearch,
  head: async () => {
    const { default: campaign } = await import("@/styles/site-90-por-ano.css?raw");
    return {
      links: [
        { rel: "canonical", href: url },
        { rel: "stylesheet", href: css },
      ],
      styles: [{ id: "0web-annual-first-frame", children: campaign }],
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: url },
        {
          property: "og:image",
          content: absUrl("/images/site-profissional/oferta-90-ano-r2.jpg"),
        },
        // Landing de campanha com vagas limitadas: fora do índice, sem competir
        // com a página recorrente /site-profissional.
        { name: "robots", content: "noindex,follow" },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        {
          property: "og:image:alt",
          content: "Oferta relâmpago 0WEB: site por R$ 90 por ano",
        },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        {
          name: "twitter:image",
          content: absUrl("/images/site-profissional/oferta-90-ano-r2.jpg"),
        },
      ],
      scripts: [
        { children: earlyCampaignMetaPixelScript(getMetaPixelId()) },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            name: "Site 0WEB — oferta relâmpago R$ 90 por ano",
            serviceType: "Criação de site no portfólio 0WEB com hospedagem inclusa",
            description,
            url,
            provider: { "@type": "Organization", name: "0WEB", url: absUrl("/") },
            areaServed: { "@type": "Country", name: "Brasil" },
            offers: {
              "@type": "Offer",
              url,
              priceSpecification: {
                "@type": "UnitPriceSpecification",
                price: "90",
                priceCurrency: "BRL",
                unitText: "ano",
              },
            },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faq.map(([question, answer]) => ({
              "@type": "Question",
              name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          }),
        },
      ],
    };
  },
  component: FlashOffer,
});

const media = "/images/site-profissional/";
const projects = [
  {
    branch: "Hospedagem",
    name: "Pousada Azul Atlântica",
    slug: "pousada-azul-atlantica",
    copy: "Quem vai viajar quer ver onde vai ficar. A página mostra a pousada, os quartos e o caminho até a praia.",
  },
  {
    branch: "Gastronomia",
    name: "Old School Bakecheri",
    slug: "old-school-bakecheri",
    copy: "O café e os produtos da casa dão o tom da página. O visitante encontra o cardápio e escolhe o que pedir.",
  },
  {
    branch: "Serviços",
    name: "Barbearia do Guizão",
    slug: "barbearia-do-guizao",
    copy: "Antes de marcar um horário, o cliente pode conhecer a barbearia, ver os serviços e escolher o corte.",
  },
  {
    branch: "Interiores",
    name: "JKL Decor",
    slug: "jkl-decor",
    copy: "Os ambientes planejados mostram acabamentos e soluções de espaço para quem está pensando em pedir um orçamento.",
  },
  {
    branch: "Beleza",
    name: "Renata Beauty Studio",
    slug: "renata-beauty",
    copy: "A página apresenta o estilo do estúdio e os serviços de beleza para quem está decidindo qual atendimento escolher.",
  },
];

// The first frame uses the existing optimized LCP images. Additional real
// desktop/mobile captures are loaded only when the visitor chooses a scene.
const heroScenes = [
  { name: "Gosto de Verão", segment: "Sorveteria", slug: "gosto-de-verao" },
  { name: "Pousada Azul Atlântica", segment: "Hospedagem", slug: "pousada-azul-atlantica" },
  { name: "JKL Decor", segment: "Interiores", slug: "jkl-decor" },
] as const;

function HeroShowreel() {
  const [selected, setSelected] = useState(0);
  const scene = heroScenes[selected];
  const editorial = media + "editorial/" + scene.slug;
  const first = selected === 0;
  return (
    <figure className="z90-visual">
      <div className="z90-film-floor" aria-hidden="true" />
      <div className="z90-film-beam" aria-hidden="true" />
      <a
        key={scene.slug}
        className="z90-devices"
        data-frame={selected}
        onPointerMove={(event) => {
          if (
            event.pointerType !== "mouse" ||
            window.matchMedia("(prefers-reduced-motion: reduce)").matches
          )
            return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const x = (event.clientX - bounds.left) / Math.max(bounds.width, 1) - 0.5;
          const y = (event.clientY - bounds.top) / Math.max(bounds.height, 1) - 0.5;
          event.currentTarget.style.setProperty(
            "--z90-yaw",
            `${Math.max(-5, Math.min(5, x * 10))}deg`,
          );
          event.currentTarget.style.setProperty(
            "--z90-pitch",
            `${Math.max(-4, Math.min(4, -y * 8))}deg`,
          );
        }}
        onPointerLeave={(event) => {
          event.currentTarget.style.removeProperty("--z90-yaw");
          event.currentTarget.style.removeProperty("--z90-pitch");
        }}
        href={"/portfolio/" + scene.slug}
        target="_blank"
        rel="noopener"
        aria-label={"Abrir o site " + scene.name + " em nova aba"}
      >
        <span className="z90-laptop">
          <img
            src={first ? media + "desktop-880.webp" : editorial + "-1060.webp"}
            srcSet={
              first
                ? media +
                  "desktop-360.webp 360w, " +
                  media +
                  "desktop-640.webp 640w, " +
                  media +
                  "desktop-880.webp 880w"
                : editorial + "-640.webp 640w, " + editorial + "-1060.webp 1060w"
            }
            sizes="(max-width: 800px) 76vw, 47vw"
            width={first ? 880 : 1060}
            height={first ? 564 : 679}
            fetchPriority={first ? "high" : "auto"}
            alt={"Site de " + scene.name + " no computador"}
          />
          <span className="z90-screen-reflection" aria-hidden="true" />
        </span>
        <span className="z90-phone">
          <img
            src={first ? media + "mobile-256.webp" : editorial + "-390.webp"}
            width={first ? 256 : 390}
            height={first ? 554 : 844}
            alt={"O site de " + scene.name + " no celular"}
          />
          <span className="z90-screen-reflection" aria-hidden="true" />
        </span>
        <span className="z90-open-frame" aria-hidden="true">
          <ArrowUpRight size={17} /> Explorar site real
        </span>
      </a>
      <div className="z90-film-console">
        <div className="z90-film-title" aria-live="polite" aria-atomic="true">
          <span className="z90-film-kicker">Portfólio real · {scene.segment}</span>
          <strong>{scene.name}</strong>
        </div>
        <div className="z90-film-select" role="group" aria-label="Escolher cena de portfólio">
          {heroScenes.map((item, index) => (
            <button
              key={item.slug}
              type="button"
              aria-label={"Ver " + item.name}
              aria-pressed={selected === index}
              onClick={() => setSelected(index)}
            >
              {String(index + 1).padStart(2, "0")}
            </button>
          ))}
        </div>
      </div>
      <figcaption>
        <a href="#exemplos">
          Ver mais exemplos <ChevronDown size={17} aria-hidden="true" />
        </a>
      </figcaption>
    </figure>
  );
}

function Showcase() {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const fallbackMp4 = useRef(false);
  const project = projects[index];
  function choose(i: number) {
    if (i === index) return;
    video.current?.pause();
    setPlaying(false);
    setIndex(i);
  }
  async function toggle() {
    const player = video.current;
    if (!player) return;
    if (!player.paused) {
      player.pause();
      return;
    }
    try {
      // Never give the browser a playable URL on SSR/hydration or scrolling.
      // Assign it in the actual user gesture so even browsers that ignore
      // preload="none" cannot transfer video before the visitor asks for it.
      if (!player.getAttribute("src")) {
        const webm = !fallbackMp4.current && Boolean(player.canPlayType("video/webm"));
        player.src =
          media + (webm ? "galeria/pousada-navegacao.webm" : "galeria/pousada-navegacao.mp4");
        fallbackMp4.current = true;
      }
      await player.play();
    } catch (error) {
      if ((error as Error).name !== "AbortError") setFailed(true);
    }
  }
  return (
    <section id="exemplos" className="z90-examples" aria-labelledby="z90-show-title">
      <div className="z90-wrap">
        <div className="z90-intro">
          <h2 id="z90-show-title">
            Um site com a cara <br />
            do <em>seu negócio.</em>
          </h2>
          <p>
            Explore páginas do portfólio da 0WEB. Escolha um ramo para ver como cada negócio se
            apresenta.
          </p>
        </div>
        <div role="group" aria-label="Exemplos por ramo" className="z90-tabs">
          {projects.map(({ branch }, i) => (
            <button type="button" key={branch} aria-pressed={i === index} onClick={() => choose(i)}>
              <span aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
              {branch}
            </button>
          ))}
        </div>
        <div className="z90-stage">
          <div className="z90-stage-frame">
            <div className="z90-frame-bar" aria-hidden="true">
              <span />
              <span>0WEB · PORTFÓLIO REAL</span>
              <span>{String(index + 1).padStart(2, "0")} / 05</span>
            </div>
            <div key={project.slug} className="z90-screen">
              {index === 0 && !failed ? (
                <video
                  muted
                  playsInline
                  ref={video}
                  preload="none"
                  poster={media + "galeria/pousada-poster.webp"}
                  aria-label="Navegação pelo site da Pousada Azul Atlântica, sem áudio"
                  onPlay={() => setPlaying(true)}
                  onPause={() => setPlaying(false)}
                  onEnded={() => setPlaying(false)}
                  onError={() => setFailed(true)}
                />
              ) : (
                <img
                  alt={"Página de " + project.name}
                  width="1060"
                  height="680"
                  loading="lazy"
                  src={media + "editorial/" + project.slug + "-1060.webp"}
                  srcSet={
                    media +
                    "editorial/" +
                    project.slug +
                    "-640.webp 640w, " +
                    media +
                    "editorial/" +
                    project.slug +
                    "-1060.webp 1060w"
                  }
                  sizes="(max-width: 800px) 92vw, 60vw"
                />
              )}
            </div>
          </div>
          <div className="z90-description">
            <div className="z90-arrows">
              <button
                type="button"
                aria-label="Exemplo anterior"
                onClick={() => choose((index + projects.length - 1) % projects.length)}
              >
                <ArrowLeft />
              </button>
              <button
                type="button"
                aria-label="Próximo exemplo"
                onClick={() => choose((index + 1) % projects.length)}
              >
                <ArrowRight />
              </button>
            </div>
            <div aria-live="polite" aria-atomic="true">
              <h3>{project.name}</h3>
              <p>{project.copy}</p>
            </div>
            {index === 0 && !failed && (
              <button className="z90-play" type="button" onClick={toggle}>
                {playing ? <Pause size={17} /> : <Play size={17} fill="currentColor" />}
                {playing ? "Pausar vídeo" : "Ver o site em movimento"}
              </button>
            )}
            {index === 0 && failed && (
              <button className="z90-play" type="button" onClick={() => setFailed(false)}>
                <Play size={17} /> Tentar carregar vídeo novamente
              </button>
            )}
            <a href={"/portfolio/" + project.slug} target="_blank" rel="noopener">
              Abrir site em nova aba <ArrowUpRight size={18} />
            </a>
          </div>
        </div>
        <noscript>
          <a href="/portfolio">Ver todas as páginas do portfólio</a>
        </noscript>
      </div>
    </section>
  );
}

const journey = [
  {
    step: "01",
    label: "Encontrar",
    headline: "Seu cliente começa com uma busca.",
    description:
      "Quem precisa de um serviço quer encontrar informações confiáveis sobre a empresa. Ter uma página própria facilita a divulgação do endereço digital.",
    visual: "Antes do contato",
  },
  {
    step: "02",
    label: "Conhecer",
    headline: "A primeira impressão tem endereço.",
    description:
      "Fotos, identidade visual e informações sobre o negócio ajudam o visitante a entender o que você oferece, inclusive pelo celular.",
    visual: "Exemplo real · Gosto de Verão",
  },
  {
    step: "03",
    label: "Conversar",
    headline: "Do interesse ao próximo passo.",
    description:
      "Uma chamada clara orienta o visitante a solicitar informações. Cada site pode apresentar os canais apropriados ao seu negócio.",
    visual: "Exemplo ilustrativo de jornada",
  },
] as const;

function CustomerJourney() {
  const [active, setActive] = useState(0);
  const scene = journey[active];
  return (
    <section id="jornada" className="z90-story" aria-labelledby="z90-story-title">
      <div className="z90-wrap">
        <div className="z90-story-heading">
          <p className="z90-eyebrow">
            <span /> Da busca à conversa
          </p>
          <h2 id="z90-story-title">
            A vida do seu negócio <em>do outro lado da tela.</em>
          </h2>
          <p>
            Explore três momentos de uma experiência digital. Você não precisa imaginar o resultado
            no escuro.
          </p>
        </div>
        <div className="z90-story-film">
          <div className="z90-story-scene" data-scene={active} key={scene.step}>
            <span className="z90-story-index" aria-hidden="true">
              {scene.step}
            </span>
            <div className="z90-story-glow" aria-hidden="true" />
            <div className="z90-story-interface" aria-hidden="true">
              {active === 0 ? (
                <div className="z90-story-search">
                  <span>Uma empresa perto de mim</span>
                  <span className="z90-story-searchline">
                    <span /> serviços · localização · contato
                  </span>
                  <div>
                    <b>Seu negócio</b>
                    <span>O que você faz. Onde atende. Como conversar.</span>
                  </div>
                  <small>Busca ilustrativa, sem promessa de posição.</small>
                </div>
              ) : active === 1 ? (
                <div className="z90-story-device">
                  <img
                    src={media + "mobile-256.webp"}
                    width="256"
                    height="554"
                    alt=""
                    loading="lazy"
                  />
                </div>
              ) : (
                <div className="z90-story-conversation">
                  <span>O que você gostaria de saber?</span>
                  <span>
                    Conhecer os serviços <ArrowUpRight size={16} />
                  </span>
                  <span>
                    Solicitar informações <ArrowRight size={16} />
                  </span>
                  <small>Fluxo ilustrativo, não envia mensagens.</small>
                </div>
              )}
            </div>
            <span className="z90-story-caption">{scene.visual}</span>
          </div>
          <div className="z90-story-reading">
            <div className="z90-story-tabs" role="group" aria-label="Capítulos da jornada">
              {journey.map((chapter, index) => (
                <button
                  key={chapter.step}
                  type="button"
                  aria-pressed={active === index}
                  onClick={() => setActive(index)}
                >
                  <span>{chapter.step}</span>
                  {chapter.label}
                </button>
              ))}
            </div>
            <div key={scene.step} className="z90-story-text" aria-live="polite" aria-atomic="true">
              <h3>{scene.headline}</h3>
              <p>{scene.description}</p>
            </div>
            <a className="z90-story-next" href="#exemplos">
              Ver sites de verdade <ArrowDownRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
        <noscript>
          <p>
            Depois de encontrar sua empresa, o visitante pode conhecer os serviços e escolher como
            entrar em contato. Explore os exemplos abaixo.
          </p>
        </noscript>
      </div>
    </section>
  );
}

function RelatedSolutions() {
  return (
    <section id="solucoes" className="z90-wrap z90-related" aria-labelledby="z90-related-title">
      <div>
        <p className="z90-eyebrow">
          <span /> O ecossistema 0WEB
        </p>
        <h2 id="z90-related-title">
          Mais caminhos para <em>crescer online.</em>
        </h2>
        <p>
          Esta oferta anual é uma condição específica. Explore nossas outras soluções, cada uma com
          suas próprias condições.
        </p>
      </div>
      <div className="z90-related-links">
        <a href="/site-profissional">
          <span>
            <b>Site profissional mensal</b>
            <small>Compare as opções de criação de sites.</small>
          </span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a href="/site-profissional/segmentos">
          <span>
            <b>Sites por segmento</b>
            <small>Encontre ideias para o seu ramo.</small>
          </span>
          <ArrowUpRight aria-hidden="true" />
        </a>
        <a href="/servicos">
          <span>
            <b>Todos os serviços</b>
            <small>Veja outras soluções digitais da 0WEB.</small>
          </span>
          <ArrowUpRight aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

function FlashOffer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const exit = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);
  const nativeAction = siteProfessionalNativeAction(Route.useSearch());
  useEffect(() => {
    if (started || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const began = performance.now();
    function leave(event: MouseEvent) {
      if (
        event.clientY > 0 ||
        event.relatedTarget ||
        window.scrollY < 240 ||
        performance.now() - began < 12000 ||
        document.querySelector("dialog[open], .sp-consent > div") ||
        !exit.current?.showModal
      )
        return;
      document.removeEventListener("mouseleave", leave);
      exit.current.showModal();
    }
    document.addEventListener("mouseleave", leave);
    return () => document.removeEventListener("mouseleave", leave);
  }, [started]);
  function openRequest(event: FormEvent<HTMLFormElement>) {
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    exit.current?.close();
    if (!started) {
      // Measure the first intentional funnel opening, not the page visit or a lead.
      void import("@/lib/analytics")
        .then(({ getConsent, trackEvent }) => {
          const consent = getConsent();
          if (consent.decided === true && consent.analytics_storage === "granted") {
            trackEvent("funnel_open", { path: "/site-90-por-ano", offer: "site-90-por-ano" });
          }
        })
        .catch(() => {});
    }
    setStarted(true);
    dialog.current.showModal();
  }
  function action(label = "Quero minha amostra grátis") {
    return (
      <form method="post" action={nativeAction} onSubmit={openRequest} className="z90-request">
        <input type="hidden" name="_wizard" value="1" />
        <input type="hidden" name="offer" value="site-90-por-ano" />
        <button type="submit" aria-haspopup="dialog" onPointerEnter={prepareSiteQuiz} onPointerDown={prepareSiteQuiz} onFocus={prepareSiteQuiz}>
          {label}
          <ArrowRight size={21} aria-hidden="true" />
        </button>
      </form>
    );
  }
  return (
    <>
      <div className="sp-consent">
        <ConsentBanner />
      </div>
      <div className="z90" id="inicio">
        <header className="z90-head">
          <div className="z90-wrap">
            <a href="/" aria-label="0WEB, página inicial">
              <img
                src={media + "0web-logo-annual-320.webp"}
                srcSet={
                  media +
                  "0web-logo-annual-320.webp 320w, " +
                  media +
                  "0web-logo-annual-480.webp 480w"
                }
                sizes="(max-width: 800px) 142px, 174px"
                width="480"
                height="148"
                decoding="async"
                alt="0WEB · Do zero ao digital"
              />
            </a>
            <nav aria-label="Navegação da oferta">
              <a href="#exemplos">Exemplos</a>
              <a href="#oferta">Como funciona</a>
              <a href="#solucoes">Soluções</a>
              <a href="#duvidas">Dúvidas</a>
            </nav>
            {action("Pedir amostra")}
          </div>
        </header>
        <main>
          <section id="pedido" className="z90-hero" aria-labelledby="z90-title">
            <div className="z90-orbit" aria-hidden="true">
              <i />
              <i />
              <i />
            </div>
            <div className="z90-wrap">
              <div className="z90-copy">
                <p className="z90-flash">
                  <Zap size={18} fill="currentColor" aria-hidden="true" />
                  Oferta relâmpago
                </p>
                <h1 id="z90-title">
                  Site profissional{" "}
                  <span className="z90-price">
                    <span>R$</span> 90<small>/ano</small>
                  </span>
                </h1>
                <p className="z90-promise">Veja seu site antes de pagar.</p>
                <p className="z90-explain">
                  A amostra é grátis e sem compromisso. <strong>Você só paga se aprovar.</strong>
                </p>
                {action()}
                <p className="z90-limit">
                  Somente para os <strong>5 primeiros fechamentos</strong>.
                </p>
              </div>
              <HeroShowreel />
            </div>
          </section>
          <CustomerJourney />
          <Showcase />
          <section id="oferta" className="z90-process" aria-labelledby="z90-how">
            <div className="z90-process-light" aria-hidden="true" />
            <div className="z90-wrap">
              <div>
                <h2 id="z90-how">
                  Primeiro, você vê.
                  <br />
                  <em>Depois, decide.</em>
                </h2>
                <ol>
                  <li>
                    <h3>Conte o que precisa</h3>
                    <p>
                      Escolha seu objetivo, ramo, cidade e prioridade. Deixe seu contato no final.
                    </p>
                  </li>
                  <li>
                    <h3>Veja a amostra grátis</h3>
                    <p>
                      A 0WEB confirma os detalhes por escrito e prepara uma prévia para você
                      avaliar.
                    </p>
                  </li>
                  <li>
                    <h3>Aprove se gostar</h3>
                    <p>Se aprovar, você paga R$ 90 pelo ano. Se não aprovar, não paga nada.</p>
                  </li>
                </ol>
              </div>
              <div className="z90-terms">
                <h3>O que está incluído</h3>
                <ul>
                  <li>
                    <Check />
                    <span>
                      <b>Site profissional no portfólio 0WEB</b>Com hospedagem inclusa, sem domínio
                      próprio. O endereço segue este formato <code>0web.com.br/portfolio/xxxx</code>
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <b>Uma atualização por mês</b>Você pode pedir qualquer alteração. A
                      atualização não acumula para o mês seguinte.
                    </span>
                  </li>
                  <li>
                    <Check />
                    <span>
                      <b>Amostra sem compromisso</b>Nenhum pagamento antecipado.
                    </span>
                  </li>
                </ul>
                {action()}
              </div>
            </div>
          </section>
          <RelatedSolutions />
          <section id="duvidas" className="z90-wrap z90-faq" aria-labelledby="z90-questions">
            <div>
              <h2 id="z90-questions">
                Dúvidas sobre <em>a oferta</em>
              </h2>
              <a href="/portfolio">
                Conhecer o portfólio <ArrowUpRight size={19} />
              </a>
            </div>
            <div>
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Plus aria-hidden="true" size={22} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
          <section className="z90-end">
            <div className="z90-wrap">
              <h2>
                Quer ver como ficaria <em>o seu site?</em>
              </h2>
              <p>R$ 90 por ano, somente para os cinco primeiros fechamentos.</p>
              {action()}
              <p>Sem compromisso. Só paga se aprovar.</p>
            </div>
          </section>
        </main>
        <footer className="z90-wrap">
          <a href="/">0web.com.br</a>
          <a href="/politica-privacidade">Privacidade</a>
          <a href="#inicio">Voltar ao topo ↑</a>
        </footer>
        <dialog className="z90-exit" ref={exit} aria-labelledby="z90-leaving">
          <button type="button" onClick={() => exit.current?.close()} aria-label="Fechar convite">
            <X />
          </button>
          <img src={media + "loja-460.webp"} width="460" height="596" alt="" loading="lazy" />
          <div>
            <h2 id="z90-leaving">Quer ver antes de decidir?</h2>
            <p>Peça uma amostra grátis, sem compromisso. Só pague os R$ 90 pelo ano se aprovar.</p>
            {action("Pedir amostra grátis")}
            <button type="button" onClick={() => exit.current?.close()}>
              Continuar na página
            </button>
          </div>
        </dialog>
      </div>
      <div className="sp99 z90-quiz">
        <dialog ref={dialog} className="sp-dialog" aria-labelledby="sp-dialog-title">
          <button
            type="button"
            className="sp-close"
            onClick={() => dialog.current?.close()}
            aria-label="Fechar formulário"
          >
            <X />
          </button>
          {started && (
            <Suspense
              fallback={
                <h2 id="sp-dialog-title" role="status">
                  Preparando sua amostra grátis…
                </h2>
              }
            >
              <SiteQuiz action={nativeAction} offer="site-90-por-ano" />
            </Suspense>
          )}
        </dialog>
      </div>
    </>
  );
}
