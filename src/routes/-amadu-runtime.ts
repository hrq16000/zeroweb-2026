import { portfolioVisitorOrigin } from "@/lib/portfolio-visitor-origin";
import { portfolioMessageFrame } from "@/lib/portfolio-message-frame";

export function mountAmadu(root: HTMLElement, getVisitorLocation: () => { city: string; state: string } | null) {
const abort = new AbortController();
const signal = abort.signal;

const q = (id: string) => root.querySelector<HTMLElement>('#'+id)!;
const funnel=q('funil') as HTMLDialogElement;let trigger: HTMLButtonElement | null=null;
root.querySelectorAll<HTMLButtonElement>('[data-open-funnel]').forEach(button=>button.addEventListener('click',()=>{
  if(funnel.open)return;trigger=button;{ funnel.showModal(); window.dispatchEvent(new Event("0web:portfolio-funnel-open")); }q('funil-titulo').focus();
},{signal}));
funnel.querySelector('[data-close-funnel]')!.addEventListener('click',()=>funnel.close(),{signal});
funnel.addEventListener('close',()=>{window.dispatchEvent(new Event("0web:portfolio-funnel-close"));trigger?.focus({preventScroll:true});trigger=null},{signal});
const form=q('form'),review=q('review'),date=q('data') as HTMLInputElement,group=q('grupo') as HTMLInputElement,message=q('msg') as HTMLTextAreaElement;const now=new Date();date.min=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
function draft({day,period,people,extra,origin}: Record<'day'|'period'|'people'|'extra'|'origin', string>){const frame=portfolioMessageFrame(origin);return ['*CONSULTA DE BRUNCH*','','Olá, Amadú Café! Tudo bem?','Vim pela página da cafeteria e gostaria de consultar disponibilidade.',...frame.opening, ...portfolioVisitorOrigin(getVisitorLocation()),'','📅 Dia: '+day,'🕒 Período: '+period,'👥 Pessoas: '+people,...(extra?['📝 Observação: '+extra]:[]),'','Podem confirmar disponibilidade e orientar como funciona?'].join('\n')+frame.footer}
form.addEventListener('submit',e=>{e.preventDefault();const day=date.value.split('-').reverse().join('/');message.value=draft({day,period:(q('periodo') as HTMLSelectElement).value,people:group.value,extra:(q('obs') as HTMLInputElement).value.trim(),origin:window.location.href});form.hidden=true;review.hidden=false;q('status').textContent='';q('rtitle').focus()},{signal});
q('edit').addEventListener('click',()=>{review.hidden=true;form.hidden=false;date.focus()},{signal});q('copy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(message.value);q('status').textContent='Mensagem copiada. Nada foi enviado.'}catch{message.select();q('status').textContent='Texto selecionado. Use a opção Copiar do seu dispositivo.'}},{signal});

const film=root.querySelector<HTMLElement>('.film')!;
const stage=film.querySelector<HTMLElement>('.film-pin')!;
const shots=Array.from(film.querySelectorAll<HTMLElement>('.film-shot'));
const copy=Array.from(film.querySelectorAll<HTMLElement>('[data-copy]'));
const nav=Array.from(film.querySelectorAll<HTMLElement>('[data-scene]'));
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const cue=[.06,.51,.9];
let active=-1,raf=0,selection=0;
const limit=(v: number,min=0,max=1)=>Math.min(max,Math.max(min,v));
const smooth=(a: number,b: number,v: number)=>{const t=limit((v-a)/(b-a));return t*t*(3-2*t)};
const motion=(value: number)=>String(Math.round(value*100)/100);
function render(){
  raf=0;
  const bounds=film.getBoundingClientRect(),travel=Math.max(1,film.offsetHeight-stage.offsetHeight);
  const p=reduced.matches?cue[selection]:limit(-bounds.top/travel);
  film.style.setProperty('--progress',String(p));
  const entering=smooth(.245,.385,p),leaving=smooth(.605,.745,p);
  const op=[1-entering,entering*(1-leaving),leaving];
  const next=p<.32?0:p<.68?1:2;
  if(active!==next){for(let i=0;i<3;i++){copy[i].hidden=i!==next;nav[i].setAttribute('aria-current',String(i===next))}active=next}
  for(let i=0;i<3;i++){
    const shot=shots[i];
    shot.style.opacity=String(op[i]);
    if(op[i]===0||reduced.matches)continue;
    const move=limit((p-[0,.245,.605][i])/[.385,.5,.395][i]);
    const camera=[-1.7,1.4,-.8][i]*(1-move);
    const approach=[1.12,.94,1.16][i], drift=[-1,1,-1][i];
    shot.style.transform='translate3d('+motion(drift*move*1.6)+'%, '+motion((i-1)*move*1.1)+'%, 0) rotateZ('+motion((i===1?-.45:.35)*(1-move))+'deg)';
    (shot.firstElementChild as HTMLElement).style.transform='translate3d('+motion(drift*move*3.5)+'%, '+motion(-move*1.1)+'%, '+motion(move*70)+'px) scale('+motion(approach-move*.12)+')';
    (shot.lastElementChild as HTMLElement).style.transform='translate3d('+motion(-drift*move*11)+'%, '+motion(move*4)+'%, '+motion(35+move*75)+'px) rotateZ('+motion((i===1?1:-1)*move*.65)+'deg)';
    shot.style.setProperty('--shot-temp',String([1,-.35,.7][i]));
  }
}
function request(){if(!raf)raf=requestAnimationFrame(render)}
for(let i=0;i<3;i++){nav[i].addEventListener('click',()=>{selection=i;if(reduced.matches){request();return}const y=film.getBoundingClientRect().top+scrollY+(film.offsetHeight-stage.offsetHeight)*cue[i];scrollTo({top:y,behavior:'smooth'})},{signal})}
addEventListener('scroll',request,{passive:true,signal});
addEventListener('resize',request,{signal});
reduced.addEventListener('change',request,{signal});
root.classList.remove('no-film-js');
request();

return () => { abort.abort(); if (raf) cancelAnimationFrame(raf); };
}
