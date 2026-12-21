import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

describe("Lighthouse escopado por portfolios alterados", () => {
  const workflow = readFileSync(".github/workflows/lighthouse.yml", "utf8");
  const config = readFileSync(".lighthouserc.cjs", "utf8");

  test("workflow reaproveita o resolvedor seguro de slugs", () => {
    expect(workflow).toContain("resolve-visual-regression-scope.mjs");
    expect(workflow).toContain("only=$ONLY");
    expect(workflow).toContain("LHCI_ONLY:");
  });

  test("escopo individual roda um único shard", () => {
    expect(workflow).toContain("MODE=portfolio");
    expect(workflow).toContain("SHARDS='[0]'");
  });

  test("config mede somente os slugs indicados quando LHCI_ONLY existe", () => {
    expect(config).toContain('process.env.LHCI_ONLY');
    expect(config).toContain("individualPortfolioOnly.map");
    expect(config).toContain("LIGHTHOUSE_ONLY.length === 0");
  });

  test("demos catalogadas só recebem aviso de SEO quando todo o escopo é não indexável", () => {
    expect(config).toContain('src/config/portfolio-catalog.json');
    expect(config).toContain("draftPortfolioSlugs");
    expect(config).toContain("selectedPortfolioSlugs");
    expect(config).toContain("DEMO_ONLY");
    expect(config).toContain('"categories:performance": ["error", { minScore: 0.9 }]');
  });

  test("token portfolio-index mede apenas o hub /portfolio", () => {
    expect(config).toContain('LIGHTHOUSE_ONLY.includes("portfolio-index")');
    expect(config).toContain('slug !== "portfolio-index"');
    expect(config).toContain('[`${TARGET_URL}/portfolio`]');
  });

  test("mudança cromática isolada da faixa mantém A11y/visual sem disparar Lighthouse", () => {
    expect(workflow).toContain("HOME_MOTION_ONLY=true");
    expect(workflow).toContain("MODE=home-motion");
    expect(workflow).toContain("RUN=false");
    expect(workflow).toContain("src/components/site/home-agency-motion.css");
    expect(workflow).toContain("scripts/playwright-visual-regression.mjs");
    expect(workflow).toContain("if [ \"$HOME_MOTION_ONLY\" = true ]");
  });

  test("PR usa o HEAD atual da branch base, não o base.sha congelado no evento", () => {
    expect(workflow).toContain("PR_BASE_REF: ${{ github.event.pull_request.base.ref }}");
    expect(workflow).toContain('refs/heads/${BASE_REF}:refs/remotes/origin/${BASE_REF}');
    expect(workflow).toContain('git rev-parse "refs/remotes/origin/${BASE_REF}"');
  });

  test("GEO funnel mede a rota dedicada, mantém Performance/A11y e trata SEO como noindex", () => {
    expect(workflow).toContain('elif [ "$ONLY" = "geo-funnel" ]; then');
    expect(workflow).toContain("MODE=geo-funnel");
    expect(config).toContain('const GEO_FUNNEL_ONLY = LIGHTHOUSE_SCOPE === "geo-funnel";');
    expect(config).toContain("const geoFunnelUrls = GEO_FUNNEL_ONLY && shardIndex === 0");
    expect(config).toContain("...geoFunnelUrls");
    expect(config).toContain('"categories:performance": ["error", { minScore: 0.9 }]');
    expect(config).toContain('"categories:accessibility": ["error", { minScore: 0.95 }]');
    expect(config).toContain('PREVIEW_ONLY || DEMO_ONLY || GEO_FUNNEL_ONLY ? "warn" : "error"');
  });

  test("Home-only mede a raiz institucional sem converter home em slug de portfólio", () => {
    expect(workflow).toContain('elif [ "$ONLY" = "home" ]; then');
    expect(workflow).toContain("MODE=home");
    expect(config).toContain('LIGHTHOUSE_SCOPE === "home"');
    expect(config).toContain("const homeUrls = HOME_ONLY && shardIndex === 0");
    expect(config).toContain("...homeUrls");
    expect(config).toContain("numberOfRuns: NAVIGATION_ONLY || HOME_ONLY || GEO_FUNNEL_ONLY || PWE_ONLY ? 1 : 2");
    expect(config).toContain('"categories:performance": ["error", { minScore: 0.9 }]');
    expect(config).toContain('"categories:seo": [PREVIEW_ONLY || DEMO_ONLY || GEO_FUNNEL_ONLY ? "warn" : "error", { minScore: 0.95 }]');
  });

  test("navegação institucional mede quatro rotas relevantes em um shard, sem afrouxar budgets", () => {
    expect(workflow).toContain("MODE=navigation");
    expect(workflow).toContain("SHARDS='[0]'");
    expect(config).toContain('LIGHTHOUSE_SCOPE === "navigation"');
    expect(config).toContain('`${TARGET_URL}/mapa-do-site`');
    expect(config).toContain("numberOfRuns: NAVIGATION_ONLY || HOME_ONLY || GEO_FUNNEL_ONLY || PWE_ONLY ? 1 : 2");
    expect(config).toContain('"categories:performance": ["error", { minScore: 0.9 }]');
    expect(config).toContain('"categories:seo": [PREVIEW_ONLY || DEMO_ONLY || GEO_FUNNEL_ONLY ? "warn" : "error", { minScore: 0.95 }]');
  });

  test("PWE mede campanha e serviços em mobile com budgets estritos e sem noindex local", () => {
    expect(workflow).toContain("PWE_ONLY=true");
    expect(workflow).toContain("MODE=pwe");
    expect(config).toContain("LHCI_ALLOW_INDEXABLE_LOCAL=1 bun run preview:prod");
    expect(config).toContain('LIGHTHOUSE_SCOPE === "pwe"');
    expect(config).toContain('`${TARGET_URL}/presenca-web-essencial`');
    expect(config).toContain('`${TARGET_URL}/servicos/automacao-com-ia`');
    expect(config).toContain('formFactor: "mobile"');
    expect(config).toContain('throttlingMethod: "devtools"');
    expect(config).toContain('"categories:performance": ["error", { minScore: 0.9 }]');
    expect(config).toContain('"categories:seo": [PREVIEW_ONLY || DEMO_ONLY || GEO_FUNNEL_ONLY ? "warn" : "error", { minScore: 0.95 }]');
    expect(config).toContain('"largest-contentful-paint": ["error", { maxNumericValue: 2500 }]');
    expect(config).toContain('"total-blocking-time": ["error", { maxNumericValue: 200 }]');
    expect(config).toContain('"total-blocking-time": ["error", { maxNumericValue: 150 }]');
    expect(config).toContain("assertMatrix");
    expect(config).toContain("assertions: baselineAssertions");
  });

  test("push em main mede o próprio commit e não disputa com o deploy", () => {
    expect(workflow).toContain("LHCI_USE_LOCAL:");
    expect(workflow).toContain("github.event_name != 'workflow_dispatch'");
    expect(config).toContain("LHCI_USE_LOCAL");
    expect(config).toContain("USE_LOCAL_SERVER");
    expect(config).toContain("startServerCommand");
  });

  test("workflow_dispatch preserva auditoria explícita de URL externa", () => {
    expect(workflow).toContain("workflow_dispatch");
    expect(workflow).toContain("target_url");
    expect(config).toContain('process.env.LHCI_TARGET_URL || "https://0web.com.br"');
  });

  test("artefatos ocultos do Lighthouse são publicados", () => {
    expect(workflow).toContain("include-hidden-files: true");
    expect(workflow).toContain(".lighthouseci/**");
  });

  test("remoção do WebPage JSON-LD não dispara gate visual global", () => {
    const workflow = readFileSync(".github/workflows/lighthouse.yml", "utf8");
    expect(workflow).toContain("@type.*WebPage");
    expect(workflow).toContain("isPartOf:");
  });
});


test("R5 service performance changes remain in the strict PWE scope", () => {
  const workflow = readFileSync(".github/workflows/lighthouse.yml", "utf8");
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

test("mixed campaign and shared changes preserve global desktop and add the complete mobile PWE gate", () => {
  const workflow = readFileSync(".github/workflows/lighthouse.yml", "utf8");
  expect(workflow).toContain("PWE_CAMPAIGN_CHANGED=true");
  expect(workflow).toContain('elif [ "$PWE_CAMPAIGN_CHANGED" = true ]; then');
  expect(workflow).toContain("SHARDS='[0,1,2,3,4]'");
  expect(workflow).toContain("matrix.shard == 4 && 'pwe'");
  expect(workflow).toContain("matrix.shard == 4 && '0'");
  expect(workflow).toContain("needs.scope.outputs.mode == 'pwe' || matrix.shard == 4");
  expect(workflow).toContain("LHCI_SHARD_COUNT: 4");
});
