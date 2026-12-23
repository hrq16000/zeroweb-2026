import { portfolioVisitorOrigin } from "@/lib/portfolio-visitor-origin";
import { portfolioMessageFrame } from "@/lib/portfolio-message-frame";

export function mountGuizao(root: HTMLElement, getVisitorLocation: () => { city: string; state: string } | null) {
const events = new AbortController();
const signal = events.signal;
const id = (x: string) => root.querySelector<HTMLElement>("#" + x)!;
const scene=root.querySelector<HTMLElement>('.reel')!, pin=scene.firstElementChild as HTMLElement, intro=root.querySelector<HTMLElement>('.intro')!;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const bench=root.querySelector<HTMLElement>('.bench')!;
const steps=Array.from(bench.querySelectorAll<HTMLElement>('[data-bench-step]'));
root.classList.add('has-bench-motion');
function paintBench(){
  if(reduced.matches){bench.style.setProperty('--bench-drift','0');return;}
  const center=innerHeight*.54;
  let active=0, nearest=Infinity, drift=0;
  steps.forEach((step,index)=>{
    const rect=step.getBoundingClientRect(),distance=center-(rect.top+rect.height/2);
    if(Math.abs(distance)<nearest){nearest=Math.abs(distance);active=index;drift=Math.max(-1,Math.min(1,distance/Math.max(1,rect.height)));}
  });
  bench.dataset.active=String(active+1);
  bench.style.setProperty('--bench-drift',drift.toFixed(3));
  bench.style.setProperty('--bench-progress',String(clamp((active+drift)/Math.max(1,steps.length-1))));
}
let frame=0;
const clamp=(n: number)=>Math.max(0,Math.min(1,n));
function paint(){frame=0;paintBench();const p=reduced.matches?0:clamp(-scene.getBoundingClientRect().top/Math.max(1,scene.offsetHeight-pin.offsetHeight));const delta=clamp((p-.34)/.3);const next=clamp((p-.58)/.23);for(const [k,v] of Object.entries({p,move:(-p*5)+'%',z:(p*65)+'px',yaw:(p*-3.3)+'deg',blade:(p*-19)+'%',lift:(p*9)+'%',intro:1-delta,ty:(delta*-32)+'px',finish:next,by:((1-next)*35)+'px',cut:clamp((p-.08)/.74)}))pin.style.setProperty('--'+k,String(v));intro.inert=delta>=.96;id('quick').hidden=scene.getBoundingClientRect().bottom>pin.offsetHeight*.72&&delta<.86;}
function schedule(){if(!frame)frame=requestAnimationFrame(paint)}
addEventListener('scroll',schedule,{passive:true, signal});addEventListener('resize',schedule,{signal});reduced.addEventListener('change',schedule,{signal});schedule();
const audio=id('ambience') as HTMLAudioElement,sound=id('sound');
audio.volume=.18;
function sync(){sound.textContent=audio.paused?'Ativar som':'Pausar som';sound.setAttribute('aria-pressed',String(!audio.paused))}
async function soundOn(){try{await audio.play()}catch{}sync()}
audio.addEventListener('play',sync,{signal});audio.addEventListener('pause',sync,{signal});
sound.addEventListener('click',()=>{if(audio.paused){void soundOn()}else{audio.pause()}},{signal});
if(!reduced.matches)void soundOn();
const dlg=id('funnel') as HTMLDialogElement,form=id('booking') as HTMLFormElement,review=id('review'),day=id('day') as HTMLInputElement,msg=id('message') as HTMLTextAreaElement;
const localDay=new Date(),pad=(x: number)=>String(x).padStart(2,'0');
day.min=[localDay.getFullYear(),pad(localDay.getMonth()+1),pad(localDay.getDate())].join('-');
let opener: HTMLElement | undefined;
for(const button of root.querySelectorAll<HTMLButtonElement>('[data-funnel]')){button.setAttribute('aria-haspopup','dialog');button.addEventListener('click',()=>{opener=button;if(button.dataset.service){(id('service') as HTMLSelectElement).value=button.dataset.service;form.hidden=false;review.hidden=true}if(!dlg.open){ dlg.showModal(); window.dispatchEvent(new Event("0web:portfolio-funnel-open")); }id('ft').focus();},{signal})}
id('close').addEventListener('click',()=>dlg.close(),{signal});
dlg.addEventListener('close',()=>{window.dispatchEvent(new Event("0web:portfolio-funnel-close"));opener?.focus({preventScroll:true});opener=undefined},{signal});
day.addEventListener('input',()=>day.setCustomValidity(''),{signal});
form.addEventListener('submit',e=>{e.preventDefault();const d=new Date(day.value+'T12:00:00');if(d.getDay()===0||d.getDay()===1){day.setCustomValidity('Escolha um dia de terça a sábado.');day.reportValidity();return}const pretty=day.value.split('-').reverse().join('/');const frame=portfolioMessageFrame(window.location.href);msg.value=['*PEDIDO DE AGENDAMENTO*','','Olá, Guizão! Tudo bem?','Vim pela página da Barbearia do Guizão e queria agendar um horário.',...frame.opening, ...portfolioVisitorOrigin(getVisitorLocation()),'','✂️ Serviço: '+(id('service') as HTMLSelectElement).value,'📅 Data de preferência: '+pretty,'🕒 Período: '+(id('slot') as HTMLSelectElement).value,'','Pode me confirmar a disponibilidade?'].join('\n')+frame.footer;form.hidden=true;review.hidden=false;id('rt').focus();},{signal});
id('edit').addEventListener('click',()=>{review.hidden=true;form.hidden=false;id('service').focus()},{signal});

return () => { events.abort(); root.classList.remove('has-bench-motion'); audio.pause(); if(frame) cancelAnimationFrame(frame); };
}
