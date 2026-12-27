import { createCipheriv, createDecipheriv, createHmac, randomBytes } from "node:crypto";
import { safeWhatsAppHandoff } from "./whatsapp-handoff";

type Details = { city: string; segment: string; services: string; priority: string };
const TTL = 10 * 60 * 1000;
const DOMAIN = "0web/site-profissional/whatsapp-handoff/v1";
const headers = {
  "Cache-Control": "private, no-store",
  "Referrer-Policy": "no-referrer",
  "X-Robots-Tag": "noindex, nofollow",
};
const fields = ["city", "segment", "services", "priority"] as const;
const clean = (value: string) =>
  value
    .replace(/[\r\n\t]+/g, " ")
    .trim()
    .slice(0, 120);

// Use an independent, purpose-derived key from the already provisioned server
// credential. No new secret, public number, database table or cross-instance cache.
// Rotation invalidates only short-lived handoffs. The credential is never returned.
const key = (secret: string) => createHmac("sha256", secret).update(DOMAIN).digest();

export function sealSiteProfessionalHandoff(
  details: Details,
  secret: string,
  now = Date.now(),
): string | null {
  if (!secret || fields.some((field) => typeof details[field] !== "string" || !details[field]))
    return null;
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", key(secret), iv);
  cipher.setAAD(Buffer.from(DOMAIN));
  const payload = Object.fromEntries(fields.map((field) => [field, clean(details[field])]));
  const encrypted = Buffer.concat([
    cipher.update(JSON.stringify({ ...payload, expires: now + TTL }), "utf8"),
    cipher.final(),
  ]);
  const token = Buffer.concat([iv, cipher.getAuthTag(), encrypted]).toString("base64url");
  return safeWhatsAppHandoff("/api/public/site-profissional?handoff=" + token);
}

export function openSiteProfessionalHandoff(
  token: string,
  secret: string,
  now = Date.now(),
): Details | null {
  if (!secret || !/^[A-Za-z0-9_-]{44,2500}$/.test(token)) return null;
  try {
    const bytes = Buffer.from(token, "base64url");
    if (bytes.toString("base64url") !== token || bytes.length <= 28) return null;
    const decipher = createDecipheriv("aes-256-gcm", key(secret), bytes.subarray(0, 12));
    decipher.setAAD(Buffer.from(DOMAIN));
    decipher.setAuthTag(bytes.subarray(12, 28));
    const data = JSON.parse(
      Buffer.concat([decipher.update(bytes.subarray(28)), decipher.final()]).toString("utf8"),
    );
    if (typeof data.expires !== "number" || data.expires <= now || data.expires > now + TTL)
      return null;
    if (
      fields.some(
        (field) => typeof data[field] !== "string" || !data[field] || data[field].length > 120,
      )
    )
      return null;
    return {
      city: data.city,
      segment: data.segment,
      services: data.services,
      priority: data.priority,
    };
  } catch {
    return null;
  }
}

export function buildSiteProfessionalWhatsApp(digits: string, details: Details) {
  if (!/^[1-9]\d{9,14}$/.test(digits)) return null;
  // The visitor's name, phone and advertising identifiers stay in the recorded lead.
  const message = [
    "Olá! Acabei de solicitar a prévia de um site profissional na 0WEB.",
    "Cidade: " + clean(details.city),
    "Segmento: " + clean(details.segment),
    "Necessidade: " + clean(details.services),
    "Prioridade: " + clean(details.priority),
    "Quero conversar sobre meu projeto.",
  ].join("\n");
  return "https://wa.me/" + digits + "?text=" + encodeURIComponent(message);
}

export function siteProfessionalWhatsApp(details: Details) {
  return sealSiteProfessionalHandoff(details, process.env.SUPABASE_SERVICE_ROLE_KEY ?? "");
}

export async function redeemSiteProfessionalWhatsApp(token: string) {
  const details = openSiteProfessionalHandoff(token, process.env.SUPABASE_SERVICE_ROLE_KEY ?? "");
  if (!details)
    return new Response("Link expirado ou inválido. Volte à confirmação do pedido.", {
      status: 410,
      headers: { ...headers, "Content-Type": "text/plain; charset=utf-8" },
    });
  const { getOperationalContact } = await import("@/lib/contact.server");
  const href = buildSiteProfessionalWhatsApp(getOperationalContact().whatsappNumber, details);
  return href
    ? new Response(null, { status: 302, headers: { ...headers, Location: href } })
    : new Response(null, {
        status: 303,
        headers: { ...headers, Location: "/site-profissional/obrigado" },
      });
}

/** Never issue a WhatsApp handoff until storage has accepted the lead. */
export function siteProfessionalSuccess(
  native: boolean,
  body: { ok: true; created: boolean; attributed?: boolean },
  whatsappPath: string | null,
  status = 200,
) {
  const href = safeWhatsAppHandoff(whatsappPath);
  return native
    ? new Response(null, {
        status: 303,
        headers: { ...headers, Location: href ?? "/site-profissional/obrigado" },
      })
    : Response.json({ ...body, whatsappPath: href }, { status, headers });
}
