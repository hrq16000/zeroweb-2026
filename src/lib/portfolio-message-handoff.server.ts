import { resolveVersionedPortfolioWhatsApp } from "@/lib/portfolio-whatsapp-registry.server";

const headers = { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer", "Content-Type": "text/plain; charset=utf-8" };
const supported = new Set(["amadu-cafe", "barbearia-do-guizao", "fonte-construcoes-pintura", "gosto-de-verao", "brecho-do-vidro"]);
const maxBodyBytes = 18000;

// Explicit final form action. Message stays out of URLs on our origin and is never persisted.
export async function handlePortfolioMessageHandoff(request: Request, clientKey: string): Promise<Response> {
  if (!supported.has(clientKey)) return new Response("Portfólio indisponível.", { status: 404, headers });
  if (request.method !== "POST") return new Response("Método não permitido.", { status: 405, headers: { ...headers, Allow: "POST" } });
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) return new Response("Origem inválida.", { status: 403, headers });
  if (request.headers.get("content-type")?.split(";")[0] !== "application/x-www-form-urlencoded") {
    return new Response("Formato inválido.", { status: 415, headers });
  }
  const phone = resolveVersionedPortfolioWhatsApp(clientKey);
  if (!phone || !/^55\d{11}$/.test(phone)) return new Response("Contato temporariamente indisponível.", { status: 503, headers });
  const reader = request.body?.getReader();
  if (!reader) return new Response("Revise sua mensagem no portfólio.", { status: 400, headers });
  const decoder = new TextDecoder();
  let size = 0;
  let body = "";
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBodyBytes) {
        void reader.cancel().catch(() => {});
        return new Response("Mensagem grande demais.", { status: 413, headers });
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return new Response("Revise sua mensagem no portfólio.", { status: 400, headers });
  }
  const fields = new URLSearchParams(body);
  if (clientKey === "brecho-do-vidro" && (fields.getAll("consent").length !== 1 || fields.get("consent") !== "yes")) {
    return new Response("Revise a mensagem e confirme a abertura do WhatsApp.", { status: 400, headers });
  }
  const messages = fields.getAll("message");
  const message = messages[0]?.trim();
  if (messages.length !== 1 || !message || message.length > 1800) {
    return new Response("Revise sua mensagem no portfólio.", { status: 400, headers });
  }
  const destination = new URL("https://wa.me/" + phone);
  destination.searchParams.set("text", message);
  return new Response(null, { status: 303, headers: { ...headers, Location: destination.toString() } });
}
