import { createFileRoute } from "@tanstack/react-router";
import { z } from "zod";
import {
  buildPresencaWebMessage,
  normalizePwePhone,
  PWE_MOMENT_VALUES,
  PWE_PLAN_VALUES,
} from "@/lib/presenca-web-essencial";

const LeadSchema = z.object({
  name: z.string().trim().min(2).max(100),
  whatsapp: z.string().trim().min(10).max(30),
  email: z.string().trim().email().max(254),
  moment: z.enum(PWE_MOMENT_VALUES),
  plan: z.enum(PWE_PLAN_VALUES),
  consent: z.literal("yes"),
  company_site: z.string().max(200).optional().default(""),
  utm_source: z.string().max(120).optional().default(""),
  utm_medium: z.string().max(120).optional().default(""),
  utm_campaign: z.string().max(120).optional().default("presenca-web-essencial"),
  utm_content: z.string().max(120).optional().default(""),
});

function cleanLeadField(value: string, maxLength: number): string {
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

const rateBuckets = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 5;

async function hashRateKey(value: string): Promise<string> {
  const digest = await crypto.subtle.digest(
    "SHA-256",
    new TextEncoder().encode("pwe|" + value),
  );
  return Array.from(new Uint8Array(digest))
    .slice(0, 16)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (rateBuckets.get(key) ?? []).filter((stamp) => now - stamp < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    rateBuckets.set(key, recent);
    return true;
  }
  recent.push(now);
  rateBuckets.set(key, recent);

  if (rateBuckets.size > 2000) {
    for (const [bucketKey, stamps] of rateBuckets) {
      if (!stamps.some((stamp) => now - stamp < RATE_WINDOW_MS)) rateBuckets.delete(bucketKey);
    }
  }
  return false;
}

function htmlResponse(status: number, title: string, body: string): Response {
  const html = [
    "<!doctype html><html lang='pt-BR'><head><meta charset='utf-8'>",
    "<meta name='viewport' content='width=device-width,initial-scale=1'>",
    "<meta name='robots' content='noindex,nofollow'>",
    "<meta name='referrer' content='no-referrer'>",
    "<title>" + title + " | 0WEB</title>",
    "<style>body{margin:0;min-height:100vh;display:grid;place-items:center;background:#0A1A3A;color:#fff;font:16px Inter,Arial,sans-serif;padding:24px}main{max-width:520px;border:1px solid #C9A05C;border-radius:24px;padding:32px;background:#0F2447}h1{font:700 28px Arial,sans-serif}p{color:#d5deeb;line-height:1.6}a{display:inline-block;margin-top:16px;padding:13px 18px;border-radius:12px;background:#00D4FF;color:#07162d;text-decoration:none;font-weight:700}</style>",
    "</head><body><main><h1>" + title + "</h1><p>" + body + "</p>",
    "<a href='https://0web.com.br/presenca-web-essencial'>Voltar para a 0WEB</a></main></body></html>",
  ].join("");

  return new Response(html, {
    status,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Robots-Tag": "noindex, nofollow",
      "Referrer-Policy": "no-referrer",
    },
  });
}

async function backupLead(payload: Record<string, unknown>): Promise<boolean> {
  const enabled = process.env.PRESENCA_WEB_APPS_SCRIPT_ENABLED === "true";
  const endpoint = process.env.PRESENCA_WEB_APPS_SCRIPT_URL;
  const token = process.env.PRESENCA_WEB_APPS_SCRIPT_TOKEN;
  if (!enabled || !endpoint || !token) return false;

  let parsedUrl: URL;
  try {
    parsedUrl = new URL(endpoint);
  } catch {
    return false;
  }

  if (
    parsedUrl.hostname !== "script.google.com" ||
    !parsedUrl.pathname.startsWith("/macros/s/") ||
    !parsedUrl.pathname.endsWith("/exec")
  ) {
    return false;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...payload, token }),
      signal: controller.signal,
      redirect: "follow",
    });
    if (!response.ok) return false;
    const result = await response.json().catch(() => null);
    return Boolean(result && result.ok === true);
  } catch {
    // Sem confirmação de gravação, não iniciar o handoff nem descartar o lead silenciosamente.
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export const Route = createFileRoute("/r/presenca-web-essencial")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let form: FormData;
        try {
          form = await request.formData();
        } catch {
          return htmlResponse(400, "Não foi possível ler sua solicitação", "Volte à página e tente novamente.");
        }

        const raw = {
          name: cleanLeadField(String(form.get("name") ?? ""), 100),
          whatsapp: String(form.get("whatsapp") ?? "").trim(),
          email: cleanLeadField(String(form.get("email") ?? ""), 254),
          moment: String(form.get("moment") ?? ""),
          plan: String(form.get("plan") ?? ""),
          consent: String(form.get("consent") ?? ""),
          company_site: String(form.get("company_site") ?? ""),
          utm_source: cleanLeadField(String(form.get("utm_source") ?? ""), 120),
          utm_medium: cleanLeadField(String(form.get("utm_medium") ?? ""), 120),
          utm_campaign: cleanLeadField(String(form.get("utm_campaign") ?? "presenca-web-essencial"), 120),
          utm_content: cleanLeadField(String(form.get("utm_content") ?? ""), 120),
        };

        if (raw.company_site.trim()) {
          return new Response(null, {
            status: 303,
            headers: { Location: "https://0web.com.br/", "Cache-Control": "no-store" },
          });
        }

        const parsed = LeadSchema.safeParse(raw);
        if (!parsed.success) {
          return htmlResponse(422, "Revise seus dados", "Algumas informações não foram validadas. Volte à página e confira os campos antes de enviar.");
        }

        const data = parsed.data;
        const visitorIp =
          request.headers.get("cf-connecting-ip") ||
          request.headers.get("x-real-ip") ||
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
          "";

        if (visitorIp) {
          const rateKey = await hashRateKey(visitorIp);
          if (isRateLimited(rateKey)) {
            return htmlResponse(429, "Aguarde um momento", "Recebemos muitas tentativas em sequência. Aguarde alguns minutos e tente novamente.");
          }
        }

        const whatsappDigits = normalizePwePhone(data.whatsapp);
        if (whatsappDigits.length < 10 || whatsappDigits.length > 15) {
          return htmlResponse(422, "WhatsApp inválido", "Informe um número de WhatsApp com DDD e confira os dígitos.");
        }

        const receivedAt = new Date().toISOString();
        const backupSaved = await backupLead({
          received_at: receivedAt,
          name: data.name,
          whatsapp: whatsappDigits,
          email: data.email,
          moment: data.moment,
          plan: data.plan,
          consent: true,
          consent_at: receivedAt,
          source: "presenca-web-essencial",
          landing_page: "/presenca-web-essencial",
          utm_source: data.utm_source,
          utm_medium: data.utm_medium,
          utm_campaign: data.utm_campaign || "presenca-web-essencial",
          utm_content: data.utm_content,
        });
        if (!backupSaved) {
          return htmlResponse(503, "Não foi possível registrar sua solicitação", "O registro seguro está temporariamente indisponível. Por segurança, o encaminhamento não foi iniciado. Tente novamente mais tarde.");
        }

        const { getOperationalContact } = await import("@/lib/contact.server");
        const { whatsappNumber } = getOperationalContact();
        const destination = normalizePwePhone(whatsappNumber ?? "");
        if (destination.length < 10 || destination.length > 15) {
          return htmlResponse(503, "Canal de atendimento indisponível", "Sua solicitação foi registrada com segurança, mas o WhatsApp institucional está indisponível no momento. Não envie novamente para evitar duplicidade. Acesse 0web.com.br para conhecer os canais de atendimento.");
        }

        const message = buildPresencaWebMessage({
          name: data.name,
          whatsapp: whatsappDigits,
          email: data.email,
          moment: data.moment,
          plan: data.plan,
          utmSource: data.utm_source,
          utmMedium: data.utm_medium,
          utmCampaign: data.utm_campaign || "presenca-web-essencial",
          utmContent: data.utm_content,
        });
        const destinationUrl =
          "https://wa.me/" + destination + "?text=" + encodeURIComponent(message);

        return new Response(null, {
          status: 303,
          headers: {
            Location: destinationUrl,
            "Cache-Control": "no-store",
            "Referrer-Policy": "no-referrer",
            "X-Robots-Tag": "noindex, nofollow",
          },
        });
      },
      GET: async () =>
        new Response("Method Not Allowed", {
          status: 405,
          headers: { Allow: "POST", "X-Robots-Tag": "noindex, nofollow" },
        }),
    },
  },
});
