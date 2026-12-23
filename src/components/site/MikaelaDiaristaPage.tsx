import { PortfolioShareButton } from "@/components/site/PortfolioShareButton";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, CalendarDays, Check, Clock3, MapPin } from "lucide-react";
import { cleaningAreas, materialOptions, mikaelaDailyOffer, environments, isMikaelaRequestDate, mikaelaLocalDate, MIKAELA_FIRST_DATE, type CleaningArea, type MaterialOption, type MikaelaRequest } from "@/lib/mikaela-diarista";
import { prepareMikaelaWhatsApp } from "@/lib/mikaela-diarista.functions";

const button = "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#234f43] px-6 py-3 font-bold text-white transition-colors hover:bg-[#17392f] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#234f43]";
const field = "mt-2 min-h-12 w-full rounded-xl border border-[#9baea2] bg-white px-4 py-3 text-[#203e34] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#234f43]";
const initial: MikaelaRequest = { environment: "Casa", city: "São José dos Pinhais", neighborhood: "", preferredDate: "", notes: "", consent: false, areas: [], materials: "A combinar" };
const commitments = [
  { title: "Responsabilidade", text: "Combinar os detalhes antes da visita e respeitar o que foi acordado." },
  { title: "Dedicação", text: "Cuidar do ambiente com atenção e compromisso." },
  { title: "Clareza", text: "Confirmar o valor, o tempo e a disponibilidade antes do atendimento." },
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
.mikaela-film{--room-shift:0px;--room-z:0px;--room-angle:0deg;--window-travel:0px;--care-shift:0px;--care-z:0px}
.mikaela-film .mikaela-opening{padding:clamp(1.9rem,5vw,4.3rem) clamp(1rem,6vw,5rem) 0;background:#f9f7ee}
.mikaela-film .mikaela-opening-copy{text-align:center;max-width:65rem;margin:0 auto clamp(1.3rem,3vw,2.5rem)}
.mikaela-film .mikaela-opening-copy h1{font:500 clamp(3rem,7.15vw,7.2rem)/.91 Georgia,serif;letter-spacing:-.065em;margin:.22em 0 .27em;text-wrap:balance}
.mikaela-film .mikaela-opening-copy h1 span{color:#527163;display:block}
.mikaela-film .mikaela-opening-copy p{margin-inline:auto}
.mikaela-film .mikaela-opening-copy .mikaela-description{max-width:52ch;font-size:clamp(1rem,1.7vw,1.15rem);line-height:1.6;margin-top:.7rem}
.mikaela-film .mikaela-scene{margin:0;position:relative}
.mikaela-film .mikaela-room{height:clamp(280px,40vw,510px);position:relative;overflow:hidden;perspective:1100px;isolation:isolate;background:#ded8c8;border:1px solid #607669}
.mikaela-film .mikaela-room img{position:absolute;inset:-5%;display:block;width:110%;height:110%;object-fit:cover;object-position:50% 49%;transform:translate3d(0,var(--room-shift),var(--room-z)) rotateY(var(--room-angle));transform-style:preserve-3d}
.mikaela-film .mikaela-window{position:absolute;inset:0;pointer-events:none;transform:translate3d(var(--window-travel),0,40px);transform-style:preserve-3d;background:linear-gradient(90deg,#e5dac51c 0 31.6%,#ede9d6c2 31.7% 32.2%,transparent 32.3% 66.8%,#f6f3e4c9 66.9% 67.4%,transparent 67.5%),linear-gradient(0deg,#243c2f16,#f1edda08);box-shadow:inset 0 0 0 12px #d1d0b42d}
.mikaela-film .mikaela-room-label{position:absolute;bottom:1rem;left:1rem;max-width:80%;background:#203e34ec;color:#fffdf3;padding:.75rem 1rem;font-weight:750;letter-spacing:.08em;text-transform:uppercase;font-size:.77rem;transform:translate3d(calc(var(--window-travel)*-.35),0,70px);pointer-events:none}
.mikaela-film .mikaela-photo-credit{color:#42574d;font-size:.76rem;line-height:1.45;margin:.55rem 0;overflow-wrap:anywhere}
.mikaela-film .mikaela-photo-credit a{text-decoration:underline;text-underline-offset:.16em}
.mikaela-film .mikaela-offer{display:grid;grid-template-columns:auto minmax(0,.9fr) minmax(0,1fr) auto;align-items:center;gap:clamp(.7rem,2.7vw,3rem);background:#234f43;color:#fffdf3;margin:0 0 1rem;padding:clamp(1rem,3vw,2.5rem);border-radius:0;position:relative}
.mikaela-film .mikaela-offer p{margin:0}.mikaela-film .mikaela-offer .offer-price{font:500 clamp(2.7rem,5vw,5rem)/.9 Georgia,serif;letter-spacing:-.065em;white-space:nowrap}
.mikaela-film .mikaela-offer .offer-price span{font-size:.5em;letter-spacing:0}
.mikaela-film .mikaela-offer .offer-label{color:#ece6b7;font-size:.76rem;font-weight:800;letter-spacing:.12em;text-transform:uppercase;margin-bottom:.6rem}
.mikaela-film .mikaela-offer .offer-hours{font-weight:750;font-size:1.05rem;display:flex;align-items:center;gap:.6rem}
.mikaela-film .mikaela-offer .offer-detail{color:#f1f5ec;max-width:36ch;font-size:.94rem}
.mikaela-film .mikaela-offer a{display:inline-flex;align-items:center;justify-content:center;gap:.7rem;background:#f5e8bb;color:#203e34;font-weight:800;padding:12px 18px;min-height:48px;border:1px solid #f5e8bb;text-decoration:none;text-align:center}
.mikaela-film .mikaela-offer a:hover{background:#fff4d2}
.mikaela-film .mikaela-offer a:focus-visible{outline:3px solid #fffdf3;outline-offset:4px}
.mikaela-film .mikaela-care{margin-top:clamp(2.5rem,6vw,5rem);background:#e7eee1;padding:clamp(2.5rem,6vw,5rem) clamp(1rem,6vw,5rem)}
.mikaela-film .mikaela-care-inner{max-width:72rem;margin:auto}
.mikaela-film .care-statement{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,.78fr);gap:clamp(1.5rem,5vw,5rem);align-items:center;margin-bottom:2rem}
.mikaela-film .care-statement h2{font:500 clamp(2.7rem,6.4vw,6rem)/.92 Georgia,serif;letter-spacing:-.065em;margin:.24em 0 .3em}
.mikaela-film .care-statement p{max-width:47ch}
.mikaela-film .care-image{position:relative;height:clamp(250px,34vw,420px);overflow:hidden;perspective:860px;background:#c0b7a3;isolation:isolate}
.mikaela-film .care-image img{width:108%;height:108%;position:absolute;inset:-4%;object-fit:cover;object-position:54% 53%;transform:translate3d(0,var(--care-shift),var(--care-z));display:block}
.mikaela-film .care-image:after{content:"";position:absolute;inset:0;pointer-events:none;box-shadow:inset 0 0 0 12px #f9f7ee40;transform:translate3d(0,calc(var(--care-shift)*-1),40px)}
.mikaela-film .care-ledger{border-top:1px solid #789181;display:grid;grid-template-columns:minmax(0,1fr)}
.mikaela-film .care-ledger article{display:grid;grid-template-columns:4rem minmax(0,.7fr) minmax(0,1fr);align-items:center;gap:.85rem;padding:1rem 0;border-bottom:1px solid #789181}
.mikaela-film .care-ledger .care-index{font:500 1.7rem/1 Georgia,serif;color:#527163}
.mikaela-film .care-ledger h3{font:600 clamp(1.3rem,2.5vw,2.2rem)/1.05 Georgia,serif;margin:0}
.mikaela-film .care-ledger p{font-size:1rem;line-height:1.5;margin:0}
@media(max-width:850px){.mikaela-film .mikaela-offer{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.mikaela-film .care-statement{grid-template-columns:minmax(0,1fr)}.mikaela-film .mikaela-room{height:clamp(240px,58vw,430px)}}
@media(max-width:520px){.mikaela-film .mikaela-opening{padding-inline:1rem}.mikaela-film .mikaela-opening-copy h1{font-size:clamp(2.75rem,12vw,4.2rem)}.mikaela-film .mikaela-offer{grid-template-columns:minmax(0,1fr);gap:1rem}.mikaela-film .mikaela-offer a{width:100%}.mikaela-film .mikaela-room{height:280px}.mikaela-film .mikaela-room img{object-position:53% center}.mikaela-film .mikaela-room-label{font-size:.69rem;bottom:.6rem;left:.6rem;padding:.5rem .65rem}.mikaela-film .care-ledger article{grid-template-columns:2.7rem minmax(0,1fr)}.mikaela-film .care-ledger article p{grid-column:2}.mikaela-film .care-image{height:260px}.mikaela-film .mikaela-window{box-shadow:none}}
@media(prefers-reduced-motion:reduce){.mikaela-film .mikaela-room img,.mikaela-film .mikaela-window,.mikaela-film .mikaela-room-label,.mikaela-film .care-image img,.mikaela-film .care-image:after{transform:none!important;animation:none!important;transition:none!important}}
`;

export function MikaelaDiaristaPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const page = pageRef.current;
    if (!page) return;
    const room = page.querySelector<HTMLElement>("[data-mikaela-room]");
    const care = page.querySelector<HTMLElement>("[data-mikaela-care]");
    if (!room || !care) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    const sceneProgress = (element: HTMLElement) => {
      const rect = element.getBoundingClientRect();
      return Math.max(-1, Math.min(1, (innerHeight / 2 - rect.top - rect.height / 2) / (innerHeight / 2 + rect.height / 2)));
    };
    const paint = () => {
      frame = 0;
      const p = reduced.matches ? 0 : sceneProgress(room);
      const c = reduced.matches ? 0 : sceneProgress(care);
      page.style.setProperty("--room-shift", (p * -23).toFixed(2) + "px");
      page.style.setProperty("--room-z", (p * 26).toFixed(2) + "px");
      page.style.setProperty("--room-angle", (p * 3).toFixed(2) + "deg");
      page.style.setProperty("--window-travel", (p * 32).toFixed(2) + "px");
      page.style.setProperty("--care-shift", (c * -14).toFixed(2) + "px");
      page.style.setProperty("--care-z", (c * 18).toFixed(2) + "px");
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", schedule);
    reduced.addEventListener("change", schedule);
    schedule();
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", schedule);
      reduced.removeEventListener("change", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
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
        <section className="mikaela-opening" aria-labelledby="mikaela-title">
          <div className="mikaela-opening-copy">
            <p className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-wide"><MapPin size={18} aria-hidden="true" /> São José dos Pinhais e região</p>
            <h1 id="mikaela-title">Sua casa limpa.<span>Seu dia mais tranquilo.</span></h1>
            <p className="mikaela-description">Diárias de limpeza com compromisso, responsabilidade e dedicação para deixar sua casa limpa e organizada.</p>
          </div>
          <aside id="diaria" className="mikaela-offer" aria-label="Valor promocional da diária">
            <div><p className="offer-label">Valor promocional</p><p className="offer-price">R$ 175<span>,00</span></p></div>
            <p className="offer-hours"><Clock3 size={21} aria-hidden="true" /> Até 8 horas de limpeza</p>
            <p className="offer-detail">Disponibilidade, deslocamento e detalhes do serviço são combinados antes da visita.</p>
            <a href="#agenda">Consultar minha diária <ArrowRight size={18} aria-hidden="true" /></a>
          </aside>
          <figure className="mikaela-scene">
            <div className="mikaela-room" data-mikaela-room>
              <img src="/images/mikaela-diarista/foto-sala.webp" srcSet="/images/mikaela-diarista/foto-sala-640.webp 640w, /images/mikaela-diarista/foto-sala.webp 960w" sizes="(max-width:640px) 92vw, 88vw" width="960" height="639" fetchPriority="high" alt="Sala de estar com sofá e luz natural, em fotografia editorial de referência" />
              <div className="mikaela-window" aria-hidden="true" />
              <div className="mikaela-room-label" aria-hidden="true">O conforto começa nos detalhes</div>
            </div>
            <figcaption className="mikaela-photo-credit">Foto de referência, não imóvel atendido por Mikaela. <a href="https://commons.wikimedia.org/wiki/File:Cozy_living_room_with_a_gray_sofa.jpg" target="_blank" rel="noopener noreferrer">Nenad Stojković / Shixart1985</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a> · redimensionada.</figcaption>
          </figure>
        </section>
        <section id="sobre" className="mikaela-care" aria-labelledby="mikaela-sobre">
          <div className="mikaela-care-inner">
            <div className="care-statement">
              <div><p className="text-sm font-bold uppercase tracking-widest">Sobre a Mikaela</p><h2 id="mikaela-sobre">Trabalho com dedicação e vontade de crescer.</h2><p className="leading-8">Estou construindo meu próprio negócio e buscando conquistar minha independência por meio do meu trabalho. Quero oferecer um serviço cuidadoso e responsável.</p></div>
              <figure className="mikaela-scene"><div className="care-image" data-mikaela-care><img src="/images/mikaela-diarista/foto-cuidado.webp" width="960" height="640" loading="lazy" decoding="async" alt="Mãos com luvas limpando uma bancada de madeira, em fotografia editorial de referência" /></div><figcaption className="mikaela-photo-credit">Foto de referência de limpeza, não retrato nem trabalho de Mikaela. <a href="https://commons.wikimedia.org/wiki/File:Person_cleaning_a_wooden_countertop_in_a_bright_room_using_orange_cleaning_spray_and_wearing_rubber_gloves.jpg" target="_blank" rel="noopener noreferrer">Nenad Stojković / Shixart1985</a> · <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener noreferrer">CC BY 2.0</a> · redimensionada.</figcaption></figure>
            </div>
            <div className="care-ledger">{commitments.map(({ title, text }, index) => <article key={title}><span className="care-index" aria-hidden="true">0{index + 1}</span><h3>{title}</h3><p>{text}</p></article>)}</div>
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
