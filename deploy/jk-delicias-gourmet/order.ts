import { jkOrder, normalizeJkCart, jkMoney } from "../../src/lib/jk-order";
const recipient = "554198798191"; // supplied public business WhatsApp; server only
const storeAddress =
  "Avenida Rui Barbosa, 12069, Colônia Rio Grande, São José dos Pinhais – PR, 83025-613";
const clean = (v: unknown, limit: number) =>
  typeof v === "string"
    ? v
        .replace(/[\r\n\t]+/g, " ")
        .trim()
        .slice(0, limit)
    : "";
export function buildJkHandoff(body: any) {
  if (!body || body.consent !== true) throw new Error("Revise e autorize o envio.");
  const order = jkOrder(normalizeJkCart(body.cart));
  const name = clean(body.name, 120);
  if (!order.count || !name || !["retirada", "entrega"].includes(body.mode))
    throw new Error("Informe os itens, nome e modalidade.");
  let delivery = "";
  if (body.mode === "entrega") {
    const a = body.address || {};
    const parts = [
      clean(a.street, 140),
      clean(a.number, 30),
      clean(a.district, 90),
      clean(a.city, 90),
    ];
    if (parts.some((p) => !p)) throw new Error("Preencha os dados de entrega.");
    delivery = parts.join(" · ") + (clean(a.extra, 180) ? " · " + clean(a.extra, 180) : "");
  }
  const payment = clean(body.payment, 100) || "Combinar com a loja";
  const note = clean(body.note, 500);
  const lines = [
    "Olá, JK Delícias Gourmet! ❤️",
    "Gostaria de solicitar este pedido pelo cardápio digital 0WEB:",
    "",
    ...order.lines,
    "",
    "SUBTOTAL DOS PRODUTOS: " + jkMoney(order.cents),
    "",
    "Nome: " + name,
    body.mode === "entrega"
      ? "Modalidade: entrega a confirmar\nEndereço: " + delivery
      : "Modalidade: retirada a confirmar\nLocal: " + storeAddress,
    "Preferência de pagamento: " + payment,
    ...(note ? ["Observações: " + note] : []),
    "",
    "Por favor, confirme disponibilidade, prazo, frete (se aplicável) e valor final. Obrigado(a)!",
  ];
  return {
    redirect: "https://wa.me/" + recipient + "?text=" + encodeURIComponent(lines.join("\n")),
    subtotalCents: order.cents,
  };
}
export default function handler(req: any, res: any) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "Método inválido." });
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    return res.status(200).json(buildJkHandoff(body));
  } catch {
    return res.status(400).json({ error: "Revise o pedido e os dados." });
  }
}
