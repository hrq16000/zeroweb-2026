import type { ReactNode } from "react";
import { MotionReveal } from "@/components/motion";
import { BlueprintFloatingCta } from "@/components/portfolio/blueprint/BlueprintFloatingCta";
import {
  ArrowDown, ArrowRight, CalendarDays, ChevronDown, Coffee, Flower2,
  Instagram, MapPin, Scissors, Snowflake, Sparkles, Hand, Eye, Heart,
} from "lucide-react";
import { PortfolioCTAQuiz, type PortfolioQuizConfig } from "@/components/site/BeautyBookingQuiz";
import { PortfolioShareButton } from "@/components/site/PortfolioShareButton";
import { PortfolioHostCredit } from "@/components/portfolio/PortfolioHostCredit";
import "./bruna-oliveira-studio.css";

export const brunaServices = [
  { name: "Cabelo", icon: Scissors, description: "Converse sobre o cuidado que deseja para seus fios." },
  { name: "Manicure", icon: Hand, description: "Consulte os cuidados disponíveis para suas unhas." },
  { name: "Sobrancelhas", icon: Eye, description: "Escolha como deseja valorizar o seu olhar." },
  { name: "Estética", icon: Sparkles, description: "Conheça as opções de cuidado e beleza oferecidas pelo studio." },
  { name: "Massagem", icon: Heart, description: "Reserve um momento para consultar opções de relaxamento." },
];

export const brunaFaq = [
  { question: "Quais cuidados o studio anuncia?", answer: "Cabelo, manicure, sobrancelhas, estética e massagem. Consulte a profissional sobre técnicas, duração e disponibilidade de cada atendimento." },
  { question: "Como consultar um horário?", answer: "Escolha o cuidado, informe sua preferência de horário e revise a mensagem. Somente depois você pode continuar pelo WhatsApp divulgado pelo studio; a reserva depende da resposta da profissional." },
  { question: "Quais são os valores dos serviços?", answer: "Os valores não foram fornecidos. Consulte o studio para receber a informação atual antes de confirmar o atendimento." },
  { question: "Onde fica o Bruna Oliveira Studio de Beleza?", answer: "Uma ficha comercial pública indica Rua Tobias da Cruz, 46, Santo Antônio, São José dos Pinhais — PR. Confirme o endereço e o horário pelo atendimento antes de se deslocar." },
  { question: "O espaço é climatizado?", answer: "Sim, a própria placa do studio anuncia ar-condicionado para o conforto durante a visita." },
  { question: "Esta é a página oficial do studio?", answer: "Esta é uma apresentação independente da 0WEB baseada em fotografias da fachada e informações públicas. A agenda e as condições comerciais são confirmadas diretamente com o studio." },
];

const quizConfig: PortfolioQuizConfig = {
  services: ["Cabelo", "Manicure", "Sobrancelhas", "Estética", "Massagem", "Quero tirar dúvidas"],
  experienceOptions: ["Primeira visita", "Já frequento o studio", "Quero informações antes de marcar"],
  periodOptions: ["Manhã", "Tarde", "Fim do dia", "Tenho flexibilidade"],
  timingOptions: ["Nesta semana", "Na próxima semana", "Quero consultar a disponibilidade"],
  stepTitles: { service: "Qual cuidado você procura?", experience: "Como podemos orientar você?", period: "Qual período prefere?", timing: "Quando gostaria de vir?", note: "Algo mais que devemos saber?" },
  notePlaceholder: "Se quiser, conte o que deseja fazer ou pergunte sobre o valor.",
};

export { quizConfig as brunaQuizConfig };
const images = "/images/bruna-oliveira-studio-de-beleza";
const name = "Bruna Oliveira Studio de Beleza";

export function BrunaContact({ children, service, className = "bo-button" }: { children: ReactNode; service?: string; className?: string }) {
  return (
    <PortfolioCTAQuiz
      clientKey="bruna-oliveira-studio-de-beleza"
      studioName={name}
      recipientName="Bruna Oliveira"
      mode="booking"
      theme="gold"
      funnelIntent="agendamento"
      quizConfig={quizConfig}
      service={service}
      skipPrefilledSteps={Boolean(service)}
      className={className}
      ariaLabel={service ? "Consultar " + service : undefined}
    >{children}</PortfolioCTAQuiz>
  );
}

export function BrunaOliveiraStudioPage() {
  return (
    <div className="bo-site" data-client-key="bruna-oliveira-studio-de-beleza">
      <p className="bo-notice">Apresentação independente pela 0WEB · Informações públicas · Agenda sob confirmação</p>
      <header className="bo-header">
        <div className="bo-wrap bo-nav">
          <a className="bo-wordmark" href="#bruna-inicio" aria-label="Bruna Oliveira — início">
            <img src={images + "/logo.svg"} width={44} height={44} alt="" loading="lazy" decoding="async" />
            <span>Bruna Oliveira<small>STUDIO DE BELEZA</small></span>
          </a>
          <nav aria-label="Navegação do studio"><a href="#bruna-cuidados">Cuidados</a><a href="#bruna-espaco">O espaço</a><a href="#bruna-visita">Localização</a></nav>
          <BrunaContact className="bo-button bo-nav-button">Consultar agenda <ArrowRight size={15} aria-hidden="true" /></BrunaContact>
        </div>
      </header>
      <main id="bruna-inicio">
        <section className="bo-hero">
          <div className="bo-wrap bo-hero-layout">
            <div className="bo-hero-copy">
              <p className="bo-kicker"><Flower2 size={15} aria-hidden="true" /> SANTO ANTÔNIO · SÃO JOSÉ DOS PINHAIS</p>
              <h1>Bruna Oliveira <span>Seu momento, <em>seu cuidado.</em></span></h1>
              <p className="bo-lead">Um studio de beleza que reúne cabelo, manicure, sobrancelhas, estética e massagem. Escolha o cuidado que você procura e consulte os horários disponíveis.</p>
              <div className="bo-actions">
                <BrunaContact>Consultar um horário <ArrowRight size={18} aria-hidden="true" /></BrunaContact>
                <a className="bo-text-link transition-colors" href="#bruna-cuidados">Conhecer os cuidados <ArrowDown size={16} aria-hidden="true" /></a>
              </div>
              <div className="bo-hero-detail"><Snowflake size={18} aria-hidden="true" /> Ambiente climatizado, conforme anúncio do studio</div>
            </div>
            <figure className="bo-brand-frame">
              <div className="bo-brand-deco" aria-hidden="true" />
              <img src={images + "/marca.webp"} alt="Marca Bruna Oliveira Studio de Beleza fotografada na placa do estabelecimento" width={477} height={417} loading="eager" fetchPriority="high" decoding="async" />
              <figcaption><span>01</span> Detalhe da identidade presente na placa</figcaption>
            </figure>
          </div>
        </section>

        <section id="bruna-cuidados" className="bo-care">
          <div className="bo-wrap bo-care-layout">
            <div className="bo-care-intro">
              <p className="bo-kicker">02 / O QUE VOCÊ PROCURA</p>
              <MotionReveal as="h2" variant="up">Um cuidado para <em>cada momento.</em></MotionReveal>
              <p>Os serviços abaixo são os anunciados pelo studio. Selecione um deles para iniciar sua consulta já com a categoria escolhida.</p>
              <div className="bo-callout"><CalendarDays size={24} aria-hidden="true" /><span>Valores, técnicas e horários são informados pelo atendimento. Não há reserva automática.</span></div>
            </div>
            <div className="bo-service-index">
              {brunaServices.map(({ name: service, icon: Icon, description }, index) => (
                <article key={service} className="bo-service">
                  <span className="bo-num">0{index + 1}</span>
                  <Icon className="bo-service-icon" size={29} strokeWidth={1.5} aria-hidden="true"/>
                  <div><h3>{service}</h3><p>{description}</p></div>
                  <BrunaContact service={service} className="bo-service-action"><span>Consultar</span><ArrowRight size={19} aria-hidden="true" /><span className="sr-only"> {service}</span></BrunaContact>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="bruna-espaco" className="bo-space">
          <div className="bo-wrap bo-space-layout">
            <figure className="bo-facade">
              <img src={images + "/fachada.webp"} width={720} height={895} loading="lazy" decoding="async" alt="Entrada real do studio Bruna Oliveira, com porta de vidro, toldo e bandeira rosa" />
              <figcaption>Foto da entrada fornecida à 0WEB, com enquadramento ajustado.</figcaption>
            </figure>
            <div className="bo-space-copy">
              <p className="bo-kicker">03 / UM ESPAÇO PARA VOCÊ</p>
              <MotionReveal as="h2" variant="up">Beleza também é <em>sentir-se bem.</em></MotionReveal>
              <p>Na comunicação do studio, o conforto recebe destaque. O anúncio apresenta um ambiente climatizado e uma proposta de cuidado em diferentes áreas de beleza.</p>
              <div className="bo-amenities">
                <div><Snowflake aria-hidden="true" size={24}/><strong>Climatização</strong><span>Ar-condicionado anunciado na placa.</span></div>
                <div><Coffee aria-hidden="true" size={24}/><strong>Um momento seu</strong><span>A proposta visual da marca valoriza o acolhimento.</span></div>
              </div>
              <a className="bo-text-link" href="https://www.instagram.com/brunaoliveira_studiodebeleza/" target="_blank" rel="noopener noreferrer"><Instagram size={18} aria-hidden="true"/> Instagram divulgado na fachada <ArrowRight size={17} aria-hidden="true"/></a>
            </div>
          </div>
        </section>

        <section id="bruna-visita" className="bo-visit">
          <div className="bo-wrap bo-visit-layout">
            <div>
              <p className="bo-kicker">04 / SUA PRÓXIMA VISITA</p>
              <MotionReveal as="h2" variant="up">Encontre o studio em <em>Santo Antônio.</em></MotionReveal>
              <p>Endereço de referência encontrado em ficha comercial pública. Confirme a localização, a agenda e o serviço antes de sair de casa.</p>
              <div className="bo-actions">
                <BrunaContact>Confirmar atendimento <ArrowRight size={17} aria-hidden="true"/></BrunaContact>
                <a className="bo-text-link" target="_blank" rel="noopener noreferrer" href="https://www.google.com/maps/search/?api=1&query=Rua%20Tobias%20da%20Cruz%2046%20Santo%20Ant%C3%B4nio%20S%C3%A3o%20Jos%C3%A9%20dos%20Pinhais%20PR">Ver endereço no mapa <ArrowRight size={17} aria-hidden="true"/></a>
              </div>
            </div>
            <div className="bo-address"><MapPin size={31} strokeWidth={1.4} aria-hidden="true"/><span>REFERÊNCIA DE LOCALIZAÇÃO</span><strong>Rua Tobias da Cruz, 46</strong><p>Santo Antônio<br/>São José dos Pinhais — PR</p><small>Localização informada em diretório público, sujeita a confirmação.</small></div>
          </div>
        </section>

        <section className="bo-faq" id="bruna-duvidas">
          <div className="bo-wrap bo-faq-layout">
            <div><p className="bo-kicker">05 / ANTES DA VISITA</p><MotionReveal as="h2" variant="up">Tire suas <em>dúvidas.</em></MotionReveal></div>
            <div className="bo-questions">
              {brunaFaq.map(({ question, answer }) => <details key={question}><summary>{question}<ChevronDown size={20} aria-hidden="true"/></summary><p>{answer}</p></details>)}
            </div>
          </div>
        </section>

        <section className="bo-closing">
          <div className="bo-wrap bo-close-layout">
            <img src={images + "/logo.svg"} width={86} height={86} alt="" loading="lazy" decoding="async" />
            <div><p className="bo-kicker">BRUNA OLIVEIRA · STUDIO DE BELEZA</p><h2>Que tal dedicar um momento a você?</h2><p>Escolha seu cuidado e consulte a disponibilidade diretamente com o studio.</p></div>
            <div className="bo-end-actions">
              <BrunaContact>Consultar agenda <ArrowRight size={18} aria-hidden="true"/></BrunaContact>
              <PortfolioShareButton slug="bruna-oliveira-studio-de-beleza" siteName={name} variant="dark" placement="inline" />
            </div>
          </div>
        </section>
      </main>
      <div className="bo-persistent-conversion" data-bruna-persistent-conversion>
        <BlueprintFloatingCta
          label="Consultar meu horário"
          hint="Seu momento"
          renderCta={({ children }) => (
            <BrunaContact className="bo-button bo-persistent-button">{children}<ArrowRight size={16} aria-hidden="true" /></BrunaContact>
          )}
        />
      </div>
      <footer className="sr-only"><PortfolioHostCredit/></footer>
    </div>
  );
}
