import { supabaseAdmin } from "@/integrations/supabase/client.server";

type Lead = {
  id: string;
  created_at: string;
  name: string;
  phone: string;
  city: string;
  segment: string;
  services: string;
  priority: string;
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
};

async function send(path: string, key: string | undefined, body: object, ref?: string) {
  const token = process.env.LOVABLE_API_KEY;
  if (!token || !key) return "unconfigured";
  try {
    const response = await fetch("https://connector-gateway.lovable.dev/" + path, {
      method: "POST",
      signal: AbortSignal.timeout(3200),
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + token,
        "X-Connection-Api-Key": key,
        ...(ref ? { "Idempotency-Key": "site-profissional-" + ref } : {}),
      },
      body: JSON.stringify(body),
    });
    if (!response.ok) return "http_" + response.status;
    const receipt = await response.json();
    if (ref ? receipt?.id : receipt?.updates?.updatedRows === 1) return "accepted";
    return "no_receipt";
  } catch {
    return "unavailable";
  }
}

// Called only after a committed insert. No phone, name, raw headers or keys in logs.
export async function notifyLead(lead: Lead) {
  const { data } = await supabaseAdmin
    .from("app_settings")
    .select("key,value")
    .in("key", ["site_profissional.alert_email", "site_profissional.fallback_sheet"])
    .abortSignal(AbortSignal.timeout(2000));
  const to = data?.find((row) => row.key === "site_profissional.alert_email")?.value;
  const sheet = data?.find((row) => row.key === "site_profissional.fallback_sheet")?.value;
  const text = [
    "Novo diagnóstico · Site Profissional",
    "Nome: " + lead.name.replace(/[\r\n]/g, " "),
    "WhatsApp: " + lead.phone,
    "Cidade: " + lead.city,
    "Segmento: " + lead.segment,
    "Necessidade: " + lead.services,
    "Prioridade: " + lead.priority,
    "Referência: " + lead.id,
  ].join("\n");
  // The registry is the owner's source of truth, not merely a fallback when
  // mail fails. The API invokes notifyLead only for a newly accepted lead.
  const [mail, sheetReceipt] = await Promise.all([
    to
      ? send(
          "resend/emails",
          process.env.RESEND_API_KEY,
          {
            from: process.env.SITE_PROFISSIONAL_MAIL_FROM || "0WEB <onboarding@resend.dev>",
            to: [to],
            subject: "0WEB | Novo diagnóstico de site · " + lead.id.slice(0, 8),
            text:
              text +
              (sheet && /^[\w-]+$/.test(sheet)
                ? "\nPlanilha de interessados: https://docs.google.com/spreadsheets/d/" +
                  sheet +
                  "/edit"
                : ""),
          },
          lead.id,
        )
      : Promise.resolve("no_recipient"),
    sheet && /^[\w-]+$/.test(sheet)
      ? send(
          "google_sheets/v4/spreadsheets/" +
            sheet +
            "/values/Leads!A1:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS",
          process.env.GOOGLE_SHEETS_API_KEY,
          {
            values: [
              [
                lead.id,
                lead.created_at,
                lead.name,
                lead.phone,
                lead.city,
                lead.segment,
                lead.services,
                lead.priority,
                lead.utm_source ?? "",
                lead.utm_medium ?? "",
                lead.utm_campaign ?? "",
              ],
            ],
          },
        )
      : Promise.resolve("no_sheet"),
  ]);
  const status = mail === "accepted" ? "email" : sheetReceipt === "accepted" ? "sheets" : "pending";
  const note = "email=" + mail + " sheets=" + sheetReceipt;
  if (status === "pending" || sheetReceipt !== "accepted")
    console.error("site-profissional: alerta pendente", lead.id, note);
  const { error } = await supabaseAdmin
    .from("lead_history")
    .insert({
      lead_id: lead.id,
      kind: "site_profissional_alert",
      to_value: status,
      note,
      actor: "system",
    })
    .abortSignal(AbortSignal.timeout(2000));
  if (error) console.error("site-profissional: registro do aviso", error.code);
}
