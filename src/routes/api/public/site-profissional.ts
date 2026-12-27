import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import { parseGeoIntelligenceLocationQuery } from "@/lib/geo-intelligence-location";

const field = (max: number) => z.string().trim().min(2).max(max);
const tag = z.string().trim().max(255).nullish();
const submission = z.object({
  name: field(100),
  company: field(140),
  city: field(100),
  segment: field(100),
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

export const Route = createFileRoute("/api/public/site-profissional")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const fail = (status: number, error: string) =>
          Response.json({ error }, { status });
        if (
          !request.headers
            .get("content-type")
            ?.startsWith("application/json") ||
          request.headers.get("sec-fetch-site") === "cross-site"
        )
          return fail(403, "origin");
        if (Number(request.headers.get("content-length")) > 16384)
          return fail(413, "size");
        const parsed = submission.safeParse(
          await request.json().catch(() => null),
        );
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
        try {
          const {
            resolveGeoIntelligenceMunicipality,
            searchGeoIntelligenceMunicipalityOptions,
          } = await import("@/lib/geo-intelligence-location.server");
          const { findUnambiguousGeoIntelligenceSelection } =
            await import("@/lib/geo-intelligence-location");
          const place = parseGeoIntelligenceLocationQuery(city);
          const geo = place.state
            ? await resolveGeoIntelligenceMunicipality(place.city, place.state)
            : findUnambiguousGeoIntelligenceSelection(
                city,
                await searchGeoIntelligenceMunicipalityOptions(city),
              );
          if (!geo) return fail(422, "city");
          const { supabaseAdmin } =
            await import("@/integrations/supabase/client.server");
          const { data, error } = await supabaseAdmin
            .from("lead_submissions")
            .insert({
              source: "site-profissional",
              landing_page: "/site-profissional",
              status: "novo",
              name,
              company,
              phone,
              email: email || null,
              utm_source,
              utm_medium,
              utm_campaign,
              gclid,
              fbclid,
              notes: [geo.city + "/" + geo.state, segment, services, message]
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
                city: geo.city,
                state: geo.state,
                ibge: geo.id,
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
          if (!data) return Response.json({ ok: true, created: false });
          const attributed =
            data.utm_source === (utm_source ?? null) &&
            data.utm_medium === (utm_medium ?? null) &&
            data.utm_campaign === (utm_campaign ?? null);
          return Response.json(
            { ok: true, created: true, attributed },
            { status: 201 },
          );
        } catch {
          console.error("site-profissional: serviço indisponível");
          return fail(503, "unavailable");
        }
      },
    },
  },
});
