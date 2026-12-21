/** Portfolio-specific routing policy. Institutional and host-acquisition funnels are unchanged. */
import { isPortfolioClientKey } from "@/lib/portfolio-client-keys";
import { resolvePortfolioStandards } from "@/lib/portfolio-global-config";

export function isPortfolioInformationOnly(clientKey: string | null | undefined): boolean {
  return !!clientKey && isPortfolioClientKey(clientKey) && resolvePortfolioStandards(clientKey).staticPresentation;
}

function formScope(slug: string, config?: unknown): { owner: string | null; invalid: boolean } {
  const key = /^(?:funnel|portfolio)-(.+)$/.exec(slug)?.[1];
  const row = config && typeof config === "object" && !Array.isArray(config)
    ? config as Record<string, unknown> : {};
  if (row.portfolio_owned === true || row.portfolio_managed === true) {
    const valid = !!key && /^[a-z0-9][a-z0-9-]{1,78}[a-z0-9]$/.test(key) && row.client_key === key;
    return { owner: valid ? key : null, invalid: !valid };
  }
  return { owner: isPortfolioClientKey(key) ? key : null, invalid: false };
}

/** Canonical and historical portfolio form slugs identify their owner, not a visitor-supplied destination. */
export function portfolioFormOwner(slug: string, config?: unknown): string | null {
  return formScope(slug, config).owner;
}

export function portfolioSubmissionAllowed(formSlug: string, clientKey?: string | null, config?: unknown): boolean {
  const { owner, invalid } = formScope(formSlug, config);
  return !invalid && !isPortfolioInformationOnly(owner) && !isPortfolioInformationOnly(clientKey) &&
    (!owner || !clientKey || owner === clientKey) &&
    // Managed projects never inherit a shared/institutional form.
    (!clientKey || isPortfolioClientKey(clientKey) || owner === clientKey);
}
