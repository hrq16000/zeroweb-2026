import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { requireSupabaseAuth } from "@/integrations/supabase/auth-middleware";

const inboxSchema = z.object({
  allowed: z.boolean(),
  requests: z.array(z.object({
    created_at: z.string(),
    protocol: z.string(),
    service: z.string().nullable(),
    note: z.string().nullable(),
  })).max(100),
});

export const listMyVidracariaRequests = createServerFn({ method: "POST" })
  .middleware([requireSupabaseAuth])
  .handler(async ({ context }) => {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    // The function is service-role only; never accept user ID or clientKey from a caller.
    const scopedAdmin = supabaseAdmin as unknown as {
      rpc(name: "read_vidracaria_portfolio_requests", args: { p_user_id: string }):
        PromiseLike<{ data: unknown; error: unknown }>;
    };
    const { data, error } = await scopedAdmin.rpc("read_vidracaria_portfolio_requests", {
      p_user_id: context.userId,
    });
    const parsed = inboxSchema.safeParse(data);
    if (error || !parsed.success) throw new Error("Não foi possível consultar as solicitações.");
    return parsed.data;
  });

export type VidracariaInbox = z.infer<typeof inboxSchema>;
