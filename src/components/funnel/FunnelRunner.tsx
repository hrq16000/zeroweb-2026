import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { ArrowRight, ArrowLeft, Check, Loader2, Sparkles } from "lucide-react";
import {
  submitFunnel,
  attachFunnelRecoveryContact,
  type FunnelDefinition,
  type FunnelQuestion,
} from "@/lib/dynamic-funnel.functions";
import { portfolioFormOwner } from "@/lib/portfolio-funnel-authorization";
import { resolvePortfolioFunnelContext } from "@/lib/portfolio-funnel-context";
import { portfolioConversionOrigin } from "@/lib/portfolio-conversion-origin";
import { normalizeRecoveryPhone } from "@/lib/lead-recoverability";
import {
  createVisitorFunnelSession,
  updateVisitorFunnelSession,
} from "@/lib/visitor-funnel.functions";
import { trackEvent, trackConversion } from "@/lib/analytics";
import { CAMPAIGN_UTM_KEYS, getAttributionPayload } from "@/lib/site-config";
import { getLeadAttribution } from "@/lib/lead-attribution";
import { saveAttributionSnapshot } from "@/lib/lead-attribution-snapshot";
import { getVisitorId, newFunnelSessionId, collectTechnicalContext } from "@/lib/visitor-id";
import { readCart } from "@/lib/cart";
import { inferNeighborhoodSlug, slugifyGeo } from "@/lib/geo-location";
import { buildGeoIntelligenceLocationPrefill } from "@/lib/geo-intelligence-location";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";

function readUtm(): Record<string, string> {
  if (typeof window === "undefined") return {};
  const utm: Record<string, string> = {};
  const attribution = getAttributionPayload();
  for (const key of CAMPAIGN_UTM_KEYS) {
    const value = attribution[key];
    if (value) utm[key] = value.slice(0, 255);
  }
  return utm;
}

type Answers = Record<string, string | string[] | number>;

function evaluateCondition(
  q: FunnelQuestion,
  answers: Answers,
  funnel: FunnelDefinition,
): { skipTo?: string; end?: boolean } {
  const conds = funnel.conditions
    .filter((c) => c.from_question_id === q.id)
    .sort((a, b) => a.priority - b.priority);
  const a = answers[q.key];
  for (const c of conds) {
    let match = false;
    switch (c.operator) {
      case "equals": match = a === c.value; break;
      case "not_equals": match = a !== c.value; break;
      case "contains": match = Array.isArray(a) ? a.includes(c.value as string) : String(a ?? "").includes(String(c.value)); break;
      case "in": match = Array.isArray(c.value) && (c.value as unknown[]).includes(a); break;
      case "not_in": match = Array.isArray(c.value) && !(c.value as unknown[]).includes(a); break;
      case "is_empty": match = a == null || a === "" || (Array.isArray(a) && a.length === 0); break;
      case "is_not_empty": match = !(a == null || a === "" || (Array.isArray(a) && a.length === 0)); break;
    }
    if (match) {
      if (c.action === "end_form") return { end: true };
      if (c.action === "skip_to" && c.target_question_id) return { skipTo: c.target_question_id };
    }
  }
  return {};
}

function validate(q: FunnelQuestion, value: unknown): string | null {
  if (q.type === "statement") return null;
  const empty = value == null || value === "" || (Array.isArray(value) && value.length === 0);
  if (q.required && empty) return "Este campo é obrigatório.";
  if (empty) return null;
  if (q.type === "email") {
    const ok = z.string().email().safeParse(value).success;
    if (!ok) return "Informe um e-mail válido.";
  }
  if (q.type === "phone") {
    const digits = String(value).replace(/\D/g, "");
    if (digits.length < 10) return "Informe um telefone válido com DDD.";
  }
  return null;
}

export function FunnelRunner({
  funnel,
  embedded = false,
  onComplete,
  prefill,
  context,
  clientKey,
  ctaId,
  commercialIntent,
}: {
  funnel: FunnelDefinition;
  embedded?: boolean;
  onComplete?: () => void;
  /** Respostas pré-preenchidas (ex.: plano escolhido na home). */
  prefill?: Record<string, string | string[]>;
  /** Contexto sintetizado da página de origem, enviado junto ao lead. */
  context?: Record<string, string>;
  /** Cliente de portfólio dono do funil — roteia o lead no servidor. */
  clientKey?: string;
  ctaId?: string;
  commercialIntent?: string;
}) {
  const portfolioKey = clientKey ?? portfolioFormOwner(funnel.slug, funnel.config);
  const portfolioIntent = portfolioKey ? commercialIntent ?? resolvePortfolioFunnelContext(portfolioKey).intent : commercialIntent;
  const originRef = useRef<ReturnType<typeof portfolioConversionOrigin> | null>(null);
  const submit = useServerFn(submitFunnel);
  const createSession = useServerFn(createVisitorFunnelSession);
  const updateSession = useServerFn(updateVisitorFunnelSession);
  const { location: geoLocation } = useGeoLocation();
  const ordered = useMemo(
    () => [...funnel.questions].sort((a, b) => a.order_index - b.order_index),
    [funnel.questions],
  );
  // Prefill só é aceito para chaves que existem no funil.
  const initialAnswers = useMemo<Answers>(() => {
    if (!prefill) return {};
    const keys = new Set(ordered.map((q) => q.key));
    const out: Answers = {};
    for (const [k, v] of Object.entries(prefill)) {
      if (keys.has(k) && v != null && v !== "") out[k] = v;
    }
    return out;
  }, [ordered, prefill]);
  const initialIdx = useMemo(() => {
    const idx = ordered.findIndex((q) => initialAnswers[q.key] === undefined);
    return idx < 0 ? 0 : idx;
  }, [ordered, initialAnswers]);
  const [stack, setStack] = useState<number[]>(() => [initialIdx]);
  const [answers, setAnswers] = useState<Answers>(() => initialAnswers);

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [reviewAnswers, setReviewAnswers] = useState<Answers | null>(null);
  const reviewTitle = useRef<HTMLHeadingElement>(null);
  useEffect(() => { if (reviewAnswers) reviewTitle.current?.focus(); }, [reviewAnswers]);
  const [done, setDone] = useState<null | {
    nextPath: string;
    redirectPath: string | null;
    protocol: string | null;
    redirectFailed?: boolean;
  }>(null);
  // LEAD_RECOVERABILITY: sem destino operacional resolvido, o funil só encerra
  // depois de um meio mínimo de retorno.
  const attachRecovery = useServerFn(attachFunnelRecoveryContact);
  const [recovery, setRecovery] = useState<null | {
    leadId: string;
    protocol: string | null;
    nextPath: string;
  }>(null);
  const [recoveryValue, setRecoveryValue] = useState("");
  const [recoveryError, setRecoveryError] = useState<string | null>(null);
  const [recoverySaving, setRecoverySaving] = useState(false);
  const [startedAt] = useState(() => new Date().toISOString());
  const [funnelSessionId] = useState<string>(() => newFunnelSessionId());
  const [sessionStarted, setSessionStarted] = useState(false);
  const [sessionReady, setSessionReady] = useState(false);
  const autoLocationKeys = useRef(new Set<string>());
  const editedAnswerKeys = useRef(new Set<string>());
  const sessionCreated = useRef(false);
  const geoEnrichmentKeyRef = useRef<string | null>(null);
  const geoEnrichmentQueuedRef = useRef(new Set<string>());
  const geoEnrichmentQueueRef = useRef<Promise<void>>(Promise.resolve());

  // GeoIP preenche apenas campos municipais vazios; respostas explícitas e edições do visitante prevalecem.
  useEffect(() => {
    if (!geoLocation) return;
    setAnswers((currentAnswers) => {
      const answersForCompatibility = { ...currentAnswers };
      for (const key of autoLocationKeys.current) {
        if (!editedAnswerKeys.current.has(key)) delete answersForCompatibility[key];
      }
      const locationPrefill = buildGeoIntelligenceLocationPrefill(
        ordered,
        geoLocation,
        answersForCompatibility,
      );
      const entries = Object.entries(locationPrefill);
      if (!entries.length) return currentAnswers;
      const next = { ...currentAnswers };
      let changed = false;
      for (const [key, value] of entries) {
        if (editedAnswerKeys.current.has(key)) continue;
        const wasEmpty = next[key] == null || next[key] === "";
        if (next[key] !== value) {
          next[key] = value;
          changed = true;
        }
        if (wasEmpty || autoLocationKeys.current.has(key)) autoLocationKeys.current.add(key);
      }
      return changed ? next : currentAnswers;
    });
  }, [geoLocation, ordered]);

  // Fire-and-forget: cria a visitor_funnel_session ao abrir o funil.
  // A sessão não espera GeoIP; inclui o par municipal quando já está resolvido na abertura.
  useEffect(() => {
    if (typeof window === "undefined" || sessionCreated.current) return;
    sessionCreated.current = true;
    const url = new URL(window.location.href);
    if (portfolioKey && !originRef.current) originRef.current = portfolioConversionOrigin(url.href, ctaId ?? `portfolio_form:${portfolioKey}`, portfolioIntent);
    const origin = originRef.current;
    const utm = origin?.attribution ?? readUtm();
    const cartSnap = readCart().map((c) => ({
      slug: c.slug,
      name: c.name,
      price: c.price ?? null,
      qty: c.qty,
    }));
    const neighborhoodSlug = inferNeighborhoodSlug(window.location.pathname);
    void createSession({
      data: {
        visitor_id: getVisitorId(),
        session_id: funnelSessionId,
        funnel_slug: funnel.slug,
        origin: {
          city_slug: slugifyGeo(geoLocation?.city),
          neighborhood_slug: neighborhoodSlug,
          geo_city: geoLocation?.city,
          geo_region: geoLocation?.state,
          geo_source: geoLocation?.source,
          geo_municipality_ibge_id: geoLocation?.id,
          page_path: window.location.pathname,
          page_url: portfolioKey ? origin?.pageUrl : window.location.href,
          referrer: portfolioKey ? portfolioConversionOrigin(document.referrer, null, null).pageUrl : document.referrer || undefined,
          utm_source: utm.utm_source,
          utm_medium: utm.utm_medium,
          utm_campaign: utm.utm_campaign,
          utm_content: utm.utm_content,
          utm_term: utm.utm_term,
          gclid: portfolioKey ? origin?.attribution.gclid : url.searchParams.get("gclid") ?? undefined,
          fbclid: portfolioKey ? origin?.attribution.fbclid : url.searchParams.get("fbclid") ?? undefined,
          ...(portfolioKey ? { intent_purpose: origin?.intent, intent_source: origin?.ctaId } : {}),
          funnel_slug: funnel.slug,
          page_title: document.title?.slice(0, 200) || undefined,
          page_context: context && Object.keys(context).length ? context : undefined,
        },
        technical_context: collectTechnicalContext(),
        cart_snapshot_open: cartSnap.length ? cartSnap : undefined,
      },
    }).then((result) => {
      if (result.ok) setSessionReady(true);
      else console.warn("[FunnelRunner] visitor funnel session was not created", result);
    }).catch((err) => {
      console.warn("[FunnelRunner] createVisitorFunnelSession failed", err);
    });
  }, [createSession, funnel.slug, funnelSessionId, geoLocation, context, portfolioKey, ctaId, portfolioIntent]);

  // GeoIP can resolve after a direct funnel visit has already created its session.
  // Enrich the existing origin snapshot without replacing page attribution or answers.
  useEffect(() => {
    if (!sessionReady || !geoLocation) return;
    const citySlug = slugifyGeo(geoLocation.city);
    if (!citySlug) return;
    const key = [geoLocation.id, geoLocation.state, geoLocation.source].join(":");
    if (geoEnrichmentKeyRef.current === key || geoEnrichmentQueuedRef.current.has(key)) return;

    geoEnrichmentQueuedRef.current.add(key);
    geoEnrichmentQueueRef.current = geoEnrichmentQueueRef.current.then(async () => {
      try {
        if (geoEnrichmentKeyRef.current === key) return;
        const result = await updateSession({
          data: {
            session_id: funnelSessionId,
            geo_location: {
              city_slug: citySlug,
              geo_city: geoLocation.city,
              geo_region: geoLocation.state,
              geo_municipality_ibge_id: geoLocation.id,
              geo_source: geoLocation.source,
            },
          },
        });
        if (result.ok) geoEnrichmentKeyRef.current = key;
        else console.warn("[FunnelRunner] geo session enrichment failed", result);
      } catch (err) {
        console.warn("[FunnelRunner] geo session enrichment failed", err);
      } finally {
        geoEnrichmentQueuedRef.current.delete(key);
      }
    });
  }, [sessionReady, geoLocation, updateSession, funnelSessionId]);



  const currentIdx = stack[stack.length - 1];
  const current = ordered[currentIdx];
  const total = ordered.length;
  const progress = Math.round(((currentIdx + 1) / total) * 100);
  const autoAdvanceMs = Number((funnel.config as { auto_advance_ms?: number }).auto_advance_ms ?? 400);

  // Track question view whenever the current question changes
  useEffect(() => {
    if (!current || done) return;
    const utm = originRef.current?.attribution ?? readUtm();
    trackEvent("funnel_question_view", {
      funnel_slug: funnel.slug,
      funnel_id: funnel.id,
      question_key: current.key,
      question_type: current.type,
      question_index: currentIdx,
      total_questions: total,
      utm_source: utm.utm_source,
      utm_medium: utm.utm_medium,
      utm_campaign: utm.utm_campaign,
    });
  }, [current, currentIdx, done, funnel.id, funnel.slug, total]);

  const finalize = useCallback(async (finalAnswers: Answers) => {
    setSubmitting(true);
    try {
      const url = new URL(window.location.href);
      const origin = portfolioKey ? originRef.current ?? portfolioConversionOrigin(url.href, ctaId ?? `portfolio_form:${portfolioKey}`, portfolioIntent) : null;
      const utm = origin?.attribution ?? readUtm();
      const result = await submit({
        data: {
          form_id: funnel.id,
          answers: finalAnswers,
          client_metadata: {
            page_url: portfolioKey ? origin?.pageUrl : window.location.href,
            referrer: portfolioKey ? portfolioConversionOrigin(document.referrer, null, null).pageUrl : document.referrer || undefined,
            // Correlaciona a conclusão com a sessão que contém o carrinho,
            // contexto da página e modalidade do pedido.
            session_id: funnelSessionId,
            utm,
            gclid: portfolioKey ? origin?.attribution.gclid : url.searchParams.get("gclid") ?? undefined,
            fbclid: portfolioKey ? origin?.attribution.fbclid : url.searchParams.get("fbclid") ?? undefined,
            started_at: startedAt,
            client_key: portfolioKey ?? undefined,
            ...(portfolioKey ? { cta_id: origin?.ctaId, funnel_intent: origin?.intent, review_confirmed: true } : {}),
            // Redundância proposital: mesmo se a sessão não tiver sido criada,
            // o pedido do carrinho chega ao lead e à mensagem final.
            order_context: context
              ? {
                  order_items: context.order_items,
                  order_total: context.order_total,
                  fulfillment: context.fulfillment,
                  customer_note: context.customer_note,
                }
              : undefined,
          },

        },
      });
      trackConversion("funnel_complete", {
        funnel_slug: funnel.slug,
        funnel_id: funnel.id,
        total_questions: total,
        utm_source: utm.utm_source,
        utm_medium: utm.utm_medium,
        utm_campaign: utm.utm_campaign,
      });
      // Persist attribution snapshot so /obrigado + ThankYouModal show the
      // same source/channel/UTM as this submission.
      try {
        const attr = getLeadAttribution(`funnel:${funnel.slug}`, `funnel_${funnel.slug}`);
        saveAttributionSnapshot(attr);
      } catch { /* noop */ }

      const nextPath = result.nextPath ?? "/obrigado";
      const redirectPath =
        (result as { redirectPath?: string | null }).redirectPath ?? null;
      const protocol = (result as { protocol?: string | null }).protocol ?? null;

      const needsRecovery =
        (result as { requiresRecoveryContact?: boolean }).requiresRecoveryContact === true;
      const leadId = (result as { submissionId?: string }).submissionId ?? null;

      if (needsRecovery && leadId) {
        updateSession({
          data: {
            session_id: funnelSessionId,
            status: "form_submitted",
            partial_answers: finalAnswers as Record<string, unknown>,
            protocol: protocol ?? undefined,
          },
        }).catch(() => { /* noop */ });
        // Pedido já salvo. Antes de encerrar, pedimos o meio de retorno —
        // nunca mostramos confirmação de entrega que não aconteceu.
        setRecovery({ leadId, protocol, nextPath });
        setSubmitting(false);
        return;
      }

      setDone({ nextPath, redirectPath, protocol });

      // Persist submitted status to the pre-lead session.
      updateSession({
        data: {
          session_id: funnelSessionId,
          status: "form_submitted",
          partial_answers: finalAnswers as Record<string, unknown>,
          protocol: protocol ?? undefined,
          cart_snapshot_final: readCart().map((c) => ({
            slug: c.slug, name: c.name, price: c.price ?? null, qty: c.qty,
          })),
        },
      }).catch((err) => console.warn("[FunnelRunner] update form_submitted failed", err));

      // IMPORTANT: when we have a tokenized redirect, we OWN the completion UI
      // (auto-redirect + fallback button). Never hand control back to the
      // wrapper, or it will replace this UI with a static "Tudo certo" screen
      // and the redirect never happens.
      if (onComplete && !redirectPath) setTimeout(() => onComplete(), 1500);

      // Auto-redirect to WhatsApp (tokenized, server-side). If unavailable,
      // fall back to /obrigado where the user can also reach support.
      if (redirectPath) {
        trackEvent("whatsapp_redirect_requested", {
          funnel_slug: funnel.slug,
          protocol: protocol ?? undefined,
        });
        updateSession({
          data: { session_id: funnelSessionId, status: "whatsapp_redirected" },
        }).catch(() => { /* noop */ });
        // Small delay so the transition frame is visible.
        setTimeout(() => {
          try {
            trackEvent(portfolioKey ? "whatsapp_handoff_started" : "whatsapp_message_sent", {
              funnel_slug: funnel.slug,
              funnel_id: funnel.id,
              protocol: protocol ?? undefined,
              client_key: clientKey,
            });
            window.location.href = redirectPath;
          } catch {
            trackEvent("whatsapp_redirect_failed", {
              funnel_slug: funnel.slug,
              protocol: protocol ?? undefined,
            });
            setDone((prev) =>
              prev ? { ...prev, redirectFailed: true } : prev,
            );
          }
        }, 700);

        // If we're still on this page after ~4s, treat as blocked and show fallback.
        setTimeout(() => {
          setDone((prev) =>
            prev && !prev.redirectFailed ? { ...prev, redirectFailed: true } : prev,
          );
        }, 4000);
      } else if (!embedded) {
        setTimeout(() => { window.location.href = nextPath; }, 900);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao enviar. Tente novamente.");
      setSubmitting(false);
    }
  }, [funnel.id, funnel.slug, submit, startedAt, total, embedded, onComplete, updateSession, funnelSessionId, portfolioKey, ctaId, portfolioIntent, context]);

  const goNext = useCallback((overrideValue?: unknown) => {
    setError(null);
    const value = overrideValue !== undefined ? overrideValue : answers[current.key];
    const err = validate(current, value);
    if (err) { setError(err); return; }
    editedAnswerKeys.current.add(current.key);
    const nextAnswers = overrideValue !== undefined
      ? { ...answers, [current.key]: overrideValue as Answers[string] }
      : answers;
    if (overrideValue !== undefined) setAnswers(nextAnswers);

    // Track answer
    const utm = originRef.current?.attribution ?? readUtm();
    trackEvent("funnel_answer", {
      funnel_slug: funnel.slug,
      funnel_id: funnel.id,
      question_key: current.key,
      question_type: current.type,
      question_index: currentIdx,
      ...(!portfolioKey ? { answer_preview: Array.isArray(value) ? value.join(",").slice(0, 80) : String(value ?? "").slice(0, 80) } : {}),
      utm_source: utm.utm_source,
      utm_medium: utm.utm_medium,
      utm_campaign: utm.utm_campaign,
    });

    // First answer triggers funnel_started + partial persistence.
    if (!sessionStarted) {
      setSessionStarted(true);
      updateSession({
        data: {
          session_id: funnelSessionId,
          status: "funnel_started",
          last_step: currentIdx,
          partial_answers: nextAnswers as Record<string, unknown>,
        },
      }).catch(() => { /* noop */ });
    } else {
      // Debounced-ish: only send partial when moving forward.
      updateSession({
        data: {
          session_id: funnelSessionId,
          last_step: currentIdx,
          partial_answers: nextAnswers as Record<string, unknown>,
        },
      }).catch(() => { /* noop */ });
    }

    const cond = evaluateCondition(current, nextAnswers, funnel);
    if (cond.end) { if (portfolioKey) setReviewAnswers(nextAnswers); else void finalize(nextAnswers); return; }
    let nextIdx = currentIdx + 1;
    if (cond.skipTo) {
      const found = ordered.findIndex((q) => q.id === cond.skipTo);
      if (found >= 0) nextIdx = found;
    }
    if (nextIdx >= ordered.length) { if (portfolioKey) setReviewAnswers(nextAnswers); else void finalize(nextAnswers); return; }
    setStack([...stack, nextIdx]);
  }, [answers, current, currentIdx, finalize, funnel, ordered, stack, sessionStarted, updateSession, funnelSessionId, portfolioKey]);

  const goBack = () => {
    setError(null);
    if (stack.length > 1) setStack(stack.slice(0, -1));
  };

  const setValue = (val: Answers[string]) => {
    editedAnswerKeys.current.add(current.key);
    setAnswers((a) => ({ ...a, [current.key]: val }));
  };

  // keyboard: Enter to advance (except in textarea)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (done || submitting || reviewAnswers) return;
      if (e.key === "Enter" && !e.shiftKey && current?.type !== "long_text") {
        e.preventDefault();
        goNext();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [current, done, submitting, goNext, reviewAnswers]);

  if (recovery && !done) {
    const saveRecovery = async () => {
      if (!normalizeRecoveryPhone(recoveryValue)) {
        setRecoveryError("Informe um WhatsApp com DDD, por exemplo (41) 99999-0000.");
        return;
      }
      setRecoverySaving(true);
      setRecoveryError(null);
      const res = await attachRecovery({
        data: {
          lead_id: recovery.leadId,
          contact: recoveryValue,
          ...(clientKey ? { client_key: clientKey as never } : {}),
        },
      }).catch(() => null);
      setRecoverySaving(false);
      if (!res || !(res as { ok?: boolean }).ok) {
        setRecoveryError("Não foi possível salvar agora. Tente novamente.");
        return;
      }
      setDone({ nextPath: recovery.nextPath, redirectPath: null, protocol: recovery.protocol });
    };
    return (
      <div
        data-testid="funnel-recovery"
        className={`${embedded ? "py-10" : "min-h-screen"} flex items-center justify-center px-6 bg-background text-foreground`}
      >
        <div className="max-w-md w-full space-y-5 text-center">
          <h2 className="text-2xl font-semibold tracking-tight">Quase lá</h2>
          <p className="text-muted-foreground">
            Recebemos sua solicitação. Para garantir o retorno, informe um WhatsApp de contato.
          </p>
          <div className="text-left space-y-2">
            <label htmlFor="portfolio-quiz-recovery" className="text-sm font-medium">
              Em qual WhatsApp podemos retornar?
            </label>
            <Input
              id="portfolio-quiz-recovery"
              inputMode="tel"
              autoComplete="tel"
              maxLength={40}
              value={recoveryValue}
              onChange={(e) => setRecoveryValue(e.target.value)}
              placeholder="(41) 99999-0000"
            />
            <p className="text-xs text-muted-foreground">
              Usado apenas para responder a esta solicitação. Não é usado para marketing
              nem compartilhado com outros clientes.
            </p>
            {recoveryError && (
              <p role="alert" className="text-xs text-destructive">{recoveryError}</p>
            )}
          </div>
          <Button onClick={saveRecovery} disabled={recoverySaving} className="w-full">
            {recoverySaving ? "Salvando…" : "Continuar"}
            {!recoverySaving && <ArrowRight className="ml-2 h-4 w-4" />}
          </Button>
          {recovery.protocol && (
            <p className="text-xs text-muted-foreground">
              Protocolo: <span data-testid="funnel-protocol" className="font-mono">{recovery.protocol}</span>
            </p>
          )}
        </div>
      </div>
    );
  }

  if (done) {
    const hasRedirect = Boolean(done.redirectPath);
    const showFallback = done.redirectFailed || !hasRedirect;
    return (
      <div data-testid="funnel-done" data-redirect={hasRedirect ? "1" : "0"} data-fallback={showFallback ? "1" : "0"} className={`${embedded ? "py-10" : "min-h-screen"} flex items-center justify-center px-6 bg-background text-foreground`}>
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md text-center space-y-6"
        >
          <div className="mx-auto h-16 w-16 rounded-full bg-primary/15 grid place-items-center">
            {showFallback ? (
              <Check className="h-8 w-8 text-primary" />
            ) : (
              <Loader2 className="h-8 w-8 text-primary animate-spin" />
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">
            {showFallback ? "Solicitação registrada" : "Abrindo o WhatsApp…"}
          </h2>
          <p className="text-muted-foreground">
            {showFallback
              ? hasRedirect
                ? "Se o WhatsApp não abriu automaticamente, use o botão abaixo para continuar."
                : portfolioKey ? "Sua solicitação foi registrada. Guarde o protocolo; ainda não há confirmação de atendimento." : "Recebemos sua solicitação. Nossa equipe entrará em contato em instantes."
              : "Estamos preparando sua mensagem com o resumo da solicitação."}
          </p>
          {done.protocol && (
            <p className="text-xs text-muted-foreground">
              Protocolo: <span data-testid="funnel-protocol" className="font-mono">{done.protocol}</span>
            </p>
          )}
          {hasRedirect && (
            <a
              href={done.redirectPath!}
              data-testid="funnel-whatsapp-link"
              rel="noopener"
              onClick={() =>
                trackEvent("whatsapp_redirect_requested", {
                  funnel_slug: funnel.slug,
                  protocol: done.protocol ?? undefined,
                  source: "fallback_button",
                })
              }
              className="inline-flex items-center gap-2 rounded-full bg-gradient-primary text-primary-foreground font-semibold px-6 py-3 shadow-glow-primary hover:opacity-95 transition-opacity"
            >
              Continuar no WhatsApp
              <ArrowRight className="h-4 w-4" />
            </a>
          )}
          {!hasRedirect && portfolioKey && (
            <p
              data-testid="funnel-sample-notice"
              className="rounded-xl border border-border bg-muted/40 px-4 py-3 text-xs text-muted-foreground"
            >
              Sem redirecionamento ao WhatsApp deste estabelecimento. O protocolo identifica a solicitação registrada; não representa confirmação de pedido ou retorno.
            </p>
          )}
          {!hasRedirect && (
            <a
              href={done.nextPath}
              className="text-sm text-primary hover:underline"
            >
              Voltar ao site
            </a>
          )}
        </motion.div>
      </div>
    );
  }

  if (reviewAnswers) {
    return (
      <section data-testid="funnel-review" className="mx-auto w-full max-w-xl space-y-5 p-6 text-foreground">
        <h2 ref={reviewTitle} tabIndex={-1} className="text-2xl font-semibold focus:outline-none">Revise sua solicitação</h2>
        <p className="text-sm text-muted-foreground">Confira os dados antes de registrar o atendimento. Você pode voltar e corrigir as respostas.</p>
        <dl className="space-y-3 max-h-[45vh] overflow-auto rounded-xl border border-border p-4">
          {ordered.filter(q => q.type !== "statement" && reviewAnswers[q.key] != null && reviewAnswers[q.key] !== "").map(q => {
            const values = Array.isArray(reviewAnswers[q.key]) ? reviewAnswers[q.key] as string[] : [String(reviewAnswers[q.key])];
            return <div key={q.id} className="break-words"><dt className="text-xs font-semibold text-muted-foreground">{q.label}</dt><dd className="text-sm">{values.map(v => q.options.find(o => o.value === v)?.label ?? v).join(", ")}</dd></div>;
          })}
        </dl>
        <p className="text-xs text-muted-foreground">As informações serão utilizadas para atender esta solicitação, conforme a finalidade indicada no funil. Nenhuma mensagem é enviada antes da confirmação.</p>
        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <Button type="button" disabled={submitting} className="w-full min-h-11" onClick={() => void finalize(reviewAnswers)}>{submitting ? "Registrando…" : "Confirmar e continuar"}</Button>
        <Button type="button" variant="outline" disabled={submitting} className="w-full min-h-11" onClick={() => { setReviewAnswers(null); setError(null); }}>Voltar e corrigir</Button>
      </section>
    );
  }

  return (
    <div className={`${embedded ? "" : "min-h-screen"} bg-background text-foreground flex flex-col`}>
      {/* Progress */}
      <div className={`${embedded ? "sticky top-0" : "fixed top-0 left-0 right-0"} h-1 bg-muted/40 z-50`}>
        <motion.div
          className="h-full bg-primary"
          initial={false}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        />
      </div>

      <header className={`${embedded ? "px-5 pt-4" : "px-6 pt-6"} flex items-center justify-between text-xs text-muted-foreground`}>
        <span className="inline-flex items-center gap-2 font-medium">
          <Sparkles className="h-3.5 w-3.5 text-primary" /> {funnel.name}
        </span>
        <span>{currentIdx + 1} / {total}</span>
      </header>

      <main className={`flex-1 flex items-center justify-center ${embedded ? "px-5 py-6" : "px-6"}`}>
        <div className="w-full max-w-xl">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              <div>
                <h2 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
                  {current.label}
                  {current.required && current.type !== "statement" && <span className="text-primary"> *</span>}
                </h2>
                {current.hint && (
                  <p className="mt-2 text-sm text-muted-foreground">{current.hint}</p>
                )}
              </div>

              <QuestionInput
                question={current}
                value={answers[current.key]}
                onChange={setValue}
                onAutoAdvance={(v) => {
                  setTimeout(() => goNext(v), autoAdvanceMs);
                }}
              />

              {error && (
                <p className="text-sm text-destructive" role="alert">{error}</p>
              )}

              <div className="flex items-center justify-between pt-4">
                <Button
                  variant="ghost"
                  data-testid="funnel-back"
                  onClick={goBack}
                  disabled={stack.length <= 1 || submitting}
                  className="text-muted-foreground"
                >
                  <ArrowLeft className="mr-1 h-4 w-4" /> Voltar
                </Button>
                {current.type !== "radio" && (
                  <Button data-testid="funnel-next" onClick={() => goNext()} disabled={submitting} size="lg">
                    {submitting ? <Loader2 className="h-4 w-4 animate-spin" />
                      : currentIdx === ordered.length - 1
                        ? <>{portfolioKey ? "Revisar" : "Enviar"} <Check className="ml-2 h-4 w-4" /></>
                        : <>Continuar <ArrowRight className="ml-2 h-4 w-4" /></>}
                  </Button>
                )}
                {current.type === "radio" && (
                  <span className="text-xs text-muted-foreground hidden md:inline">
                    Pressione <kbd className="px-1.5 py-0.5 rounded bg-muted">Enter</kbd> para avançar
                  </span>
                )}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      <footer className="px-6 py-4 text-center text-[11px] text-muted-foreground">
        Protegido por 0web — seus dados são tratados com segurança.
      </footer>
    </div>
  );
}

function QuestionInput({
  question, value, onChange, onAutoAdvance,
}: {
  question: FunnelQuestion;
  value: Answers[string] | undefined;
  onChange: (v: Answers[string]) => void;
  onAutoAdvance: (v: Answers[string]) => void;
}) {
  switch (question.type) {
    case "statement":
      return <div className="text-muted-foreground">Pressione continuar para começar.</div>;
    case "long_text":
      return (
        <Textarea
          autoFocus
          placeholder={question.placeholder ?? ""}
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          rows={4}
          data-testid="funnel-input"
          className="text-lg"
        />
      );
    case "short_text":
    case "email":
    case "phone":
    case "number":
      return (
        <Input
          autoFocus
          type={question.type === "email" ? "email" : question.type === "number" ? "number" : "text"}
          inputMode={question.type === "phone" ? "tel" : question.type === "email" ? "email" : undefined}
          placeholder={question.placeholder ?? ""}
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          data-testid="funnel-input"
          className="h-12 text-lg"
        />
      );
    case "radio":
      return (
        <div className="grid gap-3">
          {question.options.map((opt) => {
            const selected = value === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                data-testid="funnel-option"
                data-value={opt.value}
                onClick={() => { onChange(opt.value); onAutoAdvance(opt.value); }}
                className={[
                  "w-full text-left px-5 py-4 rounded-xl border transition-all",
                  "hover:border-primary hover:bg-primary/5",
                  selected ? "border-primary bg-primary/10 ring-2 ring-primary/30" : "border-border bg-card",
                ].join(" ")}
              >
                <div className="flex items-center gap-3">
                  {opt.emoji && <span className="text-2xl">{opt.emoji}</span>}
                  <span className="text-base font-medium">{opt.label}</span>
                </div>
              </button>
            );
          })}
        </div>
      );
    case "select":
      return (
        <select
          autoFocus
          value={(value as string) ?? ""}
          onChange={(e) => onChange(e.target.value)}
          data-testid="funnel-input"
          className="w-full h-12 px-4 rounded-md border border-input bg-background text-lg"
        >
          <option value="" disabled>Selecione…</option>
          {question.options.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      );
    case "checkbox": {
      const arr = (Array.isArray(value) ? value : []) as string[];
      const toggle = (v: string) => {
        const set = new Set(arr);
        if (set.has(v)) set.delete(v); else set.add(v);
        onChange(Array.from(set));
      };
      return (
        <div className="grid gap-3">
          {question.options.map((opt) => {
            const checked = arr.includes(opt.value);
            return (
              <label
                key={opt.value}
                className={[
                  "flex items-center gap-3 px-5 py-4 rounded-xl border cursor-pointer transition-all",
                  checked ? "border-primary bg-primary/10" : "border-border bg-card hover:border-primary/60",
                ].join(" ")}
              >
                <Checkbox checked={checked} onCheckedChange={() => toggle(opt.value)} />
                {opt.emoji && <span className="text-2xl">{opt.emoji}</span>}
                <span className="text-base font-medium">{opt.label}</span>
              </label>
            );
          })}
        </div>
      );
    }
    default:
      return null;
  }
}
