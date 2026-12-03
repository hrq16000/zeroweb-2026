/** Store-specific assisted ordering. Currency is expressed in integer cents. */
export const jkMenu = [
  { id: "pao-tradicional", category: "Pães caseiros", name: "Caseiro tradicional", cents: 1000 },
  { id: "pao-pizza", category: "Pães caseiros", name: "Caseiro recheado de pizza", cents: 1200 },
  { id: "pao-frango", category: "Pães caseiros", name: "Caseiro recheado de frango", cents: 1200 },
  {
    id: "sg-frango-cheddar",
    category: "Salgados grandes",
    name: "Frango com bacon e cheddar",
    cents: 900,
  },
  {
    id: "sg-frango-requeijao",
    category: "Salgados grandes",
    name: "Frango com bacon e requeijão",
    cents: 900,
  },
  { id: "sg-queijo-bacon", category: "Salgados grandes", name: "Queijo com bacon", cents: 900 },
  {
    id: "sg-queijo-requeijao",
    category: "Salgados grandes",
    name: "Queijo com requeijão",
    cents: 900,
  },
  {
    id: "sg-carne-requeijao",
    category: "Salgados grandes",
    name: "Carne com requeijão",
    cents: 900,
  },
  { id: "hamburguer", category: "Hambúrguer", name: "Hambúrguer artesanal", cents: 1400 },
  { id: "mp-carne", category: "Mini pizzas", name: "Carne com batata palha", cents: 300 },
  { id: "mp-tomate", category: "Mini pizzas", name: "Queijo com tomate-cereja", cents: 300 },
  { id: "mp-presunto", category: "Mini pizzas", name: "Queijo e presunto", cents: 300 },
  { id: "mp-bacon", category: "Mini pizzas", name: "Queijo com bacon", cents: 300 },
  { id: "ms-frango", category: "Mini salgadinhos", name: "Frango", cents: 100 },
  { id: "ms-doguinho", category: "Mini salgadinhos", name: "Doguinho", cents: 100 },
  { id: "ms-calabresa", category: "Mini salgadinhos", name: "Calabresa", cents: 100 },
  { id: "ms-pizza", category: "Mini salgadinhos", name: "Pizza", cents: 100 },
  { id: "ms-queijo", category: "Mini salgadinhos", name: "Queijo", cents: 100 },
  { id: "ch-chocolate", category: "Chinéque", name: "Gota de chocolate", cents: 350 },
  { id: "ch-goiabada", category: "Chinéque", name: "Goiabada", cents: 350 },
  { id: "ch-amendoim", category: "Chinéque", name: "Amendoim", cents: 350 },
  { id: "gb-sem", category: "Gostinho bom", name: "Sem recheio", cents: 100 },
  { id: "gb-com", category: "Gostinho bom", name: "Recheado", cents: 200 },
] as const;
export const jkCategories = [...new Set(jkMenu.map((p) => p.category))];
export type JkCart = Record<string, number>;
export const jkMoney = (cents: number) =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(cents / 100);
export function normalizeJkCart(value: unknown): JkCart {
  if (!value || typeof value !== "object" || Array.isArray(value)) return {};
  const raw = value as Record<string, unknown>;
  return Object.fromEntries(
    jkMenu.flatMap((p) => {
      const qty = raw[p.id];
      return typeof qty === "number" && Number.isInteger(qty) && qty > 0
        ? [[p.id, Math.min(qty, 999)]]
        : [];
    }),
  );
}
export function jkOrder(cart: JkCart) {
  const clean = normalizeJkCart(cart);
  const rows = jkMenu.flatMap((p) =>
    clean[p.id] ? [{ ...p, qty: clean[p.id], subtotal: p.cents * clean[p.id] }] : [],
  );
  const count = rows.reduce((n, p) => n + p.qty, 0);
  const cents = rows.reduce((n, p) => n + p.subtotal, 0);
  const lines = rows.map(
    (p) => `${p.qty}× ${p.category} — ${p.name} (${jkMoney(p.cents)}/un) = ${jkMoney(p.subtotal)}`,
  );
  return { rows, count, cents, lines };
}
export const jkSearch = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
export function jkOrigin(href: string) {
  const raw = new URL(href);
  const url = new URL("/portfolio/jk-delicias-gourmet", raw.origin);
  for (const key of [
    "utm_source",
    "utm_medium",
    "utm_campaign",
    "utm_content",
    "utm_term",
    "utm_id",
  ]) {
    const value = raw.searchParams.get(key);
    if (value && /^[a-zA-Z0-9._~ -]{1,60}$/.test(value)) url.searchParams.set(key, value);
  }
  return url.toString().slice(0, 500);
}
