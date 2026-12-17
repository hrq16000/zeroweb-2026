import { PORTFOLIO_SITE_CREATION_URL } from "@/lib/portfolio-funnel-promotion";

/** Keep the agency offer in the review, separate from the customer's submission. */
export function PortfolioFunnelPromotion({ locale = "pt-BR" }: { locale?: "pt-BR" | "es-CL" }) {
  const spanish = locale === "es-CL";
  return (
    <aside aria-label={spanish ? "Sitio creado por 0WEB" : "Site criado pela 0WEB"}
      data-portfolio-funnel-promotion className="mt-4 border-t border-current pt-3 text-sm leading-relaxed">
      <span className="block">
        {spanish ? "¿Te gustó este sitio? Diseño y desarrollo por " : "Gostou deste site? Design e desenvolvimento pela "}<strong>0WEB</strong>.
      </span>
      <a href={PORTFOLIO_SITE_CREATION_URL} target="_blank" rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2">
        {spanish ? "Conoce el servicio de creación de sitios (nueva pestaña)" : "Quero um site assim (abre em nova aba)"}
      </a>
    </aside>
  );
}
