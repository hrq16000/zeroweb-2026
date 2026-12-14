import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { requiresPortfolioE2E } from "../../scripts/resolve-portfolio-e2e-scope.mjs";

describe("escopo E2E de portfólios no CI", () => {
  const workflow = readFileSync(".github/workflows/portfolio-gates.yml", "utf8");
  const funnels = readFileSync("scripts/playwright-portfolio-funnels.mjs", "utf8");

  test("PR deriva o menor escopo seguro pelo resolvedor existente", () => {
    expect(workflow).toContain("Detectar escopo E2E do PR");
    expect(workflow).toContain("resolve-visual-regression-scope.mjs");
    expect(workflow).toContain("POPUP_SLUGS:");
    expect(workflow).toContain("E2E_ONLY_SLUGS:");
  });

  test("navegação institucional pula somente os E2E de funil específicos de portfólio", () => {
    expect(workflow).toContain('echo "nav_only=$NAVIGATION_ONLY"');
    expect(workflow).toContain("outputs.nav_only != 'true'");
    expect(workflow).toContain("outputs.portfolio_e2e == 'true'");
  });

  test("PWE-only pula popups/funis individuais e limita a regressão visual às superfícies institucionais", () => {
    expect(workflow).toContain("PWE_ONLY=true");
    expect(workflow).toContain('echo "pwe_only=$PWE_ONLY"');
    expect(workflow).toContain("steps.e2e-scope.outputs.pwe_only != 'true'");
    expect(workflow).toContain('VISUAL_ONLY="home,portfolio-index"');
    const pwe = readFileSync("scripts/playwright-pwe-mobile.mjs", "utf8");
    expect(pwe).toContain('name: "768x1024"');
    expect(pwe).toContain('name: "1440x900"');
  });

  test("push em main preserva escopo global", () => {
    expect(workflow).toContain('if [ "${{ github.event_name }}" = "pull_request" ]');
    expect(workflow).toContain('echo "escopo E2E: ${ONLY:-global}"');
  });

  test("pula os 109 funis de clientes em PRs editoriais/GEO sem tocar no runtime dos portfólios", () => {
    expect(requiresPortfolioE2E([
      "docs/EDITORIAL_KNOWLEDGE_NETWORK_20261212.md",
      "src/components/site/BlogContent.tsx",
      "src/components/site/ServiceKnowledge.tsx",
      "src/lib/blog-markdown.ts",
      "src/lib/geo-campaign-links.ts",
      "src/routes/funil-geo-intelligence-360.tsx",
      "src/routes/posicionamento-ia.ts",
      "src/routes/servicos.$slug.tsx",
      "src/routes/servicos.categoria.$slug.tsx",
      "src/routes/index.tsx",
      ".github/workflows/portfolio-gates.yml",
      "scripts/resolve-visual-regression-scope.mjs",
      "tests/seo/geo-campaign-interlinking.test.ts",
    ])).toBe(false);
  });

  test("mantém os funis completos quando muda rota, componente, cadastro ou infraestrutura compartilhada", () => {
    for (const file of [
      "src/routes/portfolio.dyzpromo.tsx",
      "src/routes/portfolio.$slug.tsx",
      "src/components/portfolio/PortfolioStandardShell.tsx",
      "src/components/site/PortfolioUpsell.tsx",
      "src/components/funnel/FunnelCTAButton.tsx",
      "src/hooks/useFunnel.ts",
      "src/lib/contact-intent.ts",
      "src/lib/lead-intake.functions.ts",
      "src/config/portfolio-clients.json",
    ]) {
      expect(requiresPortfolioE2E([file])).toBe(true);
    }
  });

  test("falha fechada quando o diff não está disponível e mantém execução global na main", () => {
    expect(requiresPortfolioE2E([])).toBe(true);
    expect(workflow).toContain("PORTFOLIO_E2E_REQUIRED=true");
    expect(workflow).toContain('echo "portfolio_e2e=$PORTFOLIO_E2E_REQUIRED"');
  });

  test("os três E2E específicos de portfólio usam o novo gate de impacto", () => {
    expect(workflow.split("outputs.portfolio_e2e == 'true'").length - 1).toBe(3);
  });

  test("funil aceita CSV de slugs sem quebrar variável singular legada", () => {
    expect(funnels).toContain("E2E_ONLY_SLUGS");
    expect(funnels).toContain("E2E_ONLY_SLUG");
    expect(funnels).toContain("onlySlugs.includes(client.slug)");
  });
});


test("R5 service performance changes remain in the strict PWE scope", () => {
  const workflow = readFileSync(".github/workflows/portfolio-gates.yml", "utf8");
  const allowlist = workflow.split("\n").find((line) => line.includes(") PWE_CODE_CHANGED=true ;;"));
  expect(allowlist).toBeDefined();
  const scopedPaths = allowlist!.trim().split(") PWE_CODE_CHANGED=true ;;")[0].split("|");
  expect(scopedPaths).toContain("src/components/site/RedesSimulator.tsx");
  expect(scopedPaths).toContain("src/components/site/ServicesWebMcpRegistration.tsx");
  expect(scopedPaths).toContain("src/styles/services.css");
  expect(scopedPaths).toContain("src/lib/hydration-guard.ts");
  expect(scopedPaths).toContain("tests/performance/services-critical-css.test.ts");
  expect(scopedPaths).not.toContain("src/styles.css");
  expect(scopedPaths).not.toContain("src/routes/index.tsx");
});
