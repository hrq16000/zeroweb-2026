import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowRight, ArrowUpRight, LayoutGrid, Pause, Play, Square } from "lucide-react";
import { carryCampaign } from "@/lib/site-profissional/segment-portal";
import type { CampaignSearch } from "@/lib/site-config";
import { experiences, number } from "./catalog";
import { SegmentScene } from "./Scenes";
import "./showcase.css";

const columns = [
  [2, 0, 3],
  [1, 4, 5],
];
const duration = 5600;

function Gallery({ search }: { search: CampaignSearch }) {
  return (
    <>
      <svg className="waves" viewBox="0 0 1100 450" aria-hidden="true" preserveAspectRatio="none">
        {Array.from({ length: 15 }, (_, i) => (
          <path
            key={i}
            d={
              "M -80 " +
              (316 + i * 6) +
              " Q 210 " +
              (442 - i * 6) +
              " 455 " +
              (225 + i * 6) +
              " T 1120 " +
              (180 - i * 10)
            }
            fill="none"
            stroke="#58e8ff"
            opacity={0.4 - i * 0.017}
            strokeDasharray="1.5 6"
          />
        ))}
      </svg>
      <div className="lead enter">
        <div className="eyebrow">
          <b />
          Sites por segmento &nbsp; / &nbsp; 06 experiências
        </div>
        <div className="sceneTitle">
          Seu negócio
          <br />
          <em>em movimento.</em>
        </div>
        <p>Escolha um segmento e experimente o site como seu cliente faria.</p>
        <a className="cta" href="#segmentos-title">
          Explorar os sites <ArrowRight />
        </a>
      </div>
      <div className="wall" aria-hidden="true">
        {columns.map((ids, c) => (
          <div key={c}>
            {[...ids, ...ids, ...ids].map((i, j) => {
              const entry = experiences[i];
              return (
                <a
                  key={j}
                  href={carryCampaign("/sites/" + entry.slug, search)}
                  className="tile"
                  data-id={i + 1}
                  tabIndex={-1}
                >
                  <img src={"/images/" + entry.cover} alt="" decoding="async" />
                  <small>
                    {number(i)} <ArrowUpRight aria-hidden="true" />
                  </small>
                  <span>{entry.label}</span>
                </a>
              );
            })}
          </div>
        ))}
      </div>
    </>
  );
}

export function SegmentShowcase({ slug, search }: { slug?: string; search: CampaignSearch }) {
  const route = experiences.find((item) => item.slug === slug);
  const [slide, setSlide] = useState<number | null>(null);
  const [playing, setPlaying] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [ready, setReady] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const entry = route ?? (slide === null ? undefined : experiences[slide]);
  const animate = visible && !paused;
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    function preference() {
      setPaused(media.matches);
      if (media.matches) setPlaying(false);
    }
    preference();
    setReady(true);
    media.addEventListener("change", preference);
    let inView = true;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([item]) => {
      inView = item.isIntersecting;
      update();
    });
    observer.observe(root.current!);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      media.removeEventListener("change", preference);
    };
  }, []);
  useEffect(() => {
    if (!playing || slide === null || !animate) return;
    const timer = setTimeout(() => {
      if (slide === experiences.length - 1) {
        setSlide(null);
        setPlaying(false);
      } else setSlide(slide + 1);
    }, duration);
    return () => clearTimeout(timer);
  }, [slide, animate, playing]);
  function exit() {
    setSlide(null);
    setPlaying(false);
  }
  function toggleTour() {
    if (playing) {
      setPlaying(false);
      return;
    }
    setSlide(slide ?? 0);
    setPaused(false);
    setPlaying(true);
  }
  if (slug && !route) return null;
  return (
    <div
      className="sites-showcase"
      ref={root}
      data-running={animate}
      data-ready={ready}
      data-guided={playing}
      style={{ "--duration": duration + "ms" } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "Escape" && !route) exit();
      }}
    >
      <div className="show-tools">
        {route ? (
          <a href={carryCampaign("/sites", search)}>
            <LayoutGrid />
            Todos os segmentos
          </a>
        ) : slide !== null ? (
          <button type="button" onClick={exit}>
            <LayoutGrid />
            Visão geral
          </button>
        ) : (
          <a href="#segmentos-title">
            <LayoutGrid />
            Ver os 9 segmentos
          </a>
        )}
        <span className="spacer" />
        {route && (
          <a className="solutions-link" href="#solucoes-do-segmento">
            Ver soluções <ArrowRight />
          </a>
        )}
        <button
          className="motion-control"
          type="button"
          aria-label={paused ? "Ativar movimento" : "Pausar movimento"}
          onClick={() => {
            setPaused(!paused);
            if (!paused) setPlaying(false);
          }}
        >
          {paused ? <Play /> : <Pause />}
        </button>
        {!route && (
          <button className="tour-control" type="button" onClick={toggleTour}>
            {playing ? (
              <>
                <Square />
                Parar tour
              </>
            ) : (
              <>
                <Play />
                {slide !== null ? "Continuar" : "Ver tour"}
              </>
            )}
          </button>
        )}
      </div>
      <div className="screen">
        <div
          key={entry?.slug ?? "intro"}
          className={"scene " + (entry?.slug ?? "intro")}
          role="group"
          aria-label={entry?.label ?? "Vitrine interativa"}
        >
          {entry ? (
            <>
              <SegmentScene
                slug={entry.slug}
                animate={animate}
                guided={playing}
                onAction={() => setPlaying(false)}
              />
              <a
                href={carryCampaign(
                  route ? "/portfolio/" + entry.project : "/sites/" + entry.slug,
                  search,
                )}
                className="example"
              >
                {route
                  ? entry.slug === "imobiliarias"
                    ? "Ver projeto de interiores"
                    : "Ver projeto no portfólio"
                  : "Ver " + entry.label}{" "}
                <ArrowUpRight />
              </a>
            </>
          ) : (
            <Gallery search={search} />
          )}
        </div>
      </div>
      <nav className="segments" aria-label="Páginas com experiências interativas">
        {experiences.map((item, i) => (
          <a
            href={carryCampaign("/sites/" + item.slug, search)}
            key={item.slug}
            aria-current={route === item ? "page" : entry === item ? "step" : undefined}
          >
            <small>{number(i)}</small>
            {item.label}
          </a>
        ))}
      </nav>
    </div>
  );
}
