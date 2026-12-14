import { useCallback, useEffect, useRef, useState } from "react";
import { Loader2, X } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { submitPortfolioHostLead } from "@/lib/portfolio-host-leads.functions";
import { GeoIntelligenceLocationField, type GeoIntelligenceLocationSelection } from "@/components/site/GeoIntelligenceLocationField";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";
import { getGeoForLead } from "@/lib/geo-location";
import { readClientAttribution } from "@/lib/portfolio-host-leads";
import { trackEvent, trackConversion } from "@/lib/analytics";

/**
 * Formulário de captação da 0WEB aberto pelo pop-up comercial do portfólio.
 *
 * Coleta apenas nome, WhatsApp e cidade. Nada é enviado para GA4/Pixel além
 * de slug e estado do envio — nenhum dado pessoal sai para analytics.
 * O número da 0WEB não existe neste bundle: o destino vem do redirect opaco
 * `/r/whatsapp/:token` devolvido pelo servidor.
 */
export function PortfolioHostLeadDialog({
  open,
  locale,
  onClose,
  slug,
  businessName,
  sessionId,
  visitorId,
}: {
  open: boolean;
  onClose: () => void;
  slug: string | null;
  businessName?: string | null;
  sessionId?: string | null;
  visitorId?: string | null;
  locale?: "es-CL";
}) {
  const spanish = locale === "es-CL";
  const { location: visitorLocation, status: visitorLocationStatus } = useGeoLocation();
  const submit = useServerFn(submitPortfolioHostLead);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [location, setLocation] = useState<GeoIntelligenceLocationSelection | null>(null);
  const [company, setCompany] = useState(""); // honeypot
  const [status, setStatus] = useState<"idle" | "sending" | "error">("idle");
  const [error, setError] = useState<string | null>(null);
  const startedAtRef = useRef<number>(Date.now());
  const cityEditedRef = useRef(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  // Lock de scroll: com o painel de proposta aberto a página de trás não pode
  // rolar, para o lead em andamento não ser interrompido.
  useEffect(() => {
    if (!open || typeof document === "undefined") return;
    const body = document.body;
    const previousOverflow = body.style.overflow;
    const previousPadding = body.style.paddingRight;
    const scrollbar = window.innerWidth - document.documentElement.clientWidth;
    body.style.overflow = "hidden";
    if (scrollbar > 0) body.style.paddingRight = `${scrollbar}px`;
    return () => {
      body.style.overflow = previousOverflow;
      body.style.paddingRight = previousPadding;
    };
  }, [open]);

  useEffect(() => {
    if (!open) {
      setCity("");
      setLocation(null);
      cityEditedRef.current = false;
      return;
    }
    cityEditedRef.current = false;
    startedAtRef.current = Date.now();
    setStatus("idle");
    setError(null);
    trackEvent("host_lead_form_open", { slug: slug ?? "", event_category: "engagement" });
    const first = cardRef.current?.querySelector<HTMLInputElement>("input");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey, true);
    return () => document.removeEventListener("keydown", onKey, true);
  }, [open, onClose, slug]);

  useEffect(() => {
    if (!open || !spanish || cityEditedRef.current || visitorLocationStatus !== "resolved") return;
    if (visitorLocation) {
      setCity(visitorLocation.city);
      return;
    }
    let active = true;
    void getGeoForLead().then((geo) => {
      if (!active || cityEditedRef.current || !geo?.city) return;
      const country = (geo.country ?? "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      if (country && country !== "brazil" && country !== "brasil") setCity(geo.city);
    });
    return () => { active = false; };
  }, [open, spanish, visitorLocation, visitorLocationStatus]);

  const handleSubmit = useCallback(
    async (e: React.FormEvent) => {
      e.preventDefault();
      if (status === "sending") return;
      const submittedCity = spanish ? city.trim() : location?.city ?? "";
      if (!name.trim() || !submittedCity || (!spanish && (!location?.id || !location.state))) {
        setStatus("error");
        setError(spanish
          ? "Completa tu nombre y ciudad."
          : "Informe seu nome e selecione um município e UF válidos.");
        return;
      }
      setStatus("sending");
      setError(null);
      try {
        const res = await submit({
          data: {
            name,
            phone,
            city: submittedCity,
            state: spanish ? undefined : location?.state,
            municipalityIbgeId: spanish ? undefined : location?.id ?? undefined,
            company,
            startedAt: startedAtRef.current,
            attribution: {
              ...readClientAttribution(),
              portfolioSlug: slug ?? undefined,
              portfolioBusinessName: businessName ?? undefined,
              sessionId: sessionId ?? null,
              visitorId: visitorId ?? null,
            },
          },
        });

        if (!res.ok) {
          setStatus("error");
          setError(
            res.reason === "invalid_phone"
              ? (spanish ? "Revisa el WhatsApp e incluye el código de país." : "Confira o WhatsApp informado com o DDD completo.")
              : res.reason === "invalid_location"
                ? "Selecione um município e UF válidos."
                : res.reason === "location_unavailable"
                  ? "O catálogo municipal está temporariamente indisponível. Tente novamente."
                  : res.reason === "rate_limited"
                    ? (spanish ? "Has enviado varias solicitudes. Inténtalo nuevamente en unos minutos." : "Muitos envios seguidos. Tente novamente em alguns minutos.")
                    : (spanish ? "No fue posible enviar ahora. Inténtalo nuevamente." : "Não foi possível enviar agora. Tente novamente."),
          );
          return;
        }

        trackConversion("host_lead_submit", { slug: slug ?? "", event_category: "conversion" });
        if (res.redirectPath) {
          trackConversion("host_lead_whatsapp_redirect", { slug: slug ?? "" });
          window.location.assign(res.redirectPath);
        } else {
          onClose();
        }
      } catch {
        setStatus("error");
        setError("Não foi possível enviar agora. Tente novamente.");
      }
    },
    [status, submit, name, phone, city, location, company, slug, businessName, sessionId, visitorId, onClose, spanish],
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] grid place-items-center bg-background/80 backdrop-blur-sm p-4">
      <div
        ref={cardRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="host-lead-title"
        data-testid="portfolio-host-lead-dialog"
        className="relative w-full max-w-md rounded-2xl border border-border bg-card p-5 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={spanish ? "Cerrar formulario" : "Fechar formulário"}
          className="absolute right-3 top-3 grid place-items-center w-10 h-10 rounded-full bg-muted text-muted-foreground hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring outline-none"
        >
          <X className="w-4 h-4" />
        </button>

        <h2 id="host-lead-title" className="pr-10 text-lg font-bold text-foreground">
          {spanish ? "¿Te gustaría una presencia digital así para tu negocio?" : "Quer um site assim para o seu negócio?"}
        </h2>
        <p className="mt-1 text-sm text-muted-foreground">
          {spanish ? "Déjanos tus datos y 0WEB continuará la conversación por WhatsApp." : "Deixe seu contato e a 0WEB continua a conversa no WhatsApp."}
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3" noValidate>
          <label className="block text-sm">
            <span className="text-foreground font-medium">{spanish ? "Nombre" : "Nome"}</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              minLength={2}
              maxLength={120}
              autoComplete="name"
              className="mt-1 w-full min-h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          <label className="block text-sm">
            <span className="text-foreground font-medium">WhatsApp</span>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              inputMode="tel"
              maxLength={40}
              placeholder={spanish ? "+56 9 1234 5678" : "41 99999-9999"}
              autoComplete="tel"
              className="mt-1 w-full min-h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
            />
          </label>
          {spanish ? (
            <label className="block text-sm">
              <span className="text-foreground font-medium">Ciudad</span>
              <input
                value={city}
                onChange={(e) => {
                  cityEditedRef.current = true;
                  setCity(e.target.value);
                }}
                required
                minLength={2}
                maxLength={120}
                autoComplete="address-level2"
                className="mt-1 w-full min-h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
              />
            </label>
          ) : (
            <GeoIntelligenceLocationField
              id="portfolio-host-city"
              label="Cidade *"
              placeholder="Ex.: Curitiba/PR"
              variant="light"
              city={location?.city ?? ""}
              state={location?.state ?? ""}
              municipalityIbgeId={location?.id ?? null}
              locationSource={location?.source ?? ""}
              onChange={setLocation}
            />
          )}

          {/* Honeypot — invisível para pessoas, preenchido por bots. */}
          <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
            <label>
              Empresa
              <input value={company} onChange={(e) => setCompany(e.target.value)} tabIndex={-1} autoComplete="off" />
            </label>
          </div>

          {error ? (
            <p role="alert" className="text-sm text-destructive">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === "sending"}
            data-testid="portfolio-host-lead-submit"
            className="inline-flex w-full min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-semibold text-primary-foreground shadow-lg outline-none transition hover:shadow-xl focus-visible:ring-2 focus-visible:ring-ring active:scale-[0.98] disabled:opacity-60"
          >
            {status === "sending" ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : null}
            {status === "sending" ? "Enviando…" : (spanish ? "Hablar con 0WEB" : "Falar com a 0WEB")}
          </button>
          <p className="text-[11px] leading-snug text-muted-foreground">
            {spanish ? "Al enviar, autorizas a 0WEB a contactarte por WhatsApp sobre este tema." : "Ao enviar, você autoriza o contato da 0WEB por WhatsApp sobre este assunto."}
          </p>
        </form>
      </div>
    </div>
  );
}
