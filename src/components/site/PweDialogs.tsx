import { Link } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import type { CSSProperties, Dispatch, SetStateAction } from "react";
import { ArrowRight, X } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogOverlay, DialogPortal, DialogTitle } from "@/components/ui/dialog";
import { PWE_MOMENTS, PWE_OFFER, PWE_PLANS, type PweMoment, type PwePlan } from "@/lib/presenca-web-essencial";

type Setter<T> = Dispatch<SetStateAction<T>>;
export type PweUtmState = { source: string; medium: string; campaign: string; content: string };
type Props = {
  funnelOpen: boolean; exitOpen: boolean; step: number; moment: PweMoment | ""; plan: PwePlan | "";
  leadName: string; leadWhatsapp: string; leadEmail: string; leadId: string; consent: boolean; utm: PweUtmState;
  setStep: Setter<number>; setMoment: Setter<PweMoment | "">; setPlan: Setter<PwePlan | "">;
  setLeadName: Setter<string>; setLeadWhatsapp: Setter<string>; setLeadEmail: Setter<string>; setConsent: Setter<boolean>;
  setExitOpen: Setter<boolean>; closeFunnel: (open: boolean) => void; openFunnel: (plan?: PwePlan) => void;
  trackCampaignEvent: (name: string, params?: Record<string, string | number>) => void;
  restoreFocus: (event: Event) => void;
};

/** These consent and exit dialogs are not needed for first paint. Mount on intent. */
export function PweDialogs({
  funnelOpen, exitOpen, step, moment, plan, leadName, leadWhatsapp, leadEmail, leadId, consent, utm,
  setStep, setMoment, setPlan, setLeadName, setLeadWhatsapp, setLeadEmail, setConsent,
  setExitOpen, closeFunnel, openFunnel, trackCampaignEvent, restoreFocus,
}: Props) {
  const selectedMoment = PWE_MOMENTS.find((item) => item.value === moment);
  const selectedPlan = PWE_PLANS.find((item) => item.value === plan);
  return (
    <>
      <Dialog open={funnelOpen} onOpenChange={closeFunnel}>
        <DialogContent
          data-testid="pwe-dialog"
          onCloseAutoFocus={restoreFocus}
          className="flex max-h-[calc(100dvh-2rem-env(safe-area-inset-top)-env(safe-area-inset-bottom))] w-[calc(100vw-2rem-env(safe-area-inset-left)-env(safe-area-inset-right))] max-w-xl flex-col gap-0 overflow-hidden border border-cyan-300/30 p-0 text-white motion-reduce:animate-none motion-reduce:transition-none sm:rounded-3xl"
          style={{ backgroundColor: "#0A1A3A", borderColor: "rgba(0,212,255,.3)", "--pwe-navy": "#0A1A3A", "--pwe-cyan": "#00D4FF", "--pwe-copper": "#C9A05C" } as CSSProperties}
        >
          <div className="flex min-h-0 flex-1 flex-col">
            <div className="shrink-0 px-6 pt-6 sm:px-8 sm:pt-8">
              <DialogHeader>
                <p className="text-[10px] font-bold uppercase tracking-[.2em]" style={{ color: "var(--pwe-copper)" }}>Etapa {step} de 3</p>
                <DialogTitle className="mt-2 pr-8 font-display text-2xl font-bold text-white">
                  {step === 1 ? "Como está sua presença digital?" : step === 2 ? "Qual plano faz mais sentido?" : "Vamos organizar seu contato."}
                </DialogTitle>
                <DialogDescription className="mt-2 text-sm leading-relaxed text-slate-300">
                  {step === 1 ? "Escolha a opção que mais se aproxima do seu momento." : step === 2 ? "Você pode escolher uma opção ou pedir orientação." : "Confira o resumo e deixe seus dados para continuar no WhatsApp."}
                </DialogDescription>
              </DialogHeader>

              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Progresso do formulário" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(step * 100 / 3)}>
                <div className="h-full w-full origin-left rounded-full transition-transform duration-300 motion-reduce:transition-none" style={{ transform: `scaleX(${step / 3})`, backgroundColor: "var(--pwe-cyan)" }} />
              </div>
            </div>

            <div data-testid="pwe-dialog-scroll" className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-6 py-6 sm:px-8">
              {step === 1 ? (
                <div className="grid gap-3">
                  {PWE_MOMENTS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setMoment(item.value)}
                      aria-pressed={moment === item.value}
                      className={moment === item.value
                        ? "rounded-2xl border p-4 text-left transition"
                        : "rounded-2xl border border-white/15 bg-white/[.035] p-4 text-left transition hover:border-white/35"}
                      style={moment === item.value ? { borderColor: "var(--pwe-cyan)", backgroundColor: "rgba(0,212,255,.10)" } : undefined}
                    >
                      <span className="block font-semibold">{item.label}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-slate-300">{item.detail}</span>
                    </button>
                  ))}
                </div>
              ) : null}

              {step === 2 ? (
                <div className="grid gap-3">
                  {PWE_PLANS.map((item) => (
                    <button
                      key={item.value}
                      type="button"
                      onClick={() => setPlan(item.value)}
                      aria-pressed={plan === item.value}
                      className={plan === item.value
                        ? "rounded-2xl border p-4 text-left transition"
                        : "rounded-2xl border border-white/15 bg-white/[.035] p-4 text-left transition hover:border-white/35"}
                      style={plan === item.value ? { borderColor: "var(--pwe-cyan)", backgroundColor: "rgba(0,212,255,.10)" } : undefined}
                    >
                      <span className="block font-semibold">{item.label}</span>
                      <span className="mt-1 block text-xs leading-relaxed text-slate-300">{item.detail}</span>
                    </button>
                  ))}
                </div>
              ) : null}

              {step === 3 ? (
                <div className="space-y-5">
                  <div className="rounded-2xl border border-white/10 bg-white/[.045] p-4">
                    <p className="text-xs font-bold uppercase tracking-wider" style={{ color: "var(--pwe-copper)" }}>Resumo da solicitação</p>
                    <p className="mt-3 text-sm"><span className="text-slate-400">Momento atual:</span> {selectedMoment?.label}</p>
                    <p className="mt-2 text-sm"><span className="text-slate-400">Plano de interesse:</span> {selectedPlan?.label}</p>
                    <p className="mt-3 text-xs leading-relaxed text-slate-300">Ao confirmar, você será encaminhado ao WhatsApp da 0WEB com a mensagem da sua solicitação pronta para envio.</p>
                  </div>

                  <form
                    id="pwe-lead-form"
                    action="/r/presenca-web-essencial"
                    method="post"
                    className="space-y-4"
                    onSubmit={() => {
                      try { localStorage.setItem("0web:pwe:submitted", "1"); } catch { /* noop */ }
                      trackCampaignEvent("pwe_funnel_submit", {
                        plan: plan || "orientacao",
                        utm_source: utm.source,
                        utm_medium: utm.medium,
                        utm_campaign: utm.campaign,
                        utm_content: utm.content,
                      });
                    }}
                  >
                    <input type="hidden" name="lead_id" value={leadId} />
                    <input type="hidden" name="moment" value={moment} />
                    <input type="hidden" name="plan" value={plan} />
                    <input type="hidden" name="utm_source" value={utm.source} />
                    <input type="hidden" name="utm_medium" value={utm.medium} />
                    <input type="hidden" name="utm_campaign" value={utm.campaign} />
                    <input type="hidden" name="utm_content" value={utm.content} />
                    <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                      <label htmlFor="pwe-company-site">Não preencha este campo</label>
                      <input id="pwe-company-site" type="text" name="company_site" tabIndex={-1} autoComplete="off" />
                    </div>

                    <div>
                      <label htmlFor="pwe-name" className="mb-1.5 block text-sm font-medium">Seu nome</label>
                      <input id="pwe-name" name="name" type="text" required minLength={2} maxLength={100} autoComplete="name" placeholder="Como podemos chamar você?" value={leadName} onChange={(event) => setLeadName(event.target.value)} className="min-h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-white outline-none placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-cyan-300" />
                    </div>
                    <div>
                      <label htmlFor="pwe-whatsapp" className="mb-1.5 block text-sm font-medium">Seu WhatsApp com DDD</label>
                      <input id="pwe-whatsapp" name="whatsapp" type="tel" required minLength={10} maxLength={30} inputMode="tel" autoComplete="tel" placeholder="(00) 00000-0000" value={leadWhatsapp} onChange={(event) => setLeadWhatsapp(event.target.value)} className="min-h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-white outline-none placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-cyan-300" />
                    </div>
                    <div>
                      <label htmlFor="pwe-email" className="mb-1.5 block text-sm font-medium">Seu e-mail</label>
                      <input id="pwe-email" name="email" type="email" required maxLength={254} autoComplete="email" placeholder="Seu e-mail profissional" value={leadEmail} onChange={(event) => setLeadEmail(event.target.value)} className="min-h-12 w-full rounded-xl border border-white/15 bg-white/5 px-4 text-white outline-none placeholder:text-slate-500 focus-visible:ring-2 focus-visible:ring-cyan-300" />
                    </div>
                    <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-slate-300">
                      <input type="checkbox" name="consent" value="yes" required checked={consent} onChange={(event) => setConsent(event.target.checked)} className="mt-0.5 h-5 w-5 shrink-0 accent-cyan-400" />
                      <span>Autorizo a 0WEB a utilizar os dados informados para responder a esta solicitação, conforme a <Link to="/politica-privacidade" className="underline underline-offset-2 hover:text-white">Política de Privacidade</Link>.</span>
                    </label>
                    <p className="text-[11px] leading-relaxed text-slate-400">Seus dados serão usados para responder à solicitação e preparar o atendimento pelo WhatsApp institucional da 0WEB, conforme a Política de Privacidade.</p>
                  </form>
                </div>
              ) : null}
            </div>

            <div data-testid="pwe-dialog-actions" className="shrink-0 border-t border-white/10 bg-[#0A1A3A] px-6 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] sm:px-8">
              {step === 1 ? (
                <button
                  type="button"
                  disabled={!moment}
                  onClick={() => { setStep(2); trackCampaignEvent("pwe_funnel_step", { step: 2 }); }}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-6 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
                  style={{ backgroundColor: "var(--pwe-cyan)" }}
                >
                  Continuar <ArrowRight className="h-4 w-4" />
                </button>
              ) : null}
              {step === 2 ? (
                <div className="flex gap-3">
                  <button type="button" onClick={() => setStep(1)} className="min-h-12 flex-1 rounded-full border border-white/20 px-5 font-semibold text-white">Voltar</button>
                  <button
                    type="button"
                    disabled={!plan}
                    onClick={() => { setStep(3); trackCampaignEvent("pwe_funnel_step", { step: 3, plan }); }}
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 font-bold text-slate-950 disabled:cursor-not-allowed disabled:opacity-40"
                    style={{ backgroundColor: "var(--pwe-cyan)" }}
                  >
                    Continuar <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
              {step === 3 ? (
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={() => setStep(2)} className="min-h-12 flex-1 rounded-full border border-white/20 px-5 font-semibold text-white">Voltar e editar</button>
                  <button type="submit" form="pwe-lead-form" className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 font-bold text-slate-950" style={{ backgroundColor: "var(--pwe-cyan)" }}>
                    Confirmar e falar no WhatsApp <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              ) : null}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <Dialog open={exitOpen} onOpenChange={setExitOpen}>
        <DialogPortal>
          <DialogOverlay className="bg-black/60 duration-300 motion-reduce:animate-none motion-reduce:transition-none" />
          <DialogPrimitive.Content
            onCloseAutoFocus={restoreFocus}
            className="fixed left-1/2 top-1/2 z-50 w-[90vw] max-w-[400px] -translate-x-1/2 -translate-y-1/2 rounded-3xl border-2 p-6 text-white shadow-2xl outline-none duration-300 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=open]:fade-in-0 data-[state=closed]:fade-out-0 motion-reduce:animate-none motion-reduce:transition-none"
            style={{ backgroundColor: "#0A1A3A", borderColor: "#C9A05C", "--pwe-copper": "#C9A05C" } as CSSProperties}
          >
          <DialogHeader>
            <p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: "var(--pwe-copper)" }}>Antes de sair</p>
            <DialogTitle className="font-display text-xl font-bold text-white">No anual à vista, você paga {PWE_OFFER.annual.paidMonths} meses e utiliza {PWE_OFFER.annual.months}.</DialogTitle>
            <DialogDescription className="text-sm leading-relaxed text-slate-300">
              E ainda recebe o registro do domínio como brinde.
            </DialogDescription>
          </DialogHeader>
          <button
            type="button"
            onClick={() => { setExitOpen(false); openFunnel("anual"); }}
            className="mt-3 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full px-5 font-bold text-slate-950"
            style={{ backgroundColor: "#00D4FF" }}
          >
            Quero conhecer o anual <ArrowRight className="h-4 w-4" />
          </button>
          <DialogPrimitive.Close className="absolute right-4 top-4 rounded-full p-2 text-white/70 transition hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300" aria-label="Fechar oferta">
            <X className="h-4 w-4" />
          </DialogPrimitive.Close>
        </DialogPrimitive.Content>
        </DialogPortal>
      </Dialog>
    </>
  );
}
