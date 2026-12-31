import { SITE_CREATION_SEGMENTS,SITE_CREATION_PRIORITIES,SITE_CREATION_ENTRY_POINTS,normalizeSiteCreationPhone,getServiceIntakeProfile,type ServiceIntakeProfile } from "./site-creation-contract";
import { byId, cities } from "@/lib/site-profissional/catalogue";
import { GEO_INTELLIGENCE_UFS, findExactGeoIntelligenceMunicipality, parseVercelGeoIntelligenceHint } from "@/lib/geo-intelligence-location";
import { primary,extra,pair } from "@/lib/site-profissional/choices";
import { submitSiteCreationOnServer } from "./site-creation-intake.server";
const tags=["utm_source","utm_medium","utm_campaign","utm_content","utm_term","gclid","fbclid"];
const escape=(v:unknown)=>String(v??"").replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const hidden=(key:string,value:unknown)=>'<input type="hidden" name="'+escape(key)+'" value="'+escape(value)+'">';
const choice=(key:string,value:string,label=value)=>'<button type="submit" name="'+escape(key)+'" value="'+escape(value)+'">'+escape(label)+'</button>';
const header={"Content-Type":"text/html; charset=utf-8","Cache-Control":"private, no-store","X-Robots-Tag":"noindex, nofollow","Referrer-Policy":"same-origin"};
function page(title:string,content:string,status=200,profile:ServiceIntakeProfile="creation"){const config=getServiceIntakeProfile(profile);return new Response('<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>'+escape(title)+' · 0WEB</title><style>*{box-sizing:border-box}body{margin:0;background:#071522;color:#f9f6f1;font:16px system-ui,sans-serif;line-height:1.5}main{max-width:640px;margin:auto;padding:25px 16px 55px}a{color:#7be9ff}img{width:112px;height:auto}h1{font-size:clamp(26px,6vw,40px);line-height:1.08}form{display:grid;gap:12px}button{display:block;text-align:left;width:100%;font:inherit;font-weight:700;color:#f9f6f1;background:#17364f;border:1px solid #486a83;border-radius:10px;padding:12px;min-height:44px}button:focus-visible,a:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #73e9ff;outline-offset:2px}select,input:not([type=checkbox]){width:100%;padding:12px;border:1px solid #597b92;border-radius:8px;background:#fff;color:#071522;font:inherit}label{display:block}small{color:#d1e2ee}.a11y{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}p[role=alert]{color:#ffb9bb}</style></head><body><main><a href="'+config.path+'"><img src="/0web-logo.webp" alt="0WEB"></a>'+content+'<p><a href="'+config.path+'#'+config.anchor+'">'+(profile==="seo"?"Voltar à página do serviço":"Voltar à página de criação de sites")+'</a></p></main></body></html>',{status,headers:header})}
function safeTags(request:Request,fields:Record<string,string>){
  const candidates=new URL(request.url).searchParams;
  const ref=request.headers.get("referer");
  if(ref)try{const u=new URL(ref);if(u.origin===new URL(request.url).origin)for(const k of tags){if(!candidates.has(k)&&u.searchParams.has(k))candidates.set(k,u.searchParams.get(k)??"")}}catch{}
  return Object.fromEntries(tags.flatMap(k=>{const v=fields[k]??candidates.get(k);return v?[ [k,v.slice(0,255)] ]:[]}));
}
function hint(request:Request){
  const h=parseVercelGeoIntelligenceHint({country:request.headers.get("x-vercel-ip-country"),city:request.headers.get("x-vercel-ip-city"),region:request.headers.get("x-vercel-ip-country-region")});
  return h?findExactGeoIntelligenceMunicipality(h.city,h.state,cities):null;
}
export function siteCreationNativeStep(request:Request, fields:Record<string,string>={}, error="", status=200,profile:ServiceIntakeProfile="creation"){
  const config=getServiceIntakeProfile(profile);
  const need=config.needs.find(x=>x.id===fields.need)?.id??"";
  const segment=SITE_CREATION_SEGMENTS.includes(fields.segment)?fields.segment:"";
  const municipality=byId.get(Number(fields.ibge));
  const priority=SITE_CREATION_PRIORITIES.find(x=>x===fields.priority)??"";
  const uf=Array.from(GEO_INTELLIGENCE_UFS).find(x=>x===fields.uf)??"";
  const entry=SITE_CREATION_ENTRY_POINTS.find(x=>x===fields.entry)??"hero";
  const reset=fields._back;
  const step=!need||reset==="1"?1:!segment||reset==="2"?2:!municipality||reset==="3"?3:!priority||reset==="4"?4:5;
  const attribution=safeTags(request,fields);
  const state={entry,...attribution,...(step>1?{need}:{}),...(step>2?{segment}:{}),...(step>3&&municipality?{ibge:municipality.id,uf:municipality.state}:{}),...(step>4?{priority}:{})};
  const fieldsHtml=Object.entries(state).map(([k,v])=>hidden(k,v)).join("");
  let body="";
  let title="";
  if(step===1){title="Qual é a sua necessidade?";body=config.needs.map(n=>choice("need",n.id,n.label)).join("")}
  if(step===2){title="Qual é o segmento do seu negócio?";body=(fields._other==="1"?extra:primary).map(v=>choice("segment",v)).join("")+(fields._other==="1"?"":choice("_other","1","Outro segmento ↗"))}
  if(step===3){
    title="Em qual município você atende?";
    const suggested=hint(request);
    body='<p>Selecione o município e a UF da lista; nenhuma localização precisa é necessária.</p>'
      +(suggested?choice("_suggested",String(suggested.id),"Confirmar "+pair(suggested)):"")
      +'<label for="sce-native-uf">Escolha o estado</label><select id="sce-native-uf" name="uf"><option value="">Selecione</option>'+Array.from(GEO_INTELLIGENCE_UFS).map(v=>'<option value="'+escape(v)+'"'+(v===uf?' selected':'')+'>'+escape(v)+'</option>').join("")+'</select>'+choice("_browse","1","Mostrar municípios da UF")
      +(uf?'<label for="sce-native-city">Município</label><select id="sce-native-city" name="ibge"><option value="">Selecione</option>'+cities.filter(c=>c.state===uf).map(c=>'<option value="'+c.id+'">'+escape(pair(c))+'</option>').join("")+'</select>'+choice("_confirm","1","Confirmar município"):"");
  }
  if(step===4){title="Qual é a prioridade do projeto?";body=SITE_CREATION_PRIORITIES.map(v=>choice("priority",v)).join("")}
  if(step===5){title="Como podemos entrar em contato?";body='<label>Seu nome<input name="name" autocomplete="name" maxlength="100" required></label><label>WhatsApp com DDD<input name="phone" autocomplete="tel-national" type="tel" required></label><label class="a11y" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off" value=""></label><label><input type="checkbox" name="consent" value="1" required> Autorizo contato para o diagnóstico. <a href="/politica-privacidade" target="_blank" rel="noopener noreferrer">Privacidade.</a></label>'+choice("_submit","1","Enviar meu diagnóstico ↗")}
  // All state is in POST body, never in query strings. Values are escaped and revalidated.
  const back=step>1?choice("_back",String(step-1),"← Voltar uma etapa"):"";
  return page(title,'<small>DIAGNÓSTICO · ETAPA '+step+' DE 5</small><h1>'+escape(title)+'</h1>'+(error?'<p role="alert">'+escape(error)+'</p>':'')+'<form method="post" action="'+config.endpoint+'">'+fieldsHtml+body+'</form>'+(back?'<form method="post" action="'+config.endpoint+'">'+fieldsHtml+back+'</form>':""),status,profile);
}

export async function siteCreationNativePost(request:Request,ip:string|null,profile:ServiceIntakeProfile="creation"){
  const config=getServiceIntakeProfile(profile);
  let same=true;const origin=request.headers.get("origin");
  if(origin)try{same=new URL(origin).origin===new URL(request.url).origin}catch{same=false}
  if(!same||request.headers.get("sec-fetch-site")==="cross-site"||!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded"))return page("Não foi possível continuar","<p>Origem de envio inválida.</p>",403,profile);
  if(Number(request.headers.get("content-length"))>16384)return page("Não foi possível continuar","<p>Dados muito grandes.</p>",413,profile);
  const form=await request.formData().catch(()=>null);
  if(!form)return page("Não foi possível continuar","<p>Dados inválidos.</p>",400,profile);
  const fields=Object.fromEntries(Array.from(form,([k,v])=>[k,String(v).slice(0,500)]));
  if(fields._suggested)fields.ibge=fields._suggested;
  if(fields._browse)fields.ibge="";
  if(fields._submit!=="1")return siteCreationNativeStep(request,fields,"",200,profile);
  const c=byId.get(Number(fields.ibge));
  if(!c)return siteCreationNativeStep(request,{...fields,ibge:""},"Confirme um município da lista.",422,profile);
  const result=await submitSiteCreationOnServer({
    need:fields.need,segment:fields.segment,priority:fields.priority,municipality:{id:c.id,city:c.city,state:c.state,source:"manual"},name:fields.name??"",phone:normalizeSiteCreationPhone(fields.phone??""),consent:fields.consent==="1",entry:fields.entry??"hero",website:fields.website??"",attribution:safeTags(request,fields)
  },request,ip,profile);
  if(!result.ok)return siteCreationNativeStep(request,fields,"Não foi possível confirmar o envio. Confira os dados e tente novamente.",422,profile);
  return page("Diagnóstico registrado",'<h1>'+(result.created?"Recebemos sua solicitação.":"Seu interesse já está registrado.")+'</h1><p>Seu pedido foi registrado no cadastro da 0WEB. Não existe contratação nem pagamento nesta etapa.</p><a href="'+config.path+'#'+config.returnAnchor+'">'+(profile==="seo"?"Continuar explorando o serviço ↗":"Continuar explorando os projetos ↗")+'</a>',200,profile);
}
