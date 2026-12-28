import { createFileRoute } from "@tanstack/react-router";
import {
  useRef,
  useState,
  lazy,
  Suspense,
  type MouseEvent,
  type FormEvent,
} from "react";
import { ArrowRight, ArrowUpRight, Check, Plus, X } from "lucide-react";
import { absUrl } from "@/lib/seo";
import { ConsentBanner } from "@/components/site/ConsentBanner";
import { parseCampaignSearch } from "@/lib/site-config";
import { siteProfessionalNativeAction } from "@/lib/site-profissional/attribution";

import css from "@/styles/site-profissional.css?url";

// Clone focado da landing /site-profissional para a oferta relâmpago de
// R$ 90/ano (28/12/2026, Rike): mesmos componentes, mesmo Quiz e mesmo
// funil/API (POST /api/public/site-profissional -> lead_submissions), com
// offer="site-90-por-ano" para source/landing_page próprios. A página
// recorrente /site-profissional não muda. Sem WhatsApp público: o contato
// é por escrito depois do funil.
const SiteQuiz = lazy(() =>
  import("@/lib/site-profissional/Quiz").then(({ SiteQuiz }) => ({
    default: SiteQuiz,
  })),
);
const url = absUrl("/site-90-por-ano");
const title = "Site por R$ 90 por ano | Primeiros 5 até 30/12/2026 | 0WEB";
const description =
  "Oferta relâmpago 0WEB: site por R$ 90 por ano para os primeiros 5 que fecharem até 30/12/2026. Amostra antes, sem custo nem compromisso; só paga após aprovado, nada antecipado. Hospedagem inclusa no portfólio 0WEB, 1 atualização por mês, sem domínio.";

const faq: Array<[string, string]> = [
  [
    "Quanto custa e para quem vale?",
    "R$ 90 por ano, somente para os primeiros 5 que fecharem até 30/12/2026. É uma condição relâmpago, com limite real de 5 vagas.",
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
    "Dentro do portfólio da 0WEB, com a hospedagem inclusa como parte do portfólio.",
  ],
  [
    "Posso pedir alterações depois?",
    "Sim: 1 atualização por mês está inclusa nesta oferta.",
  ],
  [
    "O domínio está incluso?",
    "Não. Esta oferta relâmpago não inclui domínio.",
  ],
  [
    "Como eu começo?",
    "Preencha o diagnóstico nesta página. Depois do cadastro, a 0WEB responde por escrito para confirmar o briefing e preparar sua amostra.",
  ],
];

export const Route = createFileRoute("/site-90-por-ano")({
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
        content: absUrl("/images/site-profissional/0web-site-profissional-brasil.jpg"),
      },
      // Landing de campanha com prazo curto: fora do índice, sem competir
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
        content: absUrl("/images/site-profissional/0web-site-profissional-brasil.jpg"),
      },
    ],
    scripts: [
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
  }),
  component: FlashOffer,
});

function FlashOffer() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);
  const [introName, setIntroName] = useState("");
  const [quizName, setQuizName] = useState("");
  const nativeAction = siteProfessionalNativeAction(Route.useSearch());
  function openRequest(event: MouseEvent<HTMLAnchorElement>) {
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    setStarted(true);
    dialog.current.showModal();
  }
  function startWithName(event: FormEvent<HTMLFormElement>) {
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    const name = introName.trim();
    if (name.length < 2) {
      const field = event.currentTarget.querySelector<HTMLInputElement>('input[name="name"]');
      field?.setCustomValidity("Informe seu nome.");
      field?.reportValidity();
      return;
    }
    setQuizName(name);
    setStarted(true);
    dialog.current.showModal();
  }
  const action = (
    <a className="sp-action" href={nativeAction} aria-haspopup="dialog" onClick={openRequest}>
      QUERO UMA DAS 5 VAGAS <ArrowUpRight size={21} />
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
          <a href="#oferta">A oferta</a>
          <a href="#duvidas">Dúvidas</a>
          <a className="sp-nav-work" href="/portfolio">
            Portfólio <ArrowUpRight size={16} />
          </a>
        </header>
        <main>
          <section className="sp-hero">
            <div className="sp-copy">
              <small>Oferta relâmpago · primeiros 5 até 30/12/2026</small>
              <h1>
                Seu site por <span>R$ 90 por ano.</span> <em>Só 5 vagas.</em>
              </h1>
              <div className="sp-pitch">
                <p>
                  Para os <strong>primeiros 5 que fecharem até 30/12/2026</strong>: site no
                  portfólio da 0WEB por{" "}
                  <strong>
                    R$ 90<span>/ano</span>
                  </strong>
                  <span className="sp-comma">, </span>
                  <b>só paga após aprovado. Nada antecipado.</b>
                </p>
              </div>
              <div className="sp-approval" aria-label="Condições da oferta">
                <span>
                  <Check size={16} aria-hidden="true" /> Amostra antes, sem custo
                </span>
                <span>
                  <Check size={16} aria-hidden="true" /> Sem compromisso
                </span>
                <span>
                  <Check size={16} aria-hidden="true" /> Só paga se aprovar
                </span>
              </div>
              <div className="sp-entry" aria-labelledby="sp-entry-title">
                <div className="sp-entry-head">
                  <div>
                    <span>COMECE AGORA · SEM PAGAR</span>
                    <h2 id="sp-entry-title">Peça sua amostra grátis</h2>
                  </div>
                  <span className="sp-entry-step">01 / 06</span>
                </div>
                <ol className="sp-entry-flow" aria-label="Etapas do diagnóstico">
                  <li aria-current="step">Nome</li>
                  <li>Objetivo</li>
                  <li>Negócio</li>
                  <li>Cidade</li>
                  <li>Prioridade</li>
                  <li>Contato</li>
                </ol>
                <form method="post" action={nativeAction} onSubmit={startWithName}>
                  <input type="hidden" name="_wizard" value="1" />
                  <input type="hidden" name="offer" value="site-90-por-ano" />
                  <label htmlFor="sp-intro-name">Como podemos chamar você?</label>
                  <div className="sp-entry-fields">
                    <input
                      id="sp-intro-name"
                      type="text"
                      name="name"
                      required
                      minLength={2}
                      maxLength={100}
                      autoComplete="name"
                      placeholder="Seu nome"
                      value={introName}
                      onChange={(e) => {
                        e.target.setCustomValidity("");
                        setIntroName(e.target.value);
                      }}
                    />
                    <button className="sp-entry-button" type="submit" aria-haspopup="dialog">
                      Continuar <ArrowRight size={18} />
                    </button>
                  </div>
                </form>
                <p>
                  Sem compromisso. O contato é por escrito depois do diagnóstico — nenhum
                  pagamento antes de você aprovar a amostra.
                </p>
              </div>
            </div>
          </section>
          <section className="sp-competitive" id="oferta" aria-labelledby="sp-offer-title">
            <h2 id="sp-offer-title">O que está incluso nos R$ 90 por ano</h2>
            <ul>
              <li>
                <Check size={18} aria-hidden="true" /> Site dentro do portfólio da 0WEB
              </li>
              <li>
                <Check size={18} aria-hidden="true" /> Hospedagem inclusa, como portfólio
              </li>
              <li>
                <Check size={18} aria-hidden="true" /> 1 atualização por mês
              </li>
              <li>
                <Check size={18} aria-hidden="true" /> Amostra antes, sem custo nem compromisso
              </li>
              <li>
                <Check size={18} aria-hidden="true" /> Só paga após aprovado — nada antecipado
              </li>
            </ul>
            <p>
              Sem direito a domínio nesta oferta. Condição somente para os primeiros 5 que
              fecharem até 30/12/2026.
            </p>
            {action}
          </section>
          <section id="duvidas" className="sp-split">
            <div>
              <small>Perguntas frequentes</small>
              <h2>Dúvidas sobre a oferta</h2>
            </div>
            <div>
              {faq.map(([q, a]) => (
                <details key={q} open>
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
              Cinco vagas. <em>Até 30/12/2026.</em>
            </h2>
            <p>
              Veja a amostra sem custo e sem compromisso. Se aprovar, são R$ 90 por ano — nada
              antes disso.
            </p>
            {action}
            <p className="sp-final-note">Diagnóstico gratuito · contato por escrito após o funil</p>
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
              <SiteQuiz action={nativeAction} initialName={quizName} offer="site-90-por-ano" />
            </Suspense>
          )}
        </dialog>
      </div>
    </>
  );
}
