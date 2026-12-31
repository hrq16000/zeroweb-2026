import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import "./campanella.css";

export const CAMPANELLA_MENU = "https://pedido.brendi.com.br/campanella-centro?utm_source=brendi&v=PECAPELOLINK";
export const CAMPANELLA_MAP = "https://www.google.com/maps/search/?api=1&query=Campanella+Disk+Pizzas+Rua+Joaquim+Nabuco+1840+S%C3%A3o+Jos%C3%A9+dos+Pinhais";
const REVIEWS = "https://www.tripadvisor.com.br/Restaurant_Review-g303455-d4531083-Reviews-Campanella_Pizzas-Sao_Jose_Dos_Pinhais_State_of_Parana.html";
const REVIEW_GURU = "https://restaurantguru.com.br/Campanella-Pizzas-Sao-Jose-dos-Pinhais";
const ASSET = "/images/campanella-pizzaria/";
const SIZES = [
  { label: "Pequena", slices: 4, flavors: "1 ou 2", scale: .62, note: "Um momento só seu, ou uma pausa a dois." },
  { label: "Média", slices: 6, flavors: "1 ou 2", scale: .72, note: "A noite pede mais uma fatia." },
  { label: "Grande", slices: 8, flavors: "1, 2 ou 3", scale: .82, note: "Uma boa razão para reunir a mesa." },
  { label: "Big", slices: 12, flavors: "1, 2 ou 3", scale: .92, note: "Para dividir com quem chegou junto." },
  { label: "Master", slices: 16, flavors: "1, 2, 3 ou 4", scale: 1, note: "A noite inteira cabe nessa conversa." },
] as const;
export const CAMPANELLA_FAQ = [
  { question: "Onde fica a Pizzaria Campanella em São José dos Pinhais?", answer: "A Campanella fica na Rua Joaquim Nabuco, 1840, Centro, São José dos Pinhais – PR, CEP 83040-210. O mapa abre a localização pelo endereço." },
  { question: "Como pedir pizza delivery no Centro de São José dos Pinhais?", answer: "Acesse o cardápio oficial da Campanella na Brendi para conferir sabores, tamanhos, disponibilidade, entrega ou retirada e valores atuais. O pedido é feito exclusivamente no canal oficial." },
  { question: "Quais tamanhos de pizza a Campanella tem?", answer: "O cardápio público lista pequena (4 pedaços), média (6), grande (8), Big (12) e Master (16); as combinações variam por item. Consulte os detalhes e os sabores no cardápio oficial." },
  { question: "A Campanella também tem calzone?", answer: "Sim. O cardápio oficial lista calzones pequenos e grandes, incluindo combinações de queijos e frango com catupiry; consulte as opções disponíveis na Brendi." },
  { question: "Qual é o horário de atendimento?", answer: "Segundo o panfleto informado, de segunda a sábado das 18h à meia-noite; domingo das 18h às 23h. Verifique o horário e feriados diretamente no canal oficial antes de pedir." },
  { question: "Há promoções e combos?", answer: "A Campanella divulga promoções no material comercial e no cardápio digital. Valores, condições, dias e taxa de entrega podem variar; confirme tudo no pedido oficial. Esta apresentação não processa pagamentos." },
] as const;

function MenuLink({ className = "", label = "Ver cardápio oficial" }: {className?:string; label?:string}) {
  return <a className={"cp-action " + className} href={CAMPANELLA_MENU} target="_blank" rel="noopener noreferrer">{label}<span aria-hidden="true">↗</span></a>;
}
function Brand({ small = false }: {small?:boolean}) {
  return <a href="#inicio" className={"cp-brand"+(small?" cp-brand-small":"")} aria-label="Campanella, início"><img src={ASSET+"logo.webp"} alt="Logo Disk-Pizza Campanella" width="120" height="120"/><span><strong>Campanella</strong><small>DISK-PIZZA · SJP</small></span></a>;
}

export function CampanellaPage({shareControls}:{shareControls?:ReactNode} = {}) {
  const [sizeIndex, setSizeIndex] = useState(2);
  const size = SIZES[sizeIndex];
  const hero = useRef<HTMLElement>(null);
  const story = useRef<HTMLElement>(null);
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      if (!root.current) return;
      if (reduce.matches) {
        root.current.style.setProperty("--cp-progress", "0");
        root.current.style.setProperty("--cp-story", "0");
        return;
      }
      const box = root.current.getBoundingClientRect();
      const max = Math.max(1, box.height - window.innerHeight);
      root.current.style.setProperty("--cp-progress", String(Math.max(0, Math.min(1, -box.top / max))));
      const storyBox = story.current?.getBoundingClientRect();
      if (storyBox) root.current.style.setProperty("--cp-story", String(Math.max(0, Math.min(1, (window.innerHeight-storyBox.top)/(window.innerHeight+storyBox.height)))));
    };
    const queue = () => { if (!raf) raf = window.requestAnimationFrame(update); };
    queue();
    window.addEventListener("scroll", queue, {passive:true});
    window.addEventListener("resize", queue, {passive:true});
    reduce.addEventListener("change", queue);
    return () => { window.removeEventListener("scroll", queue); window.removeEventListener("resize", queue); reduce.removeEventListener("change", queue); if (raf) window.cancelAnimationFrame(raf); };
  }, []);
  return <main className="cp-page" id="inicio" ref={root}>
    <div className="cp-progress" aria-hidden="true"/>
    <header className="cp-nav">
      <Brand/>
      <nav aria-label="Navegação Campanella">
        <a href="#historia">A pizzaria</a><a href="#fatias">Explore os tamanhos</a><a href="#encontre">Onde estamos</a>
      </nav>
      <MenuLink label="Cardápio" className="cp-nav-action"/>
    </header>
    <section ref={hero} className="cp-hero"
      onPointerMove={e=>{if(e.pointerType!=="mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches)return; const r=e.currentTarget.getBoundingClientRect(); e.currentTarget.style.setProperty("--rx",((e.clientY-r.top)/r.height-.5)*-7+"deg"); e.currentTarget.style.setProperty("--ry",((e.clientX-r.left)/r.width-.5)*7+"deg");}}
      onPointerLeave={e=>{e.currentTarget.style.setProperty("--rx","0deg");e.currentTarget.style.setProperty("--ry","0deg");}}>
      <div className="cp-hero-inner">
        <div className="cp-hero-copy">
          <p className="cp-eyebrow"><span/> SÃO JOSÉ DOS PINHAIS · DESDE 1994</p>
          <h1>A noite tem<br/> <em>nome.</em><br/><span>Campanella.</span></h1>
          <p className="cp-hero-lead">Aquele momento em que a conversa continua, a mesa se enche e ninguém quer que a última fatia acabe.</p>
          <div className="cp-hero-cta"><MenuLink/><a href="#historia" className="cp-text-link">Conheça a pizzaria <span aria-hidden="true">↓</span></a></div>
          <p className="cp-hero-location">Rua Joaquim Nabuco, 1840 <span>•</span> Centro, São José dos Pinhais</p>
        </div>
        <figure className="cp-hero-art">
          <span className="cp-ring cp-ring-outer" aria-hidden="true"/><span className="cp-ring cp-ring-inner" aria-hidden="true"/>
          <span className="cp-art-top" aria-hidden="true">DISK PIZZA &nbsp; / &nbsp; CAPÍTULO 01</span>
          <div className="cp-pizza-tilt"><picture><source media="(max-width: 600px)" srcSet={ASSET+"pizza-disco-480.webp"}/><img alt="Pizza dourada sobre madeira escura, fotografia editorial ilustrativa" src={ASSET+"pizza-disco.webp"} width="750" height="750" fetchPriority="high" decoding="async"/></picture></div>
          <div className="cp-seal" aria-hidden="true"><small>TRADIÇÃO</small><b>1994</b><small>SÃO JOSÉ</small></div>
          <figcaption>FOTOGRAFIA EDITORIAL · P. ARNOLDES</figcaption>
        </figure>
      </div>
      <div className="cp-hero-bottom"><span>01 — A MESA ESTÁ POSTA</span><span className="cp-scroll-indicator">ROLE PARA EXPLORAR <i aria-hidden="true">↓</i></span><span>25° S · PARANÁ</span></div>
    </section>
    {shareControls && <aside className="cp-share-strip" aria-label="Compartilhar apresentação"><p>Uma noite boa merece ser compartilhada.</p>{shareControls}</aside>}
    <section id="historia" className="cp-story" ref={story}>
      <div className="cp-story-photo">
        <img src={ASSET+"fatias.webp"} alt="Detalhe de pizza cortada, fotografia editorial ilustrativa de Brett Jordan" width="1000" height="750" loading="lazy" decoding="async"/>
        <span className="cp-story-photocredit">Imagem editorial · Brett Jordan / Pexels</span>
        <span className="cp-story-stamp" aria-hidden="true">02<br/><small>A memória<br/>da mesa.</small></span>
      </div>
      <div className="cp-story-copy">
        <p className="cp-eyebrow"><span/> A PIZZARIA</p>
        <p className="cp-year">1994<span>—</span>hoje</p>
        <h2>Mais do que pizza.<br/><em>Uma memória de São José.</em></h2>
        <p>Com presença anunciada desde 1994 no próprio material da marca, a Campanella faz parte da rotina de quem procura pizza, calzone e delivery no Centro de São José dos Pinhais.</p>
        <p>Das noites em família aos encontros de última hora, a ideia é simples: escolher o sabor, reunir as pessoas e aproveitar o momento.</p>
        <a href={CAMPANELLA_MAP} target="_blank" rel="noopener noreferrer" className="cp-text-link">Encontre a Campanella <span aria-hidden="true">↗</span></a>
      </div>
    </section>
    <section className="cp-sizes" id="fatias" aria-labelledby="cp-sizes-title">
      <div className="cp-section-head"><p className="cp-eyebrow"><span/> CAPÍTULO 03 &nbsp; · &nbsp; TAMANHOS</p><h2 id="cp-sizes-title">Quantas fatias<br/> <em>tem a sua noite?</em></h2><p>Explore as cinco opções do cardápio oficial. Esta experiência é visual: escolha um tamanho para descobrir seus pedaços e combinações.</p></div>
      <div className="cp-wheel-layout">
        <div className="cp-wheel-stage" aria-label={"Representação ilustrativa de " + size.slices + " fatias"}>
          <div className="cp-wheel-halo"/><div className="cp-wheel-label"><span>DISCO Nº</span><b>{String(sizeIndex+1).padStart(2,"0")}</b></div>
          <div className="cp-wheel" style={{"--cp-size":size.scale} as CSSProperties}>
            <img src={ASSET+"pizza-disco-480.webp"} alt="" width="480" height="480" loading="lazy" decoding="async"/>
            <svg viewBox="0 0 100 100" aria-hidden="true" className="cp-cut-lines">
              {Array.from({length:size.slices},(_,i)=>{const a=i*Math.PI*2/size.slices-Math.PI/2;return <line key={i} x1="50" y1="50" x2={50+49*Math.cos(a)} y2={50+49*Math.sin(a)} stroke="#32180f" strokeWidth=".85"/>;})}
            </svg>
          </div>
          <span className="cp-wheel-caption">Representação visual · não indica diâmetro real</span>
        </div>
        <div className="cp-size-panel">
          <div className="cp-size-options" role="group" aria-label="Escolha o tamanho para explorar">
            {SIZES.map((item,i)=><button key={item.label} aria-pressed={i===sizeIndex} type="button" onClick={()=>setSizeIndex(i)}><span>{String(i+1).padStart(2,"0")}</span>{item.label}<b>{item.slices}</b></button>)}
          </div>
          <div className="cp-size-readout" aria-live="polite" aria-atomic="true">
            <span className="cp-number">{size.slices}</span><div><h3>{size.label}</h3><p>Pedaços · {size.flavors} sabores</p><p className="cp-size-note">{size.note}</p></div>
          </div>
          <MenuLink label="Consultar sabores na Brendi" className="cp-dark-action"/>
          <p className="cp-small-copy">Preços e disponibilidade são atualizados no canal oficial.</p>
        </div>
      </div>
    </section>
    <section className="cp-calzone">
      <div className="cp-calzone-text"><p className="cp-eyebrow"><span/> 04 &nbsp; · &nbsp; MAIS SABORES</p><h2>A surpresa<br/> <em>vem dobrada.</em></h2><p>Pequeno ou grande, o calzone tem espaço próprio no cardápio Campanella. As opções públicas incluem combinações de queijos e frango com catupiry. E as pizzas doces e as bebidas completam a escolha.</p><MenuLink label="Explorar cardápio" className="cp-cream-action"/></div>
      <figure className="cp-calzone-photo"><img src={ASSET+"calzone.webp"} alt="Calzone apresentado no cardápio oficial Campanella" width="240" height="240" loading="lazy" decoding="async"/><figcaption>Imagem do cardápio oficial na Brendi.</figcaption></figure>
      <span className="cp-calzone-side" aria-hidden="true">CALZONE &nbsp; • &nbsp; CAMPANELLA</span>
    </section>
    <section className="cp-reviews" aria-labelledby="cp-comments">
      <div className="cp-review-score"><p className="cp-eyebrow"><span/> A VOZ DA CIDADE</p><div><strong>4,7</strong><span>/5</span></div><p>6 avaliações no Tripadvisor <br/><small>Consulta pública em dezembro de 2026</small></p><a href={REVIEWS} target="_blank" rel="noopener noreferrer">Ler avaliações originais ↗</a></div>
      <div><h2 id="cp-comments">A conversa passa<br/> <em>de mesa em mesa.</em></h2><p>Avaliações públicas mencionam a generosidade do recheio, o sabor e a variedade de tipos e tamanhos; o atendimento é outro ponto recorrente. Há também relato sobre condições de brindes e taxa de entrega, por isso vale confirmar tudo no canal de pedidos.</p><p className="cp-review-source">Síntese editorial das opiniões no <a href={REVIEWS} target="_blank" rel="noopener noreferrer">Tripadvisor</a> e no <a href={REVIEW_GURU} target="_blank" rel="noopener noreferrer">Restaurant Guru</a>. Não são depoimentos produzidos para este site.</p></div>
    </section>
    <section id="encontre" className="cp-visit">
      <div className="cp-visit-num" aria-hidden="true">1840</div>
      <div className="cp-visit-main"><p className="cp-eyebrow"><span/> CAPÍTULO 06 &nbsp; · &nbsp; ENCONTRE A PIZZARIA</p><h2>A noite começa<br/><em>na Joaquim Nabuco.</em></h2><address>Rua Joaquim Nabuco, 1840 · Centro<br/>São José dos Pinhais – PR · 83040-210</address><p>Segunda a sábado, 18h–00h<br/>Domingo, 18h–23h</p><span className="cp-small-copy">Horários do material informado. Consulte mudanças e feriados.</span><div className="cp-visit-actions"><MenuLink/><a href={CAMPANELLA_MAP} target="_blank" rel="noopener noreferrer" className="cp-text-link">Como chegar ↗</a></div></div>
      <div className="cp-visit-ticket"><img src={ASSET+"marca-banner.webp"} alt="Material oficial Campanella: tradição, qualidade e sabor desde 1994" width="800" height="300" loading="lazy" decoding="async"/><div><p>Seu próximo pedido, no canal da Campanella.</p><span>BR E N D I &nbsp; / &nbsp; PEDIDOS OFICIAIS</span></div></div>
    </section>
    <section className="cp-faq" aria-labelledby="cp-faq-title"><div><p className="cp-eyebrow"><span/> ANTES DE PEDIR</p><h2 id="cp-faq-title">Tudo sobre<br/><em>a sua próxima pizza.</em></h2><p>Informações úteis sobre a pizzaria e o delivery local.</p></div><div className="cp-faq-list">{CAMPANELLA_FAQ.map(f=><details key={f.question}><summary>{f.question}<span aria-hidden="true">+</span></summary><p>{f.answer}</p></details>)}</div></section>
    <div className="cp-end"><Brand small/><p>Apresentação independente desenvolvida pela <a href="/portfolio">0WEB</a>. Pedidos, pagamentos, condições e atendimento são realizados pela Campanella no canal oficial.</p><details><summary>Fontes e imagens</summary><p>Identidade e calzone: <a href={CAMPANELLA_MENU} target="_blank" rel="noopener noreferrer">cardápio Campanella / Brendi</a> e material promocional fornecido. Imagens editoriais ilustrativas (não são produtos fotografados na Campanella): <a href="https://www.pexels.com/photo/yummy-pizza-with-pepperoni-slices-on-dark-background-6488932/" target="_blank" rel="noopener noreferrer">Piotr Arnoldes</a> e <a href="https://www.pexels.com/photo/pizza-on-brown-wooden-board-825661/" target="_blank" rel="noopener noreferrer">Brett Jordan</a>, Pexels.</p></details></div>
  </main>;
}
