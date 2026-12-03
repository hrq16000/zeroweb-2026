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
