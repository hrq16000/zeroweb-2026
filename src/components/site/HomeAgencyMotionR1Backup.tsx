/**
 * Camada de motion e 3D exclusiva da Home (/).
 *
 * Isolada da /home2 e da /home3: reinterpreta as mesmas mecânicas (linha de
 * progresso, brilho no ponteiro, vitrine em profundidade, faixa de capacidades
 * e parallax) sem importar componentes ou estilos delas.
 * CSS 3D puro — nenhuma dependência nova; conteúdo íntegro sem JS.
 */
import { useEffect, useRef, type ComponentType, type CSSProperties, type ReactNode } from "react";
import "./home-agency-motion-r1-backup.css";

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

type ScrollCompute = (rect: DOMRect, viewportHeight: number) => number;

/** Escreve uma variável CSS ligada à rolagem, sem re-render do React. */
function useScrollVar<T extends HTMLElement>(name: string, compute: ScrollCompute) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node || prefersReducedMotion()) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const value = compute(node.getBoundingClientRect(), window.innerHeight || 1);
      node.style.setProperty(name, value.toFixed(3));
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      node.style.removeProperty(name);
    };
  }, [name, compute]);
  return ref;
}

const pageProgress: ScrollCompute = () =>
  clamp(window.scrollY / Math.max(document.documentElement.scrollHeight - window.innerHeight, 1));
const railOffset: ScrollCompute = (rect, vh) => clamp((vh - rect.top) / (vh + rect.height)) * 520;
const lineFill: ScrollCompute = (rect, vh) => clamp((vh * 0.9 - rect.top) / (vh * 0.5));
const driftOffset: ScrollCompute = (rect, vh) =>
  (0.5 - clamp((vh - rect.top) / (vh + rect.height))) * 90;

/** Linha fina no topo que acompanha a leitura da página. */
export function HomeAgencyPageProgress() {
  const ref = useScrollVar<HTMLDivElement>("--ha-page", pageProgress);
  return (
    <div ref={ref} className="ha-page-progress" aria-hidden="true">
      <span />
    </div>
  );
}

/** Brilho que segue o ponteiro dentro do bloco pai (somente mouse). */
export function HomeAgencyPointerGlow({ color }: { color?: string }) {
  const ref = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const glow = ref.current;
    const host = glow?.parentElement;
    if (!glow || !host) return;
    if (prefersReducedMotion() || !window.matchMedia("(pointer: fine)").matches) return;
    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      glow.style.setProperty("--ha-px", `${(event.clientX - rect.left).toFixed(1)}px`);
      glow.style.setProperty("--ha-py", `${(event.clientY - rect.top).toFixed(1)}px`);
      glow.dataset["haActive"] = "true";
    };
    const onLeave = () => {
      glow.dataset["haActive"] = "false";
    };
    host.addEventListener("pointermove", onMove, { passive: true });
    host.addEventListener("pointerleave", onLeave);
    return () => {
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);
  return (
    <div
      ref={ref}
      className="ha-glow"
      aria-hidden="true"
      style={color ? ({ "--ha-glow-color": color } as CSSProperties) : undefined}
    />
  );
}

type IconType = ComponentType<{ className?: string }>;

/**
 * Cena 3D do topo: o cartão do ecossistema inclina com o ponteiro e com a
 * rolagem, e os quatro pilares orbitam em volta dele em profundidade real.
 */
export function HomeAgencyScene3D({
  icons,
  children,
}: {
  icons: readonly IconType[];
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const scene = ref.current;
    if (!scene) return;
    const host = scene.closest<HTMLElement>("section") ?? scene;
    scene.dataset["haReady"] = "true";

    let observer: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver((entries) => {
        for (const entry of entries)
          scene.dataset["haPaused"] = entry.isIntersecting ? "false" : "true";
      });
      observer.observe(scene);
    }
    if (prefersReducedMotion()) return () => observer?.disconnect();

    const desktop = window.matchMedia("(min-width: 1024px)");
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    let px = 0;
    let py = 0;
    let scrolled = 0;
    let frame = 0;
    const apply = () => {
      frame = 0;
      const baseX = desktop.matches ? 6 : 4;
      const baseY = desktop.matches ? -12 : -7;
      scene.style.setProperty("--ha-rx", `${(baseX - py * 10 + scrolled * 16).toFixed(2)}deg`);
      scene.style.setProperty("--ha-ry", `${(baseY + px * 16 - scrolled * 6).toFixed(2)}deg`);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(apply);
    };
    const onMove = (event: PointerEvent) => {
      const rect = host.getBoundingClientRect();
      px = clamp((event.clientX - rect.left) / Math.max(rect.width, 1)) - 0.5;
      py = clamp((event.clientY - rect.top) / Math.max(rect.height, 1)) - 0.5;
      schedule();
    };
    const onLeave = () => {
      px = 0;
      py = 0;
      schedule();
    };
    const onScroll = () => {
      const rect = host.getBoundingClientRect();
      scrolled = clamp(-rect.top / Math.max(rect.height, 1));
      schedule();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    if (finePointer) {
      host.addEventListener("pointermove", onMove, { passive: true });
      host.addEventListener("pointerleave", onLeave);
    }
    return () => {
      observer?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div ref={ref} className="ha-scene" data-home-agency-scene="3d">
      <div className="ha-orbits" aria-hidden="true">
        <div className="ha-orbit ha-orbit--b" aria-hidden="true">
          <span className="ha-node ha-node--dot" style={{ "--ha-o": "30deg" } as CSSProperties} />
          <span className="ha-node ha-node--dot" style={{ "--ha-o": "210deg" } as CSSProperties} />
        </div>
        <div className="ha-orbit ha-orbit--a" aria-hidden="true">
          {icons.map((Icon, index) => (
            <span
              key={index}
              className="ha-node"
              style={{ "--ha-o": `${(360 / icons.length) * index}deg` } as CSSProperties}
            >
              <Icon className="h-5 w-5" />
            </span>
          ))}
        </div>
      </div>
      <div className="ha-stage">{children}</div>
    </div>
  );
}

/** Faixa de capacidades que desliza conforme a página rola (sem loop). */
export function HomeAgencyRail({ words }: { words: readonly string[] }) {
  const ref = useScrollVar<HTMLDivElement>("--ha-rail", railOffset);
  const repeated = [...words, ...words, ...words];
  return (
    <div ref={ref} className="ha-rail" aria-hidden="true">
      <div className="ha-rail-track">
        {repeated.flatMap((word, index) => [
          <span key={`w-${index}`}>{word}</span>,
          <i key={`s-${index}`}>↗</i>,
        ])}
      </div>
    </div>
  );
}

/** Linha que se preenche enquanto o visitante percorre as etapas. */
export function HomeAgencyProcessLine() {
  const ref = useScrollVar<HTMLDivElement>("--ha-line", lineFill);
  return (
    <div ref={ref} className="ha-process-line" aria-hidden="true">
      <span />
    </div>
  );
}

/** Deslocamento vertical suave ligado à rolagem (parallax decorativo). */
export function HomeAgencyDrift({ className }: { className?: string }) {
  const ref = useScrollVar<HTMLDivElement>("--ha-drift", driftOffset);
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className={`ha-drift ${className ?? ""}`} />
    </div>
  );
}
