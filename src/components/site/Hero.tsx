import { motion } from "motion/react";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { useEffect, useRef } from "react";
import { trackConversion, trackEvent } from "@/lib/analytics";
import { useWaFunnel } from "@/components/site/WaFunnelModal";
import heroDashboard from "@/assets/hero-dashboard.webp";
import { MotionParallax } from "@/components/motion";

const stats = [
  { label: "Sites e landing pages", value: "Web" },
  { label: "Busca orgânica", value: "SEO" },
  { label: "Mídia e campanhas", value: "Ads" },
  { label: "Processos inteligentes", value: "IA" },
];

// Título e CTA unificados: uma única promessa, um único caminho (funil).
const HERO_COPY = {
  headline: "Tecnologia para organizar sua presença digital",
  accent: "e conectar seu negócio.",
  sub: "Sites, páginas de serviço, SEO, mídia e automações. Definimos o escopo a partir do seu objetivo e apresentamos entregáveis, prazo e investimento antes da contratação.",
} as const;

const PRIMARY_CTA_LABEL = "Pedir meu orçamento";

export function Hero() {
  const copy = HERO_COPY;
  const primaryCtaLabel = PRIMARY_CTA_LABEL;
  const { open: openFunnel } = useWaFunnel();
  const sectionViewedRef = useRef(false);

  // Evento único quando a seção logo abaixo do hero entra na viewport.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const target =
      document.getElementById("servicos-destaque") ||
      document.getElementById("problemas") ||
      document.querySelector("main section:nth-of-type(2)");
    if (!target) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting && !sectionViewedRef.current) {
            sectionViewedRef.current = true;
            trackEvent("section_view", {
              section: target.id || "next_after_hero",
              location: "post_hero",
              route: window.location.pathname,
            });
            io.disconnect();
            break;
          }
        }
      },
      { threshold: 0.35 },
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const handlePrimaryCtaClick = () => {
    const route = typeof window !== "undefined" ? window.location.pathname : "ssr";
    trackConversion("contact_cta_click", { location: "hero" });
    trackEvent("cta_click", {
      label: "pedir_orcamento",
      cta_text: primaryCtaLabel,
      location: "hero",
      route,
    });
    openFunnel("hero");
  };


  return (
    <section id="inicio" className="relative pt-28 lg:pt-32 pb-24 bg-hero overflow-hidden">
      <div className="absolute inset-0 bg-mesh opacity-60 pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

      <div className="relative mx-auto max-w-7xl px-5 lg:px-8 grid lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-foreground mb-6"
          >
            <Sparkles className="w-3.5 h-3.5 text-accent" aria-hidden="true" />
            Tecnologia que gera crescimento
          </motion.div>

          <motion.h1
            
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] tracking-tight"
          >
            {copy.headline} <span className="text-gradient">{copy.accent}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 text-lg text-muted-foreground max-w-2xl"
          >
            {copy.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 flex flex-col items-start gap-3"
          >
            <button
              type="button"
              onClick={handlePrimaryCtaClick}
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground font-semibold px-7 py-4 shadow-glow-primary hover:opacity-95 transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background min-h-12"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>{primaryCtaLabel}</span>
              <ArrowRight
                className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                aria-hidden="true"
              />
            </button>
            <p className="text-sm text-muted-foreground">
              Você recebe uma proposta com escopo, prazo e investimento antes de decidir.
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + i * 0.05 }}
              >
                <div className="text-2xl lg:text-3xl font-bold font-display tabular-nums tracking-tight">{s.value}</div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-5 relative"
        >
          <MotionParallax speed={18} className="relative">
            <div className="absolute -inset-8 bg-gradient-primary opacity-25 blur-3xl rounded-full pointer-events-none" />
            <picture>
              <img
                src={heroDashboard}
                alt="Composição ilustrativa de uma interface digital da 0WEB, sem representar métricas de clientes"
                width={1280}
                height={960}
                fetchPriority="high"
                decoding="async"
                sizes="(min-width: 1024px) 480px, 100vw"
                className="relative w-full h-auto rounded-3xl shadow-elegant border border-border/40"
              />
            </picture>

          </MotionParallax>
        </motion.div>
      </div>
    </section>
  );
}
