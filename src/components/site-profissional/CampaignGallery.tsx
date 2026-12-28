import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Play, Monitor } from "lucide-react";
import "@/styles/site-profissional-gallery.css";

const editorial = "/images/site-profissional/editorial/";
const gallery = "/images/site-profissional/galeria/";
const projects = [
  {
    slug: "pousada-azul-atlantica",
    name: "Pousada Azul Atlântica",
    niche: "Hospedagem",
    city: "Guarapari · ES",
    group: "Turismo",
    image: gallery + "pousada-poster.webp",
  },
  {
    slug: "jkl-decor",
    name: "JKL Decor",
    niche: "Móveis planejados",
    city: "São José dos Pinhais · PR",
    group: "Comércio",
    image: editorial + "jkl-decor-640.webp",
  },
  {
    slug: "tapera-velha",
    name: "Tapera Velha",
    niche: "Restaurante e pizzaria",
    city: "Fazenda Rio Grande · PR",
    group: "Gastronomia",
    image: gallery + "tapera-velha.webp",
  },
  {
    slug: "barbearia-do-guizao",
    name: "Barbearia do Guizão",
    niche: "Barbearia",
    city: "São José dos Pinhais · PR",
    group: "Serviços",
    image: editorial + "barbearia-do-guizao-640.webp",
  },
  {
    slug: "angel-mix-brecho",
    name: "Angel Mix Brechó",
    niche: "Moda circular",
    city: "Curitiba · PR",
    group: "Comércio",
    image: gallery + "angel-mix-brecho.webp",
  },
  {
    slug: "panificadora-doce-coracao-santo-antonio",
    name: "Doce Coração",
    niche: "Panificadora",
    city: "São José dos Pinhais · PR",
    group: "Gastronomia",
    image: gallery + "panificadora-doce-coracao-santo-antonio.webp",
  },
  {
    slug: "renata-beauty",
    name: "Renata Beauty Studio",
    niche: "Estética e beleza",
    city: "São José dos Pinhais · PR",
    group: "Serviços",
    image: editorial + "renata-beauty-640.webp",
  },
  {
    slug: "old-school-bakecheri",
    name: "Old School Bakecheri",
    niche: "Café e gastronomia",
    city: "Curitiba · PR",
    group: "Gastronomia",
    image: editorial + "old-school-bakecheri-640.webp",
  },
  {
    slug: "mikaela-diarista",
    name: "Mikaela Diarista",
    niche: "Limpeza residencial",
    city: "São José dos Pinhais · PR",
    group: "Serviços",
    image: gallery + "mikaela-diarista.webp",
  },
  {
    slug: "gosto-de-verao",
    name: "Gosto de Verão",
    niche: "Sorveteria",
    city: "São José dos Pinhais · PR",
    group: "Gastronomia",
    image: "/images/site-profissional/desktop-640.webp",
  },
  {
    slug: "jk-delicias-gourmet",
    name: "JK Delícias Gourmet",
    niche: "Salgados e doces",
    city: "São José dos Pinhais · PR",
    group: "Gastronomia",
    image: gallery + "jk-delicias-gourmet.webp",
  },
] as const;
const groups = ["Todos", "Gastronomia", "Serviços", "Comércio", "Turismo"] as const;
type Group = (typeof groups)[number];

function GalleryLane({
  items,
  lane,
}: {
  items: ReadonlyArray<(typeof projects)[number]>;
  lane: number;
}) {
  const track = useRef<HTMLDivElement>(null);
  function scroll(direction: -1 | 1) {
    const el = track.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.82, 720);
    el.scrollBy({
      left: step * direction,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "instant"
        : "smooth",
    });
  }
  if (!items.length) return null;
  return (
    <div className="sp-gallery-lane">
      <div className="sp-gallery-lane-head">
        <span>VITRINE {String(lane).padStart(2, "0")}</span>
        <div className="sp-gallery-nav">
          <button type="button" aria-label={`Voltar na vitrine ${lane}`} onClick={() => scroll(-1)}>
            <ArrowLeft size={19} />
          </button>
          <button type="button" aria-label={`Avançar na vitrine ${lane}`} onClick={() => scroll(1)}>
            <ArrowRight size={19} />
          </button>
        </div>
      </div>
      <div
        className="sp-gallery-track"
        ref={track}
        tabIndex={0}
        role="region"
        aria-label={`Projetos da vitrine ${lane}`}
      >
        {items.map((item) => (
          <a key={item.slug} className="sp-gallery-card" href={`/portfolio/${item.slug}`}>
            <div className="sp-gallery-thumb">
              <img
                src={item.image}
                alt={`Captura de tela do site ${item.name}`}
                width={640}
                height={400}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
              <span className="sp-gallery-visit" aria-hidden="true">
                <ArrowUpRight size={19} />
              </span>
            </div>
            <div className="sp-gallery-card-copy">
              <span>
                {item.niche} · {item.city}
              </span>
              <strong>{item.name}</strong>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

export function CampaignGallery() {
  const [group, setGroup] = useState<Group>("Todos");
  const [playing, setPlaying] = useState(false);
  const filtered = group === "Todos" ? projects : projects.filter((p) => p.group === group);
  const split = group === "Todos" ? 6 : filtered.length;
  return (
    <section className="sp-gallery" id="galeria" aria-labelledby="sp-gallery-title">
      <div className="sp-gallery-heading">
        <div>
          <span className="sp-gallery-kicker">
            <Monitor size={17} /> PORTFÓLIO VIVO · 0WEB
          </span>
          <h2 id="sp-gallery-title">
            Seu negócio merece <em>uma vitrine própria.</em>
          </h2>
        </div>
        <p>
          Explore páginas reais, com atmosferas diferentes para negócios diferentes. Toque em uma
          imagem para abrir o projeto inteiro.
        </p>
      </div>
      <div className="sp-gallery-film">
        <div className="sp-gallery-screen">
          {playing ? (
            <video
              controls
              autoPlay
              muted
              playsInline
              preload="metadata"
              poster={gallery + "pousada-poster.webp"}
              aria-label="Navegação pela Pousada Azul Atlântica, vídeo demonstrativo sem áudio"
            >
              <source src={gallery + "pousada-navegacao.webm"} type="video/webm" />
              <source src={gallery + "pousada-navegacao.mp4"} type="video/mp4" />
              Seu navegador não suporta reprodução de vídeo.{" "}
              <a href="/portfolio/pousada-azul-atlantica">Abra o projeto.</a>
            </video>
          ) : (
            <button
              className="sp-gallery-play"
              type="button"
              onClick={() => setPlaying(true)}
              aria-label="00:09 · Demonstração sem áudio. Assistir à navegação da Pousada Azul Atlântica"
            >
              <img
                src={gallery + "pousada-poster.webp"}
                alt="Página inicial da Pousada Azul Atlântica com vista para o mar"
                width={800}
                height={500}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
              <span className="sp-gallery-play-icon">
                <Play size={30} fill="currentColor" />
              </span>
              <span className="sp-gallery-duration">00:09 · DEMONSTRAÇÃO SEM ÁUDIO</span>
            </button>
          )}
        </div>
        <div className="sp-gallery-film-copy">
          <span>EDIÇÃO 01 / HOSPEDAGEM</span>
          <h3>
            Uma página que você <em>pode explorar.</em>
          </h3>
          <p>
            O vídeo percorre a página real da Pousada Azul Atlântica: da entrada à apresentação das
            experiências e instalações. Não é uma simulação de resultado comercial.
          </p>
          <a className="sp-gallery-direct" href="/portfolio/pousada-azul-atlantica">
            Abrir o projeto completo <ArrowUpRight size={17} />
          </a>
          <div className="sp-gallery-film-meta">
            <b>9s</b>
            <span>
              Captura de navegação real
              <br />
              Guarapari · Espírito Santo
            </span>
          </div>
        </div>
      </div>
      <div className="sp-gallery-filter" role="group" aria-label="Filtrar projetos por segmento">
        {groups.map((g) => (
          <button key={g} type="button" aria-pressed={g === group} onClick={() => setGroup(g)}>
            {g}
          </button>
        ))}
        <span role="status" aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "projeto" : "projetos"}
        </span>
      </div>
      <GalleryLane key={group + "-1"} items={filtered.slice(0, split)} lane={1} />
      <GalleryLane key={group + "-2"} items={filtered.slice(split)} lane={2} />
      <div className="sp-gallery-end">
        <p>
          Exemplos de páginas da 0WEB, não modelos repetidos. Cada projeto tem sua própria
          identidade, conteúdo e chamada comercial.
        </p>
        <a href="/portfolio">
          Ver todo o portfólio <ArrowUpRight size={18} />
        </a>
      </div>
    </section>
  );
}

/** Editorial illustration of the delivery journey, not a status tracker. */
export function CampaignCreationScene({ step }: { step: number }) {
  return (
    <div className={`sp-build-visual sp-build-step-${step + 1}`} aria-hidden="true">
      <div className="sp-build-window">
        <div className="sp-build-window-bar">
          <i />
          <i />
          <i />
          <span>{["BRIEFING", "PRÉVIA", "REVISÃO", "PUBLICAÇÃO"][step]}</span>
        </div>
        {step === 0 ? (
          <div className="sp-build-form">
            <div>
              <span>Seu negócio</span>
              <b />
            </div>
            <div>
              <span>Seu objetivo</span>
              <b />
            </div>
            <div>
              <span>Sua cidade</span>
              <b />
            </div>
            <div className="sp-build-form-action">DIAGNÓSTICO</div>
          </div>
        ) : (
          <img
            src={editorial + "jkl-decor-640.webp"}
            alt=""
            width={640}
            height={410}
            loading="lazy"
            decoding="async"
            fetchPriority="low"
          />
        )}
      </div>
      {step === 1 && <span className="sp-build-badge">PRÉVIA · ATÉ 2 DIAS*</span>}
      {step === 2 && <span className="sp-build-badge">VOCÊ AVALIA PRIMEIRO</span>}
      {step === 3 && <span className="sp-build-badge">EXEMPLO REAL · NO AR</span>}
    </div>
  );
}
