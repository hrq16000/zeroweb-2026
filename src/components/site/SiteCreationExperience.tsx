import { useEffect, useRef, useState, type CSSProperties } from "react";
import "./site-creation-experience.css";

/* Fidelidade R1 à Proposta A aprovada (protótipo R4): composição, paleta,
   texturas, hierarquia, recomendador, famílias, vitrine, comparador,
   assinaturas, editorial, FAQ e CTA final. Destinos reais da rota:
   contratação avulsa em #contratar-site; mensal/anual em /site-profissional
   e /site-90-por-ano (ofertas distintas); projetos em /portfolio/<slug>. */

const root = "/images/site-profissional/editorial/";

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
          <p className="sce-kicker"><span aria-hidden="true" /> CRIAÇÃO DE SITES · CONCEITO APROVADO</p>
          <h1 id="sce-title">{title}</h1>
          <p className="sce-manifesto">Seu negócio, <em>aceso</em> na cidade inteira.</p>
          <p className="sce-summary">Site, conteúdo, Google, campanhas e atendimento trabalhando como uma coisa só — para pequenas empresas, MEIs e negócios locais serem encontrados, entendidos e chamados.</p>
          <div className="sce-offer" aria-label="Condições do serviço avulso">
            {priceLabel && <span><strong>{priceLabel}</strong>{pricePeriod ? ` / ${pricePeriod}` : ""}</span>}
            {deliveryDays && <span>{deliveryDays}</span>}
            <span>Contrato avulso · escopo fechado</span>
          </div>
          <div className="sce-actions">
            <a className="sce-button" href="#contratar-site">Ver escopo e contratar <span aria-hidden="true">↗</span></a>
            <a className="sce-button sce-button-secondary" href="#sce-necessidade">Descobrir por onde começar</a>
          </div>
          <p className="sce-hero-note"><strong>Comece por uma solução.</strong> Amplie quando o negócio pedir — sem contratar tudo de uma vez.</p>
        </div>
        <figure className="sce-film">
          <span className="sce-badge-real">PROJETO REAL · NO AR</span>
          <div className="sce-film-main">
            <img src={root + "jkl-decor-640.webp"} srcSet={root + "jkl-decor-390.webp 390w, " + root + "jkl-decor-640.webp 640w"} sizes="(max-width: 700px) 92vw, 42vw" alt="Captura pública do site JKL Decor em computador" width={640} height={480} decoding="async" fetchPriority="high" />
            <figcaption><span><strong>JKL Decor</strong> · móveis planejados</span><span>São José dos Pinhais · PR</span></figcaption>
          </div>
          <div className="sce-film-phone">
            <img src={root + "jkl-decor-390.webp"} alt="Captura pública do site JKL Decor em celular" width={390} height={690} decoding="async" />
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
  { key: "invisivel", label: "“Ninguém me encontra”", small: "Não apareço quando procuram o que eu faço", title: "Google e campanhas + site que a busca lê", text: "Quem procura seu serviço na sua cidade precisa encontrar uma página clara — não um perfil perdido.", list: ["Site com serviço + cidade nos títulos e textos", "Presença no Google organizada", "Campanhas para quem já procura"], cta: "Começar pelo diagnóstico", href: "#contratar-site" },
  { key: "credibilidade", label: "“Pareço menor do que sou”", small: "Só tenho rede social e indicação", title: "Site profissional com identidade própria", text: "Um endereço seu, com serviços, fotos e próximo passo — a prova de que o negócio é sério.", list: ["Prévia gratuita antes de pagar", "R$ 99,99/mês, só se aprovar", "Domínio seu após 12 meses em dia"], cta: "Pedir minha prévia grátis", href: "/site-profissional" },
  { key: "parado", label: "“Meu perfil está parado”", small: "Sem constância de conteúdo e presença", title: "Conteúdo e redes com constância", text: "Marca presente entre uma busca e outra, sem você virar refém do feed.", list: ["Conteúdo com a cara do negócio", "Presença contínua, não só campanha", "Site como base de tudo"], cta: "Falar sobre conteúdo", href: "#contratar-site" },
  { key: "contato", label: "“Perco contato no caminho”", small: "Chamam, mas a conversa não vira pedido", title: "Atendimento e automação organizados", text: "O contato chega com contexto e não morre no caminho até virar pedido.", list: ["Cadastro que registra objetivo e cidade", "Conversa já organizada", "Nenhum pedido perdido no escuro"], cta: "Organizar meus contatos", href: "#contratar-site" },
] as const;

const families = [
  { cls: "sce-fam-1", big: "site", title: "Site profissional", text: "Apresenta o que sua empresa faz, onde atende e por onde começar. Prévia antes de pagar: só paga se aprovar.", action: "Começar pela necessidade", href: "#sce-necessidade" },
  { cls: "sce-fam-2", big: "feed", title: "Conteúdo e redes", text: "Mantém sua marca presente e viva entre uma busca e outra, com a cara do seu negócio.", action: "Começar pela necessidade", href: "#sce-necessidade" },
  { cls: "sce-fam-3", big: "busca", title: "Google e campanhas", text: "Ajuda quem já procura o que você vende a encontrar você — na sua cidade, no seu segmento.", action: "Começar pela necessidade", href: "#sce-necessidade" },
  { cls: "sce-fam-4", big: "olá", title: "Atendimento e automação", text: "Organiza o próximo contato para nenhuma conversa boa morrer no caminho.", action: "Começar pela necessidade", href: "#sce-necessidade" },
] as const;

const projects = [
  { slug: "jkl-decor", name: "JKL Decor", seg: "casa", segLabel: "Casa · móveis planejados", city: "São José dos Pinhais · PR", focus: "Ambientes, materiais e pedido de orçamento", image: "jkl-decor" },
  { slug: "barbearia-do-guizao", name: "Barbearia do Guizão", seg: "beleza", segLabel: "Beleza e serviços", city: "Paraná", focus: "Identidade, estilo e apresentação dos serviços", image: "barbearia-do-guizao" },
  { slug: "old-school-bakecheri", name: "Old School Bakecheri", seg: "alimentacao", segLabel: "Alimentação · confeitaria", city: "Paraná", focus: "Identidade, história, localização e próximo passo", image: "old-school-bakecheri" },
  { slug: "pousada-azul-atlantica", name: "Pousada Azul Atlântica", seg: "hospedagem", segLabel: "Hospedagem", city: "Guarapari · ES", focus: "Acomodações, galeria e consulta de disponibilidade", image: "pousada-azul-atlantica" },
  { slug: "gosto-de-verao", name: "Gosto de Verão", seg: "alimentacao", segLabel: "Alimentação · sorveteria", city: "Paraná", focus: "Experiência de sabores e localização", image: null },
  { slug: "alarmam", name: "ALARMAM", seg: "seguranca", segLabel: "Segurança · monitoramento", city: "Paraná", focus: "Serviços, evidências públicas e avaliações", image: null },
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
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    let pointer = { x: -999, y: -999 };
    const blades: { x: number; h: number; lean: number }[] = [];
    const resize = () => {
      canvas.width = canvas.clientWidth * 2;
      canvas.height = canvas.clientHeight * 2;
      blades.length = 0;
      for (let x = 0; x < canvas.width; x += 7) {
        blades.push({ x, h: canvas.height * (0.35 + Math.random() * 0.5), lean: 0 });
      }
    };
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const b of blades) {
        const dx = b.x - pointer.x;
        const target = Math.abs(dx) < 120 ? (dx > 0 ? 1 : -1) * (1 - Math.abs(dx) / 120) * 46 : 0;
        b.lean += (target - b.lean) * 0.12;
        ctx.strokeStyle = `hsl(${118 + (b.x % 40)} 55% ${26 + (b.x % 22)}%)`;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(b.x, canvas.height);
        ctx.quadraticCurveTo(b.x + b.lean * 0.4, canvas.height - b.h * 0.6, b.x + b.lean, canvas.height - b.h);
        ctx.stroke();
      }
      if (!reduced) raf = requestAnimationFrame(draw);
    };
    resize();
    draw();
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      pointer = { x: (e.clientX - r.left) * 2, y: (e.clientY - r.top) * 2 };
      if (reduced) draw();
    };
    const onLeave = () => { pointer = { x: -999, y: -999 }; };
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerleave", onLeave);
    window.addEventListener("resize", resize);
    return () => {
      cancelAnimationFrame(raf);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("resize", resize);
    };
  }, []);
  return <canvas ref={ref} className="sce-grass" aria-label="Superfície verde que reage ao ponteiro ou toque" />;
}

export function SiteCreationShowcase() {
  const [need, setNeed] = useState<(typeof needs)[number]>(needs[0]);
  const [filter, setFilter] = useState<string>("todos");
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");
  const [reveal, setReveal] = useState(50);
  const [phone, setPhone] = useState(18);
  const [stay, setStay] = useState(12);
  const [stayDate, setStayDate] = useState("");
  const [stayGuests, setStayGuests] = useState("2 hóspedes");
  const [stayOut, setStayOut] = useState("");
  const visible = projects.filter(p => filter === "todos" || p.seg === filter);
  const night = stay / 100;

  return (
    <div className="sce-showcase">
      <section className="sce-need-section sce-container" id="sce-necessidade" aria-labelledby="sce-need-title">
        <div className="sce-need-grid">
          <div>
            <p className="sce-kicker">COMECE PELA NECESSIDADE</p>
            <h2 id="sce-need-title">O que seu negócio precisa <em>resolver agora?</em></h2>
            <p className="sce-lead">Escolha a dor de hoje. A recomendação muda na hora — e o cadastro já nasce com esse contexto.</p>
            <div className="sce-need-btns" role="group" aria-label="Necessidades">
              {needs.map((n, i) => (
                <button key={n.key} type="button" className="sce-need-btn" aria-pressed={need.key === n.key} onClick={() => setNeed(n)}>
                  <span className="sce-num" aria-hidden="true">0{i + 1}</span>
                  <span><strong>{n.label}</strong><small>{n.small}</small></span>
                </button>
              ))}
            </div>
          </div>
          <aside className="sce-need-panel" aria-live="polite">
            <span className="sce-tag sce-tag-real">Recomendação</span>
            <h3>{need.title}</h3>
            <p>{need.text}</p>
            <ul>{need.list.map(item => <li key={item}>{item}</li>)}</ul>
            <a className="sce-button" href={need.href}>{need.cta}</a>
          </aside>
        </div>
      </section>

      <section className="sce-families" aria-labelledby="sce-families-title">
        <div className="sce-container">
          <p className="sce-kicker sce-kicker-dark">ECOSSISTEMA 0WEB</p>
          <h2 id="sce-families-title">Quatro famílias. <em>Um objetivo:</em> o próximo cliente.</h2>
          <p className="sce-lead sce-lead-dark">Cada família cumpre um papel na jornada — do primeiro clique ao contato organizado. Você entra pela que resolve a dor de hoje.</p>
          <div className="sce-fam-grid">
            {families.map(f => (
              <article key={f.title} className={`sce-fam ${f.cls}`}>
                <div><div className="sce-fam-big" aria-hidden="true">{f.big}</div><h3>{f.title}</h3><p>{f.text}</p></div>
                <a href={f.href}>{f.action}</a>
              </article>
            ))}
          </div>
          <p className="sce-families-note">Escopo e condições de cada família são definidos no diagnóstico, antes de qualquer contratação. Sem promessa de resultado: quem decide posição e venda é o mercado — nosso trabalho é deixar seu negócio fácil de encontrar, entender e chamar.</p>
        </div>
      </section>

      <section className="sce-works sce-container" id="sce-projetos" aria-labelledby="sce-works-title">
        <div className="sce-vitrine-head">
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
        <div className={`sce-cards${device === "phone" ? " sce-cards-phone" : ""}`}>
          {visible.map(p => (
            <article key={p.slug} className="sce-card">
              <div className="sce-shot">
                {p.image ? (
                  <img src={root + p.image + "-640.webp"} srcSet={root + p.image + "-390.webp 390w, " + root + p.image + "-640.webp 640w"} sizes="(max-width: 700px) 92vw, 30vw" alt={`Captura pública do projeto ${p.name}`} width={640} height={400} loading="lazy" decoding="async" />
                ) : (
                  <div className="sce-type-shot">
                    <span className="sce-tag sce-tag-real">Projeto real</span>
                    <div className="sce-type-name">{p.name}</div>
                    <small>Painel tipográfico — abra o projeto para ver a página.</small>
                  </div>
                )}
              </div>
              <div className="sce-card-body">
                <h3>{p.name}</h3>
                <div className="sce-meta">
                  <span className="sce-tag">{p.segLabel}</span>
                  <span className="sce-tag">{p.city}</span>
                  <span className="sce-tag sce-tag-real">No ar</span>
                </div>
                <p><strong>Foco:</strong> {p.focus}</p>
                <a href={`/portfolio/${p.slug}`}>Abrir projeto real ↗</a>
              </div>
            </article>
          ))}
        </div>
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
          <div className="sce-cmp" style={{ "--sce-split": `${reveal}%` } as CSSProperties}>
            <img src={root + "old-school-bakecheri-640.webp"} srcSet={root + "old-school-bakecheri-390.webp 390w, " + root + "old-school-bakecheri-640.webp 640w"} sizes="(max-width: 700px) 92vw, 70vw" alt="Captura pública do projeto real Old School Bakecheri" width={640} height={400} loading="lazy" decoding="async" />
            <div className="sce-cmp-before">
              <div>
                <span className="sce-tag sce-tag-sim">Exemplo ilustrativo · simulação</span>
                <h3>Seu negócio</h3>
                <p>Nome, telefone e localização. O visitante precisa caçar o resto para decidir.</p>
              </div>
            </div>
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
            ["03", "Você vê antes", "No site, a prévia vem antes do pagamento. Não gostou, não contrata."],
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
              <p>Passe o mouse ou o dedo: as folhas se inclinam e voltam. Num site real, a mesma superfície vira escolha de grama e pedido de orçamento por tipo de terreno.</p>
              <a className="sce-button sce-button-secondary" href="/site-profissional">Quero uma assinatura assim</a>
            </div>
          </article>
          <article className="sce-sig">
            <div className="sce-sig-stage sce-phone-stage">
              <div className="sce-phone-layers" aria-hidden="true">
                {["PLACA", "BATERIA", "CONECTOR", "TELA"].map((label, i) => (
                  <div key={label} className={`sce-layer sce-layer-${i + 1}`} style={{ transform: `translate(${(i - 1.5) * phone * 0.55}px, ${(i - 1.5) * phone * -0.28}px) rotate(${(i - 1.5) * phone * 0.06}deg)` }}>{label}</div>
                ))}
              </div>
            </div>
            <div className="sce-sig-body">
              <span className="sce-tag sce-tag-sim">Exemplo · assistência técnica</span>
              <h3>O aparelho abre na sua frente</h3>
              <p>Arraste para desmontar e remontar as camadas. Num site real, cada camada vira diagnóstico por defeito e modelo, com o pedido já organizado.</p>
              <label className="sce-sr-only" htmlFor="sce-phone-range">Desmontar e remontar o aparelho</label>
              <input id="sce-phone-range" type="range" min={0} max={100} value={phone} onChange={e => setPhone(Number(e.currentTarget.value))} />
              <a className="sce-button sce-button-secondary" href="/site-profissional">Quero uma assinatura assim</a>
            </div>
          </article>
          <article className="sce-sig">
            <div className="sce-sig-stage sce-stay-stage" style={{ "--sce-night": night } as CSSProperties} aria-hidden="true">
              <div className="sce-stay-sun" style={{ left: `${12 + night * 62}%`, top: `${16 + night * 30}%`, opacity: 1 - night * 0.75 }} />
              <div className="sce-stay-house"><span className="sce-stay-win" style={{ left: 18 }} /><span className="sce-stay-win" style={{ right: 18 }} /></div>
            </div>
            <div className="sce-sig-body">
              <span className="sce-tag sce-tag-sim">Exemplo · hospedagem</span>
              <h3>Do amanhecer à chegada</h3>
              <p>Arraste o dia até a noite e monte a consulta: datas e hóspedes já chegam organizados para quem recebe.</p>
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
          <a className="sce-ed" href="#sce-necessidade"><span className="sce-tag">Guia</span><h3>Site, rede social ou os dois?</h3><p>O que cada um faz de verdade pelo negócio local — e quando um só não basta.</p></a>
          <a className="sce-ed" href="#sce-necessidade"><span className="sce-tag">Guia</span><h3>Ser encontrado na sua cidade</h3><p>Busca, mapa e página clara: o básico bem feito, sem promessa de primeiro lugar.</p></a>
          <a className="sce-ed" href="#contratar-site"><span className="sce-tag">Transparência</span><h3>Quanto custa um site, afinal?</h3><p>Mensal, anual, avulso ou autônomo: o que muda de verdade entre as modalidades.</p></a>
        </div>
        <p className="sce-works-note">Modalidades distintas: <a href="/site-profissional">mensal R$ 99,99/mês</a> · <a href="/site-90-por-ano">anual R$ 90/ano</a> · avulso nesta página · criação autônoma no diagnóstico.</p>
      </section>

      <section className="sce-final" aria-labelledby="sce-final-title">
        <div className="sce-container">
          <p className="sce-kicker sce-kicker-center">PRÓXIMO PASSO</p>
          <h2 id="sce-final-title">Vamos acender <em>o seu negócio?</em></h2>
          <p className="sce-lead sce-lead-center">Conte o que você quer alcançar. A conversa começa pelo seu objetivo — não por uma lista de ferramentas.</p>
          <a className="sce-button sce-button-big" href="#contratar-site">Começar pelo cadastro</a>
        </div>
      </section>
    </div>
  );
}
