import { portfolioVisitorOrigin } from "@/lib/portfolio-visitor-origin";
import { portfolioMessageFrame } from "@/lib/portfolio-message-frame";

export function mountGosto(root: HTMLElement, getVisitorLocation: () => { city: string; state: string } | null) {
  const abort = new AbortController(); const { signal } = abort;
  const get = <T extends HTMLElement>(id: string) => root.querySelector<T>("#" + id)!;
  const dialog = get<HTMLDialogElement>("funnel"), form = get<HTMLFormElement>("form"), details = get("details"), confirmation = get("confirmation");
  const type = form.elements.namedItem("tipo") as HTMLSelectElement, message = get<HTMLTextAreaElement>("review");
  let trigger: HTMLButtonElement | null = null;
  root.querySelectorAll<HTMLButtonElement>("[data-open]").forEach(button => button.addEventListener("click", () => {
    if (dialog.open) return; trigger=button; type.value=button.dataset.open || "Consulta geral";
    details.hidden=false; confirmation.hidden=true; dialog.showModal();
    window.dispatchEvent(new Event("0web:portfolio-funnel-open")); get("gv-dialog-title").focus();
  }, {signal}));
  get("close").addEventListener("click",()=>dialog.close(),{signal});
  dialog.addEventListener("close",()=>{window.dispatchEvent(new Event("0web:portfolio-funnel-close")); trigger?.focus({preventScroll:true}); trigger=null;},{signal});
  form.addEventListener("submit",(event)=>{
    event.preventDefault();
    const fields=new FormData(form); const value=(name:string)=>String(fields.get(name)??"").trim().slice(0,300);
    const frame=portfolioMessageFrame(window.location.href);
    message.value=["*CONSULTA DE SORVETES*","","Olá, Gosto de Verão! Tudo bem?","Vim pela página da sorveteria e gostaria de consultar sabores e disponibilidade.",...frame.opening,...portfolioVisitorOrigin(getVisitorLocation()),"", "🍦 Opção: "+value("tipo"),"🗓️ Quando: "+value("data"), ...(value("quantidade")?["Quantidade: "+value("quantidade")]:[]), ...(value("nome")?["Nome: "+value("nome")]:[]), ...(value("msg")?["Preferências: "+value("msg")]:[]),"","Podem confirmar as opções, valores e atendimento?"].join("\n")+frame.footer;
    details.hidden=true; confirmation.hidden=false; get("copyStatus").textContent=""; message.focus();
  },{signal});
  get("edit").addEventListener("click",()=>{confirmation.hidden=true;details.hidden=false;type.focus()},{signal});
  get("copy").addEventListener("click",async()=>{try{await navigator.clipboard.writeText(message.value);get("copyStatus").textContent="Mensagem copiada. Nada foi enviado."}catch{message.select();get("copyStatus").textContent="Texto selecionado."}},{signal});
  const reduced=matchMedia("(prefers-reduced-motion: reduce)"), hero=root.querySelector<HTMLElement>(".hero")!, track=root.querySelector<HTMLElement>(".scene-track")!, scenes=Array.from(track.querySelectorAll<HTMLElement>(".scene"));
  const origin=root.querySelector<HTMLElement>(".gv-origin");
  let raf=0;
  function render(){raf=0; if(reduced.matches){root.style.setProperty("--depth","0"); scenes.forEach(s=>s.style.setProperty("--scene-depth","0")); origin?.style.setProperty("--origin-depth","0"); return}
    const bounds=hero.getBoundingClientRect(), h=innerHeight; root.style.setProperty("--depth",String(Math.max(0,Math.min(1,-bounds.top/Math.max(1,bounds.height)))));
    if(origin){const rect=origin.getBoundingClientRect();origin.style.setProperty("--origin-depth",String(Math.max(-1,Math.min(1,(h*.5-(rect.top+rect.height*.5))/h))))}
    scenes.forEach(s=>{const rect=s.getBoundingClientRect();const vertical=Math.max(-1,Math.min(1,(h*.5-(rect.top+rect.height*.5))/h)); s.style.setProperty("--scene-depth",String(vertical))});
  }
  const request=()=>{if(!raf)raf=requestAnimationFrame(render)};
  window.addEventListener("scroll",request,{passive:true,signal}); window.addEventListener("resize",request,{signal}); reduced.addEventListener("change",request,{signal}); request();
  const audioBtn=get<HTMLButtonElement>("audio"); let audio: AudioContext | undefined; let gain: GainNode | undefined; let loop:number|undefined; let playing=false, phraseCount=0, wanted=true;
  const pause=()=>{wanted=false;playing=false; if(loop!==undefined)clearInterval(loop); loop=undefined;if(gain&&audio)gain.gain.setTargetAtTime(0,audio.currentTime,.1);audioBtn.textContent="♫ Ativar som";audioBtn.setAttribute("aria-pressed","false")};
  const start=async()=>{try{if(playing||reduced.matches||!wanted)return; audio??=new AudioContext(); if(!gain){gain=audio.createGain();gain.connect(audio.destination)} await audio.resume(); if(playing||!wanted||signal.aborted||reduced.matches)return; gain.gain.setTargetAtTime(.035,audio.currentTime,.12);playing=true;
    const phrase=()=>{if(!playing||!audio||!gain)return;const ctx=audio; [261.63,329.63,392,493.88].forEach((v,i)=>{const t=ctx.currentTime+i*.7,o=ctx.createOscillator(),g=ctx.createGain();o.type="sine";o.frequency.value=v*(phraseCount%2===0?1:1.12246);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.21,t+.055);g.gain.exponentialRampToValueAtTime(.001,t+1.2);o.connect(g).connect(gain!);o.start(t);o.stop(t+1.3)});phraseCount++};
    phrase();loop=window.setInterval(phrase,4600);audioBtn.textContent="♫ Pausar som";audioBtn.setAttribute("aria-pressed","true");
  }catch{pause()}};
  audioBtn.setAttribute("aria-pressed","false"); audioBtn.addEventListener("click",()=>{if(playing)pause();else {wanted=true;void start()}},{signal});
  const resumeOnGesture=(event: Event)=>{if(wanted&&!playing&&event.target instanceof Element&&!event.target.closest("#audio"))void start()};
  root.addEventListener("pointerdown",resumeOnGesture,{signal,passive:true});
  root.addEventListener("keydown",resumeOnGesture,{signal});
  // Autoplay is attempted; browsers may require a gesture. User pause always wins.
  if(!reduced.matches) void start();
  return()=>{abort.abort(); cancelAnimationFrame(raf);pause(); if(audio)void audio.close()};
}

