import { useEffect, useId, useRef, useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";
import { trackEvent } from "@/lib/analytics";
import { buildPortfolioSharePayload } from "@/lib/portfolio-share";
import { copyPortfolioText, nativePortfolioShare } from "@/lib/portfolio-share-actions";
import { usePortfolioRuntime } from "@/components/portfolio/PortfolioRuntimeContext";

type SharePosition = "top-right" | "top-left" | "bottom-right";
type SurfaceVariant = "light" | "dark";
type Placement = "floating" | "inline";
const POSITION: Record<SharePosition, string> = {
  "top-right": "right-4 top-20",
  "top-left": "left-4 top-20",
  "bottom-right": "right-4 bottom-20",
};
const VARIANT: Record<SurfaceVariant, string> = {
  light: "border-slate-200 bg-white/95 text-slate-700 hover:border-blue-300 hover:text-blue-700",
  dark: "border-white/20 bg-black/70 text-white hover:border-white/50 hover:text-white",
};

export function PortfolioShareButton({
  position = "top-right", variant = "light", label = "Copiar divulgação",
  slug, siteName, placement = "floating", className = "", shareClassName = "", locale,
}: {
  position?: SharePosition; variant?: SurfaceVariant; label?: string;
  slug?: string; siteName?: string; placement?: Placement; className?: string; shareClassName?: string; locale?: "es-CL";
} = {}) {
  // SSR renders the controls, but they cannot perform clipboard/share until mounted.
  const [ready, setReady] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState<"promotion" | "link" | null>(null);
  const [manual, setManual] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const textarea = useRef<HTMLTextAreaElement>(null);
  const timer = useRef<number | undefined>(undefined);
  const busy = useRef(false);
  const titleId = useId();
  const spanish = locale === "es-CL";
  const runtime = usePortfolioRuntime();
  const name = siteName ?? (spanish ? "este proyecto" : "este projeto");

  useEffect(() => { setReady(true); }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  useEffect(() => {
    if (manual === null) return;
    dialog.current?.showModal();
    textarea.current?.focus();
    textarea.current?.select();
  }, [manual]);

  const execute = async (action: "promotion" | "share") => {
    if (!ready || busy.current) return;
    const override = runtime?.slug === slug ? runtime?.shareCopy : undefined;
    const payload = buildPortfolioSharePayload(slug ?? "portfolio", siteName, override, window.location.search);
    if (!payload) {
      setFeedback(spanish ? "Enlace no disponible" : "Link indisponível");
      return;
    }
    busy.current = true;
    try {
      let method = "clipboard";
      if (action === "share") {
        const result = await nativePortfolioShare({ title: siteName, text: payload.text, url: payload.url });
        if (result === "cancelled") return; // cancellation is intentional, never copy silently
        if (result === "shared") {
          trackEvent("portfolio_share_click", { portfolio_slug: slug ?? "unknown", page_type: "portfolio_client", method: "native" });
          setFeedback(spanish ? "Compartido" : "Compartilhado");
          return;
        }
        method = "link_clipboard";
      }
      const value = action === "promotion" ? payload.promotion : payload.url;
      if (await copyPortfolioText(value)) {
        const kind = action === "promotion" ? "promotion" : "link";
        setCopied(kind);
        setFeedback(kind === "promotion" ? (spanish ? "Propuesta copiada" : "Divulgação copiada") : (spanish ? "Enlace copiado" : "Link copiado"));
        window.clearTimeout(timer.current);
        timer.current = window.setTimeout(() => { setCopied(null); setFeedback(""); }, 2200);
        trackEvent("portfolio_share_click", { portfolio_slug: slug ?? "unknown", page_type: "portfolio_client", method });
      } else {
        setManual(value);
        setFeedback(spanish ? "Copie manualmente el texto" : "Copie o texto manualmente");
      }
    } finally {
      busy.current = false;
    }
  };

  const placementClass = placement === "floating" ? `fixed z-40 ${POSITION[position]}` : "";
  const base = `inline-flex min-h-11 items-center justify-center gap-2 rounded-full border px-3 py-2 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary motion-safe:transition-colors disabled:cursor-wait ${VARIANT[variant]}`;
  const shareLabel = spanish ? "Compartir enlace" : "Compartilhar link";
  return (
    <div data-portfolio-share-controls className={`inline-flex max-w-[calc(100vw-2rem)] flex-wrap items-center gap-1.5 ${placementClass}`}>
      <button type="button" disabled={!ready} onClick={() => void execute("promotion")}
        aria-label={spanish ? `Copiar propuesta de ${name}` : `Copiar divulgação de ${name}`}
        className={`${base} ${placement === "floating" ? "shadow-lg" : ""} ${className}`}>
        {copied === "promotion" ? <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
        {copied === "promotion" ? (spanish ? "Propuesta copiada" : "Divulgação copiada") : label}
      </button>
      <button type="button" disabled={!ready} onClick={() => void execute("share")}
        aria-label={`${shareLabel}: ${name}`} title={shareLabel}
        className={`${base} min-w-11 ${placement === "floating" ? "shadow-lg" : ""} ${shareClassName}`}>
        {copied === "link" ? <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" /> : <Share2 className="h-4 w-4" aria-hidden="true" />}
        {copied === "link" ? (spanish ? "Enlace copiado" : "Link copiado") : <span className="sr-only">{shareLabel}</span>}
      </button>
      <span role="status" className="sr-only">{feedback}</span>
      <dialog ref={dialog} onClose={() => setManual(null)} aria-labelledby={titleId}
        className="m-auto w-[calc(100%-2rem)] max-w-lg rounded-2xl border border-slate-200 bg-white p-5 text-slate-900 shadow-xl backdrop:bg-black/50">
        <h2 id={titleId} className="text-lg font-semibold">{spanish ? "Copia manual" : "Cópia manual"}</h2>
        <p className="mt-2 text-sm">{spanish ? "Selecciona y copia el texto." : "A cópia automática não está disponível. Selecione e copie o texto abaixo."}</p>
        <textarea ref={textarea} readOnly rows={6} value={manual ?? ""} aria-label={spanish ? "Texto para copiar" : "Texto para copiar"}
          className="mt-3 w-full rounded-lg border border-slate-300 p-3 text-sm" />
        <button type="button" onClick={() => dialog.current?.close()} className="mt-3 min-h-11 rounded-lg border px-4 text-sm font-semibold focus-visible:ring-2 focus-visible:ring-primary">
          {spanish ? "Cerrar" : "Fechar"}
        </button>
      </dialog>
    </div>
  );
}
