import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNativePortfolioVisitorLocation } from "@/components/portfolio/NativePortfolioVisitorLocation";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
import { portfolioMessageFrame } from "@/lib/portfolio-message-frame";
import { portfolioVisitorOrigin } from "@/lib/portfolio-visitor-origin";
import "./rota-888-portfolio.css";

const slug = "rota-888-pastelaria", name = "Rota 888 Pastelaria e Restaurante";
const url = "https://0web.com.br/portfolio/" + slug;
const title = name + " | Bacacheri, Curitiba";
const description = "Conheça a localização da Rota 888 Pastelaria e Restaurante, na Rua Estados Unidos, 1075, loja 03, no Bacacheri, e prepare sua consulta.";
const image = "/images/rota-888-pastelaria/pastel.webp";
const social = "https://0web.com.br/images/rota-888-pastelaria/social.jpg";
const map = "https://www.google.com/maps/place/Rota+888+Pastelaria+e+Restaurante/@-25.4033941,-49.2439362,17z/data=!3m1!4b1!4m6!3m5!1s0x94dce57e004a0f8d:0xb988dac57b0c3895!8m2!3d-25.4033941!4d-49.2439362!16s%2Fg%2F11z1_x4088";
const credits = [
  { name: "Pastel de Feira 02", author: "Avelludo", source: "https://commons.wikimedia.org/wiki/File:Pastel_de_Feira_02.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", changes: "redimensionamento, recorte no OG e compressão" },
  { name: "Marmota no Mineirão", author: "Andre Oliveira", source: "https://commons.wikimedia.org/wiki/File:Marmota_no_Mineir%C3%A3o_(667851246).jpg", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0/", changes: "recorte e compressão" },
  { name: "Coxinha - iguaria brasileira 02", author: "Sintegrity", source: "https://commons.wikimedia.org/wiki/File:Coxinha_-_iguaria_brasileira_02.jpg", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", changes: "redimensionamento e compressão" },
] as const;
export const Route = createFileRoute("/portfolio/rota-888-pastelaria")({
  head: () => ({
    meta: [{ title }, { name: "description", content: description }, { name: "robots", content: "index,follow,max-image-preview:large" }, { property: "og:title", content: title }, { property: "og:description", content: description }, { property: "og:type", content: "website" }, { property: "og:url", content: url }, { property: "og:image", content: social }, { property: "og:image:alt", content: "Fotografia editorial licenciada de pastel, Avelludo, CC BY-SA 4.0; não é estoque da Rota" }, { property: "og:image:width", content: "1200" }, { property: "og:image:height", content: "630" }, { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:image", content: social }],
    links: [{ rel: "canonical", href: url }],
    scripts: [{ type: "application/ld+json", children: graph([organizationNode(), breadcrumbNode([{ name: "Início", path: "/" }, { name: "Portfólio", path: "/portfolio" }, { name, path: "/portfolio/" + slug }]), { "@type": "WebPage", "@id": url + "#page", name: title, url, description, inLanguage: "pt-BR", about: { "@id": url + "#restaurante" } }, { "@type": "Restaurant", "@id": url + "#restaurante", name, address: { "@type": "PostalAddress", streetAddress: "Rua Estados Unidos, 1075, loja 03", addressLocality: "Curitiba", addressRegion: "PR", postalCode: "82510-050", addressCountry: "BR" } }]) }],
  }),
  component: RotaPortfolio,
});

function RotaPortfolio() {
  const root = useRef<HTMLDivElement>(null), dialog = useRef<HTMLDialogElement>(null);
  const audio = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const opener = useRef<HTMLButtonElement | null>(null);
  const visitor = useNativePortfolioVisitorLocation(root, "rota-888-geo", "light");
  const [interest, setInterest] = useState("Consultar pastéis");
  const [count, setCount] = useState("1"), [detail, setDetail] = useState("");
  const [message, setMessage] = useState(""), [review, setReview] = useState(false), [status, setStatus] = useState("");
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const scenes = [...element.querySelectorAll<HTMLElement>(".r88-scene")];
    const calculate = () => {
      frame = 0;
      for (const scene of scenes) {
        const rect = scene.getBoundingClientRect();
        const p = reduced.matches ? 0 : Math.max(-1, Math.min(1, (window.innerHeight / 2 - (rect.top + rect.height / 2)) / (window.innerHeight * .7)));
        scene.style.setProperty("--scroll-p", p.toFixed(3));
      }
    };
    const request = () => { if (!frame) frame = requestAnimationFrame(calculate); };
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    reduced.addEventListener("change", request);
    request();
    return () => { window.removeEventListener("scroll", request); window.removeEventListener("resize", request); reduced.removeEventListener("change", request); if (frame) cancelAnimationFrame(frame); };
  }, []);
  useEffect(() => {
    const player = audio.current;
    if (!player || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    player.volume = .23;
    let active = true;
    const tryPlay = () => { player.play().catch(() => { /* Autoplay may require user interaction. */ }); };
    const begin = (event: Event) => {
      if ((event.target as Element | null)?.closest?.(".r88-sound")) return;
      if (active && player.paused) tryPlay();
    };
    tryPlay();
    document.addEventListener("pointerdown", begin, { once: true });
    return () => { active = false; document.removeEventListener("pointerdown", begin); player.pause(); };
  }, []);
  function toggleAudio() {
    const player = audio.current;
    if (!player) return;
    player.volume = .23;
    if (player.paused) player.play().catch(() => setPlaying(false)); else player.pause();
  }
  const open = (e: React.MouseEvent<HTMLButtonElement>, choice?: string) => {
    opener.current = e.currentTarget; if (choice) setInterest(choice); setReview(false); setStatus("");
    dialog.current?.showModal(); window.dispatchEvent(new Event("0web:portfolio-funnel-open"));
  };
  const close = () => {
    window.dispatchEvent(new Event("0web:portfolio-funnel-close"));
    opener.current?.focus({ preventScroll: true });
  };
  function prepare(e: FormEvent) {
    e.preventDefault();
    const frame = portfolioMessageFrame(url);
    setMessage(["*CONSULTA À ROTA 888*", "", "Olá, Rota 888! Tudo bem?", "Vim pela página da Rota 888 e gostaria de consultar:", ...frame.opening, ...portfolioVisitorOrigin(visitor.read.current), "", "Interesse: " + interest, "Quantidade pretendida: " + count, ...(detail.trim() ? ["Observação: " + detail.trim()] : []), "", "Podem informar as opções atuais, valores e disponibilidade?"].join("\n") + frame.footer);
    setReview(true); setStatus("");
  }
  async function copy() {
    try { await navigator.clipboard.writeText(message); setStatus("Consulta copiada. Nada foi enviado nem armazenado na 0WEB."); }
    catch { const area = dialog.current?.querySelector<HTMLTextAreaElement>("textarea"); area?.focus(); area?.select(); setStatus("Texto selecionado. Use a opção Copiar do seu dispositivo."); }
  }
  return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name} contactFloatingEnabled={false} conversionNarrativeEnabled={false} seoContextOverride={{ city: "Curitiba", state: "PR", neighborhood: "Bacacheri" }}>
    <div className="r88" ref={root}>
      <audio ref={audio} src="/images/rota-888-pastelaria/ambiente.ogg" loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} />
      <div className="r88-strip">Curitiba · Bacacheri <span>Portfólio independente 0WEB</span><button className="r88-sound" type="button" aria-pressed={playing} onClick={toggleAudio}>{playing ? "Pausar som" : "Ativar som"}</button></div>
      <header className="r88-nav"><a href="#r88-inicio" className="r88-logo" aria-label="Rota 888"><b>888</b><span>ROTA<br/><small>PASTELARIA & RESTAURANTE</small></span></a><nav aria-label="Seções"><a href="#r88-scenes">Experiência</a><a href="#r88-address">Localização</a></nav></header>
      <main id="r88-inicio">
      <section className="r88-hero r88-scene" aria-labelledby="r88-title">
        <div className="r88-titleboard">
          <div className="r88-kicker">PARADA 1075 / BACACHERI</div>
          <h1 id="r88-title">O sabor da <em>rota.</em></h1>
          <div className="r88-route-line" aria-hidden="true"><span>01</span><b/><span>02</span><b/><span>03</span><b/><span>888</span></div>
        </div>
        <div className="r88-stage">
          <div className="r88-road" aria-hidden="true"></div>
          <b aria-hidden="true" className="r88-num">888</b>
          <figure className="r88-stop r88-stop-lunch">
            <img src="/images/rota-888-pastelaria/almoco.webp" width="980" height="730" loading="lazy" alt="Fotografia editorial licenciada de refeição"/>
            <figcaption>02 · PAUSA PARA REFEIÇÃO</figcaption>
          </figure>
          <figure className="r88-stop r88-stop-main">
            <img src={image} alt="Fotografia editorial licenciada de um pastel dourado, de Avelludo" width="1461" height="1100" fetchPriority="high"/>
            <figcaption>01 · PASTÉIS</figcaption>
          </figure>
          <figure className="r88-stop r88-stop-salgado">
            <img src="/images/rota-888-pastelaria/salgados.webp" width="1100" height="1467" loading="lazy" alt="Fotografia editorial licenciada de coxinhas"/>
            <figcaption>03 · SALGADOS</figcaption>
          </figure>
          <span className="r88-caption">Fotografias editoriais licenciadas · não são produtos da loja</span>
          <span className="r88-stage-stripe" aria-hidden="true">RUA ESTADOS UNIDOS / 1075</span>
        </div>
        <div className="r88-copy r88-receipt">
          <div><p>Conheça a Rota 888 Pastelaria e Restaurante, no bairro Bacacheri.</p><a className="r88-address-inline" href="#r88-address">Rua Estados Unidos, 1075 · loja 03</a></div>
          <button className="r88-btn" type="button" onClick={e=>open(e)}>Montar consulta ↗</button>
        </div>
      </section>
      <div className="r88-ticker" aria-hidden="true"><span>PARADA 888 ✦ BACACHERI ✦ RUA ESTADOS UNIDOS ✦ CURITIBA ✦ </span><span>PARADA 888 ✦ BACACHERI ✦ RUA ESTADOS UNIDOS ✦ CURITIBA ✦ </span></div>
      <section className="r88-chapters" id="r88-scenes" aria-labelledby="r88-explore"><div className="r88-chapters-head"><span className="r88-kicker">01 / 02 / 03</span><h2 id="r88-explore">Escolha sua parada.</h2><p>Prepare uma consulta. Os produtos, valores e disponibilidade precisam ser confirmados pela loja.</p></div>
        <article className="r88-chapter r88-scene r88-chapter-one"><div className="r88-sceneart"><span className="r88-trip">01</span><img src={image} alt="Fotografia editorial licenciada de pastel" width="1461" height="1100" loading="lazy"/><span aria-hidden="true" className="r88-badge">PASTEL</span></div><div className="r88-chaptercopy"><span className="r88-kicker">PRIMEIRA PARADA</span><h3>Pastéis.</h3><p>Quer saber quais opções estão disponíveis?</p><button className="r88-btn" onClick={e=>open(e,"Consultar pastéis")}>Consultar opções ↗</button></div></article>
        <article className="r88-chapter r88-scene r88-chapter-two"><div className="r88-sceneart r88-ticket"><img src="/images/rota-888-pastelaria/almoco.webp" alt="Fotografia editorial licenciada de refeição, não corresponde ao cardápio confirmado" width="980" height="730" loading="lazy"/><span className="r88-trip" aria-hidden="true">02</span><div className="r88-ticket-print" aria-hidden="true"><span>ROTA 888</span><strong>PAUSA<br/>PRO<br/>ALMOÇO</strong><span>CURITIBA · 1075</span></div></div><div className="r88-chaptercopy"><span className="r88-kicker">SEGUNDA PARADA</span><h3>Refeições.</h3><p>Consulte as opções do dia e os detalhes para sua visita.</p><button className="r88-btn" onClick={e=>open(e,"Consultar refeições")}>Preparar consulta ↗</button></div></article>
        <article className="r88-chapter r88-scene r88-chapter-three"><div className="r88-sceneart r88-road-art"><img src="/images/rota-888-pastelaria/salgados.webp" alt="Fotografia editorial licenciada de coxinhas; consultar disponibilidade" width="1100" height="1467" loading="lazy"/><span className="r88-trip" aria-hidden="true">03</span><div className="r88-pin" aria-hidden="true"><b>888</b></div><span className="r88-street" aria-hidden="true">RUA ESTADOS UNIDOS</span></div><div className="r88-chaptercopy"><span className="r88-kicker">TERCEIRA PARADA</span><h3>Salgados.</h3><p>Consulte os salgados do dia ou pergunte pela possibilidade de retirada. Não há envio pelo site.</p><button className="r88-btn" onClick={e=>open(e,"Consultar salgados")}>Montar pergunta ↗</button></div></article>
      </section>
      <section className="r88-location" id="r88-address"><div><span className="r88-kicker">CHEGOU À ROTA</span><h2>Encontre a Rota.</h2></div><div><address><strong>Rua Estados Unidos, 1075</strong><br/>Loja 03 · Bacacheri<br/>Curitiba — PR · CEP 82510-050</address><p>A ficha pública contém telefone fixo; WhatsApp ainda não confirmado. Confira na ficha.</p><p>Confira diretamente no Maps: 4,4/5 em 7 avaliações, refeição no local e galeria com fotos publicadas pelo estabelecimento; informação consultada em 22/12/2026 e sujeita a atualização. Confirme horários antes de se deslocar.</p><a className="r88-btn" href={map} target="_blank" rel="noopener noreferrer">Como chegar e ver as fotos reais ↗</a></div></section>
      <section className="r88-provenance" aria-labelledby="r88-credits"><h2 id="r88-credits">Fotos editoriais</h2><p>Fotografias reais de acervo licenciado, usadas para ilustrar a culinária; não são itens, preços nem fotos da Rota 888. Conheça as fotos do estabelecimento em sua <a href={map} target="_blank" rel="noopener noreferrer">galeria no Google Maps</a>. Créditos e licenças das fotografias editorialmente adaptadas:</p><ul>{credits.map(item=><li key={item.name}><a href={item.source} target="_blank" rel="noopener noreferrer">{item.name} — {item.author}</a> · <a href={item.licenseUrl} target="_blank" rel="noopener noreferrer">{item.license}</a> · {item.changes}.</li>)}</ul></section>
      </main>
      <button className="r88-float" onClick={e=>open(e)}>Montar consulta ↗</button>
      <dialog ref={dialog} className="r88-dialog" aria-labelledby="r88-dtitle" onClose={close}><div className="r88-dhead"><h2 id="r88-dtitle">{review?"Revise sua consulta":"Montar consulta"}</h2><button aria-label="Fechar consulta" onClick={()=>dialog.current?.close()}>×</button></div>
        <p>O canal digital da loja ainda não está confirmado. Você pode copiar a consulta e utilizá-la por conta própria; nada é enviado ou registrado.</p>
        <form onSubmit={prepare} hidden={review}><label>Qual é sua dúvida?<select value={interest} onChange={e=>setInterest(e.target.value)}><option>Consultar pastéis</option><option>Consultar refeições</option><option>Consultar salgados</option><option>Consultar retirada</option><option>Outra consulta</option></select></label><label>Quantidade pretendida<input type="number" min="1" max="99" required value={count} onChange={e=>setCount(e.target.value)}/></label><div data-visitor-location></div><label>Observação (opcional)<input value={detail} maxLength={250} onChange={e=>setDetail(e.target.value)}/></label><button className="r88-btn" type="submit">Revisar consulta</button></form>
        <div hidden={!review}><label>Mensagem revisável<textarea value={message} onChange={e=>setMessage(e.target.value)} rows={9}/></label><div className="r88-review-actions"><button className="r88-btn" onClick={copy}>Copiar mensagem</button><button onClick={()=>{setReview(false);setStatus("")}}>Editar respostas</button></div><p role="status">{status}</p><a href={map} target="_blank" rel="noopener noreferrer">Consultar endereço no mapa</a></div>
      </dialog>
      {visitor.field}
    </div>
  </PortfolioStandardShell>;
}
