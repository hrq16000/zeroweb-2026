import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { buildMikaelaMessage, environments, isMikaelaLaunchOpen, MIKAELA_SLUG } from "./mikaela-diarista";

const requestSchema = z.object({
  environment: z.enum(environments),
  city: z.string().trim().min(1).max(80),
  neighborhood: z.string().trim().min(1).max(100),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  notes: z.string().max(400),
  consent: z.literal(true),
});

export const prepareMikaelaWhatsApp = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => requestSchema.parse(data))
  .handler(async ({ data }) => {
    if (!isMikaelaLaunchOpen()) throw new Error("Agenda ainda não disponível.");
    const today = new Intl.DateTimeFormat("sv-SE", {
      timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit",
    }).format(new Date());
    const parsed = new Date(data.preferredDate + "T12:00:00Z");
    if (!Number.isFinite(parsed.getTime()) ||
        parsed.toISOString().slice(0, 10) !== data.preferredDate ||
        data.preferredDate < today) throw new Error("Escolha uma data válida.");
    const { resolveVersionedPortfolioWhatsApp } = await import("@/lib/portfolio-whatsapp-registry.server");
    const digits = resolveVersionedPortfolioWhatsApp(MIKAELA_SLUG);
    if (!digits) throw new Error("Canal indisponível. Tente novamente mais tarde.");
    return { url: "https://wa.me/" + digits + "?text=" + encodeURIComponent(buildMikaelaMessage(data)) };
  });
