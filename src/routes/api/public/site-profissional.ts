import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { parseGeoIntelligenceLocationQuery } from "@/lib/geo-intelligence-location";

const field = (max: number) => z.string().trim().min(2).max(max);
const tag = z.string().trim().max(255).nullish();
const submission = z.object({
  name: field(100),
  company: z.string().trim().max(140).default(""),
  city: z.string().trim().max(100).default(""),
  segment: z.string().trim().max(100).default(""),
  services: field(600),
  message: z.string().trim().max(1200),
  email: z.union([z.literal(""), z.string().email().max(254)]),
  phone: z.string().regex(/^[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/),
  website: z.literal(""),
  utm_source: tag,
  utm_medium: tag,
  utm_campaign: tag,
  gclid: tag,
  fbclid: tag,
});

// Best-effort per-instance throttle. A shared edge limiter is needed across replicas.
const attempts = new Map<string, { count: number; until: number }>();
function limited(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim();
  if (!ip) return false;
  const now = Date.now();
  if (attempts.size > 5000) for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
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
      POST: async ({ request }) => {
        const native = request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded") ?? false;
        const fail = (status: number, error: string) => native
          ? new Response("Não foi possível enviar o pedido. Volte à página e confira os dados antes de tentar novamente.", { status, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } })
          : Response.json({ error }, { status });
        if (limited(request)) return fail(429, "rate");
        const origin = request.headers.get("origin");
        let sameOrigin = true;
        if (origin) {
          try { sameOrigin = new URL(origin).host === new URL(request.url).host; }
          catch { sameOrigin = false; }
        }
        if (!sameOrigin || request.headers.get("sec-fetch-site") === "cross-site" ||
            (!native && !request.headers.get("content-type")?.startsWith("application/json")))
          return fail(403, "origin");
        if (Number(request.headers.get("content-length")) > 16384) return fail(413, "size");
        const raw = native
          ? await request.formData().then(form => ({
              ...Object.fromEntries(form),
              phone: String(form.get("phone") ?? "").replace(/\D/g, ""),
              ...Object.fromEntries(["utm_source","utm_medium","utm_campaign","gclid","fbclid"].map(key => [key, new URL(request.url).searchParams.get(key)])),
            })).catch(() => null)
          : await request.json().catch(() => null);
        const parsed = submission.safeParse(raw);
        if (!parsed.success) return fail(400, "fields");
        const {
          name,
          company,
          phone,
          email,
          segment,
          services,
          message,
          city,
          utm_source,
          utm_medium,
          utm_campaign,
          gclid,
          fbclid,
        } = parsed.data;
        const success = (body: object, status = 200) => native
          ? new Response(null, { status: 303, headers: { Location: "/site-profissional/obrigado", "Cache-Control": "no-store" } })
          : Response.json(body, { status });
        try {
          let geo: { city: string; state: string; id: number } | null = null;
          if (city) {
            const { resolveGeoIntelligenceMunicipality, searchGeoIntelligenceMunicipalityOptions } =
              await import("@/lib/geo-intelligence-location.server");
            const { findUnambiguousGeoIntelligenceSelection } = await import("@/lib/geo-intelligence-location");
            const place = parseGeoIntelligenceLocationQuery(city);
            geo = place.state
              ? await resolveGeoIntelligenceMunicipality(place.city, place.state)
              : findUnambiguousGeoIntelligenceSelection(city, await searchGeoIntelligenceMunicipalityOptions(city));
            if (!geo) return fail(422, "city");
          }
          const { supabaseAdmin } =
            await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin
            .from("lead_submissions")
            .insert({
              source: "site-profissional",
              landing_page: "/site-profissional",
              status: "novo",
              name,
              company: company || null,
              phone,
              email: email || null,
              utm_source,
              utm_medium,
              utm_campaign,
              gclid,
              fbclid,
              notes: [geo ? geo.city + "/" + geo.state : "", segment, services, message]
                .filter(Boolean)
                .join("\n"),
              payload_json: {
                source: "site-profissional",
                name,
                company,
                email: email || null,
                utm_source,
                utm_medium,
                utm_campaign,
                gclid,
                fbclid,
                city: geo?.city ?? null,
                state: geo?.state ?? null,
                ibge: geo?.id ?? null,
                segment,
                services,
                message,
              },
            })
            .select("id,utm_source,utm_medium,utm_campaign")
            .maybeSingle();
          if (error) {
            console.error("site-profissional: insert", error?.code);
            return fail(503, "storage");
          }
          // leads_dedup_same_day records the payload on the original lead and returns no new row.
          if (!data) return success({ ok: true, created: false });
          const attributed =
            data.utm_source === (utm_source ?? null) &&
            data.utm_medium === (utm_medium ?? null) &&
            data.utm_campaign === (utm_campaign ?? null);
          return success({ ok: true, created: true, attributed }, 201);
        } catch {
          console.error("site-profissional: serviço indisponível");
          return fail(503, "unavailable");
        }
      },
    },
  },
});
