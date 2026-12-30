import { useState, type CSSProperties } from "react";
import "./site-creation-experience.css";

const root = "/images/site-profissional/editorial/";
const projects = [
  { slug: "jkl-decor", name: "JKL Decor", category: "Interiores", image: "jkl-decor", detail: "Projetos, materiais e ambientes em primeiro plano." },
  { slug: "old-school-bakecheri", name: "Old School Bakecheri", category: "Gastronomia", image: "old-school-bakecheri", detail: "Atmosfera própria, cardápio e experiência de descoberta." },
  { slug: "pousada-azul-atlantica", name: "Pousada Azul Atlântica", category: "Hotelaria", image: "pousada-azul-atlantica", detail: "Acomodação, localização e uma jornada de consulta." },
  { slug: "barbearia-do-guizao", name: "Barbearia do Guizão", category: "Serviços", image: "barbearia-do-guizao", detail: "Identidade local, serviços e atendimento." },
] as const;

const needs = [
  { title: "Quero ser encontrado", description: "Uma estrutura própria para apresentar o que sua empresa faz, onde atende e responder às buscas de seus clientes.", href: "/servicos/seo", action: "Conhecer SEO" },
  { title: "Quero transmitir confiança", description: "Portfólio, identidade visual, informações comerciais e uma narrativa que dê personalidade à marca.", href: "#contratar-site", action: "Ver criação de sites" },
  { title: "Quero melhorar a captação", description: "Organize a jornada de quem chega pelo anúncio ou pelas buscas, até as opções de contato e atendimento.", href: "/servicos/landing-pages", action: "Conhecer landing pages" },
  { title: "Quero começar por uma mensalidade", description: "Conheça o Site Profissional por assinatura. É uma oferta diferente da contratação avulsa desta página.", href: "/site-profissional", action: "Ver oferta mensal" },
] as const;

type IntroProps = {
  title: string;
  priceLabel?: string | null;
  pricePeriod?: string | null;
  deliveryDays?: string | null;
};

export function SiteCreationExperience({ title, priceLabel, pricePeriod, deliveryDays }: IntroProps) {
  return (
    <section className="sce-hero" aria-labelledby="sce-title">
      <div className="sce-hero-inner">
        <div className="sce-hero-copy">
          <p className="sce-kicker"><span aria-hidden="true" /> ESTÚDIO DIGITAL / 01</p>
          <h1 id="sce-title">{title}</h1>
          <p className="sce-manifesto">Seu negócio, aceso<br className="sce-desktop-break" /> na cidade inteira.</p>
          <p className="sce-summary">Sites institucionais sob medida, com identidade própria, navegação rápida e SEO para ajudar seus clientes a encontrar você.</p>
          <div className="sce-offer" aria-label="Condições do serviço avulso">
            {priceLabel && <span><strong>{priceLabel}</strong>{pricePeriod ? ` / ${pricePeriod}` : ""}</span>}
            {deliveryDays && <span>{deliveryDays}</span>}
            <span>Criação sob medida · Brasil</span>
          </div>
          <div className="sce-actions">
            <a className="sce-button" href="#contratar-site">Ver escopo e contratar <span aria-hidden="true">↗</span></a>
            <a className="sce-button sce-button-secondary" href="#sce-projetos">Explorar trabalhos <span aria-hidden="true">↓</span></a>
          </div>
        </div>
        <div className="sce-stage" aria-label="Projetos publicados pela 0WEB">
          <div className="sce-stage-grid" aria-hidden="true" />
          <a className="sce-screen sce-screen-main" href="/portfolio/jkl-decor">
            <span className="sce-window"><i /><i /><i /> <span>JKL DECOR</span></span>
            <img src={root + "jkl-decor-640.webp"} srcSet={root + "jkl-decor-390.webp 390w, " + root + "jkl-decor-640.webp 640w"} sizes="(max-width: 700px) 82vw, 40vw" alt="Projeto digital JKL Decor" width={640} height={430} decoding="async" />
          </a>
          <a className="sce-screen sce-screen-phone" href="/portfolio/old-school-bakecheri">
            <span className="sce-window"><i /><i /><i /> <span>OLD SCHOOL</span></span>
            <img src={root + "old-school-bakecheri-390.webp"} alt="Projeto digital Old School Bakecheri" width={390} height={480} decoding="async" />
          </a>
          <div className="sce-stage-caption"><span>DESIGN / EXPERIÊNCIA / BUSCA</span><span>0WEB</span></div>
        </div>
      </div>
      <div className="sce-strip" aria-label="Áreas de atuação">
        <span>Identidade</span><span>✦</span><span>Performance</span><span>✦</span><span>Conversão</span><span>✦</span><span>SEO</span>
      </div>
    </section>
  );
}

export function SiteCreationShowcase() {
  const [active, setActive] = useState(1);
  const [reveal, setReveal] = useState(60);
  const project = projects[active];
  return (
    <div className="sce-showcase">
      <section className="sce-needs sce-container" aria-labelledby="sce-needs-title">
        <div className="sce-section-heading"><p className="sce-kicker">02 / O PROJETO COMEÇA EM VOCÊ</p><h2 id="sce-needs-title">O que sua presença digital precisa resolver?</h2><p>Uma página dedicada ao seu negócio não precisa parecer com a de ninguém. Escolha o caminho que corresponde ao seu objetivo.</p></div>
        <div className="sce-need-list">
          {needs.map((need, index) => (
            <article key={need.title} className="sce-need">
              <span className="sce-number" aria-hidden="true">0{index + 1}</span>
              <div><h3>{need.title}</h3><p>{need.description}</p></div>
              <a href={need.href} className="sce-text-link">{need.action} <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
      </section>
      <section className="sce-works" id="sce-projetos" aria-labelledby="sce-works-title">
        <div className="sce-container">
          <div className="sce-section-heading"><p className="sce-kicker">03 / VITRINE VIVA</p><h2 id="sce-works-title">Negócios diferentes.<br />Sites com vida própria.</h2><p>Explore projetos reais da vitrine 0WEB. Cada um tem sua composição, cores, conteúdo e jornada.</p></div>
          <div className="sce-tabs" aria-label="Selecionar projeto">
            {projects.map((item, index) => <button type="button" key={item.slug} aria-pressed={index === active} onClick={() => setActive(index)}>{item.category}</button>)}
          </div>
          <div className="sce-work-feature">
            <div className="sce-feature-visual">
              <img key={project.slug} src={root + project.image + "-640.webp"} srcSet={root + project.image + "-390.webp 390w, " + root + project.image + "-640.webp 640w"} sizes="(max-width: 650px) 92vw, 55vw" alt={`Captura do projeto ${project.name}`} width={640} height={430} loading="lazy" decoding="async" />
            </div>
            <div className="sce-feature-copy" aria-live="polite">
              <p className="sce-kicker">{project.category} / 0{active + 1}</p>
              <h3>{project.name}</h3><p>{project.detail}</p>
              <a className="sce-button" href={`/portfolio/${project.slug}`}>Visitar projeto <span aria-hidden="true">↗</span></a>
            </div>
          </div>
          <ul className="sce-project-index">
            {projects.map(item => <li key={item.slug}><a href={`/portfolio/${item.slug}`}>{item.name} <span aria-hidden="true">↗</span></a></li>)}
          </ul>
          <a className="sce-text-link" href="/portfolio">Ver todo o portfólio <span aria-hidden="true">→</span></a>
          <details className="sce-video" onToggle={event => { if (!event.currentTarget.open) event.currentTarget.querySelector("video")?.pause(); }}>
            <summary>Assistir a uma navegação real pela Pousada Azul Atlântica <span aria-hidden="true">▸</span></summary>
            <video controls playsInline preload="none" poster="/images/site-profissional/galeria/pousada-poster.webp" aria-label="Demonstração visual de navegação da Pousada Azul Atlântica">
              <source src="/images/site-profissional/galeria/pousada-navegacao.webm" type="video/webm" />
              <source src="/images/site-profissional/galeria/pousada-navegacao.mp4" type="video/mp4" />
              Seu navegador não reproduz o vídeo. <a href="/portfolio/pousada-azul-atlantica">Visite o projeto.</a>
            </video>
            <p>O vídeo mostra a composição da página e a navegação. <a href="/portfolio/pousada-azul-atlantica">Abra o projeto para explorar por conta própria.</a></p>
          </details>
        </div>
      </section>
      <section className="sce-comparison sce-container" aria-labelledby="sce-compare-title">
        <div className="sce-section-heading"><p className="sce-kicker">04 / DO ESBOÇO À EXPERIÊNCIA</p><h2 id="sce-compare-title">Uma estrutura é só o começo.</h2><p>Deslize para revelar uma composição real. A estrutura à esquerda é um esboço ilustrativo, não uma versão antiga do cliente.</p></div>
        <div className="sce-compare-stage" style={{ "--sce-reveal": `${reveal}%` } as CSSProperties}>
          <div className="sce-wireframe" aria-hidden="true"><b>ESTRUTURA</b><i /><i /><i /><div><i /><i /><i /></div></div>
          <img src={root + "old-school-bakecheri-640.webp"} alt="Composição visual publicada para Old School Bakecheri" width={640} height={430} loading="lazy" decoding="async" />
          <span className="sce-divider" aria-hidden="true"><i>↔</i></span>
        </div>
        <label className="sce-slider-label" htmlFor="sce-reveal">Revelar composição: {reveal}%</label>
        <input id="sce-reveal" className="sce-range" type="range" min={0} max={100} value={reveal} onChange={event => setReveal(Number(event.currentTarget.value))} />
        <p className="sce-compare-footer">Esboço ilustrativo <span>Projeto publicado</span></p>
      </section>
      <section className="sce-close" aria-labelledby="sce-close-title">
        <div className="sce-container sce-close-inner">
          <div><p className="sce-kicker">05 / PRÓXIMO PASSO</p><h2 id="sce-close-title">Da intenção ao site publicado.</h2><p>Confira o escopo do projeto avulso, o valor disponível e as opções de contratação. Para comparar outras formas de começar, conheça também o Site Profissional.</p></div>
          <div className="sce-actions"><a className="sce-button" href="#contratar-site">Consultar contratação <span aria-hidden="true">↑</span></a><a className="sce-button sce-button-secondary" href="/site-profissional">Comparar assinatura <span aria-hidden="true">↗</span></a></div>
        </div>
      </section>
    </div>
  );
}
