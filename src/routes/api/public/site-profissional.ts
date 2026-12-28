import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { pair, qualified } from "@/lib/site-profissional/choices";
import {
  siteProfessionalAttribution,
  resolveSiteProfessionalOffer,
  SITE_PROFESSIONAL_OFFERS,
} from "@/lib/site-profissional/attribution";

const field = (max: number) => z.string().trim().min(2).max(max);
const tag = z.string().trim().max(255).nullish();
const submission = z.object({
  name: field(100),
  services: field(99),
  city: field(105),
  ibge: z.coerce.number().int().positive(),
  segment: field(99),
  priority: field(99),
  phone: z.string().regex(/^[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/),
  website: z.literal(""),
  // Allowlisted offer id (see attribution.ts); absent = recurring offer.
  // Any other value is rejected instead of inventing a lead source.
  offer: z.enum(["site-profissional", "site-90-por-ano"]).optional(),
  utm_source: tag,
  utm_medium: tag,
  utm_campaign: tag,
  utm_term: tag,
  utm_content: tag,
  gclid: tag,
  fbclid: tag,
});

// Best-effort per-instance throttle. A shared edge limiter is needed across replicas.
const attempts = new Map<string, { count: number; until: number }>();
function limited(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!ip) return false;
  const now = Date.now();
  if (attempts.size > 5000)
    for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  const entry = attempts.get(ip);
  if (!entry || entry.until <= now) {
    if (attempts.size >= 5000) return true;
    attempts.set(ip, { count: 1, until: now + 60000 });
    return false;
  }
  return ++entry.count > 12;
}

export const Route = createFileRoute("/api/public/site-profissional")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const handoff = new URL(request.url).searchParams.get("handoff");
        if (handoff !== null)
          return (
            await import("@/lib/site-profissional/whatsapp-handoff.server")
          ).redeemSiteProfessionalWhatsApp(handoff);
        return (await import("@/lib/site-profissional/native.server")).nativeStep(request);
      },
      POST: async ({ request }) => {
        const native =
          request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded") ??
          false;
        const fail = (status: number, error: string) =>
          native
            ? new Response(
                "Não foi possível enviar o pedido. Volte à página e confira os dados antes de tentar novamente.",
                {
                  status,
                  headers: {
                    "Content-Type": "text/plain; charset=utf-8",
                    "Cache-Control": "no-store",
                  },
                },
              )
            : Response.json({ error }, { status });

        const origin = request.headers.get("origin");
        let sameOrigin = true;
        if (origin) {
          try {
            sameOrigin = new URL(origin).host === new URL(request.url).host;
          } catch {
            sameOrigin = false;
          }
        }
        if (
          !sameOrigin ||
          request.headers.get("sec-fetch-site") === "cross-site" ||
          (!native && !request.headers.get("content-type")?.startsWith("application/json"))
        )
          return fail(403, "origin");
        if (Number(request.headers.get("content-length")) > 16384) return fail(413, "size");
        const form = native ? await request.formData().catch(() => null) : null;
        if (form?.has("_wizard")) {
          const fields = Object.fromEntries(
            Array.from(form, ([key, value]) => [key, String(value)]),
          );
          return (await import("@/lib/site-profissional/native.server")).nativeStep(
            request,
            fields,
          );
        }
        if (limited(request)) return fail(429, "rate");
        const raw = form
          ? {
              ...Object.fromEntries(form),
              phone: String(form.get("phone") ?? "")
                .replace(/\D/g, "")
                .replace(/^55(?=\d{10,11}$)/, ""),
              ...siteProfessionalAttribution(Object.fromEntries(new URL(request.url).searchParams)),
            }
          : await request.json().catch(() => null);
        const parsed = submission.safeParse(raw);
        if (!parsed.success) return fail(400, "fields");
        const offer = resolveSiteProfessionalOffer(parsed.data.offer);
        const {
          name,
          phone,
          segment,
          services,
          priority,
          ibge,
          city,
          utm_source,
          utm_medium,
          utm_campaign,
          utm_term,
          utm_content,
          gclid,
          fbclid,
        } = parsed.data;
        try {
          if (!qualified(services, segment, priority)) return fail(422, "choices");
          const { byId } = await import("@/lib/site-profissional/catalogue");
          const selected = byId.get(ibge);
          if (!selected || pair(selected) !== city) return fail(422, "city");
          const { resolveGeoIntelligenceMunicipality } =
            await import("@/lib/geo-intelligence-location.server");
          const live = await resolveGeoIntelligenceMunicipality(
            selected.city,
            selected.state,
          ).catch(() => null);
          if (live && live.id !== ibge) return fail(422, "city");
          const geo = live ?? selected;
          const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin
            .from("lead_submissions")
            .insert({
              source: offer,
              landing_page: SITE_PROFESSIONAL_OFFERS[offer],
              status: "novo",
              name,
              phone,
              utm_source,
              utm_medium,
              utm_campaign,
              utm_term,
              utm_content,
              gclid,
              fbclid,
              notes: [
                ...(offer === "site-90-por-ano"
                  ? ["Oferta relâmpago: site R$ 90/ano (primeiros 5 até 30/12/2026)"]
                  : []),
                pair(geo),
                "Segmento: " + segment,
                "Necessidade: " + services,
                "Prioridade: " + priority,
              ].join("\n"),
              payload_json: {
                source: offer,
                offer,
                name,
                utm_source,
                utm_medium,
                utm_campaign,
                utm_term,
                utm_content,
                gclid,
                fbclid,
                city: geo.city,
                state: geo.state,
                ibge: geo.id,
                segment,
                services,
                need: services,
                priority,
              },
            })
            .select(
              "id,created_at,utm_source,utm_medium,utm_campaign,utm_term,utm_content,gclid,fbclid",
            )
            .maybeSingle();
          if (error) {
            console.error("site-profissional: insert", error?.code);
            return fail(503, "storage");
          }
          // The same validated, recorded request may continue to WhatsApp whether
          // inserted or deduplicated. Do not create an additional lead or message.
          const { siteProfessionalSuccess, siteProfessionalWhatsApp } =
            await import("@/lib/site-profissional/whatsapp-handoff.server");
          const whatsappPath = siteProfessionalWhatsApp({
            city: pair(geo),
            segment,
            services,
            priority,
          });
          const success = (
            body: { ok: true; created: boolean; attributed?: boolean },
            status = 200,
          ) => siteProfessionalSuccess(native, body, whatsappPath, status);
          // leads_dedup_same_day records the payload on the original lead and returns no new row.
          if (!data) return success({ ok: true, created: false });
          try {
            const { notifyLead } = await import("@/lib/site-profissional/alert.server");
            await notifyLead({
              id: data.id,
              created_at: data.created_at,
              name,
              phone,
              city: pair(geo),
              segment,
              services,
              priority,
              utm_source,
              utm_medium,
              utm_campaign,
            });
          } catch {
            console.error("site-profissional: aviso não confirmado", data.id);
          }
          const attributed =
            data.utm_source === (utm_source ?? null) &&
            data.utm_medium === (utm_medium ?? null) &&
            data.utm_campaign === (utm_campaign ?? null) &&
            data.utm_term === (utm_term ?? null) &&
            data.utm_content === (utm_content ?? null) &&
            data.gclid === (gclid ?? null) &&
            data.fbclid === (fbclid ?? null);
          return success({ ok: true, created: true, attributed }, 201);
        } catch {
          console.error("site-profissional: serviço indisponível");
          return fail(503, "unavailable");
        }
      },
    },
  },
});
