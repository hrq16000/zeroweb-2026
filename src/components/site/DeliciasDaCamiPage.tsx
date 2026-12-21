import {useEffect,useRef,useState,type FormEvent} from "react";
import {ArrowRight,ArrowUpRight,CakeSlice,Check,ChevronLeft,Instagram,MapPin,Minus,Package,Plus,ShoppingBag,Sparkles,Truck,X} from "lucide-react";
import {PortfolioCompositionRoot} from "@/components/portfolio/composition/PortfolioCompositionRoot";
import {GeoIntelligenceLocationField,type GeoIntelligenceLocationSelection} from "@/components/site/GeoIntelligenceLocationField";
import {PortfolioHostCredit} from "@/components/portfolio/PortfolioHostCredit";
import {PortfolioShareButton} from "@/components/site/PortfolioShareButton";
import {useServerFn} from "@tanstack/react-start";
import {prepareDeliciasOrder} from "@/lib/delicias-da-cami-handoff.functions";
import type {PortfolioComposition} from "@/lib/portfolio-composition";
import {deliciasCategories,deliciasFaq,deliciasMenu,deliciasMoney,deliciasOrder,normalizeDeliciasCart,type DeliciasCart,type DeliciasHandoffInput} from "@/lib/delicias-da-cami-order";
import "./delicias-da-cami.css";

const storageKey="0web:delicias-da-cami:cart:v1";
const storeAddress="Rua Ceará, 87 · Jardim América · Caxias do Sul — RS · 95050-110";
const imageSet=[
 {src:"https://res.cloudinary.com/dqnwlodjs/image/upload/v1797376961/0web/portfolio/delicias-da-cami/combos-doces-salgados.webp",alt:"Cartaz original dos combos de doces e salgados da Delícias da Cami, com quatro opções e preços.",title:"Combos de doces + salgados",note:"Quatro tamanhos para montar a mesa da festa.",width:784,height:1242},
 {src:"https://res.cloudinary.com/dqnwlodjs/image/upload/v1797376977/0web/portfolio/delicias-da-cami/combos-salgados-torta.webp",alt:"Cartaz original dos combos de torta e salgados da Delícias da Cami.",title:"Combos de torta + salgados",note:"Salgados acompanhados de torta por peso.",width:828,height:1472},
 {src:"https://res.cloudinary.com/dqnwlodjs/image/upload/v1797376990/0web/portfolio/delicias-da-cami/combos-doces-salgados-torta.webp",alt:"Cartaz original dos combos completos de torta, doces e salgados da Delícias da Cami.",title:"Combos completos",note:"Torta, docinhos e salgados no mesmo pedido.",width:720,height:1280},
 {src:"https://res.cloudinary.com/dqnwlodjs/image/upload/v1797377001/0web/portfolio/delicias-da-cami/combos-rosa-doces-salgados-torta.webp",alt:"Segunda arte original em preto e rosa dos combos completos da Delícias da Cami.",title:"Identidade rosa",note:"Outra versão da divulgação dos combos completos.",width:900,height:1600},
 {src:"https://res.cloudinary.com/dqnwlodjs/image/upload/v1797377013/0web/portfolio/delicias-da-cami/cardapio-salgados-doces.webp",alt:"Cartaz original com opções de cento de salgados e cento de doces da Delícias da Cami.",title:"Salgados e doces por cento",note:"Opções avulsas para completar a comemoração.",width:1024,height:1536}
];

export const composition:PortfolioComposition={
 slug:"delicias-da-cami",motionIntensity:"BALANCED",
 theme:{["--dc-gold" as any]:"#d59a32",["--dc-pink" as any]:"#e86d91",["--dc-ink" as any]:"#30211c",["--dc-cream" as any]:"#fff8ef"},
 renderCta:({children,className,placement})=><a href="#cardapio" className={className} data-cta-location={placement} data-funnel-client="delicias-da-cami" data-wa-funnel="required">{children}</a>,
 brief:{
  businessPersonality:"Acolhedora, festiva, direta e generosa.",
  creativeConcept:"Vitrine noturna de festa: cinco cartazes originais viram uma parede de cardápio e uma comanda digital.",
  visualMetaphor:"Uma mesa de comemoração iluminada por ouro e rosa sobre fundo preto.",
  spatialLanguage:"Palco editorial assimétrico, parede de cartazes, menu em prateleiras e comanda flutuante.",
  heroConcept:"Cartaz principal em moldura alta, tipografia de impacto e chamada de encomenda.",
  navigationConcept:"Âncoras curtas com acesso persistente à cesta.",
  contentRhythm:"Abertura visual → combos → cartazes originais → centos → processo → endereço → dúvidas.",
  mediaNarrative:"As cinco artes fornecidas são usadas integralmente; não há banco de imagens ou fotos substitutas.",
  proofNarrative:"Cardápio, preços, endereço e contato fornecidos; sem avaliações, horários ou promessas inventadas.",
  conversionNarrative:"Escolha → quantidade → dados mínimos → revisão → consentimento → WhatsApp.",
  motionNarrative:"Vitrine acolhedora com microinterações rápidas em filtros, quantidades e comanda; sem efeitos cinematográficos, parallax ou reveals.",
  signatureMoments:["Símbolo autoral de confeitaria junto ao lettering original da marca.","Parede editorial com as cinco artes originais.","Comanda flutuante com quantidades e subtotal atualizados."],
  compositionFingerprint:{
   heroGeometry:"poster-led asymmetric stage with tall artwork on the right and stacked editorial copy on the left",
   headerTreatment:"warm cream masthead with custom cake emblem, preserved wordmark, caramel accents and compact anchor navigation",
   sectionGraph:"night-stage→gold-ribbon→combo-shelves→five-poster-wall→cento-counter→three-step-order→local-close→faq",
   contentOrder:["proposta","combos","artes-originais","centos","pedido","localidade","duvidas"],
   gridTopology:"three-column menu shelves with category filters and a separate five-poster wall",
   mediaDistribution:"one tall complete-combo hero poster plus five independent owner-supplied poster placements",
   backgroundRhythm:"vanilla cream→white menu cards→warm poster gallery→cocoa order panel→cream local close",
   proofPlacement:"prices next to each combo, owner-supplied address beside fulfillment options",
   ctaDistribution:"hero menu anchor, per-item quantity controls, persistent cart, reviewed WhatsApp handoff",
   navigationPattern:"section anchors and native three-step order dialog",
   motionSignature:"restrained hover lift, clear quantity feedback and short button transitions; no cinematic reveal",
   closingStructure:"local address and pickup/delivery choices followed by factual FAQ and direct contact",
   roleGraph:["orientation:poster stage","selection:combo shelves","evidence:owner poster wall","decision:live cart","conversion:consented WhatsApp","local:address"],
   mediaCadence:["hero poster","combo poster wall","cento poster","typographic order guide"],
   interactionLoci:["category filters","quantity steppers","cart review","fulfillment selection","consent and WhatsApp handoff"],
   decisionAidPlacement:["prices beside each combo","live subtotal before details","freight and availability clearly pending confirmation"],
   densityRhythm:["high-impact opening","scannable combo shelves","visual poster wall","calm local close"],
   mobileCompositionStrategy:"single-column poster hero, two-column poster wall, one-column menu cards, fixed full-width cart bar and accessible bottom-sheet order dialog"
  }
 }
};

export function DeliciasDaCamiPage(){
 const prepare=useServerFn(prepareDeliciasOrder);
 async function assistedHandoff(data:DeliciasHandoffInput){
  const result=await prepare({data});
  return result.redirect;
 }
 const [cart,setCart]=useState<DeliciasCart>({});
 const [loaded,setLoaded]=useState(false);
 const [activeCategory,setActiveCategory]=useState("Todos");
 const [open,setOpen]=useState(false);
 const [step,setStep]=useState<1|2|3>(1);
 const [name,setName]=useState("");
 const [mode,setMode]=useState<"retirada"|"entrega"|"">("");
 const [street,setStreet]=useState("");const [number,setNumber]=useState("");const [district,setDistrict]=useState("");const [deliveryLocation,setDeliveryLocation]=useState<GeoIntelligenceLocationSelection|null>(null);const [extra,setExtra]=useState("");const [note,setNote]=useState("");
 const [confirmed,setConfirmed]=useState(false);const [busy,setBusy]=useState(false);const [error,setError]=useState("");
 const dialog=useRef<HTMLDialogElement>(null);const opener=useRef<HTMLElement|null>(null);const submissionLock=useRef(false);
 const order=deliciasOrder(cart);
 const visibleMenu=activeCategory==="Todos"?deliciasMenu:deliciasMenu.filter((item)=>item.category===activeCategory);

 useEffect(()=>{try{setCart(normalizeDeliciasCart(JSON.parse(localStorage.getItem(storageKey)||"{}")));}catch{/* storage optional */}setLoaded(true);},[]);
 useEffect(()=>{if(!loaded)return;try{localStorage.setItem(storageKey,JSON.stringify(cart));}catch{/* private browser */}},[cart,loaded]);
 useEffect(()=>{const current=dialog.current;if(open&&current&&!current.open)current.showModal();if(!open&&current?.open)current.close();},[open]);
 useEffect(()=>{
  if(!open)return;
  dialog.current?.querySelector<HTMLElement>("#dc-dialog-title")?.focus({preventScroll:true});
  const detail={clientKey:"delicias-da-cami"};
  window.dispatchEvent(new CustomEvent("0web:portfolio-funnel-open",{detail}));
  return()=>{window.dispatchEvent(new CustomEvent("0web:portfolio-funnel-close",{detail}));};
 },[open,step]);

 function quantity(id:string,delta:number){
  setCart((current)=>{const next={...current};const value=Math.max(0,Math.min(99,(next[id]||0)+delta));if(value)next[id]=value;else delete next[id];return next;});
  setConfirmed(false);
 }
 function showCart(){
  if(!order.count){document.getElementById("cardapio")?.scrollIntoView({behavior:"smooth",block:"start"});return;}
  opener.current=document.activeElement as HTMLElement;setStep(1);setError("");setConfirmed(false);setOpen(true);
 }
 function closeCart(){if(submissionLock.current)return;setOpen(false);opener.current?.focus({preventScroll:true});}
 function chooseDetails(event:FormEvent<HTMLFormElement>){
  event.preventDefault();
  if(!name.trim()||!mode){setError("Informe seu nome e escolha tele-entrega ou retirada.");return;}
  if(mode==="entrega"&&(![street,number,district].every((value)=>value.trim())||!deliveryLocation?.id||!deliveryLocation.city.trim()||!deliveryLocation.state.trim())){setError("Para tele-entrega, preencha o endereço e selecione uma cidade/UF válida.");return;}
  setError("");setConfirmed(false);setStep(3);
 }
 const destination=mode==="entrega"?[street.trim()+", "+number.trim(),district.trim(),deliveryLocation?deliveryLocation.city+"/"+deliveryLocation.state:"",extra.trim()].filter(Boolean).join(" · "):storeAddress;
 const fulfillment=mode==="entrega"?"Tele-entrega solicitada; área e frete a confirmar.":"Retirada solicitada no endereço informado.";
 async function finish(){
  if(submissionLock.current||!confirmed||!order.count||!mode||step!==3)return;
  if(mode==="entrega"&&(!deliveryLocation||typeof deliveryLocation.id!=="number"||!deliveryLocation.city||!deliveryLocation.state)){
   setError("Selecione uma cidade/UF oficial antes de enviar a encomenda.");return;
  }
  const selectedLocation=deliveryLocation;
  const address=mode==="entrega"&&selectedLocation&&selectedLocation.id!==null?{
   street,number,district,city:selectedLocation.city,state:selectedLocation.state,
   municipalityIbgeId:selectedLocation.id,locationSource:selectedLocation.source,extra
  }:undefined;
  submissionLock.current=true;setBusy(true);setError("");
  try{
   const redirect=await assistedHandoff({cart,name:name.trim(),mode,address,note,consent:true,pageUrl:window.location.href});
   window.location.assign(redirect);
  }catch(cause){setError(cause instanceof Error?cause.message:"Não foi possível preparar sua encomenda. Tente novamente.");submissionLock.current=false;setBusy(false);}
 }

 return <PortfolioCompositionRoot composition={composition}>
  <div className="dc-page transition-[transform,opacity]" id="inicio" data-client-key="delicias-da-cami" data-funnel-variant="assisted_order" data-funnel-client="delicias-da-cami" data-funnel-provider="assisted_order">
   <header className="dc-header">
    <a className="dc-brand" href="#inicio" aria-label="Delícias da Cami — início"><img src="/images/delicias-da-cami/logo-lockup.svg" alt="Delícias da Cami — doces, salgados e tortas" width={520} height={144} loading="lazy" decoding="async"/></a>
    <nav aria-label="Navegação principal" className="dc-nav"><a href="#cardapio">Cardápio</a><a href="#artes">Combos</a><a href="#como-pedir">Como pedir</a><a href="#localizacao">Localização</a></nav>
    <button className="dc-header-order" onClick={showCart} data-order-cart="true" data-cta-location="header-cart" data-wa-funnel="required"><ShoppingBag size={17}/><span>Minha encomenda</span></button>
   </header>
   <main>
    <section className="dc-hero">
     <div className="dc-hero-copy" data-dc-reveal>
      <p className="dc-eyebrow"><span/> DOCES · SALGADOS · TORTA · CAXIAS DO SUL / RS</p>
      <h1>Uma festa completa começa com <em>boas escolhas.</em></h1>
      <p className="dc-hero-lede">Combos de doces, salgados e tortas para aniversários, reuniões e comemorações. Escolha as quantidades, monte sua encomenda e confirme tudo diretamente pelo WhatsApp.</p>
      <div className="dc-hero-actions"><a className="dc-button dc-button-gold" href="#cardapio" data-cta-location="hero-menu" data-wa-funnel="required">Escolher meu combo <ArrowRight size={18}/></a><a className="dc-button dc-button-quiet" href="#como-pedir">Como funciona <ArrowUpRight size={17}/></a></div>
      <div className="dc-hero-signals"><span><Package size={16}/> Produção sob encomenda</span><span><Truck size={16}/> Tele-entrega e retirada</span></div>
     </div>
     <div className="dc-hero-art" data-dc-reveal><div className="dc-art-orbit" aria-hidden="true"/><a href={imageSet[2].src} target="_blank" rel="noreferrer" className="dc-hero-poster" aria-label="Ampliar arte dos combos completos"><img src={imageSet[2].src} alt={imageSet[2].alt} width={imageSet[2].width} height={imageSet[2].height} fetchPriority="high" loading="eager" decoding="async"/></a><div className="dc-stamp"><Sparkles size={15}/> FEITO SOB ENCOMENDA</div><div className="dc-hero-note"><strong>Seu momento.</strong><span>Seu combo.</span><b>Seu jeito de comemorar.</b></div></div>
    </section>
    <div className="dc-ribbon" aria-label="Doces, salgados e tortas sob encomenda"><div>DOCES <i>✦</i> SALGADOS <i>✦</i> TORTAS <i>✦</i> COMBOS PARA FESTAS <i>✦</i> DOCES <i>✦</i> SALGADOS <i>✦</i> TORTAS <i>✦</i></div></div>
    <section className="dc-section dc-menu-section" id="cardapio">
     <div className="dc-section-heading" data-dc-reveal><div><p className="dc-eyebrow"><span/> CARDÁPIO DE ENCOMENDAS</p><h2>Monte sua <em>mesa de festa.</em></h2><p>Combos com quantidades e valores definidos. Adicione uma ou mais opções à cesta; o subtotal acompanha sua seleção.</p></div><div className="dc-heading-mark"><CakeSlice size={30}/><span>ESCOLHA<br/>E ENCOMENDE</span></div></div>
     <div className="dc-filter-row" role="group" aria-label="Filtrar cardápio">{["Todos",...deliciasCategories].map((category)=><button type="button" key={category} className={activeCategory===category?"dc-filter is-active":"dc-filter"} aria-pressed={activeCategory===category} onClick={()=>setActiveCategory(category)}>{category}</button>)}</div>
     <div className="dc-products-grid">{visibleMenu.map((item,index)=><article className="dc-product-card" data-dc-reveal key={item.id} style={{animationDelay:index*45+"ms"}}>
      <div className="dc-product-topline"><span>{item.category}</span><span>{item.unit==="cento"?"100 unidades":"combo"}</span></div><h3>{item.name}</h3><p>{item.description}</p>
      <div className="dc-product-bottom"><div><small>APENAS</small><strong>{deliciasMoney(item.cents)}</strong><span>{item.unit==="cento"?"por cento":"por combo"}</span></div><div className="dc-quantity"><button type="button" onClick={()=>quantity(item.id,-1)} disabled={!cart[item.id]} aria-label={"Diminuir "+item.name}><Minus size={16}/></button><output aria-live="polite">{cart[item.id]||0}</output><button type="button" onClick={()=>quantity(item.id,1)} aria-label={"Adicionar "+item.name}><Plus size={16}/></button></div></div>
      <button type="button" className="dc-add" onClick={()=>quantity(item.id,1)} data-order-add="true" data-order-unit-price-cents={item.cents} data-funnel-cta="portfolio" data-funnel-client="delicias-da-cami" data-cta-location="menu-item" data-wa-funnel="required">Adicionar à encomenda <ArrowRight size={16}/></button>
     </article>)}</div>
     <p className="dc-menu-note">Sabores e distribuição podem ser descritos nas observações. Disponibilidade, prazo e frete são confirmados pelo atendimento.</p>
    </section>
    <section className="dc-poster-section" id="artes"><div className="dc-section dc-poster-inner">
     <div className="dc-section-heading dc-poster-heading" data-dc-reveal><div><p className="dc-eyebrow"><span/> AS ARTES ORIGINAIS</p><h2>Veja os combos <em>em detalhes.</em></h2><p>As cinco peças de divulgação enviadas estão reunidas aqui. Toque em qualquer arte para ampliar a imagem original.</p></div></div>
     <div className="dc-poster-grid">{imageSet.map((image,index)=><a className={"dc-poster-card dc-poster-card-"+(index+1)} href={image.src} target="_blank" rel="noreferrer" key={image.src} data-dc-reveal aria-label={"Ampliar imagem: "+image.title}><div className="dc-poster-frame"><img src={image.src} alt={image.alt} width={image.width} height={image.height} loading="lazy" decoding="async"/></div><div className="dc-poster-caption"><strong>{image.title}</strong><span>{image.note}</span></div></a>)}</div>
      <div className="dc-gallery-share"><PortfolioShareButton slug="delicias-da-cami" siteName="Delícias da Cami" placement="inline" className="dc-share" shareClassName="dc-share"/></div>
    </div></section>
    <section className="dc-section dc-cento-section" data-dc-reveal><div className="dc-cento-art"><img src={imageSet[4].src} alt={imageSet[4].alt} width={imageSet[4].width} height={imageSet[4].height} loading="lazy" decoding="async"/></div>
     <div className="dc-cento-copy"><p className="dc-eyebrow"><span/> PARA COMPLETAR A FESTA</p><h2>Também tem <em>por cento.</em></h2><p>Quer montar a mesa com opções avulsas? O cardápio informa cento de salgados e cento de doces, cada um por R$ 80,00.</p><ul><li><strong>Salgados:</strong> pastel de carne, pastel de frango e enroladinho.</li><li><strong>Doces:</strong> brigadeiro, beijinho e paçoca.</li></ul><a className="dc-button dc-button-pink" href="#cardapio" onClick={()=>setActiveCategory("Centos")}>Escolher por cento <ArrowRight size={18}/></a></div>
    </section>
    <section className="dc-order-story" id="como-pedir"><div className="dc-section dc-story-inner">
     <div className="dc-story-title" data-dc-reveal><p className="dc-eyebrow"><span/> PEDIDO SIMPLES, SEM SURPRESA</p><h2>Você escolhe. A Cami <em>confirma.</em></h2><p>O cardápio organiza sua seleção e envia o resumo ao WhatsApp. A encomenda só fica confirmada depois do retorno do atendimento.</p></div>
     <div className="dc-story-steps"><article data-dc-reveal><b>01</b><ShoppingBag size={25}/><h3>Monte a cesta</h3><p>Escolha combos, centos e quantidades. O subtotal aparece na hora.</p></article><article data-dc-reveal><b>02</b><MapPin size={25}/><h3>Informe como recebe</h3><p>Selecione tele-entrega ou retirada e revise os dados antes de enviar.</p></article><article data-dc-reveal><b>03</b><Check size={25}/><h3>Confirme no WhatsApp</h3><p>A equipe verifica prazo, disponibilidade, área atendida e frete, quando houver.</p></article></div>
    </div></section>
    <section className="dc-section dc-local-section" id="localizacao">
     <div className="dc-local-copy" data-dc-reveal><p className="dc-eyebrow"><span/> CAXIAS DO SUL · RIO GRANDE DO SUL</p><h2>Uma encomenda especial começa com <em>um bom encontro.</em></h2><p>Delícias da Cami atende sob encomenda em Jardim América, Caxias do Sul. Escolha tele-entrega ou retirada e confirme os detalhes diretamente com a equipe.</p><address><MapPin size={20}/><span>Rua Ceará, 87<br/>Jardim América · Caxias do Sul — RS<br/>CEP 95050-110</span></address><div className="dc-local-actions"><a className="dc-button dc-button-gold" href="https://www.google.com/maps/search/?api=1&query=Rua%20Cear%C3%A1%2C%2087%2C%20Jardim%20Am%C3%A9rica%2C%20Caxias%20do%20Sul%20RS%2095050-110" target="_blank" rel="noreferrer">Ver endereço <ArrowUpRight size={17}/></a><button type="button" className="dc-text-link" onClick={showCart}>Montar encomenda</button></div></div>
     <div className="dc-local-card" data-dc-reveal><div className="dc-local-symbol"><Truck size={34}/><Package size={34}/></div><span>ATENDIMENTO SOB ENCOMENDA</span><strong>Tele-entrega<br/>e retirada</strong><p>Área de entrega, frete, prazo e disponibilidade confirmados pelo WhatsApp.</p><button type="button" className="dc-local-order" onClick={showCart}>Montar encomenda <ArrowUpRight size={16}/></button></div>
    </section>
    <section className="dc-section dc-faq-section" id="duvidas"><div className="dc-section-heading" data-dc-reveal><div><p className="dc-eyebrow"><span/> ANTES DE ENCOMENDAR</p><h2>Dúvidas <em>frequentes.</em></h2></div></div><div className="dc-faq-list">{deliciasFaq.map((item)=><details key={item.question} data-dc-reveal><summary>{item.question}<Plus size={18}/></summary><p>{item.answer}</p></details>)}</div></section>
   </main>
   <footer className="dc-footer"><a className="dc-brand dc-brand-footer" href="#inicio" aria-label="Delícias da Cami — início"><img src="/images/delicias-da-cami/logo-light.webp" alt="Delícias da Cami" width={320} height={115} loading="lazy" decoding="async"/></a><p>Doces · Salgados · Tortas<br/>Sabor que encanta. Qualidade que você confia.</p><div className="dc-footer-links"><a href="https://www.instagram.com/deliciasdacamiii/" target="_blank" rel="noreferrer"><Instagram size={18}/> @deliciasdacamiii</a><button type="button" onClick={showCart}>Montar encomenda</button></div><PortfolioHostCredit className="dc-host-credit"/><small>Rua Ceará, 87 · Jardim América · Caxias do Sul — RS</small></footer>
   <div className="dc-floater" aria-live="polite"><button onClick={showCart} data-order-cart="true" data-funnel-cta="portfolio" data-funnel-client="delicias-da-cami" data-cta-location="floating-cart" data-wa-funnel="required"><ShoppingBag size={22}/><span>{order.count?order.count+" itens · "+deliciasMoney(order.cents):"Monte sua encomenda"}</span><strong>{order.count?"Ver cesta":"Abrir cardápio"} <ArrowRight size={17}/></strong></button></div>
   <dialog ref={dialog} className="dc-dialog" aria-labelledby="dc-dialog-title" onCancel={(event)=>{event.preventDefault();closeCart();}} onClose={()=>{setOpen(false);opener.current?.focus({preventScroll:true});}}>
    <div className="dc-dialog-head"><div><p className="dc-eyebrow">DELÍCIAS DA CAMI · ETAPA {step} DE 3</p><h2 id="dc-dialog-title" tabIndex={-1}>{step===1?"Sua cesta":step===2?"Como deseja receber?":"Revise sua encomenda"}</h2></div><button type="button" className="dc-close" onClick={closeCart} disabled={busy} aria-label="Fechar encomenda"><X size={22}/></button></div>
    <div className="dc-progress" aria-hidden="true"><span className={step>=1?"active":""}/><span className={step>=2?"active":""}/><span className={step>=3?"active":""}/></div>
    <div className="dc-dialog-body">
     {step===1&&<>{order.rows.length?<ul className="dc-cart-lines">{order.rows.map((item)=><li key={item.id}><div><small>{item.category}</small><strong>{item.qty}× {item.name}</strong><span>{item.description}</span></div><div className="dc-cart-line-end"><b>{deliciasMoney(item.subtotal)}</b><div className="dc-quantity"><button type="button" onClick={()=>quantity(item.id,-1)} aria-label={"Diminuir "+item.name}><Minus size={14}/></button><output>{item.qty}</output><button type="button" onClick={()=>quantity(item.id,1)} aria-label={"Aumentar "+item.name}><Plus size={14}/></button></div></div></li>)}</ul>:<p className="dc-empty">Sua cesta está vazia. Volte ao cardápio e escolha seus combos.</p>}<div className="dc-total"><span>Subtotal dos produtos</span><strong>{deliciasMoney(order.cents)}</strong></div><p className="dc-disclaimer">Frete não incluído. Nenhum pagamento é realizado nesta página.</p><button className="dc-button dc-button-gold dc-full" disabled={!order.count} onClick={()=>{setStep(2);setError("");}}>Continuar <ArrowRight size={18}/></button><button className="dc-text-button" onClick={closeCart}>Continuar escolhendo</button></>}
     {step===2&&<form className="dc-form" onSubmit={chooseDetails}>
      <label>Seu nome<input required autoComplete="name" maxLength={120} value={name} onChange={(event)=>setName(event.target.value)} placeholder="Como podemos chamar você?"/></label>
      <fieldset><legend>Como deseja receber?</legend><label className="dc-radio"><input type="radio" name="dc-mode" value="entrega" checked={mode==="entrega"} onChange={()=>setMode("entrega")} required/> Tele-entrega</label><label className="dc-radio"><input type="radio" name="dc-mode" value="retirada" checked={mode==="retirada"} onChange={()=>setMode("retirada")} required/> Retirada no local</label></fieldset>
      {mode==="entrega"&&<div className="dc-address-grid"><label>Rua / avenida<input required maxLength={140} autoComplete="address-line1" value={street} onChange={(event)=>setStreet(event.target.value)}/></label><label>Número<input required maxLength={30} value={number} onChange={(event)=>setNumber(event.target.value)}/></label><label>Bairro<input required maxLength={90} value={district} onChange={(event)=>setDistrict(event.target.value)}/></label><div className="dc-location-field dc-wide"><GeoIntelligenceLocationField id="dc-city-uf" city={deliveryLocation?.city??""} state={deliveryLocation?.state??""} municipalityIbgeId={deliveryLocation?.id??null} locationSource={deliveryLocation?.source??""} onChange={setDeliveryLocation} label="Cidade / UF *" placeholder="Detectando cidade e UF…" variant="light" locationScope="visitor" showGpsFallback/></div><label className="dc-wide">Complemento ou referência (opcional)<input maxLength={180} autoComplete="address-line2" value={extra} onChange={(event)=>setExtra(event.target.value)}/></label><p className="dc-info dc-wide">A área atendida e o valor do frete serão confirmados antes de concluir a encomenda.</p></div>}
      {mode==="retirada"&&<p className="dc-info">Retirada solicitada em {storeAddress}. O horário será combinado pelo WhatsApp.</p>}
      <label>Sabores, distribuição ou observações (opcional)<textarea rows={3} maxLength={500} value={note} onChange={(event)=>setNote(event.target.value)} placeholder="Ex.: dividir os sabores do cento ou informar uma referência para entrega."/></label>
      {error&&<p role="alert" className="dc-error">{error}</p>}
      <button className="dc-button dc-button-gold dc-full" type="submit">Revisar encomenda <ArrowRight size={18}/></button><button type="button" className="dc-text-button" onClick={()=>setStep(1)}><ChevronLeft size={16}/> Voltar à cesta</button>
     </form>}
     {step===3&&<div className="dc-form"><ul className="dc-review-lines">{order.rows.map((item)=><li key={item.id}><span>{item.qty}× {item.name}</span><strong>{deliciasMoney(item.subtotal)}</strong></li>)}</ul><div className="dc-total"><span>Subtotal dos produtos</span><strong>{deliciasMoney(order.cents)}</strong></div><div className="dc-info"><strong>{name}</strong><p>{fulfillment}</p><p>{destination}</p>{note.trim()&&<p>Observações: {note}</p>}</div><p className="dc-disclaimer">Esta é uma solicitação de encomenda, não uma compra confirmada. Frete, disponibilidade, prazo e pagamento são combinados diretamente com a Delícias da Cami pelo WhatsApp.</p><label className="dc-radio dc-consent"><input type="checkbox" checked={confirmed} onChange={(event)=>setConfirmed(event.target.checked)} disabled={busy}/> Revisei os dados e autorizo o envio desta solicitação à Delícias da Cami pelo WhatsApp.</label>{error&&<p role="alert" className="dc-error">{error}</p>}<button className="dc-button dc-button-pink dc-full" disabled={!confirmed||busy} onClick={finish} data-portfolio-external-cta="whatsapp-handoff" data-cta-location="checkout-review" data-wa-funnel="required">{busy?"Preparando WhatsApp…":"Enviar encomenda pelo WhatsApp"} <ArrowRight size={18}/></button><button type="button" className="dc-text-button" disabled={busy} onClick={()=>{setStep(2);setConfirmed(false);}}><ChevronLeft size={16}/> Editar dados</button></div>}
    </div>
   </dialog>
  </div>
 </PortfolioCompositionRoot>;
}
