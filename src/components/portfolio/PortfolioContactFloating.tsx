import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { PortfolioCTAQuiz, type PortfolioQuizConfig } from "@/components/site/BeautyBookingQuiz";
import { trackEvent } from "@/lib/analytics";
import { FLOATING_SLOT, FLOATING_Z, hideNearFooter } from "@/lib/floating-stack";
import type { ContactMode, ContactTheme, FloatingPosition } from "@/lib/portfolio-global-config";
import type { PortfolioFunnelIntent } from "@/lib/portfolio-funnel-context";

type Props = {
  clientKey: string;
  studioName: string;
  recipientName: string;
  theme: ContactTheme;
  mode: ContactMode;
  label: string;
  position: FloatingPosition;
  quizConfig?: PortfolioQuizConfig;
  funnelIntent?: PortfolioFunnelIntent;
  slug?: string;
};

const POSITION: Record<FloatingPosition, string> = {
  "bottom-right": `${FLOATING_SLOT.right} right-4 sm:right-6`,
  "bottom-left": `${FLOATING_SLOT.one} left-4 sm:left-5`,
};

const THEME: Record<ContactTheme, string> = {
  pink: "bg-pink-600 text-white hover:bg-pink-500 focus-visible:ring-pink-300",
  gold: "bg-[#8a6b16] text-white hover:bg-[#a4811c] focus-visible:ring-[#D4AF37]",
  navy: "bg-[#0b2a6b] text-white hover:bg-[#123a90] focus-visible:ring-[#f7c948]",
};

/**
 * Botão flutuante universal de contato dos projetos `/portfolio/:slug`.
 * Abre o funil do próprio cliente (modal) — nunca expõe telefone, e-mail
 * ou link de mensageiro no bundle público.
 */
export function PortfolioContactFloating({
  clientKey,
  studioName,
  recipientName,
  theme,
  mode,
  label,
  position,
  quizConfig,
  funnelIntent,
  slug,
}: Props) {
  const [nearFooter, setNearFooter] = useState(false);
  const [nearPrimaryAction, setNearPrimaryAction] = useState(true);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll("[data-portfolio-hide-floating]"));
    const isVisible = (element: Element) => {
      const rect = element.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    };
    const visible = new Set<Element>(targets.filter(isVisible));
    setNearPrimaryAction(visible.size > 0);

    if (!targets.length) {
      setNearPrimaryAction(false);
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      const update = () => setNearPrimaryAction(targets.some(isVisible));
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      return () => {
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      };
    }

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setNearPrimaryAction(visible.size > 0);
    }, { threshold: 0.05 });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [slug]);
  useEffect(() => {
    const footer = document.querySelector("[data-portfolio-canonical-footer]") ?? document.querySelector("footer");
    if (!footer || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(([entry]) => setNearFooter(entry.isIntersecting), { threshold: 0.05 });
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);

  return (
    <PortfolioCTAQuiz
      clientKey={clientKey}
      studioName={studioName}
      recipientName={recipientName}
      theme={theme}
      mode={mode}
      quizConfig={quizConfig}
      funnelIntent={funnelIntent}
      ariaLabel={label}
      onOpen={() =>
        trackEvent("portfolio_contact_floating_click", {
          portfolio_slug: slug ?? clientKey,
          client_key: clientKey,
          page_type: "portfolio_client",
        })
      }
      className={`fixed ${FLOATING_Z.fab} inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm font-semibold shadow-lg hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${POSITION[position]} ${THEME[theme]} ${hideNearFooter(nearFooter || nearPrimaryAction)}`}
      aria-hidden={nearFooter || nearPrimaryAction}
    >
      <MessageCircle className="h-4 w-4" aria-hidden="true" />
      <span className="hidden sm:inline">{label}</span>
      <span className="sm:hidden">{label}</span>
    </PortfolioCTAQuiz>
  );
}
