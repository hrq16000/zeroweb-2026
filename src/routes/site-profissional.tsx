import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, lazy, Suspense, type MouseEvent } from "react";
import {
  ArrowDown,
  ArrowUp,
  Phone,
  ArrowUpRight,
  Check,
  Plus,
  Smartphone,
  X,
  MapPin,
  Search,
  PencilLine,
} from "lucide-react";
import { absUrl } from "@/lib/seo";
import { ConsentBanner } from "@/components/site/ConsentBanner";
import { parseCampaignSearch } from "@/lib/site-config";
import { siteProfessionalNativeAction } from "@/lib/site-profissional/attribution";

import css from "@/styles/site-profissional.css?url";
import { CampaignPortfolioStudio } from "@/components/site-profissional/CampaignPortfolioStudio";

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
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Site Profissional 0WEB, a partir de R$ 99,99 por mês" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      {
        name: "twitter:image",
        content: absUrl("/images/site-profissional/0web-site-profissional.jpg"),
      },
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
function CampaignHeroStage() {
  return (
    <figure className="sp-hero-stage" aria-label="Projeto real JKL Decor em duas telas">
      <div className="sp-stage-orbit" aria-hidden="true" />
      <div className="sp-stage-ruler" aria-hidden="true">
        <span>0WEB / EXPERIÊNCIA DIGITAL</span>
        <span>01—04</span>
      </div>
      <div className="sp-stage-desktop">
        <div className="sp-stage-chrome" aria-hidden="true">
          <i />
          <i />
          <i />
          <span>0web.com.br/portfolio/jkl-decor</span>
        </div>
        <img
          src="/images/site-profissional/editorial/jkl-decor-640.webp"
          srcSet="/images/site-profissional/editorial/jkl-decor-640.webp 640w, /images/site-profissional/editorial/jkl-decor-1060.webp 1060w"
          sizes="(min-width: 1200px) 530px, (min-width: 740px) 39vw, 1px"
          width={1060}
          height={679}
          alt="Site público JKL Decor em tela de computador"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
        />
      </div>
      <div className="sp-stage-phone">
        <div className="sp-stage-notch" aria-hidden="true" />
        <img
          src="/images/site-profissional/editorial/jkl-decor-260.webp"
          srcSet="/images/site-profissional/editorial/jkl-decor-260.webp 260w, /images/site-profissional/editorial/jkl-decor-390.webp 390w"
          sizes="(min-width: 1200px) 175px, (min-width: 740px) 12vw, 28vw"
          width={390}
          height={844}
          alt="Site público JKL Decor em um celular"
          loading="eager"
          decoding="async"
          fetchPriority="high"
        />
      </div>
      <figcaption className="sp-stage-caption">
        <span className="sp-stage-live" aria-hidden="true" />
        <span>
          <b>JKL Decor</b>
          <small>PROJETO REAL · NO AR</small>
        </span>
      </figcaption>
    </figure>
  );
}

function CampaignPresenceComparison() {
  return (
    <section className="sp-presence" aria-labelledby="sp-presence-title">
      <div className="sp-presence-copy">
        <small>A diferença está na experiência</small>
        <h2 id="sp-presence-title">
          Ser encontrado é só <em>o começo.</em>
        </h2>
        <p>
          Quem encontra sua empresa precisa entender o que você faz, onde atende e por que vale a
          pena conversar com você. Compare uma presença básica com um site criado para apresentar um
          negócio.
        </p>
      </div>
      <fieldset className="sp-presence-console">
        <legend className="sp-presence-legend">Comparar experiências digitais</legend>
        <input type="radio" name="sp-presence-view" id="sp-presence-basic" defaultChecked />
        <input type="radio" name="sp-presence-view" id="sp-presence-site" />
        <div className="sp-presence-switch">
          <label htmlFor="sp-presence-basic">Presença básica</label>
          <label htmlFor="sp-presence-site">Site profissional</label>
        </div>
        <div className="sp-presence-panel sp-presence-basic">
          <div className="sp-presence-tag">EXEMPLO ILUSTRATIVO · INFORMAÇÕES DISPERSAS</div>
          <div className="sp-presence-profile">
            <div className="sp-presence-avatar" aria-hidden="true">
              <Search size={26} />
            </div>
            <div>
              <b>Seu negócio</b>
              <span>Nome, telefone e localização</span>
            </div>
          </div>
          <div className="sp-presence-placeholder">
            <span />
            <span />
            <span />
          </div>
          <div className="sp-presence-caption">
            O visitante precisa buscar mais informações para tomar uma decisão.
          </div>
        </div>
        <div className="sp-presence-panel sp-presence-site">
          <div className="sp-presence-tag">PROJETO REAL · OLD SCHOOL BAKECHERI</div>
          <img
            src="/images/site-profissional/editorial/old-school-bakecheri-640.webp"
            width={640}
            height={410}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            alt="Captura pública do projeto Old School Bakecheri"
          />
          <div className="sp-presence-caption">
            Identidade, história, localização e próximo passo numa experiência própria.
          </div>
        </div>
      </fieldset>
    </section>
  );
}

function Campaign() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);
  const nativeAction = siteProfessionalNativeAction(Route.useSearch());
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
    <a className="sp-action" href={nativeAction} aria-haspopup="dialog" onClick={openRequest}>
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
              src="/images/site-profissional/0web-marca-240.webp"
              srcSet="/images/site-profissional/0web-marca-240.webp 240w, /images/site-profissional/0web-marca.webp 450w"
              sizes="(min-width: 740px) 210px, 125px"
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
                Mais clientes. <span>Mais credibilidade.</span> <em>Mais vendas.</em>
              </h1>
              <div className="sp-pitch">
                <p>
                  Seu site profissional com hospedagem, suporte e SEO local — a partir de{" "}
                  <strong>
                    R$ 99,99<span>/mês</span>
                  </strong>
                  <span className="sp-comma">, </span>
                  <b>sem taxa de instalação.</b>
                </p>
                <CampaignHeroStage />
              </div>
              <div className="sp-actions" id="sp-start">
                {action}
                <a href="#projetos" className="sp-work-link">
                  Ver projetos <ArrowDown size={17} />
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
          <CampaignPortfolioStudio requestHref={nativeAction} onOpenRequest={openRequest} />
          <CampaignPresenceComparison />
          <section id="beneficios" className="sp-split">
            <div>
              <small>Site profissional</small>
              <h2>
                Da busca ao
                <br />
                <em>orçamento.</em>
              </h2>
              <p>
                Quem pesquisa um serviço quer saber se você atende a região, como trabalha e por
                onde começar.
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
                  "Escolha seu tipo de negócio, objetivo e prioridade em cinco passos guiados.",
                ],
                ["Prévia", "Veja a proposta visual. Se não gostar, não paga pela prévia."],
                ["Aprovação", "Revise o conteúdo, combine o prazo e pague por Pix ou cartão."],
                ["Publicação", "A 0WEB coloca o site no ar e cuida da hospedagem e do suporte."],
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
                  Pedir diagnóstico gratuito <ArrowUpRight size={16} />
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
                  <strong>Domínio</strong> incluído no anual pago à vista. No mensal, você pode
                  comprá-lo desde o início ou ter direito a ele após o quarto mês.
                </p>
                <p>
                  <strong>Fora do plano</strong> <br />
                  Painel administrativo, gestão de anúncios e recursos adicionais.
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
            title="Iniciar diagnóstico gratuito"
            onClick={openRequest}
          >
            <span aria-hidden="true">
              <Phone size={16} fill="currentColor" />
            </span>
          </a>
        </nav>
        <footer>
          <a href="/" className="sp-footbrand" aria-label="0WEB, página inicial">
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
