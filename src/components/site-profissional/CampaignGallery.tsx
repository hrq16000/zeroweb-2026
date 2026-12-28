import { useEffect, useRef, useState, type CSSProperties } from "react";
import { flushSync } from "react-dom";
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

const filmScenes = [
  { time: 0, name: "Entrada", detail: "Primeira impressão", image: "pousada-scene-0.webp" },
  { time: 3, name: "Acomodações", detail: "Detalhes que aproximam", image: "pousada-scene-3.webp" },
  { time: 6, name: "Galeria", detail: "Conheça o lugar", image: "pousada-scene-6.webp" },
] as const;

type FilmState = "idle" | "loading" | "playing" | "paused" | "blocked" | "error" | "ended";

function CampaignFilmPlayer() {
  const video = useRef<HTMLVideoElement>(null);
  const pendingSeek = useRef<number | null>(null);
  const playAttempt = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [filmState, setFilmState] = useState<FilmState>("idle");
  const [activeScene, setActiveScene] = useState(0);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (filmState !== "loading") return;
    const timeout = window.setTimeout(() => {
      setFilmState((current) => (current === "loading" ? "blocked" : current));
    }, 8000);
    return () => window.clearTimeout(timeout);
  }, [filmState]);

  function playCurrent() {
    const media = video.current;
    if (!media) return;
    const attempt = ++playAttempt.current;
    media.muted = true;
    setFilmState("loading");
    // Call play() from the actual tap/keyboard gesture. Autoplay alone may be
    // rejected by a browser, even when the media successfully loads.
    void media.play().catch(() => {
      if (playAttempt.current !== attempt || video.current !== media) return;
      setFilmState(media.error ? "error" : "blocked");
    });
  }

  function startAt(scene: number) {
    const time = filmScenes[scene].time;
    pendingSeek.current = time;
    setActiveScene(scene);
    setElapsed(time);
    if (!playing) {
      // Mount the source only on request, but synchronously within activation.
      flushSync(() => setPlaying(true));
    }
    const media = video.current;
    if (!media) return;
    if (media.error) media.load();
    if (media.readyState >= 1) {
      media.currentTime = time;
      pendingSeek.current = null;
    }
    playCurrent();
  }

  function retry() {
    const media = video.current;
    if (!media) return;
    if (media.error || filmState === "error" || (filmState === "blocked" && media.readyState < 2)) {
      pendingSeek.current = Math.min(elapsed, filmScenes[2].time);
      media.load();
    }
    if (media.ended) {
      media.currentTime = 0;
      setActiveScene(0);
      setElapsed(0);
    }
    playCurrent();
  }

  function syncTime(media: HTMLVideoElement) {
    const seconds = Math.min(9, Math.floor(media.currentTime));
    setElapsed(seconds);
    setActiveScene(Math.min(2, Math.floor(seconds / 3)));
  }

  return (
    <>
      <div className="sp-gallery-film" data-film-state={filmState} data-active-scene={activeScene}>
        <div className="sp-gallery-screen">
          {playing ? (
            <video
              ref={video}
              controls
              muted
              playsInline
              preload="metadata"
              poster={gallery + "pousada-poster.webp"}
              aria-label="Navegação pela Pousada Azul Atlântica, vídeo demonstrativo sem áudio"
              onLoadedMetadata={(event) => {
                if (pendingSeek.current !== null) {
                  event.currentTarget.currentTime = pendingSeek.current;
                  pendingSeek.current = null;
                }
              }}
              onTimeUpdate={(event) => syncTime(event.currentTarget)}
              onPlaying={() => setFilmState("playing")}
              onWaiting={() => setFilmState("loading")}
              onPause={(event) => {
                if (!event.currentTarget.ended && !event.currentTarget.error) {
                  setFilmState("paused");
                }
              }}
              onEnded={() => setFilmState("ended")}
              onError={() => setFilmState("error")}
            >
              <source src={gallery + "pousada-navegacao.webm"} type="video/webm" />
              <source
                src={gallery + "pousada-navegacao.mp4"}
                type="video/mp4"
                onError={() => setFilmState("error")}
              />
              Seu navegador não suporta reprodução de vídeo.{" "}
              <a href="/portfolio/pousada-azul-atlantica">Abra o projeto.</a>
            </video>
          ) : (
            <button
              className="sp-gallery-play"
              type="button"
              onClick={() => startAt(0)}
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
        <div className="sp-film-story" aria-label="Escolher uma cena do vídeo">
          <div className="sp-film-story-top">
            <span>03 CENAS / UM SITE REAL</span>
            <span aria-hidden="true">00:0{elapsed} / 00:09</span>
          </div>
          <div className="sp-film-progress" aria-hidden="true">
            <span style={{ "--sp-film-progress": elapsed / 9 } as CSSProperties} />
          </div>
          <div className="sp-film-scenes" role="group" aria-label="Capítulos da demonstração">
            {filmScenes.map((scene, index) => (
              <button
                className="sp-film-scene"
                key={scene.time}
                type="button"
                aria-pressed={playing && activeScene === index}
                aria-label={`Reproduzir cena ${index + 1}: ${scene.name}, aos ${scene.time} segundos`}
                onClick={() => startAt(index)}
              >
                <span className="sp-film-scene-image">
                  <img
                    src={gallery + scene.image}
                    alt=""
                    width={320}
                    height={200}
                    loading="lazy"
                    decoding="async"
                    fetchPriority="low"
                  />
                  <span>00:0{scene.time}</span>
                  <Play size={17} fill="currentColor" aria-hidden="true" />
                </span>
                <span className="sp-film-scene-caption">
                  <strong>{scene.name}</strong>
                  <small>{scene.detail}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
        <div className="sp-gallery-film-copy">
          <span>EDIÇÃO 01 / HOSPEDAGEM</span>
          <h3>
            Uma página que você <em>pode explorar.</em>
          </h3>
          <p>
            O vídeo percorre a página real da Pousada Azul Atlântica: da entrada às acomodações e à
            galeria. Escolha uma cena ou assista ao filme inteiro.
          </p>
          <div className="sp-film-status" role="status">
            {filmState === "idle" && "Assista quando quiser. Sem áudio."}
            {filmState === "loading" && "Carregando a demonstração…"}
            {filmState === "playing" && "Em reprodução."}
            {filmState === "paused" && "Demonstração pausada."}
            {filmState === "blocked" && "Toque em reproduzir para continuar."}
            {filmState === "error" && "Não foi possível tocar o vídeo neste navegador."}
            {filmState === "ended" && "Fim da demonstração. Você pode rever qualquer cena."}
          </div>
          {(filmState === "blocked" ||
            filmState === "paused" ||
            filmState === "error" ||
            filmState === "ended") && (
            <button className="sp-film-retry" type="button" onClick={retry}>
              <Play size={15} fill="currentColor" aria-hidden="true" />
              {filmState === "ended"
                ? "Rever filme"
                : filmState === "error"
                  ? "Tentar novamente"
                  : "Reproduzir vídeo"}
            </button>
          )}
          <a className="sp-gallery-direct" href="/portfolio/pousada-azul-atlantica">
            Abrir o projeto completo <ArrowUpRight size={17} />
          </a>
          <a
            className="sp-film-video-link"
            href={gallery + "pousada-navegacao.mp4"}
            target="_blank"
            rel="noopener noreferrer"
          >
            Abrir vídeo MP4 em outra aba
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
    </>
  );
}

export function CampaignGallery() {
  const [group, setGroup] = useState<Group>("Todos");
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
      <CampaignFilmPlayer />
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
