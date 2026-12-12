import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Globe2,
  LoaderCircle,
  MapPin,
  MessageCircle,
  Search,
  Sparkles,
  Target,
} from "lucide-react";
import { submitPublicLead } from "@/lib/lead-intake.functions";
import {
  getGeoIntelligenceHandoff,
  markGeoIntelligenceHandoffOpened,
} from "@/lib/geo-intelligence-funnel.functions";
import { getGeoIntelligenceProtocol } from "@/lib/geo-intelligence-funnel";
import { trackEvent } from "@/lib/analytics";

export const Route = createFileRoute("/funnel-geo-intelligence-360")({
  head: () => ({
    meta: [
      { title: "Briefing GEO Intelligence 360° | 0WEB" },
      {
        name: "description",
        content:
          "Briefing exclusivo para estruturar o posicionamento da sua empresa nas IAs. 5 perguntas estratégicas, 20 matérias GEO, 20 diretórios e 1 fórum premium.",
      },
      { name: "robots", content: "noindex,nofollow" },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://0web.com.br/funnel-geo-intelligence-360",
      },
    ],
  }),
  component: GeoIntelligenceFunnelPage,
});

type FormState = {
  company: string;
  website: string;
  instagram: string;
  segment: string;
  coverageMode: string;
  city: string;
  state: string;
  coverage: string;
  mainOffer: string;
  targetAudience: string;
  priorityQuestions: string;
  differentials: string;
  contactName: string;
  phone: string;
  email: string;
  consent: boolean;
};

type FunnelResult = {
  leadId: string;
  protocol: string;
  whatsappUrl: string | null;
  handoffState: "ready" | "channel_not_configured" | "error";
};

const EMPTY_FORM: FormState = {
  company: "",
  website: "",
  instagram: "",
  segment: "",
  coverageMode: "",
  city: "",
  state: "",
  coverage: "",
  mainOffer: "",
  targetAudience: "",
  priorityQuestions: "",
  differentials: "",
  contactName: "",
  phone: "",
  email: "",
  consent: false,
};

const STEP_TITLES = [
  "Sua empresa",
  "Mercado e território",
  "O que posicionar",
  "Contato e revisão",
];

const SEGMENTS = [
  "Serviços profissionais",
  "Comércio e varejo",
  "Indústria e fornecedores",
  "Tecnologia e software",
  "Saúde e bem-estar",
  "Alimentação e hospitalidade",
  "Educação",
  "Outro segmento",
];

const INPUT_CLASS =
  "w-full rounded-xl border border-white/12 bg-[#0b1423] px-4 py-3.5 text-[15px] text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/10";
const BUTTON_PRIMARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#ff9a56] px-6 py-3 text-sm font-extrabold text-[#111827] shadow-[0_12px_36px_rgba(255,154,86,.22)] transition hover:-translate-y-0.5 hover:bg-[#ffb078] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-200/40 disabled:cursor-wait disabled:opacity-60";
const BUTTON_SECONDARY =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-200/50 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200/20";

function formatPhone(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 11);
  if (!digits) return "";
  if (digits.length <= 2) return "(" + digits;
  if (digits.length <= 6) return "(" + digits.slice(0, 2) + ") " + digits.slice(2);
  if (digits.length <= 10) {
    return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 6) + "-" + digits.slice(6);
  }
  return "(" + digits.slice(0, 2) + ") " + digits.slice(2, 7) + "-" + digits.slice(7);
}

function readAttribution() {
  if (typeof window === "undefined") return {};
  const params = new URLSearchParams(window.location.search);
  const get = (key: string) => {
    const value = params.get(key);
    return value ? value.slice(0, 255) : null;
  };
  return {
    utm_source: get("utm_source"),
    utm_medium: get("utm_medium"),
    utm_campaign: get("utm_campaign"),
    utm_term: get("utm_term"),
    utm_content: get("utm_content"),
    gclid: get("gclid"),
    fbclid: get("fbclid"),
    referrer: document.referrer ? document.referrer.slice(0, 500) : null,
  };
}

function TextField({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = "text",
  hint,
  autoComplete,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  type?: "text" | "email" | "tel" | "url";
  hint?: string;
  autoComplete?: string;
}) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="block text-sm font-semibold text-slate-100">{label}</span>
      <input
        className={INPUT_CLASS}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        aria-invalid={Boolean(error)}
      />
      {hint && <span className="block text-xs leading-relaxed text-slate-400">{hint}</span>}
      {error && <span className="block text-xs font-medium text-rose-300">{error}</span>}
    </label>
  );
}

function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  hint,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  hint?: string;
}) {
  return (
    <label className="block min-w-0 space-y-2">
      <span className="block text-sm font-semibold text-slate-100">{label}</span>
      <textarea
        className={INPUT_CLASS + " min-h-28 resize-y"}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        rows={3}
      />
      {hint && <span className="block text-xs leading-relaxed text-slate-400">{hint}</span>}
    </label>
  );
}

function GeoIntelligenceFunnelPage() {
  const submitLead = useServerFn(submitPublicLead);
  const getHandoff = useServerFn(getGeoIntelligenceHandoff);
  const markHandoffOpened = useServerFn(markGeoIntelligenceHandoffOpened);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [handoffLoading, setHandoffLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [result, setResult] = useState<FunnelResult | null>(null);

  useEffect(() => {
    trackEvent("geo_intelligence_funnel_open", {
      funnel_slug: "funnel-geo-intelligence-360",
      source: "geo-intelligence-360",
      page_path: "/funnel-geo-intelligence-360",
    });
  }, []);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setForm((current) => ({ ...current, [key]: value }));
  }

  function validateStep(target: number): boolean {
    const nextErrors: Record<string, string> = {};
    if (target === 0 && !form.company.trim()) {
      nextErrors.company = "Informe o nome da empresa.";
    }
    if (target === 1) {
      if (!form.segment) nextErrors.segment = "Selecione o segmento.";
      if (!form.coverageMode) nextErrors.coverageMode = "Selecione a abrangência.";
      if (form.coverageMode !== "Nacional") {
        if (!form.city.trim()) nextErrors.city = "Informe a cidade-base.";
        if (form.state.trim().length !== 2) nextErrors.state = "Informe a UF com duas letras.";
      }
    }
    if (target === 2 && !form.mainOffer.trim()) {
      nextErrors.mainOffer = "Informe o produto ou serviço prioritário.";
    }
    if (target === 3) {
      if (!form.contactName.trim()) nextErrors.contactName = "Informe seu nome.";
      const digits = form.phone.replace(/\D/g, "");
      if (digits.length !== 10 && digits.length !== 11) {
        nextErrors.phone = "Informe um WhatsApp válido com DDD.";
      }
      if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        nextErrors.email = "Confira o endereço de e-mail.";
      }
      if (!form.consent) {
        nextErrors.consent = "Precisamos da sua autorização para responder a esta solicitação.";
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  function nextStep() {
    if (!validateStep(step)) return;
    trackEvent("geo_intelligence_funnel_step", {
      funnel_slug: "funnel-geo-intelligence-360",
      step: step + 1,
    });
    setErrors({});
    setStep((current) => Math.min(3, current + 1));
  }

  function previousStep() {
    setErrors({});
    setStep((current) => Math.max(0, current - 1));
  }

  async function retryHandoff(leadId: string) {
    setHandoffLoading(true);
    try {
      const handoff = await getHandoff({ data: { leadId } });
      if (handoff.ok) {
        setResult((current) =>
          current
            ? {
                ...current,
                protocol: handoff.protocol,
                whatsappUrl: handoff.whatsappUrl,
                handoffState: handoff.whatsappUrl ? "ready" : "channel_not_configured",
              }
            : current,
        );
      }
    } catch {
      setErrorMessage("O briefing está salvo, mas o link de WhatsApp ainda não ficou disponível.");
    } finally {
      setHandoffLoading(false);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (step < 3) {
      nextStep();
      return;
    }
    if (!validateStep(3)) return;

    setSubmitting(true);
    setErrorMessage("");
    const attribution = readAttribution();
    try {
      const saved = await submitLead({
        data: {
          name: form.contactName.trim(),
          phone: form.phone.trim(),
          email: form.email.trim() || null,
          company: form.company.trim(),
          source: "geo-intelligence-360",
          landing_page: "https://0web.com.br/posicionamento-ia",
          hero_variant: "r8-cinematic",
          cta_variant: "dedicated-funnel",
          offer_slug: "posicionamento-ia",
          audience_tag: form.segment,
          ...attribution,
          payload_json: {
            funnel_slug: "funnel-geo-intelligence-360",
            service: "GEO Intelligence 360°",
            website: form.website.trim(),
            instagram: form.instagram.trim(),
            segment: form.segment,
            coverage_mode: form.coverageMode,
            city: form.city.trim(),
            state: form.state.trim().toUpperCase(),
            coverage: form.coverage.trim(),
            main_offer: form.mainOffer.trim(),
            target_audience: form.targetAudience.trim(),
            priority_questions: form.priorityQuestions.trim(),
            differentials: form.differentials.trim(),
            investment_brl: 997.99,
            investment_label: "R$ 997,99",
            consent: true,
            consented_at: new Date().toISOString(),
            campaign: "geo-intelligence-360",
          },
        },
      });

      if (!saved.ok) {
        const messages: Record<string, string> = {
          missing_contact: "Informe um WhatsApp para que possamos responder.",
          rate_limited: "Muitas tentativas em sequência. Aguarde alguns minutos e tente novamente.",
          db_error: "Não foi possível registrar seu briefing agora. Tente novamente.",
        };
        setErrorMessage(messages[saved.reason] ?? "Não foi possível registrar seu briefing.");
        return;
      }

      const protocol = getGeoIntelligenceProtocol(saved.leadId);
      let whatsappUrl: string | null = null;
      let handoffState: FunnelResult["handoffState"] = "error";
      try {
        const handoff = await getHandoff({ data: { leadId: saved.leadId } });
        if (handoff.ok) {
          whatsappUrl = handoff.whatsappUrl;
          handoffState = handoff.whatsappUrl ? "ready" : "channel_not_configured";
        }
      } catch {
        handoffState = "error";
      }

      setResult({
        leadId: saved.leadId,
        protocol,
        whatsappUrl,
        handoffState,
      });
      trackEvent("geo_intelligence_lead_saved", {
        funnel_slug: "funnel-geo-intelligence-360",
        source: "geo-intelligence-360",
        offer_slug: "posicionamento-ia",
      });
    } catch {
      setErrorMessage("Não foi possível registrar seu briefing agora. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  }

  const progress = ((step + 1) / STEP_TITLES.length) * 100;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#060b14] text-slate-50">
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 opacity-90"
        style={{
          background:
            "radial-gradient(circle at 14% 12%, rgba(28,111,220,.25), transparent 32%), radial-gradient(circle at 88% 24%, rgba(255,145,77,.13), transparent 28%), linear-gradient(145deg,#060b14 0%,#0a1424 52%,#070b13 100%)",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none fixed -right-40 top-1/3 h-96 w-96 rounded-full border border-cyan-200/10 shadow-[0_0_120px_rgba(54,165,255,.12)]" />
      <header className="relative z-10 mx-auto flex w-full max-w-[1440px] items-center justify-between gap-4 px-5 py-6 sm:px-8">
        <a href="/" aria-label="Ir para a página inicial da 0WEB" className="inline-flex items-center">
          <img src="/0web-logo.png" alt="0WEB" width="144" height="48" className="h-auto w-32 object-contain sm:w-36" />
        </a>
        <a
          href="/posicionamento-ia"
          className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-cyan-200/50 hover:bg-white/5 sm:text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
          Voltar à apresentação
        </a>
      </header>

      <main className="relative z-10 mx-auto grid w-full max-w-[1440px] gap-8 px-5 pb-16 pt-5 sm:px-8 lg:grid-cols-[minmax(300px,.82fr)_minmax(0,1.18fr)] lg:gap-12 lg:pt-12">
        <aside className="relative flex flex-col justify-center">
          <div className="mb-6 inline-flex w-fit items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/[.06] px-3 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-cyan-100 sm:text-xs">
            <span className="h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_14px_rgba(103,232,249,.9)]" />
            GEO Intelligence 360° · briefing exclusivo
          </div>
          <p className="mb-3 text-[10px] font-bold uppercase tracking-[.24em] text-orange-300">Sua próxima etapa começa aqui</p>
          <h1 className="max-w-2xl text-4xl font-black leading-[.98] tracking-[-.06em] text-white sm:text-5xl xl:text-6xl">
            Vamos preparar sua empresa para ser{" "}
            <span className="bg-gradient-to-r from-cyan-200 via-sky-300 to-orange-200 bg-clip-text text-transparent">
              encontrada nas IAs.
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            Este briefing reúne o contexto necessário para pesquisar as perguntas certas, produzir conteúdo GEO e ampliar as referências públicas sobre o seu negócio.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-white/10 bg-white/[.045] p-4 backdrop-blur-xl">
              <Search className="mb-4 h-5 w-5 text-cyan-200" />
              <strong className="block text-3xl font-black tracking-tight text-white">05</strong>
              <span className="mt-1 block text-xs leading-5 text-slate-300">perguntas estratégicas</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[.045] p-4 backdrop-blur-xl">
              <Building2 className="mb-4 h-5 w-5 text-orange-200" />
              <strong className="block text-3xl font-black tracking-tight text-white">20</strong>
              <span className="mt-1 block text-xs leading-5 text-slate-300">matérias otimizadas com GEO</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[.045] p-4 backdrop-blur-xl">
              <MapPin className="mb-4 h-5 w-5 text-cyan-200" />
              <strong className="block text-3xl font-black tracking-tight text-white">20</strong>
              <span className="mt-1 block text-xs leading-5 text-slate-300">diretórios locais brasileiros</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[.045] p-4 backdrop-blur-xl">
              <MessageCircle className="mb-4 h-5 w-5 text-orange-200" />
              <strong className="block text-3xl font-black tracking-tight text-white">01</strong>
              <span className="mt-1 block text-xs leading-5 text-slate-300">fórum premium de perguntas e respostas</span>
            </div>
          </div>

          <div className="mt-7 rounded-2xl border border-orange-200/25 bg-gradient-to-r from-orange-300/[.12] to-transparent p-5">
            <span className="text-[10px] font-bold uppercase tracking-[.2em] text-orange-200">Investimento do pacote</span>
            <div className="mt-1 text-4xl font-black tracking-[-.06em] text-white sm:text-5xl">R$ 997,99</div>
            <p className="mt-2 text-xs leading-5 text-slate-300">
              Escopo apresentado de forma transparente antes do envio do briefing.
            </p>
          </div>
          <p className="mt-5 max-w-xl text-xs leading-6 text-slate-400">
            O trabalho estrutura contexto e referências públicas. Não existe promessa de recomendação, posição ou classificação garantida por qualquer IA.
          </p>
        </aside>

        <section className="relative min-w-0">
          <div className="absolute -inset-4 rounded-[34px] bg-gradient-to-br from-cyan-300/10 via-transparent to-orange-300/10 blur-2xl" aria-hidden="true" />
          <div className="relative rounded-[28px] border border-white/12 bg-[#0b1422]/90 p-5 shadow-[0_35px_100px_rgba(0,0,0,.45)] backdrop-blur-2xl sm:p-8 lg:p-9">
            {result ? (
              <div className="py-6 sm:py-10" aria-live="polite">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-200/25 bg-emerald-300/10 text-emerald-200 shadow-[0_0_50px_rgba(52,211,153,.12)]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <p className="mt-6 text-center text-[10px] font-bold uppercase tracking-[.24em] text-emerald-200">Briefing registrado</p>
                <h2 className="mt-3 text-center text-3xl font-black tracking-[-.05em] text-white sm:text-4xl">
                  Sua estratégia começou a tomar forma.
                </h2>
                <p className="mx-auto mt-4 max-w-xl text-center text-sm leading-7 text-slate-300">
                  Guardamos as informações do seu negócio. Se desejar, continue pelo WhatsApp para revisar e enviar o resumo à equipe 0WEB.
                </p>
                <div className="mx-auto mt-7 max-w-md rounded-2xl border border-white/10 bg-white/[.04] p-5 text-center">
                  <span className="text-[10px] font-bold uppercase tracking-[.2em] text-slate-400">Seu protocolo</span>
                  <strong className="mt-2 block text-2xl font-black tracking-[.08em] text-cyan-100">{result.protocol}</strong>
                  <span className="mt-2 block text-xs text-slate-400">Guarde este código para referência.</span>
                </div>
                {result.whatsappUrl ? (
                  <a
                    href={result.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent("geo_intelligence_whatsapp_handoff_opened", {
                        funnel_slug: "funnel-geo-intelligence-360",
                        source: "geo-intelligence-360",
                      });
                      void markHandoffOpened({ data: { leadId: result.leadId } }).catch(() => undefined);
                    }}
                    className="mx-auto mt-7 flex min-h-14 w-full max-w-md items-center justify-center gap-3 rounded-full bg-[#20c878] px-6 py-4 text-sm font-extrabold text-[#042719] shadow-[0_18px_55px_rgba(32,200,120,.2)] transition hover:-translate-y-0.5 hover:bg-[#42e095] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-200/30"
                  >
                    <MessageCircle className="h-5 w-5" />
                    Continuar pelo WhatsApp
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                ) : result.handoffState === "channel_not_configured" ? (
                  <p className="mx-auto mt-7 max-w-md rounded-2xl border border-amber-200/20 bg-amber-200/[.06] p-4 text-center text-xs leading-6 text-amber-100">
                    O briefing está salvo, mas o canal de WhatsApp não está configurado neste momento. Seus dados de contato permaneceram registrados.
                  </p>
                ) : (
                  <div className="mx-auto mt-7 max-w-md text-center">
                    <p className="text-xs leading-6 text-slate-300">O briefing está salvo. Não conseguimos gerar o link de WhatsApp agora.</p>
                    <button
                      type="button"
                      className={BUTTON_SECONDARY + " mt-4"}
                      onClick={() => void retryHandoff(result.leadId)}
                      disabled={handoffLoading}
                    >
                      {handoffLoading ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <MessageCircle className="h-4 w-4" />}
                      Tentar novamente
                    </button>
                  </div>
                )}
                <a href="/posicionamento-ia" className="mx-auto mt-7 flex w-fit items-center gap-2 text-xs font-semibold text-slate-400 transition hover:text-white">
                  <ArrowLeft className="h-4 w-4" />
                  Voltar à apresentação
                </a>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[.22em] text-cyan-200">Briefing comercial dedicado</p>
                    <h2 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">{STEP_TITLES[step]}</h2>
                    <p className="mt-1 text-xs text-slate-400">Etapa {step + 1} de {STEP_TITLES.length}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold tabular-nums text-slate-300">0{step + 1} / 04</span>
                    <Sparkles className="h-5 w-5 text-orange-200" />
                  </div>
                </div>

                <div
                  className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10"
                  role="progressbar"
                  aria-label="Progresso do briefing"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={progress}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-sky-400 to-orange-300 transition-[width] duration-500"
                    style={{ width: progress + "%" }}
                  />
                </div>

                <form className="mt-8" onSubmit={handleSubmit}>
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={step}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      aria-live="polite"
                    >
                      {step === 0 && (
                        <div className="space-y-5">
                          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-cyan-200/15 bg-cyan-200/[.05] p-4">
                            <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200" />
                            <p className="text-xs leading-6 text-slate-300">
                              Começamos pelo contexto da marca. Se ainda não tiver site, pode seguir normalmente.
                            </p>
                          </div>
                          <TextField label="Nome da empresa" value={form.company} onChange={(value) => update("company", value)} error={errors.company} placeholder="Como sua empresa é conhecida?" autoComplete="organization" />
                          <div className="grid gap-5 sm:grid-cols-2">
                            <TextField label="Site (opcional)" value={form.website} onChange={(value) => update("website", value)} placeholder="https://suaempresa.com.br" type="url" />
                            <TextField label="Instagram (opcional)" value={form.instagram} onChange={(value) => update("instagram", value)} placeholder="@suaempresa" />
                          </div>
                        </div>
                      )}

                      {step === 1 && (
                        <div className="space-y-5">
                          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-orange-200/15 bg-orange-200/[.05] p-4">
                            <Globe2 className="mt-0.5 h-5 w-5 shrink-0 text-orange-200" />
                            <p className="text-xs leading-6 text-slate-300">
                              A abrangência ajuda a orientar a pesquisa e a seleção das referências locais.
                            </p>
                          </div>
                          <label className="block space-y-2">
                            <span className="block text-sm font-semibold text-slate-100">Qual é o segmento principal?</span>
                            <select className={INPUT_CLASS} value={form.segment} onChange={(event) => update("segment", event.target.value)}>
                              <option value="">Selecione o segmento</option>
                              {SEGMENTS.map((segment) => <option key={segment} value={segment} className="bg-[#0b1423]">{segment}</option>)}
                            </select>
                            {errors.segment && <span className="block text-xs font-medium text-rose-300">{errors.segment}</span>}
                          </label>
                          <label className="block space-y-2">
                            <span className="block text-sm font-semibold text-slate-100">Onde sua empresa atua?</span>
                            <select className={INPUT_CLASS} value={form.coverageMode} onChange={(event) => update("coverageMode", event.target.value)}>
                              <option value="">Selecione a abrangência</option>
                              <option value="Local" className="bg-[#0b1423]">Local</option>
                              <option value="Regional" className="bg-[#0b1423]">Regional</option>
                              <option value="Nacional" className="bg-[#0b1423]">Nacional</option>
                            </select>
                            {errors.coverageMode && <span className="block text-xs font-medium text-rose-300">{errors.coverageMode}</span>}
                          </label>
                          {form.coverageMode !== "Nacional" && (
                            <div className="grid gap-5 sm:grid-cols-[1fr_110px]">
                              <TextField label="Cidade-base" value={form.city} onChange={(value) => update("city", value)} error={errors.city} placeholder="Ex.: Curitiba" />
                              <TextField label="UF" value={form.state} onChange={(value) => update("state", value.toUpperCase().slice(0, 2))} error={errors.state} placeholder="PR" />
                            </div>
                          )}
                          <TextField label="Regiões ou cidades atendidas (opcional)" value={form.coverage} onChange={(value) => update("coverage", value)} placeholder="Ex.: Curitiba, RMC e atendimento remoto no Brasil" />
                        </div>
                      )}

                      {step === 2 && (
                        <div className="space-y-5">
                          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-cyan-200/15 bg-cyan-200/[.05] p-4">
                            <Target className="mt-0.5 h-5 w-5 shrink-0 text-cyan-200" />
                            <p className="text-xs leading-6 text-slate-300">
                              Aqui definimos o que merece prioridade na pesquisa das perguntas e na produção das matérias.
                            </p>
                          </div>
                          <TextField label="Qual produto ou serviço deve ser encontrado primeiro?" value={form.mainOffer} onChange={(value) => update("mainOffer", value)} error={errors.mainOffer} placeholder="Descreva sua principal oferta" />
                          <TextField label="Quem você mais deseja atrair? (opcional)" value={form.targetAudience} onChange={(value) => update("targetAudience", value)} placeholder="Ex.: empresas, famílias, lojistas, indústrias..." />
                          <TextAreaField label="Quais perguntas seus clientes costumam fazer? (opcional)" value={form.priorityQuestions} onChange={(value) => update("priorityQuestions", value)} placeholder="Escreva dúvidas reais que aparecem antes da compra." hint="Essas respostas ajudam a identificar oportunidades de perguntas estratégicas." />
                          <TextAreaField label="O que diferencia sua empresa? (opcional)" value={form.differentials} onChange={(value) => update("differentials", value)} placeholder="Especialidades, método, variedade, atendimento, região..." />
                        </div>
                      )}

                      {step === 3 && (
                        <div className="space-y-5">
                          <div className="mb-5 flex items-start gap-3 rounded-2xl border border-orange-200/15 bg-orange-200/[.05] p-4">
                            <MessageCircle className="mt-0.5 h-5 w-5 shrink-0 text-orange-200" />
                            <p className="text-xs leading-6 text-slate-300">
                              Deixe um contato para receber o retorno e confira o resumo antes de registrar.
                            </p>
                          </div>
                          <div className="grid gap-5 sm:grid-cols-2">
                            <TextField label="Seu nome" value={form.contactName} onChange={(value) => update("contactName", value)} error={errors.contactName} placeholder="Nome e sobrenome" autoComplete="name" />
                            <TextField label="WhatsApp com DDD" value={form.phone} onChange={(value) => update("phone", formatPhone(value))} error={errors.phone} placeholder="(41) 99999-9999" type="tel" autoComplete="tel" />
                          </div>
                          <TextField label="E-mail (opcional)" value={form.email} onChange={(value) => update("email", value)} error={errors.email} placeholder="voce@empresa.com.br" type="email" autoComplete="email" />

                          <div className="rounded-2xl border border-white/10 bg-white/[.035] p-4">
                            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[.16em] text-cyan-100">
                              <Search className="h-4 w-4" />
                              Resumo do briefing
                            </div>
                            <div className="mt-4 grid gap-3 sm:grid-cols-2">
                              <div><span className="block text-[10px] uppercase tracking-wider text-slate-500">Empresa</span><strong className="mt-1 block break-words text-sm text-white">{form.company || "—"}</strong></div>
                              <div><span className="block text-[10px] uppercase tracking-wider text-slate-500">Segmento</span><strong className="mt-1 block break-words text-sm text-white">{form.segment || "—"}</strong></div>
                              <div><span className="block text-[10px] uppercase tracking-wider text-slate-500">Abrangência</span><strong className="mt-1 block break-words text-sm text-white">{form.coverageMode || "—"}</strong></div>
                              <div><span className="block text-[10px] uppercase tracking-wider text-slate-500">Oferta prioritária</span><strong className="mt-1 block break-words text-sm text-white">{form.mainOffer || "—"}</strong></div>
                            </div>
                            <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4">
                              <span className="text-xs text-slate-400">Investimento apresentado</span>
                              <strong className="text-lg font-black text-orange-200">R$ 997,99</strong>
                            </div>
                          </div>

                          <label className="flex items-start gap-3 rounded-xl border border-white/10 bg-white/[.025] p-4 text-xs leading-6 text-slate-300">
                            <input
                              type="checkbox"
                              checked={form.consent}
                              onChange={(event) => update("consent", event.target.checked)}
                              className="mt-1 h-4 w-4 shrink-0 accent-cyan-300"
                            />
                            <span>Autorizo a 0WEB a utilizar estes dados para responder a esta solicitação e dar continuidade ao atendimento.</span>
                          </label>
                          {errors.consent && <span className="block text-xs font-medium text-rose-300">{errors.consent}</span>}
                        </div>
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {errorMessage && (
                    <p role="alert" className="mt-5 rounded-xl border border-rose-200/20 bg-rose-200/[.06] px-4 py-3 text-xs leading-6 text-rose-100">
                      {errorMessage}
                    </p>
                  )}

                  <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6">
                    {step > 0 ? (
                      <button type="button" onClick={previousStep} className={BUTTON_SECONDARY}>
                        <ArrowLeft className="h-4 w-4" />
                        Voltar
                      </button>
                    ) : (
                      <span className="text-xs text-slate-500">Leva poucos minutos para preencher.</span>
                    )}
                    {step < 3 ? (
                      <button type="submit" className={BUTTON_PRIMARY}>
                        Continuar
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    ) : (
                      <button type="submit" disabled={submitting} className={BUTTON_PRIMARY}>
                        {submitting ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <CheckCircle2 className="h-4 w-4" />}
                        {submitting ? "Registrando..." : "Registrar briefing"}
                      </button>
                    )}
                  </div>
                </form>
              </>
            )}
          </div>
        </section>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 px-5 pb-8 text-[11px] text-slate-500 sm:px-8">
        <span>© 0WEB · GEO Intelligence 360°</span>
        <span>Briefing dedicado · R$ 997,99</span>
      </footer>
    </div>
  );
}
