import {
  ArrowDown,
  ArrowUpRight,
  ChevronDown,
  Flame,
  MapPin,
  MessageCircle,
  Sparkles,
  Sun,
} from "lucide-react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "motion/react";
import { useAdaptiveScrollMotion } from "@/lib/use-adaptive-scroll-motion";
import { PortfolioHostCredit } from "@/components/portfolio/PortfolioHostCredit";
import { PortfolioCTAQuiz } from "@/components/site/BeautyBookingQuiz";
import type { PortfolioQuizConfig } from "@/components/site/BeautyBookingQuiz";
import "./garagem-girassol.css";

const base = "/images/garagem-girassol";
const mapUrl =
  "https://www.google.com/maps/search/?api=1&query=Rua%20Quirino%20Zagonel%20988%2C%20S%C3%A3o%20Jos%C3%A9%20dos%20Pinhais%2C%20PR";

export const garagemQuiz: PortfolioQuizConfig = {
  proposalKind: "service",
  services: ["Espetinhos", "Crepe suíço", "Morango com nata", "Uva com nata", "Consultar o cardápio"],
  experienceOptions: ["Consultar sabores e valores", "Quero visitar o estabelecimento", "Consultar disponibilidade"],
  periodOptions: ["Hoje", "Outro dia", "Ainda não sei"],
  timingOptions: ["Tenho uma dúvida", "Quero combinar diretamente"],
  stepTitles: {
    service: "O que deu vontade de experimentar?",
    experience: "Como podemos ajudar?",
    period: "Quando você pretende ir?",
    timing: "Algo mais?",
  },
  notePlaceholder:
    "Escreva sua dúvida, os sabores desejados ou a quantidade. O atendimento confirma as opções.",
};

function CTA({ children = "Consultar opções" }: { children?: ReactNode }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className="gg-cta-motion"
      whileHover={reduceMotion ? undefined : { y: -2 }}
      whileTap={reduceMotion ? undefined : { y: 1 }}
      transition={{ type: "spring", stiffness: 280, damping: 22 }}
    >
    <PortfolioCTAQuiz
      clientKey="garagem-girassol"
      studioName="Garagem & Girassol"
      recipientName="Garagem & Girassol"
      theme="gold"
      mode="proposal"
      quizConfig={garagemQuiz}
      className="gg-button"
    >
      <MessageCircle size={18} aria-hidden="true" />
      <span>{children}</span>
      <ArrowUpRight size={17} aria-hidden="true" />
    </PortfolioCTAQuiz>
    </motion.div>
  );
}

const questions = [
  {
    question: "Quais opções encontro na Garagem & Girassol?",
    answer:
      "A comunicação visual do estabelecimento anuncia espetinhos, crepe suíço, morango com nata e uva com nata.",
  },
  {
    question: "Quais são os preços, sabores e horários?",
    answer:
      "Essas informações não estão confirmadas nesta página. Consulte diretamente o estabelecimento para receber os dados atualizados.",
  },
  {
    question: "Onde fica?",
    answer: "Na Rua Quirino Zagonel, 988, em São José dos Pinhais, Paraná.",
  },
  {
    question: "Há entrega?",
    answer:
      "A modalidade de entrega não foi confirmada. O atendimento pode informar as opções disponíveis.",
  },
];

export function GaragemGirassolPage() {
  const cinematic = useAdaptiveScrollMotion();

  return (
    <div
      lang="pt-BR"
      className="gg-page"
      data-portfolio-client="garagem-girassol"
      data-cinematic-motion={cinematic ? "active" : "static"}
    >
      <a className="gg-skip" href="#gg-sabores">
        Pular para os sabores
      </a>

      <header className="gg-header">
        <a href="#inicio" className="gg-brand" aria-label="Garagem & Girassol — início">
          <img src={base + "/logo.svg"} width="54" height="54" alt="" />
          <span>
            <strong>
              GARAGEM <i>&</i> GIRASSOL
            </strong>
            <small>ESPETINHOS · CREPE SUÍÇO · SOBREMESAS</small>
          </span>
        </a>
        <nav aria-label="Navegação Garagem & Girassol">
          <a href="#gg-sabores">A vitrine</a>
          <a href="#gg-local">Como chegar</a>
        </nav>
        <div className="gg-header-action">
          <CTA>Consultar opções</CTA>
        </div>
      </header>

      <main id="inicio">
        <section className="gg-opening" aria-labelledby="gg-opening-title">
          <div className="gg-sunflower-halo" aria-hidden="true" />
          <div className="gg-opening-copy">
            <p className="gg-overline">
              <MapPin size={15} aria-hidden="true" />
              SÃO JOSÉ DOS PINHAIS · PR
            </p>
            <p className="gg-edition">CADERNO DE SABORES <span>— 01</span></p>
            <h1 id="gg-opening-title">
              Um pouco de
              <em>sol</em>
              em cada escolha.
            </h1>
            <p className="gg-opening-lead">
              Espetinhos, crepe suíço e sobremesas com nata. Conheça as opções anunciadas pela
              Garagem & Girassol.
            </p>
            <div className="gg-opening-actions">
              <CTA>Explorar sabores</CTA>
              <a className="gg-text-link" href="#gg-local">
                Encontrar no mapa <ArrowDown size={16} aria-hidden="true" />
              </a>
            </div>
            <p className="gg-address-line">RUA QUIRINO ZAGONEL, 988</p>
          </div>

          <figure className="gg-photo-stage">
            <div className="gg-photo-depth" aria-hidden="true" />
            <img
              src={base + "/fachada.webp"}
              width="685"
              height="461"
              alt="Placa fotografada da Garagem & Girassol com girassóis e o nome do estabelecimento"
              loading="eager"
              fetchPriority="high"
              decoding="async"
            />
            <figcaption>
              <span>FACHADA · IDENTIDADE ORIGINAL</span>
              <Sun size={17} aria-hidden="true" />
            </figcaption>
          </figure>

          <figure className="gg-floating-photo gg-floating-crepe">
            <img
              src={base + "/crepe-suico.webp"}
              width="641"
              height="1016"
              alt="Banner do estabelecimento anunciando crepe suíço"
              loading="lazy"
              decoding="async"
            />
            <figcaption>CREPE SUÍÇO</figcaption>
          </figure>
          <figure className="gg-floating-photo gg-floating-sweet">
            <img
              src={base + "/sobremesas.webp"}
              width="241"
              height="350"
              alt="Placa anunciando morango com nata e uva com nata"
              loading="lazy"
              decoding="async"
            />
            <figcaption>COM NATA</figcaption>
          </figure>

          <div className="gg-scroll-cue" aria-hidden="true">
            <span>ROLE PARA DESCOBRIR</span>
            <ArrowDown size={16} />
          </div>
        </section>

        <div className="gg-ribbon" aria-label="Opções anunciadas">
          <span>ESPETINHOS</span>
          <i aria-hidden="true">✳</i>
          <span>CREPE SUÍÇO</span>
          <i aria-hidden="true">✳</i>
          <span>MORANGO & UVA COM NATA</span>
        </div>

        <section className="gg-story" id="gg-sabores" aria-labelledby="gg-story-title">
          <div className="gg-story-stage">
            <div className="gg-story-copy">
              <p className="gg-section-no">02 / A VITRINE</p>
              <h2 id="gg-story-title">
                Do salgado
                <br />
                ao <em>doce.</em>
              </h2>
              <p>
                Três caminhos anunciados na própria identidade do estabelecimento. Consulte
                sabores, valores e disponibilidade diretamente no atendimento.
              </p>
              <CTA>Consultar o cardápio</CTA>
              <span className="gg-story-footnote">OPÇÕES CONFIRMADAS PELO ATENDIMENTO</span>
            </div>
            <div className="gg-story-art">
              <div className="gg-story-sunflower" aria-hidden="true">
                <span />
              </div>
              <figure className="gg-story-poster">
                <img
                  src={base + "/crepe-suico.webp"}
                  width="641"
                  height="1016"
                  alt="Banner original de crepe suíço do estabelecimento"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption>O CARTAZ ORIGINAL · CREPE SUÍÇO</figcaption>
              </figure>
              <div className="gg-story-stamp" aria-hidden="true">
                <Sparkles size={19} />
                <span>UM SABOR<br />PARA CADA VONTADE</span>
              </div>
            </div>
          </div>
        </section>

        <section className="gg-chapters" aria-label="Conheça as opções">
          <article className="gg-chapter gg-chapter-skewer">
            <div className="gg-chapter-topline">
              <span>03 / 01</span>
              <Flame size={18} aria-hidden="true" />
            </div>
            <div className="gg-skewer-mark" aria-hidden="true">
              <Flame size={86} strokeWidth={1.05} />
              <i />
            </div>
            <h3>Espetinhos<span>.</span></h3>
            <p>
              Uma escolha salgada para o seu momento. Consulte os tipos e a disponibilidade
              diretamente com a Garagem & Girassol.
            </p>
            <CTA>Consultar espetinhos</CTA>
          </article>

          <article className="gg-chapter gg-chapter-crepe">
            <figure>
              <img
                src={base + "/crepe-suico.webp"}
                width="641"
                height="1016"
                alt="Banner original do crepe suíço anunciado pela Garagem & Girassol"
                loading="lazy"
                decoding="async"
              />
              <figcaption>02 / CROCANTE POR FORA</figcaption>
            </figure>
            <div className="gg-chapter-copy">
              <h3>Crepe <em>suíço.</em></h3>
              <p>
                O banner do estabelecimento descreve a combinação: crocante por fora e macio por
                dentro. Consulte os sabores disponíveis.
              </p>
              <CTA>Ver opções de crepe</CTA>
            </div>
          </article>

          <article className="gg-chapter gg-chapter-sweet">
            <div className="gg-chapter-copy">
              <p className="gg-section-no">03 / 03 · SOBREMESA</p>
              <h3>
                Morango &<br /><em>uva com nata.</em>
              </h3>
              <p>Duas opções doces anunciadas na comunicação visual da Garagem & Girassol.</p>
              <CTA>Consultar sobremesas</CTA>
            </div>
            <figure>
              <img
                src={base + "/sobremesas.webp"}
                width="241"
                height="350"
                alt="Banner original anunciando morango com nata e uva com nata"
                loading="lazy"
                decoding="async"
              />
              <figcaption>03 / COM NATA</figcaption>
            </figure>
          </article>
        </section>

        <section className="gg-local" id="gg-local" aria-labelledby="gg-local-title">
          <figure className="gg-local-photo">
            <img
              src={base + "/placa.webp"}
              width="683"
              height="459"
              alt="Outro ângulo da placa original da Garagem & Girassol"
              loading="lazy"
              decoding="async"
            />
            <figcaption>OUTRO ÂNGULO · FOTOGRAFIA FORNECIDA</figcaption>
          </figure>
          <div className="gg-local-copy">
            <p className="gg-section-no">04 / COMO CHEGAR</p>
            <h2 id="gg-local-title">
              O próximo
              <br />
              capítulo é <em>perto.</em>
            </h2>
            <p className="gg-local-address">
              Rua Quirino Zagonel, 988
              <span>São José dos Pinhais — PR</span>
            </p>
            <a className="gg-map-link" href={mapUrl} target="_blank" rel="noopener noreferrer">
              <MapPin size={18} aria-hidden="true" />
              Abrir localização no Google Maps
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
            <p className="gg-local-note">
              Preços, horários, disponibilidade e modalidade de atendimento são confirmados
              diretamente pelo estabelecimento.
            </p>
            <CTA>Falar com a Garagem & Girassol</CTA>
          </div>
        </section>

        <section className="gg-faq" aria-labelledby="gg-faq-title">
          <div className="gg-faq-heading">
            <p className="gg-section-no">05 / INFORMAÇÕES</p>
            <h2 id="gg-faq-title">
              Antes de <em>combinar.</em>
            </h2>
          </div>
          <div className="gg-faq-list">
            {questions.map(({ question, answer }) => (
              <details key={question} className="gg-faq-item">
                <summary>
                  {question}
                  <ChevronDown size={19} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <footer><PortfolioHostCredit linkClassName="gg-credit-link" /></footer>
    </div>
  );
}
