import { PortfolioManagedView } from "@/components/portfolio/PortfolioManagedView";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import type { ManagedProject } from "@/lib/portfolio-managed";

export default function VidracariaOperationalPage({ project }: { project: ManagedProject }) {
  const services = project.services.map(({ title }) => title);
  return (
    <PortfolioStandardShell
      slug={project.slug}
      includePlatformFooter={false}
      clientKeyOverride={project.clientKey}
      siteNameOverride={project.displayName}
      contactModeOverride="proposal"
      contactLabelOverride={project.ctaLabel}
      funnelIntentOverride="orcamento"
      quizConfigOverride={{ services, proposalKind: "service" }}
      seoContextOverride={{
        title: project.displayName,
        segment: project.segment,
        city: project.city,
        state: project.state,
        tags: services,
        services,
        summary: project.summary || project.seoDescription,
        projectType: "managed",
        image: project.heroImageUrl,
      }}
    >
      <PortfolioManagedView project={project} />
    </PortfolioStandardShell>
  );
}
