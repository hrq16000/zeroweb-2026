import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { ArrowDownRight, ArrowUpRight, Check, Plus } from "lucide-react";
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

const work = [
  ["Gosto de Verão", "gosto-de-verao", "social-r5.jpg", "Sorveteria"],
  [
    "JK Delícias Gourmet",
    "jk-delicias-gourmet",
    "social-og.jpg",
    "Panificação",
  ],
];
const faq = [
  ["Posso cancelar?", "O plano mensal não tem período mínimo. Combine a entrega dos arquivos e a transferência do domínio antes da contratação."],
  ["O domínio está incluído?", "No anual pago à vista, o domínio está incluído. No mensal, você pode comprar o domínio ou ter direito a ele após o quarto mês. Confirme titularidade e renovação na contratação."],
  ["Quantas alterações posso solicitar?", "Uma alteração por semana, sem acumular. Solicite pelo atendimento da 0WEB."],
  ["Meu site aparece no Google?", "Preparamos títulos, descrições e conteúdo com seus serviços e cidades atendidas. A indexação e a posição dependem do Google."],
  ["Quanto tempo leva e como pago?", "Com o material em mãos, combinamos o prazo. Você pode pagar por Pix ou cartão com o produtor."],
  ["Posso ver uma prévia?", "Solicite uma prévia gratuita. Se gostar, siga com a contratação. Se desistir antes de contratar, não paga pela prévia."],
  ["O que acontece se eu parar de pagar?", "Entre em contato com a 0WEB para verificar a situação da hospedagem e do domínio. As condições de suspensão serão informadas antes da contratação."],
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
  for (const [key, value] of Object.entries(campaignSearch)) if (value != null) nativeQuery.set(key, String(value));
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
        if (result.created)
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
      action={"/api/public/site-profissional" + (nativeQuery.size ? "?" + nativeQuery.toString() : "")}
      onSubmit={submit}
      aria-busy={busy}
    >
      <label>
        Nome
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
        Serviços oferecidos
        <textarea
          name="services"
          required
          minLength={2}
          maxLength={600}
          rows={2}
        />
      </label>
      <label>
        Telefone/WhatsApp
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
        <ArrowUpRight />
      </button>
    </form>
  );
}
function Campaign() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { open: openWhatsAppFunnel } = useWaFunnel();
  function openRequest(event: MouseEvent<HTMLAnchorElement>) {
    if (!dialog.current?.showModal) return;
    event.preventDefault();
    dialog.current.showModal();
  }
  return (
    <div className="sp99">
      <ConsentBanner />
      <header>
        <img src="/0web-logo.webp" width="142" height="44" alt="0WEB" />
        <a href="#projetos">
          Ver portfólio <ArrowDownRight size={18} />
        </a>
      </header>
      <main>
        <section className="sp-hero">
          <div>
            <small>0WEB / Curitiba e São José dos Pinhais</small>
            <h1>
              Seu Site
              <br />
              <em>Profissional</em>
            </h1>
            <p>
              Sua empresa em Curitiba e São José dos Pinhais com um site para apresentar serviços e receber pedidos de orçamento pelo celular ou computador.
            </p>
            <div className="sp-price">
              R$ 99,99<span>/mês</span>
            </div>
            <ul>
              {["Responsivo", "SEO local", "Hospedagem", "Suporte"].map((x) => (
                <li key={x}>
                  <Check size={17} />
                  {x}
                </li>
              ))}
            </ul>
            <a className="sp-action" href="#pedido" onClick={openRequest}>
              Quero meu site <ArrowDownRight />
            </a>
          </div>
          <div className="sp-stage" aria-hidden="true">
            <div className="sp-window">
              <div>● ● ●　　Gosto de Verão</div>
              <img
                src="/images/gosto-de-verao/social-r5.jpg"
                width="1200"
                height="630"
                fetchPriority="high"
                alt=""
              />
            </div>
            <div className="sp-device">
              <b>
                JK Delícias
                <br />
                Gourmet
              </b>
              <img
                src="/images/jk-delicias-gourmet/pao-rosca.webp"
                width="320"
                height="320"
                alt=""
              />
            </div>
          </div>
        </section>
        <section className="sp-split">
          <div>
            <small>Busca local</small>
            <h2>Seu cliente procura no Google. O que ele encontra?</h2>
          </div>
          <div>
            <p>
              Se ele não descobre se você atende o bairro dele ou precisa
              procurar fotos e serviços em várias redes, pode pedir orçamento ao
              concorrente.
            </p>
            <h3>O que está incluído</h3>
            <p>
              Um site institucional ou uma landing page com apresentação da
              empresa, serviços, portfólio e contato. A criação começa pela tela
              do celular.
            </p>
            <p>
              Organizamos títulos e textos com os serviços e as cidades
              atendidas, como Curitiba e São José dos Pinhais (SJP). Hospedagem
              e suporte fazem parte da mensalidade.
            </p>
          </div>
        </section>
        <section id="projetos">
          <small>Portfólio 0WEB</small>
          <h2>Conheça os projetos</h2>
          <div className="sp-work">
            {work.map(([name, slug, file, category]) => (
              <a href={"/portfolio/" + slug} key={slug}>
                <img
                  loading="lazy"
                  src={"/images/" + slug + "/" + file}
                  width="1200"
                  height="630"
                  alt=""
                />
                {slug === "gosto-de-verao" && <small>Projeto autoral 0WEB</small>}
                <h3>
                  {name} <ArrowUpRight />
                </h3>
                {category}
              </a>
            ))}
          </div>
        </section>
        <section>
          <h2>Como funciona</h2>
          <ol>
            {[
              ["Conversa", "Você conta o que oferece e quem quer alcançar."],
              ["Criação", "A 0WEB organiza o conteúdo e desenha o site."],
              ["Revisão", "Você confere os textos, as imagens e os contatos."],
              ["No ar", "Com sua aprovação, publicamos o site."],
            ].map(([step, copy], i) => (
              <li key={step}>
                <small>0{i + 1}</small>
                <h3>{step}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="sp-split">
          <h2>Perguntas frequentes</h2>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus size={20} />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </section>
        <section className="sp-split" id="pedido">
          <div>
            <small>Investimento transparente</small>
            <h2>R$ 99,99 por mês</h2>
            <p>Sem período mínimo no plano mensal. Uma alteração por semana, sem acúmulo.</p>
            <a className="sp-action" href="#pedido" onClick={openRequest}>Quero meu site <ArrowDownRight /></a>
            <button type="button" className="sp-secondary" onClick={() => openWhatsAppFunnel("site-profissional")}>Falar pelo WhatsApp</button>
          </div>
          <div>
            <h3>Incluído</h3>
            <ul className="sp-list">{["Site institucional com apresentação e serviços", "Layout responsivo e hospedagem", "Títulos e descrições para SEO local", "Suporte e alteração semanal"].map(item => <li key={item}><Check size={16}/>{item}</li>)}</ul>
            <h3>Fora deste plano</h3>
            <ul className="sp-list"><li>Painel administrativo</li><li>Gestão de anúncios e recursos adicionais</li></ul>
            <p>Domínio incluído no anual pago à vista. No mensal, você pode comprar o domínio ou ter direito a ele após o quarto mês.</p>
          </div>
          <noscript><LeadForm /></noscript>
        </section>
      </main>
      <dialog ref={dialog} className="sp-dialog" aria-labelledby="sp-dialog-title" onClick={e => { if (e.target === e.currentTarget) e.currentTarget.close(); }}>
        <button type="button" className="sp-close" onClick={() => dialog.current?.close()} aria-label="Fechar formulário">×</button>
        <h2 id="sp-dialog-title">Conte sobre sua empresa</h2>
        <LeadForm />
      </dialog>
      <footer>0WEB · CNPJ 41.723.708/0001-58 · <a href="/privacidade">Privacidade</a> · <a href="/termos">Termos</a></footer>
    </div>
  );
}
