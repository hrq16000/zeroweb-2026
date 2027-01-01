import { useEffect, useRef, useState, type CSSProperties, type MouseEvent } from "react";
import "./site-creation-experience.css";
import { SiteCreationFunnel, SiteCreationFunnelCTA } from "./SiteCreationFunnel";

/* Fidelidade R1 à Proposta A aprovada (protótipo R4): composição, paleta,
   texturas, hierarquia, recomendador, famílias, vitrine, comparador,
   assinaturas, editorial, FAQ e CTA final. Destinos reais da rota:
   diagnóstico no funil institucional; mensal/anual em /site-profissional
   e /site-90-por-ano (ofertas distintas); projetos em /portfolio/<slug>.
   R2: o conceito A é editorial, sem preço avulso/compra direta no hero. */

const root = "/images/site-profissional/editorial/";

type IntroProps = { title: string };

export function SiteCreationExperience({ title }: IntroProps) {
  return (
    <section className="sce-hero" aria-labelledby="sce-title">
      <div className="sce-hero-inner">
        <div className="sce-hero-copy">
          <p className="sce-kicker"><span aria-hidden="true" /> {title}</p>
          <h1 id="sce-title" className="sce-manifesto">Seu negócio, <em>aceso</em> na cidade inteira.</h1>
          <p className="sce-summary">Site, conteúdo, Google, campanhas e atendimento trabalhando como uma coisa só — para pequenas empresas, MEIs e negócios locais serem encontrados, entendidos e chamados.</p>
          <div className="sce-actions">
            <a className="sce-button" href="#sce-necessidade">Descobrir por onde começar <span aria-hidden="true">↗</span></a>
            <SiteCreationFunnelCTA entry="hero" need="credibilidade" className="sce-button sce-button-secondary">Pedir prévia grátis</SiteCreationFunnelCTA>
          </div>
          <p className="sce-hero-note"><strong>Comece por uma solução.</strong> Amplie quando o negócio pedir — sem contratar tudo de uma vez.</p>
        </div>
        <figure className="sce-film">
          <span className="sce-badge-real">PROJETO REAL · NO AR</span>
          <div className="sce-film-main">
            <img src={root + "jkl-decor-640.webp"} srcSet={root + "jkl-decor-640.webp 640w, " + root + "jkl-decor-1060.webp 1060w"} sizes="(max-width: 820px) 92vw, 42vw" alt="Captura pública do site JKL Decor em computador" width={640} height={410} decoding="async" fetchPriority="high" />
            <figcaption><span><strong>JKL Decor</strong> · móveis planejados</span><span>São José dos Pinhais · PR</span></figcaption>
          </div>
          <div className="sce-film-phone">
            <img src={root + "jkl-decor-260.webp"} srcSet={root + "jkl-decor-260.webp 260w, " + root + "jkl-decor-390.webp 390w"} sizes="(max-width: 820px) 30vw, 15vw" alt="Captura pública do site JKL Decor em celular" width={260} height={563} decoding="async" />
          </div>
        </figure>
      </div>
      <div className="sce-marquee" aria-hidden="true">
        <div className="sce-marquee-track">
          {[0, 1].map(copy => (
            <span key={copy} className="sce-marquee-copy">
              {["Site profissional", "Conteúdo e redes", "Google e campanhas", "Atendimento organizado", "Prévia antes de pagar", "Curitiba · SJP · Brasil online"].map(w => (
                <span key={w}>{w} <b>◆</b></span>
              ))}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const needs = [
  { key: "invisivel", label: "“Ninguém me encontra”", small: "Não apareço quando procuram o que eu faço", title: "Google e campanhas + site que a busca lê", text: "Quem procura seu serviço na sua cidade precisa encontrar uma página clara — não um perfil perdido.", list: ["Site com serviço + cidade nos títulos e textos", "Presença no Google organizada", "Campanhas para quem já procura"], cta: "Conhecer SEO e busca", href: "/servicos/seo" },
  { key: "credibilidade", label: "“Pareço menor do que sou”", small: "Só tenho rede social e indicação", title: "Site profissional com identidade própria", text: "Um endereço seu, com serviços, fotos e próximo passo — a prova de que o negócio é sério.", list: ["Prévia gratuita antes de pagar", "R$ 99,99/mês, só se aprovar", "Condições de domínio na oferta mensal"], cta: "Pedir minha prévia grátis", href: "/site-profissional" },
  { key: "parado", label: "“Meu perfil está parado”", small: "Sem constância de conteúdo e presença", title: "Conteúdo e redes com constância", text: "Marca presente entre uma busca e outra, sem você virar refém do feed.", list: ["Conteúdo com a cara do negócio", "Presença contínua, não só campanha", "Site como base de tudo"], cta: "Conhecer gestão de conteúdo", href: "/servicos/gestao-redes-sociais" },
  { key: "contato", label: "“Perco contato no caminho”", small: "Chamam, mas a conversa não vira pedido", title: "Atendimento e automação organizados", text: "O contato chega com contexto e não morre no caminho até virar pedido.", list: ["Cadastro que registra objetivo e cidade", "Conversa já organizada", "Orientação para organizar os pedidos"], cta: "Organizar meus contatos", href: "/servicos/automacao-com-ia" },
] as const;

const families = [
  { cls: "sce-fam-1", big: "site", title: "Site profissional", text: "Apresenta o que sua empresa faz, onde atende e por onde começar. Na oferta mensal, veja a prévia antes de pagar.", action: "Começar pela necessidade", href: "#sce-necessidade" },
  { cls: "sce-fam-2", big: "feed", title: "Conteúdo e redes", text: "Mantém sua marca presente e viva entre uma busca e outra, com a cara do seu negócio.", action: "Começar pela necessidade", href: "#sce-necessidade" },
  { cls: "sce-fam-3", big: "busca", title: "Google e campanhas", text: "Ajuda quem já procura o que você vende a encontrar você — na sua cidade, no seu segmento.", action: "Começar pela necessidade", href: "#sce-necessidade" },
  { cls: "sce-fam-4", big: "olá", title: "Atendimento e automação", text: "Organiza o próximo contato para nenhuma conversa boa morrer no caminho.", action: "Começar pela necessidade", href: "#sce-necessidade" },
] as const;

const projects = [
  { slug: "jkl-decor", name: "JKL Decor", seg: "casa", segLabel: "Casa · móveis planejados", city: "São José dos Pinhais · PR", focus: "Ambientes, materiais e pedido de orçamento", image: "jkl-decor" },
  { slug: "barbearia-do-guizao", name: "Barbearia do Guizão", seg: "beleza", segLabel: "Beleza e serviços", city: "Paraná", focus: "Identidade, estilo e apresentação dos serviços", image: "barbearia-do-guizao" },
  { slug: "old-school-bakecheri", name: "Old School Bakecheri", seg: "alimentacao", segLabel: "Alimentação · confeitaria", city: "Paraná", focus: "Identidade, história, localização e próximo passo", image: "old-school-bakecheri" },
  { slug: "pousada-azul-atlantica", name: "Pousada Azul Atlântica", seg: "hospedagem", segLabel: "Hospedagem", city: "Guarapari · ES", focus: "Acomodações, galeria e consulta de disponibilidade", image: "pousada-azul-atlantica" },
  { slug: "gosto-de-verao", name: "Gosto de Verão", seg: "alimentacao", segLabel: "Alimentação · sorveteria", city: "Paraná", focus: "Experiência de sabores e localização", image: "gosto-de-verao" },
  { slug: "alarmam", name: "ALARMAM", seg: "seguranca", segLabel: "Segurança · monitoramento", city: "Paraná", focus: "Apresentação de serviços e soluções de monitoramento", image: "alarmam" },
] as const;

const filters = [
  { key: "todos", label: "Todos" },
  { key: "alimentacao", label: "Alimentação" },
  { key: "beleza", label: "Beleza e serviços" },
  { key: "casa", label: "Casa e construção" },
  { key: "hospedagem", label: "Hospedagem" },
  { key: "seguranca", label: "Segurança" },
] as const;

function GrassCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const controls = useRef<{ cut: () => void; restore: () => void } | null>(null);
  const [message, setMessage] = useState("Passe o ponteiro ou toque para cortar; restaure quando quiser.");
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0, width = 0, height = 0, last = 0;
    let visible = false;
    let previous: { x: number; y: number } | null = null;
    const blades: { x: number; y: number; h: number; lean: number; phase: number; shade: string; cut: number }[] = [];
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; last = 0; };
    const paint = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const ground = ctx.createLinearGradient(0, 0, 0, height);
      ground.addColorStop(0, "#345d2e"); ground.addColorStop(.45, "#193d22"); ground.addColorStop(1, "#0a291a");
      ctx.fillStyle = ground; ctx.fillRect(0, 0, width, height);
      for (const b of blades) {
        const h = b.h * (1 - b.cut * .76);
        const sway = motion.matches ? 0 : Math.sin(time / 1100 + b.phase) * h * .055;
        const tip = b.x + b.lean * h + sway;
        const w = Math.max(1.1, h * .075);
        ctx.fillStyle = b.shade;
        ctx.beginPath();
        ctx.moveTo(b.x - w, b.y);
        ctx.quadraticCurveTo(b.x + b.lean * h * .18 - w, b.y - h * .6, tip, b.y - h);
        ctx.quadraticCurveTo(b.x + b.lean * h * .5 + w, b.y - h * .42, b.x + w, b.y);
        ctx.fill();
      }
      const vignette = ctx.createLinearGradient(0, 0, 0, height);
      vignette.addColorStop(0, "rgba(254,229,147,.18)"); vignette.addColorStop(.6, "rgba(0,0,0,0)"); vignette.addColorStop(1, "rgba(0,18,10,.23)");
      ctx.fillStyle = vignette; ctx.fillRect(0, 0, width, height);
    };
    const frame = (time: number) => {
      raf = 0;
      if (!visible || document.hidden || motion.matches) return;
      if (!last || time - last >= 50) {
        const elapsed = last ? Math.min(100, time - last) : 0;
        for (const b of blades) b.cut = Math.max(0, b.cut - elapsed / 15000);
        paint(time); last = time;
      }
      raf = requestAnimationFrame(frame);
    };
    const reconcile = () => {
      stop();
      if (!visible || document.hidden || !width) return;
      paint(0);
      if (!motion.matches) raf = requestAnimationFrame(frame);
    };
    const resize = () => {
      width = canvas.clientWidth; height = canvas.clientHeight;
      if (!width || !height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      blades.length = 0;
      // Deterministic depth, shape and light; no layout or allocation on hydration.
      let seed = 826243;
      const random = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
      const count = Math.min(1000, Math.max(420, Math.round(width * 2.6)));
      for (let i = 0; i < count; i++) {
        const depth = random();
        blades.push({ x: random() * width, y: height * (.24 + depth * .8), h: (14 + 45 * depth) * (.6 + random() * .8), lean: (random() - .5) * .65, phase: random() * 6.28, shade: `hsl(${89 + random() * 42} ${34 + random() * 35}% ${21 + random() * 31}%)`, cut: 0 });
      }
      blades.sort((a, b) => a.y - b.y);
      reconcile();
    };
    const cutPath = (from: { x: number; y: number }, to: { x: number; y: number }, radius: number) => {
      const dx = to.x - from.x, dy = to.y - from.y, length = dx * dx + dy * dy;
      for (const b of blades) {
        const bx = b.x, by = b.y - b.h * .48;
        const t = length ? Math.max(0, Math.min(1, ((bx - from.x) * dx + (by - from.y) * dy) / length)) : 0;
        const distance = Math.hypot(bx - from.x - t * dx, by - from.y - t * dy);
        if (distance < radius) b.cut = Math.max(b.cut, Math.min(1, (1 - distance / radius) * 1.7));
      }
      if (visible && motion.matches) paint(0);
    };
    const onMove = (e: PointerEvent) => {
      if (!visible || !width || (e.pointerType !== "mouse" && !e.buttons)) return;
      const r = canvas.getBoundingClientRect();
      const point = { x: e.clientX - r.left, y: e.clientY - r.top };
      cutPath(previous ?? point, point, Math.min(55, width * .18));
      previous = point;
    };
    const onLeave = () => { previous = null; };
    controls.current = {
      cut: () => { if (width) cutPath({ x: 0, y: height * .67 }, { x: width, y: height * .67 }, 40); },
      restore: () => { for (const b of blades) b.cut = 0; if (visible && !document.hidden) paint(0); },
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && (!width || !height)) resize(); else reconcile();
    });
    observer.observe(canvas);
    const resizeWhenVisible = () => { if (visible) resize(); else width = 0; };
    canvas.addEventListener("pointerdown", onMove);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    canvas.addEventListener("pointerup", onLeave);
    canvas.addEventListener("pointercancel", onLeave);
    window.addEventListener("resize", resizeWhenVisible);
    document.addEventListener("visibilitychange", reconcile);
    motion.addEventListener("change", reconcile);
    return () => {
      stop(); observer.disconnect(); controls.current = null;
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerup", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
      window.removeEventListener("resize", resizeWhenVisible);
      document.removeEventListener("visibilitychange", reconcile);
      motion.removeEventListener("change", reconcile);
    };
  }, []);
  return <div className="sce-grass-demo">
    <canvas ref={ref} className="sce-grass" aria-label="Superfície de gramado que pode ser cortada com ponteiro ou toque" />
    <div className="sce-grass-controls">
      <button type="button" onClick={() => { controls.current?.cut(); setMessage("Faixa aparada."); }}>Cortar faixa</button>
      <button type="button" onClick={() => { controls.current?.restore(); setMessage("Gramado restaurado."); }}>Restaurar</button>
    </div>
    <span className="sce-sr-only" role="status">{message}</span>
  </div>;
}

export function SiteCreationShowcase() {
  const showcase = useRef<HTMLDivElement>(null);
  const [need, setNeed] = useState<(typeof needs)[number]>(needs[0]);
  const [filter, setFilter] = useState<string>("todos");
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");
  const [reveal, setReveal] = useState(50);
  const [selectedProject, setSelectedProject] = useState<(typeof projects)[number] | null>(null);
  const [modalDevice, setModalDevice] = useState<"desktop" | "phone">("desktop");
  const projectDialog = useRef<HTMLDialogElement>(null);
  const projectOpener = useRef<HTMLAnchorElement>(null);
  const projectReturn = useRef<{x:number;y:number} | null>(null);
  const projectTitle = useRef<HTMLHeadingElement>(null);
  const projectOpen = selectedProject !== null;
  useEffect(() => {
    if (!projectOpen || !projectDialog.current) return;
    const dialog = projectDialog.current;
    const previousOverflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      const position=projectReturn.current;
      if(position) window.scrollTo({left:position.x,top:position.y,behavior:"instant"});
    };
  }, [projectOpen]);
  useEffect(() => {
    if (!selectedProject || !projectDialog.current?.open) return;
    projectDialog.current.scrollTop = 0;
    projectTitle.current?.focus({ preventScroll: true });
  }, [selectedProject]);
  function openProject(event: MouseEvent<HTMLAnchorElement>, project: (typeof projects)[number]) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
        !projectDialog.current || typeof projectDialog.current.showModal !== "function") return;
    event.preventDefault();
    projectOpener.current = event.currentTarget;
    projectReturn.current={x:window.scrollX,y:window.scrollY};
    setModalDevice(device);
    setSelectedProject(project);
  }
  function resetProject() {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      projectOpener.current?.focus({ preventScroll: true });
      const position=projectReturn.current;
      if(position) window.scrollTo({left:position.x,top:position.y,behavior:"instant"});
    });
  }
  const [phone, setPhone] = useState(18);
  const [stay, setStay] = useState(12);
  const [stayDate, setStayDate] = useState("");
  const [stayGuests, setStayGuests] = useState("2 hóspedes");
  const [stayOut, setStayOut] = useState("");
  // Progressive enhancement: the SSR content never depends on animation.
  // Off-screen chapters reset for a second entrance; focus is always readable.
  useEffect(() => {
    const stage = showcase.current;
    if (!stage || !("IntersectionObserver" in window)) return;
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;
    const setup = () => {
      observer?.disconnect();
      delete stage.dataset.sceMotionReady;
      const nodes = Array.from(stage.querySelectorAll<HTMLElement>("[data-sce-motion]"));
      nodes.forEach(el => delete el.dataset.sceIn);
      if (media.matches) return;
      nodes.forEach(el => {
        const r = el.getBoundingClientRect();
        el.dataset.sceIn = String(r.bottom > 0 && r.top < innerHeight);
      });
      observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
          (entry.target as HTMLElement).dataset.sceIn = String(entry.isIntersecting);
        });
      }, { rootMargin: "5% 0px 5% 0px", threshold: 0.02 });
      nodes.forEach(el => observer?.observe(el));
      stage.dataset.sceMotionReady = "true";
    };
    setup();
    media.addEventListener("change", setup);
    return () => {
      observer?.disconnect(); media.removeEventListener("change",setup);
      delete stage.dataset.sceMotionReady;
      stage.querySelectorAll<HTMLElement>("[data-sce-motion]").forEach(el => delete el.dataset.sceIn);
    };
  }, []);
  const visible = projects.filter(p => filter === "todos" || p.seg === filter);
  const night = stay / 100;

  return (
    <div ref={showcase} className="sce-showcase">
      <section className="sce-need-section sce-container" id="sce-necessidade" aria-labelledby="sce-need-title">
        <div className="sce-need-grid">
          <div>
            <p className="sce-kicker">COMECE PELA NECESSIDADE</p>
            <h2 id="sce-need-title">O que seu negócio precisa <em>resolver agora?</em></h2>
            <p className="sce-lead">Escolha a dor de hoje. A recomendação muda na hora — você pode seguir para a solução correspondente.</p>
            <div className="sce-need-btns" role="group" aria-label="Necessidades">
              {needs.map((n, i) => (
                <button key={n.key} type="button" className="sce-need-btn" aria-pressed={need.key === n.key} onClick={() => setNeed(n)}>
                  <span className="sce-num" aria-hidden="true">0{i + 1}</span>
                  <span><strong>{n.label}</strong><small>{n.small}</small></span>
                </button>
              ))}
            </div>
          </div>
          <aside className="sce-need-panel" data-sce-motion="right" aria-live="polite">
            <span className="sce-tag sce-tag-real">Recomendação</span>
            <h3>{need.title}</h3>
            <p>{need.text}</p>
            <ul>{need.list.map(item => <li key={item}>{item}</li>)}</ul>
            <SiteCreationFunnelCTA entry="recomendador" need={need.key}>Começar meu diagnóstico ↗</SiteCreationFunnelCTA>
            <a className="sce-need-resource" href={need.href}>{need.cta} ↗</a>
          </aside>
        </div>
      </section>

      <section className="sce-families" aria-labelledby="sce-families-title">
        <div className="sce-container">
          <p className="sce-kicker sce-kicker-dark">ECOSSISTEMA 0WEB</p>
          <h2 id="sce-families-title">Quatro famílias. <em>Um objetivo:</em> o próximo cliente.</h2>
          <p className="sce-lead sce-lead-dark">Cada família cumpre um papel na jornada — do primeiro clique ao contato organizado. Você entra pela que resolve a dor de hoje.</p>
          <div className="sce-fam-grid">
            {families.map((f,i) => (
              <article key={f.title} className={`sce-fam ${f.cls}`} data-sce-motion="rise" style={{ "--sce-delay": `${i * 75}ms` } as CSSProperties}>
                <div><div className="sce-fam-big" aria-hidden="true">{f.big}</div><h3>{f.title}</h3><p>{f.text}</p></div>
                <SiteCreationFunnelCTA entry="familia" need={(["credibilidade","parado","invisivel","contato"] as const)[i]} className="sce-fam-link">{f.action} ↗</SiteCreationFunnelCTA>
              </article>
            ))}
          </div>
          <p className="sce-families-note">Escopo e condições de cada família são definidos no diagnóstico, antes de qualquer contratação. Sem promessa de resultado: quem decide posição e venda é o mercado — nosso trabalho é deixar seu negócio fácil de encontrar, entender e chamar.</p>
        </div>
      </section>

      <section className="sce-works sce-container" id="sce-projetos" aria-labelledby="sce-works-title">
        <div className="sce-vitrine-head" data-sce-motion="rise">
          <div>
            <p className="sce-kicker">VITRINE VIVA · PROJETOS REAIS</p>
            <h2 id="sce-works-title">Não acredite. <em>Abra e navegue.</em></h2>
            <p className="sce-lead">Páginas públicas criadas pela 0WEB, cada uma com identidade própria. Filtre pelo foco e troque o dispositivo.</p>
          </div>
          <div className="sce-device" role="group" aria-label="Dispositivo da vitrine">
            <button type="button" aria-pressed={device === "desktop"} onClick={() => setDevice("desktop")}>Computador</button>
            <button type="button" aria-pressed={device === "phone"} onClick={() => setDevice("phone")}>Celular</button>
          </div>
        </div>
        <div className="sce-controls" role="group" aria-label="Filtrar projetos">
          {filters.map(f => (
            <button key={f.key} type="button" className="sce-chip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>{f.label}</button>
          ))}
        </div>
        <div className={`sce-cards${device === "phone" ? " sce-cards-phone" : ""}${device === "desktop" && filter === "todos" ? " sce-cards-editorial" : ""}`}>
          {visible.map(p => (
            <article key={p.slug} className="sce-card">
              <a className="sce-shot" href={`/portfolio/${p.slug}`} target="_blank" rel="noopener noreferrer" aria-label={`Ver ficha de ${p.name}`} aria-haspopup="dialog" onClick={event => openProject(event,p)}>
                <img src={root + p.image + (device === "phone" ? "-390.webp" : "-640.webp")} srcSet={device === "desktop" ? root + p.image + "-640.webp 640w, " + root + p.image + "-1060.webp 1060w" : undefined} sizes={device === "desktop" ? "(max-width: 560px) 92vw, (max-width: 1024px) 45vw, (max-width: 1500px) 52vw, 650px" : undefined} alt={`Captura pública do projeto ${p.name} em ${device === "phone" ? "celular" : "computador"}`} width={device === "phone" ? 390 : 640} height={device === "phone" ? 844 : 410} loading="lazy" decoding="async" fetchPriority="low" />
              </a>
              <div className="sce-card-body">
                <h3>{p.name}</h3>
                <div className="sce-meta">
                  <span className="sce-tag">{p.segLabel}</span>
                  <span className="sce-tag">{p.city}</span>
                  <span className="sce-tag sce-tag-real">No ar</span>
                </div>
                <p><strong>Foco:</strong> {p.focus}</p>
                <a href={`/portfolio/${p.slug}`} target="_blank" rel="noopener noreferrer" aria-haspopup="dialog" onClick={event => openProject(event,p)}>Abrir projeto real ↗</a>
              </div>
            </article>
          ))}
        </div>
        <dialog ref={projectDialog} className="sce-project-dialog" aria-labelledby="sce-project-title" onClose={resetProject} onClick={event => { if (event.target === event.currentTarget) event.currentTarget.close(); }}>
          {selectedProject && (
            <div className="sce-project-panel">
              <div className="sce-project-top">
                <span className="sce-tag sce-tag-real">Projeto real · 0WEB</span>
                <button type="button" className="sce-project-close" aria-label="Fechar ficha do projeto" onClick={() => projectDialog.current?.close()}>×</button>
              </div>
              <div className="sce-project-details">
                <div className="sce-project-visual">
              <div className="sce-device" role="group" aria-label="Dispositivo da ficha">
                <button type="button" aria-pressed={modalDevice === "desktop"} onClick={() => setModalDevice("desktop")}>Computador</button>
                <button type="button" aria-pressed={modalDevice === "phone"} onClick={() => setModalDevice("phone")}>Celular</button>
              </div>

                <figure className={`sce-project-preview sce-project-preview-${modalDevice}`}>
                  <img src={root + selectedProject.image + (modalDevice === "phone" ? "-390.webp" : "-1060.webp")} alt={`Captura real de ${selectedProject.name} em ${modalDevice === "phone" ? "celular" : "computador"}`} width={modalDevice === "phone" ? 390 : 1060} height={modalDevice === "phone" ? 844 : 679} decoding="async" />
                  <figcaption>Captura pública da página · {modalDevice === "phone" ? "celular" : "computador"}</figcaption>
                </figure>
              </div>
              <div className="sce-project-info">
              <h2 id="sce-project-title" tabIndex={-1} ref={projectTitle}>{selectedProject.name}</h2>
              <div className="sce-meta"><span className="sce-tag">{selectedProject.segLabel}</span><span className="sce-tag">{selectedProject.city}</span></div>
              <p><strong>Foco:</strong> {selectedProject.focus}</p>
              <a href={`/portfolio/${selectedProject.slug}`} target="_blank" rel="noopener noreferrer" className="sce-button">Prévia ao vivo · nova aba ↗</a>
              <div className="sce-project-related">
                <h3>Explore também</h3>
                {projects.filter(p => p.slug !== selectedProject.slug).sort((a,b) => Number(b.seg === selectedProject.seg) - Number(a.seg === selectedProject.seg)).slice(0,3).map(p => (
                  <button key={p.slug} type="button" onClick={() => setSelectedProject(p)}><img src={root+p.image+"-640.webp"} alt="" width={100} height={63} loading="lazy" decoding="async" /><span>{p.name}</span><span aria-hidden="true">↗</span></button>
                ))}
              </div>
              </div>
              </div>
            </div>
          )}
        </dialog>
        <p className="sce-works-note">Capturas públicas dos projetos. Exemplos de entrega visual — não são depoimentos, métricas nem promessas de resultado. <a href="/portfolio">Ver portfólio completo →</a></p>
        <details className="sce-video" onToggle={event => { if (!event.currentTarget.open) event.currentTarget.querySelector("video")?.pause(); }}>
          <summary>Assistir a uma navegação real pela Pousada Azul Atlântica <span aria-hidden="true">▸</span></summary>
          <video controls playsInline preload="none" poster="/images/site-profissional/galeria/pousada-poster.webp" aria-label="Demonstração visual de navegação da Pousada Azul Atlântica">
            <source src="/images/site-profissional/galeria/pousada-navegacao.webm" type="video/webm" />
            <source src="/images/site-profissional/galeria/pousada-navegacao.mp4" type="video/mp4" />
            Seu navegador não reproduz o vídeo. <a href="/portfolio/pousada-azul-atlantica">Visite o projeto.</a>
          </video>
          <p>O vídeo mostra a composição da página e a navegação. <a href="/portfolio/pousada-azul-atlantica">Abra o projeto para explorar por conta própria.</a></p>
        </details>
      </section>

      <section className="sce-compare-section" aria-labelledby="sce-compare-title">
        <div className="sce-container">
          <p className="sce-kicker">COMPARATIVO HONESTO</p>
          <h2 id="sce-compare-title">Ser encontrado é <em>só o começo.</em></h2>
          <p className="sce-lead">Arraste e compare uma presença básica com um site que apresenta o negócio inteiro.</p>
          <div className="sce-cmp" data-sce-motion="mask" style={{ "--sce-split": `${reveal}%` } as CSSProperties}>
            <picture className="sce-cmp-after">
              <source media="(max-width: 820px)" srcSet={root+"old-school-bakecheri-390.webp"} />
              <img src={root + "old-school-bakecheri-640.webp"} srcSet={root + "old-school-bakecheri-640.webp 640w, " + root + "old-school-bakecheri-1060.webp 1060w"} sizes="(max-width: 700px) 92vw, 70vw" alt="Captura pública do projeto real Old School Bakecheri" width={640} height={410} loading="lazy" decoding="async" />
            </picture>
            <div className="sce-cmp-before">
              <picture>
                <source media="(max-width: 820px)" srcSet={root+"presenca-basica-mobile.svg"} />
                <img src={root+"presenca-basica-desktop.svg"} alt="Exemplo ilustrativo · simulação de um perfil básico, não um antes histórico" width={1060} height={662} loading="lazy" decoding="async" />
              </picture>
            </div>
            <span className="sce-cmp-divider" aria-hidden="true" />
            <span className="sce-cmp-label sce-cmp-label-l">PRESENÇA BÁSICA · SIMULAÇÃO</span>
            <span className="sce-cmp-label sce-cmp-label-r">PROJETO REAL · OLD SCHOOL BAKECHERI</span>
            <label className="sce-sr-only" htmlFor="sce-reveal">Comparar presença básica e site profissional: {reveal}%</label>
            <input id="sce-reveal" type="range" min={0} max={100} value={reveal} onChange={e => setReveal(Number(e.currentTarget.value))} />
          </div>
        </div>
      </section>

      <section className="sce-container" aria-labelledby="sce-steps-title">
        <p className="sce-kicker">UMA PARCERIA SIMPLES</p>
        <h2 id="sce-steps-title">Comece pelo que faz sentido. <em>Evolua quando estiver pronto.</em></h2>
        <div className="sce-steps">
          {[
            ["01", "Entendemos o momento", "Objetivo, público e prioridade vêm antes de qualquer ferramenta."],
            ["02", "Definimos o caminho", "Só as soluções que fazem sentido agora — sem empurrar pacote completo."],
            ["03", "Você vê antes", "Na oferta mensal ou anual, a prévia vem antes do pagamento. Confira as condições de cada modalidade."],
            ["04", "Publicamos e evoluímos", "Colocamos no ar e refinamos conforme o negócio muda."],
          ].map(([n, t, d]) => (
            <div key={n} className="sce-step"><div className="sce-step-n" aria-hidden="true">{n}</div><h3>{t}</h3><p>{d}</p></div>
          ))}
        </div>
        <div className="sce-faq">
          <details><summary>Preciso contratar tudo de uma vez?</summary><p>Não. Você começa pela necessidade real e amplia a presença digital no seu ritmo.</p></details>
          <details><summary>Como começa a conversa com a 0WEB?</summary><p>Pelo cadastro no site: você conta o objetivo e o contexto, e a conversa continua já organizada — sem você precisar escolher a ferramenta antes.</p></details>
          <details><summary>Vocês garantem vendas ou primeiro lugar no Google?</summary><p>Não, e desconfie de quem garante. Preparamos seu negócio para ser encontrado e entendido; posição e venda dependem do buscador e do mercado.</p></details>
        </div>
      </section>

      <section className="sce-container" id="sce-assinaturas" aria-labelledby="sce-sig-title">
        <p className="sce-kicker">EXPERIÊNCIAS DE ASSINATURA · EXEMPLOS</p>
        <h2 id="sce-sig-title">Cada segmento pede uma <em>interação própria.</em></h2>
        <p className="sce-lead">Nada de modelo igual para todo mundo: a interação nasce do negócio. Teste os três exemplos — são simulações de direção, não sites de clientes.</p>
        <div className="sce-sig-grid">
          <article className="sce-sig">
            <div className="sce-sig-stage"><GrassCanvas /></div>
            <div className="sce-sig-body">
              <span className="sce-tag sce-tag-sim">Exemplo · jardinagem e áreas verdes</span>
              <h3>O gramado responde à mão</h3>
              <p>Passe o mouse ou toque para aparar o gramado; experimente também os controles de corte e recomposição. Num site real, a mesma superfície vira escolha de grama e pedido de orçamento por tipo de terreno.</p>
              <SiteCreationFunnelCTA className="sce-button sce-button-secondary" entry="assinatura" need="credibilidade">Quero uma assinatura assim</SiteCreationFunnelCTA>
            </div>
          </article>
          <article className="sce-sig">
            <div className="sce-sig-stage sce-phone-stage">
              <div className="sce-phone-layers" aria-hidden="true">
                {["CHASSI", "PLACA", "BATERIA", "TELA"].map((label, i) => (
                  <div key={label} className={`sce-layer sce-layer-${i + 1}`} style={{ transform: `translate3d(${(i - 1.5) * phone * .40}px, ${(1.5 - i) * phone * .14}px, ${i * phone * .15}px) rotateY(-10deg) rotateX(9deg) rotateZ(${(i - 1.5) * phone * .045}deg)` }}>
                    <i className="sce-layer-detail" /><span>{label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="sce-sig-body">
              <span className="sce-tag sce-tag-sim">Exemplo · assistência técnica</span>
              <h3>O aparelho abre na sua frente</h3>
              <p>Arraste para desmontar e remontar as camadas. Num site real, cada camada vira diagnóstico por defeito e modelo, com o pedido já organizado.</p>
              <label className="sce-sr-only" htmlFor="sce-phone-range">Desmontar e remontar o aparelho</label>
              <input id="sce-phone-range" type="range" min={0} max={100} value={phone} onChange={e => setPhone(Number(e.currentTarget.value))} />
              <SiteCreationFunnelCTA className="sce-button sce-button-secondary" entry="assinatura" need="credibilidade">Quero uma assinatura assim</SiteCreationFunnelCTA>
            </div>
          </article>
          <article className="sce-sig">
            <div className="sce-sig-stage sce-stay-stage" style={{ "--sce-night": night } as CSSProperties} aria-hidden="true">
              <img src="/images/pousada-azul-atlantica/hero.webp" alt="" width={960} height={640} loading="lazy" decoding="async" fetchPriority="low" className="sce-stay-photo" />
              <span className="sce-stay-light" />
              <span className="sce-stay-clock">{stay < 32 ? "06:30 · Amanhecer" : stay < 66 ? "16:45 · Fim de tarde" : "21:00 · Noite"}</span>
            </div>
            <div className="sce-sig-body">
              <span className="sce-tag sce-tag-sim">Exemplo · hospedagem</span>
              <h3>Do amanhecer à chegada</h3>
              <p>Arraste o dia até a noite e monte a consulta: datas e hóspedes já chegam organizados para quem recebe. Fotografia da Pousada Azul Atlântica, com iluminação conceitual simulada; não representa horários reais.</p>
              <label className="sce-sr-only" htmlFor="sce-stay-range">Transição do dia para a noite</label>
              <input id="sce-stay-range" type="range" min={0} max={100} value={stay} onChange={e => setStay(Number(e.currentTarget.value))} />
              <div className="sce-stay-form">
                <label className="sce-sr-only" htmlFor="sce-stay-in">Data de chegada</label>
                <input id="sce-stay-in" type="date" value={stayDate} onChange={e => setStayDate(e.currentTarget.value)} />
                <label className="sce-sr-only" htmlFor="sce-stay-guests">Hóspedes</label>
                <select id="sce-stay-guests" value={stayGuests} onChange={e => setStayGuests(e.currentTarget.value)}>
                  <option>2 hóspedes</option><option>3 hóspedes</option><option>4 hóspedes</option><option>5 hóspedes</option>
                </select>
                <button className="sce-button" type="button" onClick={() => setStayOut(stayDate ? `Consulta de exemplo montada: chegada em ${stayDate.split("-").reverse().join("/")} para ${stayGuests}. Num site real, isso chega organizado para quem recebe.` : "Escolha a data de chegada para montar a consulta de exemplo.")}>Consultar</button>
              </div>
              <p aria-live="polite" className="sce-stay-out">{stayOut}</p>
            </div>
          </article>
        </div>
      </section>

      <section className="sce-container" aria-labelledby="sce-ed-title">
        <p className="sce-kicker">EDITORIAL · LEITURA HONESTA</p>
        <h2 id="sce-ed-title">Entenda antes de <em>contratar.</em></h2>
        <div className="sce-ed-grid">
          <a className="sce-ed" href="/servicos/presenca-digital" data-sce-motion="left"><img className="sce-guide-cover" src={root+"guia-presenca.svg"} alt="" width={640} height={400} loading="lazy" decoding="async" /><span className="sce-tag">Guia</span><h3>Site, rede social ou os dois?</h3><p>O que cada um faz de verdade pelo negócio local — e quando um só não basta.</p></a>
          <a className="sce-ed" href="#guia-seo-tecnico-para-sites-novos-checklist" data-sce-motion="rise"><img className="sce-guide-cover" src={root+"guia-busca-local.svg"} alt="" width={640} height={400} loading="lazy" decoding="async" /><span className="sce-tag">Guia</span><h3>Ser encontrado na sua cidade</h3><p>Busca, mapa e página clara: o básico bem feito, sem promessa de primeiro lugar.</p></a>
          <a className="sce-ed" href="#guia-quanto-custa-criar-um-site-profissional" data-sce-motion="right"><img className="sce-guide-cover" src={root+"guia-modalidades.svg"} alt="" width={640} height={400} loading="lazy" decoding="async" /><span className="sce-tag">Transparência</span><h3>Quanto custa um site, afinal?</h3><p>Mensal, anual, avulso ou autônomo: o que muda de verdade entre as modalidades.</p></a>
        </div>
        <p className="sce-works-note">Modalidades distintas: <a href="/site-profissional">mensal R$ 99,99/mês</a> · <a href="/site-90-por-ano">anual R$ 90/ano</a> · avulso com escopo no diagnóstico · criação autônoma no diagnóstico.</p>
      </section>

      <section className="sce-container sce-network" aria-labelledby="sce-network-title">
        <p className="sce-kicker">UM CAMINHO PARA CADA OBJETIVO</p>
        <h2 id="sce-network-title">Seu site é o ponto de partida. <em>Conecte o restante.</em></h2>
        <p className="sce-lead">Conheça as soluções complementares e veja como cada uma participa da jornada de um cliente, da descoberta até o atendimento.</p>
        <div className="sce-network-grid">
          {[
            {n:"01",title:"Ser encontrado",intro:"Organize a presença na busca e os anúncios.",links:[["SEO e busca orgânica","/servicos/seo"],["Marketing digital","/servicos/marketing-digital"],["Tráfego pago","/servicos/trafego-pago"]]},
            {n:"02",title:"Vender online",intro:"Apresente produtos ou capte contatos no contexto certo.",links:[["Landing pages","/servicos/landing-pages"],["Loja virtual","/servicos/loja-virtual"],["Catálogo digital","/servicos/catalogo-digital"]]},
            {n:"03",title:"Atender melhor",intro:"Conecte os canais e organize solicitações.",links:[["Automação com IA","/servicos/automacao-com-ia"],["Chatbot WhatsApp","/servicos/chatbot-whatsapp"],["Sistemas web","/servicos/sistemas-web"]]},
            {n:"04",title:"Valorizar a marca",intro:"Construa uma presença coerente com seu trabalho.",links:[["Identidade visual","/servicos/identidade-visual"],["Gestão de redes sociais","/servicos/gestao-redes-sociais"],["Portfólios reais","/portfolio"]]},
          ].map((group,i) => <article className="sce-network-card" key={group.n} data-sce-motion="rise" style={{"--sce-delay": `${i*60}ms`} as CSSProperties}>
            <span aria-hidden="true" className="sce-network-number">{group.n}</span><h3>{group.title}</h3><p>{group.intro}</p>
            <ul>{group.links.map(([label,href])=><li key={href}><a href={href}>{label}<span aria-hidden="true">↗</span></a></li>)}</ul>
          </article>)}
        </div>
      </section>
      <SiteCreationFunnel />

      <section className="sce-final" aria-labelledby="sce-final-title">
        <div className="sce-container">
          <p className="sce-kicker sce-kicker-center">PRÓXIMO PASSO</p>
          <h2 id="sce-final-title">Vamos acender <em>o seu negócio?</em></h2>
          <p className="sce-lead sce-lead-center">Conte o que você quer alcançar. A conversa começa pelo seu objetivo — não por uma lista de ferramentas.</p>
          <SiteCreationFunnelCTA className="sce-button sce-button-big" entry="final">Começar pelo cadastro</SiteCreationFunnelCTA>
        </div>
      </section>
    </div>
  );
}
