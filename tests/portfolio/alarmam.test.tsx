import { expect, test } from "bun:test";
import {
  resolvePortfolioClientKey,
  resolvePortfolioStandards,
} from "../../src/lib/portfolio-global-config";
import { resolvePortfolioFunnelConfig } from "../../src/lib/portfolio-funnel-config";
import { resolvePortfolioFunnelContext } from "../../src/lib/portfolio-funnel-context";
import { portfolioSubmissionAllowed } from "../../src/lib/portfolio-funnel-authorization";
import { buildPortfolioQuizPreviewMessage } from "../../src/lib/portfolio-quiz-copy";
import catalog from "../../src/config/portfolio-catalog-standalone.json";
import { buildApprovedPortfolioEntries } from "../../src/lib/portfolio-sitemap.server";

const slug = "alarmam";
const standards = resolvePortfolioStandards(slug);
const cta = standards.contactFloating;

test("ALARMAM herda captação, crédito e o mesmo questionário no flutuante", () => {
  expect(resolvePortfolioClientKey(slug)).toBe(slug);
  expect(standards.staticPresentation).toBe(false);
  expect(
    standards.hostCapturePopup.enabled &&
      standards.footer.hostCredit &&
      standards.shareButton.enabled,
  ).toBe(true);
  expect(cta.enabled).toBe(true);
  expect(cta.behavior).toBe("funnel-modal");
  expect(cta.quizConfig).toEqual(resolvePortfolioFunnelConfig(slug));
  expect(cta.quizConfig?.requireContactDetails).toBe(true);
  expect(portfolioSubmissionAllowed("funnel-service", slug)).toBe(true);
  expect(portfolioSubmissionAllowed("portfolio-jkl-decor", slug)).toBe(false);
  expect(portfolioSubmissionAllowed("portfolio-alarmam", "jkl-decor")).toBe(false);
});
test("a revisão mantém comércio, serviço, região e destinatário", () => {
  const config = cta.quizConfig!;
  const funnelContext = resolvePortfolioFunnelContext(slug);
  expect(funnelContext.intent).toBe("orcamento");
  expect(funnelContext.source).toBe("PROJECT_CONTRACT");
  for (const service of ["Câmera Wi-Fi 3MP", "Revisão e manutenção de CFTV", "Monitoramento 24h"]) {
    expect(config.services).toContain(service);
    const answers = {
      service,
      experience: config.experienceOptions![1],
      period: config.periodOptions![0],
      timing: config.timingOptions![2],
      note: "",
    };
    const text = buildPortfolioQuizPreviewMessage({
      mode: cta.mode,
      studioName: cta.studioName,
      recipientName: cta.recipientName,
      proposalKind: config.proposalKind,
      location: "Curitiba/PR",
      pageUrl: "https://0web.com.br/portfolio/alarmam",
      answers,
      funnelContext,
    });
    for (const value of [
      "ALARMAM",
      "Curitiba/PR",
      service,
      answers.experience,
      answers.period,
      answers.timing,
    ])
      expect(text).toContain(value);
    expect(text).not.toMatch(/wa\.me|tel:|Roze|Chile/);
  }
});
test("descoberta pública no catálogo e uma única URL no sitemap", () => {
  expect(catalog.filter((c) => c.slug === slug && c.live && c.indexable)).toHaveLength(1);
  expect(
    buildApprovedPortfolioEntries().filter((c) => c.path === "/portfolio/alarmam"),
  ).toHaveLength(1);
});
