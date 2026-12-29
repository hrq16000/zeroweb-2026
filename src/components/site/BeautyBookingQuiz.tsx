import { useEffect, useId, useMemo, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useServerFn } from "@tanstack/react-start";
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle, Sparkles, X } from "lucide-react";
import { trackConversion, trackEvent, trackWhatsAppClick } from "@/lib/analytics";
import { persistWaFunnelConversion, persistWaFunnelOpen, persistWaFunnelStep } from "@/lib/persistence";
import { getSessionId, getVisitorId } from "@/lib/visitor";
import { getPortfolioFunnelDelivery, submitPortfolioQuiz } from "@/lib/dynamic-funnel.functions";
import { portfolioConversionOrigin } from "@/lib/portfolio-conversion-origin";
import { maskPhone } from "@/components/chatbot/chatbot-utils";
import { normalizeRecoveryPhone } from "@/lib/lead-recoverability";

import { mergePortfolioFunnelConfig } from "@/lib/portfolio-funnel-config";
import {
  buildPortfolioFunnelContextForIntent,
  resolvePortfolioFunnelContext,
  type PortfolioFunnelIntent,
} from "@/lib/portfolio-funnel-context";
import { formatLocation, getGeoForLead } from "@/lib/geo-location";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";
import {
  applyPortfolioFunnelIntentCopy,
  buildPortfolioQuizPreviewMessage,
  getPortfolioQuizSemanticCopy,
  type PortfolioQuizAnswers,
} from "@/lib/portfolio-quiz-copy";

type Theme = "pink" | "gold" | "navy" | "steel";
type Answers = PortfolioQuizAnswers;

export type PortfolioQuizConfig = {
  locale?: "es-CL";
  requireContactDetails?: boolean;
  services?: string[];
  experienceOptions?: string[];
  periodOptions?: string[];
  timingOptions?: string[];
  stepTitles?: Partial<Record<"service" | "experience" | "period" | "timing" | "note", string>>;
  stepSubtitles?: Partial<Record<"service" | "experience" | "period" | "timing" | "note", string>>;
  notePlaceholder?: string;
  /** Campanha exige opt-in explícito; propostas sem valor usam copy segura de serviço. */
  proposalKind?: "campaign" | "service";
};

type Props = {
  clientKey: string;
  studioName: string;
  theme: Theme;
  service?: string;
  recipientName: string;
  mode?: "booking" | "proposal";
  quizConfig?: PortfolioQuizConfig;
  funnelIntent?: PortfolioFunnelIntent;
  className?: string;
  ariaLabel?: string;
  onOpen?: () => void;
  orderContext?: {
    order_items?: string;
    order_total?: string;
    fulfillment?: string;
    customer_note?: string;
  };
  /**
   * Contexto já escolhido antes de abrir o funil. Mantém continuidade sem
   * obrigar o visitante a responder novamente o que a landing já sabe.
   */
  initialAnswers?: Partial<Answers>;
  /** Quando true, começa na primeira etapa ainda não preenchida. */
  skipPrefilledSteps?: boolean;
  children: ReactNode;
};

const SERVICES = [
  "Cílios — Volume Egípcio ou Brasileiro",
  "Alongamento de unhas",
  "Sobrancelhas e henna",
  "Spa dos pés / autocuidado",
  "Quero uma orientação para escolher",
];
const PROPOSAL_SERVICES = [
  "Panfletagem e mão a mão",
  "Semáforo e cancela",
  "Bandeiras e faixas",
  "Entrega de brindes",
  "Ação personalizada",
];
const PROPOSAL_EXPERIENCE = [
  "É uma campanha nova",
  "Quero reforçar uma campanha existente",
  "Estou abrindo uma unidade ou fazendo inauguração",
  "Ainda estou definindo a melhor estratégia",
];
const PROPOSAL_PERIODS = ["Dias úteis", "Fim de semana", "Horário de pico", "Ainda preciso de orientação"];
const PROPOSAL_TIMINGS = ["Nos próximos 7 dias", "Ainda neste mês", "No próximo mês", "Estou planejando com antecedência"];
const EXPERIENCE = [
  "É minha primeira aplicação",
  "Quero fazer manutenção",
  "Já faço, mas quero trocar de profissional",
  "Quero tirar algumas dúvidas antes",
];
const PERIODS = ["Manhã", "Tarde", "Noite", "Tenho flexibilidade"];
const TIMINGS = ["Hoje ou amanhã", "Ainda nesta semana", "Na próxima semana", "Quero a primeira vaga disponível"];

/** Adia efeitos não visuais para depois da pintura, mantendo o clique instantâneo. */
function queueTelemetry(task: () => void) {
  if (typeof window === "undefined") return;
  const idle = (window as unknown as { requestIdleCallback?: (cb: () => void) => number })
    .requestIdleCallback;
  if (idle) idle(task);
  else window.setTimeout(task, 0);
}

const THEMES: Record<Theme, { accent: string; accentText: string; optionClass: string; primaryClass: string; panel: string; titleClass: string }> = {
  pink: {
    accent: "#f472b6",
    accentText: "text-pink-300",
    optionClass: "border-pink-400/35 bg-pink-500/10 hover:border-pink-300/80 hover:bg-pink-500/20",
    primaryClass: "bg-pink-500 text-white hover:bg-pink-400",
    panel: "bg-[#160d13]",
    titleClass: "font-serif",
  },
  gold: {
    accent: "#D4AF37",
    accentText: "text-[#D4AF37]",
    optionClass: "border-[#D4AF37]/35 bg-[#D4AF37]/10 hover:border-[#D4AF37]/80 hover:bg-[#D4AF37]/20",
    primaryClass: "bg-[#D4AF37] text-black hover:bg-[#ecd080]",
    panel: "bg-[#0C0A0B]",
    titleClass: "font-serif",
  },
  navy: {
    accent: "#f7c948",
    accentText: "text-[#f7c948]",
    optionClass: "border-[#f7c948]/35 bg-[#f7c948]/10 hover:border-[#f7c948]/80 hover:bg-[#f7c948]/20",
    primaryClass: "bg-[#f7c948] text-[#10295d] hover:bg-[#ffe08a]",
    panel: "bg-[#071b49]",
    titleClass: "font-sans",
  },
  /** Oficina/industrial: grafite azulado com laranja de sinalização. */
  steel: {
    accent: "#eb5820",
    accentText: "text-[#f2794a]",
    optionClass: "border-[#eb5820]/35 bg-[#eb5820]/10 hover:border-[#eb5820]/80 hover:bg-[#eb5820]/20",
    primaryClass: "bg-[#eb5820] text-white hover:bg-[#ff7440]",
    panel: "bg-[#0d151d]",
    titleClass: "font-sans",
  },
};

export function BeautyBookingQuiz({
  clientKey,
  studioName,
  theme,
  service,
  recipientName,
  mode = "booking",
  quizConfig: localQuizConfig,
  funnelIntent,
  className,
  ariaLabel,
  onOpen,
  orderContext,
  initialAnswers,
  skipPrefilledSteps = false,
  children,
}: Props) {
  const buildSeedAnswers = (): Answers => ({
    service: service ?? initialAnswers?.service ?? "",
    experience: initialAnswers?.experience ?? "",
    period: initialAnswers?.period ?? "",
    timing: initialAnswers?.timing ?? "",
    note: initialAnswers?.note ?? "",
  });
  const firstIncompleteStep = (seeded: Answers) => {
    const ordered = [seeded.service, seeded.experience, seeded.period, seeded.timing];
    const index = ordered.findIndex((value) => !String(value ?? "").trim());
    return index === -1 ? 4 : index;
  };

  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>(buildSeedAnswers);
  const [redirecting, setRedirecting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [previewLocation, setPreviewLocation] = useState("");
  const { location: visitorLocation, status: visitorLocationStatus } = useGeoLocation();
  useEffect(() => {
    if (!open || visitorLocationStatus !== "resolved") return;
    if (visitorLocation) {
      setPreviewLocation(visitorLocation.city + "/" + visitorLocation.state);
      return;
    }
    let active = true;
    void getGeoForLead().then((geo) => {
      if (!active || !geo?.city) return;
      const country = (geo.country ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      if (country && country !== "brazil" && country !== "brasil") {
        setPreviewLocation(formatLocation(geo));
      }
    });
    return () => { active = false; };
  }, [open, visitorLocation, visitorLocationStatus]);
  const [savedProtocol, setSavedProtocol] = useState<string | null>(null);
  // Quando este projeto ainda não tem atendimento direto configurado, pedimos
  // um WhatsApp de retorno antes de concluir — assim o pedido nunca se perde.
  const [needsRecoveryContact, setNeedsRecoveryContact] = useState(false);
  const [recoveryContact, setRecoveryContact] = useState("");
  const [recoveryError, setRecoveryError] = useState<string | null>(null);
  const [contactName, setContactName] = useState("");
  const [contactNameError, setContactNameError] = useState<string | null>(null);
  const submitPortfolio = useServerFn(submitPortfolioQuiz);
  const loadDelivery = useServerFn(getPortfolioFunnelDelivery);

  const dialogRef = useRef<HTMLDivElement>(null);
  const ctaInstance = useId();
  const originRef = useRef<ReturnType<typeof portfolioConversionOrigin> | null>(null);
  // Tema desconhecido (config inválida) não pode derrubar o SSR do projeto.
  const look = THEMES[theme] ?? THEMES.navy;
  const { accent, accentText, optionClass, primaryClass, panel, titleClass } = look;
  // Funil unificado: base canônica do cliente + ajustes locais desta chamada.
  const quizConfig = useMemo(
    () => mergePortfolioFunnelConfig(clientKey, localQuizConfig),
    [clientKey, localQuizConfig],
  );
  const spanish = quizConfig?.locale === "es-CL";
  const requireContactDetails = quizConfig?.requireContactDetails === true;
  const contactOnly = requireContactDetails && !spanish;
  const isProposal = mode === "proposal";
  const isServiceProposal = isProposal && quizConfig?.proposalKind !== "campaign";
  // Coerência semântica: o contrato do projeto define a intenção comercial e,
  // com ela, título da mensagem, assunto e próximo passo enviados ao cliente.
  const intentContext = useMemo(
    () =>
      funnelIntent
        ? buildPortfolioFunnelContextForIntent(clientKey, funnelIntent, recipientName)
        : resolvePortfolioFunnelContext(clientKey),
    [clientKey, funnelIntent, recipientName],
  );
  const semanticCopy = applyPortfolioFunnelIntentCopy(
    getPortfolioQuizSemanticCopy(mode, quizConfig?.proposalKind, recipientName, quizConfig?.locale),
    intentContext,
    quizConfig?.locale,
  );
  const serviceOptions = quizConfig?.services ?? (isServiceProposal ? SERVICES : isProposal ? PROPOSAL_SERVICES : SERVICES);
  const experienceOptions = quizConfig?.experienceOptions ?? (isServiceProposal ? EXPERIENCE : isProposal ? PROPOSAL_EXPERIENCE : EXPERIENCE);
  const periodOptions = quizConfig?.periodOptions ?? (isServiceProposal ? PERIODS : isProposal ? PROPOSAL_PERIODS : PERIODS);
  const timingOptions = quizConfig?.timingOptions ?? (isServiceProposal ? TIMINGS : isProposal ? PROPOSAL_TIMINGS : TIMINGS);
  const services = Array.from(new Set(service ? [service, ...serviceOptions] : serviceOptions));

  useEffect(() => {
    if (!open) return;
    dialogRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      // Todos os caminhos de saída devolvem a apresentação institucional à página.
      window.dispatchEvent(new CustomEvent("0web:portfolio-funnel-close"));
    };
  }, [open]);

  const funnelContext = { location: "portfolio_cta_quiz", studio_name: studioName, recipient_name: recipientName, page_type: "portfolio_client", client_key: clientKey };

  const start = (event: MouseEvent<HTMLButtonElement>) => {
    const section = event.currentTarget.closest("section[id]")?.id;
    originRef.current = portfolioConversionOrigin(window.location.href,
      `portfolio_quiz:${clientKey}:${section || ctaInstance.replace(/[^a-zA-Z0-9_-]/g, "")}`, intentContext.intent);
    onOpen?.();
    window.dispatchEvent(new CustomEvent("0web:portfolio-funnel-open", { detail: { clientKey } }));
    const seeded = buildSeedAnswers();
    setAnswers(seeded);
    setStep(skipPrefilledSteps ? firstIncompleteStep(seeded) : 0);
    setRecoveryError(null);
    setContactName("");
    setContactNameError(null);
    setRecoveryContact("");
    setNeedsRecoveryContact(false);
    setOpen(true);
    // Telemetria fora do caminho crítico: o modal abre no mesmo frame do clique.
    queueTelemetry(() => {
      trackConversion("wa_funnel_open", funnelContext);
      trackEvent("funnel_started", funnelContext);
      void persistWaFunnelOpen(5);
      // Descobre cedo se este projeto entrega direto ou precisa de retorno.
      void loadDelivery({ data: { clientKey } })
        .then((state) => setNeedsRecoveryContact(Boolean(state?.requiresRecoveryContact)))
        .catch(() => setNeedsRecoveryContact(true));
    });
  };


  const choose = (field: keyof Omit<Answers, "note">, value: string) => {
    const next = { ...answers, [field]: value };
    const stepIndex = step + 1;
    setAnswers(next);
    setStep((current) => current + 1);
    queueTelemetry(() => {
      trackEvent("wa_funnel_step", { ...funnelContext, step_id: field, step_index: stepIndex });
      void persistWaFunnelStep(stepIndex, next);
    });
  };

  const showMessage = () => {
    if (requireContactDetails) {
      if (!contactName.trim()) {
        setContactNameError(
          spanish
            ? "Escribe tu nombre para que Roze pueda responderte."
            : "Informe seu nome para continuar.",
        );
        return;
      }
      setContactNameError(null);
      if (!normalizeRecoveryPhone(recoveryContact, quizConfig?.locale)) {
        setRecoveryError(
          spanish
            ? "Ingresa un WhatsApp chileno válido, por ejemplo +56 9 1234 5678."
            : "Informe um WhatsApp válido com DDD.",
        );
        return;
      }
      setRecoveryError(null);
    }
    const nextStep = 5;
    trackEvent("wa_funnel_step", { ...funnelContext, step_id: "note", step_index: nextStep });
    void persistWaFunnelStep(nextStep, answers);
    setStep(nextStep);
  };

  const completeInWhatsApp = async (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    if (redirecting) return;
    // Sem atendimento direto configurado, um meio de retorno é obrigatório:
    // é o que impede o pedido de terminar concluído e perdido.
    const normalized = normalizeRecoveryPhone(recoveryContact, quizConfig?.locale);
    if ((needsRecoveryContact || requireContactDetails) && !normalized) {
      setRecoveryError(spanish
        ? "Ingresa un WhatsApp chileno válido, por ejemplo +56 9 1234 5678."
        : "Informe um WhatsApp válido com DDD para podermos retornar.");
      return;
    }
    if (requireContactDetails && !contactName.trim()) {
      setContactNameError(
        spanish
          ? "Escribe tu nombre para que Roze pueda responderte."
          : "Informe seu nome para continuar.",
      );
      setStep(4);
      return;
    }
    setContactNameError(null);
    const conversion = { ...funnelContext, steps: 5, cta_id: originRef.current?.ctaId, funnel_intent: intentContext.intent };
    trackConversion("wa_funnel_complete", conversion);
    trackEvent("funnel_completed", conversion);
    trackWhatsAppClick("portfolio_cta_quiz_complete", conversion);
    void persistWaFunnelConversion({ ...answers, studio: studioName, source: "portfolio_client" });
    setRedirecting(true);
    setSubmitError(null);
    setRecoveryError(null);
    try {
      const result = await submitPortfolio({ data: {
        clientKey,
        studioName,
        recipientName,
        mode: mode ?? "booking",
        proposalKind: quizConfig?.proposalKind ?? "service",
        funnelIntent: intentContext.intent,
        locale: quizConfig?.locale,
        answers,
        pageUrl: originRef.current?.pageUrl,
        ctaId: originRef.current?.ctaId,
        attribution: originRef.current?.attribution,
        reviewConfirmed: true,
        // A entrega server-side reutiliza exatamente a localização exibida na
        // prévia, evitando drift causado por uma segunda resolução geográfica.
        ...(previewLocation ? { previewLocation } : {}),
        orderContext,
        ...(requireContactDetails ? { contactName: contactName.trim() } : {}),
        ...(normalized ? { recoveryContact: normalized } : {}),
        // Identificadores técnicos anônimos (mesmos de analytics_events):
        // permitem ligar o lead à sessão/origem. Nenhum dado pessoal.
        sessionId: getSessionId(),
        visitorId: getVisitorId(),
      }});
      // Telemetria sem PII: apenas o estado operacional do pedido.
      trackEvent("lead_saved", { ...funnelContext, delivery_state: result.deliveryState ?? null });
      if (result.redirectPath) {
        trackEvent("redirect_resolved", funnelContext);
        window.location.assign(result.redirectPath);
        return;
      }
      trackEvent("redirect_failed", { ...funnelContext, delivery_state: result.deliveryState ?? null });
      setRedirecting(false);
      if (result.requiresRecoveryContact) {
        // Servidor recusou a conclusão final: falta meio de retorno.
        trackEvent("lead_unrecoverable", funnelContext);
        setNeedsRecoveryContact(true);
        setRecoveryError(spanish
          ? "Deja un WhatsApp de contacto para que podamos responder a tu consulta."
          : "Informe um WhatsApp para retorno: o atendimento direto deste site ainda não está disponível.");
        return;
      }
      // Pedido salvo e recuperável mesmo sem atendimento direto.
      trackEvent("lead_recoverable", funnelContext);
      setSavedProtocol(result.protocol ?? null);
      setStep(6);
    } catch {
      setRedirecting(false);
      setSubmitError(spanish
        ? "No fue posible abrir la atención ahora. Inténtalo nuevamente en unos instantes."
        : "Não foi possível abrir o atendimento agora. Tente novamente em instantes.");
    }
  };


  const question = step === 0
    ? { label: "1 de 5", title: quizConfig?.stepTitles?.service ?? semanticCopy.titles.service, subtitle: quizConfig?.stepSubtitles?.service ?? semanticCopy.subtitles.service, field: "service" as const, options: services }
    : step === 1
      ? { label: "2 de 5", title: quizConfig?.stepTitles?.experience ?? semanticCopy.titles.experience, subtitle: quizConfig?.stepSubtitles?.experience ?? semanticCopy.subtitles.experience, field: "experience" as const, options: experienceOptions }
      : step === 2
        ? { label: "3 de 5", title: quizConfig?.stepTitles?.period ?? semanticCopy.titles.period, subtitle: quizConfig?.stepSubtitles?.period ?? semanticCopy.subtitles.period, field: "period" as const, options: periodOptions }
        : step === 3
          ? { label: "4 de 5", title: quizConfig?.stepTitles?.timing ?? semanticCopy.titles.timing, subtitle: quizConfig?.stepSubtitles?.timing ?? semanticCopy.subtitles.timing, field: "timing" as const, options: timingOptions }
          : null;
  return (
    <>
      <button type="button" onClick={start} className={className} aria-label={ariaLabel} data-funnel-cta="portfolio" data-funnel-client={clientKey}>
        {children}
      </button>

      {open && typeof document !== "undefined" ? createPortal((
        <div className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}>
          <div ref={dialogRef} role="dialog" aria-modal="true" aria-labelledby="portfolio-cta-quiz-title" tabIndex={-1} className={"flex max-h-[calc(100dvh-1.5rem)] w-full max-w-xl flex-col overflow-hidden rounded-[2rem] border border-white/15 text-white shadow-2xl outline-none sm:max-h-[calc(100dvh-3rem)] " + panel}>
            <div className="shrink-0 flex items-start justify-between gap-4 border-b border-white/10 px-5 py-4 sm:px-7">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl" style={{ backgroundColor: accent + "22", color: accent }}>
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <p className={"text-xs font-bold uppercase tracking-[0.18em] " + accentText}>{semanticCopy.eyebrow}</p>
                  <p className="text-sm text-gray-300">{spanish ? "Menos de un minuto" : "Leva menos de um minuto"}</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} className="rounded-full p-2 text-gray-400 transition hover:bg-white/10 hover:text-white" aria-label={spanish ? "Cerrar cuestionario" : "Fechar mini questionário"}>
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

                <div
                  key={contactOnly ? step : undefined}
                  className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 sm:px-7 sm:py-8"
                >
              {contactOnly && step > 0 && step <= 4 && (
                    <button
                      type="button"
                      onClick={() => setStep(step - 1)}
                      className="mb-2 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gray-200"
                    >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Voltar
                </button>
              )}
              {step < 4 && question ? (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className={"text-xs font-bold uppercase tracking-[0.2em] " + accentText}>{question.label}</p>
                    <h2 id="portfolio-cta-quiz-title" className={"text-2xl font-bold " + titleClass}>{question.title}</h2>
                    <p className="text-sm leading-relaxed text-gray-400">{question.subtitle}</p>
                  </div>
                  <div className="grid gap-2.5">
                    {question.options.map((option) => (
                      <button key={option} type="button" onClick={() => choose(question.field, option)} className={"w-full rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition " + optionClass}>
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              ) : step === 4 ? (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <p className={"text-xs font-bold uppercase tracking-[0.2em] " + accentText}>5 de 5</p>
                    <h2 id="portfolio-cta-quiz-title" className={"text-2xl font-bold " + titleClass}>{quizConfig?.stepTitles?.note ?? semanticCopy.titles.note}</h2>
                    <p className="text-sm leading-relaxed text-gray-400">{quizConfig?.stepSubtitles?.note ?? semanticCopy.subtitles.note}</p>
                  </div>
                      {!contactOnly && (
                        <textarea
                          value={answers.note}
                          onChange={(event) =>
                            setAnswers((current) => ({
                              ...current,
                              note: event.target.value.slice(0, 280),
                            }))
                          }
                          maxLength={280}
                          rows={4}
                          placeholder={quizConfig?.notePlaceholder ?? semanticCopy.notePlaceholder}
                          className="w-full resize-none rounded-2xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white/40"
                        />
                      )}
                  {requireContactDetails && (
                    <div className="space-y-3 rounded-2xl border border-white/15 bg-white/5 p-4">
                      <div className="space-y-2">
                            <label
                              htmlFor="portfolio-quiz-contact-name"
                              className="block text-sm font-semibold text-white"
                            >
                              {spanish ? "Tu nombre" : "Seu nome"}
                            </label>
                        <input id="portfolio-quiz-contact-name" type="text" autoComplete="name" maxLength={120} required value={contactName} onChange={(event) => { setContactName(event.target.value); setContactNameError(null); }} aria-invalid={Boolean(contactNameError)} className="w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white/40" />
                        {contactNameError && <p className="text-xs text-red-300" role="alert">{contactNameError}</p>}
                      </div>
                      <div className="space-y-2">
                            <label
                              htmlFor="portfolio-quiz-recovery"
                              className="block text-sm font-semibold text-white"
                            >
                              {spanish ? "Tu WhatsApp de contacto" : "Seu WhatsApp com DDD"}
                            </label>
                            <input
                              id="portfolio-quiz-recovery"
                              type="tel"
                              inputMode="tel"
                              autoComplete="tel"
                              maxLength={40}
                              required
                              value={recoveryContact}
                              onChange={(event) => {
                                setRecoveryContact(
                                  spanish
                                    ? event.target.value
                                    : maskPhone(event.target.value.replace(/^\+55\s*/, "")),
                                );
                                setRecoveryError(null);
                              }}
                              placeholder={spanish ? "+56 9 1234 5678" : "(41) 90000-0000"}
                              aria-invalid={Boolean(recoveryError)}
                              className="w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white/40"
                            />
                            <p className="text-xs leading-relaxed text-gray-400">
                              {spanish
                                ? "Usaremos estos datos únicamente para responder a esta consulta."
                                : "Usamos esses dados apenas para responder ao seu pedido."}
                            </p>
                        {recoveryError && <p className="text-xs text-red-300" role="alert">{recoveryError}</p>}
                      </div>
                    </div>
                  )}
                  <button type="button" onClick={showMessage} className={"inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition " + primaryClass}>
                    {spanish ? "Ver mi mensaje listo" : "Ver minha mensagem pronta"} <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              ) : step === 6 ? (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <span className={"inline-flex h-11 w-11 items-center justify-center rounded-2xl " + optionClass + " " + accentText}><CheckCircle2 className="h-6 w-6" aria-hidden="true" /></span>
                    <h2 id="portfolio-cta-quiz-title" className={"text-2xl font-bold " + titleClass}>{spanish ? "Consulta registrada" : "Solicitação registrada"}</h2>
                    <p className="text-sm leading-relaxed text-gray-400">
                      {recoveryContact
                        ? (spanish
                          ? `Tus datos quedaron registrados para ${recipientName}; podrá responderte por WhatsApp al número que indicaste.`
                          : `Seus dados foram registrados para ${recipientName} e o retorno será feito no WhatsApp que você informou.`)
                        : (spanish
                          ? `Tus datos quedaron registrados para ${recipientName}. La atención directa por WhatsApp todavía no está disponible.`
                          : `Seus dados foram registrados para ${recipientName}. O atendimento direto por WhatsApp deste site ainda não está disponível.`)}
                    </p>
                    {(clientKey === "infinito-spa" || !recoveryContact) && (
                      <p className="text-sm leading-relaxed text-gray-400">
                        {spanish
                          ? <>Esta página es una <strong className="text-white">propuesta demostrativa</strong> de 0WEB. Las modalidades, valores y disponibilidad se confirman directamente con Roze.</>
                          : <>Este site é uma <strong className="text-white">amostra de demonstração</strong> de 0WEB.</>}
                      </p>
                    )}
                  </div>
                  {savedProtocol && (
                    <p className="rounded-2xl border border-dashed border-white/20 bg-black/20 px-4 py-3 text-center text-sm text-gray-300">
                      {spanish ? "Código de consulta" : "Protocolo"} <strong className="text-white">{savedProtocol}</strong>
                    </p>
                  )}
                  <button type="button" onClick={() => setOpen(false)} className={"inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition " + primaryClass}>
                    {spanish ? "Cerrar" : "Fechar"}
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  <div className="space-y-2">
                    <span className={"inline-flex h-11 w-11 items-center justify-center rounded-2xl " + optionClass + " " + accentText}><CheckCircle2 className="h-6 w-6" aria-hidden="true" /></span>
                    <h2 id="portfolio-cta-quiz-title" className={"text-2xl font-bold " + titleClass}>{spanish ? "Listo — tu mensaje está personalizado" : "Prontinho — sua mensagem está personalizada"}</h2>
                    <p className="text-sm leading-relaxed text-gray-400">{spanish ? `${recipientName} recibirá tus datos organizados para preparar el siguiente paso.` : `${recipientName} receberá seus dados organizados e já poderá preparar o próximo passo.`}</p>
                  </div>
                  <div className="max-h-40 overflow-auto rounded-2xl border border-white/10 bg-black/20 p-4 text-sm leading-relaxed whitespace-pre-wrap text-gray-300">
                    {buildPortfolioQuizPreviewMessage({ studioName, answers, recipientName, mode, proposalKind: quizConfig?.proposalKind, locale: quizConfig?.locale, pageUrl: originRef.current?.pageUrl ?? "", location: previewLocation, contactName: requireContactDetails ? contactName.trim() : undefined, contactPhone: requireContactDetails ? normalizeRecoveryPhone(recoveryContact, quizConfig?.locale) ?? undefined : undefined, funnelContext: intentContext })}
                  </div>
                  {needsRecoveryContact && !requireContactDetails && (
                    <div className="space-y-2 rounded-2xl border border-white/15 bg-white/5 p-4">
                      <label htmlFor="portfolio-quiz-recovery" className="block text-sm font-semibold text-white">
                        {spanish ? "¿A qué WhatsApp podemos responderte?" : "Em qual WhatsApp podemos retornar?"}
                      </label>
                      <input
                        id="portfolio-quiz-recovery"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        maxLength={40}
                        value={recoveryContact}
                        onChange={(event) => { setRecoveryContact(event.target.value); setRecoveryError(null); }}
                        placeholder={spanish ? "+56 9 1234 5678" : "(41) 90000-0000"}
                        className="w-full rounded-xl border border-white/15 bg-black/20 px-4 py-3 text-sm text-white outline-none placeholder:text-gray-500 focus:border-white/40"
                      />
                      <p className="text-xs leading-relaxed text-gray-400">
                        {spanish ? "Usaremos este número únicamente para responder a tu consulta." : "Usamos esse número apenas para responder a esta solicitação."}
                      </p>
                      {recoveryError && <p className="text-xs text-red-300" role="alert">{recoveryError}</p>}
                    </div>
                  )}
                  <button type="button" onClick={completeInWhatsApp} disabled={redirecting} className={"inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition disabled:cursor-wait disabled:opacity-70 " + primaryClass}>

                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                    {redirecting ? (spanish ? "Preparando tu consulta…" : "Preparando seu atendimento…") : mode === "proposal" ? (spanish ? `Continuar solicitud para ${recipientName}` : `Continuar pedido para ${recipientName}`) : (spanish ? "Continuar mi consulta" : "Continuar meu pedido")}
                  </button>
                  {submitError && <p className="text-center text-xs text-red-300" role="alert">{submitError}</p>}
                  <button type="button" onClick={() => setStep(4)} className="inline-flex w-full items-center justify-center gap-2 rounded-xl py-2 text-sm font-semibold text-gray-400 transition hover:text-white">
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                        {spanish
                          ? "Editar observación"
                          : contactOnly
                            ? "Editar contato"
                            : "Ajustar observação"}
                  </button>
                </div>
              )}
            </div>
            <div className="h-1 bg-white/10" aria-hidden="true"><div className="h-full transition-all duration-300" style={{ width: Math.min(step + 1, 5) / 5 * 100 + "%", backgroundColor: accent }} /></div>
          </div>
        </div>
      ), document.body) : null}
    </>
  );
}

/** Nome recomendado para novos sites; o alias antigo permanece por compatibilidade. */
export const PortfolioCTAQuiz = BeautyBookingQuiz;
