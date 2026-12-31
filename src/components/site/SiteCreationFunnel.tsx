import { useCallback, useEffect, useRef, useState, type FormEvent, type MouseEvent, type ReactNode } from "react";
import { useServerFn } from "@tanstack/react-start";
import { GeoIntelligenceLocationField, type GeoIntelligenceLocationSelection } from "@/components/site/GeoIntelligenceLocationField";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";
import { primary, extra } from "@/lib/site-profissional/choices";
import { getAttributionPayload } from "@/lib/site-config";
import { getConsent, trackConversion } from "@/lib/analytics";
import { dispatchCrmLead } from "@/lib/crm-intake.functions";
import { submitSiteCreationLead, submitSeoLead } from "@/lib/site-creation-intake.functions";
import { SITE_CREATION_PRIORITIES, SITE_CREATION_ENTRY_POINTS, getServiceIntakeProfile, type ServiceIntakeProfile,
  type SiteCreationNeed, type SiteCreationEntryPoint, type SiteCreationIntake,
  maskSiteCreationPhone, normalizeSiteCreationPhone, needLabel, siteCreationIntakeSchema } from "@/lib/site-creation-contract";
import "./site-creation-funnel.css";

const EVENT="0web:site-creation-intent";
type Intent={entry:SiteCreationEntryPoint;need?:SiteCreationNeed};
export function SiteCreationFunnelCTA({entry,need,children,className="sce-button"}:{entry:SiteCreationEntryPoint;need?:SiteCreationNeed;children:ReactNode;className?:string}){
  function handle(e:MouseEvent<HTMLAnchorElement>){
    if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
    window.dispatchEvent(new CustomEvent<Intent>(EVENT,{detail:{entry,need}}));
  }
  return <a href="#sce-funil" data-sce-funnel-entry={entry} onClick={handle} className={className}>{children}</a>;
}

const questions=["O que você precisa resolver?","Qual é o segmento do seu negócio?","Em qual cidade você atende?","O que é prioridade agora?","Como podemos entrar em contato?"];
type Selected=NonNullable<SiteCreationIntake["municipality"]>;
type Result={created:boolean};

export function SiteCreationFunnel({profile="creation"}:{profile?:ServiceIntakeProfile}={}){
  const config=getServiceIntakeProfile(profile);
  const isSeo=profile==="seo";
  const [step,setStep]=useState(0);
  const [entry,setEntry]=useState<SiteCreationEntryPoint>("recomendador");
  const [need,setNeed]=useState<SiteCreationNeed|undefined>();
  const [segment,setSegment]=useState("");
  const [expanded,setExpanded]=useState(false);
  const [city,setCity]=useState<Selected|null>(null);
  const [priority,setPriority]=useState<SiteCreationIntake["priority"]|undefined>();
  const [name,setName]=useState("");
  const [phone,setPhone]=useState("");
  const [consent,setConsent]=useState(false);
  const [honey,setHoney]=useState("");
  const [busy,setBusy]=useState(false);
  const [locating,setLocating]=useState(false);
  const [error,setError]=useState("");
  const [result,setResult]=useState<Result|null>(null);
  const panel=useRef<HTMLDivElement>(null),locked=useRef(false),title=useRef<HTMLHeadingElement>(null),locationAttempt=useRef(0),started=useRef(false);
  const submitCreation=useServerFn(submitSiteCreationLead);
  const submitSeo=useServerFn(submitSeoLead);
  const submit=isSeo?submitSeo:submitCreation;
  const notify=useServerFn(dispatchCrmLead);
  const geo=useGeoLocation();

  function advance(next:number){started.current=true;setError("");setStep(next);}
  useEffect(()=>{
    if(!started.current)return;
    title.current?.focus({preventScroll:true});
    const frame=requestAnimationFrame(()=>{
      const bounds=title.current?.getBoundingClientRect();
      if(bounds&&(bounds.top<100||bounds.bottom>innerHeight-30))
        panel.current?.scrollIntoView({block:"start",behavior:"auto"});
    });
    return ()=>cancelAnimationFrame(frame);
  },[step,result]);
  useEffect(()=>{
    const onIntent=(event:Event)=>{
      if(locked.current||isSeo)return;
      const intent=(event as CustomEvent<Intent>).detail;
      if(!intent||!SITE_CREATION_ENTRY_POINTS.includes(intent.entry))return;
      setEntry(intent.entry);
      if(intent.need&&config.needs.some(n=>n.id===intent.need)){
        setNeed(intent.need);setResult(null);advance(1);
      }else if(!started.current)advance(0);
    };
    window.addEventListener(EVENT,onIntent);return()=>window.removeEventListener(EVENT,onIntent)
  },[isSeo,profile]);
  const pickCity=useCallback((selected:GeoIntelligenceLocationSelection|null)=>{
    if(!selected?.id){setCity(null);return}
    const next:Selected={id:selected.id,city:selected.city,state:selected.state,source:selected.source};
    setCity(prev=>prev?.id===next.id&&prev.city===next.city&&prev.state===next.state&&prev.source===next.source?prev:next)
  },[]);
  async function locate(){
    const ticket=++locationAttempt.current;
    setLocating(true);setError("");
    try{
      if(city?.source==="manual"||city?.source==="ibge"){setLocating(false);return}
      const detected=geo.location?.source==="manual"||geo.location?.source==="gps"?geo.location:await geo.requestGpsFallback()??geo.location;
      if(ticket!==locationAttempt.current)return;
      if(detected)setCity({id:detected.id,city:detected.city,state:detected.state,source:detected.source});
      else setError("Não foi possível localizar automaticamente. Escolha município e UF na lista.");
    }catch{if(ticket===locationAttempt.current)setError("Escolha seu município na lista.")}
    finally{if(ticket===locationAttempt.current)setLocating(false)}
  }
  function back(){
    if(locked.current)return;
    locationAttempt.current++;setLocating(false);
    if(step===1&&expanded){setExpanded(false);return}
    advance(Math.max(0,step-1));
  }
  async function finish(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(locked.current||step!==4||!need||!priority||!city)return;
    const attribution=getAttributionPayload();
    const payload=siteCreationIntakeSchema.safeParse({need,segment,priority,municipality:city,name,phone:normalizeSiteCreationPhone(phone),
      consent,entry,website:honey,attribution:Object.fromEntries(["utm_source","utm_medium","utm_campaign","utm_content","utm_term","gclid","fbclid"].flatMap(k=>{
        const value=(attribution as Record<string,unknown>)[k];return typeof value==="string"&&value.trim()?[[k,value.slice(0,255)]]:[]
      }))});
    if(!payload.success){setError("Confira os campos e confirme a autorização de contato.");return}
    locked.current=true;setBusy(true);setError("");
    try{
      const response=await submit({data:payload.data});
      if(!response.ok){setError(response.reason==="invalid_location"?"Confirme novamente seu município e UF.":response.reason==="rate_limited"?"Muitos envios. Aguarde alguns minutos e tente novamente.":"Não conseguimos confirmar agora. Suas respostas continuam aqui.");if(response.reason==="invalid_location")setStep(2);return}
      setResult({created:response.created});setName("");setPhone("");setConsent(false);
      if(response.created){
        // Existing CRM dispatch only on a new committed lead — no extra conversion on a deduplicated attempt.
        void notify({data:{phone:payload.data.phone,source:config.source}}).catch(()=>{});
        try{
          trackConversion("generate_lead",{source:config.source,meta_event_name:"Lead"});
          const c=getConsent();
          const pixel=window as unknown as {fbq?:(...args:unknown[])=>void;__0web_meta_pixel_id?:string};
          if(c.decided===true&&c.ad_storage==="granted"&&pixel.__0web_meta_pixel_id&&typeof pixel.fbq==="function")
            pixel.fbq("track","Lead",{source:config.source});
        }catch{/* Conversion telemetry must not invalidate an accepted lead. */}
      }
    }catch{setError("Não conseguimos confirmar o envio. Tente novamente.")}
    finally{locked.current=false;setBusy(false)}
  }

  function choices<T extends string>(options:readonly T[],selected:T|undefined,pick:(value:T)=>void){
    return <div className="scf-choices">{options.map(value=><button key={value} type="button" aria-pressed={selected===value} onClick={()=>pick(value)}>{value}<span aria-hidden="true">{selected===value?"✓":"↗"}</span></button>)}</div>;
  }

  return <section id={config.anchor} className={isSeo?"scf-section seo-intake seo-shell":"scf-section sce-container"} aria-labelledby={isSeo?"seo-funnel-heading":"scf-heading"}>
    <div className="scf-intro"><p className="sce-kicker">DIAGNÓSTICO · 0WEB</p><h2 id={isSeo?"seo-funnel-heading":"scf-heading"}>{isSeo?<>Sua busca começa pelo <em>diagnóstico certo.</em></>:<>Seu projeto começa pela <em>necessidade real.</em></>}</h2><p>Responda em etapas. O pedido de diagnóstico é gratuito e não envolve pagamento nem contratação.</p><ol><li>Identifique o objetivo</li><li>Confirme seu segmento e sua cidade</li><li>Receba orientação pelo contato informado</li></ol></div>
    <div ref={panel} className="scf-panel" data-testid={isSeo?"seo-funnel":"site-creation-funnel"}>
      {result ? <div className="scf-success" role="status"><p className="scf-eyebrow">REGISTRO CONFIRMADO</p><h3 ref={title} tabIndex={-1}>{result.created?"Recebemos sua solicitação.":"Seu interesse já está registrado."}</h3><p>{result.created?"O diagnóstico chega à equipe da 0WEB pelo cadastro, mesmo que você feche a página.":"A organização do atendimento foi atualizada. Não é necessário enviar novamente."}</p>{isSeo?<a href="#seo-exp-title">Continuar explorando SEO ↗</a>:<a href="#sce-projetos">Continuar explorando os projetos ↗</a>}<p>Não houve contratação, cobrança ou mensagem enviada por você.</p></div>:<>
      <div className="scf-step"><span>ETAPA 0{step+1} / 05</span><progress aria-label="Progresso do diagnóstico" value={step+1} max={5}>{step+1} de 5</progress></div>
      <h3 ref={title} tabIndex={-1}>{questions[step]}</h3>
      {step===0&&<div className="scf-choices">{config.needs.map(n=><button key={n.id} type="button" aria-pressed={need===n.id} onClick={()=>{setNeed(n.id);advance(1)}}>{n.label}<span aria-hidden="true">↗</span></button>)}</div>}
      {step===1&&<>{need&&<p className="scf-picked">Objetivo: {needLabel(need,profile)}</p>}{choices(expanded?extra:primary,segment,value=>{setSegment(value);advance(2)})}{!expanded&&<button className="scf-secondary" type="button" onClick={()=>setExpanded(true)}>Outro segmento ↗</button>}</>}
      {step===2&&<div className="scf-city"><p>Podemos detectar seu município aproximado. Se preferir, selecione pela lista. Nunca precisamos da sua localização precisa para o diagnóstico.</p>
        <button type="button" className="scf-secondary" disabled={locating} onClick={locate}>{locating?"Buscando município…":"Usar localização do dispositivo"}</button>
        <GeoIntelligenceLocationField id={isSeo?"seo-cidade":"sce-criacao-cidade"} city={city?.city??""} state={city?.state??""} municipalityIbgeId={city?.id??null} locationSource={city?.source==="gps"?"ibge":city?.source??""} locationScope="business" onChange={pickCity} label="Cidade de atendimento" showGpsFallback={false}/>
        <button type="button" className="sce-button" disabled={!city||locating} onClick={()=>{if(city){locationAttempt.current++;setCity({...city,source:"manual"});advance(3)}}}>{city?"Confirmar "+city.city+"/"+city.state:"Confirme um município"}</button>
      </div>}
      {step===3&&choices(SITE_CREATION_PRIORITIES,priority,value=>{setPriority(value);advance(4)})}
      {step===4&&<form className="scf-contact" onSubmit={finish}>
        <p className="scf-picked">{need?needLabel(need,profile):""} · {segment} · {city?.city}/{city?.state}</p>
        <label>Seu nome<input name="name" autoComplete="name" maxLength={100} required value={name} onChange={e=>setName(e.target.value)}/></label>
        <label>WhatsApp com DDD<input name="phone" type="tel" autoComplete="tel-national" inputMode="tel" required value={phone} onChange={e=>setPhone(maskSiteCreationPhone(e.target.value))}/></label>
        <label className="scf-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" value={honey} onChange={e=>setHoney(e.target.value)}/></label>
        <label className="scf-consent"><input type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} required/> <span>Autorizo o contato da 0WEB para este diagnóstico. <a href="/politica-privacidade" target="_blank" rel="noopener noreferrer">Política de privacidade</a>.</span></label>
        <button className="sce-button" type="submit" disabled={busy||!consent}>{busy?"Registrando…":"Enviar meu diagnóstico ↗"}</button>
      </form>}
      {error&&<p role="alert" className="scf-error">{error}</p>}
      {step>0&&<button className="scf-back" type="button" onClick={back} disabled={busy}>← Voltar uma etapa</button>}
      </>}
      <noscript>{isSeo?<a href="/api/public/seo">Continuar no diagnóstico SEO sem JavaScript ↗</a>:<a href="/api/public/criacao-de-sites">Continuar no diagnóstico sem JavaScript ↗</a>}</noscript>
    </div>
  </section>;
}
