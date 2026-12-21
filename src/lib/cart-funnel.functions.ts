import { isCurrentSocialMediaCartItem } from "./social-media-offers";
// Server fns para persistir progresso do funil do carrinho.
// Usado pelo CartDrawer (abrir, adicionar, remover) e pelo checkout
// (iniciar pagamento, pagar, atendimento assistido). Aceita usuários
// autenticados (RLS scope user_id=auth.uid()) e anônimos (sem user_id,
// fallback admin via service role).
import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { assistedCheckoutProtocol, readAssistedProtocol } from "@/lib/checkout-reliability";

const StepSchema = z.enum([
  "cart_open",
  "cart_update",
  "checkout_started",
  "checkout_completed",
  "handoff_whatsapp",
  "handoff_assisted",
  "payment_pending",
  "payment_paid",
  "payment_failed",
  "payment_cancelled",
  "abandoned",
]);

const CartItemSchema = z.object({
  slug: z.string().min(1).max(120),
  name: z.string().min(1).max(200),
  qty: z.number().int().min(0).max(99),
  price: z.number().nullable().optional(),
  pricePeriod: z.string().nullable().optional(),
  category: z.string().nullable().optional(),
  variantId: z.string().max(120).nullable().optional(),
  variantLabel: z.string().max(200).nullable().optional(),
});

const Input = z.object({
  sessionKey: z.string().min(8).max(120),
  visitorId: z.string().max(120).optional(),
  step: StepSchema,
  cart: z.array(CartItemSchema).max(50),
  totalAmount: z.number().nullable().optional(),
  paymentChannel: z.enum(["site", "assisted", "whatsapp", "unknown"]).optional(),
  paymentStatus: z
    .enum(["open", "pending", "paid", "failed", "cancelled", "handoff"])
    .optional(),
  paymentRef: z.string().max(200).optional(),
  metadata: z.record(z.string(), z.unknown()).optional(),
});

export const saveCartFunnelStep = createServerFn({ method: "POST" })
  .inputValidator((d: unknown) => Input.parse(d))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

    // Replay da mesma jornada não cria novo lead nem consome rate limit.
    if (data.step === "handoff_assisted") {
      const { data: existing, error: existingError } = await supabaseAdmin
        .from("cart_funnel_progress")
        .select("step, metadata")
        .eq("session_key", data.sessionKey)
        .maybeSingle();

      if (existingError) {
        console.warn("[saveCartFunnelStep] replay lookup failed", existingError);
      } else if (existing?.step === "handoff_assisted") {
        const protocol =
          readAssistedProtocol(existing.metadata) ??
          await assistedCheckoutProtocol(data.sessionKey);
        return { ok: true, protocol, idempotent: true as const };
      }

      if (data.cart.some((item) => !isCurrentSocialMediaCartItem(item))) return { ok: false, error: "social_offer_reselect" };

      let fingerprintSource = "unknown";
      try {
        const { getRequestHeader } = await import("@tanstack/react-start/server");
        fingerprintSource =
          getRequestHeader("cf-connecting-ip") ??
          getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ??
          getRequestHeader("user-agent") ??
          "unknown";
      } catch {
        /* testes/prerender */
      }
      const digest = await crypto.subtle.digest(
        "SHA-256",
        new TextEncoder().encode(`checkout-assisted:${fingerprintSource}`),
      );
      const ipHash = Array.from(new Uint8Array(digest))
        .map((byte) => byte.toString(16).padStart(2, "0"))
        .join("");
      const { data: allowed } = await (supabaseAdmin as any).rpc("check_and_record_rate_limit", {
        p_scope: "checkout_assisted",
        p_ip_hash: ipHash,
        p_window_seconds: 600,
        p_max_hits: 8,
      });
      if (allowed === false) return { ok: false, error: "rate_limited" };
    }

    // Best-effort: tenta resolver user_id pelo bearer token quando presente.
    let userId: string | null = null;
    try {
      const { getRequestHeader } = await import("@tanstack/react-start/server");
      const auth = getRequestHeader("authorization") || getRequestHeader("Authorization");
      if (auth?.startsWith("Bearer ")) {
        const token = auth.slice("Bearer ".length);
        const { data: u } = await supabaseAdmin.auth.getUser(token);
        userId = u?.user?.id ?? null;
      }
    } catch {
      /* anônimo */
    }

    const protocol =
      data.step === "handoff_assisted"
        ? await assistedCheckoutProtocol(data.sessionKey)
        : null;

    let previousPaymentRef: string | null = null;
    let previousMetadata: Record<string, unknown> = {};
    if (data.step === "payment_cancelled" || data.step === "abandoned") {
      const { data: previous } = await supabaseAdmin
        .from("cart_funnel_progress")
        .select("payment_ref, metadata")
        .eq("session_key", data.sessionKey)
        .maybeSingle();
      previousPaymentRef = previous?.payment_ref ?? null;
      if (previous?.metadata && typeof previous.metadata === "object" && !Array.isArray(previous.metadata)) {
        previousMetadata = previous.metadata as Record<string, unknown>;
      }
    }

    const payload = {
      user_id: userId,
      visitor_id: data.visitorId ?? null,
      session_key: data.sessionKey,
      step: data.step,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      cart_snapshot: data.cart as any,
      payment_status: data.paymentStatus ?? "open",
      // "assisted" é canal de atendimento do site; o enum do banco só conhece
      // site | whatsapp | unknown, então persistimos como "site".
      payment_channel: (data.paymentChannel === "assisted"
        ? "site"
        : data.paymentChannel ?? "unknown") as "site" | "whatsapp" | "unknown",
      payment_ref: data.paymentRef ?? previousPaymentRef,
      total_amount: data.totalAmount ?? null,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      metadata: ({
        ...previousMetadata,
        ...(data.metadata ?? {}),
        ...(protocol ? { protocol } : {}),
      }) as any,
      updated_at: new Date().toISOString(),
    };

    // Upsert por session_key (unique)
    const { error } = await supabaseAdmin
      .from("cart_funnel_progress")
      .upsert(payload, { onConflict: "session_key" });
    if (error) {
      console.error("[saveCartFunnelStep] upsert failed", error);
      return { ok: false, error: error.message };
    }
    return { ok: true, protocol, idempotent: false as const };
  });
