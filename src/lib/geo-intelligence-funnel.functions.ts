import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { Database } from "@/integrations/supabase/types";
import {
  buildGeoIntelligenceMessage,
  getGeoIntelligenceProtocol,
} from "./geo-intelligence-funnel";

const leadInput = z.object({ leadId: z.string().uuid() });

/**
 * Resolve o handoff somente depois de confirmar que o lead foi salvo
 * pela campanha GEO. O número operacional permanece exclusivamente server-side.
 */
export const getGeoIntelligenceHandoff = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => leadInput.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: lead, error } = await supabaseAdmin
      .from("lead_submissions")
      .select("id, name, company, audience_tag, payload_json")
      .eq("id", data.leadId)
      .eq("source", "geo-intelligence-360")
      .eq("offer_slug", "posicionamento-ia")
      .maybeSingle();

    if (error) throw new Error("geo_intelligence_lead_lookup_failed");
    if (!lead) return { ok: false as const, reason: "lead_not_found" as const };

    const { resolveOperationalWhatsAppContact, assembleWaMeUrl } = await import(
      "@/lib/whatsapp-redirect.server"
    );
    const contact = resolveOperationalWhatsAppContact();
    const protocol = getGeoIntelligenceProtocol(lead.id);

    if (!contact) {
      return {
        ok: true as const,
        protocol,
        whatsappUrl: null,
        reason: "channel_not_configured" as const,
      };
    }

    return {
      ok: true as const,
      protocol,
      whatsappUrl: assembleWaMeUrl(contact.digits, buildGeoIntelligenceMessage(lead)),
      reason: "ready" as const,
    };
  });

/**
 * Registra a abertura do handoff, sem afirmar que a mensagem foi enviada.
 * A gravação é best-effort e não bloqueia a abertura do WhatsApp.
 */
export const markGeoIntelligenceHandoffOpened = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => leadInput.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: lead, error } = await supabaseAdmin
      .from("lead_submissions")
      .select("id, payload_json")
      .eq("id", data.leadId)
      .eq("source", "geo-intelligence-360")
      .eq("offer_slug", "posicionamento-ia")
      .maybeSingle();

    if (error || !lead) return { ok: false as const };
    const current =
      lead.payload_json && typeof lead.payload_json === "object" && !Array.isArray(lead.payload_json)
        ? (lead.payload_json as Record<string, unknown>)
        : {};
    const openedAt = new Date().toISOString();
    const payload = {
      ...current,
      whatsapp_handoff_opened_at: openedAt,
    } as Database["public"]["Tables"]["lead_submissions"]["Update"]["payload_json"];

    const { error: updateError } = await supabaseAdmin
      .from("lead_submissions")
      .update({ last_interaction: openedAt, payload_json: payload })
      .eq("id", data.leadId);

    return { ok: !updateError };
  });
