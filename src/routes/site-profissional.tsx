import { createFileRoute } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  lazy,
  Suspense,
  type MouseEvent,
} from "react";
import {
  ArrowDown,
  ArrowUp,
  Phone,
  ArrowUpRight,
  Check,
  Plus,
  Monitor,
  Smartphone,
  X,
  MapPin,
  Search,
  PencilLine,
} from "lucide-react";
import { absUrl } from "@/lib/seo";
import { ConsentBanner } from "@/components/site/ConsentBanner";
import { parseCampaignSearch } from "@/lib/site-config";

import css from "@/styles/site-profissional.css?url";

const SiteQuiz = lazy(() =>
  import("@/lib/site-profissional/Quiz").then(({ SiteQuiz }) => ({
    default: SiteQuiz,
  })),
);
const url = absUrl("/site-profissional");
const title = "Criação de sites em Curitiba e SJP | R$ 99,99/mês | 0WEB";
const description =
  "Criação de sites em Curitiba e São José dos Pinhais (SJP) por R$ 99,99/mês. Hospedagem, suporte e SEO local incluídos. Peça seu diagnóstico gratuito.";
export const Route = createFileRoute("/site-profissional")({
  validateSearch: parseCampaignSearch,
  head: () => ({
    links: [
      { rel: "canonical", href: url },
      { rel: "stylesheet", href: css },
    ],
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      {
        property: "og:image",
        content: absUrl("/images/site-profissional/0web-site-profissional.jpg"),
      },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Site Profissional",
          url,
          provider: { "@type": "Organization", name: "0WEB", url: absUrl("/") },
          areaServed: ["Curitiba", "São José dos Pinhais"],
          offers: {
            "@type": "Offer",
            url,
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "99.99",
              priceCurrency: "BRL",
              unitText: "mês",
            },
          },
        }),
      },
    ],
  }),
  component: Campaign,
});

const faq = [
  [
    "E se eu não gostar do layout?",
    "Você vê uma prévia gratuita antes de contratar. Se não gostar, pode desistir sem pagar pela prévia.",
  ],
  [
    "Meu site vai aparecer no Google?",
    "Preparamos o site para que o Google encontre seus serviços e as cidades onde você atende. O Google decide quando indexar a página e em que posição exibi-la.",
  ],
  [
    "Posso cancelar quando quiser?",
    "Sim. O plano mensal não tem fidelidade. Ao cancelar, a 0WEB garante o backup e a entrega dos arquivos do seu site.",
  ],
  [
    "O domínio é meu?",
    "Sim. O registro fica em seu nome. No plano anual pago à vista, o domínio está incluído. No mensal, você pode comprá-lo desde o início ou ter direito a ele após o quarto mês.",
  ],
  [
    "Já tenho domínio. Posso usá-lo?",
    "Sim. Depois do diagnóstico, informe o domínio para verificarmos a configuração com seu provedor.",
  ],
  [
    "Como peço uma alteração?",
    "Fale com o suporte da 0WEB. Você pode pedir uma alteração por semana. Os pedidos não usados não acumulam.",
  ],
  [
    "Quando meu site fica pronto e como pago?",
    "Com o material em mãos, combinamos o prazo de publicação. Depois de aprovar a prévia, você pode pagar por Pix ou cartão.",
  ],
];
// Keep the interactive portfolio below the fold, out of the hero preload.
const captures = {
  desktop: {
    src: "/images/site-profissional/desktop-640.webp",
    srcSet:
      "/images/site-profissional/desktop-360.webp 360w, /images/site-profissional/desktop-640.webp 640w, /images/site-profissional/desktop-880.webp 880w",
    sizes:
      "(min-width: 1400px) 555px, (min-width: 740px) 40vw, min(81vw, 510px)",
  },
  mobile: {
    src: "/images/site-profissional/mobile-256.webp",
    srcSet:
      "/images/site-profissional/mobile-144.webp 144w, /images/site-profissional/mobile-256.webp 256w",
    sizes:
      "(min-width: 1400px) 171px, (min-width: 740px) 13vw, min(25vw, 158px)",
  },
} as const;
const screens = [
  { file: "desktop", title: "Computador", Icon: Monitor },
  { file: "mobile", title: "Celular", Icon: Smartphone },
] as const;

function Showcase() {
  const [mobile, setMobile] = useState(false);
  return (
    <figure className="sp-exhibit" data-mobile={mobile}>
      <div className="sp-orbit" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <div className="sp-screens">
        {screens.map(({ file, title }) => (
          <div key={file} className={"sp-" + file}>
            <img
              {...captures[file]}
              alt={"Gosto de Verão em versão para " + title.toLowerCase()}
              width={file === "desktop" ? 1060 : 390}
              height={file === "desktop" ? 679 : 844}
              fetchPriority="low"
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </div>
      <figcaption>
        <a
          href="/portfolio/gosto-de-verao"
          target="_blank"
          rel="noopener noreferrer"
        >
          <strong>
            Gosto de Verão <ArrowUpRight size={15} />
          </strong>
          <span>Projeto autoral 0WEB</span>
        </a>
        <div role="group" aria-label="Destacar versão do site">
          {screens.map(({ file, title, Icon }) => (
            <button
              key={file}
              type="button"
              aria-label={title}
              title={title}
              aria-pressed={mobile === (file === "mobile")}
              onClick={() => setMobile(file === "mobile")}
            >
              <Icon size={19} />
            </button>
          ))}
        </div>
      </figcaption>
    </figure>
  );
}

function CampaignPortrait() {
  return (
    <div className="sp-frame" aria-hidden="true">
      <div className="sp-traces">
        <i />
        <i />
        <i />
      </div>
      <img
        src="/images/site-profissional/loja-460.webp"
        srcSet="/images/site-profissional/loja-290.webp 290w, /images/site-profissional/loja-460.webp 460w, /images/site-profissional/loja-650.webp 650w"
        sizes="(min-width: 1400px) 418px, (min-width: 740px) 31vw, min(39vw, 205px)"
        alt=""
        width={460}
        height={596}
        loading="eager"
        fetchPriority="high"
        decoding="async"
      />
    </div>
  );
}

function Campaign() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);
  const query = new URLSearchParams();
  const search = Route.useSearch();
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "gclid",
    "fbclid",
  ] as const) {
    const value = search[key];
    if (value) query.set(key, String(value));
  }
  const nativeAction =
    "/api/public/site-profissional" +
    (query.size ? "?" + query.toString() : "");
  const [sticky, setSticky] = useState(false);
  useEffect(() => {
    const anchor = document.getElementById("sp-start");
    if (!anchor || !window.IntersectionObserver) return;
    const observer = new IntersectionObserver(([entry]) =>
      setSticky(entry.boundingClientRect.bottom < 0),
    );
    observer.observe(anchor);
    return () => observer.disconnect();
  }, []);
  function openRequest(event: MouseEvent<HTMLAnchorElement>) {
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    setStarted(true);
    dialog.current.showModal();
  }
  const action = (
    <a
      className="sp-action"
      href={nativeAction}
      aria-haspopup="dialog"
      onClick={openRequest}
    >
      QUERO MEU SITE <ArrowUpRight size={21} />
    </a>
  );
  return (
    <>
      <div className="sp-consent">
        <ConsentBanner />
      </div>
      <div className="sp99">
        <header id="inicio" tabIndex={-1}>
          <a className="sp-logo" href="/" aria-label="0WEB, página inicial">
            <img
              src="/images/site-profissional/0web-marca.webp"
              alt="0WEB · Do zero ao digital"
              width={450}
              height={109}
            />
          </a>
          <a href="#beneficios">O plano</a>
          <a href="#duvidas">Dúvidas</a>
          <a className="sp-nav-work" href="/portfolio">
            Portfólio <ArrowUpRight size={16} />
          </a>
        </header>
        <main>
          <section className="sp-hero">
            <div className="sp-copy">
              <small>
                <MapPin size={15} /> Curitiba e São José dos Pinhais
              </small>
              <h1>
                Mais clientes. <span>Mais credibilidade.</span>{" "}
                <em>Mais vendas.</em>
              </h1>
              <div className="sp-pitch">
                <p>
                  Seu site profissional com hospedagem, suporte e SEO local — a
                  partir de{" "}
                  <strong>
                    R$ 99,99<span>/mês</span>
                  </strong>
                  <span className="sp-comma">, </span>
                  <b>sem taxa de instalação.</b>
                </p>
                <CampaignPortrait />
              </div>
              <div className="sp-actions" id="sp-start">
                {action}
                <a href="#projetos" className="sp-work-link">
                  Ver exemplo <ArrowDown size={17} />
                </a>
              </div>
              <div className="sp-note">
                <span>
                  <Check size={15} /> <span>Sem fidelidade</span>
                </span>
                <a href="#sp-domain">
                  <Check size={15} /> <span>Domínio em seu nome</span>
                </a>
                <a href="#beneficios">
                  <Check size={15} /> <span>Apareça no Google</span>
                </a>
              </div>
            </div>
          </section>
          <section className="sp-work sp-split" id="projetos">
            <div>
              <small>Portfólio 0WEB</small>
              <h2>
                Um site. <br />
                <em>Duas telas.</em>
              </h2>
              <p>
                Veja como a Gosto de Verão apresenta seus sabores no computador
                e no celular. Alterne as telas para comparar.
              </p>
              <a href="/portfolio" className="sp-work-link">
                Ver todos os projetos <ArrowUpRight size={18} />
              </a>
            </div>
            <Showcase />
          </section>
          <section id="beneficios" className="sp-split">
            <div>
              <small>Site profissional</small>
              <h2>
                Da busca ao
                <br />
                <em>orçamento.</em>
              </h2>
              <p>
                Quem pesquisa um serviço quer saber se você atende a região,
                como trabalha e por onde começar.
              </p>
            </div>
            <div className="sp-rows">
              {(
                [
                  [
                    Search,
                    "Mostre onde você atende",
                    "Títulos e descrições combinam seus serviços com as cidades atendidas. É a base do SEO local.",
                  ],
                  [
                    Smartphone,
                    "Apresente seu trabalho",
                    "O cliente vê suas fotos, entende a oferta e encontra o contato em telas pequenas e grandes.",
                  ],
                  [
                    PencilLine,
                    "Mantenha o site em dia",
                    "Precisa trocar uma foto ou atualizar o texto? Peça uma alteração por semana ao suporte. As alterações não acumulam.",
                  ],
                ] as const
              ).map(([Icon, label, body]) => (
                <article key={label}>
                  <Icon size={24} />
                  <div>
                    <h3>{label}</h3>
                    <p>{body}</p>
                  </div>
                </article>
              ))}
            </div>
          </section>
          <section className="sp-process">
            <small>Como funciona</small>
            <h2>Veja antes de contratar.</h2>
            <ol>
              {[
                [
                  "Diagnóstico",
                  "Conte o que sua empresa faz e escolha referências para o site.",
                ],
                [
                  "Prévia",
                  "Veja a proposta visual. Se não gostar, não paga pela prévia.",
                ],
                [
                  "Aprovação",
                  "Revise o conteúdo, combine o prazo e pague por Pix ou cartão.",
                ],
                [
                  "Publicação",
                  "A 0WEB coloca o site no ar e cuida da hospedagem e do suporte.",
                ],
              ].map(([label, body], i) => (
                <li key={label}>
                  <b>0{i + 1}</b>
                  <h3>{label}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
          </section>
          <section id="pedido">
            <div className="sp-offer sp-split">
              <div>
                <small>Plano mensal</small>
                <h2>Site Profissional</h2>
                <div className="sp-price">
                  R$ 99,99<span>/mês</span>
                </div>
                <p>Sem período mínimo no mensal.</p>
                {action}
                <a
                  href={nativeAction}
                  className="sp-secondary"
                  aria-haspopup="dialog"
                  onClick={openRequest}
                >
                  Falar pelo WhatsApp <ArrowUpRight size={16} />
                </a>
              </div>
              <div>
                <h3>O que está incluído</h3>
                <ul>
                  {[
                    "Site institucional responsivo",
                    "Hospedagem e suporte",
                    "Backup e entrega dos arquivos ao cancelar",
                    "SEO local nos títulos e textos",
                    "Uma alteração por semana, sem acúmulo",
                  ].map((x) => (
                    <li key={x}>
                      <Check size={18} />
                      {x}
                    </li>
                  ))}
                </ul>
                <p id="sp-domain">
                  <strong>Domínio</strong> incluído no anual pago à vista. No
                  mensal, você pode comprá-lo desde o início ou ter direito a
                  ele após o quarto mês.
                </p>
                <p>
                  <strong>Fora do plano</strong> <br />
                  Painel administrativo, gestão de anúncios e recursos
                  adicionais.
                </p>
              </div>
            </div>
          </section>
          <section id="duvidas" className="sp-split">
            <div>
              <small>Perguntas frequentes</small>
              <h2>
                Antes de
                <br />
                começar.
              </h2>
            </div>
            <div>
              {faq.map(([q, a]) => (
                <details key={q}>
                  <summary>
                    {q}
                    <Plus size={19} />
                  </summary>
                  <p>{a}</p>
                </details>
              ))}
            </div>
          </section>
          <section className="sp-final">
            <h2>
              Pare de perder vendas para quem <em>aparece antes de você.</em>
            </h2>
            {action}
          </section>
        </main>
        <dialog
          ref={dialog}
          className="sp-dialog"
          aria-labelledby="sp-dialog-title"
        >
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
                  Abrindo diagnóstico…
                </h2>
              }
            >
              <SiteQuiz action={nativeAction} />
            </Suspense>
          )}
        </dialog>
        <nav className="sp-quick" aria-label="Acesso rápido">
          {sticky && (
            <>
              <a
                className="sp-top"
                href="#inicio"
                aria-label="Voltar ao topo"
                title="Voltar ao topo"
              >
                <ArrowUp size={22} />
              </a>
              <div className="sp-sticky">{action}</div>
            </>
          )}
          <a
            href={nativeAction}
            className="sp-whats"
            aria-haspopup="dialog"
            aria-label="WhatsApp — abrir diagnóstico"
            title="Falar pelo WhatsApp"
            onClick={openRequest}
          >
            <span aria-hidden="true">
              <Phone size={16} fill="currentColor" />
            </span>
          </a>
        </nav>
        <footer>
          <a
            href="/"
            className="sp-footbrand"
            aria-label="0WEB, página inicial"
          >
            <img
              alt="0WEB · Do zero ao digital"
              src="/images/site-profissional/0web-completa.webp"
              width={480}
              height={148}
              loading="lazy"
              decoding="async"
            />
          </a>
          <b>0WEB · CNPJ 41.723.708/0001-58</b>
          <a href="/privacidade">Privacidade</a>
          <a href="/termos">Termos</a>
        </footer>
      </div>
    </>
  );
}
