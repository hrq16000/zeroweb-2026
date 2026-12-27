const RECEIPT_KEY = "0web:site-profissional:whatsapp";
const RECEIPT_TTL = 10 * 60 * 1000;
const CONFIRMATION_KEY = "0web:site-profissional:confirmed";
const CONFIRMATION_TTL = 24 * 60 * 60 * 1000;

/** The browser only gets a short-lived same-origin handoff, never a number. */
export function safeWhatsAppHandoff(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 3000) return null;
  return /^\/api\/public\/site-profissional\?handoff=[A-Za-z0-9_-]{44,2500}$/.test(value)
    ? value
    : null;
}

export function rememberWhatsAppHandoff(
  storage: Pick<Storage, "setItem">,
  href: string,
  now = Date.now(),
) {
  const url = safeWhatsAppHandoff(href);
  if (url) storage.setItem(RECEIPT_KEY, JSON.stringify({ url, expires: now + RECEIPT_TTL }));
}

export function readWhatsAppHandoff(
  storage: Pick<Storage, "getItem" | "removeItem">,
  now = Date.now(),
) {
  try {
    const receipt = JSON.parse(storage.getItem(RECEIPT_KEY) ?? "null");
    const href =
      receipt &&
      typeof receipt.expires === "number" &&
      receipt.expires > now &&
      receipt.expires <= now + RECEIPT_TTL
        ? safeWhatsAppHandoff(receipt.url)
        : null;
    if (!href) storage.removeItem(RECEIPT_KEY);
    return href;
  } catch {
    return null;
  }
}

/** Browser-only acknowledgment, not a claim of backend workflow status. */
export function rememberSiteProfessionalConfirmation(
  storage: Pick<Storage, "setItem">,
  now = Date.now(),
) {
  storage.setItem(CONFIRMATION_KEY, String(now + CONFIRMATION_TTL));
}
export function siteProfessionalConfirmed(storage: Pick<Storage, "getItem">, now = Date.now()) {
  const expiry = Number(storage.getItem(CONFIRMATION_KEY));
  return expiry > now && expiry <= now + CONFIRMATION_TTL;
}
