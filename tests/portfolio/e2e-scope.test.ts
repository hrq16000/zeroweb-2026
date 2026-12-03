import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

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
    expect(workflow).toContain("if: steps.e2e-scope.outputs.nav_only != 'true'");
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
