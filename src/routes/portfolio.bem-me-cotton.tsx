import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNativePortfolioVisitorLocation } from "@/components/portfolio/NativePortfolioVisitorLocation";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
import { portfolioMessageFrame } from "@/lib/portfolio-message-frame";
import { portfolioVisitorOrigin } from "@/lib/portfolio-visitor-origin";
import "./bem-me-cotton-portfolio.css";

const slug="bem-me-cotton",name="Bem Me Cotton",base="/images/"+slug+"/";
const url="https://0web.com.br/portfolio/"+slug,title=name+" | Vestuário e acessórios, Bacacheri";
const description="Conheça a proposta editorial para Bem Me Cotton, comércio cadastrado no Bacacheri, Curitiba. Consulte localização cadastral e prepare uma pergunta sobre vestuário e acessórios.";
const map="https://www.google.com/maps/search/?api=1&query=Rua+Estados+Unidos+462+Bacacheri+Curitiba+PR+82510-050";
const credit=[
  {picture:"Arara de roupas",author:"UNIFORM Studio",source:"https://commons.wikimedia.org/wiki/File:Clothes_rack.jpg",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"recorte e compressão"},
  {picture:"Jeans",author:"Peter Griffin",source:"https://commons.wikimedia.org/wiki/File:Clothing_Rack_of_Jeans.jpg",license:"CC0 1.0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/",changes:"redimensionamento e compressão"},
  {picture:"Textura de tecido",author:"D. Sharon Pruitt (Pink Sherbet Photography)",source:"https://commons.wikimedia.org/wiki/File:Blue_Cotton_Fabric_Texture_Free_Creative_Commons_(6962342861).jpg",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"redimensionamento e compressão"},
  {picture:"Arara fotografada em filme",author:"Matthew Paul Argall",source:"https://commons.wikimedia.org/wiki/File:Clothes_on_the_rack_(27547145535).jpg",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"redimensionamento e compressão"},
  {picture:"Camisas e casacos",author:"Crew / Unsplash",source:"https://commons.wikimedia.org/wiki/File:Hanging_shirts_and_jackets_(Unsplash).jpg",license:"CC0 1.0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/",changes:"redimensionamento e compressão"},
] as const;

export const Route=createFileRoute("/portfolio/bem-me-cotton")({
 head:()=>({
   meta:[{title},{name:"description",content:description},{name:"robots",content:"index,follow,max-image-preview:large"},{property:"og:title",content:title},{property:"og:description",content:description},{property:"og:type",content:"website"},{property:"og:url",content:url},{property:"og:image",content:"https://0web.com.br"+base+"social.jpg"},{property:"og:image:alt",content:"Fotografia editorial de arara de vestuário, UNIFORM Studio, CC BY 2.0"},{property:"og:image:width",content:"1200"},{property:"og:image:height",content:"630"},{name:"twitter:card",content:"summary_large_image"},{name:"twitter:image",content:"https://0web.com.br"+base+"social.jpg"}],
   links:[{rel:"canonical",href:url}],scripts:[{type:"application/ld+json",children:graph([organizationNode(),breadcrumbNode([{name:"Início",path:"/"},{name:"Portfólio",path:"/portfolio"},{name,path:"/portfolio/"+slug}]),{"@type":"WebPage","@id":url+"#page",url,name:title,description,inLanguage:"pt-BR",about:{"@id":url+"#entidade"}},{"@type":"Organization","@id":url+"#entidade",name,address:{"@type":"PostalAddress",streetAddress:"Rua Estados Unidos, 462",addressLocality:"Curitiba",addressRegion:"PR",postalCode:"82510-050",addressCountry:"BR"}}])}],
 }),component:BemPortfolio,
});

function Attribution({index}:{index:number}){
 const c=credit[index];return <small className="bmc-credit">{c.picture} · <a href={c.source} target="_blank" rel="noopener noreferrer">{c.author}</a> · <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a> · {c.changes}.</small>;
}
function BemPortfolio(){
 const root=useRef<HTMLDivElement>(null),audio=useRef<HTMLAudioElement>(null),formTarget=useRef<HTMLElement>(null);
 const visitor=useNativePortfolioVisitorLocation(root,"bem-cotton-geo","light");
 const [interest,setInterest]=useState("Consultar vestuário"),[size,setSize]=useState("Não sei ainda"),[color,setColor]=useState("Sem preferência"),[note,setNote]=useState("");
 const [playing,setPlaying]=useState(false),[review,setReview]=useState(false),[message,setMessage]=useState(""),[status,setStatus]=useState("");
 useEffect(()=>{
   const el=root.current;if(!el)return;let raf=0;const mq=matchMedia("(prefers-reduced-motion: reduce)");
   const samples=[...el.querySelectorAll<HTMLElement>(".bmc-depth")];
   function tick(){raf=0;for(const item of samples){const bounds=item.getBoundingClientRect();const p=mq.matches?0:Math.max(-1,Math.min(1,(innerHeight*.55-bounds.top-bounds.height*.5)/innerHeight));item.style.setProperty("--drift",p.toFixed(3))}}
   function request(){if(!raf)raf=requestAnimationFrame(tick)}
   window.addEventListener("scroll",request,{passive:true});window.addEventListener("resize",request);mq.addEventListener("change",request);request();
   return()=>{window.removeEventListener("scroll",request);window.removeEventListener("resize",request);mq.removeEventListener("change",request);if(raf)cancelAnimationFrame(raf)};
 },[]);
 useEffect(()=>{
   const voice=audio.current;if(!voice||matchMedia("(prefers-reduced-motion: reduce)").matches)return;voice.volume=.16;
   const start=()=>voice.play().catch(()=>{/* Browser may require user interaction. */});const activate=(e:Event)=>{if(!(e.target as Element|null)?.closest?.(".bmc-audio"))start()};
   start();document.addEventListener("pointerdown",activate,{once:true});return()=>{document.removeEventListener("pointerdown",activate);voice.pause()};
 },[]);
 function toggle(){const voice=audio.current;if(!voice)return;voice.volume=.16;if(voice.paused)voice.play().catch(()=>setPlaying(false));else voice.pause()}
 function choose(value:string){setInterest(value);setReview(false);setStatus("");formTarget.current?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}
 function build(e:FormEvent){e.preventDefault();const frame=portfolioMessageFrame(url);
   setMessage(["*CONSULTA À BEM ME COTTON*","","Olá! Tudo bem?","Vim pela página da Bem Me Cotton e quero saber mais sobre vestuário e acessórios.",...frame.opening,...portfolioVisitorOrigin(visitor.read.current),"","Interesse: "+interest,"Tamanho de interesse: "+size,"Preferência de cor: "+color,...(note.trim()?["Observação: "+note.trim()]:[]),"","Podem confirmar opções, tamanhos, valores e canal de atendimento?"].join("\n")+frame.footer);
   setReview(true);setStatus("");
 }
 const copy=async()=>{try{await navigator.clipboard.writeText(message);setStatus("Consulta copiada. Nada foi enviado ou armazenado.")}catch{const el=root.current?.querySelector<HTMLTextAreaElement>(".bmc-review textarea");el?.focus();el?.select();setStatus("Texto selecionado. Use a opção Copiar do dispositivo.")}};
 return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name} contactFloatingEnabled={false} conversionNarrativeEnabled={false} seoContextOverride={{city:"Curitiba",state:"PR",neighborhood:"Bacacheri"}}>
 <div className="bmc" ref={root}>
  <audio ref={audio} src={base+"atelier.ogg"} loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
  <header className="bmc-nav"><a className="bmc-brand" href="#bmc-top">bem me <i>cotton.</i></a><nav aria-label="Seções"><a href="#bmc-editorial">Editorial</a><a href="#bmc-local">Endereço</a><a href="#bmc-consulta">Consulta</a></nav><button className="bmc-audio" aria-pressed={playing} onClick={toggle}>{playing?"Pausar som":"Ativar som"}</button></header>
  <main id="bmc-top">
   <section className="bmc-cover bmc-depth">
    <div className="bmc-spine"><span>EDIÇÃO 01</span><span>CURITIBA · PR</span></div>
    <div className="bmc-cover-copy"><span className="bmc-eyebrow">BEM ME COTTON · VESTUÁRIO</span><h1>O vestir<br/><i>em movimento.</i></h1><div className="bmc-cover-rule" aria-hidden="true"><span>FORMA</span><span>MATÉRIA</span><span>PROPORÇÃO</span></div><p>Texturas, proporções e escolhas pessoais. Um olhar editorial sobre o universo do vestuário e dos acessórios.</p><button className="bmc-btn" onClick={()=>choose("Consultar vestuário")}>Preparar consulta <span>↗</span></button><p className="bmc-note">Portfólio independente 0WEB. As imagens são fotografias editoriais licenciadas, não fotos da loja nem catálogo de estoque.</p></div>
    <figure className="bmc-cover-photo"><div className="bmc-photo-wrap"><div className="bmc-layer" aria-hidden="true"/><img className="bmc-cover-main" src={base+"atelier-editorial.webp"} width="860" height="1374" fetchPriority="high" alt="Camisas e casacos em cabides acima de um baú de madeira, fotografia editorial de Crew"/><div className="bmc-inset"><img src={base+"hero.webp"} width="1320" height="1190" loading="lazy" alt="Detalhe de uma arara de roupas em fotografia editorial de UNIFORM Studio"/><span aria-hidden="true">RECORTE 01 / FORMA</span></div><span className="bmc-edition" aria-hidden="true">VOL.<br/>01</span><div className="bmc-cover-stitch" aria-hidden="true"/></div><figcaption><Attribution index={4}/><Attribution index={0}/></figcaption></figure>
   </section>
   <section className="bmc-opening" id="bmc-editorial"><div className="bmc-issue">01<br/>—03</div><div><span className="bmc-eyebrow">UM OLHAR / TRÊS CAPÍTULOS</span><h2>O estilo começa<br/>com uma escolha.</h2><p>Explore referências visuais de vestuário, matérias e combinações. Use a consulta para perguntar à empresa sobre o que realmente está disponível.</p></div></section>
   <section className="bmc-spread bmc-depth bmc-spread-a"><div className="bmc-stack"><figure><div className="bmc-image"><img src={base+"filme.webp"} width="1500" height="1096" loading="lazy" alt="Arara de roupas fotografada em filme, editorial de Matthew Paul Argall"/></div><figcaption><Attribution index={3}/></figcaption></figure><div className="bmc-label-float" aria-hidden="true">01<br/><i>FORMA</i></div></div><div className="bmc-spread-copy"><span className="bmc-eyebrow">01 / SILHUETA</span><h3>Desenhe seu jeito.</h3><p>Qual peça faz sentido para você? Informe o tipo de vestuário ou acessório que gostaria de consultar.</p><button className="bmc-btn" onClick={()=>choose("Consultar vestuário")}>Consultar peças ↗</button></div></section>
   <section className="bmc-spread bmc-depth bmc-spread-b"><div className="bmc-spread-copy"><span className="bmc-eyebrow">02 / PROPORÇÃO</span><h3>Conforto é uma pergunta.</h3><p>Prepare dúvidas sobre medidas, tamanhos e caimento. Nenhum modelo ou grade está anunciado como disponível.</p><button className="bmc-btn" onClick={()=>choose("Consultar tamanhos e medidas")}>Consultar medidas ↗</button></div><div className="bmc-stack"><figure><div className="bmc-image"><img src={base+"jeans.webp"} width="1500" height="994" loading="lazy" alt="Fotografia editorial de peças jeans em arara, de Peter Griffin"/></div><figcaption><Attribution index={1}/></figcaption></figure><div className="bmc-label-float" aria-hidden="true">02<br/><i>MEDIDA</i></div></div></section>
   <section className="bmc-texture bmc-depth"><div className="bmc-texture-back"><img src={base+"texture.webp"} width="1400" height="933" loading="lazy" alt="Fotografia macro de textura têxtil azul de D. Sharon Pruitt"/></div><div className="bmc-ribbon" aria-hidden="true"/><div className="bmc-texture-copy"><span className="bmc-eyebrow">03 / MATÉRIA</span><h3>O toque muda tudo.</h3><p>Acabamento, cor, tecido e sensação: anote sua preferência e pergunte quais opções estão disponíveis. A textura desta foto é referência, não amostra de produto da empresa.</p><button className="bmc-btn" onClick={()=>choose("Consultar tecidos e cores")}>Consultar detalhes ↗</button><Attribution index={2}/></div></section>
   <section className="bmc-local" id="bmc-local"><div><span className="bmc-eyebrow">ENDEREÇO CADASTRAL</span><h2>Uma referência<br/>no Bacacheri.</h2></div><div><address><strong>Rua Estados Unidos, 462</strong><br/>Bacacheri · Curitiba — PR<br/>CEP 82510-050</address><p>Endereço do cadastro empresarial. Atendimento presencial, horários, marca comercial e canal devem ser confirmados; o mapa não indica loja aberta ao público.</p><a className="bmc-btn" href={map} target="_blank" rel="noopener noreferrer">Ver localização no mapa ↗</a></div></section>
   <section id="bmc-consulta" className="bmc-consult" ref={formTarget}><div><span className="bmc-eyebrow">A CONSULTA É SUA</span><h2>Escolhas que<br/>fazem sentido.</h2><p>O canal digital não está confirmado. Organize e copie suas perguntas; nada é enviado ou salvo pela página.</p></div>
    <form className="bmc-form" onSubmit={build} hidden={review}><label>O que quer consultar?<select value={interest} onChange={e=>setInterest(e.target.value)}><option>Consultar vestuário</option><option>Consultar acessórios</option><option>Consultar tamanhos e medidas</option><option>Consultar tecidos e cores</option><option>Consultar atendimento</option></select></label><div className="bmc-fields"><label>Tamanho de interesse<select value={size} onChange={e=>setSize(e.target.value)}><option>Não sei ainda</option><option>PP / P</option><option>M</option><option>G / GG</option><option>Outra medida</option><option>Não se aplica</option></select></label><label>Preferência de cor<select value={color} onChange={e=>setColor(e.target.value)}><option>Sem preferência</option><option>Claros</option><option>Escuros</option><option>Neutros</option><option>Coloridos</option></select></label></div><div data-visitor-location/><label>Observação (opcional)<input maxLength={250} value={note} onChange={e=>setNote(e.target.value)}/></label><button className="bmc-btn" type="submit">Revisar consulta ↗</button></form>
    <div className="bmc-form bmc-review" hidden={!review}><h3>Revise suas preferências.</h3><label>Mensagem editável<textarea rows={10} value={message} onChange={e=>setMessage(e.target.value)}/></label><button className="bmc-btn" onClick={copy}>Copiar consulta ↗</button><button className="bmc-edit" onClick={()=>{setReview(false);setStatus("")}}>Editar respostas</button><p role="status">{status}</p></div>
   </section>
   <section className="bmc-provenance" aria-labelledby="bmc-credits"><h2 id="bmc-credits">Créditos editoriais</h2><p>Fotografias reais licenciadas e importadas de Wikimedia Commons; usadas como referências de estilo. Não são fotos da empresa, funcionários, fachada ou catálogo. Atribuições e licenças:</p><ul>{credit.map((c,i)=><li key={c.picture}><Attribution index={i}/></li>)}</ul></section>
  </main><button type="button" className="bmc-float" onClick={()=>choose("Consultar vestuário")}>Consultar ↗</button>
  {visitor.field}
 </div></PortfolioStandardShell>;
}
