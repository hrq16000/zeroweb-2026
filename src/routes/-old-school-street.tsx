import { useEffect, useRef, useState, type KeyboardEvent } from "react";

const chapters = [
  { title: "A rua.", code: "01 / ASFALTO", copy: "A Sílvio Colle passa em frente ao Parque Bacacheri. É aqui que começa o trajeto." },
  { title: "A esquina.", code: "02 / BAIRRO", copy: "O verde do parque fica de um lado. Do outro, o endereço da próxima parada: número 92." },
  { title: "A garagem.", code: "03 / DESTINO", copy: "No Old School, a parada é pra café, pães e um recado de encomenda direto pro balcão." },
] as const;

export function OldSchoolStreet() {
  const viewport = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  useEffect(() => {
    const view = viewport.current;
    const art = stage.current;
    if (!view || !art) return;
    const shots = [...view.querySelectorAll<HTMLElement>(".os-street-shot")];
    let frame = 0;
    function paint() {
      if (!view || !art) return;
      frame = 0;
      const position = Math.max(0, Math.min(2, view.scrollLeft / Math.max(1, view.clientWidth)));
      art.style.setProperty("--travel", position.toFixed(4));
      art.style.setProperty("--corner", Math.max(0, Math.min(1, (position - 0.12) * 1.4)).toFixed(4));
      art.style.setProperty("--facade", Math.max(0, Math.min(1, (position - 1.02) * 1.35)).toFixed(4));
      shots.forEach((shot, index) => {
        const reveal = Math.max(0, 1 - Math.abs(index - position));
        shot.style.setProperty("--ink-reveal", reveal.toFixed(4));
      });
      setActive(Math.round(position));
    }
    function schedule() { if (!frame) frame = requestAnimationFrame(paint); }
    const observer = new ResizeObserver(schedule);
    observer.observe(view);
    view.addEventListener("scroll", schedule, { passive: true });
    paint();
    return () => { view.removeEventListener("scroll", schedule); observer.disconnect(); cancelAnimationFrame(frame); };
  }, []);

  function go(index: number) {
    const view = viewport.current;
    if (!view) return;
    const stop = Math.max(0, Math.min(chapters.length - 1, index));
    view.scrollTo({ left: stop * view.clientWidth, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  }

  function keys(event: KeyboardEvent<HTMLDivElement>) {
    if (event.target !== event.currentTarget) return;
    const stops: Partial<Record<string, number>> = { ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: chapters.length - 1 };
    const index = stops[event.key];
    if (index === undefined) return;
    event.preventDefault();
    go(index);
  }

  return <section id="os-rua" className="os-street" aria-labelledby="os-street-title">
    <div className="os-street-head">
      <div><p className="os-label">BACACHERI · RUA SÍLVIO COLLE</p><h2 id="os-street-title">Até o nº 92.</h2></div>
      <p id="os-street-help">Deslize pro lado ou use as setas. <span aria-hidden="true">⟶</span></p>
    </div>
    <div className="os-street-screen">
      <div className="os-world" ref={stage} aria-hidden="true">
        <div className="os-world-sky"/><div className="os-world-hills"/>
        <div className="os-world-floor">
          <div className="os-world-road"/><div className="os-world-curb"/>
        </div>
        <div className="os-world-parks"><i/><i/><i/><i/><i/></div>
        <div className="os-world-corner"><i/><b>PARQUE<br/>BACACHERI</b></div>
        <div className="os-world-building">
          <div className="os-world-side"/><div className="os-world-roof"/>
          <div className="os-world-wall"><span>OLD SCHOOL</span><div className="os-world-bay"/><b>92</b></div>
          <div className="os-world-awning"/>
        </div>
        <div className="os-world-poles"><i/><i/><i/><i/></div>
        <div className="os-world-grain"/>
      </div>
      <div className="os-street-track" ref={viewport} tabIndex={0} role="region" aria-label="Percurso horizontal até o café" aria-describedby="os-street-help" onKeyDown={keys}>
        {chapters.map((chapter, index) => <article className="os-street-shot" key={chapter.code} aria-labelledby={"os-shot-" + index}>
          <p className="os-label">{chapter.code}</p><h3 id={"os-shot-" + index}>{chapter.title}</h3><p>{chapter.copy}</p>
          {index === 2 && <a href="#os-encomenda">Ir pra encomenda ↘</a>}
        </article>)}
      </div>
    </div>
    <div className="os-street-controls">
      <button type="button" aria-label="Voltar um trecho" aria-disabled={active === 0} onClick={() => go(active - 1)}>←</button>
      <div aria-label="Trechos do percurso" role="group">
        {chapters.map((chapter, index) => <button type="button" key={chapter.code} aria-label={String(index + 1).padStart(2, "0") + " · " + chapter.title} aria-current={index === active ? "step" : undefined} onClick={() => go(index)}>{String(index + 1).padStart(2, "0")}</button>)}
      </div>
      <button type="button" aria-label="Avançar um trecho" aria-disabled={active === chapters.length - 1} onClick={() => go(active + 1)}>→</button>
    </div>
    <p className="os-street-credit">Cenografia inspirada no bairro. Não reproduz a fachada real.</p>
  </section>;
}
