import { useEffect, useRef, useState } from "react";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";

const applications = [
  { id: "box", label: "Box de banheiro", description: "Planeje a abertura e as medidas do vão." },
  { id: "vidro", label: "Vidro", description: "Indique se é uma peça nova ou uma substituição." },
  { id: "espelho", label: "Espelho", description: "Pense no ambiente e nas dimensões da parede." },
] as const;

type Application = (typeof applications)[number]["id"];
const focusClass = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lime-200";

export function VidracariaCaliforniaDemoPage() {
  const [step, setStep] = useState<0 | 1 | 2 | 3>(0);
  const [application, setApplication] = useState<Application | null>(null);
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const selected = applications.find((item) => item.id === application);

  useEffect(() => {
    if (step !== 0) heading.current?.focus();
  }, [step]);

  function select(id: Application) {
    if (application !== id) { setWidth(""); setHeight(""); }
    setApplication(id);
    if (step === 1) heading.current?.focus();
    setStep(1);
  }

  return (
    <PortfolioStandardShell
      slug="vidracaria-california"
      siteNameOverride="Demonstração 0WEB · Vidraçaria Califórnia"
      contactFloatingEnabled={false}
      conversionNarrativeEnabled={false}
      seoNetworkEnabled={false}
    >
    <div className="min-h-dvh bg-[#101b16] text-[#e8f2e9]">
      <main className="mx-auto max-w-6xl px-5 py-8 sm:px-9 sm:py-12">
        <p className="mb-6 border-b border-[#5c7666] pb-4 text-sm text-[#bdd3c1]">
          Demonstração 0WEB · Não é o site oficial da loja
        </p>
        <section className="grid items-center gap-7 pb-10 md:grid-cols-[1.1fr_1fr] md:gap-12" aria-labelledby="vidra-title">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#bed7bd]">Bairro Alto · Curitiba</p>
            <h1 id="vidra-title" className="font-serif text-[clamp(2.5rem,6vw,5rem)] leading-none tracking-tight">Vidraçaria Califórnia</h1>
            <p className="mt-5 max-w-md text-[#c6d8ca]">Uma proposta para organizar as informações de um projeto de vidro antes de pedir orçamento.</p>
          </div>
          <svg className="aspect-[4/3] w-full rounded-2xl border border-[#5c7666] bg-[#1b3026]" viewBox="0 0 400 300" role="img" aria-label="Ilustração editorial de três painéis de vidro e suas linhas de medida">
            <path d="M40 232H360M40 257H360M68 46V262M338 46V262" fill="none" stroke="#688777" strokeDasharray="4 7" />
            <path d="M85 220V84l78-30v146zm77 22V101l97-28v148zm92 15V123l79-21v154z" fill="#6b9f7e" fillOpacity=".36" stroke="#c3dfc5" strokeWidth="2" />
            <path d="m98 172 49-58m31 88 61-69m32 88 45-56" fill="none" stroke="#d6efd9" strokeOpacity=".6" />
          </svg>
        </section>

        <div className="grid items-start gap-6 md:grid-cols-2">
          <section aria-labelledby="vidra-options">
            <h2 id="vidra-options" className="mb-3 font-serif text-2xl">Qual é a aplicação?</h2>
            <ul className="space-y-2">
              {applications.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => select(item.id)} aria-controls="vidra-demo" aria-pressed={application === item.id}
                    className={`w-full rounded-lg border border-[#5c7666] px-4 py-3 text-left motion-safe:transition-colors hover:bg-[#263f30] ${focusClass}`}>
                    <span className="block font-semibold">{item.label}</span>
                    <span className="block text-sm text-[#cadacd]">{item.description}</span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
          <section id="vidra-demo" aria-labelledby="vidra-step" className="rounded-2xl border border-[#5c7666] bg-[#1b3026] p-5 sm:p-6">
            <p className="mb-2 text-sm font-semibold text-[#c0d9c2]">Etapa {step + 1} de 4 · Simulação sem envio</p>
            <h2 id="vidra-step" ref={heading} tabIndex={-1} className={`mb-3 font-serif text-2xl ${focusClass}`}>
              {step === 0 ? "Escolha uma aplicação" : step === 1 ? "Descreva o projeto" : step === 2 ? "Revise o resumo" : "Simulação concluída"}
            </h2>
            {step === 0 && <p>Use uma opção da lista para começar. Nada será salvo ou encaminhado.</p>}
            {step === 1 && selected && (
              <>
                <p className="mb-3">Aplicação: <strong>{selected.label}</strong></p>
                <fieldset>
                  <legend className="font-semibold">Medidas aproximadas em centímetros (opcional)</legend>
                  <div className="mt-2 grid min-w-0 grid-cols-2 gap-3">
                    {([
                      { id: "width", label: "Largura", value: width, setValue: setWidth },
                      { id: "height", label: "Altura", value: height, setValue: setHeight },
                    ] as const).map((field) => (
                      <label key={field.id} className="block min-w-0" htmlFor={`vidra-${field.id}`}>
                        <span className="block text-sm">{field.label} (cm)</span>
                        <input id={`vidra-${field.id}`} type="text" inputMode="numeric" pattern="[0-9]*" maxLength={4}
                          value={field.value} onChange={(event) => field.setValue(event.target.value.replace(/[^0-9]/g, "").slice(0, 4))}
                          className={`mt-1 block w-full min-w-0 rounded-lg border border-[#88a694] bg-[#101b16] px-3 py-2 text-[#e8f2e9] ${focusClass}`} />
                      </label>
                    ))}
                  </div>
                </fieldset>
                <p className="mt-2 text-sm text-[#cadacd]">Use medidas de exemplo ou deixe em branco.</p>
                <button type="button" onClick={() => setStep(2)} className={`mt-4 rounded-lg bg-lime-200 px-4 py-3 font-semibold text-[#142518] ${focusClass}`}>Revisar simulação</button>
              </>
            )}
            {step === 2 && selected && (
              <>
                <dl className="mb-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-2">
                  <dt>Aplicação</dt><dd className="break-words font-semibold">{selected.label}</dd>
                  <dt>Medidas</dt><dd className="min-w-0 break-words">{width || height ? [width && `Largura: ${width} cm`, height && `Altura: ${height} cm`].filter(Boolean).join(" · ") : "Não informadas"}</dd>
                </dl>
                <p className="text-sm text-[#cadacd]">Este resumo é local. Nenhum orçamento é solicitado à loja.</p>
                <button type="button" onClick={() => setStep(1)} className={`mt-4 rounded-lg border border-[#88a694] px-4 py-3 ${focusClass}`}>Editar detalhes</button>
                <button type="button" onClick={() => setStep(3)} className={`ml-0 mt-3 rounded-lg bg-lime-200 px-4 py-3 font-semibold text-[#142518] sm:ml-3 ${focusClass}`}>Confirmar simulação</button>
              </>
            )}
            {step === 3 && (
              <>
                <p role="status">Você completou o exemplo. Nada foi enviado, salvo ou encaminhado à loja.</p>
                <button type="button" onClick={() => { setApplication(null); setWidth(""); setHeight(""); setStep(0); requestAnimationFrame(() => heading.current?.focus()); }}
                  className={`mt-4 rounded-lg border border-[#88a694] px-4 py-3 ${focusClass}`}>Começar de novo</button>
              </>
            )}
          </section>
        </div>

        <section className="mt-9 border-t border-[#5c7666] pt-5" aria-labelledby="vidra-location">
          <h2 id="vidra-location" className="mb-1 font-serif text-xl">Referência de localização</h2>
          <p className="text-[#cadacd]">Rua Alberico Flores Bueno, 691, loja 4 · Bairro Alto, Curitiba/PR.</p>
        </section>
        <div className="mt-6 text-sm text-[#cadacd]"><a href="/portfolio" className={`underline underline-offset-4 ${focusClass}`}>Voltar à vitrine da 0WEB</a></div>
      </main>
    </div>
    </PortfolioStandardShell>
  );
}
