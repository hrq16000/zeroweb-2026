import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { buildMikaelaMessage, cleaningAreas, materialOptions, environments, isMikaelaLaunchOpen, isMikaelaPublicReady, isMikaelaRequestDate, MIKAELA_SLUG } from "./mikaela-diarista";

const requestSchema = z.object({
  environment: z.enum(environments),
  city: z.string().trim().min(1).max(80),
  neighborhood: z.string().trim().min(1).max(100),
  preferredDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  notes: z.string().max(400),
  consent: z.literal(true),
  areas: z.array(z.enum(cleaningAreas)).max(cleaningAreas.length),
  materials: z.enum(materialOptions),
});

export const prepareMikaelaWhatsApp = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => requestSchema.parse(data))
  .handler(async ({ data }) => {
    if (!isMikaelaLaunchOpen()) throw new Error("Agenda ainda não disponível.");
    if (!isMikaelaRequestDate(data.preferredDate)) throw new Error("Escolha uma data válida.");
    const { resolveVersionedPortfolioWhatsApp } = await import("@/lib/portfolio-whatsapp-registry.server");
    const digits = resolveVersionedPortfolioWhatsApp(MIKAELA_SLUG);
    if (!digits) throw new Error("Canal indisponível. Tente novamente mais tarde.");
    return { url: "https://wa.me/" + digits + "?text=" + encodeURIComponent(buildMikaelaMessage(data)) };
  });

// No public content or channel before the launch date and configured recipient.
export const getMikaelaPublicState = createServerFn({ method: "GET" })
  .handler(async () => {
    if (!isMikaelaLaunchOpen()) return { ready: false };
    const { resolveVersionedPortfolioWhatsApp } = await import("@/lib/portfolio-whatsapp-registry.server");
    return { ready: isMikaelaPublicReady(Boolean(resolveVersionedPortfolioWhatsApp(MIKAELA_SLUG))) };
  });
