/** Portfolio-specific routing policy. Institutional and host-acquisition funnels are unchanged. */
import { isPortfolioClientKey } from "@/lib/portfolio-client-keys";
import { resolvePortfolioStandards } from "@/lib/portfolio-global-config";

export function isPortfolioInformationOnly(clientKey: string | null | undefined): boolean {
  return !!clientKey && isPortfolioClientKey(clientKey) && resolvePortfolioStandards(clientKey).staticPresentation;
}

/** Canonical and historical portfolio form slugs identify their owner, not a visitor-supplied destination. */
export function portfolioFormOwner(slug: string) {
  const key = /^(?:funnel|portfolio)-(.+)$/.exec(slug)?.[1];
  return isPortfolioClientKey(key) ? key : null;
}

export function portfolioSubmissionAllowed(formSlug: string, clientKey?: string | null): boolean {
  const owner = portfolioFormOwner(formSlug);
  return !isPortfolioInformationOnly(owner) && !isPortfolioInformationOnly(clientKey) &&
    (!owner || !clientKey || owner === clientKey);
}
