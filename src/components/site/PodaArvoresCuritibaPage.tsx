import { PortfolioFunnelPromotion } from "@/components/portfolio/PortfolioFunnelPromotion";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowRight, TreeDeciduous, Flame, Leaf, ShieldCheck, MessageCircle } from "lucide-react";
import { FLOATING_SLOT, FLOATING_Z } from "@/lib/floating-stack";
import "@/styles/poda-arvores-curitiba.css";
import { PortfolioHostCredit } from "@/components/portfolio/PortfolioHostCredit";

const clientContext = { clientKey: "poda-arvores-curitiba" } as const;
const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#e6b66c] px-6 py-3 font-bold text-[#16291d] transition hover:bg-[#f5cf95] motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4";
const municipal = "https://www.curitiba.pr.gov.br/";
const faqs = [
  ["Preciso de autorização para podar ou cortar?", "O procedimento depende da intervenção, da localização e da situação da árvore. Consulte a Prefeitura de Curitiba antes de executar o serviço, especialmente em áreas públicas ou quando houver corte ou remoção."],
  ["Como pedir orçamento de poda?", "Informe o tipo de imóvel, o bairro e a condição observada a uma distância segura. O valor e a possibilidade de executar dependem de avaliação do prestador."],
  ["Como comprar lenha?", "As placas anunciam lenha de eucalipto em pacotes e lenha seca para lareira, fogão e churrasqueira. Quantidade, preço, entrega e disponibilidade precisam ser confirmados."],
  ["É um site oficial?", "Não. É uma demonstração independente da 0WEB, baseada em anúncio local. O WhatsApp divulgado na placa permite consultar o prestador. A 0WEB não recebe nem armazena essa consulta; o prestador confirma preço, disponibilidade e condições."],
] as const;

export function PodaArvoresCuritibaPage() {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLElement | null>(null);
  const [kind, setKind] = useState("Poda de árvores");
  const [place, setPlace] = useState("Residência");
  const [detail, setDetail] = useState("Avaliar galhos");
  const [use, setUse] = useState("Lareira");
  const [step, setStep] = useState(1);
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [floating, setFloating] = useState<"hidden" | "general" | "wood" | "tree">("hidden");
  const progress = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    setReady(true);
    const element = root.current;
    if (!element) return;
    let frame = 0;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      frame = 0;
      const hero = element.querySelector("[data-poda-hero]");
      const wood = element.querySelector("#lenha");
      const guidance = element.querySelector("#orientacoes");
      const close = element.querySelector("#consulta");
      const height = window.innerHeight;
      const active = (node: Element | null) => Boolean(node && node.getBoundingClientRect().top < height * .65 && node.getBoundingClientRect().bottom > height * .35);
      setFloating((close && close.getBoundingClientRect().top < height * .75) || (hero && hero.getBoundingClientRect().bottom > height * .65) ? "hidden" : active(wood) ? "wood" : active(guidance) ? "tree" : "general");
      const rect = element.getBoundingClientRect();
      const fraction = Math.max(0, Math.min(1, -rect.top / Math.max(1, element.scrollHeight - height)));
      if (progress.current) progress.current.style.transform = "scaleX(" + fraction + ")";
      element.style.setProperty("--poda-depth", (reduced.matches ? 0 : Math.min(20, Math.max(0, -rect.top * .035))) + "px");
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const observer = typeof IntersectionObserver !== "undefined" ? new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) {
        entry.target.classList.add("poda-revealed");
        observer?.unobserve(entry.target);
      }
    }, { threshold: .12 }) : null;
    element.querySelectorAll("[data-poda-reveal]").forEach(node => observer?.observe(node));
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    schedule();
    return () => {
      if (frame) cancelAnimationFrame(frame);
      observer?.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
    };
  }, []);
  function start(service = "Poda de árvores", purpose = "Lareira") {
    trigger.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setKind(service); setPlace("Residência"); setUse(purpose); setDetail(service === "Lenha de eucalipto" ? "1 pacote" : "Avaliar galhos"); setStep(1);
    if (!dialog.current?.open) dialog.current?.showModal();
    setOpen(true);
    window.dispatchEvent(new CustomEvent("0web:portfolio-funnel-open"));
  }
  function closed() {
    setOpen(false); window.dispatchEvent(new CustomEvent("0web:portfolio-funnel-close")); trigger.current?.focus();
  }
  function next(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setStep(2); }
  const handoffPath = "/r/whatsapp/portfolio-poda-arvores-curitiba?" + new URLSearchParams({ service: kind, place, detail, ...(kind === "Lenha de eucalipto" ? { purpose: use } : {}) }).toString();
  return <div ref={root} id="inicio" data-poda-ready={ready ? "true" : "false"} className="poda-experience min-h-dvh overflow-x-clip bg-[#f7f4e8] text-[#1c3427]">
    <div className="bg-[#20382a] px-4 py-2 text-center text-xs font-semibold text-white">APRESENTAÇÃO INDEPENDENTE 0WEB · Consultas pelo WhatsApp anunciado pelo prestador</div>
    <header className="sticky top-0 z-20 border-b border-[#1c3427]/15 bg-[#f7f4e8]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 md:px-10">
        <a href="#inicio" className="flex items-center gap-2 font-black"><img src="/images/poda-arvores-curitiba/logo.svg" alt="" width="42" height="42" loading="lazy" decoding="async" /><span>Poda &amp; Lenha<small className="block text-xs font-medium">Curitiba · PR</small></span></a>
        <nav aria-label="Seções" className="hidden gap-6 text-sm font-bold sm:flex"><a href="#servicos">Serviços</a><a href="#orientacoes">Orientações</a><a href="#duvidas">Dúvidas</a></nav>
        <button className={button} onClick={()=>start()}>Consultar <ArrowRight size={17}/></button>
      </div>
    <div aria-hidden="true" className="h-1 bg-[#dce5d0]"><div ref={progress} className="h-full origin-left scale-x-0 bg-[#b47b30]"/></div>
    </header>
    <main>
      <section data-poda-hero className="relative isolate overflow-hidden bg-[#132d20] text-[#fff9e9]">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 py-16 md:px-10 lg:grid-cols-[1.1fr_.9fr] lg:py-24">
          <div><p className="text-sm font-bold uppercase tracking-[.2em] text-[#e6b66c]">Curitiba · Anúncio local</p><h1 className="mt-5 text-[clamp(2.8rem,7vw,6.5rem)] font-black leading-[.95] tracking-tight">Cuidado com a copa.<br/><span className="text-[#e6b66c]">Calor para o lar.</span></h1><p className="mt-6 max-w-xl text-lg leading-relaxed text-[#f5f0da]">Poda de árvores e lenha seca de eucalipto em pacotes, para lareira, fogão e churrasqueira. Descubra como organizar a consulta para cada necessidade.</p><div className="mt-8 flex flex-wrap gap-3"><button className={button} onClick={()=>start()}>Solicitar orçamento <ArrowRight size={18}/></button><a href="#servicos" className="rounded-full border border-white/50 px-6 py-3 font-bold hover:bg-white/10">Explorar serviços</a></div></div>
          <figure className="poda-depth m-0"><img src="/images/poda-arvores-curitiba/poda.webp" alt="Cena ilustrativa de poda de árvore em área residencial" width="960" height="720" loading="eager" decoding="async" className="h-auto w-full rounded-[2rem] border border-white/15" fetchPriority="high"/><figcaption className="mt-2 text-xs text-white/75">Imagem ilustrativa gerada por IA; não retrata um serviço executado pelo prestador.</figcaption></figure>
        </div>
      </section>
      <section data-poda-reveal id="servicos" className="mx-auto max-w-7xl scroll-mt-24 px-5 py-16 md:px-10">
        <p className="text-sm font-bold uppercase tracking-widest text-[#42614a]">Duas necessidades, dois caminhos</p><h2 className="mt-3 text-4xl font-black tracking-tight">O que você está procurando?</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-2">
          <article className="poda-lift rounded-[2rem] bg-[#dce5d0] p-7 md:p-10"><TreeDeciduous size={56} aria-hidden="true"/><h3 className="mt-5 text-3xl font-black">Poda de árvores</h3><p className="mt-3 leading-relaxed">Serviço anunciado para residências, sítios, chácaras e empresas. Informe a condição da árvore e as características do local antes de combinar a avaliação.</p><button className={button+" mt-7"} onClick={()=>start("Poda de árvores")}>Solicitar consulta de poda <ArrowRight size={18}/></button></article>
          <article className="poda-lift rounded-[2rem] bg-[#ead8b7] p-7 md:p-10"><figure className="m-0 overflow-hidden rounded-2xl"><img src="/images/poda-arvores-curitiba/lenha.webp" alt="Pacotes de lenha empilhados em abrigo" width="960" height="720" loading="lazy" decoding="async" className="poda-art aspect-[4/3] w-full object-cover"/><figcaption className="mt-2 px-2 text-xs">Imagem ilustrativa gerada por IA.</figcaption></figure><Flame size={36} className="mt-5" aria-hidden="true"/><h3 className="mt-3 text-3xl font-black">Lenha de eucalipto</h3><p className="mt-3 leading-relaxed">Lenha seca de eucalipto em pacotes, anunciada para lareira, fogão e churrasqueira. Consulte quantidade, disponibilidade, condições de retirada ou entrega e valor.</p><button className={button+" mt-7"} onClick={()=>start("Lenha de eucalipto")}>Solicitar consulta de lenha <ArrowRight size={18}/></button></article>
        </div>
      </section>
      <section id="lenha" data-poda-reveal className="scroll-mt-24 bg-[#e8dac0] px-5 py-16 md:px-10">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[#42614a]">Da madeira ao fogo</p>
          <h2 className="mt-3 text-4xl font-black tracking-tight">Três formas de aproveitar a lenha seca</h2>
          <p className="mt-3 max-w-2xl">A segunda placa anuncia essas três finalidades. Escolha a sua para preparar uma consulta contextualizada.</p>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {(["Lareira", "Fogão a lenha", "Churrasqueira"] as const).map((purpose, i) => <article key={purpose} className="poda-lift overflow-hidden rounded-[2rem] bg-[#fff9e9]">
              <div className="overflow-hidden bg-[#20382a]"><img src={["/images/poda-arvores-curitiba/lareira.webp","/images/poda-arvores-curitiba/fogao.webp","/images/poda-arvores-curitiba/churrasqueira.webp"][i]} alt={"Imagem ilustrativa de " + purpose} width="960" height="720" loading="lazy" decoding="async" className="poda-art aspect-[4/3] w-full object-cover"/></div>
              <div className="p-6"><h3 className="text-2xl font-black">{purpose}</h3><p className="mt-2 text-sm leading-relaxed">{["Consulte a quantidade para o seu espaço e a disponibilidade em pacotes.","Organize o pedido conforme a rotina de uso do fogão.","Informe a quantidade estimada para a ocasião."][i]}</p><button className={button+" mt-5 w-full"} onClick={()=>start("Lenha de eucalipto", purpose)}>Consultar {purpose.toLowerCase()} <ArrowRight size={16}/></button></div>
            </article>)}
          </div>
          <p className="mt-4 text-xs">Imagens ilustrativas geradas por IA para a 0WEB; não representam produtos, imóveis ou trabalhos reais do prestador.</p>
        </div>
      </section>
      <section id="evidencias" data-poda-reveal className="mx-auto max-w-7xl px-5 py-14 md:px-10">
        <div className="rounded-[2rem] border border-[#294936]/20 bg-white p-7 md:p-10">
          <p className="text-sm font-bold uppercase tracking-widest text-[#42614a]">O que os anúncios informam</p>
          <h2 className="mt-2 text-3xl font-black">Informações comerciais de origem identificada</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            <div><ShieldCheck aria-hidden="true"/><h3 className="mt-2 font-bold">Serviços anunciados</h3><p className="text-sm mt-2">Poda de árvores e lenha de eucalipto em pacotes.</p></div>
            <div><Flame aria-hidden="true"/><h3 className="mt-2 font-bold">Finalidades anunciadas</h3><p className="text-sm mt-2">Lenha seca para lareira, fogão e churrasqueira.</p></div>
            <div><TreeDeciduous aria-hidden="true"/><h3 className="mt-2 font-bold">Origem local</h3><p className="text-sm mt-2">Duas placas comerciais fotografadas em Curitiba com o mesmo canal anunciado. Não equivale a avaliação de clientes.</p></div>
          </div>
          <p className="mt-5 text-xs">Canal comercial confirmado pelo operador com base nas placas. Preço, disponibilidade, condições e avaliações não foram verificados.</p>
        </div>
      </section>
      <section data-poda-reveal id="orientacoes" className="scroll-mt-24 bg-[#294936] px-5 py-14 text-white"><div className="mx-auto max-w-7xl md:px-5"><h2 className="text-3xl font-black">Antes de qualquer intervenção</h2><div className="mt-7 grid gap-6 md:grid-cols-3"><article><ShieldCheck size={32}/><h3 className="mt-2 font-bold">Segurança primeiro</h3><p className="mt-2 text-sm leading-relaxed">Mantenha distância de galhos instáveis e de redes elétricas. Não tente fazer cortes por conta própria.</p></article><article><Leaf size={32}/><h3 className="mt-2 font-bold">Respeito à arborização</h3><p className="mt-2 text-sm leading-relaxed">Verifique com a Prefeitura as regras aplicáveis e autorizações necessárias.</p><a className="mt-2 inline-block underline" href={municipal} target="_blank" rel="noreferrer">Consultar Prefeitura de Curitiba</a></article><article><TreeDeciduous size={32}/><h3 className="mt-2 font-bold">Contexto do imóvel</h3><p className="mt-2 text-sm leading-relaxed">Residência, sítio, chácara ou empresa: a avaliação precisa considerar o ambiente. Preço e prazo não são anunciados.</p></article></div></div></section>
      <section data-poda-reveal id="duvidas" className="mx-auto max-w-5xl scroll-mt-24 px-5 py-16"><h2 className="text-3xl font-black">Perguntas frequentes</h2><div className="mt-6 space-y-3">{faqs.map(([q,a])=><details key={q} className="rounded-2xl border border-[#294936]/25 bg-white p-5"><summary className="cursor-pointer font-bold">{q}</summary><p className="mt-3 leading-relaxed">{a}</p></details>)}</div></section>
      <section id="consulta" className="bg-[#132d20] px-5 py-14 pb-24 text-center text-white"><h2 className="text-3xl font-black">Organize sua consulta</h2><p className="mx-auto mt-3 max-w-xl text-white/80">Proposta de site inspirada na placa fotografada na região da Anita Garibaldi. O WhatsApp anunciado é o canal de consulta. Cobertura, nome formal e condições devem ser confirmados com o prestador.</p><button className={button+" mt-6"} onClick={()=>start()}>Solicitar consulta <ArrowRight size={18}/></button><PortfolioHostCredit className="mt-8 text-sm" linkClassName="font-bold underline"/></section>
    </main>
    {!open&&<button data-poda-side-widget aria-label="Abrir atendimento lateral" className="fixed right-0 top-[40%] z-30 flex min-h-12 w-10 flex-col items-center justify-center gap-2 rounded-l-xl bg-[#20382a] px-2 py-3 text-white shadow-lg focus-visible:outline focus-visible:outline-2 sm:w-12" onClick={()=>start(floating==="wood"?"Lenha de eucalipto":"Poda de árvores")}><MessageCircle size={19}/><span className="text-xs font-bold [writing-mode:vertical-rl] rotate-180">Atendimento</span></button>}
    {!open&&floating!=="hidden"&&<button data-poda-floating aria-label="Consultar pelo WhatsApp" className={button+" fixed "+FLOATING_SLOT.right+" "+FLOATING_Z.fab+" right-4 !bg-[#166534] !text-white shadow-xl hover:!bg-[#15803d]"} onClick={()=>start(floating==="wood"?"Lenha de eucalipto":"Poda de árvores")}><MessageCircle size={18}/>{floating==="wood"?"Consultar lenha":floating==="tree"?"Consultar poda":"WhatsApp"}</button>}
    <dialog ref={dialog} onClose={closed} aria-labelledby="poda-dialog-title" data-funnel-provider="assisted_contact" data-client-key={clientContext.clientKey} className="m-auto max-h-[90dvh] w-[min(92vw,32rem)] overflow-y-auto rounded-3xl bg-[#fffdf5] p-6 text-[#1c3427] backdrop:bg-black/70">
      <div className="flex justify-between gap-3"><div><p className="text-xs font-bold uppercase">Consulta · Etapa {step} de 3</p><h2 id="poda-dialog-title" className="mt-2 text-2xl font-black">Solicitar consulta</h2></div><button className="h-11 w-11 rounded-full border" aria-label="Fechar consulta" onClick={()=>dialog.current?.close()}>×</button></div><p className="mt-3 text-sm">Revise sua seleção e abra o WhatsApp do prestador. A mensagem só é enviada quando você confirmar no aplicativo. A 0WEB não armazena a consulta.</p>
      {step===1?<form className="mt-5 space-y-4" onSubmit={next}>
        <label className="block font-bold">Serviço<select aria-label="Serviço" className="mt-1 block w-full rounded-xl border bg-white p-3" value={kind} onChange={e=>{setKind(e.target.value);setDetail(e.target.value==="Lenha de eucalipto"?"1 pacote":"Avaliar galhos")}}><option>Poda de árvores</option><option>Lenha de eucalipto</option></select></label>
        <label className="block font-bold">Tipo de imóvel<select aria-label="Tipo de imóvel" className="mt-1 block w-full rounded-xl border bg-white p-3" value={place} onChange={e=>setPlace(e.target.value)}>{["Residência","Sítio","Chácara","Empresa","Outro"].map(x=><option key={x}>{x}</option>)}</select></label>
        <label className="block font-bold">{kind==="Lenha de eucalipto"?"Quantidade estimada":"Motivo da avaliação"}<select aria-label={kind==="Lenha de eucalipto"?"Quantidade estimada":"Motivo da avaliação"} className="mt-1 block w-full rounded-xl border bg-white p-3" value={detail} onChange={e=>setDetail(e.target.value)}>{(kind==="Lenha de eucalipto"?["1 pacote","2 a 5 pacotes","Mais de 5 pacotes","Consultar quantidade"]:["Avaliar galhos","Avaliar copa","Condição da árvore","Outro motivo"]).map(x=><option key={x}>{x}</option>)}</select></label>
        {kind==="Lenha de eucalipto"&&<label className="block font-bold">Finalidade<select aria-label="Finalidade" className="mt-1 block w-full rounded-xl border bg-white p-3" value={use} onChange={e=>setUse(e.target.value)}>{["Lareira","Fogão a lenha","Churrasqueira","Outra finalidade"].map(x=><option key={x}>{x}</option>)}</select></label>}
        <button type="submit" className={button+" w-full"}>Revisar seleção</button></form>:step===2?<div className="mt-5 space-y-4"><dl className="rounded-2xl bg-[#dce5d0] p-4"><dt className="text-sm font-bold">Serviço</dt><dd>{kind}</dd><dt className="mt-2 text-sm font-bold">Imóvel</dt><dd>{place}</dd><dt className="mt-2 text-sm font-bold">Necessidade</dt><dd>{detail}</dd>{kind==="Lenha de eucalipto"&&<><dt className="mt-2 text-sm font-bold">Finalidade</dt><dd>{use}</dd></>}</dl><div className="flex flex-wrap gap-3"><button className="rounded-full border px-5 py-3 font-bold" onClick={()=>setStep(1)}>Editar</button><button className={button} onClick={()=>setStep(3)}>Preparar WhatsApp</button></div><PortfolioFunnelPromotion /></div>:<div className="mt-5" role="status"><h3 className="text-xl font-black">Consulta preparada</h3><p className="mt-2">Abra o WhatsApp para enviar sua consulta ao número anunciado. Não houve envio, agendamento ou cobrança.</p><div className="mt-4 flex flex-wrap gap-3"><a className={button} href={handoffPath} target="_blank" rel="noopener noreferrer"><MessageCircle size={18}/> Abrir WhatsApp</a><button className="rounded-full border px-5 py-3 font-bold" onClick={()=>setStep(2)}>Revisar novamente</button><button className="rounded-full border px-5 py-3 font-bold" onClick={()=>dialog.current?.close()}>Voltar à página</button></div></div>}
    </dialog>
  </div>;
}
