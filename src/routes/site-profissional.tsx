import { createFileRoute } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  lazy,
  Suspense,
  type MouseEvent,
  type FormEvent,
} from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  ClipboardList,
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
import { SEGMENT_HUB, carryCampaign } from "@/lib/site-profissional/segment-portal";
import { CampaignPortfolioStudio } from "@/components/site-profissional/CampaignPortfolioStudio";
import {
  CampaignGallery,
  CampaignCreationScene,
} from "@/components/site-profissional/CampaignGallery";

const SiteQuiz = lazy(() =>
  import("@/lib/site-profissional/Quiz").then(({ SiteQuiz }) => ({
    default: SiteQuiz,
  })),
);
const url = absUrl("/site-profissional");
const title = "Criação de Sites no Brasil em 2 Dias | R$ 99,99/mês | 0WEB";
const description =
  "Site profissional em 2 dias corridos após o briefing completo, R$ 99,99/mês, sem instalação ou fidelidade. Prévia gratuita e atendimento online em todo o Brasil.";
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
        content: absUrl("/images/site-profissional/0web-site-profissional-brasil.jpg"),
      },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      {
        property: "og:image:alt",
        content: "Site Profissional 0WEB para todo o Brasil, R$ 99,99 por mês",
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
          name: "Criação de sites profissionais",
          serviceType: "Criação de sites institucionais responsivos com SEO",
          description,
          url,
          provider: { "@type": "Organization", name: "0WEB", url: absUrl("/") },
          areaServed: { "@type": "Country", name: "Brasil" },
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
    "A 0WEB cria sites para empresas de qualquer cidade do Brasil?",
    "Sim. Nossa base é Curitiba e São José dos Pinhais, no Paraná, mas todo o atendimento é online. Você pode solicitar seu site profissional de qualquer município brasileiro, sem precisar de uma visita presencial.",
  ],
  [
    "Quanto custa criar um site profissional para uma pequena empresa?",
    "O plano mensal de site profissional custa R$ 99,99/mês, sem taxa de instalação ou fidelidade. Inclui site institucional responsivo, hospedagem, suporte, SEO nos títulos e textos e uma alteração por semana, sem acúmulo. Recursos adicionais são avaliados à parte.",
  ],
  [
    "Como funciona o SEO do site para aparecer na minha cidade?",
    "No diagnóstico, identificamos seu município, seus serviços e sua área de atuação. Os títulos e textos combinam pesquisas de orçamento, nomes dos serviços e termos que seus clientes realmente procuram na sua cidade. A indexação e a posição são decididas pelos buscadores.",
  ],
  [
    "Já tenho Instagram ou Facebook. Preciso de um site para minha empresa?",
    "Um site próprio concentra serviços, informações, fotos e formas de solicitar orçamento em um endereço que pode ser divulgado nas redes sociais ou encontrado em buscas. Ele complementa suas redes; não é necessário abandoná-las.",
  ],
  [
    "Posso usar o site como página de destino de anúncios no Google ou Facebook?",
    "Sim, a página pode receber o visitante de uma campanha e apresentar sua oferta. Gestão de anúncios e recursos adicionais não fazem parte do plano mensal de site; avaliamos essas necessidades no diagnóstico.",
  ],
  [
    "E se eu não gostar do layout?",
    "Você vê a prévia gratuita antes de pagar. Se não gostar, não contrata e não paga nada pela prévia. A primeira mensalidade só é paga após sua aprovação.",
  ],
  [
    "Meu site vai aparecer no Google?",
    "Preparamos o site para que o Google encontre seus serviços e as cidades onde você atende. O Google decide quando indexar a página e em que posição exibi-la.",
  ],
  [
    "Posso cancelar quando quiser?",
    "Sim. O plano mensal não exige permanência mínima nem multa de cancelamento. Você pode optar por não renovar; o site permanece no ar até o fim do ciclo pago, com backup e entrega dos arquivos ao cancelar, ressalvados os direitos legais aplicáveis.",
  ],
  [
    "O domínio é meu?",
    "Se você já possui ou registra o domínio em seu CPF/CNPJ, ele continua sendo seu. O registro do domínio é separado do mensal. Após o quarto mês de assinatura ativa, a 0WEB oferece o benefício de domínio custeado por ela, sujeito à disponibilidade e às condições abaixo.",
  ],
  [
    "E se eu cancelar antes de completar 12 meses?",
    "Você não tem multa por cancelar o plano mensal. Se o domínio foi registrado e custeado pela 0WEB como benefício, a transferência gratuita só fica disponível após 12 meses de assinatura ativa. Antes disso, o benefício termina com o cancelamento e não há transferência automática. Domínios próprios do cliente não são afetados. Direitos legais aplicáveis são preservados.",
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
    "Entregamos o site profissional do plano em até 2 dias corridos após recebermos o briefing completo (informações e materiais necessários). Você não paga antecipadamente: a primeira mensalidade só é paga depois de aprovar a prévia, por Pix ou cartão. A publicação depende da sua aprovação e da configuração do domínio. O plano não oferece garantia comercial adicional de reembolso; os direitos legais permanecem preservados.",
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
  const [introName, setIntroName] = useState("");
  const [quizName, setQuizName] = useState("");
  const campaignSearch = Route.useSearch();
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
          <a className="sp-portal-nav" href={carryCampaign(SEGMENT_HUB, campaignSearch)}>
            Ramos
          </a>
          <a href="#duvidas">Dúvidas</a>
          <a className="sp-nav-work" href="/portfolio">
            Portfólio <ArrowUpRight size={16} />
          </a>
        </header>
        <main>
          <section className="sp-hero">
            <div className="sp-copy">
              <small>
                <MapPin size={15} /> Atendimento online em todo o Brasil
              </small>
              <h1>
                Seu negócio ainda não tem site? <em>Resolva em 2 dias.</em>
              </h1>
              <div className="sp-pitch">
                <p>
                  Crie seu site profissional em até 2 dias corridos após o briefing completo.{" "}
                  <strong>
                    R$ 99,99<span>/mês</span>
                  </strong>
                  <span className="sp-comma">, </span>
                  <b>Sem instalação. Sem fidelidade.</b>
                </p>
                <CampaignHeroStage />
              </div>
              <div className="sp-approval" aria-label="Vantagens antes de contratar">
                <span>
                  <Check size={16} aria-hidden="true" /> Prévia gratuita
                </span>
                <span>
                  <Check size={16} aria-hidden="true" /> Só paga se aprovar
                </span>
              </div>
              <div className="sp-entry" aria-labelledby="sp-entry-title">
                <div className="sp-entry-head">
                  <div>
                    <span>COMECE AGORA · SEM PAGAR</span>
                    <h2 id="sp-entry-title">Peça sua prévia grátis</h2>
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
                  Sem compromisso. Você escolhe sua cidade e o objetivo do site nas próximas etapas.
                </p>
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
                  <Check size={15} /> <span>Domínio: veja as condições</span>
                </a>
                <a href="#beneficios">
                  <Check size={15} /> <span>SEO para sua cidade</span>
                </a>
              </div>
            </div>
          </section>
          <section className="sp-competitive" aria-labelledby="sp-competitive-title">
            <div className="sp-competitive-intro">
              <div>
                <small>ESCOLHA COM CLAREZA</small>
                <h2 id="sp-competitive-title">
                  Por que escolher <em>a 0WEB?</em>
                </h2>
              </div>
              <p>
                Três caminhos para colocar sua empresa na internet. Compare a rotina, o investimento
                e a responsabilidade de cada modelo.
              </p>
            </div>
            <div className="sp-competitive-grid">
              <article>
                <span className="sp-compare-number">01 / POR CONTA PRÓPRIA</span>
                <h3>Construtores de sites</h3>
                <p>
                  Plataformas como Wix ou Canva dão ferramentas para você montar e editar a página.
                </p>
                <p>
                  <strong>Consideração:</strong> em geral, você dedica tempo à configuração,
                  conteúdo, manutenção e aprendizado.
                </p>
              </article>
              <article>
                <span className="sp-compare-number">02 / POR PROJETO</span>
                <h3>Agência tradicional</h3>
                <p>
                  Projetos sob medida podem atender escopos complexos, com orçamento e cronograma
                  próprios.
                </p>
                <p>
                  <strong>Consideração:</strong> confirme o custo inicial, hospedagem, revisões e
                  manutenção na proposta.
                </p>
              </article>
              <article className="sp-competitive-feature">
                <span className="sp-compare-number">03 / PLANO 0WEB</span>
                <h3>Pronto para seu negócio.</h3>
                <p>
                  Você vê a prévia, aprova e só então paga a mensalidade R$ 99,99. Nós cuidamos da
                  hospedagem, suporte e SEO previsto no plano.
                </p>
                <p>
                  <strong>Sem taxa de instalação, sem fidelidade no mensal.</strong> Domínio e
                  recursos extras: condições explícitas.
                </p>
              </article>
            </div>
            <p className="sp-compare-footnote">
              Compare o escopo completo, não apenas a mensalidade. Condições de outras empresas
              variam por plano.
            </p>
          </section>
          <CampaignPortfolioStudio requestHref={nativeAction} onOpenRequest={openRequest} />
          <CampaignGallery />
          <section className="sp-proof" aria-labelledby="sp-proof-title">
            <div className="sp-competitive-intro">
              <div>
                <small>PROVA DO TRABALHO</small>
                <h2 id="sp-proof-title">
                  Não precisa acreditar <em>só na nossa palavra.</em>
                </h2>
              </div>
              <p>
                Veja o que uma página pode apresentar na prática. São projetos públicos que você
                pode abrir e explorar agora.
              </p>
            </div>
            <div className="sp-proof-grid">
              {[
                [
                  "01 / IDENTIDADE",
                  "JKL Decor",
                  "Móveis planejados · PR",
                  "Ambientes, materiais e pedido de orçamento.",
                  "/portfolio/jkl-decor",
                  "/images/site-profissional/editorial/jkl-decor-640.webp",
                ],
                [
                  "02 / DESCOBERTA",
                  "Gosto de Verão",
                  "Sorveteria · PR",
                  "Experiência de sabores e localização.",
                  "/portfolio/gosto-de-verao",
                  "/images/site-profissional/desktop-640.webp",
                ],
                [
                  "03 / APRESENTAÇÃO",
                  "Barbearia do Guizão",
                  "Serviços e beleza · PR",
                  "Identidade, estilo e apresentação dos serviços.",
                  "/portfolio/barbearia-do-guizao",
                  "/images/site-profissional/editorial/barbearia-do-guizao-640.webp",
                ],
                [
                  "04 / HOSPITALIDADE",
                  "Pousada Azul Atlântica",
                  "Hospedagem · ES",
                  "Acomodações e consulta de disponibilidade.",
                  "/portfolio/pousada-azul-atlantica",
                  "/images/site-profissional/editorial/pousada-azul-atlantica-640.webp",
                ],
              ].map(([type, name, niche, detail, href, src]) => (
                <article key={name}>
                  <img
                    src={src}
                    alt={"Captura de tela do projeto " + name}
                    width={640}
                    height={410}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                  <span>{type}</span>
                  <h3>{name}</h3>
                  <b>{niche}</b>
                  <p>{detail}</p>
                  <a href={href}>
                    Abrir exemplo real <ArrowUpRight size={16} />
                  </a>
                </article>
              ))}
            </div>
            <p className="sp-compare-footnote">
              Exemplos de entregas visuais, não depoimentos, métricas comerciais ou promessas de
              resultados.
            </p>
          </section>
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
                    "Títulos, descrições e conteúdo combinam seus serviços com a cidade do cliente e as regiões que sua empresa realmente atende.",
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
                  "Escolha seu tipo de negócio, objetivo e prioridade. Confirme a cidade sugerida ou selecione outro município brasileiro.",
                ],
                [
                  "Prévia",
                  "Receba seu site pronto para aprovação em até 2 dias corridos após o briefing completo. Se não gostar, não contrata e não paga.",
                ],
                [
                  "Aprovação",
                  "Só se gostar: aprove a prévia e pague a primeira mensalidade por Pix ou cartão.",
                ],
                ["Publicação", "A 0WEB coloca o site no ar e cuida da hospedagem e do suporte."],
              ].map(([label, body], i) => (
                <li key={label}>
                  <b>0{i + 1}</b>
                  <CampaignCreationScene step={i} />
                  <h3>{label}</h3>
                  <p>{body}</p>
                </li>
              ))}
            </ol>
            <p className="sp-compare-footnote">
              Representação visual das etapas. *Prazo contado após o briefing completo; publicação
              após sua aprovação.
            </p>
          </section>
          <section id="pedido">
            <div className="sp-offer sp-split">
              <div>
                <small>Plano mensal</small>
                <h2>Site Profissional</h2>
                <div className="sp-price">
                  R$ 99,99<span>/mês</span>
                </div>
                <p>
                  Pronto para aprovação em até 2 dias corridos após briefing completo. Não pague
                  nada antes de aprovar. Sem período mínimo no mensal.
                </p>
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
                    "SEO para sua cidade nos títulos e textos",
                    "Uma alteração por semana, sem acúmulo",
                  ].map((x) => (
                    <li key={x}>
                      <Check size={18} />
                      {x}
                    </li>
                  ))}
                </ul>
                <div className="sp-domain-policy" id="sp-domain">
                  <h3>Domínio: regras claras</h3>
                  <p>
                    <strong>Seu domínio:</strong> você pode contratar ou trazer seu endereço próprio
                    desde o início. Se registrado no seu CPF/CNPJ, ele continua sendo seu.
                  </p>
                  <p>
                    <strong>Benefício após o quarto mês:</strong> com assinatura ativa, a 0WEB
                    custeia o domínio que oferece, sujeito à disponibilidade.
                  </p>
                  <p>
                    <strong>Transferência após 12 meses:</strong> para o domínio custeado pela 0WEB,
                    a transferência ao cliente é gratuita depois de 12 meses de assinatura ativa. Se
                    cancelar antes, o benefício termina e não há transferência automática. O
                    endereço poderá expirar conforme as regras do registrador.
                  </p>
                  <p>
                    O plano mensal continua sem fidelidade; a condição de 12 meses se refere somente
                    ao benefício do domínio. Domínio incluído no anual pago à vista mantém as
                    condições específicas da proposta. Direitos legais aplicáveis preservados.
                  </p>
                </div>
                <p>
                  <strong>Fora do plano</strong> <br />
                  Painel administrativo, gestão de anúncios e recursos adicionais.
                </p>
              </div>
            </div>
          </section>
          <section
            className="sp-national"
            id="criacao-sites-brasil"
            aria-labelledby="sp-national-title"
          >
            <div className="sp-national-intro">
              <div>
                <small>Do Paraná para o Brasil</small>
                <h2 id="sp-national-title">
                  Criação de sites para empresas <em>na sua cidade.</em>
                </h2>
              </div>
              <div>
                <p>
                  Somos a 0WEB, com base em Curitiba e São José dos Pinhais (PR). Criamos sites
                  profissionais com atendimento 100% online em todos os 26 estados e no Distrito
                  Federal. Da capital ao interior, o diagnóstico identifica a cidade do seu negócio
                  e adapta o conteúdo à sua realidade.
                </p>
                <p>
                  Se você procura uma agência de criação de sites para pequenas empresas, um site
                  institucional com hospedagem e suporte mensal ou quer renovar uma página que não
                  apresenta bem o seu trabalho, comece pelo diagnóstico gratuito.
                </p>
              </div>
            </div>
            <div className="sp-national-grid">
              <article>
                <span>01 / COMÉRCIO</span>
                <h3>Site para lojas e negócios locais</h3>
                <p>
                  Apresente produtos, categorias, localização e horários. Uma vitrine digital
                  própria facilita a descoberta da loja por quem pesquisa na região.
                </p>
                <a href="/sites/comercios">
                  Sites para comércios <ArrowUpRight size={16} />
                </a>
              </article>
              <article>
                <span>02 / SERVIÇOS</span>
                <h3>Site para profissionais e prestadores de serviços</h3>
                <p>
                  Mostre especialidades, áreas de atendimento e trabalhos realizados para quem
                  procura um profissional e quer solicitar um orçamento.
                </p>
                <a href="/sites/prestadores-de-servicos">
                  Sites para prestadores <ArrowUpRight size={16} />
                </a>
              </article>
              <article>
                <span>03 / ALIMENTAÇÃO</span>
                <h3>Site para restaurantes e estabelecimentos de alimentação</h3>
                <p>
                  Organize a apresentação do cardápio, ambiente e endereço. Quem visita pelo celular
                  encontra informações para decidir onde comer.
                </p>
                <a href="/sites/restaurantes">
                  Sites para restaurantes <ArrowUpRight size={16} />
                </a>
              </article>
              <article>
                <span>04 / PRESENÇA DIGITAL</span>
                <h3>Site institucional para empresas</h3>
                <p>
                  Concentre a história, serviços, diferenciais e contato em um endereço próprio.
                  Ideal para empresas que precisam de uma apresentação profissional para clientes.
                </p>
                <a href="/portfolio">
                  Conheça projetos reais <ArrowUpRight size={16} />
                </a>
              </article>
            </div>
            <div className="sp-national-search">
              <div>
                <h3>SEO para sua cidade: seja encontrado por quem procura o que você oferece.</h3>
                <p>
                  Uma busca curta como “site para empresa” é diferente de uma busca específica como
                  “criação de site profissional mensal com hospedagem para pequena empresa”. Na
                  construção do seu site, aplicamos essa mesma lógica aos seus serviços: termos
                  curtos, perguntas detalhadas e a localização real de atendimento.
                </p>
                <p>
                  Se você atende presencialmente, o conteúdo pode destacar seu município e regiões
                  próximas. Se atende online, pode descrever a cobertura regional ou nacional sem
                  fingir endereços em outras cidades. A 0WEB prepara títulos e conteúdo para busca;
                  a posição e a indexação dependem do buscador.
                </p>
              </div>
              <div>
                <h3>Quero criar um site profissional sem taxa de instalação.</h3>
                <a className="sp-secondary" href={carryCampaign(SEGMENT_HUB, campaignSearch)}>
                  Explore todos os ramos no portal <ArrowUpRight size={16} />
                </a>
                <p>
                  Conheça o plano R$ 99,99/mês, veja a prévia antes de contratar e solicite um
                  diagnóstico com a localização do seu negócio.
                </p>
                {action}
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
              Pare de perder vendas para quem <em>aparece antes de você.</em>
            </h2>
            <p>
              Seu site em até 2 dias corridos após o briefing. R$ 99,99/mês, sem instalação ou
              fidelidade. Você só paga depois de aprovar a prévia.
            </p>
            <a
              className="sp-action"
              href={nativeAction}
              aria-haspopup="dialog"
              onClick={openRequest}
            >
              QUERO MEU SITE AGORA <ArrowUpRight size={21} />
            </a>
            <p className="sp-final-note">
              Diagnóstico gratuito · atendimento online em todo o Brasil
            </p>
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
              <SiteQuiz action={nativeAction} initialName={quizName} />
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
            </>
          )}
          <div className={sticky ? "sp-sticky" : "sp-mobile-sticky"}>{action}</div>
          <a
            href={nativeAction}
            className="sp-diagnostic"
            aria-haspopup="dialog"
            aria-label="Iniciar diagnóstico gratuito"
            title="Iniciar diagnóstico gratuito"
            onClick={openRequest}
          >
            <span aria-hidden="true">
              <ClipboardList size={24} />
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
