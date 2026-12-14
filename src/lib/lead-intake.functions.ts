import { createServerFn } from "@tanstack/react-start";
import { getRequest, getRequestHeader, getRequestIP } from "@tanstack/react-start/server";
import { createClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import { resolveGeoIntelligenceMunicipality } from "@/lib/geo-intelligence-location.server";
import {
  normalizeGeoIntelligenceText,
  normalizeGeoIntelligenceUF,
  parseVercelGeoIntelligenceHint,
  type GeoIntelligenceMunicipality,
} from "@/lib/geo-intelligence-location";
import { z } from "zod";
import {
  buildGeoIntelligenceLeadRecord,
  isGeoIntelligenceUF,
  isGeoIntelligencePhone,
  type GeoIntelligenceAttribution,
  type GeoIntelligenceFormAnswers,
} from "@/lib/geo-intelligence-funnel";

const leadInput = z.object({
  name: z.string().max(200).nullable().optional(),
  email: z.string().email().max(200).nullable().optional(),
  phone: z.string().max(40).nullable().optional(),
  company: z.string().max(200).nullable().optional(),
  source: z.string().max(80).nullable().optional(),
  landing_page: z.string().max(500).nullable().optional(),
  hero_variant: z.string().max(80).nullable().optional(),
  cta_variant: z.string().max(80).nullable().optional(),
  utm_source: z.string().max(255).nullable().optional(),
  utm_medium: z.string().max(255).nullable().optional(),
  utm_campaign: z.string().max(255).nullable().optional(),
  utm_term: z.string().max(255).nullable().optional(),
  utm_content: z.string().max(255).nullable().optional(),
  gclid: z.string().max(255).nullable().optional(),
  fbclid: z.string().max(255).nullable().optional(),
  referrer: z.string().max(500).nullable().optional(),
  offer_slug: z.string().max(160).nullable().optional(),
  audience_tag: z.string().max(160).nullable().optional(),
  payload_json: z.unknown().nullable().optional(),
});

async function requestFingerprint() {
  let value = "unknown";
  try {
    value = getRequestHeader("cf-connecting-ip")
      ?? getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim()
      ?? getRequest().headers.get("user-agent")
      ?? "unknown";
  } catch { /* prerender/test */ }
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(`lead-intake:${value}`));
  return Array.from(new Uint8Array(digest)).map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

type VerifiedLeadGeoLocation = GeoIntelligenceMunicipality & {
  source: "ip" | "manual" | "gps";
};

function requestGeoIntelligenceHint() {
  return parseVercelGeoIntelligenceHint({
    country: getRequestHeader("x-vercel-ip-country") ?? null,
    region: getRequestHeader("x-vercel-ip-country-region") ?? null,
    city: getRequestHeader("x-vercel-ip-city") ?? null,
  });
}

/** Resolve only a canonical city/UF pair from the current request; never stores IP or coordinates. */
async function resolveRequestGeoLocation(): Promise<VerifiedLeadGeoLocation | null> {
  const hint = requestGeoIntelligenceHint();
  if (!hint) return null;
  try {
    const municipality = await resolveGeoIntelligenceMunicipality(hint.city, hint.state);
    return municipality ? { ...municipality, source: "ip" } : null;
  } catch {
    return null;
  }
}

/** Client locality is accepted only after IBGE validation; an IP claim must also match this request. */
async function verifySubmittedGeoLocation(value: unknown): Promise<VerifiedLeadGeoLocation | null> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null;
  const raw = value as Record<string, unknown>;
  const city = typeof raw.city === "string" ? raw.city.trim() : "";
  const state = normalizeGeoIntelligenceUF(typeof raw.state === "string" ? raw.state : null);
  const id = Number(raw.municipality_ibge_id ?? raw.municipalityIbgeId);
  const source = raw.source;
  if (!city || !state || !Number.isSafeInteger(id) || id <= 0 ||
    (source !== "ip" && source !== "manual" && source !== "gps")) return null;

  try {
    const municipality = await resolveGeoIntelligenceMunicipality(city, state);
    if (!municipality || municipality.id !== id) return null;
    if (source === "ip") {
      const hint = requestGeoIntelligenceHint();
      if (!hint || hint.state !== municipality.state ||
        normalizeGeoIntelligenceText(hint.city) !== normalizeGeoIntelligenceText(municipality.city)) return null;
    }
    return { ...municipality, source };
  } catch {
    return null;
  }
}

function serializeLeadGeoLocation(location: VerifiedLeadGeoLocation) {
  return {
    city: location.city,
    state: location.state,
    municipality_ibge_id: location.id,
    source: location.source,
  };
}

/** Sanitize optional locality metadata without blocking lead capture when GeoIP/IBGE is unavailable. */
async function sanitizePublicLeadGeoPayload(value: unknown): Promise<unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  const payload = { ...(value as Record<string, unknown>) };

  if (Object.prototype.hasOwnProperty.call(payload, "geo_location")) {
    const location = payload.geo_location == null
      ? await resolveRequestGeoLocation()
      : await verifySubmittedGeoLocation(payload.geo_location);
    payload.geo_location = location ? serializeLeadGeoLocation(location) : null;
  }

  const flatGeoKeys = ["geo_city", "geo_region", "geo_municipality_ibge_id", "geo_source"];
  if (flatGeoKeys.some((key) => Object.prototype.hasOwnProperty.call(payload, key))) {
    const location = await verifySubmittedGeoLocation({
      city: payload.geo_city,
      state: payload.geo_region,
      municipality_ibge_id: payload.geo_municipality_ibge_id,
      source: payload.geo_source,
    });
    if (location) {
      payload.geo_city = location.city;
      payload.geo_region = location.state;
      payload.geo_country = "BR";
      payload.geo_municipality_ibge_id = location.id;
      payload.geo_source = location.source;
    } else {
      for (const key of [...flatGeoKeys, "geo_country"]) delete payload[key];
    }
  }

  return payload;
}


// Best-effort por instância; a RLS do Supabase continua sendo a barreira de escrita.
const leadRateBuckets = new Map<string, number[]>();
function allowPublicLeadIntake(fingerprint: string) {
  const now = Date.now();
  const windowMs = 5 * 60 * 1000;
  const recent = (leadRateBuckets.get(fingerprint) ?? []).filter((stamp) => now - stamp < windowMs);
  if (recent.length >= 12) {
    leadRateBuckets.set(fingerprint, recent);
    return false;
  }
  recent.push(now);
  leadRateBuckets.set(fingerprint, recent);
  if (leadRateBuckets.size > 5000) {
    for (const [key, stamps] of leadRateBuckets) {
      if (!stamps.some((stamp) => now - stamp < windowMs)) leadRateBuckets.delete(key);
    }
  }
  return true;
}

type PublicLeadInput = z.infer<typeof leadInput>;

async function persistPublicLead(data: PublicLeadInput) {
  if (!data.phone && !data.email) return { ok: false as const, reason: "missing_contact" as const };
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
  const { data: allowed } = await supabaseAdmin.rpc("check_and_record_rate_limit", {
    p_scope: "public_lead_intake",
    p_ip_hash: await requestFingerprint(),
    p_window_seconds: 300,
    p_max_hits: 12,
  });
  if (allowed === false) return { ok: false as const, reason: "rate_limited" as const };
  const safePayload = await sanitizePublicLeadGeoPayload(data.payload_json);
  const insert = { ...data, payload_json: safePayload } as Database["public"]["Tables"]["lead_submissions"]["Insert"];
  const { data: row, error } = await supabaseAdmin
    .from("lead_submissions")
    .insert(insert)
    .select("id")
    .single();
  if (error || !row?.id) return { ok: false as const, reason: "db_error" as const };
  return { ok: true as const, leadId: row.id as string };
}

/** Generic legacy intake for existing portfolio funnels; behavior preserved for other clients. */
export const submitPublicLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => leadInput.parse(input))
  .handler(async ({ data }) => {
    // The shared persistence helper writes through the server-only supabaseAdmin client.
    return persistPublicLead(data);
  });


const homeChatbotLeadSchema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(10).max(40),
  service: z.object({
    slug: z.string().max(160),
    name: z.string().max(160),
  }).nullable().optional(),
  profile: z.string().max(120).nullable().optional(),
  deadline: z.string().max(120).nullable().optional(),
  consent: z.literal(true),
  attribution: z.object({
    page_path: z.string().max(1000),
    page_url: z.string().max(2000),
    referrer: z.string().max(2000).optional(),
    utm_source: z.string().max(500),
    utm_medium: z.string().max(500),
    utm_campaign: z.string().max(500),
    utm_term: z.string().max(500).optional(),
    utm_content: z.string().max(500).optional(),
  }).optional(),
  sourceUrl: z.string().max(2000).optional(),
  geoLocation: z.object({
    city: z.string().trim().min(2).max(120),
    state: z.string().trim().length(2),
    municipalityIbgeId: z.number().int().positive(),
    source: z.enum(["ip", "manual", "gps"]),
  }).nullable().optional(),
});

/** Home chatbot keeps the existing dynamic_form_leads destination but validates locality server-side. */
export const submitHomeChatbotLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => homeChatbotLeadSchema.parse(input))
  .handler(async ({ data }) => {
    if (!isGeoIntelligencePhone(data.phone)) {
      return { ok: false as const, reason: "invalid_phone" as const };
    }

    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: form, error: formError } = await supabaseAdmin
      .from("dynamic_forms")
      .select("id, slug, status")
      .eq("slug", "home-chatbot")
      .maybeSingle();
    if (formError || !form || form.slug !== "home-chatbot" || form.status !== "published") {
      return { ok: false as const, reason: "form_unavailable" as const };
    }

    let ip: string | null = null;
    try { ip = getRequestIP({ xForwardedFor: true }) ?? null; } catch { /* no request context */ }
    const { allowPublicIntake } = await import("@/lib/public-intake-throttle.server");
    if (!(await allowPublicIntake("funnel_submit", ip))) {
      return { ok: false as const, reason: "rate_limited" as const };
    }

    const location = data.geoLocation == null
      ? await resolveRequestGeoLocation()
      : await verifySubmittedGeoLocation(data.geoLocation);
    let userAgent = "";
    try { userAgent = getRequest().headers.get("user-agent") ?? ""; } catch { /* test/prerender */ }
    const submittedAt = new Date().toISOString();
    const answers = {
      servico_escolhido: data.service ?? null,
      perfil: data.profile ?? null,
      prazo: data.deadline ?? null,
      nome: data.name,
      whatsapp: data.phone,
      localidade_visitante: location ? `${location.city}/${location.state}` : null,
      consent_lgpd: true,
      consent_at: submittedAt,
    };
    const metadata = {
      source: "home-chatbot",
      source_url: data.sourceUrl ?? null,
      user_agent: userAgent,
      submitted_at: submittedAt,
      attribution: data.attribution ?? {},
      geo_location: location ? serializeLeadGeoLocation(location) : null,
    };

    const { error: insertError } = await supabaseAdmin
      .from("dynamic_form_leads")
      .insert({
        form_id: form.id,
        contact_name: data.name,
        contact_phone: data.phone,
        answers_json: answers,
        metadata_json: metadata,
      } as Database["public"]["Tables"]["dynamic_form_leads"]["Insert"]);
    if (insertError) return { ok: false as const, reason: "db_error" as const };
    return { ok: true as const };
  });

const geoAnswersSchema = z.object({
  companyName: z.string().trim().min(1).max(200),
  segment: z.string().trim().min(1).max(160),
  mainOffer: z.string().trim().min(1).max(1000),
  city: z.string().trim().min(1).max(120),
  state: z.string().trim().refine(isGeoIntelligenceUF, "UF brasileira inválida"),
  municipalityIbgeId: z.number().int().positive().nullable(),
  locationSource: z.enum(["ip", "ibge"]),
  coverage: z.enum(["local", "regional", "nacional", "internacional"]),
  website: z.string().trim().max(500).default(""),
  instagram: z.string().trim().max(160).default(""),
  customerQuestion: z.string().trim().min(1).max(1200),
  objective: z.string().trim().min(1).max(200),
  digitalPresence: z.array(z.string().max(80)).max(12).default([]),
  contactName: z.string().trim().min(1).max(200),
  consent: z.literal(true),
  email: z.union([z.string().trim().email().max(200), z.literal("")]).default(""),
  phone: z.string().trim().max(40).default(""),
}).refine(
  (answers) => answers.phone ? isGeoIntelligencePhone(answers.phone) : Boolean(answers.email),
  { message: "Informe um e-mail válido ou WhatsApp com DDD.", path: ["phone"] },
);

const geoAttributionSchema = z.object({
  utm_source: z.string().max(255).nullable().optional(),
  utm_medium: z.string().max(255).nullable().optional(),
  utm_campaign: z.string().max(255).nullable().optional(),
  utm_content: z.string().max(255).nullable().optional(),
  utm_term: z.string().max(255).nullable().optional(),
  gclid: z.string().max(255).nullable().optional(),
  fbclid: z.string().max(255).nullable().optional(),
  referrer: z.string().max(500).nullable().optional(),
}).default({});

const geoIntelligenceLeadSchema = z.object({
  answers: geoAnswersSchema,
  attribution: geoAttributionSchema,
  consentedAt: z.string().datetime(),
});

/** Dedicated, server-validated intake for the GEO Intelligence 360° offer. */
export const submitGeoIntelligenceLead = createServerFn({ method: "POST" })
  .validator(geoIntelligenceLeadSchema)
  .handler(async ({ data }) => {
    const submittedAnswers = data.answers as GeoIntelligenceFormAnswers;
    const attribution = data.attribution as GeoIntelligenceAttribution;
    let answers: GeoIntelligenceFormAnswers;

    if (submittedAnswers.locationSource === "ip") {
      const hint = parseVercelGeoIntelligenceHint({
        country: getRequestHeader("x-vercel-ip-country") ?? null,
        region: getRequestHeader("x-vercel-ip-country-region") ?? null,
        city: getRequestHeader("x-vercel-ip-city") ?? null,
      });
      let municipality: GeoIntelligenceMunicipality | null = null;
      try {
        municipality = hint
          ? await resolveGeoIntelligenceMunicipality(hint.city, hint.state)
          : null;
      } catch {
        return { ok: false as const, reason: "location_unavailable" as const };
      }
      if (!hint || !municipality ||
        submittedAnswers.municipalityIbgeId !== municipality.id ||
        hint.state !== submittedAnswers.state ||
        normalizeGeoIntelligenceText(hint.city) !== normalizeGeoIntelligenceText(submittedAnswers.city)) {
        return { ok: false as const, reason: "invalid_location" as const };
      }
      answers = {
        ...submittedAnswers,
        city: municipality.city,
        state: municipality.state,
        municipalityIbgeId: municipality.id,
        locationSource: "ip",
      };
    } else if (submittedAnswers.locationSource === "ibge" && submittedAnswers.municipalityIbgeId !== null) {
      let municipality: GeoIntelligenceMunicipality | null;
      try {
        municipality = await resolveGeoIntelligenceMunicipality(
          submittedAnswers.city,
          submittedAnswers.state,
        );
      } catch {
        return { ok: false as const, reason: "location_unavailable" as const };
      }
      if (!municipality || municipality.id !== submittedAnswers.municipalityIbgeId) {
        return { ok: false as const, reason: "invalid_location" as const };
      }
      answers = {
        ...submittedAnswers,
        city: municipality.city,
        state: municipality.state,
        municipalityIbgeId: municipality.id,
        locationSource: "ibge",
      };
    } else {
      return { ok: false as const, reason: "invalid_location" as const };
    }

    const record = buildGeoIntelligenceLeadRecord(answers, attribution, data.consentedAt);
    return persistPublicLead(record);
  });

/** Only exposes availability, never the operational destination. */
export const getInfinitoSpaWhatsAppAvailability = createServerFn({ method: "GET" })
  .handler(async () => {
    const { isPortfolioWhatsAppEnvironmentConfigured } = await import("@/lib/portfolio-whatsapp-registry.server");
    return { available: isPortfolioWhatsAppEnvironmentConfigured("infinito-spa") };
  });

/** Grava leads públicos usando a chave publishable e a política INSERT do RLS. */
export const submitInfinitoSpaPublicLead = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => leadInput.parse(input))
  .handler(async ({ data }) => {
    if (data.source !== "portfolio:infinito-spa") {
      return { ok: false as const, reason: "invalid_source" as const };
    }
    if (!data.phone && !data.email) return { ok: false as const, reason: "missing_contact" as const };
    if (!allowPublicLeadIntake(await requestFingerprint())) {
      return { ok: false as const, reason: "rate_limited" as const };
    }

    const supabaseUrl = process.env.SUPABASE_URL
      ?? process.env.VITE_SUPABASE_URL
      ?? import.meta.env.VITE_SUPABASE_URL;
    const publishableKey = process.env.SUPABASE_PUBLISHABLE_KEY
      ?? process.env.VITE_SUPABASE_PUBLISHABLE_KEY
      ?? import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;
    if (!supabaseUrl || !publishableKey) {
      return { ok: false as const, reason: "config_error" as const };
    }

    try {
      // The previous Vercel configuration is explicitly excluded for this client.
      // Fail closed rather than writing private inquiries to that project.
      if (new URL(supabaseUrl).hostname === "lxajhxocyqzwwbcfahya.supabase.co") {
        return { ok: false as const, reason: "config_error" as const };
      }
      const publicClient = createClient<Database>(supabaseUrl, publishableKey, {
        auth: { persistSession: false, autoRefreshToken: false },
      });
      const leadId = crypto.randomUUID();
      const insert = {
        id: leadId,
        ...data,
      } as Database["public"]["Tables"]["lead_submissions"]["Insert"];
      const { error } = await publicClient.from("lead_submissions").insert(insert);
      if (error) return { ok: false as const, reason: "db_error" as const };
      return { ok: true as const, leadId };
    } catch {
      return { ok: false as const, reason: "db_error" as const };
    }
  });
