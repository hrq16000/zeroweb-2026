export const PORTFOLIO_SITE_CREATION_URL = "https://0web.com.br/servicos/criacao-de-sites";

export function portfolioFunnelSignature(locale?: "pt-BR" | "es-CL"): string {
  return `${locale === "es-CL" ? "Sitio creado por 0WEB" : "Site criado pela 0WEB"}: ${PORTFOLIO_SITE_CREATION_URL}`;
}
