import type { ReactNode } from "react";
import "@/styles/portfolio-lcp-overrides.css";
import { PortfolioShareButton } from "@/components/site/PortfolioShareButton";
import { PortfolioUpsellPopup } from "@/components/site/PortfolioUpsellPopup";
import { PortfolioContactFloating } from "@/components/portfolio/PortfolioContactFloating";
import { PortfolioStandardFooter } from "@/components/portfolio/PortfolioStandardFooter";
import {
  findPortfolioClient,
  resolvePortfolioClientKey,
  resolvePortfolioStandards,
} from "@/lib/portfolio-global-config";
import { PortfolioVitals } from "@/lib/portfolio-vitals";
import { PortfolioView } from "@/components/portfolio/PortfolioView";
import { PortfolioBackToTop } from "@/components/portfolio/PortfolioBackToTop";
import { PortfolioSocialProofPopup } from "@/components/portfolio/PortfolioSocialProofPopup";
import { resolvePortfolioAssets } from "@/lib/portfolio-assets";
import { PortfolioConversionNarrative } from "@/components/portfolio/PortfolioConversionNarrative";
import type { PortfolioQuizConfig } from "@/components/site/BeautyBookingQuiz";
import type { ContactMode } from "@/lib/portfolio-global-config";
import type { PortfolioFunnelIntent } from "@/lib/portfolio-funnel-context";
import { PortfolioSeoNetwork } from "@/components/portfolio/PortfolioSeoNetwork";
import type { PortfolioSeoContextOverride } from "@/lib/portfolio-seo-network";

type Props = {
  slug: string;
  children: ReactNode;
  /**
   * Kept for route compatibility. The shell now owns the only canonical
   * footer, so legacy client footers are hidden inside the client region.
   */
  includePlatformFooter?: boolean;
  clientKeyOverride?: string;
  siteNameOverride?: string;
  contactModeOverride?: ContactMode;
  contactLabelOverride?: string;
  funnelIntentOverride?: PortfolioFunnelIntent;
  quizConfigOverride?: PortfolioQuizConfig;
  /** Contexto factual opcional para o grafo universal de SEO (Managed/runtime). */
  seoContextOverride?: PortfolioSeoContextOverride;
  localeOverride?: "es-CL";
  seoNetworkEnabled?: boolean;
  /** A composição pode posicionar seu próprio controle de divulgação (sem duplicar o flutuante). */
  shareButtonInClientContent?: boolean;
  /** Independent demos must not expose the default commercial intake. */
  conversionNarrativeEnabled?: boolean;
  /** A dedicated local demo may own its floating CTA without opening a commercial intake. */
  contactFloatingEnabled?: boolean;
};

/**
 * Casca universal dos projetos `/portfolio/:slug`.
 *
 * Aplica automaticamente — a projetos atuais e futuros — os padrões globais:
 * botão de compartilhar, botão flutuante de contato (funil do cliente),
 * rodapé padrão com crédito da hospedagem e pop-up de captação da 0WEB.
 *
 * Overrides por cliente ficam em `src/config/portfolio-global-config.json`.
 */
export function PortfolioStandardShell({
  slug,
  children,
  includePlatformFooter = false,
  clientKeyOverride,
  siteNameOverride,
  contactModeOverride,
  contactLabelOverride,
  funnelIntentOverride,
  quizConfigOverride,
  seoContextOverride,
  localeOverride,
  seoNetworkEnabled = true,
  shareButtonInClientContent = false,
  conversionNarrativeEnabled = true,
  contactFloatingEnabled = true,
}: Props) {
  // Older dedicated routes still pass this flag. Footer ownership is now
  // centralized so the client footer can never appear above the About block.
  void includePlatformFooter;
  const standards = resolvePortfolioStandards(slug);
  const client = findPortfolioClient(slug);
  const clientKey = resolvePortfolioClientKey(slug) ?? clientKeyOverride;
  const siteName = client?.siteName ?? siteNameOverride ?? "Projeto";
  const proof = resolvePortfolioAssets(slug)?.proof;

  return (
    // overflow-x-clip: reveals horizontais em curso não podem gerar scroll lateral no mobile.
    <div className="portfolio-standard-shell overflow-x-clip" data-portfolio-slug={slug}>
      <PortfolioVitals slug={slug} />
      <PortfolioView slug={slug} />
      {standards.shareButton.enabled && !shareButtonInClientContent ? (
        <PortfolioShareButton
          locale={localeOverride}
          position={standards.shareButton.position}
          variant={standards.shareButton.variant}
          label={standards.shareButton.label}
          slug={slug}
          siteName={siteName}
        />
      ) : null}

      {/*
       * Dedicated pages historically rendered their own footer/host credit.
       * Keep their editorial content intact but suppress those legacy footer
       * nodes inside this boundary. The canonical footer below is always the
       * last content section after About and the presence kit.
       *
       * The client's own content always renders FIRST — visitors arriving
       * from search or shared links must see the business hero/CTA above the
       * fold. The 0WEB "Sobre o projeto" narrative belongs after the client
       * content, right before the presence kit.
       */}
      <div
        data-portfolio-client-content
        className="[&_footer]:hidden [&_[data-portfolio-host-credit]]:hidden"
      >
        {children}
      </div>

      {seoNetworkEnabled ? <PortfolioSeoNetwork slug={slug} context={seoContextOverride} /> : null}

      {conversionNarrativeEnabled ? <PortfolioConversionNarrative slug={slug} locale={localeOverride} /> : null}

      {clientKey && proof && (proof as { enabled?: boolean }).enabled !== false ? <PortfolioSocialProofPopup clientKey={clientKey} {...proof} /> : null}

      {standards.footer.enabled ? (
        <PortfolioStandardFooter
          locale={localeOverride}
          siteName={siteName}
          variant={standards.footer.variant}
          showYear={standards.footer.showYear}
          hostCredit={standards.footer.hostCredit}
          slug={slug}
        />

      ) : null}

      {contactFloatingEnabled && standards.contactFloating.enabled && clientKey ? (
        <PortfolioContactFloating
          clientKey={clientKey}
          studioName={standards.contactFloating.studioName}
          recipientName={standards.contactFloating.recipientName}
          theme={standards.contactFloating.theme}
          mode={contactModeOverride ?? standards.contactFloating.mode}
          label={contactLabelOverride ?? standards.contactFloating.label}
          position={standards.contactFloating.position}
          quizConfig={quizConfigOverride ?? standards.contactFloating.quizConfig}
          funnelIntent={funnelIntentOverride}
          slug={slug}
        />
      ) : null}

      <PortfolioBackToTop locale={localeOverride} />

      {/* Camada externa da hospedagem: obrigatória, com guard de instância única. */}
      <PortfolioUpsellPopup pageName={`portfolio-${slug}`} />
    </div>
  );
}
