import { portfolioMessageFrame } from "./portfolio-message-frame";
import { resolveVersionedPortfolioWhatsApp } from "@/lib/portfolio-whatsapp-registry.server";

const places = ["Residência", "Sítio", "Chácara", "Empresa", "Outro"];
const treeDetails = ["Avaliar galhos", "Avaliar copa", "Condição da árvore", "Outro motivo"];
const woodDetails = ["1 pacote", "2 a 5 pacotes", "Mais de 5 pacotes", "Consultar quantidade"];
const purposes = ["Lareira", "Fogão a lenha", "Churrasqueira", "Outra finalidade"];

/** Handoff explícito do anúncio público: nenhuma gravação, token secreto ou chamada ao banco. */
export function handlePodaWhatsAppRedirect(request: Request): Response {
  const headers = { "Cache-Control": "no-store", "Referrer-Policy": "no-referrer" };
  const phone = resolveVersionedPortfolioWhatsApp("poda-arvores-curitiba");
  if (!phone || !/^55\d{11}$/.test(phone)) return new Response("Contato temporariamente indisponível.", { status: 503, headers });
  const query = new URL(request.url).searchParams;
  const service = query.get("service") ?? "";
  const place = query.get("place") ?? "";
  const detail = query.get("detail") ?? "";
  const purpose = query.get("purpose") ?? "";
  const wood = service === "Lenha de eucalipto";
  if ((!wood && service !== "Poda de árvores") || !places.includes(place) || !(wood ? woodDetails : treeDetails).includes(detail) || (wood && !purposes.includes(purpose))) {
    return new Response("Seleção inválida. Volte ao portfólio e revise sua consulta.", { status: 400, headers });
  }
  const frame = portfolioMessageFrame(new URL("/portfolio/poda-arvores-curitiba", request.url).href);
  const message = ["*PEDIDO DE ORÇAMENTO*", "", "Olá, Poda & Lenha! Tudo bem?", ...frame.opening, "", "Gostaria de consultar preço e disponibilidade.", "Serviço: " + service, "Tipo de imóvel: " + place, (wood ? "Quantidade: " : "Motivo: ") + detail, ...(wood ? ["Finalidade: " + purpose] : [])].join("\n");
  const target = new URL("https://wa.me/" + phone);
  target.searchParams.set("text", message + (frame.footer ? "\n" + frame.footer : ""));
  return new Response(null, { status: 302, headers: { ...headers, Location: target.toString() } });
}
