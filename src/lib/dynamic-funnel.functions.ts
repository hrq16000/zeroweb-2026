import { isPortfolioInformationOnly, portfolioFormOwner, portfolioSubmissionAllowed } from "@/lib/portfolio-funnel-authorization";
import { portfolioConversionOrigin } from "@/lib/portfolio-conversion-origin";
import { createServerFn } from "@tanstack/react-start";
import { getRequest, getRequestHeader, getRequestIP } from "@tanstack/react-start/server";
import { z } from "zod";
import { PORTFOLIO_CLIENT_KEYS, isPortfolioClientKey } from "@/lib/portfolio-client-keys";
import { PORTFOLIO_FUNNEL_INTENTS } from "@/lib/portfolio-funnel-context";
import { DONA_GARIMPEIRA_CLIENT_KEY } from "@/lib/dona-garimpeira-funnel-guard";
import { scoreLead } from "./lead-scoring";
import {
  collectGeoIntelligenceLocationAnswerPairs,
  findGeoIntelligenceLocationFields,
  normalizeGeoIntelligenceUF,
  type GeoIntelligenceMunicipality,
} from "@/lib/geo-intelligence-location";
import {
  resolveGeoIntelligenceIpHint,
  resolveGeoIntelligenceMunicipality,
} from "@/lib/geo-intelligence-location.server";

// ============ Types (also used by the client UI) ============
export type FunnelQuestionType =
  | "short_text" | "long_text" | "email" | "phone"
  | "select" | "radio" | "checkbox" | "number" | "statement";

export interface FunnelOption { value: string; label: string; emoji?: string }
export interface FunnelQuestion {
  id: string;
  key: string;
  type: FunnelQuestionType;
  label: string;
  hint: string | null;
  placeholder: string | null;
  required: boolean;
  order_index: number;
  options: FunnelOption[];
}
export interface FunnelCondition {
  id: string;
  from_question_id: string;
  operator: "equals" | "not_equals" | "contains" | "in" | "not_in" | "is_empty" | "is_not_empty";
  value: any;
  action: "skip_to" | "end_form";
  target_question_id: string | null;
  priority: number;
}
const MANAGED_PORTFOLIO_KEY_RE = /^[a-z0-9][a-z0-9-]{1,78}[a-z0-9]$/;
const portfolioRoutingKeySchema = z.union([
  z.enum(PORTFOLIO_CLIENT_KEYS),
  z.string().trim().regex(MANAGED_PORTFOLIO_KEY_RE),
]);

async function resolvePortfolioRoutingKind(
  admin: any,
  clientKey: string,
): Promise<"legacy" | "managed" | null> {
  if (isPortfolioClientKey(clientKey)) return "legacy";
  const { data } = await admin
    .from("portfolio_client_settings")
    .select("client_key")
    .eq("client_key", clientKey)
    .eq("project_kind", "managed")
    .eq("lifecycle_status", "published")
    .eq("published", true)
    .maybeSingle();
  return data?.client_key === clientKey ? "managed" : null;
}

export interface FunnelDefinition {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  config: Record<string, any>;
  whatsapp_enabled: boolean;
  questions: FunnelQuestion[];
  conditions: FunnelCondition[];
}

// ============ getPublicFunnel ============
export const getPublicFunnel = createServerFn({ method: "GET" })
  .inputValidator((data: { slug: string }) =>
    z.object({ slug: z.string().min(1).max(120) }).parse(data),
  )
  .handler(async ({ data }): Promise<FunnelDefinition | null> => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: form, error } = await supabaseAdmin
      .from("dynamic_forms")
      .select("id, slug, name, description, status, published_version_id, config_json, whatsapp_config")
      .eq("slug", data.slug)
      .eq("status", "published")
      .maybeSingle();
    if (error) throw new Error(error.message);
    if (!form || !portfolioSubmissionAllowed(form.slug, null, form.config_json)) return null;
    const formOwner = portfolioFormOwner(form.slug, form.config_json);
    if (formOwner && !(await resolvePortfolioRoutingKind(supabaseAdmin, formOwner))) return null;
    // Apenas este portfolio exige prova de uma versão realmente publicada.
    // Um UPDATE isolado de status não pode expor o funil em estado incompleto.
    if (form.slug === "funnel-dona-garimpeira-brecho" && !form.published_version_id) return null;

    // A leitura pública exige o site liberado e o destino próprio do brechó.
    if (form.slug === "funnel-dona-garimpeira-brecho") {
      const [
        { donaGarimpeiraIntakeReady, DONA_GARIMPEIRA_CLIENT_KEY },
        { resolveVersionedPortfolioWhatsApp },
        { findPortfolioPrototype },
      ] = await Promise.all([
        import("@/lib/dona-garimpeira-funnel-guard"),
        import("@/lib/portfolio-whatsapp-registry.server"),
        import("@/lib/portfolio-site-registry"),
      ]);
      if (!donaGarimpeiraIntakeReady(
        isPortfolioClientKey(DONA_GARIMPEIRA_CLIENT_KEY),
        findPortfolioPrototype(DONA_GARIMPEIRA_CLIENT_KEY)?.indexable === true,
        Boolean(resolveVersionedPortfolioWhatsApp(DONA_GARIMPEIRA_CLIENT_KEY)),
      )) return null;
    }

    const [{ data: qs }, { data: cs }] = await Promise.all([
      supabaseAdmin
        .from("dynamic_form_questions")
        .select("id, key, type, label, hint, placeholder, required, order_index, options_json")
        .eq("form_id", form.id)
        .order("order_index", { ascending: true }),
      supabaseAdmin
        .from("dynamic_form_conditions")
        .select("id, from_question_id, operator, value, action, target_question_id, priority")
        .eq("form_id", form.id)
        .order("priority", { ascending: true }),
    ]);

    const wa = (form.whatsapp_config ?? {}) as Record<string, unknown>;
    const { resolveOperationalWhatsAppContact } = await import("@/lib/whatsapp-redirect.server");
    // O campo whatsapp_enabled representa alerta institucional, nunca o
    // destino privado do funil do cliente. Evitar sinalização enganosa.
    const operationalWhatsApp =
      form.slug !== "funnel-dona-garimpeira-brecho" && wa.enabled && !formOwner
        ? resolveOperationalWhatsAppContact()
        : null;
    return {
      id: form.id,
      slug: form.slug,
      name: form.name,
      description: form.description,
      config: (form.config_json ?? {}) as Record<string, any>,
      whatsapp_enabled: Boolean(operationalWhatsApp),
      questions: (qs ?? []).map((q) => ({
        id: q.id,
        key: q.key,
        type: q.type as FunnelQuestionType,
        label: q.label,
        hint: q.hint,
        placeholder: q.placeholder,
        required: q.required,
        order_index: q.order_index,
        options: Array.isArray(q.options_json) ? (q.options_json as unknown as FunnelOption[]) : [],
      })),
      conditions: (cs ?? []).map((c) => ({
        id: c.id,
        from_question_id: c.from_question_id,
        operator: c.operator as FunnelCondition["operator"],
        value: c.value,
        action: c.action as FunnelCondition["action"],
        target_question_id: c.target_question_id,
        priority: c.priority,
      })),
    };
  });

// ============ submitFunnel ============
const submitSchema = z.object({
  form_id: z.string().uuid(),
  answers: z.record(z.string(), z.any()),
  client_metadata: z
    .object({
      page_url: z.string().max(2000).optional(),
      referrer: z.string().max(2000).optional(),
      utm: z.record(z.string(), z.string().max(255)).optional(),
      gclid: z.string().max(255).optional(),
      fbclid: z.string().max(255).optional(),
      started_at: z.string().max(50).optional(),
      cta_id: z.string().max(160).optional(),
      funnel_intent: z.string().max(80).optional(),
      review_confirmed: z.boolean().optional(),
      session_id: z.string().min(4).max(120).optional(),
      // Chave do cliente de portfólio: isola o lead e o destino pelo clientKey.
      client_key: portfolioRoutingKeySchema.optional(),
      // Contexto de carrinho/pedido preservado em todas as transições.
      order_context: z
        .object({
          order_items: z.string().max(2000).optional(),
          order_total: z.string().max(40).optional(),
          fulfillment: z.string().max(60).optional(),
          customer_note: z.string().max(280).optional(),
        })
        .partial()
        .optional(),
    })
    .optional(),
  // Compatibilidade com fluxos institucionais que ainda coletam um meio de retorno.
  recovery_contact: z.string().max(40).optional(),
});

async function lookupGeo(): Promise<Record<string, unknown>> {
  try {
    const location = await resolveGeoIntelligenceIpHint({
      country: getRequestHeader("x-vercel-ip-country") ?? null,
      region: getRequestHeader("x-vercel-ip-country-region") ?? null,
      city: getRequestHeader("x-vercel-ip-city") ?? null,
    });
    if (!location) return {};
    return {
      city: location.city,
      region: location.state,
      country: "Brasil",
      municipality_ibge_id: location.id,
      geo_source: "ip",
    };
  } catch {
    return {};
  }
}

function fmtAnswers(answers: Record<string, unknown>, questions: { key: string; label: string; options: FunnelOption[] }[]): string {
  return questions
    .filter((q) => answers[q.key] !== undefined && answers[q.key] !== null && answers[q.key] !== "")
    .map((q) => {
      const raw = answers[q.key];
      const display = Array.isArray(raw)
        ? raw.map((v) => q.options.find((o) => o.value === v)?.label ?? String(v)).join(", ")
        : q.options.find((o) => o.value === raw)?.label ?? String(raw);
      return `• *${q.label}*: ${display}`;
    })
    .join("\n");
}

function fmtMetadata(meta: Record<string, unknown>): string {
  const lines: string[] = [];
  if (meta.city || meta.region) lines.push(`📍 ${meta.city ?? "?"} - ${meta.region ?? "?"} ${meta.country ? `(${meta.country})` : ""}`);
  if (meta.page_url) lines.push(`📄 Página: ${meta.page_url}`);
  if (meta.referrer) lines.push(`↩️ Referrer: ${meta.referrer}`);
  const utm = meta.utm as Record<string, string> | undefined;
  if (utm && Object.keys(utm).length) {
    lines.push(`🎯 UTM: ${Object.entries(utm).map(([k, v]) => `${k}=${v}`).join(" | ")}`);
  }
  return lines.join("\n");
}

function applyTemplate(tpl: string, vars: Record<string, string>): string {
  return tpl.replace(/\{\{(\w+)\}\}/g, (_, k) => vars[k] ?? "");
}

function digitsOnly(p: string): string { return p.replace(/\D/g, ""); }

export const submitFunnel = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => submitSchema.parse(data))
  .handler(async ({ data }) => {
    if (String(data.client_metadata?.client_key ?? "") === "infinito-spa") {
      throw new Error("Use o formulário próprio da Infinito Spa.");
    }
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const submittedAnswers: Record<string, unknown> = { ...data.answers };

    const { data: form, error: fErr } = await supabaseAdmin
      .from("dynamic_forms")
      .select("id, name, slug, status, published_version_id, whatsapp_config, config_json")
      .eq("id", data.form_id)
      .maybeSingle();
    if (fErr) throw new Error(fErr.message);
    if (!form || form.status !== "published") throw new Error("Funil não disponível");
    if (!portfolioSubmissionAllowed(form.slug, data.client_metadata?.client_key, form.config_json)) {
      throw new Error("Funil não disponível para este projeto.");
    }
    const formOwner = portfolioFormOwner(form.slug, form.config_json);
    if (formOwner) data.client_metadata = { ...data.client_metadata, client_key: formOwner };
    if (data.client_metadata?.client_key && !(await resolvePortfolioRoutingKind(supabaseAdmin, data.client_metadata.client_key))) {
      throw new Error("Projeto de portfólio não registrado.");
    }
    if (data.client_metadata?.client_key && data.client_metadata.review_confirmed !== true) {
      throw new Error("Revise e confirme a solicitação antes de continuar.");
    }
    if (form.slug === "portfolio-infinito-spa" || form.slug === "funnel-infinito-spa") {
      throw new Error("Use o formulário próprio da Infinito Spa.");
    }
    if (form.slug === "funnel-dona-garimpeira-brecho" && !form.published_version_id) {
      throw new Error("Funil não disponível");
    }

    // Fail closed: um rascunho do brechó publicado por engano no banco não
    // pode enviar o lead à 0WEB ou a outro cliente. Exigir registros canônicos
    // e os dados mínimos da jornada antes de qualquer INSERT/redirect.
    // Proteger também o caminho inverso: ninguém envia um formulário de outro
    // cliente usando o clientKey reservado para Dona Garimpeira.
    if (form.slug === "funnel-dona-garimpeira-brecho" ||
        String(data.client_metadata?.client_key ?? "") === "dona-garimpeira-brecho") {
      const [
        { checkDonaGarimpeiraSubmission, DONA_GARIMPEIRA_CLIENT_KEY },
        { resolveVersionedPortfolioWhatsApp },
        { findPortfolioPrototype },
      ] = await Promise.all([
        import("@/lib/dona-garimpeira-funnel-guard"),
        import("@/lib/portfolio-whatsapp-registry.server"),
        import("@/lib/portfolio-site-registry"),
      ]);
      const ready = checkDonaGarimpeiraSubmission({
        formSlug: form.slug,
        clientKey: data.client_metadata?.client_key,
        registered: isPortfolioClientKey(DONA_GARIMPEIRA_CLIENT_KEY),
        sitePublished: findPortfolioPrototype(DONA_GARIMPEIRA_CLIENT_KEY)?.indexable === true,
        ownWhatsAppConfigured: Boolean(resolveVersionedPortfolioWhatsApp(DONA_GARIMPEIRA_CLIENT_KEY)),
        answers: data.answers,
      });
      if (!ready.ok) throw new Error("Funil da Dona Garimpeira ainda não disponível.");
    }

    const { data: qs } = await supabaseAdmin
      .from("dynamic_form_questions")
      .select("key, label, type, options_json")
      .eq("form_id", form.id)
      .order("order_index", { ascending: true });
    const questions = (qs ?? []).map((q) => ({
      key: q.key, label: q.label, type: q.type,
      options: Array.isArray(q.options_json) ? (q.options_json as unknown as FunnelOption[]) : [],
    }));

    // Validate recognizable Brazilian municipality/UF answers against IBGE before persistence.
    const locationFields = findGeoIntelligenceLocationFields(questions);
    const locationPairs = collectGeoIntelligenceLocationAnswerPairs(questions, submittedAnswers);
    const requestCountry = (getRequestHeader("x-vercel-ip-country") ?? "").trim().toUpperCase();
    if (requestCountry === "BR") {
      for (const key of [...locationFields.cityKeys, ...locationFields.combinedKeys]) {
        const value = submittedAnswers[key];
        if (typeof value === "string" && value.trim() &&
          !locationPairs.some((pair) => pair.cityKey === key || pair.combinedKey === key)) {
          throw new Error("Informe município e UF juntos para validar a localização.");
        }
      }
    }
    let answerMunicipality: GeoIntelligenceMunicipality | null = null;
    for (const pair of locationPairs) {
      const state = normalizeGeoIntelligenceUF(pair.state);
      if (!state) {
        if (requestCountry === "BR" && /^[a-z]{2}$/i.test(pair.state)) {
          throw new Error("Informe uma UF brasileira válida para a cidade selecionada.");
        }
        continue; // Foreign jurisdictions remain manually editable.
      }
      let municipality: GeoIntelligenceMunicipality | null = null;
      try {
        municipality = await resolveGeoIntelligenceMunicipality(pair.city, state);
      } catch {
        throw new Error("Não foi possível validar o município agora. Tente novamente.");
      }
      if (!municipality) {
        throw new Error("A cidade e a UF informadas não correspondem a um município brasileiro.");
      }
      if (pair.cityKey) submittedAnswers[pair.cityKey] = municipality.city;
      if (pair.stateKey) submittedAnswers[pair.stateKey] = municipality.state;
      if (pair.combinedKey) submittedAnswers[pair.combinedKey] = `${municipality.city}/${municipality.state}`;
      answerMunicipality = municipality;
    }

    const portfolioOrigin = data.client_metadata?.client_key
      ? portfolioConversionOrigin(data.client_metadata.page_url, data.client_metadata.cta_id,
          data.client_metadata.funnel_intent, { ...(data.client_metadata.utm ?? {}), gclid: data.client_metadata.gclid, fbclid: data.client_metadata.fbclid })
      : null;

    // ---- metadata ----
    let ip: string | null = null;
    try { ip = getRequestIP({ xForwardedFor: true }) ?? null; } catch { /* no req ctx */ }
    let user_agent = ""; let referrer = "";
    try {
      const req = getRequest();
      user_agent = req.headers.get("user-agent") ?? "";
      referrer = getRequestHeader("referer") ?? "";
    } catch { /* */ }
    // Antiabuso: teto generoso por IP para envios públicos. Nenhum lead é
    // descartado em silêncio — quem excede recebe erro explícito.
    const { allowPublicIntake } = await import("@/lib/public-intake-throttle.server");
    if (!(await allowPublicIntake("funnel_submit", ip))) {
      throw new Error("Muitos envios seguidos. Aguarde alguns minutos e tente novamente.");
    }

    const geo = await lookupGeo();
    const metadata: Record<string, unknown> = {
      user_agent,
      referrer: portfolioOrigin ? portfolioConversionOrigin(data.client_metadata?.referrer ?? referrer, null, null).pageUrl : data.client_metadata?.referrer ?? referrer,
      page_url: portfolioOrigin ? portfolioOrigin.pageUrl : data.client_metadata?.page_url,
      utm: portfolioOrigin ? portfolioOrigin.attribution : data.client_metadata?.utm ?? {},
      gclid: portfolioOrigin ? portfolioOrigin.attribution.gclid : data.client_metadata?.gclid,
      fbclid: portfolioOrigin ? portfolioOrigin.attribution.fbclid : data.client_metadata?.fbclid,
      ...(portfolioOrigin ? { cta_id: portfolioOrigin.ctaId, funnel_intent: portfolioOrigin.intent,
        review_confirmed: data.client_metadata?.review_confirmed === true } : {}),
      started_at: data.client_metadata?.started_at,
      // Identificador técnico da sessão de telemetria (sem PII), quando o
      // cliente o envia: é o que liga o lead à origem já medida.
      ...(data.client_metadata?.session_id ? { session_id: data.client_metadata.session_id } : {}),
      ...(data.client_metadata?.client_key
        ? { client_key: data.client_metadata.client_key }
        : {}),
      ...(data.client_metadata?.order_context &&
      Object.values(data.client_metadata.order_context).some((v) => typeof v === "string" && v)
        ? { order_context: data.client_metadata.order_context }
        : {}),
      completed_at: new Date().toISOString(),
      ...geo,
      ...(answerMunicipality ? {
        submitted_location: {
          city: answerMunicipality.city,
          state: answerMunicipality.state,
          municipality_ibge_id: answerMunicipality.id,
        },
      } : {}),
    };

    // pull contact fields
    const contact_name = (submittedAnswers.nome ?? submittedAnswers.name ?? null) as string | null;
    const contact_email = (submittedAnswers.email ?? null) as string | null;
    const answeredPhone = (submittedAnswers.telefone ?? submittedAnswers.phone ?? submittedAnswers.whatsapp ?? null) as string | null;

    const { normalizeRecoveryPhone, RECOVERY_CONTACT_PURPOSE } = await import(
      "@/lib/lead-recoverability"
    );
    const recoveryPhone = normalizeRecoveryPhone(data.recovery_contact ?? null);
    const contact_phone = answeredPhone || recoveryPhone;
    if (recoveryPhone && !answeredPhone) {
      metadata.recovery_contact_kind = "whatsapp";
      metadata.recovery_contact_purpose = RECOVERY_CONTACT_PURPOSE;
      metadata.recovery_contact_collected_at = new Date().toISOString();
    }

    // ---- Internal notification metadata ----
    const wa = (form.whatsapp_config ?? {}) as Record<string, unknown>;
    const { resolveOperationalWhatsAppContact } = await import("@/lib/whatsapp-redirect.server");
    // A opção WhatsApp do formulário é um alerta operacional da 0WEB.
    // Para a Dona Garimpeira, nunca encaminhar conteúdo/PII do lead ao
    // WhatsApp institucional; o único destino futuro é o clientKey próprio,
    // resolvido após a gravação pela rotina de token.
    const operationalAlert =
      form.slug !== "funnel-dona-garimpeira-brecho" && wa.enabled && !data.client_metadata?.client_key
        ? resolveOperationalWhatsAppContact()
        : null;
    const answersText = fmtAnswers(submittedAnswers, questions);
    const metadataText = fmtMetadata(metadata);
    const whatsapp_user_url: string | null = null;

    // ---- Scoring + tags ----
    const scoring = scoreLead(submittedAnswers);

    // ---- Insert lead: sempre antes da decisão de redirect ----
    const { data: lead, error: insErr } = await supabaseAdmin
      .from("dynamic_form_leads")
      .insert({
        form_id: form.id,
        answers_json: submittedAnswers,
        metadata_json: metadata as any,
        contact_name, contact_email, contact_phone,
        whatsapp_user_url,
        whatsapp_alert_status: operationalAlert ? "pending" : "disabled",
        score: scoring.score,
        score_breakdown: scoring.breakdown,
        tags: scoring.tags,
        intent_level: scoring.intent,
        pipeline_stage: scoring.intent === "hot" ? "qualificado" : "novo",
      } as any)
      .select("id")
      .single();
    if (insErr) throw new Error(insErr.message);

    // ---- Internal alert (best-effort, non-blocking semantics) ----
    let alertStatus: "sent" | "failed" | "disabled" = "disabled";
    let alertError: string | null = null;
    if (operationalAlert) {
      try {
        const tpl = (wa.alert_message_template as string) ||
          "*Novo lead — {{form}}*\n\n{{answers}}\n\n{{metadata}}";
        const msg = applyTemplate(tpl, { answers: answersText, metadata: metadataText, form: form.name });

        const baseUrl = (wa.api_base_url as string) || process.env.UAZAPI_BASE_URL || "";
        const alertToken = (wa.api_token as string) || process.env.UAZAPI_TOKEN || "";
        const provider = (wa.provider as string) || "uazapi";

        if (baseUrl && alertToken && provider === "uazapi") {
          const r = await fetch(`${baseUrl.replace(/\/$/, "")}/send/text`, {
            method: "POST",
            headers: { "Content-Type": "application/json", token: alertToken },
            body: JSON.stringify({ number: operationalAlert.digits, text: msg }),
            signal: AbortSignal.timeout(5000),
          });
          if (!r.ok) { alertStatus = "failed"; alertError = `HTTP ${r.status}`; }
          else { alertStatus = "sent"; }
        } else {
          alertStatus = "failed";
          alertError = "Provider/credenciais não configurados";
        }
      } catch (e) {
        alertStatus = "failed";
        alertError = e instanceof Error ? e.message : "Erro desconhecido";
      }

      await supabaseAdmin.from("dynamic_form_leads").update({
        whatsapp_alert_status: alertStatus,
        whatsapp_alert_error: alertError,
        whatsapp_alert_sent_at: alertStatus === "sent" ? new Date().toISOString() : null,
      }).eq("id", lead.id);
    }

    // ---- Tokenized WhatsApp redirect (funnel-first) ----
    const { createWhatsAppRedirectToken, hashIp, makeProtocol } = await import(
      "@/lib/whatsapp-redirect.server"
    );
    const protocol = makeProtocol();
    // O protocolo fica junto do lead para que o painel possa acompanhar a
    // requisição pelo mesmo código mostrado ao visitante.
    metadata.protocol = protocol;
    await supabaseAdmin
      .from("dynamic_form_leads")
      .update({ metadata_json: metadata as any })
      .eq("id", lead.id);

    // Best-effort: associate a client-created funnel session (if any).
    const clientSessionId = (data.client_metadata as unknown as { session_id?: string } | undefined)?.session_id;
    let funnelSessionUuid: string | null = null;
    if (clientSessionId && typeof clientSessionId === "string" && clientSessionId.length >= 4) {
      const { data: sess } = await supabaseAdmin
        .from("visitor_funnel_sessions" as never)
        .select("id")
        .eq("session_id", clientSessionId)
        .maybeSingle();
      if (sess && (sess as { id: string }).id) {
        funnelSessionUuid = (sess as { id: string }).id;
        await supabaseAdmin
          .from("visitor_funnel_sessions" as never)
          .update({
            status: "form_submitted",
            submitted_at: new Date().toISOString(),
            protocol,
          } as never)
          .eq("session_id", clientSessionId);
      }
    }

    const clientKey = (data.client_metadata?.client_key ?? null) as string | null;
    const { decideLeadRecoverability } = await import("@/lib/lead-recoverability");
    const {
      getPortfolioWhatsAppChannelStateAsync,
      getWhatsAppDestinationDigits,
    } = await import("@/lib/whatsapp-redirect.server");
    const destinationStatus = clientKey
      ? await getPortfolioWhatsAppChannelStateAsync(clientKey as never)
      : getWhatsAppDestinationDigits()
        ? ("CONFIGURED" as const)
        : ("NOT_CONFIGURED" as const);
    const destinationConfigured = destinationStatus === "CONFIGURED";

    const tokenResult = destinationConfigured
      ? await createWhatsAppRedirectToken({
          leadId: lead.id,
          funnelSessionId: funnelSessionUuid,
          ipHash: hashIp(ip),
        })
      : ({ ok: false as const, redirectPath: null });
    const redirectPath = tokenResult.ok ? tokenResult.redirectPath : null;

    const hasRecoverableContact = Boolean(
      normalizeRecoveryPhone(contact_phone ?? null) || contact_email,
    );
    const decision = decideLeadRecoverability({
      destinationConfigured,
      hasRecoverableContact,
      failureReason: destinationConfigured && !tokenResult.ok ? "token_creation_failed" : null,
    });
    const { recordLeadDelivery } = await import("@/lib/lead-delivery-ledger.server");
    await recordLeadDelivery({
      leadId: lead.id as string,
      clientKey,
      destinationStatus: destinationConfigured ? "CONFIGURED" : "NOT_CONFIGURED",
      deliveryStatus: decision.deliveryStatus,
      recoverability: decision.recoverability,
      hasRecoverableContact,
      failureReason: destinationConfigured
        ? tokenResult.ok
          ? null
          : "token_creation_failed"
        : "missing_client_whatsapp_number",
    });

    return {
      success: true as const,
      submissionId: lead.id,
      protocol,
      redirectPath,
      redirectAvailable: tokenResult.ok,
      nextPath: "/obrigado" as const,
      alert_status: alertStatus,
      deliveryState: decision.deliveryStatus,
      recoverability: decision.recoverability,
      // Portfolio sem WhatsApp é lead-only e conclui normalmente. A exigência
      // de contato de recuperação fica restrita aos fluxos institucionais.
      requiresRecoveryContact: clientKey ? false : decision.requiresRecoveryContact,
    };
  });

/**
 * Compatibilidade para fluxos institucionais que ainda podem anexar um meio de
 * retorno a um lead já salvo. Portfolios não dependem deste passo para concluir.
 */
export const attachFunnelRecoveryContact = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z.object({
      lead_id: z.string().uuid(),
      contact: z.string().max(40),
      client_key: z.enum(PORTFOLIO_CLIENT_KEYS).optional(),
    }).parse(data),
  )
  .handler(async ({ data }) => {
    const { normalizeRecoveryPhone, RECOVERY_CONTACT_PURPOSE, decideLeadRecoverability } =
      await import("@/lib/lead-recoverability");
    const phone = normalizeRecoveryPhone(data.contact);
    if (!phone) return { ok: false as const, reason: "invalid_contact" as const };

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: lead } = await supabaseAdmin
      .from("dynamic_form_leads")
      .select("id, metadata_json")
      .eq("id", data.lead_id)
      .maybeSingle();
    if (!lead) return { ok: false as const, reason: "not_found" as const };

    const metadata = {
      ...((lead.metadata_json ?? {}) as Record<string, unknown>),
      recovery_contact_kind: "whatsapp",
      recovery_contact_purpose: RECOVERY_CONTACT_PURPOSE,
      recovery_contact_collected_at: new Date().toISOString(),
    };
    const { error } = await supabaseAdmin
      .from("dynamic_form_leads")
      .update({ contact_phone: phone, metadata_json: metadata as never })
      .eq("id", data.lead_id);
    if (error) return { ok: false as const, reason: "persist_failed" as const };

    const decision = decideLeadRecoverability({
      destinationConfigured: false,
      hasRecoverableContact: true,
    });
    const { recordLeadDelivery } = await import("@/lib/lead-delivery-ledger.server");
    await recordLeadDelivery({
      leadId: data.lead_id,
      clientKey: data.client_key ?? null,
      destinationStatus: "NOT_CONFIGURED",
      deliveryStatus: decision.deliveryStatus,
      recoverability: decision.recoverability,
      hasRecoverableContact: true,
      failureReason: "missing_client_whatsapp_number",
    });
    return { ok: true as const, recoverability: decision.recoverability };
  });

/**
 * Envia os cinco passos dos portfólios de clientes para o mesmo handoff
 * tokenizado usado pelos funis oficiais. O destinatário é resolvido pelo
 * clientKey a partir do dado versionado do próprio portfolio.
 */
const softText = (max: number) =>
  z.preprocess(
    (v) => (typeof v === "string" ? v.slice(0, max) : v),
    z.string().max(max),
  );

export const submitPortfolioQuiz = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => z.object({
    clientKey: portfolioRoutingKeySchema,
    studioName: z.string().min(1).max(100),
    recipientName: z.string().min(1).max(80),
    mode: z.enum(["booking", "proposal"]),
    proposalKind: z.enum(["campaign", "service"]).default("service"),
    funnelIntent: z.enum(PORTFOLIO_FUNNEL_INTENTS).optional(),
    locale: z.enum(["pt-BR", "es-CL"]).optional(),
    pageUrl: z.string().url().max(500).optional(),
    ctaId: z.string().max(160).optional(),
    attribution: z.record(z.string(), z.string().max(255)).optional(),
    reviewConfirmed: z.boolean().optional(),
    sessionId: z.string().min(4).max(120).optional(),
    visitorId: z.string().min(4).max(120).optional(),
    orderContext: z.object({
      order_items: softText(8000).optional(),
      order_total: softText(120).optional(),
      fulfillment: softText(120).optional(),
      customer_note: softText(2000).optional(),
    }).optional(),
    // Campos opcionais para clientes legados; Infinito Spa exige ambos server-side.
    contactName: softText(120).optional(),
    recoveryContact: z.string().max(40).optional(),
    previewLocation: softText(120).optional(),
    answers: z.object({
      service: softText(8000),
      experience: softText(400),
      period: softText(400),
      timing: softText(400),
      note: softText(2000),
    }),
  }).parse(data))

  .handler(async ({ data }) => {
    if (isPortfolioInformationOnly(data.clientKey)) throw new Error("Demonstração informativa: captação não autorizada.");
    // Clientes com formulário dedicado não podem cair no funil legado.
    if (data.clientKey === "infinito-spa") {
      throw new Error("Use o formulário próprio da Infinito Spa.");
    }
    // A Dona Garimpeira só recebe leads pelo formulário próprio, com ciência de privacidade.
    if (data.clientKey === DONA_GARIMPEIRA_CLIENT_KEY) {
      throw new Error("Use o formulário próprio da Dona Garimpeira.");
    }

    // JK uses its own explicit order review (documented assisted-order exception).
    const assistedOrder = data.clientKey === "jk-delicias-gourmet" && data.funnelIntent === "pedido" && Boolean(data.orderContext?.order_items);
    if (data.reviewConfirmed !== true && !assistedOrder) throw new Error("Revise e confirme a solicitação antes de continuar.");

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const routingKind = await resolvePortfolioRoutingKind(supabaseAdmin as any, data.clientKey);
    if (!routingKind) throw new Error("Projeto de portfólio não registrado.");

    const orderContext = {
      order_items: data.orderContext?.order_items || data.answers.service || undefined,
      order_total: data.orderContext?.order_total || undefined,
      fulfillment: data.orderContext?.fulfillment || data.answers.period || undefined,
      customer_note: data.orderContext?.customer_note || data.answers.note || undefined,
    };
    const hasOrderContext = Object.values(orderContext).some(Boolean);
    const clientFunnelSlug = `portfolio-${data.clientKey}`;
    const clientFunnelSlugAlt = `funnel-${data.clientKey}`;
    const funnelSlugs =
      routingKind === "managed"
        ? [clientFunnelSlug, clientFunnelSlugAlt]
        : [clientFunnelSlug, clientFunnelSlugAlt, "funnel-service"];
    const { data: forms, error: formError } = await supabaseAdmin
      .from("dynamic_forms")
      .select("id, slug, config_json")
      .in("slug", funnelSlugs)
      .eq("status", "published");
    if (formError) throw new Error("Funil de atendimento indisponível");
    let form =
      (forms ?? []).find((f) => f.slug === clientFunnelSlug) ??
      (forms ?? []).find((f) => f.slug === clientFunnelSlugAlt) ??
      (routingKind === "legacy"
        ? (forms ?? []).find((f) => f.slug === "funnel-service")
        : undefined);
    // Projetos managed publicados antes do funil individual não têm a linha própria.
    // Provisiona o funil isolado do próprio clientKey (nunca compartilhado) para não perder o lead.
    if (!form && routingKind === "managed") {
      const { data: owned } = await supabaseAdmin
        .from("dynamic_forms")
        .select("id, slug, config_json")
        .eq("slug", clientFunnelSlug)
        .maybeSingle();
      const ownedConfig =
        owned?.config_json && typeof owned.config_json === "object" && !Array.isArray(owned.config_json)
          ? (owned.config_json as Record<string, unknown>)
          : {};
      if (!owned || ownedConfig.portfolio_managed === true) {
        const { data: provisioned } = await supabaseAdmin
          .from("dynamic_forms")
          .upsert(
            {
              slug: clientFunnelSlug,
              name: data.studioName || data.clientKey,
              description: `Funil individual do portfolio ${data.clientKey}`,
              status: "published",
              config_json: { ...ownedConfig, portfolio_managed: true, client_key: data.clientKey },
            },
            { onConflict: "slug" },
          )
          .select("id, slug, config_json")
          .maybeSingle();
        if (provisioned) form = provisioned;
      }
    }
    if (!form || !portfolioSubmissionAllowed(form.slug, data.clientKey, form.config_json)) throw new Error("Funil de atendimento indisponível");

    let ip: string | null = null;
    let pageUrl = "";
    try {
      ip = getRequestIP({ xForwardedFor: true }) ?? null;
      pageUrl = getRequest().url;
    } catch { /* request context unavailable in tests */ }

    const { allowPublicIntake } = await import("@/lib/public-intake-throttle.server");
    if (!(await allowPublicIntake("portfolio_quiz_submit", ip))) {
      throw new Error("Muitos envios seguidos. Aguarde alguns minutos e tente novamente.");
    }

    const geo = await lookupGeo();
    const { normalizeRecoveryPhone, decideLeadRecoverability, RECOVERY_CONTACT_PURPOSE } =
      await import("@/lib/lead-recoverability");
    const recoveryPhone = normalizeRecoveryPhone(data.recoveryContact ?? null, data.locale ?? "pt-BR");
    const contactName = data.contactName?.trim() || null;
    if (data.clientKey === "infinito-spa" && !contactName) {
      throw new Error("Ingresa tu nombre para registrar la consulta.");
    }
    if (data.clientKey === "infinito-spa" && !recoveryPhone) {
      throw new Error("Ingresa un WhatsApp chileno válido para registrar la consulta.");
    }

    const origin = portfolioConversionOrigin(data.pageUrl ?? pageUrl, data.ctaId ?? `portfolio_quiz:${data.clientKey}`, data.funnelIntent ?? data.mode, data.attribution);
    const quizMetadata: Record<string, unknown> = {
      source: "portfolio_client",
      client_key: data.clientKey,
      funnel_slug: `portfolio-${data.clientKey}`,
      studio_name: data.studioName,
      recipient_name: data.recipientName,
      mode: data.mode,
      proposal_kind: data.proposalKind,
      ...(data.funnelIntent ? { funnel_intent: data.funnelIntent } : {}),
      ...(data.locale ? { locale: data.locale } : {}),
      ...(hasOrderContext ? { order_context: orderContext } : {}),
      completed_at: new Date().toISOString(),
      page_url: origin.pageUrl,
      cta_id: origin.ctaId,
      utm: origin.attribution,
      gclid: origin.attribution.gclid,
      fbclid: origin.attribution.fbclid,
      ...(data.reviewConfirmed === true ? { review_confirmed: true } : {}),
      ...(data.previewLocation ? { preview_location: data.previewLocation } : {}),
      ...(data.sessionId ? { session_id: data.sessionId } : {}),
      ...(data.visitorId ? { visitor_id: data.visitorId } : {}),
      ...(geo.city ? { city: geo.city } : {}),
      ...(geo.region ? { region: geo.region } : {}),
      ...(geo.municipality_ibge_id ? { municipality_ibge_id: geo.municipality_ibge_id } : {}),
      ...(geo.geo_source ? { geo_source: geo.geo_source } : {}),
      ...(recoveryPhone
        ? {
            recovery_contact_kind: "whatsapp",
            recovery_contact_purpose: RECOVERY_CONTACT_PURPOSE,
            recovery_contact_collected_at: new Date().toISOString(),
          }
        : {}),
    };

    // O lead é persistido antes da resolução do canal.
    const { data: lead, error: leadError } = await supabaseAdmin
      .from("dynamic_form_leads")
      .insert({
        form_id: form.id,
        answers_json: data.answers,
        metadata_json: quizMetadata,
        contact_name: contactName,
        contact_email: null,
        contact_phone: recoveryPhone,
        whatsapp_user_url: null,
        whatsapp_alert_status: "disabled",
      } as any)
      .select("id")
      .single();
    if (leadError || !lead) throw new Error("Não foi possível registrar a solicitação");

    const { createWhatsAppRedirectToken, hashIp, makeProtocol, getPortfolioWhatsAppChannelStateAsync } =
      await import("@/lib/whatsapp-redirect.server");
    const { recordLeadDelivery } = await import("@/lib/lead-delivery-ledger.server");
    const protocol = makeProtocol();
    // Protocolo junto do lead: é como o painel acompanha a mesma requisição
    // que o visitante viu na tela.
    quizMetadata.protocol = protocol;
    await supabaseAdmin
      .from("dynamic_form_leads")
      .update({ metadata_json: quizMetadata as any })
      .eq("id", lead.id);
    const channel = await getPortfolioWhatsAppChannelStateAsync(data.clientKey);
    const decision = decideLeadRecoverability({
      destinationConfigured: channel === "CONFIGURED",
      hasRecoverableContact: Boolean(recoveryPhone),
    });

    if (channel !== "CONFIGURED") {
      // Lead-only é um estado válido do portfolio. Não há incidente de roteamento
      // nem obrigação de pedir outro WhatsApp ao visitante.
      await recordLeadDelivery({
        leadId: lead.id as string,
        clientKey: data.clientKey,
        destinationStatus: channel,
        deliveryStatus: decision.deliveryStatus,
        recoverability: decision.recoverability,
        hasRecoverableContact: Boolean(recoveryPhone),
        failureReason: null,
      });
      return {
        redirectPath: null,
        protocol,
        whatsappChannel: channel,
        deliveryState: decision.deliveryStatus,
        recoverability: decision.recoverability,
        requiresRecoveryContact: false,
      };
    }

    const token = await createWhatsAppRedirectToken({ leadId: lead.id, ipHash: hashIp(ip) });
    if (!token.ok) {
      const failed = decideLeadRecoverability({
        destinationConfigured: true,
        hasRecoverableContact: Boolean(recoveryPhone),
        failureReason: "token_creation_failed",
      });
      await recordLeadDelivery({
        leadId: lead.id as string,
        clientKey: data.clientKey,
        destinationStatus: channel,
        deliveryStatus: failed.deliveryStatus,
        recoverability: failed.recoverability,
        hasRecoverableContact: Boolean(recoveryPhone),
        failureReason: "token_creation_failed",
      });
      return {
        redirectPath: null,
        protocol,
        whatsappChannel: "NOT_CONFIGURED" as const,
        deliveryState: failed.deliveryStatus,
        recoverability: failed.recoverability,
        requiresRecoveryContact: failed.requiresRecoveryContact,
      };
    }

    await recordLeadDelivery({
      leadId: lead.id as string,
      clientKey: data.clientKey,
      destinationStatus: channel,
      deliveryStatus: decision.deliveryStatus,
      recoverability: decision.recoverability,
      hasRecoverableContact: Boolean(recoveryPhone),
    });

    return {
      redirectPath: token.redirectPath,
      protocol,
      whatsappChannel: channel,
      deliveryState: decision.deliveryStatus,
      recoverability: decision.recoverability,
      requiresRecoveryContact: false,
    };
  });

/**
 * Estado público do canal do portfolio. Sem PII: nunca devolve número.
 * A UI usa apenas para saber se haverá redirect; ausência de número não exige
 * coleta adicional para concluir o funil.
 */
export const getPortfolioFunnelDelivery = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) =>
    z.object({ clientKey: portfolioRoutingKeySchema }).parse(data),
  )
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const routingKind = await resolvePortfolioRoutingKind(supabaseAdmin as any, data.clientKey);
    if (!routingKind) throw new Error("Projeto de portfólio não registrado.");
    const { getPortfolioWhatsAppChannelStateAsync } = await import(
      "@/lib/whatsapp-redirect.server"
    );
    const channel = await getPortfolioWhatsAppChannelStateAsync(data.clientKey);
    const destinationConfigured = channel === "CONFIGURED";
    return {
      destinationConfigured,
      leadOnly: !destinationConfigured,
      requiresRecoveryContact: false,
    };
  });
