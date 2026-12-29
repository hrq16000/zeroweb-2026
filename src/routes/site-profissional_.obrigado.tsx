import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CircleCheck,
  ClipboardList,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  readWhatsAppHandoff,
  siteProfessionalConfirmed,
} from "@/lib/site-profissional/whatsapp-handoff";
import {
  resolveSiteProfessionalOffer,
  siteProfessionalLandingAction,
} from "@/lib/site-profissional/attribution";
import { getAttributionPayload } from "@/lib/site-config";
import { absUrl } from "@/lib/seo";
import css from "@/styles/site-profissional-obrigado.css?url";

export const Route = createFileRoute("/site-profissional_/obrigado")({
  validateSearch: (search) =>
    search.offer === "site-90-por-ano" ? { offer: "site-90-por-ano" as const } : {},
  head: () => ({
    meta: [
      { title: "Seu próximo passo · Site Profissional | 0WEB" },
      { name: "robots", content: "noindex,follow" },
      { name: "referrer", content: "no-referrer" },
      {
        name: "description",
        content:
          "Continue seu projeto de site profissional com a 0WEB, veja exemplos e acompanhe os próximos passos.",
      },
    ],
    links: [
      { rel: "canonical", href: absUrl("/site-profissional/obrigado") },
      { rel: "stylesheet", href: css },
    ],
  }),
  component: ThankYou,
});

const cases = [
  {
    name: "JKL Decor",
    category: "Design e decoração",
    image: "jkl-decor",
    href: "/portfolio/jkl-decor",
  },
  {
    name: "Old School Bakecheri",
    category: "Gastronomia e experiências",
    image: "old-school-bakecheri",
    href: "/portfolio/old-school-bakecheri",
  },
  {
    name: "Renata Beauty Studio",
    category: "Beleza e atendimento",
    image: "renata-beauty",
    href: "/portfolio/renata-beauty",
  },
] as const;

function ThankYou() {
  const [receipt, setReceipt] = useState<{ confirmed: boolean; whatsappUrl: string | null }>({
    confirmed: false,
    whatsappUrl: null,
  });
  const campaign = resolveSiteProfessionalOffer(Route.useSearch().offer);
  const annual = campaign === "site-90-por-ano";
  const [tags, setTags] = useState<Record<string, string | null>>({});
  const offer = siteProfessionalLandingAction(tags, campaign);
  useEffect(() => {
    try {
      const whatsappUrl = readWhatsAppHandoff(window.sessionStorage);
      setReceipt({
        confirmed: Boolean(whatsappUrl) || siteProfessionalConfirmed(window.sessionStorage),
        whatsappUrl,
      });
      setTags(getAttributionPayload());
    } catch {
      /* The page remains navigable without session storage. */
    }
  }, []);
  const { confirmed, whatsappUrl } = receipt;
  return (
    <div className="sp-confirm">
      <header className="sp-confirm-nav sp-confirm-wrap">
        <a className="sp-confirm-brand" href="/" aria-label="0WEB, início">
          <img
            src={annual ? "/0web-logo.webp" : "/images/site-profissional/0web-marca-240.webp"}
            width="240"
            height={annual ? 74 : 58}
            alt="0WEB"
          />
          <span>Site Profissional</span>
        </a>
        <nav aria-label="Navegação principal">
          <a href={offer}>Conheça o plano</a>
          <a href="/portfolio">Portfólios</a>
          <a href="/">Início 0WEB</a>
        </nav>
      </header>

      <main className="sp-confirm-wrap">
        <section className="sp-confirm-hero" aria-labelledby="confirm-title">
          <div>
            <div className="sp-confirm-eyebrow" role="status">
              {confirmed ? <CircleCheck size={19} /> : <Sparkles size={19} />}
              {confirmed ? "SOLICITAÇÃO REGISTRADA" : "SEU PROJETO, SEU PRÓXIMO PASSO"}
            </div>
            <h1 id="confirm-title">
              {confirmed ? (
                <>
                  Recebemos seu pedido.
                  <br />
                  <em>Vamos criar algo incrível?</em>
                </>
              ) : (
                <>
                  Um site com a identidade do seu negócio.
                  <br />
                  <em>Vamos dar o próximo passo?</em>
                </>
              )}
            </h1>
            <p className="sp-confirm-intro">
              {confirmed
                ? "Seu diagnóstico já está registrado. Continue a conversa no WhatsApp para alinharmos o briefing completo do seu site."
                : "Aqui você pode conhecer o processo de criação, ver projetos reais e iniciar seu diagnóstico gratuito. Sem pagamento antecipado."}
            </p>
            {whatsappUrl ? (
              <a
                className="sp-confirm-primary"
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <MessageCircle size={20} /> Abrir WhatsApp e continuar <ArrowUpRight size={18} />
              </a>
            ) : (
              <a className="sp-confirm-primary" href={offer + "#pedido"}>
                {confirmed ? "Retomar diagnóstico" : "Iniciar meu diagnóstico"}{" "}
                <ArrowRight size={20} />
              </a>
            )}
            {confirmed && (
              <p className="sp-confirm-note">
                {whatsappUrl
                  ? "O WhatsApp abre com o resumo do projeto. Revise e envie a mensagem por lá."
                  : "Caso o link do WhatsApp tenha expirado, nossa equipe poderá utilizar o telefone registrado."}
              </p>
            )}
            <a className="sp-confirm-back" href={offer}>
              ← Voltar à oferta de site profissional
            </a>
          </div>
          <aside className="sp-confirm-panel" aria-label="Próximas etapas">
            <div className="sp-confirm-panel-top">
              <span>JORNADA 0WEB</span>
              <span>01 — 03</span>
            </div>
            <h2>Seu caminho até o novo site</h2>
            <ol className="sp-confirm-steps">
              <li className={confirmed ? "is-complete" : ""}>
                <span>{confirmed ? <Check size={19} /> : "01"}</span>
                <div>
                  <strong>Diagnóstico</strong>
                  <p>
                    {confirmed
                      ? "Pedido registrado nesta sessão."
                      : "Conte um pouco sobre seu negócio."}
                  </p>
                </div>
              </li>
              <li className={confirmed ? "is-current" : ""}>
                <span>
                  <MessageCircle size={18} />
                </span>
                <div>
                  <strong>Conversa e prévia</strong>
                  <p>
                    {annual
                      ? "Vamos confirmar os detalhes por escrito e preparar sua amostra sem custo nem compromisso."
                      : "Após o briefing completo, entregamos em até 2 dias corridos para você avaliar antes de pagar."}
                  </p>
                </div>
              </li>
              <li>
                <span>03</span>
                <div>
                  <strong>Aprovação e publicação</strong>
                  <p>
                    {annual
                      ? "Só paga se aprovar. São R$ 90 por ano para os cinco primeiros fechamentos; o cadastro não reserva a vaga."
                      : "Gostou da prévia? Comece seu plano por R$ 99,99/mês, sem fidelidade mensal."}
                  </p>
                </div>
              </li>
            </ol>
            <p className="sp-confirm-panel-note">
              Estas são as etapas previstas; não representam o andamento interno em tempo real.
            </p>
          </aside>
        </section>

        <section className="sp-confirm-prep" aria-labelledby="prep-title">
          <div className="sp-confirm-prep-icon">
            <ClipboardList size={28} />
          </div>
          <div>
            <h2 id="prep-title">Se quiser, já deixe o material separado.</h2>
            <p>Assim podemos focar no que diferencia a sua empresa durante a conversa.</p>
          </div>
          <ul>
            <li>
              <Check size={17} /> Logo e cores da marca
            </li>
            <li>
              <Check size={17} /> Fotos e serviços
            </li>
            <li>
              <Check size={17} /> Sites que você admira
            </li>
          </ul>
        </section>

        <section className="sp-confirm-projects" aria-labelledby="project-title">
          <div className="sp-confirm-section-title">
            <div>
              <span>PORTFÓLIO 0WEB</span>
              <h2 id="project-title">Enquanto isso, inspire-se.</h2>
              <p>Conheça projetos reais com identidades próprias.</p>
            </div>
            <a href="/portfolio">
              Ver todos os projetos <ArrowUpRight size={18} />
            </a>
          </div>
          <div className="sp-confirm-cases">
            {cases.map((item) => (
              <a className="sp-confirm-case" key={item.href} href={item.href}>
                <div className="sp-confirm-image">
                  <img
                    src={"/images/site-profissional/editorial/" + item.image + "-640.webp"}
                    width="640"
                    height="410"
                    loading="lazy"
                    decoding="async"
                    alt={"Captura real do projeto " + item.name}
                  />
                </div>
                <div>
                  <p>{item.category}</p>
                  <h3>
                    {item.name} <ArrowUpRight size={18} />
                  </h3>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section className="sp-confirm-end">
          <h2>Seu negócio merece presença digital profissional.</h2>
          <a className="sp-confirm-primary" href={offer}>
            Conheça o plano completo <ArrowRight size={20} />
          </a>
        </section>
      </main>
      <footer className="sp-confirm-wrap sp-confirm-footer">
        <a href="/" className="sp-confirm-brand">
          <img
            src={annual ? "/0web-logo.webp" : "/images/site-profissional/0web-marca-240.webp"}
            width="240"
            height={annual ? 74 : 58}
            loading="lazy"
            alt="0WEB"
          />
        </a>
        <nav aria-label="Rodapé">
          <a href="/">Início</a>
          <a href="/portfolio">Portfólios</a>
          <a href={offer}>Site profissional</a>
          <a href="/politica-privacidade">Privacidade</a>
        </nav>
        <small>Atendimento online em todo o Brasil.</small>
      </footer>
    </div>
  );
}
