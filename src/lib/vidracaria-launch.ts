import type { ManagedProject } from "@/lib/portfolio-managed";

export const VIDRACARIA_SLUG = "vidracaria-california";

type LaunchFields = Pick<
  ManagedProject,
  "slug" | "clientKey" | "published" | "lifecycle" | "funnelIntent" |
    "funnelConfigured" | "funnelDeliveryMode" | "hasFunnelDestination" |
    "services" | "authorialCompositionAvailable"
>;

/** The editorial card never authorizes intake. Only the approved managed publication does. */
export function vidracariaIsOperational(project: LaunchFields | null | undefined): boolean {
  return Boolean(
    project &&
    project.slug === VIDRACARIA_SLUG &&
    project.clientKey === VIDRACARIA_SLUG &&
    project.lifecycle === "published" &&
    project.published &&
    project.funnelIntent === "orcamento" &&
    project.funnelConfigured &&
    project.authorialCompositionAvailable &&
    project.services.some((service) => service.title.trim()) &&
    (project.funnelDeliveryMode === "lead_only" ||
      (project.funnelDeliveryMode === "whatsapp" && project.hasFunnelDestination)),
  );
}
