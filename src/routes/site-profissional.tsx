import { createFileRoute } from "@tanstack/react-router";
import {
  useEffect,
  useRef,
  useState,
  type FormEvent,
  type MouseEvent,
} from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Plus,
  Monitor,
  Smartphone,
  LoaderCircle,
  X,
  MapPin,
  Search,
  PencilLine,
} from "lucide-react";
import { absUrl } from "@/lib/seo";
import { getAttributionPayload } from "@/lib/site-config";
import { trackConversion } from "@/lib/analytics";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";
import { searchGeoIntelligenceMunicipalities } from "@/lib/geo-intelligence-location.functions";
import { ConsentBanner } from "@/components/site/ConsentBanner";
import { parseCampaignSearch } from "@/lib/site-config";
import { useWaFunnel } from "@/components/site/WaFunnelModal";
import css from "@/styles/site-profissional.css?url";

const url = absUrl("/site-profissional");
const title = "Seu Site Profissional por R$ 99,99/mês em Curitiba e SJP | 0WEB";
const description =
  "Site responsivo com hospedagem, suporte e SEO local para Curitiba e São José dos Pinhais. Conheça projetos da 0WEB e solicite seu site por R$ 99,99/mês.";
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
      { property: "og:image", content: absUrl("/og-default.jpg") },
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
    "Posso cancelar?",
    "O plano mensal não tem período mínimo. Combine a entrega dos arquivos e a transferência do domínio antes da contratação.",
  ],
  [
    "Já tenho domínio. Posso usá-lo?",
    "Informe o endereço no diagnóstico para verificarmos a configuração com seu provedor.",
  ],
  [
    "O domínio está incluído?",
    "No anual pago à vista, o domínio está incluído. No mensal, você pode comprar o domínio ou ter direito a ele após o quarto mês. O registro fica em seu nome. Confirme as condições de renovação na contratação.",
  ],
  [
    "Quantas alterações posso solicitar?",
    "Uma alteração por semana, sem acumular. Solicite pelo atendimento da 0WEB.",
  ],
  [
    "Quanto tempo leva para aparecer no Google?",
    "Não há prazo garantido. Preparamos títulos, descrições e conteúdo com seus serviços e cidades atendidas. A indexação e a posição dependem do Google.",
  ],
  [
    "Quanto tempo leva e como pago?",
    "Com o material em mãos, combinamos o prazo. Você pode pagar por Pix ou cartão com o produtor.",
  ],
  [
    "Posso ver uma prévia?",
    "Solicite uma prévia gratuita. Se gostar, siga com a contratação. Se desistir antes de contratar, não paga pela prévia.",
  ],
  [
    "O que acontece se eu parar de pagar?",
    "Entre em contato com a 0WEB para verificar a situação da hospedagem e do domínio. As condições de suspensão serão informadas antes da contratação.",
  ],
];
function Locality() {
  const { location } = useGeoLocation();
  const [typed, setTyped] = useState<string>();
  const [cities, setCities] = useState<string[]>([]);
  useEffect(() => {
    if (!typed || typed.trim().length < 2) return;
    let active = true;
    const timer = setTimeout(() => {
      searchGeoIntelligenceMunicipalities({ data: { query: typed } })
        .then((rows) => {
          if (active) setCities(rows.map((m) => m.city + "/" + m.state));
        })
        .catch(() => {});
    }, 300);
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, [typed]);
  return (
    <label>
      Cidade/UF
      <input
        name="city"
        autoComplete="address-level2"
        maxLength={100}
        list="municipios"
        placeholder="Digite sua cidade"
        value={typed ?? (location ? location.city + "/" + location.state : "")}
        onChange={(e) => {
          setTyped(e.target.value);
          setCities([]);
        }}
      />
      <datalist id="municipios">
        {cities.map((city) => (
          <option key={city} value={city} />
        ))}
      </datalist>
    </label>
  );
}
function mask(value: string) {
  const n = value
    .replace(/\D/g, "")
    .replace(/^55(?=\d{10,11}$)/, "")
    .slice(0, 11);
  if (n.length <= 2) return n;
  return (
    "(" +
    n.slice(0, 2) +
    ") " +
    n.slice(2).replace(/^(\d{4,5})(\d{4})$/, "$1-$2")
  );
}
function LeadForm() {
  const campaignSearch = Route.useSearch();
  const nativeQuery = new URLSearchParams();
  for (const [key, value] of Object.entries(campaignSearch))
    if (value != null) nativeQuery.set(key, String(value));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const values = Object.fromEntries(new FormData(event.currentTarget));
    const phone = String(values.phone).replace(/\D/g, "");
    if (!/^[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/.test(phone)) {
      setError("Confira o DDD e o número de telefone.");
      return;
    }
    setBusy(true);
    setError("");
    try {
      const { utm_source, utm_medium, utm_campaign, gclid, fbclid } =
        getAttributionPayload();
      const response = await fetch("/api/public/site-profissional", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          phone,
          utm_source,
          utm_medium,
          utm_campaign,
          gclid,
          fbclid,
        }),
      });
      const result = response.ok ? await response.json() : null;
      if (!result?.ok) {
        setError(
          response.status === 422
            ? "Informe uma cidade válida com UF, como Curitiba/PR."
            : response.status === 400
              ? "Revise os campos. Preencha cada texto obrigatório com pelo menos duas letras."
              : "Não conseguimos confirmar seu pedido. Tente novamente em instantes.",
        );
        setBusy(false);
        return;
      }
      try {
        if (result.created === true)
          trackConversion("generate_lead", { source: "site-profissional" });
      } catch {
        /* optional */
      }
      window.location.assign("/site-profissional/obrigado");
    } catch {
      setError(
        "Não foi possível confirmar o envio. Confira sua conexão e tente de novo.",
      );
      setBusy(false);
    }
  }
  return (
    <form
      method="post"
      action={
        "/api/public/site-profissional" +
        (nativeQuery.size ? "?" + nativeQuery.toString() : "")
      }
      onSubmit={submit}
      aria-busy={busy}
    >
      <label>
        Nome *
        <input
          name="name"
          required
          minLength={2}
          maxLength={100}
          autoComplete="name"
        />
      </label>
      <label>
        Empresa
        <input
          name="company"
          minLength={2}
          maxLength={140}
          autoComplete="organization"
        />
      </label>
      <Locality />
      <label>
        Segmento
        <input
          name="segment"
          minLength={2}
          maxLength={100}
          placeholder="Ex. arquitetura"
        />
      </label>
      <label className="wide">
        O que sua empresa faz? *
        <textarea
          name="services"
          required
          minLength={2}
          maxLength={600}
          rows={2}
        />
      </label>
      <label>
        Telefone/WhatsApp *
        <input
          name="phone"
          type="tel"
          autoComplete="tel-national"
          required
          onChange={(e) => {
            e.target.value = mask(e.target.value);
          }}
        />
      </label>
      <label>
        E-mail (opcional)
        <input name="email" type="email" autoComplete="email" maxLength={254} />
      </label>
      <label className="wide">
        Mensagem (opcional)
        <textarea name="message" rows={3} maxLength={1200} />
      </label>
      <input
        hidden
        name="website"
        autoComplete="off"
        tabIndex={-1}
        aria-label="Deixe em branco"
      />
      <p className="wide">
        A 0WEB usará seus dados para responder ao pedido.{" "}
        <a href="/politica-privacidade" className="underline">
          Política de privacidade
        </a>
      </p>
      {error && (
        <strong className="wide text-red-800" role="alert">
          {error}
        </strong>
      )}
      <button disabled={busy} className="sp-action wide">
        {busy ? "Enviando…" : "Enviar pedido"}
        {busy ? <LoaderCircle className="animate-spin" /> : <ArrowUpRight />}
      </button>
    </form>
  );
}

// React SSR emits the matching responsive preload for the eager, high-priority image.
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
    <figure id="projetos" className="sp-exhibit" data-mobile={mobile}>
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
              fetchPriority={file === "desktop" ? "high" : "low"}
              loading={file === "desktop" ? "eager" : "lazy"}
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

function Campaign() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { open: openWhatsAppFunnel } = useWaFunnel();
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
    dialog.current.showModal();
  }
  const action = (
    <a
      className="sp-action"
      href="#pedido"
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
        <header>
          <a className="sp-logo" href="/" aria-label="0WEB, página inicial">
            <span>0</span>WEB
          </a>
          <a href="#beneficios">
            O plano <ArrowDown size={15} />
          </a>
          <a href="#duvidas">Dúvidas</a>
        </header>
        <main>
          <section className="sp-hero">
            <div className="sp-copy">
              <small>
                <MapPin size={15} /> Curitiba e São José dos Pinhais
              </small>
              <h1>
                Mais clientes.
                <br />
                Mais credibilidade.
                <br />
                <em>Mais vendas.</em>
              </h1>
              <p>Seu site profissional com hospedagem, suporte e SEO local.</p>
              <div className="sp-price">
                R$ 99,99<span>/mês</span>
                <strong>Sem taxa de instalação</strong>
              </div>
              <div className="sp-actions" id="sp-start">
                {action}
                <a href="#projetos">
                  Ver projeto <ArrowDown size={15} />
                </a>
              </div>
              <div className="sp-note">
                <span>
                  <Check size={15} /> Sem fidelidade
                </span>
                <a href="#sp-domain">
                  <Check size={15} /> Domínio em seu nome
                </a>
                <a href="#beneficios">
                  <Check size={15} /> Apareça no Google
                </a>
              </div>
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
                <button
                  type="button"
                  className="sp-secondary"
                  onClick={() => openWhatsAppFunnel("site-profissional")}
                >
                  Falar pelo WhatsApp <ArrowUpRight size={16} />
                </button>
              </div>
              <div>
                <h3>O que está incluído</h3>
                <ul>
                  {[
                    "Site institucional responsivo",
                    "Hospedagem e suporte",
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
            <noscript>
              <LeadForm />
            </noscript>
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
          <small>Diagnóstico gratuito</small>
          <h2 id="sp-dialog-title">Vamos falar do seu site?</h2>
          <p>Preencha os três campos com *. Os demais são opcionais.</p>
          <LeadForm />
        </dialog>
        {sticky && <div className="sp-sticky">{action}</div>}
        <footer>
          <b>0WEB · CNPJ 41.723.708/0001-58</b>
          <a href="/privacidade">Privacidade</a>
          <a href="/termos">Termos</a>
        </footer>
      </div>
    </>
  );
}
