import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  GOOGLE_BUSINESS_ONE_TIME_PRICE,
  LOCAL_TRAFFIC_OFFER,
  SITE_EXPRESS_PRICE,
} from "@/lib/service-commercial-scope";
import { SOCIAL_MEDIA_SLUG } from "@/lib/social-media-offers";
import { getPaymentSettings } from "@/lib/payment-settings.functions";
import { servicePriceNumber } from "@/lib/is-solution";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const StripeCartSchema = z.array(z.object({
  slug: z.string().min(1),
  name: z.string().min(1),
  price: z.number().positive(),
  pricePeriod: z.union([z.literal(""), z.null()]).optional(),
  variantId: z.string().nullable().optional(),
  qty: z.literal(1),
  imageUrl: z.string().nullable().optional(),
})).min(1).max(50);

// undefined indica preço consultado no catálogo; null indica oferta assistida.
function fixedOneTimePrice(slug: string, variantId?: string | null): number | null | undefined {
  switch (slug) {
    case "site-express":
      return variantId ? null : SITE_EXPRESS_PRICE;
    case "google-meu-negocio":
      return variantId === "plano-unico" || !variantId ? GOOGLE_BUSINESS_ONE_TIME_PRICE : null;
    case LOCAL_TRAFFIC_OFFER.slug:
    case SOCIAL_MEDIA_SLUG:
    case "presenca-digital":
    case "trafego-pago":
      return null;
    default:
      return undefined;
  }
}

function isFixedOfferSlug(slug: string): boolean {
  return fixedOneTimePrice(slug) !== undefined;
}

/**
 * Cria uma Stripe Checkout Session no servidor para um pedido existente.
 *
 * - Lê `STRIPE_SECRET_KEY` do ambiente. Sem ela, retorna `{ enabled: false }`
 *   para o front oferecer o fluxo assistido.
 * - Lê o pedido pelo `orderId`, valida que pertence ao usuário autenticado
 *   e injeta `client_reference_id = order.id` + `metadata.order_id` —
 *   é exatamente isso que o webhook em
 *   `src/routes/api/public/hooks/stripe.ts` lê para marcar `paid`.
 * - Usa a API REST do Stripe (sem dependência native) para ser compatível
 *   com o runtime Worker (Cloudflare/Edge).
 *
 * Retorna `{ enabled, url }` — o cliente faz `window.location.href = url`.
 */
export const createStripeCheckoutSession = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .inputValidator((input: unknown) =>
    z
      .object({
        orderId: z.string().uuid(),
        successUrl: z.string().url().max(2048),
        cancelUrl: z.string().url().max(2048),
      })
      .parse(input),
  )
  .handler(async ({ data, context }) => {
    const secret = process.env.STRIPE_SECRET_KEY;
    if (!secret || !(await getPaymentSettings()).stripeEnabled) {
      return { enabled: false as const, url: null, reason: "stripe_disabled" };
    }

    const { supabase, userId } = context;
    const { data: order, error } = await supabase
      .from("orders")
      .select("id, items, total, currency, status, customer_email, customer_name, metadata")
      .eq("id", data.orderId)
      .eq("user_id", userId)
      .single();
    if (error || !order) throw new Error("Pedido não encontrado");
    if (order.status === "paid") {
      return { enabled: true as const, url: data.successUrl, reason: "already_paid" };
    }

    const parsed = StripeCartSchema.safeParse(order.items);
    if (!parsed.success || new Set(parsed.data.map((item) => item.slug)).size !== parsed.data.length) {
      return { enabled: false as const, url: null, reason: "price_unverified" };
    }
    const items = parsed.data;
    const dynamicSlugs = items.filter(({ slug }) => !isFixedOfferSlug(slug)).map(({ slug }) => slug);
    const { data: published, error: pricingError } = dynamicSlugs.length
      ? await supabase.from("services").select("slug,price,price_period").eq("is_active", true).in("slug", dynamicSlugs)
      : { data: [], error: null };
    const prices = new Map((published ?? []).filter((row) => !row.price_period).map(
      (row) => [row.slug, servicePriceNumber(row)] as const,
    ));
    const allPricesMatch = items.every((item) => {
      const fixedPrice = fixedOneTimePrice(item.slug, item.variantId);
      const expectedPrice = fixedPrice === undefined && !item.variantId ? prices.get(item.slug) : fixedPrice;
      return expectedPrice === item.price;
    });
    const totalInCents = items.reduce((sum, item) => sum + Math.round(item.price * 100), 0);
    if (pricingError || !allPricesMatch || totalInCents !== Math.round(Number(order.total) * 100)) {
      return { enabled: false as const, url: null, reason: "price_unverified" };
    }
    const currency = (order.currency ?? "BRL").toLowerCase();

    const body = new URLSearchParams();
    body.set("mode", "payment");
    const successSeparator = data.successUrl.includes("?") ? "&" : "?";
    const cancelSeparator = data.cancelUrl.includes("?") ? "&" : "?";
    body.set("success_url", `${data.successUrl}${successSeparator}session_id={CHECKOUT_SESSION_ID}`);
    body.set("cancel_url", `${data.cancelUrl}${cancelSeparator}order_id=${order.id}`);
    body.set("client_reference_id", order.id);
    body.set("metadata[order_id]", order.id);
    body.set("payment_intent_data[metadata][order_id]", order.id);
    if (order.customer_email) body.set("customer_email", order.customer_email);

    items.forEach((it, idx) => {
      const unitAmount = Math.round(it.price * 100);
      body.set(`line_items[${idx}][quantity]`, String(it.qty));
      body.set(`line_items[${idx}][price_data][currency]`, currency);
      body.set(`line_items[${idx}][price_data][unit_amount]`, String(unitAmount));
      body.set(`line_items[${idx}][price_data][product_data][name]`, it.name.slice(0, 250));
      if (it.imageUrl) {
        body.set(`line_items[${idx}][price_data][product_data][images][0]`, it.imageUrl);
      }
    });

    // A chave de idempotência precisa acompanhar o conteúdo do pedido: se o
    // visitante cancelou e editou o carrinho, a nova tentativa tem que gerar
    // uma sessão com os itens e o total atuais, não repetir a anterior.
    const fingerprintDigest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(
        JSON.stringify({
          total: order.total,
          items: items.map((it) => [it.slug ?? it.name, it.price ?? 0, it.qty]),
        }),
      ),
    );
    const cartFingerprint = Array.from(new Uint8Array(fingerprintDigest))
      .slice(0, 8)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");

    const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${secret}`,
        "Content-Type": "application/x-www-form-urlencoded",
        "Idempotency-Key": `0web-checkout-${order.id}-${cartFingerprint}`,
      },
      body: body.toString(),
    });
    if (!res.ok) {
      const text = await res.text();
      console.error("[stripe-checkout] failed:", res.status, text);
      throw new Error(`Stripe error (${res.status})`);
    }
    const session = (await res.json()) as { id: string; url: string };

    await supabase
      .from("orders")
      .update({
        payment_method: "stripe",
        metadata: {
          ...(order.metadata && typeof order.metadata === "object" && !Array.isArray(order.metadata)
            ? order.metadata
            : {}),
          stripe_session_id: session.id,
        },
      })
      .eq("id", order.id)
      .eq("user_id", userId);

    return { enabled: true as const, url: session.url, sessionId: session.id };
  });
