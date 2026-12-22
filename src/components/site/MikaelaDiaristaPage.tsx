import { PortfolioShareButton } from "@/components/site/PortfolioShareButton";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CalendarDays, Check, Clock3, HeartHandshake, MapPin, Sparkles } from "lucide-react";
import { cleaningAreas, materialOptions, mikaelaDailyOffer, environments, isMikaelaRequestDate, mikaelaLocalDate, MIKAELA_FIRST_DATE, type CleaningArea, type MaterialOption, type MikaelaRequest } from "@/lib/mikaela-diarista";
import { prepareMikaelaWhatsApp } from "@/lib/mikaela-diarista.functions";

const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#234f43] px-6 py-3 font-bold text-white transition-colors hover:bg-[#17392f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234f43]";
const field = "mt-2 min-h-12 w-full rounded-xl border border-[#9baea2] bg-white px-4 py-3 text-[#203e34] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#234f43]";
const initial: MikaelaRequest = { environment: "Casa", city: "São José dos Pinhais", neighborhood: "", preferredDate: "", notes: "", consent: false, areas: [], materials: "A combinar" };
const commitments = [
  { title: "Responsabilidade", text: "Combinar os detalhes antes da visita e respeitar o que foi acordado.", Icon: HeartHandshake },
  { title: "Dedicação", text: "Cuidar do ambiente com atenção e compromisso.", Icon: Sparkles },
  { title: "Clareza", text: "Confirmar o valor, o tempo e a disponibilidade antes do atendimento.", Icon: Check },
];

function BookingForm() {
  const [request, setRequest] = useState(initial);
  const [review, setReview] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const prepare = useServerFn(prepareMikaelaWhatsApp);
  const patch = (update: Partial<MikaelaRequest>) => setRequest((current) => ({ ...current, ...update, consent: false }));
  const offer = mikaelaDailyOffer();
  const toggleArea = (area: CleaningArea) => setRequest((current) => ({
    ...current, consent: false,
    areas: current.areas.includes(area) ? current.areas.filter((item) => item !== area) : [...current.areas, area],
  }));
  const [today, setToday] = useState(MIKAELA_FIRST_DATE);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const changedStep = useRef(false);
  useEffect(() => { setToday(mikaelaLocalDate()); }, []);
  useEffect(() => {
    if (changedStep.current) headingRef.current?.focus();
  }, [review]);
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (!review) {
      if (!request.city.trim() || !request.neighborhood.trim() || !isMikaelaRequestDate(request.preferredDate)) {
        setError("Confira a cidade, o bairro e a data desejada.");
        return;
      }
      changedStep.current = true;
      setReview(true);
      return;
    }
    if (!request.consent || busy) return;
    setBusy(true);
    try {
      const result = await prepare({ data: { ...request, consent: true } });
      window.location.assign(result.url);
    } catch {
      setError("Não foi possível abrir o WhatsApp. Confira os dados e tente novamente.");
    } finally { setBusy(false); }
  }
  return (
    <form onSubmit={submit} className="rounded-[2rem] bg-white p-6 shadow-sm sm:p-9" aria-label="Consultar diária de limpeza">
      <p className="text-sm font-semibold uppercase tracking-widest text-[#527163]">{review ? "Etapa 2 de 2" : "Etapa 1 de 2"}</p>
      <h3 ref={headingRef} tabIndex={-1} className="mt-3 font-serif text-3xl">{review ? "Revise sua solicitação" : "Conte sobre sua casa"}</h3>
      {review ? (
        <div className="mt-6 space-y-5">
          <dl className="space-y-3 rounded-2xl bg-[#eef4ec] p-5">
            <div><dt className="text-sm font-bold">Serviço</dt><dd>Diária de até {offer.maxHours} horas · {offer.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</dd></div>
            <div><dt className="text-sm font-bold">Ambiente</dt><dd>{request.environment}</dd></div>
            <div><dt className="text-sm font-bold">Prioridades</dt><dd>{request.areas.length ? request.areas.join(", ") : "A combinar"}</dd></div>
            <div><dt className="text-sm font-bold">Materiais</dt><dd>{request.materials}</dd></div>
            <div><dt className="text-sm font-bold">Localidade</dt><dd>{request.neighborhood}, {request.city}</dd></div>
            <div><dt className="text-sm font-bold">Data desejada</dt><dd>{request.preferredDate.split("-").reverse().join("/")}</dd></div>
            {request.notes && <div><dt className="text-sm font-bold">Observações</dt><dd className="break-words">{request.notes}</dd></div>}
          </dl>
          <label className="flex items-start gap-3 text-sm leading-relaxed">
            <input type="checkbox" required checked={request.consent} onChange={(e) => setRequest({ ...request, consent: e.target.checked })} className="mt-1 h-5 w-5 shrink-0 accent-[#234f43]" />
            <span>Autorizo o encaminhamento dos dados desta solicitação à equipe da 0WEB pelo WhatsApp para intermediar o atendimento com Mikaela. A data e o serviço serão confirmados na conversa.</span>
          </label>
          <div className="flex flex-wrap gap-3">
            <button type="button" className="min-h-12 rounded-full border border-[#234f43] px-5 font-semibold" disabled={busy} onClick={() => { setReview(false); patch({}); }}>Editar</button>
            <button type="submit" disabled={!request.consent || busy} className={button + " disabled:opacity-50"}>{busy ? "Preparando..." : "Continuar no WhatsApp"} <ArrowRight size={18} aria-hidden="true" /></button>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="text-sm font-semibold sm:col-span-2">Ambiente<select className={field} value={request.environment} onChange={(e) => patch({ environment: e.target.value as MikaelaRequest["environment"] })}>{environments.map((item) => <option key={item}>{item}</option>)}</select></label>
          <fieldset className="sm:col-span-2 min-w-0 rounded-2xl border border-[#c6d6c7] p-4">
            <legend className="px-1 text-sm font-bold">Ambientes prioritários (opcional)</legend>
            <p className="mb-3 text-sm leading-6">Marque o que merece atenção primeiro. A seleção não garante a conclusão de todos os ambientes dentro da diária.</p>
            <div className="grid gap-2 sm:grid-cols-2">
              {cleaningAreas.map((area) => <label key={area} className="flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border border-[#c6d6c7] p-3 text-sm font-medium">
                <input type="checkbox" checked={request.areas.includes(area)} onChange={() => toggleArea(area)} className="h-5 w-5 shrink-0 accent-[#234f43]" />
                <span>{area}</span>
              </label>)}
            </div>
            <p aria-live="polite" className="mt-3 text-xs text-[#52675d]">{request.areas.length} ambiente(s) selecionado(s)</p>
          </fieldset>
          <label className="text-sm font-semibold sm:col-span-2">Materiais de limpeza<select className={field} value={request.materials} onChange={(e) => patch({ materials: e.target.value as MaterialOption })}>{materialOptions.map((item) => <option key={item}>{item}</option>)}</select></label>
          <aside className="rounded-2xl bg-[#eef4ec] p-4 sm:col-span-2" aria-label="Valor de referência">
            <p className="text-sm font-semibold">Valor de referência da diária</p>
            <p className="mt-1 font-serif text-3xl">{offer.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p>
            <p className="mt-2 text-sm leading-6">Até {offer.maxHours} horas. O checklist não altera o preço promocional informado; escopo, deslocamento e materiais precisam ser confirmados.</p>
          </aside>
          <label className="text-sm font-semibold">Cidade<input className={field} required maxLength={80} value={request.city} onChange={(e) => patch({ city: e.target.value })} /></label>
          <label className="text-sm font-semibold">Bairro<input className={field} required maxLength={100} value={request.neighborhood} onChange={(e) => patch({ neighborhood: e.target.value })} /></label>
          <label className="text-sm font-semibold sm:col-span-2">Data desejada<input className={field} type="date" min={today > MIKAELA_FIRST_DATE ? today : MIKAELA_FIRST_DATE} required value={request.preferredDate} onChange={(e) => patch({ preferredDate: e.target.value })} /></label>
          <label className="text-sm font-semibold sm:col-span-2">Observações (opcional)<textarea className={field} rows={3} maxLength={400} value={request.notes} onChange={(e) => patch({ notes: e.target.value })} placeholder="Prioridades da limpeza, tamanho do ambiente ou dúvidas. Não inclua endereço completo." /></label>
          <button type="submit" className={button + " sm:col-span-2"}>Revisar solicitação <ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      )}
      {error && <p role="alert" className="mt-4 text-sm font-semibold text-red-800">{error}</p>}
      <p className="mt-5 text-xs leading-relaxed text-[#52675d]">Sem pagamento antecipado pelo site. Os dados não são gravados por este formulário.</p>
    </form>
  );
}

const cinematicMotion = `
.mikaela-film .mikaela-opening-copy,.mikaela-film .mikaela-offer,.mikaela-film [data-mikaela-scene]>*{opacity:1;transform:none}
@media(prefers-reduced-motion:no-preference){
 .mikaela-film .mikaela-opening-copy{animation:mikaela-arrive .95s cubic-bezier(.2,.72,.22,1) both}
 .mikaela-film .mikaela-offer{animation:mikaela-offer 1.15s cubic-bezier(.2,.72,.22,1) .1s both}
 .mikaela-film [data-mikaela-scene]:not(.mikaela-scene-seen)>.mikaela-care>div,.mikaela-film [data-mikaela-scene]:not(.mikaela-scene-seen)>.mikaela-booking>div{opacity:.01;transform:translateY(24px)}
 .mikaela-film .mikaela-scene-seen>.mikaela-care>div,.mikaela-film .mikaela-scene-seen>.mikaela-booking>div{animation:mikaela-care 850ms cubic-bezier(.2,.72,.22,1) both}
 .mikaela-film .mikaela-scene-seen>.mikaela-care>div:nth-child(2),.mikaela-film .mikaela-scene-seen>.mikaela-booking>div:nth-child(2){animation-delay:110ms}
 .mikaela-film .mikaela-offer img{animation:mikaela-seal 1.3s cubic-bezier(.16,1,.3,1) .45s both}
 .mikaela-film .mikaela-offer::after{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:#e8e8bd;transform:scaleX(0);transform-origin:left;animation:mikaela-rule 1s cubic-bezier(.2,.72,.22,1) .65s both}
 .mikaela-film article.rounded-2xl{transition:transform 350ms cubic-bezier(.2,.72,.22,1),box-shadow 350ms ease}
 .mikaela-film article.rounded-2xl:hover{transform:translateY(-5px);box-shadow:0 18px 35px #234f4318}
}
@keyframes mikaela-arrive{from{opacity:0;transform:translateY(22px);clip-path:inset(0 0 18%)}to{opacity:1;transform:none;clip-path:inset(0)}}
@keyframes mikaela-offer{from{opacity:0;transform:translate3d(0,18px,0) scale(.97);clip-path:inset(12% 0 0)}to{opacity:1;transform:none;clip-path:inset(0)}}
@keyframes mikaela-seal{from{transform:rotate(-18deg) scale(.72);opacity:.35}to{transform:rotate(0) scale(1);opacity:1}}
@keyframes mikaela-rule{to{transform:scaleX(1)}}
@keyframes mikaela-care{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:none}}
@media(max-width:640px){.mikaela-film .mikaela-opening{gap:2.5rem}.mikaela-film .mikaela-offer{border-radius:1.5rem}}
@media(prefers-reduced-motion:reduce){.mikaela-film *, .mikaela-film *::before,.mikaela-film *::after{animation:none!important;scroll-behavior:auto!important;transition:none!important}.mikaela-film [data-mikaela-scene]>*{opacity:1!important;transform:none!important}}
`;

export function MikaelaDiaristaPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const page = pageRef.current;
    if (!page || matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    const targets = page.querySelectorAll<HTMLElement>("[data-mikaela-scene]");
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("mikaela-scene-seen");
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.14, rootMargin: "0px 0px -7% 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);
  return (
    <>
    <style>{cinematicMotion}</style>
    <div ref={pageRef} lang="pt-BR" data-portfolio-client="mikaela-diarista" className="mikaela-film overflow-x-clip bg-[#f9f7ee] text-[#203e34]">
      <header className="border-b border-[#c6d6c7] px-5 py-4">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <a href="#inicio" className="flex items-center gap-3 font-serif text-xl font-bold"><img src="/images/mikaela-diarista/logo.svg" alt="" width="46" height="46" /> Mikaela <span className="text-sm font-sans font-medium">Diárias de limpeza</span></a>
          <nav aria-label="Navegação" className="flex flex-wrap gap-4 text-sm font-semibold"><a href="#diaria">A diária</a><a href="#sobre">Sobre</a><a href="#agenda">Agendamento</a></nav>
          <PortfolioShareButton slug="mikaela-diarista" siteName="Mikaela Diarista" placement="inline" />
        </div>
      </header>
      <main id="inicio">
        <section data-mikaela-scene className="mikaela-opening mx-auto grid max-w-6xl gap-8 px-5 py-12 lg:grid-cols-[1.2fr_.8fr] lg:py-20">
          <div className="mikaela-opening-copy self-center">
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wide"><MapPin size={18} aria-hidden="true" /> São José dos Pinhais e região</p>
            <h1 className="mt-6 max-w-xl font-serif text-5xl leading-[1.05] sm:text-6xl lg:text-7xl">Sua casa limpa.<br /><span className="text-[#527163]">Seu dia mais tranquilo.</span></h1>
            <p className="mt-6 max-w-lg text-lg leading-8">Diárias de limpeza com compromisso, responsabilidade e dedicação para deixar sua casa limpa e organizada.</p>
            <a className={button + " mt-8"} href="#agenda">Consultar minha diária <ArrowRight size={18} aria-hidden="true" /></a>
          </div>
          <aside id="diaria" className="mikaela-offer relative overflow-hidden rounded-[2rem] bg-[#234f43] p-8 text-white sm:p-10">
            <img src="/images/mikaela-diarista/logo.svg" alt="" width="120" height="120" className="mb-8 rounded-full" />
            <p className="text-sm font-bold uppercase tracking-widest text-[#e8e8bd]">Valor promocional</p>
            <p className="mt-3 font-serif text-6xl">R$ 175<span className="text-3xl">,00</span></p>
            <p className="mt-5 flex items-center gap-2 text-lg"><Clock3 size={21} aria-hidden="true" /> Até 8 horas de limpeza</p>
            <p className="mt-5 max-w-xs leading-relaxed text-[#e4eee7]">Disponibilidade, deslocamento e detalhes do serviço são combinados antes da visita.</p>
          </aside>
        </section>
        <section data-mikaela-scene id="sobre" className="mikaela-care border-y border-[#c6d6c7] bg-[#eef4ec] px-5 py-14">
          <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="text-sm font-bold uppercase tracking-widest">Sobre a Mikaela</p><h2 className="mt-4 font-serif text-4xl">Trabalho com dedicação e vontade de crescer.</h2><p className="mt-5 leading-8">Estou construindo meu próprio negócio e buscando conquistar minha independência por meio do meu trabalho. Quero oferecer um serviço cuidadoso e responsável.</p></div>
            <div className="grid gap-4 sm:grid-cols-3">{commitments.map(({ title, text, Icon }) => <article key={title} className="rounded-2xl border border-[#c6d6c7] bg-white p-5"><Icon size={26} aria-hidden="true" /><h3 className="mt-4 text-lg font-bold">{title}</h3><p className="mt-2 text-sm leading-6">{text}</p></article>)}</div>
          </div>
        </section>
        <section data-mikaela-scene aria-labelledby="preparacao" className="mx-auto max-w-6xl px-5 pt-14">
          <div className="grid gap-6 rounded-[2rem] border border-[#c6d6c7] p-6 sm:p-9 lg:grid-cols-[.8fr_1.2fr]">
            <div><p className="text-sm font-bold uppercase tracking-widest text-[#527163]">Planeje a visita</p><h2 id="preparacao" className="mt-3 font-serif text-3xl sm:text-4xl">Uma diária bem combinada.</h2></div>
            <div className="space-y-3">
              {["Escolha os ambientes mais importantes para você.", "Combine previamente os materiais e o acesso ao imóvel.", "Confirme o escopo, o horário e as condições antes da visita."].map((item) => <p key={item} className="flex gap-3 text-sm leading-7 sm:text-base"><Check className="mt-1 shrink-0" size={19} aria-hidden="true" />{item}</p>)}
            </div>
          </div>
        </section>
        <section data-mikaela-scene id="agenda" className="mikaela-booking scroll-mt-8 mx-auto grid max-w-6xl gap-10 px-5 py-16 lg:grid-cols-[.7fr_1.3fr]">
          <div><CalendarDays size={35} aria-hidden="true" /><h2 className="mt-4 font-serif text-4xl">Vamos combinar sua diária?</h2><p className="mt-5 leading-8">Informe o ambiente, as prioridades, a região e o dia desejado. Revise a solicitação e siga para o atendimento. O agendamento depende de confirmação.</p></div>
          <BookingForm />
        </section>
        <section className="mx-auto max-w-4xl px-5 pb-16"><h2 className="font-serif text-3xl">Perguntas frequentes</h2><div className="mt-6 divide-y divide-[#c6d6c7] border-y border-[#c6d6c7]">
          {[
            ["Quanto custa a diária?", "O valor promocional informado é R$ 175,00 por até 8 horas."],
            ["Onde é o atendimento?", "São José dos Pinhais e região. Consulte a disponibilidade para seu bairro."],
            ["O que devo preparar?", "Combine previamente os ambientes prioritários e se os materiais de limpeza serão fornecidos."],
            ["A seleção dos ambientes altera o valor?", "A referência anunciada é R$ 175,00 por até 8 horas. Prioridades e condições são combinadas antes da visita; o formulário não cobra nem garante a execução de todos os itens."],
            ["O envio confirma o agendamento?", "Não. A solicitação é encaminhada ao WhatsApp; o dia e os detalhes são confirmados diretamente no atendimento."],
          ].map(([question, answer]) => <details key={question} className="py-5"><summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-3 leading-7">{answer}</p></details>)}
        </div></section>
      </main>
      <a href="#agenda" aria-label="Consultar diária de limpeza" className={button + " mx-auto mb-8 flex! w-fit shadow-lg lg:fixed lg:bottom-5 lg:right-5 lg:z-30 lg:mb-0"}><CalendarDays size={20} aria-hidden="true" /> Agendar</a>
    </div>
    </>
  );
}
