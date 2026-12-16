import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { X, Sparkles, CheckCircle2 } from "lucide-react";
import { PortfolioHostLeadDialog } from "@/components/site/PortfolioHostLeadDialog";
import { subscribeScroll } from "@/lib/scroll-bus";
import { trackEvent, trackConversion } from "@/lib/analytics";
import { isPortfolioPopupQaMode, shouldSuppressPortfolioHostOverlays } from "@/lib/portfolio-preview";
import {
  portfolioSlugFromPath,
  resolvePortfolioUpsellConfig,
} from "@/lib/portfolio-upsell-config";

// v3: sessões marcadas pela pré-visualização embutida da vitrine (que agora
// não exibe nem marca nada) não podem silenciar a visita real.
const STORAGE_KEY = "0web:portfolio-upsell-shown:v3";

/** Tempo de espera antes de rearmar a captação após o funil do cliente fechar. */
const FUNNEL_REARM_MS = 20_000;

type Trigger = "timer" | "scroll" | "fallback" | "widget";

/**
 * Guard de instância única POR PROJETO (rota + componente do cliente).
 *
 * Regra universal: todo `/portfolio/<slug>` exibe exatamente um pop-up de
 * captação da 0WEB. O guard é indexado pelo slug (não por contador global),
 * porque um contador vazava entre navegações e silenciava o pop-up dos
 * projetos seguintes na mesma sessão.
 */
const instanceGuard: { owners: Set<string> } = ((globalThis as Record<string, unknown>)[
  "__0webPortfolioUpsellGuard"
] ??= { owners: new Set<string>() }) as { owners: Set<string> };


/**
 * Pop-up de captação exibido nas páginas de portfólio.
 * Regras de UX:
 *  - dispara UMA única vez por sessão (10s de leitura, 90% de scroll ou
 *    fallback de 25s quando a página não é rolável);
 *  - o container é pointer-events-none: só o card captura cliques, o conteúdo
 *    da página continua clicável no mobile;
 *  - aviso não modal: não rouba foco nem captura Tab; ESC e fechamento disponíveis.
 */
export function PortfolioUpsellPopup({ pageName = "portfolio" }: { pageName?: string }) {
  const [visible, setVisible] = useState(false);
  const [funnelOpen, setFunnelOpen] = useState(false);
  const firedRef = useRef(false);
  const ownerRef = useRef(false);
  const cardRef = useRef<HTMLDivElement | null>(null);
  const lastFocusRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<Trigger>("timer");
  const funnelActiveRef = useRef(false);
  const fireRef = useRef<((trigger: Trigger) => void) | null>(null);
  

  const routePath = typeof window === "undefined" ? "/portfolio" : window.location.pathname;
  const slug = useMemo(() => portfolioSlugFromPath(routePath), [routePath]);
  const baseCfg = useMemo(() => resolvePortfolioUpsellConfig(slug), [slug]);
  const [cfg, setCfg] = useState(baseCfg);
  const [widgetReady, setWidgetReady] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const telemetryRef = useRef({ sampleRate: 1, simulationEnabled: false });
  // Chave por projeto: a casca e a página do cliente compartilham o mesmo
  // estado "já exibido", e cada projeto novo volta a exibir uma vez.
  const storageKey = `${STORAGE_KEY}:${slug || pageName}`;

  // O widget lateral permanece disponível para reabrir a apresentação da 0WEB
  // após o visitante fechar o pop-up; previews embutidos não exibem a camada.
  useEffect(() => {
    if (typeof window === "undefined") return;
    setWidgetReady(!shouldSuppressPortfolioHostOverlays());
  }, []);

  // Evita que a aba lateral da 0WEB cubra o título/CTA da primeira dobra.
  // Ela reaparece assim que o hero do cliente sai da viewport.
  useEffect(() => {
    if (typeof window === "undefined") return;
    setHeroVisible(false);
    const target = document.querySelector("[data-portfolio-hide-floating]");
    if (!target || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setHeroVisible(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(target);
    return () => observer.disconnect();
  }, [slug]);

  useEffect(() => {
    firedRef.current = false;
    setVisible(false);
    setFunnelOpen(false);
  }, [slug]);

  // Override em runtime vindo do painel administrativo (sem deploy).
  useEffect(() => {
    let alive = true;
    setCfg(baseCfg);
    void import("@/lib/popup-config-remote")
      .then(async (m) => {
        const next = await m.fetchPopupConfig(slug);
        if (alive) setCfg(next);
        telemetryRef.current = await m.fetchPopupTelemetry(slug);
      })
      .catch(() => undefined);
    return () => {
      alive = false;
    };
  }, [slug, baseCfg]);

  const trackingBase = useMemo(
    () => ({
      label: "portfolio_upsell",
      location: pageName,
      route: routePath,
      project: slug,
      slug,
      event_category: "engagement" as const,
    }),
    [pageName, routePath, slug],
  );

  /**
   * Envio de evento respeitando amostragem e modo simulação por slug.
   * Em staging a taxa reduz o volume; eventos simulados ficam marcados.
   */
  const track = useCallback((name: string, payload: Record<string, string | number | boolean | undefined>) => {
    const settings = telemetryRef.current;
    if (settings.sampleRate < 1) {
      if (settings.sampleRate <= 0) return;
      if (Math.random() >= settings.sampleRate) return;
    }
    trackEvent(name, settings.simulationEnabled ? { ...payload, simulated: true } : payload);
  }, []);

  // Agendamento depende de valores primitivos: a resposta assíncrona do painel
  // só reinicia a contagem quando REALMENTE muda uma regra de exibição.
  const { enabled } = cfg;
  const { timerMs, fallbackMs, scrollPct, oncePerSession } = cfg.display;

  useEffect(() => {
    if (typeof window === "undefined") return;
    // QA determinístico: ignora somente a cota de sessão e antecipa o gatilho.
    const qaMode = isPortfolioPopupQaMode();
    if (!enabled && !qaMode) return;
    if (shouldSuppressPortfolioHostOverlays() && !qaMode) return;
    // Instância única por projeto: a rota /portfolio/* renderiza o pop-up por
    // padrão e o site do cliente pode renderizá-lo também; só o primeiro assume.
    const ownerKey = slug || pageName;
    if (instanceGuard.owners.has(ownerKey) && !ownerRef.current) return;
    instanceGuard.owners.add(ownerKey);
    ownerRef.current = true;

    const release = () => {
      if (ownerRef.current) {
        instanceGuard.owners.delete(ownerKey);
        ownerRef.current = false;
      }
    };

    let alreadyShown = false;
    try {
      alreadyShown = !qaMode && oncePerSession && sessionStorage.getItem(storageKey) === "1";
    } catch {
      /* noop */
    }
    // Importante: sempre devolver cleanup. Sem isso a posse vazava e os
    // projetos seguintes da mesma sessão ficavam sem pop-up.
    if (alreadyShown) return release;

    const fire = (trigger: Trigger) => {
      if (firedRef.current || funnelActiveRef.current || document.hidden) return;
      // Não interromper edição, cópia manual, menus ou outros diálogos.
      const active = document.activeElement;
      if (active?.matches("input,textarea,select,[contenteditable=true]") ||
          document.querySelector('dialog[open], [role="dialog"][aria-modal="true"], [data-portfolio-funnel-open]')) return;
      const footer = document.querySelector("[data-portfolio-canonical-footer]");
      const footerRect = footer?.getBoundingClientRect();
      if (footerRect && footerRect.top < window.innerHeight && footerRect.bottom > 0) return;
      firedRef.current = true;
      triggerRef.current = trigger;
      try {
        sessionStorage.setItem(storageKey, "1");
      } catch {
        /* noop */
      }
      lastFocusRef.current = (document.activeElement as HTMLElement) ?? null;
      setVisible(true);
      track("popup_view", { ...trackingBase, trigger });
    };
    fireRef.current = fire;

    const t = window.setTimeout(() => fire("timer"), qaMode ? 400 : timerMs);
    // Fallback: páginas curtas (sem scroll possível) ou leitura longa sem rolar.
    const fb = window.setTimeout(() => fire("fallback"), qaMode ? 1200 : fallbackMs);
    const unsub = subscribeScroll((s) => {
      const footer = document.querySelector("[data-portfolio-canonical-footer]");
      const r = footer?.getBoundingClientRect();
      if (r && r.top < window.innerHeight && r.bottom > 0) {
        setVisible(false);
        return;
      }
      if (s.pct >= scrollPct) fire("scroll");
    });

    return () => {
      release();
      fireRef.current = null;
      window.clearTimeout(t);
      window.clearTimeout(fb);
      unsub();
    };
  }, [
    enabled,
    timerMs,
    fallbackMs,
    scrollPct,
    oncePerSession,
    storageKey,
    trackingBase,
    track,
    slug,
    pageName,
  ]);

  // O funil do cliente tem prioridade absoluta sobre a captação da 0WEB.
  // Ao FECHAR o funil, a captação é rearmada após um intervalo — antes ela
  // ficava bloqueada pelo resto da visita, mesmo com o funil já encerrado.
  useEffect(() => {
    if (typeof window === "undefined") return;
    let rearm = 0;
    const onFunnelOpen = () => {
      window.clearTimeout(rearm);
      funnelActiveRef.current = true;
      setVisible(false);
    };
    const onFunnelClose = () => {
      window.clearTimeout(rearm);
      rearm = window.setTimeout(() => {
        funnelActiveRef.current = false;
        if (!firedRef.current) fireRef.current?.("fallback");
      }, FUNNEL_REARM_MS);
    };
    window.addEventListener("0web:portfolio-funnel-open", onFunnelOpen);
    window.addEventListener("0web:portfolio-funnel-close", onFunnelClose);
    return () => {
      window.clearTimeout(rearm);
      window.removeEventListener("0web:portfolio-funnel-open", onFunnelOpen);
      window.removeEventListener("0web:portfolio-funnel-close", onFunnelClose);
    };
  }, []);

  const close = useCallback(
    (reason: "dismiss" | "cta") => {
      setVisible(false);
      if (reason === "dismiss") {
        track("popup_dismiss", { ...trackingBase, trigger: triggerRef.current });
        if (cardRef.current?.contains(document.activeElement)) lastFocusRef.current?.focus?.({ preventScroll: true });
      }
    },
    [trackingBase, track],
  );

  // Aviso não modal: o visitante continua navegando/operando a página.
  // Escape global não interfere em diálogos reais ou em edição de campos.
  useEffect(() => {
    if (!visible) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || document.querySelector('dialog[open], [role="dialog"][aria-modal="true"]')) return;
      if (document.activeElement?.matches("input,textarea,select,[contenteditable=true]")) return;
      close("dismiss");
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [visible, close]);

  // Mede conversão do quiz/funil aberto a partir deste pop-up.
  useEffect(() => {
    if (!funnelOpen || typeof window === "undefined") return;
    const dl = (window.dataLayer = window.dataLayer ?? []);
    const original = dl.push.bind(dl);
    dl.push = ((...args: unknown[]) => {
      for (const a of args) {
        const ev = (a as { event?: string })?.event;
        if (ev === "funnel_complete") {
          trackConversion("popup_funnel_conversion", {
            ...trackingBase,
            trigger: triggerRef.current,
          });
        }
        if (ev === "whatsapp_message_sent" || ev === "whatsapp_redirect") {
          trackConversion("popup_whatsapp_conversion", {
            ...trackingBase,
            trigger: triggerRef.current,
          });
        }
      }
      return original(...(args as never[]));
    }) as typeof dl.push;
    return () => {
      dl.push = original;
    };
  }, [funnelOpen, trackingBase]);

  // Captação estruturada da 0WEB: nome + WhatsApp + cidade gravados como lead
  // com atribuição de origem, e só então o redirect opaco para o WhatsApp.
  const funnelModal = (
    <PortfolioHostLeadDialog
      locale={cfg.locale ?? (slug === "infinito-spa" ? "es-CL" : undefined)}
      open={funnelOpen}
      onClose={() => setFunnelOpen(false)}
      slug={slug}
      businessName={cfg.highlight ?? null}
    />
  );


  if (!visible) {
    return (
      <>
        {funnelModal}
        {widgetReady && enabled && !funnelOpen && !heroVisible ? (
          <button
            type="button"
            data-portfolio-upsell-widget
            data-testid="portfolio-upsell-widget"
            aria-label={cfg.locale === "es-CL" ? "Abrir apresentação 0WEB" : "Reabrir apresentação 0WEB"}
            title={cfg.locale === "es-CL" ? "Abrir apresentação 0WEB" : "Reabrir apresentação 0WEB"}
            onClick={() => {
              firedRef.current = true;
              triggerRef.current = "widget";
              try {
                sessionStorage.setItem(storageKey, "1");
              } catch {
                /* noop */
              }
              lastFocusRef.current = document.activeElement as HTMLElement;
              setVisible(true);
              track("popup_view", { ...trackingBase, trigger: "widget" });
            }}
            className="fixed left-0 top-1/2 z-40 -translate-y-1/2 flex h-[84px] w-6 flex-col items-center justify-center gap-1 rounded-r-lg border border-l-0 border-primary/30 bg-background/95 py-2 text-primary shadow-xl backdrop-blur transition hover:w-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="text-[8px] font-black tracking-[.08em]" style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}>0WEB</span>
          </button>
        ) : null}
      </>
    );
  }

  return (
    <>
      <div className="fixed inset-x-0 bottom-[calc(14rem+env(safe-area-inset-bottom))] sm:bottom-[calc(6rem+env(safe-area-inset-bottom))] z-50 p-3 sm:p-5 pointer-events-none">
        <div
          ref={cardRef}
          data-testid="portfolio-upsell"
          role="dialog"
          aria-modal="false"
          aria-labelledby="portfolio-upsell-title"
          aria-describedby="portfolio-upsell-desc"
          className="pointer-events-auto relative mx-auto max-h-[calc(100dvh-17rem)] sm:max-h-[calc(100dvh-9rem)] w-full max-w-xl overflow-y-auto overscroll-contain rounded-2xl border border-border bg-card/95 backdrop-blur-md shadow-2xl p-4 sm:p-5 motion-safe:animate-in motion-safe:slide-in-from-bottom-6 motion-safe:fade-in motion-safe:duration-300"
        >
          <button
            type="button"
            onClick={() => close("dismiss")}
            aria-label={cfg.locale === "es-CL" ? "Cerrar aviso" : "Fechar aviso"}
            className="absolute right-3 top-3 grid place-items-center w-11 h-11 sm:w-9 sm:h-9 rounded-full bg-muted text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring outline-none transition"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="pr-12">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
              <Sparkles className="w-3.5 h-3.5" /> {cfg.kicker}
            </p>
            <h2 id="portfolio-upsell-title" className="mt-1.5 text-lg sm:text-xl font-bold leading-snug text-foreground">
              {cfg.highlight && cfg.title.includes(cfg.highlight)
                ? (() => {
                    const [before, ...rest] = cfg.title.split(cfg.highlight);
                    return (
                      <>
                        {before}
                        <span className="text-primary">{cfg.highlight}</span>
                        {rest.join(cfg.highlight)}
                      </>
                    );
                  })()
                : cfg.title}
            </h2>
            <p id="portfolio-upsell-desc" className="mt-2 text-sm text-muted-foreground">
              {cfg.description}
            </p>
            <ul className="mt-3 space-y-1.5 text-xs sm:text-sm text-muted-foreground">
              {cfg.bullets.map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 text-primary shrink-0" aria-hidden="true" />
                  {bullet}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                data-testid="portfolio-upsell-cta"
                onClick={() => {
                  track("cta_click", { ...trackingBase, trigger: triggerRef.current });
                  close("cta");
                  setFunnelOpen(true);
                }}
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary text-primary-foreground px-5 py-2.5 text-sm font-semibold shadow-lg hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring outline-none active:scale-95 transition"
              >
                {cfg.ctaLabel}
              </button>
              <button
                type="button"
                onClick={() => close("dismiss")}
                className="inline-flex min-h-11 items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring outline-none transition"
              >
                {cfg.dismissLabel}
              </button>
            </div>
          </div>
        </div>
      </div>

      {funnelModal}
    </>
  );
}
