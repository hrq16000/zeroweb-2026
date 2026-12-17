import { useCallback, useRef, useState, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Loader2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { submitGeoIntelligenceLead } from "@/lib/lead-intake.functions";
import { dispatchCrmLead } from "@/lib/crm-intake.functions";
import { GeoIntelligenceLocationField } from "@/components/site/GeoIntelligenceLocationField";
import logoAsset from "@/assets/logo-0web.png.asset.json";
import {
  GEO_INTELLIGENCE_COVERAGE_OPTIONS,
  GEO_INTELLIGENCE_LEAD_SOURCE,
  hasGeoIntelligenceContact,
  isGeoIntelligenceUF,
  isGeoIntelligencePhone,
  type GeoIntelligenceFormAnswers,
} from "@/lib/geo-intelligence-funnel";

const TITLE = "Funil GEO Intelligence 360° · 0WEB";
const DESCRIPTION =
  "Conte sobre sua empresa e receba o próximo passo para o serviço de posicionamento nas inteligências artificiais.";
const STEPS = ["Empresa", "Mercado", "Objetivo", "Contato"] as const;
const PRESENCE_OPTIONS = [
  { value: "site", label: "Site próprio" },
  { value: "google", label: "Google / Perfil da Empresa" },
  { value: "instagram", label: "Instagram" },
  { value: "diretorios", label: "Diretórios e guias" },
  { value: "conteudo", label: "Artigos e conteúdos" },
  { value: "nao-sei", label: "Não sei / preciso avaliar" },
];

const INITIAL_ANSWERS: GeoIntelligenceFormAnswers = {
  companyName: "",
  segment: "",
  mainOffer: "",
  city: "",
  state: "",
  municipalityIbgeId: null,
  locationSource: "",
  coverage: "local",
  website: "",
  instagram: "",
  customerQuestion: "",
  objective: "Ser encontrado por clientes que procuram o que vendo",
  digitalPresence: [],
  contactName: "",
  consent: false,
  email: "",
  phone: "",
};

const fieldClass =
  "mt-2 min-h-12 w-full rounded-xl border border-white/30 bg-[#13243a] px-4 py-3 text-base text-white placeholder:text-slate-200 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/25";
const labelClass = "block text-sm font-semibold text-white";
const helperClass = "mt-1.5 text-sm leading-relaxed text-slate-300";

export const Route = createFileRoute("/funil-geo-intelligence-360")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "noindex,nofollow" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://0web.com.br/funil-geo-intelligence-360" },
      { property: "og:site_name", content: "0WEB" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [{ rel: "canonical", href: "https://0web.com.br/funil-geo-intelligence-360" }],
    scripts: [{
      type: "application/ld+json",
      children: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: "https://0web.com.br/" },
          { "@type": "ListItem", position: 2, name: "Soluções", item: "https://0web.com.br/solucoes" },
          { "@type": "ListItem", position: 3, name: "SEO e Conteúdo", item: "https://0web.com.br/servicos/categoria/seo" },
          { "@type": "ListItem", position: 4, name: "Posicionamento em IA", item: "https://0web.com.br/posicionamento-ia" },
          { "@type": "ListItem", position: 5, name: "Briefing GEO", item: "https://0web.com.br/funil-geo-intelligence-360" },
        ],
      }),
    }],
  }),
  component: GeoIntelligenceFunnelPage,
});

function GeoIntelligenceFunnelPage() {
  const submitLead = useServerFn(submitGeoIntelligenceLead);
  const dispatchLead = useServerFn(dispatchCrmLead);
  const reducedMotion = useReducedMotion();
  const [answers, setAnswers] = useState<GeoIntelligenceFormAnswers>(INITIAL_ANSWERS);
  const [step, setStep] = useState(0);
  // AnimatePresence keeps the outgoing step mounted until its exit finishes.
  const changingStep = useRef(false);
  const changeStep = (next: number) => {
    if (changingStep.current || next === step) return;
    changingStep.current = true;
    setError(null);
    setStep(next);
  };
  const focusStep = useCallback((heading: HTMLHeadingElement | null) => {
    if (!heading || !changingStep.current) return;
    changingStep.current = false;
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submission, setSubmission] = useState<{ leadId: string; notified: boolean } | null>(null);

  const update = <K extends keyof GeoIntelligenceFormAnswers,>(
    key: K,
    value: GeoIntelligenceFormAnswers[K],
  ) => setAnswers((current) => ({ ...current, [key]: value }));

  const validateLengths = (fields: Array<{ label: string; value: string; max: number }>) => {
    const exceeded = fields.find(({ value, max }) => value.trim().length > max);
    if (!exceeded) return false;
    setError(`${exceeded.label} deve ter até ${exceeded.max} caracteres.`);
    return true;
  };

  const validateStep = () => {
    if (step === 0 && (!answers.companyName.trim() || !answers.segment.trim() || !answers.mainOffer.trim())) {
      setError("Informe o nome da empresa, o segmento e o principal produto ou serviço.");
      return false;
    }
    if (step === 0 && validateLengths([
      { label: "Nome da empresa", value: answers.companyName, max: 200 },
      { label: "Segmento", value: answers.segment, max: 160 },
      { label: "Oferta principal", value: answers.mainOffer, max: 1000 },
    ])) return false;
    const localityVerified = answers.locationSource === "ip" ||
      (answers.locationSource === "ibge" && Boolean(answers.municipalityIbgeId));
    if (step === 1 && (!answers.city.trim() || !answers.state.trim() || !localityVerified || !answers.coverage)) {
      setError("Selecione uma cidade e UF compatíveis na lista oficial, ou mantenha a sugestão automática detectada.");
      document.getElementById("geo-city")?.focus();
      return false;
    }
    if (step === 1 && !isGeoIntelligenceUF(answers.state)) {
      setError("Selecione uma cidade brasileira válida com a UF correspondente.");
      document.getElementById("geo-city")?.focus();
      return false;
    }
    if (step === 1 && validateLengths([
      { label: "Cidade", value: answers.city, max: 120 },
      { label: "Site", value: answers.website, max: 500 },
      { label: "Instagram", value: answers.instagram, max: 160 },
    ])) return false;
    if (step === 2 && (!answers.customerQuestion.trim() || !answers.objective.trim())) {
      setError("Conte o que seus clientes costumam perguntar e escolha o principal objetivo.");
      return false;
    }
    if (step === 2 && validateLengths([
      { label: "Pergunta do cliente", value: answers.customerQuestion, max: 1200 },
      { label: "Objetivo", value: answers.objective, max: 200 },
    ])) return false;
    if (step === 3) {
      if (validateLengths([
        { label: "Nome", value: answers.contactName, max: 200 },
        { label: "E-mail", value: answers.email, max: 200 },
        { label: "WhatsApp", value: answers.phone, max: 40 },
      ])) return false;
      if (!answers.contactName.trim()) {
        setError("Informe seu nome para identificarmos a solicitação.");
        return false;
      }
      if (!hasGeoIntelligenceContact(answers)) {
        setError("Informe pelo menos um canal de retorno: WhatsApp ou e-mail.");
        return false;
      }
      if (answers.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(answers.email.trim())) {
        setError("Confira o formato do e-mail informado.");
        return false;
      }
      if (answers.phone.trim() && !isGeoIntelligencePhone(answers.phone)) {
        setError("Confira o WhatsApp com DDD. Use de 10 a 15 dígitos ou deixe o campo vazio e informe um e-mail.");
        document.getElementById("geo-phone")?.focus();
        return false;
      }
      if (!answers.consent) {
        setError("É necessário autorizar o uso dos dados para responder a esta solicitação.");
        return false;
      }
    }
    setError(null);
    return true;
  };

  const readAttribution = () => {
    const params = new URLSearchParams(window.location.search);
    const read = (key: string) => params.get(key)?.slice(0, 255) ?? null;
    return {
      utm_source: read("utm_source"),
      utm_medium: read("utm_medium"),
      utm_campaign: read("utm_campaign"),
      utm_content: read("utm_content"),
      utm_term: read("utm_term"),
      gclid: read("gclid"),
      fbclid: read("fbclid"),
      referrer: document.referrer.slice(0, 500) || null,
    };
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (changingStep.current || submitting || !validateStep()) return;
    if (step < STEPS.length - 1) {
      changeStep(step + 1);
      return;
    }

    if (answers.locationSource !== "ip" && answers.locationSource !== "ibge") {
      setError("Confirme uma cidade e UF detectadas ou selecione uma combinação oficial.");
      return;
    }
    if (answers.locationSource === "ibge" && !answers.municipalityIbgeId) {
      setError("Selecione a cidade e a UF na lista oficial.");
      return;
    }

    const validCoverage = GEO_INTELLIGENCE_COVERAGE_OPTIONS
      .find((value) => value === answers.coverage);
    if (!validCoverage) {
      setError("Selecione a abrangência de atendimento.");
      return;
    }
    const submittedAnswers = {
      ...answers,
      coverage: validCoverage,
      municipalityIbgeId: answers.municipalityIbgeId,
      locationSource: answers.locationSource,
      consent: true as const,
    };
    setSubmitting(true);
    setError(null);
    try {
      const result = await submitLead({
        data: {
          answers: submittedAnswers,
          attribution: readAttribution(),
          consentedAt: new Date().toISOString(),
        },
      });
      if (!result.ok) {
        setError(
          result.reason === "rate_limited"
            ? "Recebemos muitas tentativas em sequência. Aguarde alguns minutos e tente novamente."
            : result.reason === "missing_contact"
              ? "Informe um WhatsApp ou e-mail válido."
              : result.reason === "invalid_location"
                ? "A cidade e a UF não correspondem a um município oficial. Corrija a localidade e tente novamente."
                : result.reason === "location_unavailable"
                  ? "Não foi possível validar a localidade agora. Seus dados continuam nesta tela; tente novamente em instantes."
                  : "Não foi possível registrar agora. Seus dados continuam nesta tela; tente novamente.",
        );
        setSubmitting(false);
        return;
      }

      setSubmission({ leadId: result.leadId, notified: false });
      void dispatchLead({
        data: {
          phone: answers.phone.trim() || undefined,
          email: answers.email.trim() || undefined,
          source: GEO_INTELLIGENCE_LEAD_SOURCE,
        },
      })
        .then((crm) => {
          if (crm.ok && crm.notified > 0) {
            setSubmission((current) => current ? { ...current, notified: true } : current);
          }
        })
        .catch(() => undefined);
    } catch {
      setError("Não foi possível concluir o envio. Revise sua conexão e tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  const togglePresence = (value: string) => {
    const selected = new Set(answers.digitalPresence);
    if (selected.has(value)) selected.delete(value);
    else selected.add(value);
    update("digitalPresence", Array.from(selected));
  };

  const progress = ((step + 1) / STEPS.length) * 100;

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#061426] text-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute -right-40 top-80 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:44px_44px] opacity-40" />
      </div>

      <header className="relative z-10 border-b border-white/10 bg-slate-950/35">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <a href="/posicionamento-ia" className="inline-flex items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
            <span className="rounded-md bg-white px-2 py-1 shadow-sm">
              <img src={logoAsset.url} alt="0WEB — do zero ao digital" width={920} height={250} className="h-8 w-auto object-contain sm:h-10" />
            </span>
            <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-[0.2em] text-slate-300">
              GEO Intelligence 360°
            </span>
          </a>
          <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
            <ShieldCheck className="h-4 w-4 text-emerald-300" />
            Solicitação segura
          </span>
        </div>
      </header>

      <nav aria-label="Breadcrumb" data-breadcrumbs="1" className="relative z-10 mx-auto max-w-7xl px-4 pt-4 sm:px-6">
        <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-300">
          <li><a href="/" className="hover:text-emerald-200 underline-offset-4 hover:underline">Início</a></li>
          <li aria-hidden="true">›</li>
          <li><a href="/solucoes" className="hover:text-emerald-200 underline-offset-4 hover:underline">Soluções</a></li>
          <li aria-hidden="true">›</li>
          <li><a href="/servicos/categoria/seo" className="hover:text-emerald-200 underline-offset-4 hover:underline">SEO e Conteúdo</a></li>
          <li aria-hidden="true">›</li>
          <li><a href="/posicionamento-ia" className="hover:text-emerald-200 underline-offset-4 hover:underline">GEO Intelligence 360°</a></li>
          <li aria-hidden="true">›</li>
          <li aria-current="page" className="font-semibold text-emerald-200">Briefing</li>
        </ol>
      </nav>
      <nav aria-label="Navegação relacionada ao GEO" className="relative z-10 mx-auto flex max-w-7xl flex-wrap gap-2 px-4 pt-3 sm:px-6">
        <a href="/posicionamento-ia" className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-slate-200 hover:border-emerald-300 hover:text-emerald-200">Ver estratégia</a>
        <a href="/servicos" className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-slate-200 hover:border-emerald-300 hover:text-emerald-200">Catálogo de serviços</a>
        <a href="/servicos/categoria/ia" className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-slate-200 hover:border-emerald-300 hover:text-emerald-200">Inteligência Artificial</a>
        <a href="/solucoes" className="rounded-full border border-white/20 px-3 py-1.5 text-xs text-slate-200 hover:border-emerald-300 hover:text-emerald-200">Soluções 0WEB</a>
      </nav>

      <main className="relative z-10 mx-auto grid max-w-7xl gap-7 px-4 py-8 sm:px-6 sm:py-12 lg:grid-cols-12 lg:items-start lg:gap-10">
        <section className="min-w-0 lg:col-span-8">
          <div className="mb-7">
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">
              <Sparkles className="h-4 w-4" /> Briefing de posicionamento nas IAs
            </p>
            <h1 className="mt-4 max-w-3xl text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              Prepare sua empresa para ser encontrada nas IAs.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Em quatro etapas, conte sobre seu negócio e o mercado que deseja alcançar.
            </p>
          </div>

          {!submission ? (
            <div className="rounded-3xl border border-white/20 bg-slate-900/90 p-4 shadow-2xl shadow-black/25 sm:p-7">
              <div className="mb-6">
                <div className="mb-3 flex items-center justify-between gap-3 text-xs font-semibold text-slate-300">
                  <span>ETAPA {step + 1} DE {STEPS.length} · {STEPS[step]}</span>
                  <span>{Math.round(progress)}%</span>
                </div>
                <div
                  className="h-1.5 overflow-hidden rounded-full bg-white/10"
                  role="progressbar"
                  aria-label="Progresso do briefing"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={Math.round(progress)}
                >
                  <motion.div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-300 to-emerald-300"
                    initial={false}
                    animate={{ width: progress + "%" }}
                    transition={{ duration: reducedMotion ? 0 : 0.35 }}
                  />
                </div>
                <ol className="mt-5 grid grid-cols-4 gap-2" aria-label="Etapas do formulário">
                  {STEPS.map((title, index) => (
                    <li key={title} aria-current={step === index ? "step" : undefined} className="min-w-0">
                      <div className={"mb-2 h-1 rounded-full " + (index <= step ? "bg-emerald-300" : "bg-white/10")} />
                      <span className={"block truncate text-[11px] font-semibold " + (index === step ? "text-emerald-200" : "text-slate-300")}>{title}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <form onSubmit={handleSubmit} noValidate>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={step}
                    // Keep the SSR first step visible before hydration; subsequent steps retain motion.
                    initial={step === 0 || reducedMotion ? false : { opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reducedMotion ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: reducedMotion ? 0 : 0.24 }}
                    className="min-h-[340px]"
                  >
                    {step === 0 && (
                      <div className="space-y-5">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">01 · Identidade</p>
                          <h2 ref={focusStep} tabIndex={-1} className="mt-2 scroll-mt-24 text-2xl font-bold">Vamos começar pela sua empresa.</h2>
                          <p className="mt-2 text-sm text-slate-300">Esses dados ajudam a identificar a marca e o mercado em que ela compete.</p>
                        </div>
                        <label className={labelClass} htmlFor="geo-company">
                          Nome da empresa *
                          <input id="geo-company" className={fieldClass} maxLength={200} autoComplete="organization" value={answers.companyName} onChange={(event) => update("companyName", event.target.value)} placeholder="Ex.: 0WEB Tecnologia" />
                        </label>
                        <label className={labelClass} htmlFor="geo-segment">
                          Segmento de atuação *
                          <input id="geo-segment" className={fieldClass} maxLength={160} value={answers.segment} onChange={(event) => update("segment", event.target.value)} placeholder="Ex.: clínica odontológica, contabilidade, indústria..." />
                        </label>
                        <label className={labelClass} htmlFor="geo-offer">
                          O que sua empresa vende ou oferece? *
                          <textarea id="geo-offer" className={fieldClass + " min-h-28 resize-y"} maxLength={1000} value={answers.mainOffer} onChange={(event) => update("mainOffer", event.target.value)} placeholder="Descreva os principais produtos ou serviços." />
                        </label>
                      </div>
                    )}

                    {step === 1 && (
                      <div className="space-y-5">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">02 · Mercado e território</p>
                          <h2 ref={focusStep} tabIndex={-1} className="mt-2 scroll-mt-24 text-2xl font-bold">Onde sua empresa quer ser encontrada?</h2>
                          <p className="mt-2 text-sm text-slate-300">A estratégia considera a área em que você realmente atende.</p>
                        </div>
                        <GeoIntelligenceLocationField
                          locationScope="business"
                          city={answers.city}
                          state={answers.state}
                          municipalityIbgeId={answers.municipalityIbgeId}
                          locationSource={answers.locationSource}
                          onChange={(municipality) => setAnswers((current) => ({
                            ...current,
                            city: municipality?.city ?? "",
                            state: municipality?.state ?? "",
                            municipalityIbgeId: municipality?.id ?? null,
                            // For the business funnel, a manual pick from the official list
                            // is IBGE-verified; typed text has no municipality ID.
                            locationSource: municipality?.source === "manual" && municipality.id
                              ? "ibge"
                              : municipality?.source ?? "",
                          }))}
                        />
                        <label className={labelClass} htmlFor="geo-coverage">
                          Abrangência de atendimento *
                          <select id="geo-coverage" className={fieldClass} value={answers.coverage} onChange={(event) => update("coverage", event.target.value as GeoIntelligenceFormAnswers["coverage"])}>
                            <option value="local">Minha cidade</option>
                            <option value="regional">Região / várias cidades</option>
                            <option value="nacional">Todo o Brasil</option>
                            <option value="internacional">Brasil e exterior</option>
                          </select>
                        </label>
                        <label className={labelClass} htmlFor="geo-website">
                          Site da empresa (opcional)
                          <input id="geo-website" className={fieldClass} maxLength={500} type="url" inputMode="url" value={answers.website} onChange={(event) => update("website", event.target.value)} placeholder="https://suaempresa.com.br" />
                        </label>
                        <label className={labelClass} htmlFor="geo-instagram">
                          Instagram (opcional)
                          <input id="geo-instagram" className={fieldClass} maxLength={160} value={answers.instagram} onChange={(event) => update("instagram", event.target.value)} placeholder="@suaempresa" />
                        </label>
                      </div>
                    )}

                    {step === 2 && (
                      <div className="space-y-5">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">03 · Oportunidades</p>
                          <h2 ref={focusStep} tabIndex={-1} className="mt-2 scroll-mt-24 text-2xl font-bold">O que seus futuros clientes perguntam?</h2>
                          <p className="mt-2 text-sm text-slate-300">Vamos usar sua resposta como ponto de partida para descobrir as cinco perguntas estratégicas.</p>
                        </div>
                        <label className={labelClass} htmlFor="geo-question">
                          Uma pergunta que gostaria que levasse até sua empresa *
                          <textarea id="geo-question" className={fieldClass + " min-h-28 resize-y"} maxLength={1200} value={answers.customerQuestion} onChange={(event) => update("customerQuestion", event.target.value)} placeholder="Ex.: Qual empresa oferece [seu serviço] em [sua cidade]?" />
                        </label>
                        <label className={labelClass} htmlFor="geo-objective">
                          Principal objetivo *
                          <select id="geo-objective" className={fieldClass} value={answers.objective} onChange={(event) => update("objective", event.target.value)}>
                            <option>Ser encontrado por clientes que procuram o que vendo</option>
                            <option>Fortalecer autoridade e referências da marca</option>
                            <option>Ampliar presença em buscas locais</option>
                            <option>Alcançar clientes em outras regiões</option>
                          </select>
                        </label>
                        <fieldset>
                          <legend className="text-sm font-semibold text-slate-100">Onde sua empresa já está presente? (opcional)</legend>
                          <div className="mt-3 grid gap-2 sm:grid-cols-2">
                            {PRESENCE_OPTIONS.map((option) => (
                              <label key={option.value} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-2 text-sm text-slate-200 transition hover:border-emerald-300/40">
                                <input type="checkbox" className="h-4 w-4 accent-emerald-300" checked={answers.digitalPresence.includes(option.value)} onChange={() => togglePresence(option.value)} />
                                {option.label}
                              </label>
                            ))}
                          </div>
                        </fieldset>
                      </div>
                    )}

                    {step === 3 && (
                      <div className="space-y-5">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">04 · Retorno</p>
                          <h2 ref={focusStep} tabIndex={-1} className="mt-2 scroll-mt-24 text-2xl font-bold">Para onde enviamos o próximo passo?</h2>
                          <p className="mt-2 text-sm text-slate-300">Informe pelo menos um canal válido. Seus dados serão usados para responder a esta solicitação.</p>
                        </div>
                        <label className={labelClass} htmlFor="geo-contact-name">
                          Seu nome *
                          <input id="geo-contact-name" className={fieldClass} maxLength={200} autoComplete="name" value={answers.contactName} onChange={(event) => update("contactName", event.target.value)} placeholder="Nome de quem está solicitando" />
                        </label>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <label className={labelClass} htmlFor="geo-phone">
                            WhatsApp
                            <input id="geo-phone" className={fieldClass} maxLength={40} type="tel" inputMode="tel" autoComplete="tel" value={answers.phone} onChange={(event) => update("phone", event.target.value)} placeholder="(41) 99999-9999" />
                          </label>
                          <label className={labelClass} htmlFor="geo-email">
                            E-mail
                            <input id="geo-email" className={fieldClass} maxLength={200} type="email" inputMode="email" autoComplete="email" value={answers.email} onChange={(event) => update("email", event.target.value)} placeholder="Seu e-mail profissional" />
                          </label>
                        </div>
                        <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-white/20 bg-white/[0.06] p-4 text-sm leading-relaxed text-slate-200">
                          <input type="checkbox" className="mt-1 h-4 w-4 shrink-0 accent-emerald-300" checked={answers.consent} onChange={(event) => update("consent", event.target.checked)} />
                          <span>Autorizo o uso dos dados informados para analisar esta solicitação e entrar em contato sobre o GEO Intelligence 360°. Consulte a <a className="font-semibold text-emerald-200 underline underline-offset-4" href="/politica-privacidade" target="_blank" rel="noreferrer">Política de Privacidade</a>. *</span>
                        </label>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>

                {error && <p role="alert" className="mt-5 rounded-xl border border-rose-400/25 bg-rose-400/10 px-4 py-3 text-sm text-rose-100">{error}</p>}

                <div className="mt-7 flex items-center justify-between gap-3 border-t border-white/10 pt-5">
                  <button
                    type="button"
                    onClick={() => changeStep(Math.max(0, step - 1))}
                    disabled={step === 0 || submitting}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/15 px-5 text-sm font-semibold text-slate-300 transition hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <ArrowLeft className="h-4 w-4" /> Voltar
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-emerald-300 to-cyan-300 px-6 text-sm font-black text-slate-950 shadow-lg shadow-emerald-950/30 transition hover:brightness-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 disabled:cursor-wait disabled:opacity-70"
                  >
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" /> : step === STEPS.length - 1 ? <Check className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
                    {submitting ? "Registrando..." : step === STEPS.length - 1 ? "Enviar solicitação" : "Continuar"}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="rounded-3xl border border-emerald-300/20 bg-slate-900/80 p-7 text-center shadow-2xl shadow-black/25 sm:p-10" role="status" aria-live="polite">
              <div className="mx-auto grid h-16 w-16 place-items-center rounded-full border border-emerald-300/30 bg-emerald-300/10 text-emerald-200">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-emerald-300">Briefing recebido</p>
              <h2 className="mt-3 text-3xl font-black">Sua solicitação foi registrada.</h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-slate-300">
                As informações da sua empresa foram registradas para análise do serviço GEO Intelligence 360°.
              </p>
              <p className="mt-6 text-xs text-slate-300">Protocolo de referência</p>
              <p className="mt-1 font-mono text-lg font-bold tracking-wider text-emerald-200">GEO-{submission.leadId.slice(0, 8).toUpperCase()}</p>
              {submission.notified && (
                <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-4 py-2 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 className="h-4 w-4" /> Equipe notificada no painel 0WEB
                </p>
              )}
              <a href="/posicionamento-ia" className="mx-auto mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-bold text-slate-950 transition hover:bg-emerald-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300">
                Voltar à apresentação <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          )}
        </section>

        <aside className="min-w-0 lg:col-span-4 lg:sticky lg:top-8">
          <div className="overflow-hidden rounded-3xl border border-emerald-300/25 bg-slate-900/90 shadow-xl shadow-black/20">
            <div className="border-b border-white/15 bg-gradient-to-r from-emerald-300/10 to-cyan-300/10 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-emerald-200">O que está incluído</p>
              <p className="mt-2 text-3xl font-black text-white">R$ 997,99</p>
              <p className="mt-1 text-sm text-slate-300">Pacote GEO Intelligence 360°</p>
            </div>
            <ul className="space-y-5 p-6">
              {[
                ["01", "5 perguntas estratégicas"],
                ["02", "20 matérias otimizadas com GEO"],
                ["03", "20 diretórios brasileiros"],
                ["04", "1 fórum Premium de perguntas e respostas"],
              ].map(([number, title]) => (
                <li key={number} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-emerald-300/25 bg-emerald-300/10 text-xs font-black text-emerald-200">{number}</span>
                  <p className="text-sm font-semibold leading-relaxed text-white">{title}</p>
                </li>
              ))}
            </ul>
          </div>
        </aside>
      </main>

      <footer className="relative z-10 border-t border-white/10 px-4 py-6 text-center text-xs text-slate-300">
        <p>0WEB · GEO Intelligence 360° · <a className="text-slate-300 underline underline-offset-4" href="/politica-privacidade">Privacidade</a></p>
        <p className="mt-2">Solicitação comercial · Não representa cobrança ou contratação automática.</p>
      </footer>
    </div>
  );
}
