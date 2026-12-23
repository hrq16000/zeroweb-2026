import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNativePortfolioVisitorLocation } from "@/components/portfolio/NativePortfolioVisitorLocation";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
import { portfolioMessageFrame } from "@/lib/portfolio-message-frame";
import { portfolioVisitorOrigin } from "@/lib/portfolio-visitor-origin";
import "./brecho-do-vidro-portfolio.css";

const slug="brecho-do-vidro",name="Brechó do Vidro",base="/images/"+slug+"/";
const url="https://0web.com.br/portfolio/"+slug,title=name+" | Vidro no Boqueirão, Curitiba";
const description="Brechó do Vidro no Boqueirão: veja a referência de localização pública na Rua Desembargador Antônio de Paula, 421, e prepare uma consulta de peças, medidas e espessuras.";
const map="https://www.google.com/maps/search/?api=1&query=Rua+Desembargador+Antonio+de+Paula+421+Boqueirao+Curitiba+PR";
const street="https://www.google.com/maps/@-25.505788,-49.221735,883a,15y,102.49h,57.16t/data=!3m7!1e1!3m5!1syZhe22rey3ZVuBCX0SRbvQ!2e0!7i16384!8i8192";
const credits=[
 {title:"Glass pieces stacked in a workshop",author:"Nenad Stojković (Shixart1985)",source:"https://commons.wikimedia.org/wiki/File:Glass_pieces_stacked_in_a_workshop_with_sunlight_and_shadows_highlighting_their_shapes_and_colors.jpg",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"redimensionamento e compressão; recorte no OG"},
 {title:"Came glasswork with clear beveled glass panels",author:"James Postema",source:"https://commons.wikimedia.org/wiki/File:Came_glasswork_with_clear_beveled_glass_panels.jpg",license:"CC BY 4.0",licenseUrl:"https://creativecommons.org/licenses/by/4.0/",changes:"redimensionamento e compressão"},
] as const;
export const Route=createFileRoute("/portfolio/brecho-do-vidro")({
 server: { handlers: { POST: async ({ request }) => {
   const { handlePortfolioMessageHandoff } = await import("@/lib/portfolio-message-handoff.server");
   return handlePortfolioMessageHandoff(request, slug);
 } } },
 head:()=>({
   meta:[{title},{name:"description",content:description},{name:"robots",content:"index,follow,max-image-preview:large"},{property:"og:title",content:title},{property:"og:description",content:description},{property:"og:type",content:"website"},{property:"og:url",content:url},{property:"og:image",content:"https://0web.com.br"+base+"social.jpg"},{property:"og:image:alt",content:"Fotografia editorial licenciada de peças de vidro em oficina, Nenad Stojković"},{property:"og:image:width",content:"1200"},{property:"og:image:height",content:"630"},{name:"twitter:card",content:"summary_large_image"},{name:"twitter:image",content:"https://0web.com.br"+base+"social.jpg"}],
   links:[{rel:"canonical",href:url}],scripts:[{type:"application/ld+json",children:graph([organizationNode(),breadcrumbNode([{name:"Início",path:"/"},{name:"Portfólio",path:"/portfolio"},{name,path:"/portfolio/"+slug}]),{"@type":"WebPage","@id":url+"#page",url,name:title,description,inLanguage:"pt-BR",about:{"@id":url+"#local"}},{"@type":"LocalBusiness","@id":url+"#local",name,address:{"@type":"PostalAddress",streetAddress:"Rua Desembargador Antônio de Paula, 421",addressLocality:"Curitiba",addressRegion:"PR",postalCode:"81730-380",addressCountry:"BR"}}])}],
 }),component:BrechoPortfolio,
});
function Credit({index}:{index:number}){
 const c=credits[index];return <small className="bdv-credit"><a href={c.source} target="_blank" rel="noopener noreferrer">{c.title} · {c.author}</a> · <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a> · {c.changes}.</small>;
}
function BrechoPortfolio(){
 const root=useRef<HTMLDivElement>(null),audio=useRef<HTMLAudioElement>(null),formTarget=useRef<HTMLElement>(null);
 const visitor=useNativePortfolioVisitorLocation(root,"brecho-vidro-geo","dark");
 const [playing,setPlaying]=useState(false),[kind,setKind]=useState("Placa de vidro"),[width,setWidth]=useState(""),[height,setHeight]=useState(""),[thickness,setThickness]=useState(""),[quantity,setQuantity]=useState("1"),[use,setUse]=useState(""),[details,setDetails]=useState("");
 const [review,setReview]=useState(false),[message,setMessage]=useState(""),[status,setStatus]=useState(""),[consent,setConsent]=useState(false);
 useEffect(()=>{
   const el=root.current;if(!el)return;const reduced=matchMedia("(prefers-reduced-motion: reduce)");let raf=0;
   const scenes=[...el.querySelectorAll<HTMLElement>(".bdv-depth")];
   function paint(){raf=0;for(const scene of scenes){const r=scene.getBoundingClientRect(),p=reduced.matches?0:Math.max(-1,Math.min(1,(innerHeight*.5-r.top-r.height*.5)/(innerHeight*.7)));scene.style.setProperty("--glass-scroll",p.toFixed(3))}}
   function request(){if(!raf)raf=requestAnimationFrame(paint)}
   window.addEventListener("scroll",request,{passive:true});window.addEventListener("resize",request);reduced.addEventListener("change",request);request();
   return()=>{window.removeEventListener("scroll",request);window.removeEventListener("resize",request);reduced.removeEventListener("change",request);if(raf)cancelAnimationFrame(raf)};
 },[]);
 useEffect(()=>{
   const el=audio.current;if(!el||matchMedia("(prefers-reduced-motion: reduce)").matches)return;el.volume=.15;
   const start=()=>el.play().catch(()=>{/* Autoplay blocked until gesture. */});
   const activate=(e:Event)=>{if(!(e.target as Element|null)?.closest?.(".bdv-sound"))start()};
   start();document.addEventListener("pointerdown",activate,{once:true});return()=>{document.removeEventListener("pointerdown",activate);el.pause()};
 },[]);
 function toggle(){const el=audio.current;if(!el)return;el.volume=.15;if(el.paused)el.play().catch(()=>setPlaying(false));else el.pause()}
 function choose(k:string){setKind(k);setReview(false);setConsent(false);setStatus("");formTarget.current?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"})}
 function draft(e:FormEvent){
    e.preventDefault();const frame=portfolioMessageFrame(url);
    setMessage(["*CONSULTA AO BRECHÓ DO VIDRO*","","Olá, Brechó do Vidro! Tudo bem?","Vim pela página e gostaria de consultar uma peça de vidro.",...frame.opening,...portfolioVisitorOrigin(visitor.read.current),"","Tipo: "+kind,"Largura: "+(width?width+" cm":"a confirmar"),"Altura/comprimento: "+(height?height+" cm":"a confirmar"),"Espessura: "+(thickness?thickness+" mm":"a confirmar"),"Quantidade: "+quantity,...(use.trim()?["Finalidade: "+use.trim()]:[]),...(details.trim()?["Observação: "+details.trim()]:[]),"","Podem confirmar disponibilidade, medidas, condições da peça e orientar o atendimento?"].join("\n")+frame.footer);
    setReview(true);setConsent(false);setStatus("");
 }
 const copy=async()=>{try{await navigator.clipboard.writeText(message);setStatus("Consulta copiada. Nada foi enviado ou armazenado.")}catch{const el=root.current?.querySelector<HTMLTextAreaElement>(".bdv-review textarea");el?.focus();el?.select();setStatus("Texto selecionado. Use a opção Copiar do dispositivo.")}};
 const w=Number(width),h=Number(height),calc=width!==""&&height!==""&&w>0&&h>0;
 return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name} contactFloatingEnabled={false} conversionNarrativeEnabled={false} seoContextOverride={{city:"Curitiba",state:"PR",neighborhood:"Boqueirão"}}>
 <div className="bdv" ref={root}>
  <audio ref={audio} src={base+"reflexo.ogg"} loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
  <header className="bdv-nav"><a href="#bdv-top" className="bdv-wordmark"><span className="bdv-symbol" aria-hidden="true"><i/><i/><i/></span><span>BRECHÓ <small>DO VIDRO</small></span></a><nav aria-label="Seções"><a href="#bdv-material">Materiais</a><a href="#bdv-local">Endereço</a><a href="#bdv-consulta">Consulta</a></nav><button className="bdv-sound" onClick={toggle} aria-pressed={playing}>{playing?"Pausar som":"Ativar som"}</button></header>
  <main id="bdv-top">
   <section className="bdv-hero bdv-depth"><div className="bdv-photo"><img src={base+"hero.webp"} alt="Foto editorial de placas de vidro empilhadas em uma oficina, Nenad Stojković; não é estoque do estabelecimento" width="1500" height="1000" fetchPriority="high"/><div className="bdv-glare"/></div><div className="bdv-prism" aria-hidden="true"><i/><i/><i/></div>
   <div className="bdv-hero-copy"><span className="bdv-label">BRECHÓ DO VIDRO · BOQUEIRÃO / CURITIBA</span><h1>Vidro. <br/><em>Outra perspectiva.</em></h1><p>Uma consulta começa pela peça certa: tipo, medidas, espessura e finalidade.</p><button className="bdv-btn" onClick={()=>choose("Placa de vidro")}>Montar consulta de vidro ↗</button><p className="bdv-note">Portfólio independente 0WEB · fotografias editoriais licenciadas, sem estoque comprovado.</p></div><div className="bdv-hero-credit"><Credit index={0}/></div></section>
   <section className="bdv-manifesto" id="bdv-material"><div><span className="bdv-label">01 / SUPERFÍCIE</span><h2>A luz<br/>entre camadas.</h2></div><p>O vidro assume formas diferentes. Antes de comprar ou reutilizar, descreva a necessidade, a medida e a condição buscada. Confirme o material, suas limitações e o atendimento com a loja.</p></section>
   <section className="bdv-material bdv-depth"><div className="bdv-material-art"><img src={base+"painel.webp"} alt="Fotografia editorial de painel de vidro com luz e geometria, de James Postema" width="1500" height="874" loading="lazy"/><div className="bdv-trace" aria-hidden="true"/><span>FIG. 01 · PAINEL</span></div><div className="bdv-material-copy"><span className="bdv-label">02 / FORMATOS</span><h3>Uma peça, muitas perguntas.</h3><p>Placas, tampos, espelhos e outros formatos entram aqui como tipos de consulta, não como lista de peças em estoque.</p><div className="bdv-type-actions"><button onClick={()=>choose("Placa de vidro")}>Placa ↗</button><button onClick={()=>choose("Tampo / peça circular")}>Tampo ↗</button><button onClick={()=>choose("Espelho")}>Espelho ↗</button></div><Credit index={1}/></div></section>
   <section className="bdv-measure bdv-depth"><div className="bdv-drawing" aria-hidden="true"><div className="bdv-ruler-h">← — LARGURA — →</div><div className="bdv-ruler-v">← — ALTURA — →</div><div className="bdv-plate"><i/><i/><i/></div><div className="bdv-thickness">ESPESSURA / MM ↗</div></div><div><span className="bdv-label">03 / MEDIDAS</span><h3>Detalhe é tudo.</h3><p>Informe apenas as medidas que sabe. O formulário não recomenda espessura ou segurança estrutural: a avaliação das condições e aplicação deve ser feita por quem conhece a peça.</p><button className="bdv-btn" onClick={()=>choose("Outra peça")}>Preparar medidas ↗</button></div></section>
   <section id="bdv-local" className="bdv-location"><div><span className="bdv-label">BOQUEIRÃO</span><h2>Onde procurar.</h2></div><div><address><strong>Rua Desembargador Antônio de Paula, 421</strong><br/>Boqueirão · Curitiba — PR<br/>CEP 81730-380</address><p>Imagem pública do Street View de abril de 2025 mostra o letreiro Brechó do Vidro e o contato anunciado naquele momento, (41) 98478-1959. O canal comercial foi confirmado para uso neste portfólio em 22/12/2026. A página abre o WhatsApp apenas após a revisão; não confirma atendimento, resposta ou disponibilidade de peças.</p><div className="bdv-type-actions"><a className="bdv-btn" href={map} target="_blank" rel="noopener noreferrer">Como chegar ↗</a><a className="bdv-outline" href={street} target="_blank" rel="noopener noreferrer">Ver fachada de referência ↗</a></div></div></section>
   <section className="bdv-consult" id="bdv-consulta" ref={formTarget}><div><span className="bdv-label">FICHA DE CONSULTA</span><h2>Especifique<br/>sua peça.</h2><p>Monte a pergunta, revise e escolha copiar ou abrir o WhatsApp comercial. Nada é enviado automaticamente ou armazenado; atendimento, preços e disponibilidade precisam de confirmação.</p><div className="bdv-mini" aria-hidden="true"><div className="bdv-mini-pane" style={{aspectRatio:calc?Math.max(.3,Math.min(3,w/h)):1.4}}/><span>{width?width+" cm":"Largura"} × {height?height+" cm":"Altura"}</span></div>{calc&&kind!=="Tampo / peça circular"&&<p className="bdv-area">Área geométrica retangular aproximada: {(w*h/10000).toLocaleString("pt-BR",{maximumFractionDigits:3})} m² por peça. Não é cálculo técnico ou orçamento.</p>}</div>
    <form className="bdv-form" onSubmit={draft} hidden={review}><label>Tipo de peça<select value={kind} onChange={e=>setKind(e.target.value)}><option>Placa de vidro</option><option>Tampo / peça circular</option><option>Espelho</option><option>Outra peça</option><option>Não sei ainda</option></select></label><div className="bdv-fields"><label>Largura (cm)<input type="number" min=".1" max="2000" step=".1" placeholder="Se souber" value={width} onChange={e=>setWidth(e.target.value)}/></label><label>Altura / comprimento (cm)<input type="number" min=".1" max="2000" step=".1" placeholder="Se souber" value={height} onChange={e=>setHeight(e.target.value)}/></label><label>Espessura (mm)<input type="number" min=".1" max="100" step=".1" placeholder="Se souber" value={thickness} onChange={e=>setThickness(e.target.value)}/></label><label>Quantidade<input type="number" min="1" max="999" value={quantity} required onChange={e=>setQuantity(e.target.value)}/></label></div><label>Finalidade (opcional)<input maxLength={140} value={use} onChange={e=>setUse(e.target.value)}/></label><div data-visitor-location/><label>Observação (opcional)<input maxLength={250} value={details} onChange={e=>setDetails(e.target.value)}/></label><button type="submit" className="bdv-btn">Revisar consulta ↗</button></form>
    <form className="bdv-form bdv-review" hidden={!review} method="post" action="/portfolio/brecho-do-vidro" target="_blank" rel="noopener noreferrer" onSubmit={e=>{if(!review||!consent||!message.trim()||message.length>1800)e.preventDefault()}}><h3>Confira os detalhes.</h3><label>Mensagem editável<textarea name="message" rows={12} maxLength={1800} required value={message} onChange={e=>{setMessage(e.target.value);setConsent(false)}}/></label><button type="button" className="bdv-outline" onClick={copy}>Copiar consulta</button><button type="button" className="bdv-outline" onClick={()=>{setReview(false);setConsent(false);setStatus("")}}>Editar respostas</button><p>Ao continuar, o WhatsApp abre com a mensagem revisada. Você decide se deseja enviá-la.</p><label className="bdv-consent"><input type="checkbox" name="consent" value="yes" required checked={consent} onChange={e=>setConsent(e.target.checked)}/> Revisei os dados e quero abrir o WhatsApp comercial.</label><button type="submit" className="bdv-btn" disabled={!consent||!message.trim()}>Abrir WhatsApp ↗</button><p role="status">{status}</p></form>
   </section>
   <section className="bdv-provenance"><h2>Créditos e localização</h2><p>Fotos reais de acervo licenciado, usadas como referência visual do material. Não são fotos do Brechó do Vidro, de seu estoque ou de seus trabalhos. A fachada é consultável na fonte pública <a href={street} target="_blank" rel="noopener noreferrer">Google Street View</a> sem reprodução de imagem. Atribuições:</p><ul>{credits.map((c,i)=><li key={c.title}><Credit index={i}/></li>)}</ul></section>
  </main><button className="bdv-float" onClick={()=>choose("Placa de vidro")}>Montar consulta ↗</button>{visitor.field}
 </div></PortfolioStandardShell>;
}
