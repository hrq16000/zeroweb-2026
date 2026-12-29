import {
  ArrowUpRight,
  MapPin,
  Sunrise,
  Sun,
  Sunset,
  Moon,
  Plus,
  MessageCircle,
} from "lucide-react";

import { PortfolioShareButton } from "@/components/site/PortfolioShareButton";
import { PortfolioCTAQuiz } from "@/components/site/BeautyBookingQuiz";
import { resolvePortfolioStandards } from "@/lib/portfolio-global-config";
import { Posts, Reviews } from "./References";
import evidence from "@/config/portfolio-evidence/alarmam.json";
import { projeto as dados, perguntas } from "./project";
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

const { contactFloating: contato } = resolvePortfolioStandards("alarmam");

function Contato({
  texto,
  servico,
  destaque = false,
}: {
  texto: string;
  servico?: string;
  destaque?: boolean;
}) {
  return (
    <PortfolioCTAQuiz
      clientKey="alarmam"
      studioName={contato.studioName}
      recipientName={contato.recipientName}
      theme={contato.theme}
      mode={contato.mode}
      quizConfig={contato.quizConfig}
      service={servico}
      skipPrefilledSteps={!!servico}
      className={destaque ? "cta" : "contact"}
    >
      <MessageCircle aria-hidden="true" size={20} />
      {texto}
      {destaque && <ArrowUpRight aria-hidden="true" size={20} />}
    </PortfolioCTAQuiz>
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

export function AlarmamDocument() {
  const nome = dados.marca.valor;
  const [inicio, destaque] = dados.titulo.valor;
  const description = dados.descricao.valor;
  const fisica = dados.seguranca_fisica;
  const services = [...dados.servicos, ...(fisica ? dados.fisicos : [])].filter(
    (item) => item.confirmado,
  );
  return (
    <div className="alarmam">
      <header className="wrap">
        <div className="brand">
          <img src={evidence.brand.asset} alt="" width={60} height={58} />
          <div>
            {nome}
            <span>Monitoramento 24h</span>
          </div>
        </div>
        <nav aria-label="Seções da página">
          <a href="#servicos">Serviços</a>
          <a href="#instagram">Instagram</a>
          <a href="#avaliacoes">Avaliações</a>
          <a href="#perguntas">Dúvidas</a>
        </nav>
        <PortfolioShareButton
          placement="inline"
          variant="dark"
          label="Copiar"
          slug="alarmam"
          siteName={contato.studioName}
        />
        <Contato texto="Orçamento" />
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
            <div className="actions" data-portfolio-hide-floating>
              <div>
                <Contato destaque texto="Pedir orçamento" />
                <small>{dados.orcamento.valor}</small>
              </div>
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
              {dados.imagem.valor} O giro de {dados.giro.valor} permite alternar entre a entrada e o
              caixa. A câmera mostra um enquadramento por vez.
            </p>
            <Contato servico={dados.camera.valor} texto="Perguntar sobre a câmera" destaque />
          </div>
        </section>
        <section className="light" id="servicos">
          <div className="split wrap">
            <div>
              <div className="tag">Serviços</div>
              <h2>Monitoramento 24h para lojas em Curitiba</h2>
              <Contato servico={dados.servicos[1].valor[0]} texto="Pedir revisão de câmeras" />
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
        <Posts />
        <Reviews />
        <section className="split wrap steps">
          <div>
            <h2>Como pedir orçamento</h2>
            <ol>
              <li>Escolha o serviço que você procura.</li>
              <li>Responda às perguntas sobre o seu comércio.</li>
              <li>Revise o pedido e envie pelo WhatsApp.</li>
            </ol>
          </div>
          <div>
            <h2>Onde a ALARMAM atende</h2>
            <p>
              <MapPin aria-hidden="true" />
              {dados.regioes.valor.join(" · ")}
            </p>
          </div>
        </section>
        <section className="light">
          <div className="split wrap">
            <h2 id="perguntas">Dúvidas sobre segurança para lojas</h2>
            <div>
              {perguntas.map(([q, a]) => (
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
        <section className="close wrap" data-portfolio-hide-floating>
          <h2>Vamos falar sobre a sua loja?</h2>
          <Contato texto="Pedir orçamento" destaque />
        </section>
      </main>
    </div>
  );
}
