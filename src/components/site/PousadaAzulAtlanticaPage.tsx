import { listGeoIntelligenceMunicipalitiesByUf } from "@/lib/geo-intelligence-location.functions";
import { GEO_INTELLIGENCE_UFS, type GeoIntelligenceMunicipality } from "@/lib/geo-intelligence-location";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";
import { PortfolioHostCredit } from "@/components/portfolio/PortfolioHostCredit";
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode, type PointerEvent as ReactPointerEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowDown, ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight, Coffee, MapPin, PawPrint, Snowflake, Tv, Users, Volume2, VolumeX, Wifi, X } from "lucide-react";
import { MotionCard, MotionFirstPaint, MotionImageReveal, MotionParallax, MotionReveal, MotionScope, MotionCounter, useDesktopViewport, usePrefersReducedMotion, useScrollProgress } from "@/components/motion";
import { submitPortfolioQuiz } from "@/lib/dynamic-funnel.functions";
import "@/styles/pousada-azul-atlantica.css";

const HERO = "/images/pousada-azul-atlantica/hero.webp";
const AMBIENCE_AUDIO = "https://res.cloudinary.com/dqnwlodjs/video/upload/v1797307498/pousada-azul-atlantica/audio/mar-e-brisa-ambiente.mp3";
const PHOTOS = "/images/pousada-azul-atlantica/";
const LOGO = "https://res.cloudinary.com/dqnwlodjs/image/upload/v1797292558/pousada-azul-atlantica/logo-lockup.webp";
const MAP_URL = "https://www.google.com/maps/dir/?api=1&destination=-20.650104513333%2C-40.481705145833";
const MAP_EMBED = "https://maps.google.com/maps?q=-20.650105%2C-40.481705&z=16&output=embed";
const GALLERY = [
  { photo: "fachada", label: "Fachada da Pousada Azul Atlântica", width: 1000, height: 616 },
  { photo: "casal", label: "Acomodação da pousada", width: 1000, height: 703 },
  { photo: "cafe", label: "Café da manhã", width: 1032, height: 581 },
  { photo: "hero", label: "Paisagem costeira da Praia do Morro", width: 520, height: 693 },
  { photo: "entrada", label: "Entrada da Pousada Azul Atlântica", width: 1000, height: 662 },
  { photo: "quarto", label: "Quarto da Pousada Azul Atlântica", width: 1000, height: 732 },
] as const;

type Draft = { checkIn: string; checkOut: string; adults: number; children: number; pets: boolean; petDetails: string; name: string; notes: string };
const EMPTY: Draft = { checkIn: "", checkOut: "", adults: 2, children: 0, pets: false, petDetails: "", name: "", notes: "" };
const localDate = () => { const d = new Date(); return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0"); };
const formatDate = (v: string) => v ? new Intl.DateTimeFormat("pt-BR",{day:"2-digit",month:"long",year:"numeric"}).format(new Date(v+"T12:00:00")) : "A definir";
const nightsBetween = (a: string,b: string) => a && b && b>a ? Math.round((new Date(b+"T12:00:00").getTime()-new Date(a+"T12:00:00").getTime())/86400000) : 0;

function Tile({ photo, label, className="", onClick }: { photo: string; label: string; className?: string; onClick?: () => void }) {
  const image = <img src={PHOTOS+photo+".webp"} width="1024" height="768" alt="" aria-hidden="true" loading="lazy" decoding="async" fetchPriority="low"/>;
  return onClick
    ? <button type="button" aria-label={"Ampliar foto: "+label} className={"paa-tile paa-tile-button "+className} onClick={onClick}>{image}<span>{label}</span></button>
    : <div role="img" aria-label={label} className={"paa-tile "+className}>{image}<span>{label}</span></div>;
}

function CinematicDepth({ children, ready }: { children: ReactNode; ready: boolean }) {
  const reduced = usePrefersReducedMotion();
  const desktop = useDesktopViewport();
  const active = ready && desktop && !reduced;
  const { ref, progress } = useScrollProgress<HTMLDivElement>(active);
  const [pointer, setPointer] = useState({ x: 0, y: 0 });
  const onPointerMove = useCallback((event: ReactPointerEvent<HTMLDivElement>) => {
    if (!active || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 2;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 2;
    setPointer({ x: Math.max(-1, Math.min(1, x)), y: Math.max(-1, Math.min(1, y)) });
  }, [active]);

  const resetPointer = useCallback(() => setPointer({ x: 0, y: 0 }), []);
  const rotateX = (pointer.y * -7 + (progress - 0.5) * 7).toFixed(2);
  const rotateY = (-5 + pointer.x * 9 + (0.5 - progress) * 4).toFixed(2);
  const translateY = ((progress - 0.5) * -34).toFixed(2);
  const translateX = (pointer.x * 10).toFixed(2);

  return (
    <div
      ref={ref}
      className={"paa-cinematic-depth" + (active ? " is-motion-active" : "")}
      onPointerMove={onPointerMove}
      onPointerLeave={resetPointer}
      style={{
        "--paa-depth-rotate-x": active ? `${rotateX}deg` : "0deg",
        "--paa-depth-rotate-y": active ? `${rotateY}deg` : "6deg",
        "--paa-depth-translate-x": active ? `${translateX}px` : "0px",
        "--paa-depth-translate-y": active ? `${translateY}px` : "0px",
      } as CSSProperties}
    >
      {children}
    </div>
  );
}

const bookingExperience = {
  sectionGraph: "orla → experiência → quartos → café → galeria → pet → mapa → dúvidas → reserva",
  placement: "floating",
} as const;

function useFunnelBooking() {
  return useServerFn(submitPortfolioQuiz);
}

function BookingModal({ onClose }: { onClose: () => void }) {
  const [step,setStep]=useState(0);
  const [draft,setDraft]=useState<Draft>(EMPTY);
  const [minDate,setMinDate]=useState("");
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  const [protocol,setProtocol]=useState("");
  const dialog=useRef<HTMLDivElement>(null);
  const submitPortfolio=useFunnelBooking();
  const {location,setManualLocation,requestGpsFallback}=useGeoLocation();
  const listMunicipalities=useServerFn(listGeoIntelligenceMunicipalitiesByUf);
  const [omitted,setOmitted]=useState(false);
  const [editing,setEditing]=useState(false);
  const [uf,setUf]=useState("");
  const [cities,setCities]=useState<GeoIntelligenceMunicipality[]>([]);
  const [cityStatus,setCityStatus]=useState("");
  const lookup=useRef(0);
  const reviewLocation=!omitted&&location?location.city+"/"+location.state:"";
  const chooseState=async(state:string)=>{
    const request=++lookup.current;
    setUf(state);setCities([]);setCityStatus(state?"Buscando municípios…":"");
    if(!state)return;
    try{
      const options=await listMunicipalities({data:{state}});
      if(request===lookup.current){setCities(options);setCityStatus(options.length?"":"Nenhum município disponível.");}
    }catch{if(request===lookup.current)setCityStatus("Lista indisponível. Volte e tente novamente ou prossiga sem informar.");}
  };

  useEffect(()=>{
    setMinDate(localDate());
    const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
    const overflow=document.body.style.overflow;
    document.body.style.overflow="hidden";
    dialog.current?.querySelector<HTMLElement>("input,button")?.focus();
    const key=(event:KeyboardEvent)=>{
      if(event.key==="Escape") onClose();
      if(event.key!=="Tab"||!dialog.current) return;
      const list=Array.from(dialog.current.querySelectorAll<HTMLElement>('button:not([disabled]),input:not([disabled]),textarea:not([disabled]),select:not([disabled])')).filter(x=>x.offsetParent!==null);
      if(!list.length)return;
      if(event.shiftKey&&document.activeElement===list[0]){event.preventDefault();list[list.length-1].focus();}
      else if(!event.shiftKey&&document.activeElement===list[list.length-1]){event.preventDefault();list[0].focus();}
    };
    window.addEventListener("keydown",key);
    return ()=>{document.body.style.overflow=overflow;window.removeEventListener("keydown",key);previous?.focus();};
  },[onClose]);

  const update=(patch:Partial<Draft>)=>{setDraft(current=>({...current,...patch}));setError("");};
  const validate=()=>{
    if(step===0){if(!draft.checkIn||!draft.checkOut)return "Informe as datas de chegada e saída.";if(draft.checkIn<minDate)return "A chegada precisa ser hoje ou em uma data futura.";if(draft.checkOut<=draft.checkIn)return "A saída precisa acontecer depois da chegada.";}
    if(step===1&&draft.adults<1)return "Informe pelo menos um adulto.";
    if(step===2&&!draft.name.trim())return "Informe seu nome para identificar a solicitação.";
    return "";
  };
  const next=()=>{const message=validate();if(message){setError(message);return;}setError("");setStep(s=>Math.min(3,s+1));};
  const back=()=>{setError("");setStep(s=>Math.max(0,s-1));};
  const send=async()=>{
    const message=validate();if(message){setError(message);return;}
    setBusy(true);setError("");
    const nights=nightsBetween(draft.checkIn,draft.checkOut);
    const period="Check-in: "+formatDate(draft.checkIn)+" | Check-out: "+formatDate(draft.checkOut)+" | "+nights+(nights===1?" diária":" diárias");
    const guests=draft.adults+" adulto(s), "+draft.children+" criança(s)";
    const pet=draft.pets?"Sim — "+(draft.petDetails.trim()||"detalhes a combinar"):"Não";
    const notes=["Nome: "+draft.name.trim(),"Hóspedes: "+guests,"Pet: "+pet,"Observações: "+(draft.notes.trim()||"Nenhuma")].join(". ");
    try{
      const result=await submitPortfolio({data:{
        reviewConfirmed:step===3,clientKey:"pousada-azul-atlantica",studioName:"Pousada Azul Atlântica",recipientName:"equipe da pousada",
        mode:"booking",proposalKind:"service",contactName:draft.name.trim(),pageUrl:window.location.href,
        ...(reviewLocation?{previewLocation:reviewLocation}:{}),
        answers:{service:"Consulta de hospedagem na Pousada Azul Atlântica",experience:guests+" | Pet: "+(draft.pets?"Sim":"Não"),period,timing:"Consultar disponibilidade e valores para o período informado",note:notes},
        orderContext:{order_items:"Hospedagem na Pousada Azul Atlântica — "+guests,fulfillment:period,customer_note:notes}
      }});
      if(result.redirectPath){window.location.assign(result.redirectPath);return;}
      setProtocol(result.protocol||"registrada");
    }catch{setError("Não foi possível registrar a solicitação agora. Verifique sua conexão e tente novamente.");}
    finally{setBusy(false);}
  };
  const nights=nightsBetween(draft.checkIn,draft.checkOut);
  const labels=["Datas","Hóspedes","Detalhes","Revisão"];

  return <div className="paa-modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)onClose();}}>
    <div ref={dialog} className="paa-modal" role="dialog" data-client-key="pousada-azul-atlantica" aria-modal="true" aria-labelledby="paa-modal-title">
      <div className="paa-modal-top"><span>RESERVAS DIRETAS · AZUL ATLÂNTICA</span><button type="button" className="paa-close" onClick={onClose} aria-label="Fechar"><X size={20}/></button></div>
      {protocol? <div className="paa-success" role="status"><span><Check size={28}/></span><p className="paa-kicker">SOLICITAÇÃO REGISTRADA</p><h2 id="paa-modal-title">Recebemos os dados da sua estadia.</h2><p>Protocolo <strong>{protocol}</strong></p><p>O encaminhamento automático ao WhatsApp não foi aberto nesta tentativa. Guarde o protocolo e tente novamente mais tarde.</p><button className="paa-btn paa-btn-primary" onClick={onClose}>Fechar</button></div>:
      <>
        <div className="paa-steps" aria-label={"Etapa "+(step+1)+" de 4"}>{labels.map((label,i)=><div className={i<=step?"active":""} key={label}><b>{i+1}</b><small>{label}</small></div>)}</div>
        <h2 id="paa-modal-title">{["Quando você quer chegar?","Quem vem aproveitar Guarapari?","Como podemos identificar sua consulta?","Confira os dados antes de continuar."][step]}</h2>
        <p className="paa-modal-intro">Informe os dados da viagem. A equipe confirmará disponibilidade, configuração da acomodação e valores antes de qualquer reserva.</p>
        {step===0?<div className="paa-fields paa-date-fields"><label>Check-in<input type="date" min={minDate||undefined} value={draft.checkIn} onChange={e=>update({checkIn:e.target.value})}/></label><label>Check-out<input type="date" min={draft.checkIn||minDate||undefined} value={draft.checkOut} onChange={e=>update({checkOut:e.target.value})}/></label><p className="paa-hint">As datas são uma consulta inicial e dependem de confirmação da pousada.</p></div>:null}
        {step===1?<div className="paa-fields">
          <div className="paa-counter"><div><strong>Adultos</strong><small>13 anos ou mais</small></div><div><button aria-label="Diminuir adultos" onClick={()=>update({adults:Math.max(1,draft.adults-1)})}><ChevronLeft/></button><b>{draft.adults}</b><button aria-label="Aumentar adultos" onClick={()=>update({adults:Math.min(10,draft.adults+1)})}><ChevronRight/></button></div></div>
          <div className="paa-counter"><div><strong>Crianças</strong><small>Informe idades nas observações</small></div><div><button aria-label="Diminuir crianças" onClick={()=>update({children:Math.max(0,draft.children-1)})}><ChevronLeft/></button><b>{draft.children}</b><button aria-label="Aumentar crianças" onClick={()=>update({children:Math.min(10,draft.children+1)})}><ChevronRight/></button></div></div>
          <label className="paa-pet-toggle"><input type="checkbox" checked={draft.pets} onChange={e=>update({pets:e.target.checked})}/><span><PawPrint size={18}/> Vou viajar com pet</span></label>
          {draft.pets?<label>Conte um pouco sobre seu pet<input value={draft.petDetails} maxLength={300} onChange={e=>update({petDetails:e.target.value})} placeholder="Ex.: 1 cão de pequeno porte"/><small>As condições atuais serão confirmadas pela equipe.</small></label>:null}
          <p className="paa-hint">A quantidade final depende da acomodação disponível e será confirmada no atendimento.</p>
        </div>:null}
        {step===2?<div className="paa-fields"><label>Seu nome<input autoComplete="name" maxLength={120} value={draft.name} onChange={e=>update({name:e.target.value})} placeholder="Como podemos chamar você?"/></label><label>Alguma observação? <small>Opcional</small><textarea rows={3} maxLength={1000} value={draft.notes} onChange={e=>update({notes:e.target.value})} placeholder="Idades das crianças, preferências ou dúvidas..."/></label></div>:null}
        {step===3?<div className="paa-review"><div><span>Período</span><strong>{formatDate(draft.checkIn)} — {formatDate(draft.checkOut)}</strong><small>{nights} {nights===1?"diária":"diárias"}</small></div><div><span>Hóspedes</span><strong>{draft.adults} adultos · {draft.children} crianças</strong><small>{draft.adults+draft.children} pessoa(s)</small></div><div><span>Pet</span><strong>{draft.pets?"Sim":"Não"}</strong><small>{draft.pets?(draft.petDetails||"Detalhes a combinar"):"Sem pet nesta viagem"}</small></div><div><span>Solicitante</span><strong>{draft.name}</strong><small>{draft.notes||"Sem observações adicionais"}</small></div><section aria-label="Localidade de origem">
          <p>{reviewLocation?"📍 Localidade de origem: "+reviewLocation:"Localidade de origem não informada (opcional)."}</p>
          <button type="button" className="paa-btn paa-btn-quiet" aria-expanded={editing} disabled={busy} onClick={()=>{setEditing(!editing);if(!editing)void chooseState(uf||location?.state||"");}}>{editing?"Fechar edição":reviewLocation?"Corrigir cidade e UF":"Escolher cidade e UF"}</button>
          {reviewLocation?<button type="button" className="paa-btn paa-btn-quiet" disabled={busy} onClick={()=>{setOmitted(true);setEditing(false);}}>Não incluir localidade</button>:null}
          {editing?<div className="paa-fields">
            {!location?<button type="button" className="paa-btn paa-btn-quiet" disabled={busy||cityStatus==="Buscando sua localização…"} onClick={async()=>{setCityStatus("Buscando sua localização…");const found=await requestGpsFallback();if(found){setOmitted(false);setEditing(false);}setCityStatus(found?"":"GPS indisponível. Use a lista de municípios.");}}>Usar GPS</button>:null}
            <label>Estado<select value={uf} disabled={busy} onChange={e=>void chooseState(e.target.value)}><option value="">Selecione o estado</option>{[...GEO_INTELLIGENCE_UFS].sort().map(state=><option key={state} value={state}>{state}</option>)}</select></label>
            <label>Município<select value="" disabled={busy||!cities.length} onChange={e=>{const city=cities.find(item=>String(item.id)===e.target.value);if(city){setManualLocation(city);setOmitted(false);setEditing(false);}}}><option value="">Selecione o município</option>{cities.map(city=><option key={city.id} value={city.id}>{city.city}</option>)}</select></label>
            <p role="status">{cityStatus}</p>
          </div>:null}
        </section><p>Ao enviar, a solicitação será registrada e o WhatsApp poderá abrir com os dados organizados. Nenhum pagamento ou reserva será confirmado automaticamente.</p></div>:null}
        {error?<p className="paa-error" role="alert">{error}</p>:null}
        <div className="paa-modal-actions">{step>0?<button className="paa-btn paa-btn-quiet" onClick={back}><ChevronLeft size={17}/> Voltar</button>:<button className="paa-btn paa-btn-quiet" onClick={onClose}>Cancelar</button>}{step<3?<button className="paa-btn paa-btn-primary" onClick={next}>Continuar <ArrowRight size={17}/></button>:<button className="paa-btn paa-btn-primary" onClick={send} disabled={busy||editing}>{busy?"Registrando solicitação...":"Enviar consulta pelo WhatsApp"} <ArrowRight size={17}/></button>}</div>
      </>}
    </div>
  </div>;
}

export function PousadaAzulAtlanticaPage(){
  const [interactive,setInteractive]=useState(false);
  const [heroEffectsReady,setHeroEffectsReady]=useState(false);
  const heroPhotoRef=useRef<HTMLImageElement>(null);
  const [bookingOpen,setBookingOpen]=useState(false);
  const [menuOpen,setMenuOpen]=useState(false);
  const [scrolled,setScrolled]=useState(false);
  const [heroPassed,setHeroPassed]=useState(false);
  const [galleryIndex,setGalleryIndex]=useState<number|null>(null);
  const galleryOpen=galleryIndex!==null;
  const [soundStatus,setSoundStatus]=useState<"starting"|"playing"|"blocked"|"paused"|"error">("starting");
  const progressRef=useRef<HTMLDivElement>(null);
  const ambientAudioRef=useRef<HTMLAudioElement>(null);
  const galleryDialog=useRef<HTMLDivElement>(null);
  const ambientFadeRef=useRef<number|null>(null);
  const ambientStartingRef=useRef(false);
  const ambientOptOutRef=useRef(false);
  const fadeAmbient=useCallback((target:number,duration=3200)=>{
    const audio=ambientAudioRef.current;
    if(!audio)return;
    if(ambientFadeRef.current!==null)cancelAnimationFrame(ambientFadeRef.current);
    const from=audio.volume;
    const startedAt=performance.now();
    const step=(now:number)=>{
      const progress=Math.min(1,(now-startedAt)/duration);
      audio.volume=Math.max(0,Math.min(1,from+(target-from)*progress));
      if(progress<1)ambientFadeRef.current=requestAnimationFrame(step);
      else ambientFadeRef.current=null;
    };
    ambientFadeRef.current=requestAnimationFrame(step);
  },[]);
  const startAmbient=useCallback(async()=>{
    const audio=ambientAudioRef.current;
    if(!audio||ambientStartingRef.current||!audio.paused)return;
    ambientStartingRef.current=true;
    try{
      audio.volume=0.04;
      await audio.play();
      if(audio.paused)return;
      ambientOptOutRef.current=false;
      setSoundStatus("playing");
      fadeAmbient(0.22,4200);
    }catch{
      setSoundStatus("blocked");
    }finally{
      ambientStartingRef.current=false;
    }
  },[fadeAmbient]);
  const toggleAmbient=useCallback(()=>{
    const audio=ambientAudioRef.current;
    if(!audio)return;
    if(!audio.paused){
      ambientOptOutRef.current=true;
      if(ambientFadeRef.current!==null)cancelAnimationFrame(ambientFadeRef.current);
      ambientFadeRef.current=null;
      audio.pause();
      audio.volume=0;
      setSoundStatus("paused");
      return;
    }
    ambientOptOutRef.current=false;
    void startAmbient();
  },[startAmbient]);
  const soundLabel=soundStatus==="playing"?"Pausar som do mar":"Retomar som do mar";
  const openBooking=useCallback(()=>{setMenuOpen(false);setBookingOpen(true);},[]);
  const closeBooking=useCallback(()=>setBookingOpen(false),[]);
  const openGallery=useCallback((index:number)=>setGalleryIndex(index),[]);
  const closeGallery=useCallback(()=>setGalleryIndex(null),[]);
  const moveGallery=useCallback((direction:number)=>setGalleryIndex(current=>current===null?null:(current+direction+GALLERY.length)%GALLERY.length),[]);
  useEffect(()=>{
    if(!galleryOpen)return;
    const previousOverflow=document.body.style.overflow;
    const previous=document.activeElement instanceof HTMLElement?document.activeElement:null;
    document.body.style.overflow="hidden";
    galleryDialog.current?.querySelector<HTMLElement>("button")?.focus();
    const key=(event:KeyboardEvent)=>{
      if(event.key==="Escape"){closeGallery();return;}
      if(event.key==="ArrowRight"){moveGallery(1);return;}
      if(event.key==="ArrowLeft"){moveGallery(-1);return;}
      if(event.key!=="Tab"||!galleryDialog.current)return;
      const items=Array.from(galleryDialog.current.querySelectorAll<HTMLElement>('button:not([disabled])'));
      if(!items.length)return;
      if(event.shiftKey&&document.activeElement===items[0]){event.preventDefault();items[items.length-1].focus();}
      else if(!event.shiftKey&&document.activeElement===items[items.length-1]){event.preventDefault();items[0].focus();}
    };
    window.addEventListener("keydown",key);
    return()=>{document.body.style.overflow=previousOverflow;window.removeEventListener("keydown",key);previous?.focus();};
  },[galleryOpen,closeGallery,moveGallery]);
  useEffect(()=>{
    setInteractive(true);
    const hero=document.getElementById("inicio");
    const onScroll=()=>{
      setScrolled(window.scrollY>24);
      const maxScroll=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      if(progressRef.current)progressRef.current.style.transform=`scaleX(${Math.min(1,Math.max(0,window.scrollY/maxScroll))})`;
      if(typeof IntersectionObserver==="undefined")setHeroPassed(window.scrollY>window.innerHeight*.75);
    };
    onScroll();
    window.addEventListener("scroll",onScroll,{passive:true});
    const observer=typeof IntersectionObserver!=="undefined"?new IntersectionObserver(entries=>{
      entries.forEach(entry=>{
        if(entry.target===hero)setHeroPassed(!entry.isIntersecting);
      });
    },{threshold:0.12}):null;
    if(hero)observer?.observe(hero);
    return()=>{window.removeEventListener("scroll",onScroll);observer?.disconnect();};
  },[]);
  // Give the eager hero image a paint opportunity before starting decorative
  // animation, scroll measurements and automatic audio. The static frame is
  // already visible in SSR; a slow or failed decode cannot stall the effects.
  useEffect(()=>{
    const image=heroPhotoRef.current;
    if(!image)return;
    let disposed=false;
    let scheduled=false;
    let outer=0;
    let inner=0;
    const ready=()=>{
      if(disposed||scheduled)return;
      scheduled=true;
      outer=requestAnimationFrame(()=>{
        inner=requestAnimationFrame(()=>{if(!disposed)setHeroEffectsReady(true);});
      });
    };
    const afterImage=()=>{
      if(typeof image.decode==="function")void image.decode().then(ready,ready);
      else ready();
    };
    const fallback=window.setTimeout(ready,2500);
    if(image.complete)afterImage();
    else{
      image.addEventListener("load",afterImage,{once:true});
      image.addEventListener("error",ready,{once:true});
    }
    return()=>{
      disposed=true;
      window.clearTimeout(fallback);
      cancelAnimationFrame(outer);
      cancelAnimationFrame(inner);
      image.removeEventListener("load",afterImage);
      image.removeEventListener("error",ready);
    };
  },[]);
  useEffect(()=>{
    if(heroEffectsReady&&!ambientOptOutRef.current)void startAmbient();
  },[heroEffectsReady,startAmbient]);
  useEffect(()=>{
    const audio=ambientAudioRef.current;
    if(!audio)return;
    const resumeOnFirstGesture=(event:Event)=>{
      const target=event.target;
      if(target instanceof Element&&target.closest(".paa-sound-control"))return;
      if(ambientOptOutRef.current||!audio.paused)return;
      void startAmbient();
    };
    document.addEventListener("pointerdown",resumeOnFirstGesture,true);
    document.addEventListener("wheel",resumeOnFirstGesture,{passive:true,capture:true});
    document.addEventListener("keydown",resumeOnFirstGesture,true);
    return()=>{
      document.removeEventListener("pointerdown",resumeOnFirstGesture,true);
      document.removeEventListener("wheel",resumeOnFirstGesture,true);
      document.removeEventListener("keydown",resumeOnFirstGesture,true);
      if(ambientFadeRef.current!==null)cancelAnimationFrame(ambientFadeRef.current);
      audio.pause();
    };
  },[startAmbient]);
  const floatingVisible=heroPassed&&!bookingOpen;
  const nav=[["A pousada","#experiencia"],["Acomodações","#acomodacoes"],["Café da manhã","#cafe"],["Pet friendly","#pet-friendly"],["Localização","#localizacao"]];

  return <MotionScope intensity="IMMERSIVE"><div className="paa-page" data-interactive={interactive} data-hero-effects-ready={heroEffectsReady} data-ambient-state={soundStatus}>
    <audio ref={ambientAudioRef} className="paa-ambient-audio" src={AMBIENCE_AUDIO} loop preload="none" aria-hidden="true" tabIndex={-1} onPlay={()=>setSoundStatus("playing")} onError={()=>setSoundStatus("error")}/>
    <header className={"paa-header "+(scrolled?"is-scrolled":"")}>
      <div ref={progressRef} className="paa-scroll-progress" aria-hidden="true"/>
      <a href="#inicio" className="paa-brand" aria-label="Pousada Azul Atlântica — início"><img loading="lazy" decoding="async" width="195" height="105" src={LOGO} alt=""/><span><strong>Azul Atlântica</strong><small>Praia do Morro · Guarapari</small></span></a>
      <nav className={menuOpen?"paa-nav is-open":"paa-nav"} aria-label="Navegação principal">{nav.map(([label,href])=><a key={href} href={href} onClick={()=>setMenuOpen(false)}>{label}</a>)}<button className="paa-nav-cta" data-funnel-cta="portfolio" data-funnel-client="pousada-azul-atlantica" onClick={openBooking}>Consultar disponibilidade</button></nav>
      <div className="paa-header-actions">{(soundStatus==="playing"||soundStatus==="paused")?<button type="button" className={"paa-sound-control "+(soundStatus==="playing"?"is-playing":"")} onClick={toggleAmbient} aria-label={soundStatus==="playing"?"Pausar som do mar":"Retomar som do mar"} aria-pressed={soundStatus==="playing"} title={soundLabel}>{soundStatus==="playing"?<Volume2 size={17}/>:<VolumeX size={17}/>}<span>{soundStatus==="playing"?"Pausar som":"Retomar som"}</span></button>:null}<button className="paa-header-cta" data-funnel-cta="portfolio" data-funnel-client="pousada-azul-atlantica" onClick={openBooking}>Consultar datas <ArrowRight size={16}/></button><button className="paa-menu" onClick={()=>setMenuOpen(v=>!v)} aria-label={menuOpen?"Fechar menu":"Abrir menu"} aria-expanded={menuOpen}>{menuOpen?<X/>:<span><i/><i/></span>}</button></div>
    </header>
    <main data-section-graph={bookingExperience.sectionGraph}>
      <MotionFirstPaint>
      <section id="inicio" className="paa-hero"><div className="paa-orbit paa-orbit-one"/><div className="paa-orbit paa-orbit-two"/><div className="paa-opening-light" aria-hidden="true"/><div className="paa-container paa-hero-grid">
        <div className="paa-hero-copy"><MotionReveal><p className="paa-kicker paa-kicker-light"><span/> PRAIA DO MORRO · GUARAPARI — ES</p></MotionReveal><MotionReveal as="h1" variant="mask">Seu descanso começa <em>a poucos passos do mar.</em></MotionReveal><MotionReveal delay={140}><p className="paa-hero-description">Na Praia do Morro, a Pousada Azul Atlântica combina hospedagem prática, café da manhã incluso e uma proposta acolhedora para casais, famílias e quem viaja com seu pet.</p></MotionReveal><MotionReveal delay={220}><div className="paa-hero-actions"><button className="paa-btn paa-btn-gold" data-funnel-cta="portfolio" data-funnel-client="pousada-azul-atlantica" onClick={openBooking}>Consultar disponibilidade <ArrowRight size={18}/></button><a href="#experiencia" className="paa-text-link">Conheça a pousada <ArrowDown size={16}/></a></div></MotionReveal><div className="paa-trust"><span><MapPin size={15}/> Cerca de 200 m da praia</span><span><Coffee size={15}/> Café da manhã incluso</span><span><PawPrint size={15}/> Pet friendly</span></div></div>
        <div className="paa-hero-visual"><CinematicDepth ready={heroEffectsReady}><div className="paa-hero-photo"><img ref={heroPhotoRef} loading="eager" decoding="async" width="520" height="693" src={HERO} alt="Vista real da orla da Praia do Morro, em Guarapari" fetchPriority="high"/><div className="paa-photo-stamp"><span>AZUL</span><strong>ATLÂNTICA</strong><small>GUARAPARI · ES</small></div></div><div className="paa-depth-card"><span>LOCALIZAÇÃO PRIVILEGIADA</span><strong>200 m</strong><small>da Praia do Morro</small></div></CinematicDepth></div>
        <div className="paa-side-note">01 / 04 <i/> A experiência Azul Atlântica</div>
      </div><div className="paa-scroll-note">DESLIZE PARA DESCOBRIR <span/> MAR · CONFORTO · GUARAPARI</div></section>
      </MotionFirstPaint>

      <section id="experiencia" className="paa-section paa-intro"><div className="paa-container paa-intro-grid"><MotionReveal><p className="paa-kicker">UM ENDEREÇO PARA DESACELERAR</p><h2>Mais tempo sentindo a brisa. <em>Menos tempo no caminho.</em></h2></MotionReveal><MotionReveal delay={120}><p>Na Avenida Atlântica, 656, a Pousada Azul Atlântica está na Praia do Morro, em Guarapari. A localização permite incluir a orla no roteiro e aproveitar a cidade com praticidade, seja em uma viagem a dois ou em família.</p><button className="paa-inline-cta" data-funnel-cta="portfolio" data-funnel-client="pousada-azul-atlantica" onClick={openBooking}>Planejar minha estadia <ArrowRight size={17}/></button></MotionReveal><div className="paa-distance"><span>A PRAIA DO MORRO FICA A APROXIMADAMENTE</span><strong><MotionCounter value={200} suffix=" m"/></strong><small>da pousada</small><div/></div></div></section>

      <section id="acomodacoes" className="paa-section paa-rooms"><div className="paa-container paa-rooms-grid"><div className="paa-rooms-visual"><MotionParallax className="paa-rooms-parallax" speed={22}><MotionImageReveal><img decoding="async" width="1000" height="732" src={PHOTOS+"quarto.webp"} alt="Quarto da Pousada Azul Atlântica com janela e frigobar" loading="lazy" fetchPriority="low"/></MotionImageReveal></MotionParallax><div className="paa-image-caption"><span>ESTADIA AZUL ATLÂNTICA</span><strong>Conforto essencial, perto de tudo.</strong></div></div><div className="paa-rooms-copy"><MotionReveal><p className="paa-kicker">ACOMODAÇÕES</p><h2>Seu espaço para descansar depois de um dia de mar.</h2><p>Quartos para casais e famílias, com comodidades para uma estadia prática na Praia do Morro. A configuração adequada depende da quantidade de hóspedes e da disponibilidade nas datas escolhidas.</p></MotionReveal><div className="paa-amenities"><div><Snowflake/><span><strong>Ar-condicionado</strong><small>Conforto para descansar</small></span></div><div><Tv/><span><strong>TV</strong><small>Entretenimento no quarto</small></span></div><div><Wifi/><span><strong>Wi-Fi</strong><small>Conectividade na estadia</small></span></div><div><Coffee/><span><strong>Frigobar</strong><small>Praticidade no dia a dia</small></span></div><div><Users/><span><strong>Quartos para famílias</strong><small>Consulte a configuração</small></span></div><div><Check/><span><strong>Café da manhã</strong><small>Incluso na hospedagem</small></span></div></div><button className="paa-btn paa-btn-dark" data-funnel-cta="portfolio" data-funnel-client="pousada-azul-atlantica" onClick={openBooking}>Consultar uma acomodação <ArrowRight size={17}/></button></div></div></section>

      <section id="cafe" className="paa-section paa-breakfast"><div className="paa-container paa-breakfast-grid"><MotionReveal><p className="paa-kicker paa-kicker-light">BOM DIA, GUARAPARI</p><h2>O dia começa melhor com <em>café da manhã incluso.</em></h2><p>Antes de caminhar pela orla ou aproveitar a Praia do Morro, comece a manhã com a comodidade do café da manhã oferecido pela pousada.</p><button className="paa-btn paa-btn-gold" data-funnel-cta="portfolio" data-funnel-client="pousada-azul-atlantica" onClick={openBooking}>Quero consultar datas <ArrowRight size={17}/></button></MotionReveal><MotionParallax className="paa-breakfast-parallax" speed={20}><div className="paa-breakfast-art"><Tile photo="cafe" label="Café da manhã da pousada"/><div className="paa-breakfast-note"><Coffee/><span><strong>Uma manhã mais leve</strong><small>Café da manhã incluso na hospedagem</small></span></div></div></MotionParallax></div></section>

      <section className="paa-section paa-gallery"><div className="paa-container"><div className="paa-gallery-heading"><MotionReveal><p className="paa-kicker">UM POUCO DA AZUL ATLÂNTICA</p><h2>Veja onde sua próxima viagem pode começar.</h2></MotionReveal><MotionReveal delay={100}><p>Fachada, acomodação, café da manhã e paisagens de Guarapari — fotografias fornecidas para apresentar a pousada e o destino com transparência.</p></MotionReveal></div><div className="paa-gallery-grid"><MotionCard index={0} className="paa-gallery-item paa-gallery-large"><Tile photo="fachada" label={GALLERY[0].label} onClick={()=>openGallery(0)}/></MotionCard><MotionCard index={1} className="paa-gallery-item"><Tile photo="casal" label={GALLERY[1].label} onClick={()=>openGallery(1)}/></MotionCard><MotionCard index={2} className="paa-gallery-item"><Tile photo="cafe" label={GALLERY[2].label} onClick={()=>openGallery(2)}/></MotionCard><MotionCard index={3} className="paa-gallery-item"><Tile photo="hero" label={GALLERY[3].label} onClick={()=>openGallery(3)}/></MotionCard><MotionCard index={4} className="paa-gallery-item"><Tile photo="entrada" label={GALLERY[4].label} onClick={()=>openGallery(4)}/></MotionCard><MotionCard index={5} className="paa-gallery-item"><Tile photo="quarto" label={GALLERY[5].label} onClick={()=>openGallery(5)}/></MotionCard></div></div></section>

      <section id="pet-friendly" className="paa-section paa-pet"><div className="paa-container paa-pet-grid"><MotionReveal variant="scale" className="paa-pet-seal-reveal"><div className="paa-pet-seal"><div><PawPrint size={44}/></div><span>TRAVELMYTH</span><strong>DOG<br/>FRIENDLY</strong><small>CATEGORY · 2023</small></div></MotionReveal><MotionReveal><p className="paa-kicker">A VIAGEM TAMBÉM É DELES</p><h2>Guarapari é ainda melhor quando a família inteira pode vir.</h2><p>A Pousada Azul Atlântica aceita pets e foi incluída na categoria <strong>Dog-Friendly do Travelmyth em 2023</strong>. Esse reconhecimento é apresentado como referência histórica, sem sugerir renovação ou certificação atual.</p><p className="paa-pet-note">Informe no formulário que vai viajar com seu pet para confirmar as condições atuais e eventuais taxas.</p><button className="paa-btn paa-btn-dark" data-funnel-cta="portfolio" data-funnel-client="pousada-azul-atlantica" onClick={openBooking}>Consultar hospedagem com pet <ArrowRight size={17}/></button></MotionReveal></div></section>

      <section id="localizacao" className="paa-section paa-location"><div className="paa-container paa-location-grid"><MotionReveal><p className="paa-kicker paa-kicker-light">PRAIA DO MORRO · GUARAPARI</p><h2>Um endereço perto do que faz você viajar.</h2><p>Estamos na Avenida Atlântica, 656, na Praia do Morro, em Guarapari — Espírito Santo. A região permite incluir a orla e as opções locais no seu roteiro.</p><div className="paa-address"><MapPin/><span><strong>Av. Atlântica, 656</strong><small>Praia do Morro · Guarapari — ES · 29216-100</small></span></div><a className="paa-btn paa-btn-gold" href={MAP_URL} target="_blank" rel="noreferrer">Como chegar <MapPin size={17}/></a></MotionReveal><div className="paa-map-parallax" style={{ width: "100%", height: "min(420px, 100vw)", minHeight: 340, maxHeight: 420 }}><div className="paa-map" style={{ position: "relative", width: "100%", height: "100%", minHeight: 340, maxHeight: 420, contain: "layout paint" }}><iframe title="Mapa interativo para chegar à Pousada Azul Atlântica, Praia do Morro, Guarapari" src={MAP_EMBED} loading="lazy" width={900} height={420} style={{ position: "absolute", inset: 0, display: "block", width: "100%", height: "100%" }} referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/><a className="paa-map-open" href={MAP_URL} target="_blank" rel="noreferrer"><MapPin size={15}/> Abrir rota no Google Maps</a></div></div></div></section>

      <section className="paa-section paa-faq"><div className="paa-container paa-faq-grid"><div><p className="paa-kicker">ANTES DE RESERVAR</p><h2>Informações para planejar com tranquilidade.</h2><p>Envie sua consulta para receber disponibilidade e valores atualizados diretamente da equipe.</p></div><div className="paa-faq-list"><details><summary>Onde fica a Pousada Azul Atlântica?<b>+</b></summary><p>Na Avenida Atlântica, 656, Praia do Morro, Guarapari — Espírito Santo.</p></details><details><summary>Fica perto da Praia do Morro?<b>+</b></summary><p>Sim. A referência de localização é de aproximadamente 200 metros da praia.</p></details><details><summary>O café da manhã está incluso?<b>+</b></summary><p>Sim. O café da manhã está incluso na hospedagem.</p></details><details><summary>A pousada aceita pets?<b>+</b></summary><p>Sim. Pets são aceitos; confirme as condições atuais e eventuais taxas no atendimento.</p></details><details><summary>Quais comodidades existem nos quartos?<b>+</b></summary><p>As informações públicas indicam ar-condicionado, TV, Wi-Fi e frigobar. Confirme a configuração da unidade disponível.</p></details><details><summary>Como consulto disponibilidade e valores?<b>+</b></summary><p>Preencha as datas e a quantidade de hóspedes no formulário. A pousada confirma disponibilidade e valores antes de qualquer reserva.</p></details></div></div></section>

      <section className="paa-closing"><div className="paa-container"><p className="paa-kicker paa-kicker-light">SUA PRÓXIMA PAUSA TEM ENDEREÇO</p><MotionReveal variant="mask" as="h2">O mar está perto.<br/><em>Falta só escolher a data.</em></MotionReveal><p>Consulte sua estadia na Pousada Azul Atlântica e organize sua viagem a Guarapari com as informações essenciais desde o primeiro contato.</p><button className="paa-btn paa-btn-gold paa-btn-large" data-funnel-cta="portfolio" data-funnel-client="pousada-azul-atlantica" onClick={openBooking}>Consultar disponibilidade <ArrowRight size={19}/></button><small>Reservas sujeitas à confirmação de disponibilidade e valores.</small></div></section>
    </main>
    <footer className="paa-footer"><div className="paa-container"><a className="paa-brand" href="#inicio"><img loading="lazy" decoding="async" width="195" height="105" src={LOGO} alt=""/><span><strong>Azul Atlântica</strong><small>Praia do Morro · Guarapari</small></span></a><span>© {new Date().getFullYear()} Pousada Azul Atlântica · Guarapari — ES</span><a href="https://www.facebook.com/pousadaazulatlantica/" target="_blank" rel="noreferrer">Facebook oficial</a><PortfolioHostCredit /></div></footer>
    <button className={"paa-floating "+(floatingVisible?"is-visible":"")} data-placement={bookingExperience.placement} data-funnel-cta="portfolio" data-funnel-client="pousada-azul-atlantica" onClick={openBooking} aria-hidden={!floatingVisible} tabIndex={floatingVisible?0:-1}><CalendarDays size={19}/><span>Consultar hospedagem</span></button>
    {galleryIndex!==null?<div ref={galleryDialog} className="paa-lightbox" role="dialog" aria-modal="true" aria-label="Galeria de fotos da Pousada Azul Atlântica" onMouseDown={event=>{if(event.target===event.currentTarget)closeGallery();}}><button type="button" className="paa-lightbox-close" onClick={closeGallery} aria-label="Fechar galeria"><X size={22}/></button><button type="button" className="paa-lightbox-nav is-previous" onClick={()=>moveGallery(-1)} aria-label="Foto anterior"><ChevronLeft size={28}/></button><figure><img src={PHOTOS+GALLERY[galleryIndex].photo+".webp"} alt={GALLERY[galleryIndex].label} width={GALLERY[galleryIndex].width} height={GALLERY[galleryIndex].height} loading="lazy" decoding="async"/><figcaption>{GALLERY[galleryIndex].label}</figcaption></figure><button type="button" className="paa-lightbox-nav is-next" onClick={()=>moveGallery(1)} aria-label="Próxima foto"><ChevronRight size={28}/></button><span className="paa-lightbox-count" aria-live="polite">{galleryIndex+1} / {GALLERY.length}</span></div>:null}
    {bookingOpen?<BookingModal onClose={closeBooking}/>:null}
  </div></MotionScope>;
}
