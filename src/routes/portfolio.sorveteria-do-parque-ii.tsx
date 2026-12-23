import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useNativePortfolioVisitorLocation } from "@/components/portfolio/NativePortfolioVisitorLocation";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
import { portfolioMessageFrame } from "@/lib/portfolio-message-frame";
import { portfolioVisitorOrigin } from "@/lib/portfolio-visitor-origin";
import "./sorveteria-parque-ii.css";

const slug="sorveteria-do-parque-ii", name="Sorveteria do Parque II";
const url="https://0web.com.br/portfolio/"+slug, base="/images/"+slug+"/";
const title=name+" | Bacacheri, Curitiba";
const description="Veja a localização cadastral da Sorveteria do Parque II no Bacacheri, em Curitiba, e prepare uma consulta sobre funcionamento e disponibilidade.";
const map="https://www.google.com/maps/search/?api=1&query=Rua+Estados+Unidos+415+Bacacheri+Curitiba+PR+82510-050";
const registry="https://maiscnpj.com.br/cnpj/70348392000160-sorveteria-do-parque-ii-ltda";
const credits=[
 {name:"Ice cream in cup with sprinkles and spoon",author:"Leah Kelley",source:"https://commons.wikimedia.org/wiki/File:Ice_cream_in_cup_with_sprinkles_and_spoon.jpg",license:"CC0 1.0",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/",changes:"redimensionamento, recorte e compressão"},
 {name:"Blueberry ice cream cone",author:"m01229",source:"https://commons.wikimedia.org/wiki/File:Blueberry_ice_cream_cone_(8745182597).jpg",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"recorte e compressão"},
 {name:"Ice Cream Sundae",author:"Zechariah Judy",source:"https://commons.wikimedia.org/wiki/File:Ice_Cream_Sundae.jpg",license:"CC BY 2.0",licenseUrl:"https://creativecommons.org/licenses/by/2.0/",changes:"redimensionamento e compressão"},
] as const;
export const Route=createFileRoute("/portfolio/sorveteria-do-parque-ii")({
  head:()=>({
    meta:[{title},{name:"description",content:description},{name:"robots",content:"index,follow,max-image-preview:large"},{property:"og:title",content:title},{property:"og:description",content:description},{property:"og:type",content:"website"},{property:"og:url",content:url},{property:"og:image",content:"https://0web.com.br"+base+"social.jpg"},{property:"og:image:alt",content:"Fotografia editorial licenciada de sorvete em copo, de Leah Kelley"},{property:"og:image:width",content:"1200"},{property:"og:image:height",content:"630"},{name:"twitter:card",content:"summary_large_image"},{name:"twitter:image",content:"https://0web.com.br"+base+"social.jpg"}],
    links:[{rel:"canonical",href:url}],
    scripts:[{type:"application/ld+json",children:graph([organizationNode(),breadcrumbNode([{name:"Início",path:"/"},{name:"Portfólio",path:"/portfolio"},{name,path:"/portfolio/"+slug}]),{"@type":"WebPage","@id":url+"#page",url,name:title,description,inLanguage:"pt-BR",about:{"@id":url+"#negocio"}},{"@type":"Organization","@id":url+"#negocio",name,address:{"@type":"PostalAddress",streetAddress:"Rua Estados Unidos, 415",addressLocality:"Curitiba",addressRegion:"PR",postalCode:"82510-050",addressCountry:"BR"}}])}],
  }),component:ParquePortfolio,
});

const chapters=[
  {index:"01",key:"sorvete",name:"Um momento fresco.",caption:"A primeira pergunta é simples: quais opções estão disponíveis?",action:"Consultar sorvetes",image:"cone.webp",alt:"Fotografia editorial licenciada de sorvete em cone",color:"moss"},
  {index:"02",key:"taca",name:"Uma pausa para compartilhar.",caption:"Pergunte sobre porções, recipientes e sugestões para mais pessoas.",action:"Consultar porções",image:"taca.webp",alt:"Fotografia editorial licenciada de taça de sorvete, sem representar o cardápio atual",color:"cream"},
  {index:"03",key:"retirada",name:"Leve o frescor com você.",caption:"Quer entender se há possibilidade de retirada? Prepare sua pergunta para confirmar.",action:"Consultar retirada",image:"retirada.webp",alt:"Fotografia editorial licenciada de copo de sorvete, sem indicar serviço confirmado",color:"peach"},
] as const;

function ParquePortfolio(){
  const root=useRef<HTMLDivElement>(null), audio=useRef<HTMLAudioElement>(null), reviewTitle=useRef<HTMLHeadingElement>(null);
  const visitor=useNativePortfolioVisitorLocation(root,"parque-ii-geo","light");
  const [playing,setPlaying]=useState(false),[interest,setInterest]=useState("Consultar funcionamento"),[amount,setAmount]=useState("1"),[extra,setExtra]=useState(""),[message,setMessage]=useState(""),[review,setReview]=useState(false),[status,setStatus]=useState("");
  useEffect(()=>{
    const el=root.current;if(!el)return;
    const film=el.querySelector<HTMLElement>(".spii-film");if(!film)return;
    const reduced=matchMedia("(prefers-reduced-motion: reduce)");
    let raf=0;
    el.classList.add("spii-motion");
    function update(){
      raf=0;if(!film)return;
      const rect=film.getBoundingClientRect(), mobile=window.innerWidth<760;
      const p=reduced.matches?0:Math.max(0,Math.min(1,-rect.top/Math.max(1,rect.height-window.innerHeight)));
      film.style.setProperty("--pan",String(p)); film.style.setProperty("--travel",mobile?"0":String(-p*66.66667)+"%");
      const landscape=el?.querySelector<HTMLElement>(".spii-landscape");
      if(landscape){const r=landscape.getBoundingClientRect();const v=reduced.matches?0:Math.max(-1,Math.min(1,(innerHeight*.5-r.top-r.height*.5)/(innerHeight*.6+r.height*.5)));landscape.style.setProperty("--landscape-p",v.toFixed(3))}
      const hero=el?.querySelector<HTMLElement>(".spii-hero");
      if(hero){const v=reduced.matches?0:Math.max(0,Math.min(1,-hero.getBoundingClientRect().top/hero.clientHeight));hero.style.setProperty("--hero-progress",String(v))}
      const cards=film.querySelectorAll<HTMLElement>(".spii-chapter");
      cards.forEach((card,i)=>{const b=card.getBoundingClientRect();const d=reduced.matches?0:mobile?Math.max(-1,Math.min(1,(innerHeight/2-b.top-b.height/2)/innerHeight)):(p*2-i);card.style.setProperty("--local",String(d))})
    }
    function request(){if(!raf)raf=requestAnimationFrame(update)}
    function onFocus(e:FocusEvent){
      if(window.innerWidth<760||reduced.matches||!film)return;
      const card=(e.target as Element|null)?.closest(".spii-chapter");if(!card)return;
      const index=[...film.querySelectorAll(".spii-chapter")].indexOf(card);
      if(index>=0&&Math.abs(card.getBoundingClientRect().left)>innerWidth*.4){const y=film.getBoundingClientRect().top+scrollY+(film.offsetHeight-innerHeight)*index/2;window.scrollTo({top:y,behavior:"auto"});}
    }
    window.addEventListener("scroll",request,{passive:true});window.addEventListener("resize",request);reduced.addEventListener("change",request);film.addEventListener("focusin",onFocus);request();
    return()=>{window.removeEventListener("scroll",request);window.removeEventListener("resize",request);reduced.removeEventListener("change",request);if(raf)cancelAnimationFrame(raf);film.removeEventListener("focusin",onFocus);el.classList.remove("spii-motion")};
  },[]);
  useEffect(()=>{
    const el=audio.current;if(!el||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    el.volume=.18;const start=()=>el.play().catch(()=>{/* Browser may require a gesture. */});
    const activate=(e:Event)=>{if(!(e.target as Element|null)?.closest?.(".spii-sound"))start()};
    start();document.addEventListener("pointerdown",activate,{once:true});
    return()=>{document.removeEventListener("pointerdown",activate);el.pause()};
  },[]);
  const toggle=()=>{const el=audio.current;if(!el)return;el.volume=.18;if(el.paused)el.play().catch(()=>setPlaying(false));else el.pause()};
  function choose(value:string){setInterest(value);setReview(false);setStatus("");const target=root.current?.querySelector<HTMLElement>("#spii-consulta");target?.scrollIntoView({behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"auto":"smooth"});}
  function submit(e:FormEvent){
    e.preventDefault();const frame=portfolioMessageFrame(url);
    setMessage(["*CONSULTA À SORVETERIA DO PARQUE II*","","Olá! Tudo bem?","Vim pela página da Sorveteria do Parque II e gostaria de informações.",...frame.opening,...portfolioVisitorOrigin(visitor.read.current),"","Interesse: "+interest,"Quantidade pretendida: "+amount,...(extra.trim()?["Observação: "+extra.trim()]:[]),"","Podem confirmar funcionamento, localização de atendimento e disponibilidade?"].join("\n")+frame.footer);
    setReview(true);setStatus("");
  }
  useEffect(()=>{if(review)reviewTitle.current?.focus()},[review]);
  const copy=async()=>{try{await navigator.clipboard.writeText(message);setStatus("Consulta copiada. Nada foi enviado ou armazenado.")}catch{const el=root.current?.querySelector<HTMLTextAreaElement>(".spii-review textarea");el?.focus();el?.select();setStatus("Texto selecionado. Use a opção Copiar do seu dispositivo.")}};
  return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name} contactFloatingEnabled={false} conversionNarrativeEnabled={false} seoContextOverride={{city:"Curitiba",state:"PR",neighborhood:"Bacacheri"}}>
    <div className="spii" ref={root}>
      <audio ref={audio} src={base+"brisa.ogg"} loop preload="none" onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)}/>
      <header className="spii-nav"><a className="spii-brand" href="#spii-inicio"><span className="spii-mark" aria-hidden="true">✿</span><span>Sorveteria<br/><b>do Parque II</b></span></a><nav aria-label="Seções"><a href="#spii-endereco">Localização</a><a href="#spii-consulta">Consulta</a></nav><button className="spii-sound" aria-pressed={playing} onClick={toggle}>{playing?"Pausar som":"Ativar som"}</button></header>
      <main id="spii-inicio">
      <section className="spii-hero" aria-labelledby="spii-h1">
        <img src={base+"hero.webp"} alt="Fotografia editorial licenciada de sorvete em copo sobre mesa verde, de Leah Kelley" width="1500" height="1000" fetchPriority="high"/>
        <div className="spii-vignette"/><div className="spii-leaves" aria-hidden="true"><span>♧</span><span>❋</span><span>♧</span></div>
        <div className="spii-hero-copy"><p className="spii-label">SORVETERIA DO PARQUE II · BACACHERI</p><h1 id="spii-h1">Uma pausa<br/>ao ar livre.</h1><p>Sorveteria do Parque II. O frescor de uma ideia, inspirado nas tardes do bairro.</p><a className="spii-btn" href="#spii-consulta">Preparar consulta <span>↗</span></a><p className="spii-note">Portfólio independente 0WEB · fotos reais licenciadas, não são produtos da loja; sem cardápio confirmado.</p></div>
      </section>
      <section className="spii-intro"><div><span className="spii-label">UM PERCURSO / TRÊS MOMENTOS</span><h2>Do jardim<br/>à sua pausa.</h2></div><p>O registro empresarial aponta para o Bacacheri. Antes de planejar uma visita, confirme se o ponto está em operação, quais são as opções e o horário de atendimento.</p></section>
      <figure className="spii-landscape" aria-label="Paisagem do bairro Bacacheri">
        <img src={base+"amanhecer-bacacheri.webp"} alt="Amanhecer no lago do Parque Bacacheri, com céu rosado e reflexos da vegetação" width="1600" height="778" loading="lazy" decoding="async"/>
        <figcaption><span className="spii-label">O BAIRRO / UM REGISTRO REAL</span><h2>O céu toca a água.</h2><p>O amanhecer do Parque Bacacheri em 2019. Fotografia histórica do bairro, não do estabelecimento nem indicação de que a sorveteria funcione dentro do parque.</p><small><a href="https://commons.wikimedia.org/wiki/File:Amanhecer_no_Parque_Bacacheri.jpg" target="_blank" rel="noopener noreferrer">Jcschena — Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">CC BY-SA 4.0</a></small></figcaption>
      </figure>
      <section className="spii-film" aria-label="Percurso visual de consulta">
        <div className="spii-pin"><div className="spii-film-head"><span>TRÊS MOMENTOS</span><span>Deslize pela página ↓</span><div className="spii-progress" aria-hidden="true"><i/></div></div><div className="spii-trail">
          {chapters.map(ch=><article className={"spii-chapter spii-"+ch.color} key={ch.key}><div className="spii-picture"><div className="spii-sun" aria-hidden="true"/><img src={base+ch.image} alt={ch.alt} width={ch.key==="sorvete"?1232:ch.key==="taca"?1400:1200} height={ch.key==="sorvete"?1100:ch.key==="taca"?932:1286} loading={ch.key==="sorvete"?"eager":"lazy"} decoding="async"/><span className="spii-number" aria-hidden="true">{ch.index}</span><small>Foto editorial licenciada</small></div><div className="spii-ch-copy"><span className="spii-label">MOMENTO {ch.index}</span><h3>{ch.name}</h3><p>{ch.caption}</p><button className="spii-btn" onClick={()=>choose(ch.action)}>{ch.action} <span>↗</span></button></div></article>)}
        </div></div>
      </section>
      <section className="spii-location" id="spii-endereco"><div><span className="spii-label">LOCALIZAÇÃO CADASTRAL</span><h2>O ponto<br/>no mapa.</h2></div><div><address><strong>Rua Estados Unidos, 415</strong><br/>Bacacheri · Curitiba — PR<br/>CEP 82510-050</address><p>Endereço de <a href={registry} target="_blank" rel="noopener noreferrer">registro empresarial (CNPJ)</a>. A abertura ao público, horário e canal de atendimento ainda precisam ser confirmados. O mapa informa a localização, não garante funcionamento.</p><a className="spii-btn" href={map} target="_blank" rel="noopener noreferrer">Ver no mapa ↗</a></div></section>
      <section className="spii-consult" id="spii-consulta"><div><span className="spii-label">PREPARE SUA PERGUNTA</span><h2>O que você<br/>quer saber?</h2><p>O canal comercial digital não está confirmado. Você pode preparar, revisar e copiar uma consulta. Nada é transmitido ou armazenado.</p></div>
        <form className="spii-form" hidden={review} onSubmit={submit}><label>Interesse<select value={interest} onChange={e=>setInterest(e.target.value)}><option>Consultar funcionamento</option><option>Consultar sorvetes</option><option>Consultar porções</option><option>Consultar retirada</option><option>Outra consulta</option></select></label><label>Quantidade pretendida (se aplicável)<input type="number" min="1" max="99" value={amount} onChange={e=>setAmount(e.target.value)} required/></label><div data-visitor-location/><label>Observação opcional<input maxLength={250} value={extra} onChange={e=>setExtra(e.target.value)}/></label><button type="submit" className="spii-btn">Revisar consulta ↗</button></form>
        <div className="spii-form spii-review" hidden={!review}><h3 ref={reviewTitle} tabIndex={-1}>Revise seu texto.</h3><label>Mensagem editável<textarea rows={10} value={message} onChange={e=>setMessage(e.target.value)}/></label><button className="spii-btn" onClick={copy}>Copiar consulta ↗</button><button className="spii-edit" onClick={()=>{setReview(false);setStatus("")}}>Editar respostas</button><p role="status">{status}</p></div>
      </section>
      <section className="spii-credits"><h2>Créditos das fotos</h2><p>As fotografias reais vêm de acervos licenciados; não representam a Sorveteria do Parque II, seus produtos, seus funcionários nem fachada. Créditos e licenças:</p><ul>{credits.map(c=><li key={c.name}><a href={c.source} target="_blank" rel="noopener noreferrer">{c.name} · {c.author}</a> · <a href={c.licenseUrl} target="_blank" rel="noopener noreferrer">{c.license}</a> · {c.changes}.</li>)}</ul></section>
      </main>
      <button className="spii-float" type="button" onClick={()=>choose("Consultar funcionamento")}>Consultar ↗</button>
      {visitor.field}
    </div>
  </PortfolioStandardShell>;
}
