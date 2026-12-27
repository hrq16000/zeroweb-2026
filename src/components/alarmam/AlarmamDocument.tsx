import {
  ArrowUpRight,
  Phone,
  MapPin,
  Sunrise,
  Sun,
  Sunset,
  Moon,
  Plus,
  MessageCircle,
} from "lucide-react";

import { SITE, isValidGa4, isValidGtm } from "@/lib/site-config";
import { projeto as dados, publication } from "./project.server";
import { Store } from "./Store";

const momentos = [
  [
    "Abertura",
    "08h",
    "Antes de abrir as portas",
    "Controle de acesso para a entrada da equipe e revisão do CFTV para conferir as câmeras.",
    Sunrise,
  ],
  [
    "Movimento",
    "14h",
    "Com clientes na loja",
    "A câmera Wi-Fi permite acompanhar as imagens em tempo real. O giro ajuda a mudar o enquadramento.",
    Sun,
  ],
  [
    "Fechamento",
    "20h",
    "Ao baixar as portas",
    "Controle de acesso para organizar a saída da equipe e monitoramento após o expediente.",
    Sunset,
  ],
  [
    "Madrugada",
    "03h",
    "Enquanto a loja está fechada",
    "Monitoramento 24h e imagens da câmera Wi-Fi durante a noite.",
    Moon,
  ],
] as const;

function Regua() {
  return (
    <section className="routine" aria-labelledby="rotina">
      <div className="wrap">
        <div className="section-title">
          <h2 id="rotina">O dia inteiro da loja</h2>
          <span className="tag">Exemplo de rotina</span>
        </div>
        <fieldset>
          <legend className="sr">Escolha um momento do dia</legend>
          {momentos.map(([nome, hora, , , Icon], i) => (
            <label key={nome}>
              <input
                type="radio"
                name="momento"
                id={`m${i}`}
                defaultChecked={i === 0}
                aria-controls={`p${i}`}
              />
              <span>
                <Icon aria-hidden="true" />
                {nome}
              </span>
              <b>{hora}</b>
            </label>
          ))}
        </fieldset>
        <div className="panels" aria-live="polite">
          {momentos.map(([nome, , titulo, texto], i) => (
            <article key={nome} id={`p${i}`}>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

type Assunto = keyof typeof dados.mensagens;
function Contato({
  pos,
  texto,
  assunto = "geral",
  tipo = "wa",
  destaque = false,
}: {
  pos: string;
  texto: string;
  assunto?: Assunto;
  tipo?: "wa" | "tel";
  destaque?: boolean;
}) {
  const tel = tipo === "tel";
  const numero = tel ? dados.fixo : dados.celular;
  if (!numero.confirmado) return null;
  const destino = "55" + numero.valor.replace(/\D/g, "");
  const href = tel
    ? "tel:+" + destino
    : "https://wa.me/" + destino + "?text=" + encodeURIComponent(dados.mensagens[assunto]);
  const Icon = tel ? Phone : MessageCircle;
  return (
    <a className={destaque ? "cta" : "contact"} href={href} data-posicao={pos}>
      <Icon aria-hidden="true" size={20} />
      {texto}
      {destaque && <ArrowUpRight aria-hidden="true" size={20} />}
    </a>
  );
}

function Lens() {
  return (
    <svg viewBox="0 0 400 310" role="img" aria-label="Desenho de uma lente com indicação de giro">
      <defs>
        <radialGradient id="iris" cx=".38" cy=".29">
          <stop stopColor="#dbe5e5" />
          <stop offset=".23" stopColor="#62787d" />
          <stop offset=".55" stopColor="#1a242b" />
          <stop offset=".82" stopColor="#000" />
          <stop offset="1" stopColor="#474f50" />
        </radialGradient>
        <linearGradient id="rim" x2=".7" y2="1">
          <stop stopColor="#fff" />
          <stop offset=".45" stopColor="#919a9c" />
          <stop offset=".7" stopColor="#31383c" />
          <stop offset="1" stopColor="#b7c1c0" />
        </linearGradient>
      </defs>
      <g transform="translate(200 154)">
        <circle
          r="141"
          fill="none"
          stroke="#8a9092"
          strokeWidth="7"
          pathLength="180"
          strokeDasharray=".3 1.7"
        />
        <circle r="117" fill="url(#rim)" />
        <circle r="110" fill="#23272b" stroke="#0a0d0e" strokeWidth="3" />
        <circle r="97" stroke="#40474a" strokeWidth="16" strokeDasharray="1 3" />
        <circle r="82" stroke="url(#rim)" strokeWidth="3" />
        <circle r="73" fill="url(#iris)" />
        <circle r="41" stroke="#b9c3cd" strokeOpacity=".4" fill="#03090d" fillOpacity=".75" />
        <ellipse
          cx="-34"
          cy="-42"
          rx="20"
          ry="9"
          transform="rotate(-20)"
          fill="white"
          opacity=".54"
        />
        <circle cx="38" cy="33" r="8" fill="#ffe47a" opacity=".56" />
        <path d="M-141 0a141 141 0 0 1 239-101" stroke="#ffd100" fill="none" strokeWidth="5" />
        <path d="M101 -119l4 26 -26 -4Z" fill="#ffd100" />
        <path d="M-138 -11Q-260 48 0 48T138 -11" fill="none" stroke="#ffd100" strokeWidth="3" />
        <path d="M5 39 24 48 5 57Z" fill="#ffd100" />
      </g>
    </svg>
  );
}

export function AlarmamDocument({
  config,
  host,
  css,
  events,
}: {
  config: typeof dados.publicacao;
  host: string;
  css: string;
  events: string;
}) {
  const { oficial, origem, fisica } = publication(config);
  const nome = dados.marca.valor;
  const [inicio, destaque] = dados.titulo.valor;
  const title = oficial
    ? "ALARMAM | Monitoramento e câmeras para lojas em Curitiba"
    : "Proposta 0web: site para a ALARMAM";
  const description =
    "Monitoramento, câmeras e controle de acesso para comércios em Curitiba, Região Metropolitana e litoral do Paraná.";
  const url = origem + "/portfolio/alarmam";
  const robots = oficial ? "index, follow" : "noindex, nofollow";
  const services = [...dados.servicos, ...(fisica ? dados.fisicos : [])].filter(
    (item) => item.confirmado,
  );
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: nome,
    url,
    telephone: dados.fixo.valor,
    areaServed: dados.regioes.valor,
  };
  const contatoHost =
    "https://wa.me/" +
    host +
    "?text=" +
    encodeURIComponent("Olá, 0web! Quero conversar sobre a proposta da ALARMAM.");
  const faq = [
    ["Pedir orçamento me obriga a contratar?", "Não. O orçamento é sem compromisso."],
    [
      "Já tenho câmeras. Vocês fazem manutenção?",
      "Sim. A ALARMAM faz revisão e manutenção de CFTV.",
    ],
    [
      "Quais regiões vocês atendem?",
      "Curitiba, Região Metropolitana de Curitiba e litoral do Paraná.",
    ],
  ];
  return (
    <html lang="pt-BR">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta name="robots" content={robots} />
        <meta name="theme-color" content="#17191c" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:type" content="website" />
        <meta property="og:locale" content="pt_BR" />
        <meta property="og:url" content={url} />
        <meta
          property="og:image"
          content={origem + (oficial ? "/alarmam/oficial.jpg" : "/alarmam/social.jpg")}
        />
        <meta property="og:image:width" content="1200" />
        <meta property="og:image:height" content="630" />
        <meta
          property="og:image:alt"
          content="ALARMAM — planta de uma loja com câmera, caixa e entrada."
        />
        <meta name="twitter:card" content="summary_large_image" />
        {oficial && (
          <>
            <link rel="canonical" href={url} />
            <script
              type="application/ld+json"
              dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
            />
          </>
        )}
        <link rel="icon" href="data:," />
        {["barlow", "source"].map((f) => (
          <link
            key={f}
            rel="preload"
            as="font"
            type="font/woff2"
            crossOrigin="anonymous"
            href={`/alarmam/${f}.woff2`}
          />
        ))}
        <style dangerouslySetInnerHTML={{ __html: css }} />
      </head>
      <body>
        {!oficial && (
          <aside className="proposal">
            <div className="wrap">
              <p>
                Proposta de modernização criada pela <strong>0web</strong>. Este não é o site
                oficial da ALARMAM.
              </p>
              <a href={contatoHost}>
                Falar com a 0web <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </aside>
        )}
        <header className="wrap">
          <div className="brand">
            {nome}
            <span>Monitoramento 24h</span>
          </div>
          <Contato tipo="tel" pos="topo" texto="Ligar" />
        </header>
        <main>
          <section className="hero wrap">
            <div className="copy">
              <div className="tag">
                <MapPin aria-hidden="true" size={17} />
                Curitiba · RMC · Litoral do PR
              </div>
              <h1>
                {inicio} <em>{destaque}</em>
              </h1>
              <p>{description}</p>
              <div className="actions">
                <div>
                  <Contato pos="hero" destaque texto="Pedir orçamento no WhatsApp" />
                  <small>{dados.orcamento.valor}</small>
                </div>
                <Contato tipo="tel" pos="hero" texto={"Ligar " + dados.fixo.valor} />
              </div>
            </div>
            <figure>
              <Store />
            </figure>
          </section>
          <Regua />
          <section className="feature wrap">
            <div className="lens">
              <Lens />
            </div>
            <div>
              <div className="tag">Câmera em destaque</div>
              <h2>{dados.camera.valor}</h2>
              <p>
                {dados.imagem.valor} Com giro de {dados.giro.valor}, você pode mudar o
                enquadramento.
              </p>
              <Contato pos="camera" assunto="camera" texto="Perguntar sobre a câmera" destaque />
            </div>
          </section>
          <section className="light">
            <div className="split wrap">
              <div>
                <div className="tag">Serviços</div>
                <h2>
                  Como a ALARMAM
                  <br /> cuida da sua loja
                </h2>
                <Contato pos="servicos" assunto="manutencao" texto="Pedir revisão de câmeras" />
              </div>
              <dl>
                {services.map(({ valor: [servico, frase] }) => (
                  <div key={servico}>
                    <dt>{servico}</dt>
                    <dd>{frase}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </section>
          <section className="split wrap steps">
            <div>
              <h2>Como pedir orçamento</h2>
              <ol>
                <li>Chame a ALARMAM no WhatsApp.</li>
                <li>Informe o tipo de comércio e o bairro.</li>
                <li>A equipe retorna pelo WhatsApp.</li>
              </ol>
            </div>
            <div>
              <h2>Onde atende</h2>
              <p>
                <MapPin aria-hidden="true" />
                {dados.regioes.valor.join(" · ")}
              </p>
            </div>
          </section>
          <section className="light">
            <div className="split wrap">
              <h2>Perguntas frequentes</h2>
              <div>
                {faq.map(([q, a]) => (
                  <details key={q}>
                    <summary>
                      {q}
                      <Plus size={20} aria-hidden="true" />
                    </summary>
                    <p>{a}</p>
                  </details>
                ))}
              </div>
            </div>
          </section>
          <section className="close wrap">
            <h2>Vamos falar sobre a sua loja?</h2>
            <Contato pos="fechamento" texto="Pedir orçamento no WhatsApp" destaque />
          </section>
        </main>
        <footer className="wrap">
          <strong>{nome}</strong>
          <Contato pos="rodape" texto={dados.celular.valor} />
          <Contato tipo="tel" pos="rodape" texto={dados.fixo.valor} />
          {!oficial && <small>Proposta desenvolvida pela 0web</small>}
        </footer>
        <nav className="mobile" aria-label="Contato rápido">
          <Contato pos="barra" texto="WhatsApp" destaque />
          <Contato pos="barra" tipo="tel" texto="Ligar" />
        </nav>
        <script
          data-ga={isValidGa4(SITE.GA4_ID) ? SITE.GA4_ID : undefined}
          data-gtm={isValidGtm(SITE.GTM_ID) ? SITE.GTM_ID : undefined}
          dangerouslySetInnerHTML={{ __html: events }}
        />
      </body>
    </html>
  );
}
