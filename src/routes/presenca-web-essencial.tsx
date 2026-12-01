import { createFileRoute, Link } from "@tanstack/react-router";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import { useEffect, useState, type CSSProperties } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Cloud,
  Gift,
  Globe,
  Instagram,
  Menu,
  MessageCircle,
  Megaphone,
  Monitor,
  Rocket,
  Settings,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogOverlay,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  PWE_FAQ,
  PWE_MOMENTS,
  PWE_OFFER,
  PWE_PLANS,
  formatPweCurrency,
  type PweMoment,
  type PwePlan,
} from "@/lib/presenca-web-essencial";
import { absUrl, breadcrumbLd, ORG_REF } from "@/lib/seo";

const PAGE_TITLE = "Presença Web Essencial | Site, Hospedagem e Instagram | 0WEB";
const PAGE_DESCRIPTION =
  "Criação ou otimização de site, hospedagem, uma manutenção mensal, quatro postagens no Instagram e " + formatPweCurrency(PWE_OFFER.boostMonthly) + " mensais em impulsionamento. Conheça o Pacote Presença Web Essencial da 0WEB.";
const PAGE_URL = absUrl("/presenca-web-essencial");
const SOCIAL_IMAGE = absUrl("/og-presenca-web-essencial.webp");

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (...args: unknown[]) => void;
  }
}

function trackCampaignEvent(name: string, params: Record<string, string | number> = {}) {
  if (typeof window === "undefined") return;
  try {
    const consent = JSON.parse(localStorage.getItem("0web_consent_v1") || "{}") as {
      analytics_storage?: string;
    };
    if (consent.analytics_storage !== "granted") return;
    window.dataLayer = window.dataLayer ?? [];
    window.dataLayer.push({
      event: name,
      campaign: "presenca-web-essencial",
      ...params,
    });
    if (typeof window.gtag === "function") window.gtag("event", name, params);
  } catch {
    // Métricas são opcionais e nunca interferem na conversão.
  }
}

const BENEFITS = [
  {
    number: "01",
    icon: Monitor,
    title: "Criação ou otimização de site",
    description: "Um endereço digital próprio, estruturado conforme o momento do seu negócio.",
  },
  {
    number: "02",
    icon: Cloud,
    title: "Hospedagem inclusa",
    description: "A hospedagem do site faz parte do pacote.",
  },
  {
    number: "03",
    icon: Settings,
    title: "1 manutenção mensal do site",
    description: "Uma manutenção mensal, com ajustes alinhados ao escopo contratado.",
  },
  {
    number: "04",
    icon: Instagram,
    title: "4 postagens por mês no Instagram",
    description: "Conteúdo para manter sua marca presente e apresentar o que você oferece.",
  },
  {
    number: "05",
    icon: Megaphone,
    title: formatPweCurrency(PWE_OFFER.boostMonthly) + "/mês em impulsionamento pago",
    description: "Verba mensal de impulsionamento incluída no pacote.",
  },
];

const FIT = [
  {
    icon: MessageCircle,
    title: "Você divulga todos os dias no WhatsApp",
    description: "Mas sente que sua divulgação fica presa às conversas e aos grupos.",
  },
  {
    icon: Globe,
    title: "Seu negócio ainda não tem um endereço próprio",
    description: "Ou o site atual já não representa bem o que você oferece.",
  },
  {
    icon: Rocket,
    title: "Você quer organizar sua presença digital",
    description: "Com site, conteúdo e impulsionamento reunidos em um pacote.",
  },
];

const PREVIEWS = {
  servicos: {
    label: "Prestador de serviços",
    title: "Seu trabalho, bem apresentado.",
    description: "Serviços, diferenciais e formas de contato organizados em um só lugar.",
    items: ["Serviços", "Sobre o negócio", "Solicitar atendimento"],
  },
  comercio: {
    label: "Comércio local",
    title: "Sua vitrine sempre acessível.",
    description: "Uma apresentação clara para mostrar produtos, novidades e canais de contato.",
    items: ["Destaques", "Categorias", "Fale com a loja"],
  },
  profissional: {
    label: "Profissional autônomo",
    title: "Uma presença à altura do seu trabalho.",
    description: "Apresente sua atuação, especialidades e informações importantes.",
    items: ["Apresentação", "Especialidades", "Agendar conversa"],
  },
} as const;

type PreviewKey = keyof typeof PREVIEWS;
type UTMState = {
  source: string;
  medium: string;
  campaign: string;
  content: string;
};

export const Route = createFileRoute("/presenca-web-essencial")({
  head: () => ({
    meta: [
      { title: PAGE_TITLE },
      { name: "description", content: PAGE_DESCRIPTION },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: PAGE_TITLE },
      { property: "og:description", content: PAGE_DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { property: "og:site_name", content: "0WEB" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: SOCIAL_IMAGE },
      { property: "og:image:type", content: "image/webp" },
      { property: "og:image:alt", content: "Pacote Presença Web Essencial da 0WEB" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: PAGE_TITLE },
      { name: "twitter:description", content: PAGE_DESCRIPTION },
      { name: "twitter:image", content: SOCIAL_IMAGE },
    ],
    links: [
      { rel: "canonical", href: PAGE_URL },
      { rel: "alternate", hrefLang: "pt-BR", href: PAGE_URL },
      { rel: "alternate", hrefLang: "x-default", href: PAGE_URL },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Service",
              "@id": PAGE_URL + "#service",
              name: "Pacote Presença Web Essencial",
              serviceType: "Criação e otimização de site e presença digital",
              description: PAGE_DESCRIPTION,
              url: PAGE_URL,
              provider: ORG_REF,
              offers: [
                {
                  "@type": "Offer",
                  name: "Plano mensal",
                  price: String(PWE_OFFER.monthly.installment),
                  priceCurrency: "BRL",
                  description: PWE_OFFER.monthly.installments + " pagamentos mensais de " + formatPweCurrency(PWE_OFFER.monthly.installment) + ", total de " + formatPweCurrency(PWE_OFFER.monthly.total) + ".",
                  url: PAGE_URL,
                },
                {
                  "@type": "Offer",
                  name: "Plano anual à vista",
                  price: String(PWE_OFFER.annual.price),
                  priceCurrency: "BRL",
                  description: PWE_OFFER.annual.months + " meses pelo valor de " + PWE_OFFER.annual.paidMonths + " meses, com registro do domínio como brinde.",
                  url: PAGE_URL,
                },
              ],
            },
            {
              "@type": "WebPage",
              "@id": PAGE_URL + "#webpage",
              url: PAGE_URL,
              name: PAGE_TITLE,
              description: PAGE_DESCRIPTION,
              inLanguage: "pt-BR",
              isPartOf: { "@type": "WebSite", name: "0WEB", url: "https://0web.com.br/" },
              mainEntity: { "@id": PAGE_URL + "#service" },
            },
            {
              "@type": "FAQPage",
              "@id": PAGE_URL + "#faq",
              mainEntity: PWE_FAQ.map((item) => ({
                "@type": "Question",
                name: item.q,
                acceptedAnswer: { "@type": "Answer", text: item.a },
              })),
            },
            breadcrumbLd([
              { name: "Início", path: "/" },
              { name: "Serviços", path: "/servicos" },
              { name: "Presença Web Essencial", path: "/presenca-web-essencial" },
            ]),
          ],
        }),
      },
    ],
  }),
  component: PresencaWebEssencialPage,
});

function createPweLeadId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  const bytes = new Uint8Array(16);
  crypto.getRandomValues(bytes);
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

function PresencaWebEssencialPage() {
  const reduceMotion = useReducedMotion();
  const [funnelOpen, setFunnelOpen] = useState(false);
  const [exitOpen, setExitOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [moment, setMoment] = useState<PweMoment | "">("");
  const [plan, setPlan] = useState<PwePlan | "">("");
  const [leadName, setLeadName] = useState("");
  const [leadWhatsapp, setLeadWhatsapp] = useState("");
  const [leadEmail, setLeadEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [leadId, setLeadId] = useState("");
  const [preview, setPreview] = useState<PreviewKey>("servicos");
  const [menuOpen, setMenuOpen] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const [utm, setUtm] = useState<UTMState>({
    source: "",
    medium: "",
    campaign: "presenca-web-essencial",
    content: "",
  });

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    let stored: Record<string, string> = {};
    try {
      stored = JSON.parse(localStorage.getItem("0web_attr_v1") || "{}") as Record<string, string>;
    } catch {
      stored = {};
    }
    setUtm({
      source: params.get("utm_source") || stored.utm_source || "",
      medium: params.get("utm_medium") || stored.utm_medium || "",
      campaign: params.get("utm_campaign") || stored.utm_campaign || "presenca-web-essencial",
      content: params.get("utm_content") || stored.utm_content || "",
    });
  }, []);

  useEffect(() => {
    const update = () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 260;
      setStickyVisible(window.scrollY > 360 && !nearBottom);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  useEffect(() => {
    if (funnelOpen || exitOpen) return;
    try {
      if (localStorage.getItem("0web:pwe:submitted") === "1") return;
      const until = Number(localStorage.getItem("0web:pwe:exit-until") || "0");
      if (until > Date.now()) return;
    } catch {
      // Sem storage disponível, a recuperação de saída permanece desativada.
      return;
    }

    const showExit = () => {
      if (funnelOpen || exitOpen) return;
      try {
        localStorage.setItem("0web:pwe:exit-until", String(Date.now() + 24 * 60 * 60 * 1000));
      } catch {
        return;
      }
      setExitOpen(true);
      trackCampaignEvent("pwe_exit_intent_shown");
    };

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const timer = isFinePointer ? null : window.setTimeout(showExit, 45_000);
    const onMouseOut = (event: MouseEvent) => {
      if (isFinePointer && event.clientY <= 0 && event.relatedTarget === null) showExit();
    };
    document.addEventListener("mouseout", onMouseOut);

    return () => {
      if (timer !== null) window.clearTimeout(timer);
      document.removeEventListener("mouseout", onMouseOut);
    };
  }, [funnelOpen, exitOpen]);

  const openFunnel = (preferredPlan?: PwePlan) => {
    setExitOpen(false);
    setStep(1);
    setMoment("");
    if (preferredPlan) setPlan(preferredPlan);
    else setPlan("");
    setLeadName("");
    setLeadWhatsapp("");
    setLeadEmail("");
    setConsent(false);
    setLeadId(createPweLeadId());
    setFunnelOpen(true);
    setMenuOpen(false);
    trackCampaignEvent("pwe_funnel_open");
  };

  const closeFunnel = (open: boolean) => {
    setFunnelOpen(open);
    if (!open) setStep(1);
  };

  const selectedMoment = PWE_MOMENTS.find((item) => item.value === moment);
  const selectedPlan = PWE_PLANS.find((item) => item.value === plan);
  const previewData = PREVIEWS[preview];

  const buttonPrimary =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-bold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--pwe-navy)]";
  const buttonSecondary =
    "inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pwe-cyan)]";

  return (
    <div
      className="min-h-screen overflow-x-hidden bg-[var(--pwe-navy)] text-white"
      style={
        {
          "--pwe-navy": "#0A1A3A",
          "--pwe-navy-2": "#0F2447",
          "--pwe-cyan": "#00D4FF",
          "--pwe-copper": "#C9A05C",
          "--pwe-muted": "#B8C5D6",
        } as CSSProperties
      }
    >
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[var(--pwe-navy)]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between gap-4 px-5 lg:px-8">
          <Link to="/" aria-label="0WEB — início" className="flex shrink-0 items-center">
            <span className="rounded-xl bg-white px-2 py-1 shadow-lg sm:px-3">
              <img
                src="/0web-logo.png"
                alt="0WEB — Do zero ao digital"
                width={920}
                height={250}
                fetchPriority="high"
                decoding="async"
                className="h-auto w-[142px] sm:w-[178px]"
              />
            </span>
          </Link>

          <nav className="hidden items-center gap-5 text-sm text-[var(--pwe-muted)] md:flex" aria-label="Navegação da campanha">
            <Link to="/servicos" className="transition hover:text-white">Serviços</Link>
            <a href="#beneficios" className="transition hover:text-white">O que inclui</a>
            <a href="#como-funciona" className="transition hover:text-white">Como funciona</a>
            <a href="#planos" className="transition hover:text-white">Planos</a>
            <a href="#duvidas" className="transition hover:text-white">Dúvidas</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => openFunnel()}
              className={buttonPrimary}
              style={{ backgroundColor: "var(--pwe-cyan)", color: "#07162d" }}
            >
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">Falar com a 0WEB</span>
              <span className="sm:hidden">Começar</span>
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 md:hidden"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {menuOpen ? (
            <motion.nav
              initial={reduceMotion ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
              className="border-t border-white/10 bg-[var(--pwe-navy-2)] px-5 py-4 md:hidden"
              aria-label="Menu mobile"
            >
              <div className="mx-auto grid max-w-7xl gap-3 text-sm">
                <a href="#beneficios" onClick={() => setMenuOpen(false)}>O que inclui</a>
                <a href="#como-funciona" onClick={() => setMenuOpen(false)}>Como funciona</a>
                <a href="#planos" onClick={() => setMenuOpen(false)}>Planos</a>
                <a href="#duvidas" onClick={() => setMenuOpen(false)}>Dúvidas</a>
                <Link to="/servicos" onClick={() => setMenuOpen(false)}>Todos os serviços</Link>
                <Link to="/portfolio" onClick={() => setMenuOpen(false)}>Portfólio</Link>
                <Link to="/" onClick={() => setMenuOpen(false)}>Conhecer a 0WEB</Link>
              </div>
            </motion.nav>
          ) : null}
        </AnimatePresence>
      </header>

      <nav aria-label="Breadcrumb" className="border-b border-white/10 bg-[var(--pwe-navy)]/70">
        <div className="mx-auto max-w-7xl px-5 py-3 lg:px-8">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-[var(--pwe-muted)]">
            <li><Link to="/" className="transition hover:text-white">Início</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3 w-3 opacity-60" /></li>
            <li><Link to="/servicos" className="transition hover:text-white">Serviços</Link></li>
            <li aria-hidden="true"><ChevronRight className="h-3 w-3 opacity-60" /></li>
            <li><span aria-current="page" className="font-semibold text-white/90">Presença Web Essencial</span></li>
          </ol>
        </div>
      </nav>

      <main style={{ animation: "none", opacity: 1, transform: "none" }}>
        <section className="relative isolate overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0 -z-10"
            style={{
              background:
                "radial-gradient(circle at 78% 25%, rgba(0,212,255,.16), transparent 34%), radial-gradient(circle at 8% 80%, rgba(201,160,92,.10), transparent 32%), linear-gradient(135deg, #0A1A3A 0%, #0F2447 100%)",
            }}
          />
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-20 pt-16 lg:grid-cols-[1.02fr_.98fr] lg:px-8 lg:pb-28 lg:pt-20">
            <div className="relative z-10">
              <p className="inline-flex items-center gap-2 rounded-full border border-[var(--pwe-copper)]/40 bg-white/5 px-4 py-2 text-[11px] font-bold uppercase tracking-[.18em] text-[var(--pwe-copper)]">
                <Sparkles className="h-4 w-4" />
                Pacote Presença Web Essencial
              </p>
              <h1 className="mt-6 max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-tight sm:text-5xl lg:text-[3.6rem]">
                Divulga todo dia no <span style={{ color: "var(--pwe-cyan)" }}>WhatsApp</span> e ainda não vê retorno?
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--pwe-muted)] sm:text-xl">
                Saia do improviso. Tenha presença digital profissional e um endereço próprio para apresentar seu negócio.
              </p>

              <div className="mt-8 flex flex-wrap items-end gap-5">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[.16em] text-[var(--pwe-muted)]">Pacote de entrada</p>
                  <p className="mt-1 font-display text-4xl font-bold sm:text-5xl" style={{ color: "var(--pwe-cyan)" }}>
                    {formatPweCurrency(PWE_OFFER.monthly.installment)}<span className="ml-1 text-base font-medium text-white/70">/mês</span>
                  </p>
                </div>
                <div className="max-w-xs rounded-2xl border border-[var(--pwe-copper)]/50 bg-[var(--pwe-copper)]/10 px-4 py-3 text-sm text-white">
                  <span className="font-bold" style={{ color: "var(--pwe-copper)" }}>🎁 No anual à vista:</span>
                  <br />
                  pague {PWE_OFFER.annual.paidMonths} meses, utilize {PWE_OFFER.annual.months} e ganhe o registro do domínio.
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  data-testid="pwe-open-funnel"
                  onClick={() => openFunnel()}
                  className={buttonPrimary}
                  style={{ backgroundColor: "var(--pwe-cyan)", color: "#07162d" }}
                >
                  Quero minha presença digital <ArrowRight className="h-4 w-4" />
                </button>
                <a href="#beneficios" className={buttonSecondary}>Ver o que está incluso</a>
              </div>
              <p className="mt-4 text-xs text-[var(--pwe-muted)]">
                Atendimento começa com uma conversa rápida. Você conhece o escopo antes de contratar.
              </p>
            </div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: "easeOut" }}
              className="relative mx-auto w-full max-w-[590px]"
            >
              <div className="absolute -inset-8 rounded-full bg-cyan-400/10 blur-3xl" aria-hidden="true" />
              <div className="relative rounded-[2rem] border border-white/15 bg-slate-950/80 p-3 shadow-[0_28px_90px_rgba(0,0,0,.38)]">
                <div className="flex items-center gap-2 rounded-t-2xl bg-slate-900 px-4 py-3">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  <span className="ml-3 rounded-full bg-white/10 px-4 py-1 text-[10px] text-white/55">seunegocio.com.br</span>
                </div>
                <div className="relative overflow-hidden rounded-b-xl bg-slate-50 p-5 text-slate-900 sm:p-7">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display text-sm font-bold sm:text-base">Sua marca</span>
                    <span className="rounded-full bg-slate-200 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-600">Site ilustrativo</span>
                  </div>
                  <div className="mt-5 rounded-2xl p-5 text-white sm:p-7" style={{ background: "linear-gradient(120deg,#0A1A3A,#13577b)" }}>
                    <p className="text-[9px] font-bold uppercase tracking-[.2em] text-cyan-200">Bem-vindo ao seu espaço digital</p>
                    <p className="mt-3 max-w-xs font-display text-xl font-bold leading-tight sm:text-2xl">Apresente seu negócio com clareza.</p>
                    <div className="mt-4 inline-flex rounded-full px-3 py-2 text-[9px] font-bold text-slate-950" style={{ backgroundColor: "#00D4FF" }}>Conheça os serviços</div>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {["Serviços", "Diferenciais", "Contato"].map((item) => (
                      <div key={item} className="rounded-xl border border-slate-200 bg-white p-3 text-center text-[9px] font-semibold text-slate-600 sm:text-[10px]">
                        <div className="mx-auto mb-2 h-6 w-6 rounded-lg bg-cyan-100" />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mx-auto h-3 w-[72%] rounded-b-2xl bg-gradient-to-b from-slate-500 to-slate-800" />
              </div>

              <div className="absolute -bottom-7 -right-1 w-[31%] rounded-[1.7rem] border-[5px] border-slate-950 bg-slate-950 p-1.5 shadow-2xl sm:-right-5">
                <div className="overflow-hidden rounded-[1.2rem] bg-slate-100 p-2 text-slate-900">
                  <div className="mx-auto mb-3 h-1 w-9 rounded-full bg-slate-300" />
                  <div className="flex gap-1.5">
                    {[0, 1, 2].map((item) => (
                      <div key={item} className="h-5 w-5 rounded-full border-2 border-cyan-500 bg-white" />
                    ))}
                  </div>
                  <div className="mt-3 h-14 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-700" />
                  <div className="mt-2 h-2 w-4/5 rounded bg-slate-300" />
                  <div className="mt-1 h-2 w-3/5 rounded bg-slate-200" />
                  <div className="mt-3 grid grid-cols-2 gap-1.5">
                    <div className="h-9 rounded-md bg-white" />
                    <div className="h-9 rounded-md bg-white" />
                  </div>
                </div>
              </div>
              <p className="mt-10 text-center text-[10px] uppercase tracking-[.16em] text-[var(--pwe-muted)]">
                Exemplo ilustrativo · seu projeto será único
              </p>
            </motion.div>
          </div>

          <div className="border-y border-white/10 bg-black/10">
            <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-5 py-5 text-xs text-[var(--pwe-muted)] sm:grid-cols-4 lg:px-8">
              <div className="flex items-center gap-2"><Monitor className="h-4 w-4" style={{ color: "var(--pwe-cyan)" }} /> Site próprio</div>
              <div className="flex items-center gap-2"><Cloud className="h-4 w-4" style={{ color: "var(--pwe-cyan)" }} /> Hospedagem</div>
              <div className="flex items-center gap-2"><Instagram className="h-4 w-4" style={{ color: "var(--pwe-cyan)" }} /> Conteúdo mensal</div>
              <div className="flex items-center gap-2"><Megaphone className="h-4 w-4" style={{ color: "var(--pwe-cyan)" }} /> Impulsionamento</div>
            </div>
          </div>
        </section>

        <section className="scroll-mt-24 bg-white py-20 text-slate-950">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: "#0a7895" }}>O cenário de quem empreende</p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Seu negócio merece mais do que uma divulgação que desaparece no grupo.
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
                WhatsApp e redes sociais ajudam a conversar com o público. Um site acrescenta um endereço próprio para apresentar sua empresa, seus serviços e como entrar em contato.
              </p>
            </div>
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {FIT.map((item, index) => (
                <motion.article
                  key={item.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:border-cyan-300 hover:shadow-xl"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-slate-950 text-cyan-300">
                    <item.icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="beneficios" className="scroll-mt-24 py-20">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 lg:grid-cols-[.78fr_1.22fr] lg:px-8">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: "var(--pwe-copper)" }}>O que está incluso</p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">
                Uma base digital para sua marca aparecer melhor.
              </h2>
              <p className="mt-5 leading-relaxed text-[var(--pwe-muted)]">
                O pacote reúne os elementos essenciais para organizar sua presença digital, sem transformar a contratação em um projeto complexo.
              </p>
              <button
                type="button"
                onClick={() => openFunnel()}
                className={buttonPrimary + " mt-7"}
                style={{ backgroundColor: "var(--pwe-cyan)", color: "#07162d" }}
              >
                Conversar sobre meu negócio <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="divide-y divide-white/10 border-y border-white/10">
              {BENEFITS.map((item, index) => (
                <motion.div
                  key={item.number}
                  initial={reduceMotion ? false : { opacity: 0, x: 16 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className="grid gap-4 py-6 sm:grid-cols-[52px_1fr_auto] sm:items-center"
                >
                  <span className="font-display text-sm font-bold" style={{ color: "var(--pwe-copper)" }}>{item.number}</span>
                  <div>
                    <h3 className="flex items-center gap-2 font-display text-lg font-bold sm:text-xl">
                      <item.icon className="h-5 w-5 shrink-0" style={{ color: "var(--pwe-cyan)" }} />
                      {item.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--pwe-muted)]">{item.description}</p>
                  </div>
                  <CheckCircle2 className="hidden h-5 w-5 sm:block" style={{ color: "var(--pwe-cyan)" }} />
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        <section className="overflow-hidden bg-[var(--pwe-navy-2)] py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 lg:grid-cols-[.82fr_1.18fr] lg:px-8">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: "var(--pwe-copper)" }}>Visualize possibilidades</p>
              <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-4xl">Como poderia ser a presença digital do seu negócio?</h2>
              <p className="mt-4 leading-relaxed text-[var(--pwe-muted)]">
                A estrutura e a apresentação são definidas conforme seu segmento. Veja exemplos ilustrativos de caminhos possíveis.
              </p>
              <div className="mt-7 flex flex-wrap gap-2">
                {Object.entries(PREVIEWS).map(([key, item]) => (
                  <button
                    key={key}
                    type="button"
                    aria-pressed={preview === key}
                    onClick={() => setPreview(key as PreviewKey)}
                    className={preview === key
                      ? "rounded-full px-4 py-2 text-sm font-bold text-slate-950"
                      : "rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-white/75 transition hover:bg-white/10"}
                    style={preview === key ? { backgroundColor: "var(--pwe-cyan)" } : undefined}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
              <p className="mt-5 text-xs text-[var(--pwe-muted)]">Demonstração conceitual. Não representa um site de cliente publicado.</p>
            </div>

            <div className="relative">
              <div className="absolute -inset-5 rounded-[2rem] bg-cyan-400/10 blur-2xl" aria-hidden="true" />
              <AnimatePresence mode="wait">
                <motion.div
                  key={preview}
                  initial={reduceMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="relative overflow-hidden rounded-[1.8rem] border border-white/15 bg-slate-100 p-4 text-slate-950 shadow-2xl sm:p-7"
                >
                  <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                    <span className="font-display font-bold">Sua marca</span>
                    <span className="rounded-full bg-slate-200 px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-slate-600">Exemplo</span>
                  </div>
                  <div className="mt-5 rounded-2xl p-6 text-white sm:p-8" style={{ background: "linear-gradient(130deg,#0A1A3A,#176d88)" }}>
                    <p className="text-[10px] font-bold uppercase tracking-[.2em] text-cyan-200">{previewData.label}</p>
                    <h3 className="mt-3 max-w-md font-display text-2xl font-bold sm:text-3xl">{previewData.title}</h3>
                    <p className="mt-3 max-w-md text-sm leading-relaxed text-white/75">{previewData.description}</p>
                    <div className="mt-5 inline-flex rounded-full px-4 py-2 text-xs font-bold text-slate-950" style={{ backgroundColor: "#00D4FF" }}>Conheça mais</div>
                  </div>
                  <div className="mt-4 grid gap-3 sm:grid-cols-3">
                    {previewData.items.map((item) => (
                      <div key={item} className="rounded-xl border border-slate-200 bg-white p-4">
                        <div className="h-7 w-7 rounded-lg bg-cyan-100" />
                        <p className="mt-3 text-xs font-bold">{item}</p>
                        <div className="mt-2 h-1.5 w-4/5 rounded bg-slate-200" />
                        <div className="mt-1 h-1.5 w-3/5 rounded bg-slate-100" />
                      </div>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        <section id="como-funciona" className="scroll-mt-24 bg-white py-20 text-slate-950">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: "#0a7895" }}>Um começo simples</p>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Você explica. A 0WEB organiza o próximo passo.</h2>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-3">
              {[
                { number: "01", icon: MessageCircle, title: "Conte seu momento", text: "Responda três etapas rápidas para explicar como está sua presença digital e o que procura." },
                { number: "02", icon: ShieldCheck, title: "Alinhamos o escopo", text: "A equipe conversa com você e confirma o que será criado ou otimizado e as condições do pacote." },
                { number: "03", icon: Rocket, title: "Organize sua presença", text: "Com o escopo alinhado, o trabalho segue para site, hospedagem, conteúdo e impulsionamento previstos." },
              ].map((item, index) => (
                <motion.article
                  key={item.number}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="relative border-t-2 border-slate-200 pt-6"
                >
                  <span className="font-display text-sm font-bold" style={{ color: "#0a7895" }}>{item.number}</span>
                  <item.icon className="mt-5 h-7 w-7" style={{ color: "#0a7895" }} />
                  <h3 className="mt-4 font-display text-xl font-bold">{item.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{item.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="planos" className="scroll-mt-24 py-20">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: "var(--pwe-copper)" }}>Investimento transparente</p>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Escolha como começar.</h2>
              <p className="mt-4 text-[var(--pwe-muted)]">A mesma estrutura do pacote, com duas formas de pagamento.</p>
            </div>

            <div className="mx-auto mt-12 grid max-w-5xl gap-5 lg:grid-cols-2">
              <article className="rounded-[1.8rem] border border-white/15 bg-white/[.04] p-7 sm:p-9">
                <p className="text-xs font-bold uppercase tracking-[.16em] text-[var(--pwe-muted)]">Plano mensal</p>
                <p className="mt-5 font-display text-4xl font-bold">{formatPweCurrency(PWE_OFFER.monthly.installment)}<span className="ml-1 text-base font-medium text-white/65">/mês</span></p>
                <p className="mt-2 text-sm text-[var(--pwe-muted)]">{PWE_OFFER.monthly.installments} pagamentos mensais</p>
                <div className="mt-6 rounded-xl bg-white/5 p-4">
                  <p className="text-xs text-[var(--pwe-muted)]">Total em {PWE_OFFER.monthly.installments} meses</p>
                  <p className="mt-1 text-xl font-bold">{formatPweCurrency(PWE_OFFER.monthly.total)}</p>
                </div>
                <ul className="mt-6 space-y-3 text-sm text-white/85">
                  <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" style={{ color: "var(--pwe-cyan)" }} /> Site e hospedagem inclusos</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" style={{ color: "var(--pwe-cyan)" }} /> Uma manutenção mensal</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" style={{ color: "var(--pwe-cyan)" }} /> Quatro postagens por mês</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" style={{ color: "var(--pwe-cyan)" }} /> {formatPweCurrency(PWE_OFFER.boostMonthly)}/mês em impulsionamento</li>
                </ul>
                <button
                  type="button"
                  onClick={() => openFunnel("mensal")}
                  className={buttonSecondary + " mt-8 w-full"}
                >
                  Quero o plano mensal <ArrowRight className="h-4 w-4" />
                </button>
              </article>

              <article className="relative overflow-hidden rounded-[1.8rem] border-2 p-7 shadow-[0_0_45px_rgba(201,160,92,.12)] sm:p-9" style={{ borderColor: "var(--pwe-copper)", background: "linear-gradient(145deg,rgba(201,160,92,.14),rgba(255,255,255,.035) 55%)" }}>
                <div className="absolute right-0 top-0 rounded-bl-2xl px-4 py-2 text-xs font-black uppercase tracking-wider text-slate-950" style={{ backgroundColor: "var(--pwe-copper)" }}>
                  Mais econômico
                </div>
                <p className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs font-bold uppercase tracking-wider" style={{ color: "var(--pwe-copper)", borderColor: "rgba(201,160,92,.5)" }}>
                  <Gift className="h-4 w-4" /> Brinde anual
                </p>
                <p className="mt-5 font-display text-4xl font-bold">{formatPweCurrency(PWE_OFFER.annual.price)}</p>
                <p className="mt-2 text-sm text-[var(--pwe-muted)]">Pagamento anual à vista · {PWE_OFFER.annual.months} meses</p>
                <div className="mt-6 rounded-xl p-4 text-slate-950" style={{ backgroundColor: "var(--pwe-copper)" }}>
                  <p className="text-xs font-bold uppercase tracking-wider">Pague o equivalente a {PWE_OFFER.annual.paidMonths} meses</p>
                  <p className="mt-1 text-lg font-black">Utilize {PWE_OFFER.annual.months} meses + domínio como brinde</p>
                </div>
                <p className="mt-5 text-sm text-white/80">
                  Economia de <strong className="text-white">{formatPweCurrency(PWE_OFFER.annual.savings)}</strong> em relação aos {PWE_OFFER.monthly.installments} pagamentos mensais.
                </p>
                <ul className="mt-5 space-y-3 text-sm text-white/85">
                  <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" style={{ color: "var(--pwe-cyan)" }} /> Os mesmos benefícios do pacote</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" style={{ color: "var(--pwe-cyan)" }} /> Registro do domínio como brinde</li>
                  <li className="flex gap-2"><Check className="h-4 w-4 shrink-0" style={{ color: "var(--pwe-cyan)" }} /> {PWE_OFFER.annual.months} meses de pacote</li>
                </ul>
                <button
                  type="button"
                  onClick={() => openFunnel("anual")}
                  className={buttonPrimary + " mt-8 w-full"}
                  style={{ backgroundColor: "var(--pwe-cyan)", color: "#07162d" }}
                >
                  Quero o anual à vista <ArrowRight className="h-4 w-4" />
                </button>
              </article>
            </div>

            <div className="mx-auto mt-6 flex max-w-5xl items-start gap-3 rounded-2xl border border-[var(--pwe-copper)]/35 bg-[var(--pwe-copper)]/10 p-5 text-sm text-white/85">
              <Gift className="mt-0.5 h-5 w-5 shrink-0" style={{ color: "var(--pwe-copper)" }} />
              <p><strong style={{ color: "var(--pwe-copper)" }}>Brinde no anual à vista:</strong> o registro do domínio está incluído. Titularidade e condições de renovação são confirmadas na proposta.</p>
            </div>
            <p className="mt-8 text-center text-sm text-[var(--pwe-muted)]">
              Prefere conhecer a empresa antes de escolher?{" "}
              <Link to="/" className="font-semibold underline decoration-[var(--pwe-copper)] underline-offset-4 transition hover:text-white">
                Conheça a 0WEB <ArrowRight className="inline h-3.5 w-3.5" />
              </Link>
            </p>
          </div>
        </section>

        <section id="duvidas" className="scroll-mt-24 bg-white py-20 text-slate-950">
          <div className="mx-auto max-w-4xl px-5 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: "#0a7895" }}>Dúvidas frequentes</p>
              <h2 className="mt-4 font-display text-3xl font-bold sm:text-4xl">Antes de começar, vale esclarecer.</h2>
            </div>
            <div className="mt-9 divide-y divide-slate-200 border-y border-slate-200">
              {PWE_FAQ.map((item) => (
                <details key={item.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                    {item.q}
                    <ChevronDown className="h-4 w-4 shrink-0 transition group-open:rotate-180" />
                  </summary>
                  <p className="mt-3 max-w-3xl pr-8 text-sm leading-relaxed text-slate-600">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden py-20">
          <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 50% 0%,rgba(0,212,255,.18),transparent 48%),linear-gradient(135deg,#0F2447,#0A1A3A)" }} />
          <div className="relative mx-auto max-w-4xl px-5 text-center lg:px-8">
            <p className="text-xs font-bold uppercase tracking-[.18em]" style={{ color: "var(--pwe-copper)" }}>Seu próximo passo começa aqui</p>
            <h2 className="mt-4 font-display text-3xl font-bold leading-tight sm:text-5xl">
              Pare de depender só dos grupos. Construa sua presença digital.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-[var(--pwe-muted)]">
              Conte como está seu negócio. A equipe da 0WEB conversa com você sobre o pacote e o escopo adequado.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => openFunnel()}
                className={buttonPrimary}
                style={{ backgroundColor: "var(--pwe-cyan)", color: "#07162d" }}
              >
                Falar com a 0WEB agora <MessageCircle className="h-4 w-4" />
              </button>
              <Link to="/" className={buttonSecondary}>Conhecer a 0WEB <Globe className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>

        <section className="border-y border-white/10 bg-white/[.035] py-12" aria-labelledby="related-services-title">
          <div className="mx-auto max-w-7xl px-5 lg:px-8">
            <div className="mb-6 max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[.16em]" style={{ color: "var(--pwe-copper)" }}>Continue explorando</p>
              <h2 id="related-services-title" className="mt-2 font-display text-2xl font-bold">Serviços que podem complementar sua presença digital</h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--pwe-muted)]">Conheça outras frentes da 0WEB e escolha o que faz sentido para o momento do seu negócio.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {[
                { slug: "criacao-de-sites", name: "Criação de Sites", description: "Estruture um site profissional para sua empresa." },
                { slug: "landing-pages", name: "Landing Pages", description: "Apresente ofertas e campanhas em páginas focadas." },
                { slug: "seo", name: "SEO", description: "Melhore a descoberta orgânica da sua empresa." },
                { slug: "marketing-digital", name: "Marketing Digital", description: "Conecte canais e ações em uma estratégia integrada." },
                { slug: "gestao-redes-sociais", name: "Gestão de Redes Sociais", description: "Organize conteúdo e presença nas redes sociais." },
                { slug: "automacao-com-ia", name: "Automação com IA", description: "Simplifique etapas de atendimento e operação." },
                { slug: "presenca-digital", name: "Presença Digital", description: "Amplie o posicionamento digital da sua marca." },
              ].map((service) => (
                <Link
                  key={service.slug}
                  to="/servicos/$slug"
                  params={{ slug: service.slug }}
                  className="group rounded-2xl border border-white/10 bg-white/[.025] p-5 transition hover:-translate-y-0.5 hover:border-[var(--pwe-cyan)]/50 hover:bg-white/[.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--pwe-cyan)]"
                >
                  <span className="block font-semibold text-white">{service.name}</span>
                  <span className="mt-2 block text-xs leading-relaxed text-[var(--pwe-muted)]">{service.description}</span>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs font-semibold" style={{ color: "var(--pwe-cyan)" }}>
                    Conhecer serviço <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link to="/servicos" className={buttonSecondary}>Ver todos os serviços <ArrowRight className="h-4 w-4" /></Link>
              <Link to="/portfolio" className={buttonSecondary}>Ver projetos publicados <ArrowRight className="h-4 w-4" /></Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-slate-950 py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:grid-cols-[1fr_auto] sm:items-end lg:px-8">
          <div>
            <Link to="/" aria-label="0WEB — início" className="inline-flex">
              <span className="rounded-xl bg-white px-3 py-1.5 shadow-lg"><img src="/0web-logo.png" alt="0WEB — Do zero ao digital" width={920} height={250} className="h-auto w-[160px]" loading="lazy" decoding="async" /></span>
            </Link>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--pwe-muted)]">
              Sites · Marketing · IA & Automação · SaaS
            </p>
            <p className="mt-2 text-xs text-white/45">© 2026 0WEB. Todos os direitos reservados.</p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-3 text-sm text-[var(--pwe-muted)]" aria-label="Links institucionais">
            <Link to="/" className="hover:text-white">Início</Link>
            <Link to="/servicos" className="hover:text-white">Serviços</Link>
            <Link to="/portfolio" className="hover:text-white">Portfólio</Link>
            <Link to="/servicos/presenca-digital" className="hover:text-white">Presença Digital</Link>
            <Link to="/politica-privacidade" className="hover:text-white">Privacidade</Link>
            <Link to="/termos" className="hover:text-white">Termos</Link>
          </nav>
        </div>
      </footer>

      {stickyVisible ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-[var(--pwe-navy)]/95 p-3 pb-[calc(.75rem+env(safe-area-inset-bottom))] shadow-2xl backdrop-blur-xl md:hidden">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
            <div>
              <p className="text-[10px] uppercase tracking-wider text-[var(--pwe-muted)]">Pacote essencial</p>
              <p className="font-display text-lg font-bold" style={{ color: "var(--pwe-cyan)" }}>{formatPweCurrency(PWE_OFFER.monthly.installment)}/mês</p>
            </div>
            <button
              type="button"
              onClick={() => openFunnel()}
              className="inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-sm font-bold text-slate-950"
              style={{ backgroundColor: "var(--pwe-cyan)" }}
            >
              Começar <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : null}

      <Dialog open={funnelOpen} onOpenChange={closeFunnel}>
        <DialogContent
          data-testid="pwe-dialog"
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

              <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10" role="progressbar" aria-label="Progresso do formulário" aria-valuemin={0} aria-valuemax={100} aria-valuenow={step * 33.333}>
                <div className="h-full rounded-full transition-all duration-300" style={{ width: step === 1 ? "33.333%" : step === 2 ? "66.666%" : "100%", backgroundColor: "var(--pwe-cyan)" }} />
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
    </div>
  );
}
