import { useState, type CSSProperties, type MouseEvent } from "react";
import { ArrowUpRight, ArrowLeft, ArrowRight, Monitor, Smartphone } from "lucide-react";
import "../../styles/site-profissional-studio.css";

const imageRoot = "/images/site-profissional/editorial";
const projects = [
  {
    name: "JKL Decor",
    niche: "Móveis planejados",
    place: "São José dos Pinhais · PR",
    href: "/portfolio/jkl-decor",
    direction: "Editorial arquitetônico",
    detail: "Uma apresentação que valoriza ambientes, materiais e o pedido de orçamento.",
    color: "#b3c8a5",
    desktop: "jkl-decor",
    phone: "jkl-decor",
  },
  {
    name: "Gosto de Verão",
    niche: "Sorveteria",
    place: "São José dos Pinhais · PR",
    href: "/portfolio/gosto-de-verao",
    direction: "Vitrine de sabores",
    detail:
      "Uma marca colorida em que os produtos, as imagens e a localização ganham protagonismo.",
    color: "#ffc24f",
    desktop: "gosto-de-verao",
    phone: "gosto-de-verao",
  },
  {
    name: "Old School Bakecheri",
    niche: "Café e gastronomia",
    place: "Bacacheri · Curitiba",
    href: "/portfolio/old-school-bakecheri",
    direction: "Narrativa cinematográfica",
    detail: "Uma experiência editorial que conduz o visitante da primeira impressão à consulta.",
    color: "#ffbd75",
    desktop: "old-school-bakecheri",
    phone: "old-school-bakecheri",
  },
  {
    name: "Barbearia do Guizão",
    niche: "Serviços e beleza",
    place: "São José dos Pinhais · PR",
    href: "/portfolio/barbearia-do-guizao",
    direction: "Atmosfera e personalidade",
    detail: "Uma identidade própria, pensada para apresentar o estilo e facilitar o agendamento.",
    color: "#dba75f",
    desktop: "barbearia-do-guizao",
    phone: "barbearia-do-guizao",
  },
  {
    name: "Pousada Azul Atlântica",
    niche: "Hospedagem e turismo",
    place: "Guarapari · ES",
    href: "/portfolio/pousada-azul-atlantica",
    direction: "Hospitalidade editorial",
    detail: "Apresentação da localização à beira-mar, acomodações e consulta de disponibilidade.",
    color: "#e1c176",
    desktop: "pousada-azul-atlantica",
    phone: "pousada-azul-atlantica",
  },
  {
    name: "Renata Beauty Studio",
    niche: "Estética e beleza",
    place: "São José dos Pinhais · PR",
    href: "/portfolio/renata-beauty",
    direction: "Identidade de beleza",
    detail: "Apresentação de procedimentos, oferta comercial e caminho para agendar.",
    color: "#f984ba",
    desktop: "renata-beauty",
    phone: "renata-beauty",
  },
] as const;

type Props = { requestHref: string; onOpenRequest: (event: MouseEvent<HTMLAnchorElement>) => void };

/** Public page captures from each project's real 0WEB URL. An example is not a claim
 * of client approval, business results or features included in a subscription.
 * The first pair is SSR-visible; subsequent pairs load only when selected. */
export function CampaignPortfolioStudio({ requestHref, onOpenRequest }: Props) {
  const [current, setCurrent] = useState(0);
  const [device, setDevice] = useState<"desktop" | "mobile">("desktop");
  const project = projects[current]!;
  const gosto = project.desktop === "gosto-de-verao";
  const campaignRoot = "/images/site-profissional";
  const desktopSrc = gosto
    ? campaignRoot + "/desktop-640.webp"
    : imageRoot + "/" + project.desktop + "-640.webp";
  const desktopLarge = gosto
    ? campaignRoot + "/desktop.webp"
    : imageRoot + "/" + project.desktop + "-1060.webp";
  const phoneSrc = gosto
    ? campaignRoot + "/mobile.webp"
    : imageRoot + "/" + project.phone + "-390.webp";
  const go = (offset: number) =>
    setCurrent((value) => (value + offset + projects.length) % projects.length);
  return (
    <section
      id="projetos"
      className="sp-project-studio"
      aria-labelledby="sp-project-heading"
      style={{ "--sp-project-accent": project.color } as CSSProperties}
    >
      <div className="sp-project-intro">
        <div>
          <p className="sp-project-kicker">
            <span aria-hidden="true" /> ESTÚDIO 0WEB · PROJETOS REAIS NO AR
          </p>
          <h2 id="sp-project-heading">
            A sua marca merece <em>uma identidade própria.</em>
          </h2>
        </div>
        <div className="sp-project-lead">
          <p>
            Não são modelos de catálogo. Explore páginas públicas criadas pela 0WEB, em negócios e
            estilos diferentes, e veja como a experiência muda de uma tela para outra.
          </p>
          <a href="/portfolio" className="sp-project-text-link">
            Explorar portfólio completo <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div className="sp-project-deck">
        <div className="sp-project-rail" aria-label="Selecionar projeto" role="group">
          {projects.map((item, index) => (
            <button
              key={item.name}
              type="button"
              aria-pressed={current === index}
              onClick={() => setCurrent(index)}
              className="sp-project-choice"
            >
              <span className="sp-project-index" aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>
                <strong>{item.name}</strong>
                <span className="sp-project-niche">{item.niche}</span>
              </span>
              <span className="sp-project-indicator" aria-hidden="true" />
            </button>
          ))}
        </div>
        <div className="sp-project-board">
          <div className="sp-project-metadata">
            <span className="sp-project-status">
              <i /> CAPTURA DA PÁGINA PÚBLICA
            </span>
            <span className="sp-project-pagination" aria-live="polite">
              {String(current + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
            </span>
          </div>
          <div className="sp-project-scene" data-device={device} key={project.name}>
            <div className="sp-project-spectrum" aria-hidden="true" />
            <div className="sp-project-device sp-project-desktop">
              <div className="sp-project-browser" aria-hidden="true">
                <i />
                <i />
                <i />
                <span>0web.com.br{project.href}</span>
              </div>
              <img
                src={desktopSrc}
                srcSet={desktopSrc + " 640w, " + desktopLarge + " 1060w"}
                sizes="(min-width: 1280px) 645px, (min-width: 740px) 55vw, 85vw"
                alt={"Página pública " + project.name + " no computador"}
                width={1060}
                height={679}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
              <div className="sp-project-stand" aria-hidden="true" />
            </div>
            <div className="sp-project-device sp-project-phone">
              <div className="sp-project-notch" aria-hidden="true" />
              <img
                src={phoneSrc}
                alt={"Página pública " + project.name + " no celular"}
                width={390}
                height={844}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
            </div>
          </div>
          <div className="sp-project-controls">
            <div
              className="sp-project-device-switch"
              role="group"
              aria-label="Destacar dispositivo"
            >
              <button
                type="button"
                aria-pressed={device === "desktop"}
                onClick={() => setDevice("desktop")}
              >
                <Monitor size={17} aria-hidden="true" /> Computador
              </button>
              <button
                type="button"
                aria-pressed={device === "mobile"}
                onClick={() => setDevice("mobile")}
              >
                <Smartphone size={17} aria-hidden="true" /> Celular
              </button>
            </div>
            <div className="sp-project-arrows" role="group" aria-label="Navegação dos projetos">
              <button type="button" onClick={() => go(-1)} aria-label="Projeto anterior">
                <ArrowLeft size={19} aria-hidden="true" />
              </button>
              <button type="button" onClick={() => go(1)} aria-label="Próximo projeto">
                <ArrowRight size={19} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="sp-project-caption" aria-live="polite">
        <div>
          <p className="sp-project-kicker">
            {project.direction} · {project.place}
          </p>
          <h3>{project.name}</h3>
          <p>{project.detail}</p>
          <span className="sp-project-disclaimer">
            Projeto autoral 0WEB · recursos e escopo são definidos no diagnóstico.
          </span>
        </div>
        <a
          className="sp-project-visit"
          href={project.href}
          target="_blank"
          rel="noopener noreferrer"
        >
          Abrir site real <ArrowUpRight size={19} aria-hidden="true" />
        </a>
      </div>
      <div className="sp-project-footer">
        <p>Qual experiência combina com o seu negócio? Vamos descobrir juntos.</p>
        <a className="sp-action" href={requestHref} aria-haspopup="dialog" onClick={onOpenRequest}>
          QUERO MEU SITE <ArrowUpRight size={21} aria-hidden="true" />
        </a>
      </div>
      <nav className="sp-project-index-links" aria-label="Acesse os projetos apresentados">
        <span>Explore também:</span>
        <ul>
          {projects.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.name}</a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
