const GEO_CAMPAIGN_PATH = "/posicionamento-ia";

export function geoCampaignHref(placement: string): string {
  const content =
    placement
      .toLowerCase()
      .replace(/[^a-z0-9-]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 64) || "institutional";

  return `${GEO_CAMPAIGN_PATH}?utm_source=0web&utm_medium=internal&utm_campaign=geo-intelligence-360&utm_content=${encodeURIComponent(content)}`;
}
