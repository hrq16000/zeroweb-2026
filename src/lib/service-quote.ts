/** Shared, pure quote composition. UI, catalog and destination stay client-owned. */
export type QuoteService = Readonly<{
  id: string;
  label: string;
  unitPriceCents?: number;
}>;

export type QuoteSelection = Readonly<Record<string, number>>;
export const MAX_SERVICE_QUANTITY = 99;

export function serviceQuantity(value: unknown): number {
  return typeof value === "number" && Number.isSafeInteger(value) &&
    value >= 1 && value <= MAX_SERVICE_QUANTITY ? value : 0;
}

/** Unknown IDs and invalid quantities are never included. Catalog order is stable. */
export function composeServiceQuote(catalog: readonly QuoteService[], selection: QuoteSelection) {
  const seen = new Set<string>();
  const rows = catalog.flatMap((item) => {
    if (seen.has(item.id)) return [];
    seen.add(item.id);
    const quantity = Object.hasOwn(selection, item.id) ? serviceQuantity(selection[item.id]) : 0;
    if (!quantity) return [];
    const price = item.unitPriceCents;
    const subtotalCents = typeof price === "number" && Number.isSafeInteger(price) && price >= 0 &&
      Number.isSafeInteger(price * quantity) ? price * quantity : null;
    return [{ id: item.id, label: item.label, quantity, subtotalCents }];
  });
  const quantity = rows.reduce((total, row) => total + row.quantity, 0);
  const rawSubtotal = rows.reduce((total, row) => total + (row.subtotalCents ?? 0), 0);
  const estimatedSubtotalCents = rows.length && rows.every((row) => row.subtotalCents !== null) &&
    Number.isSafeInteger(rawSubtotal) ? rawSubtotal : null;
  const summary = rows.map((row) => `${row.quantity}× ${row.label}`).join("; ");
  return { rows, quantity, summary, estimatedSubtotalCents };
}
