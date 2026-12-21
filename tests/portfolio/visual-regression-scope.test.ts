import { describe, expect, test } from "bun:test";
import { readFileSync, statSync } from "node:fs";
import { compositionRegistryClients, resolveVisualRegressionScope, routeComponentClients } from "../../scripts/resolve-visual-regression-scope.mjs";
import { resolveVisualBaselineAction } from "../../scripts/visual-baseline-policy.mjs";

const clients = [
  {
    slug: "ag-electrical-services",
    componentFile: "src/components/site/AgElectricalServicesPage.tsx",
  },
  {
    slug: "angel-mix-brecho",
    componentFile: "src/components/site/AngelMixBrechoPage.tsx",
  },
  {
    slug: "miro-tech",
    componentFile: "src/components/site/MiroTechPage.tsx",
  },
];

describe("escopo seguro da regressão visual", () => {
  test("limita a slugs quando só componentes individuais mudaram", () => {
    expect(
      resolveVisualRegressionScope(
        [
          "src/components/site/MiroTechPage.tsx",
          "src/components/site/AgElectricalServicesPage.tsx",
          "tests/seo/portfolio-original-content-wave3.test.ts",
        ],
        clients,
      ),
    ).toEqual(["ag-electrical-services", "miro-tech"]);
  });

  test("reconhece ativos dentro do diretório exclusivo do portfolio", () => {
    expect(
      resolveVisualRegressionScope(
        ["public/images/angel-mix-brecho/hero.webp"],
        clients,
      ),
    ).toEqual(["angel-mix-brecho"]);
  });

  test("família local-first usa conjunto representativo estável", () => {
    expect(
      resolveVisualRegressionScope(
        [
          "src/components/portfolio/PortfolioSeoNetwork.tsx",
          "src/lib/portfolio-place-directory.ts",
          "src/lib/portfolio-places.ts",
          "src/lib/portfolio-seo-network.ts",
          "src/routes/portfolio-em.$local.tsx",
          "tests/portfolio/portfolio-place-directory.test.ts",
          "tests/portfolio/universal-seo-network.test.ts",
          "scripts/resolve-visual-regression-scope.mjs",
        ],
        clients,
      ),
    ).toEqual([
      "ag-electrical-services",
      "marmitaria-dom-diego",
      "mirassol-conserta-celular",
      "guaratuba-oficina-nautica",
    ]);
  });

  test("família local-first volta ao global se surgir arquivo amplo fora do contrato", () => {
    expect(
      resolveVisualRegressionScope(
        [
          "src/lib/portfolio-seo-network.ts",
          "src/routes/portfolio-em.$local.tsx",
          "public/0web-logo.png",
        ],
        clients,
      ),
    ).toEqual([]);
  });

  test("escopa o índice /portfolio isoladamente sem atingir os 96 projetos", () => {
    expect(
      resolveVisualRegressionScope(
        [
          "src/routes/portfolio.index.tsx",
          "tests/portfolio/portfolio-crawl-directory.test.ts",
          "tests/portfolio/visual-regression-scope.test.ts",
          "scripts/resolve-visual-regression-scope.mjs",
          ".lighthouserc.cjs",
        ],
        clients,
      ),
    ).toEqual(["portfolio-index"]);
  });

  test("descobre portfólio legado pela rota canônica sem cair no gate global", () => {
    const routeSource = `
      const JklMarcenariaPage = lazy(() =>
        import("@/components/site/JklMarcenariaPage").then((m) => ({ default: m.JklMarcenariaPage })),
      );
      const render = slug === "jkl-marcenaria" ? (
        <JklMarcenariaPage />
      ) : null;
    `;
    const routeClients = routeComponentClients(routeSource);
    expect(routeClients).toEqual([
      {
        slug: "jkl-marcenaria",
        componentFile: "src/components/site/JklMarcenariaPage.tsx",
      },
    ]);
    expect(
      resolveVisualRegressionScope(
        ["src/components/site/JklMarcenariaPage.tsx"],
        [...clients, ...routeClients],
      ),
    ).toEqual(["jkl-marcenaria"]);
  });

  test("mapeia composição autoral ADHONEP sem escopar outros portfólios", () => {
    const registry = readFileSync("src/components/portfolio/composition/registry.ts", "utf8");
    const authors = compositionRegistryClients(registry);
    expect(authors).toContainEqual({
      slug: "adhonep-curitiba",
      componentFile: "src/components/site/AdhonepCuritibaPage.tsx",
    });
    expect(resolveVisualRegressionScope(
      ["src/components/site/AdhonepCuritibaPage.tsx"],
      [...clients, ...authors],
    )).toEqual(["adhonep-curitiba"]);
  });

  test("rota dedicada do D.Y.Z usa apenas seu slug, sem afrouxar limite visual", () => {
    const dedicatedClients = [
      ...clients,
      { slug: "dyzpromo", componentFile: "src/components/site/DyzPromoPage.tsx" },
    ];
    expect(resolveVisualRegressionScope(
      [
        "src/routes/portfolio.dyzpromo.tsx",
        "tests/portfolio/visual-regression-scope.test.ts",
        "scripts/resolve-visual-regression-scope.mjs",
      ],
      dedicatedClients,
    )).toEqual(["dyzpromo"]);
    expect(resolveVisualRegressionScope(
      ["src/routes/portfolio.dyzpromo.tsx", "src/components/portfolio/PortfolioStandardShell.tsx"],
      dedicatedClients,
    )).toEqual([]);
    expect(resolveVisualRegressionScope(
      ["src/routes/portfolio.nao-registrado.tsx"],
      dedicatedClients,
    )).toEqual([]);
  });

  test("mídias administradas usam baseline Production com validação de carregamento", () => {
    const workflow = readFileSync(".github/workflows/portfolio-gates.yml", "utf8");
    const capture = workflow.split("Capturar baseline visual Production")[1]?.split("Regressão visual (Production")[0] ?? "";
    const routesLine = workflow.match(/VISUAL_PRODUCTION_ROUTES: ([^\r\n]+)/)?.[1] ?? "";
    const productionRoutes = routesLine.split(",").map((slug) => slug.trim());
    for (const slug of ["refrigeracao-maresia", "studio-de-cilios", "lk-alvenaria", "paulo-mestre-de-obras"]) {
      expect(capture).toContain(slug);
      expect(productionRoutes).toContain(slug);
    }
    expect(capture).toContain('VISUAL_READ_ONLY: "1"');
    expect(workflow).toContain('VISUAL_SKIP="$VISUAL_PRODUCTION_ROUTES" bun run test:visual');
  });

  test("reformulação editorial isolada da Home usa escopo Home + índice e não dispara funis de portfólio", () => {
    const homeFiles = [
      "src/routes/index.tsx",
      "src/components/site/HomeAgencyExperienceR1.tsx",
      "docs/STATUS_EXECUCAO.md",
      "docs/skills/CHANGELOG.md",
      "docs/reports/HOME_AGENCIA_INTEGRADA_R1_2026-12-01.md",
      "scripts/resolve-visual-regression-scope.mjs",
      "tests/portfolio/visual-regression-scope.test.ts",
    ];
    expect(resolveVisualRegressionScope(homeFiles, clients)).toEqual(["home", "portfolio-index"]);
    expect(resolveVisualRegressionScope(
      [...homeFiles, "src/components/site/Header.tsx"],
      clients,
    )).toEqual([]);
  });

  test("rota dedicada do GEO Intelligence usa captura exclusiva sem escopar o shell compartilhado", () => {
    const files = [
      "src/routes/funil-geo-intelligence-360.tsx",
      "scripts/audit-accessibility.mjs",
      "scripts/playwright-visual-regression.mjs",
      "scripts/playwright-geo-funnel-e2e.mjs",
    "scripts/playwright-hydration.mjs",
    "src/components/site/GeoIntelligenceLocationField.tsx",
    "src/lib/geo-intelligence-funnel.test.ts",
    "src/lib/geo-intelligence-funnel.ts",
    "src/lib/geo-intelligence-location.functions.ts",
    "src/lib/geo-intelligence-location.server.ts",
    "src/lib/geo-intelligence-location.test.ts",
    "src/lib/geo-intelligence-location.ts",
    "src/lib/lead-intake.functions.ts",
      "docs/0WEB_GEO_INTELLIGENCE_360_STATUS_20261212.md",
      ".github/workflows/portfolio-gates.yml",
      ".github/workflows/lighthouse.yml",
      ".lighthouserc.cjs",
      "scripts/resolve-visual-regression-scope.mjs",
      "tests/portfolio/visual-regression-scope.test.ts",
      "tests/portfolio/lighthouse-scope.test.ts",
    ];
    expect(resolveVisualRegressionScope(files, clients)).toEqual(["geo-funnel"]);
    expect(resolveVisualRegressionScope([...files, "src/components/site/Header.tsx"], clients)).toEqual([]);
  });

  test("CSS exclusivo da faixa animada limita a regressão visual à Home", () => {
    const files = [
      "src/components/site/home-agency-motion.css",
      ".github/workflows/portfolio-gates.yml",
      ".github/workflows/lighthouse.yml",
      ".lighthouserc.cjs",
      "scripts/playwright-visual-regression.mjs",
      "scripts/resolve-visual-regression-scope.mjs",
      "tests/portfolio/visual-regression-scope.test.ts",
      "tests/visual/approved-hashes.json",
    ];
    expect(resolveVisualRegressionScope(files, clients)).toEqual(["home"]);
    expect(resolveVisualRegressionScope(
      [...files, "src/components/site/Header.tsx"],
      clients,
    )).toEqual([]);
  });

  test("contraste isolado do trilho Home usa escopo institucional sem relaxar alterações compartilhadas", () => {
    const files = [
      "src/components/site/home-agency-motion.css",
      "scripts/audit-accessibility.mjs",
      "scripts/verify-doce-coracao.mjs",
      ".github/workflows/doce-coracao-visual-qa.yml",
      "scripts/resolve-visual-regression-scope.mjs",
      "tests/portfolio/visual-regression-scope.test.ts",
    ];
    expect(resolveVisualRegressionScope(files, clients)).toEqual(["home", "portfolio-index"]);
    expect(resolveVisualRegressionScope([...files, "src/components/portfolio/PortfolioStandardShell.tsx"], clients)).toEqual([]);
  });

  test("navegação institucional mede somente Home e índice do portfólio", () => {
    const navFiles = [
      "docs/PWE_NAVIGATION_CROSS_LINKS_R1.md",
      "docs/skills/CHANGELOG.md",
      "docs/0WEB_GEO_CAMPAIGN_DISTRIBUTION_R1_20261212.md",
      "src/lib/geo-campaign-links.ts",
      "src/lib/geo-campaign-links.test.ts",
      "src/routes/servicos.$slug.tsx",
      "src/routes/servicos.google-meu-negocio.tsx",
      "src/routes/servicos.presenca-digital.tsx",
      "src/components/site/home-agency-motion.css",
      "scripts/playwright-visual-regression.mjs",
      "src/components/site/Header.tsx",
      "src/components/site/Footer.tsx",
      "src/config/brand-integrity.json",
      "src/routes/index.tsx",
      "src/routes/mapa-do-site.tsx",
      ".github/workflows/lighthouse.yml",
      ".github/workflows/portfolio-gates.yml",
      ".lighthouserc.cjs",
      "scripts/resolve-visual-regression-scope.mjs",
      "tests/portfolio/visual-regression-scope.test.ts",
      "tests/portfolio/lighthouse-scope.test.ts",
      "tests/portfolio/e2e-scope.test.ts",
    ];
    expect(resolveVisualRegressionScope(navFiles, clients)).toEqual(["home", "portfolio-index"]);
    expect(resolveVisualRegressionScope(
      [...navFiles, "src/components/portfolio/PortfolioStandardShell.tsx"],
      clients,
    )).toEqual([]);
  });

  test("mantém escopo global para componente compartilhado", () => {
    expect(
      resolveVisualRegressionScope(
        ["src/components/portfolio/PortfolioStandardShell.tsx"],
        clients,
      ),
    ).toEqual([]);
  });

  test("mantém escopo global para ativo público não resolvido", () => {
    expect(
      resolveVisualRegressionScope(["public/0web-logo.png"], clients),
    ).toEqual([]);
  });

  test("remoção do WebPage JSON-LD não dispara gate visual global", () => {
    const workflow = readFileSync(".github/workflows/portfolio-gates.yml", "utf8");
    expect(workflow).toContain("@type.*WebPage");
    expect(workflow).toContain("isPartOf:");
  });

  test("galeria responsiva da D.Y.Z preserva JPEGs originais e o lightbox", () => {
    const generator = readFileSync("scripts/generate-portfolio-perf-images.mjs", "utf8");
    const page = readFileSync("src/components/site/DyzPromoPage.tsx", "utf8");
    for (const image of ["faixa-equipe","cancela-mall","cancela-shopping","acao-semaforo","entrega-residencial","panfletagem-praca","bandeira-centro"]) {
      expect(generator).toContain('"' + image + '"');
      expect(statSync("public/images/dyzpromo/" + image + ".jpeg").size).toBeGreaterThan(0);
    }
    expect(generator).toContain("for (const width of [480, upperWidth])");
    expect(generator).toContain('["acao-semaforo", "entrega-residencial", "bandeira-centro"].includes(imageName) ? 640 : 800');
    expect(page).toContain("const upperWidth =");
    expect(page).toContain('imageName && ["acao-semaforo", "entrega-residencial", "bandeira-centro"].includes(imageName)');
    expect(page).toContain("${imageName}-${upperWidth}.webp ${upperWidth}w");
    expect(generator).toContain("converted[0] >= converted[1]");
    expect(page).toContain("srcSet={srcSet}");
    expect(page).toContain("detail: { src, alt }");
    expect(page).toContain('imageName !== "panfletagem-semaforo"');
    expect(page).toContain("loading={priority ? \"eager\" : \"lazy\"}");
  });

  test("favicon da D.Y.Z reutiliza PNG local e leve, sem alterar canonical nem OG", () => {
    const route = readFileSync("src/routes/portfolio.dyzpromo.tsx", "utf8");
    expect(route).toContain('const ICON = "/images/dyzpromo/logo-dyz-promo-touch.png"');
    expect(route).toContain('{ rel: "icon", type: "image/png", href: ICON }');
    expect(route).toContain('const TOUCH_ICON = "/images/dyzpromo/logo-dyz-promo-touch.png"');
    expect(route).toContain('const URL = "https://0web.com.br/portfolio/dyzpromo"');
    expect(route).toContain('const SOCIAL_IMAGE = "https://0web.com.br/images/dyzpromo/logo-dyz-promo-og.jpg');
    const size = statSync("public/images/dyzpromo/logo-dyz-promo-touch.png").size;
    expect(size).toBeLessThan(40_000);
  });

  test("nova página autoral com rota e registry estritamente aditivos usa o próprio slug", () => {
    const slug = "salgados-da-fran";
    const route = "src/routes/portfolio." + slug + ".tsx";
    const component = "src/components/site/SalgadosDaFranPage.tsx";
    const registrationFiles = [
      route,
      component,
      "src/components/portfolio/composition/registry.ts",
      "src/routeTree.gen.ts",
      "src/config/portfolio-clients.json",
      "src/config/portfolio-catalog.json",
      "public/images/salgados-da-fran/marca.svg",
      "tests/portfolio/visual-regression-scope.test.ts",
      "scripts/resolve-visual-regression-scope.mjs",
    ];
    const registrationClients = [
      ...clients,
      { slug, componentFile: component },
    ];
    const options = {
      addedFiles: new Set([route, component]),
      compositionRegistryDiff: [
        "diff --git a/src/components/portfolio/composition/registry.ts b/src/components/portfolio/composition/registry.ts",
        '+  "salgados-da-fran": lazy(() => import("@/components/site/SalgadosDaFranPage").then((m) => ({ default: m.SalgadosDaFranPage }))),',
        "",
      ].join("\n"),
      routeTreeDiff: [
        "diff --git a/src/routeTree.gen.ts b/src/routeTree.gen.ts",
        "+  '/portfolio/salgados-da-fran': typeof PortfolioSalgadosDaFranRoute",
        "",
      ].join("\n"),
    };
    expect(resolveVisualRegressionScope(registrationFiles, registrationClients, options)).toEqual([slug]);
  });

  test("registro não aditivo ou alteração de componente compartilhado mantém gate global", () => {
    const slug = "salgados-da-fran";
    const route = "src/routes/portfolio." + slug + ".tsx";
    const component = "src/components/site/SalgadosDaFranPage.tsx";
    const registrationClients = [...clients, { slug, componentFile: component }];
    const options = {
      addedFiles: new Set([route, component]),
      compositionRegistryDiff: [
        "diff --git a/src/components/portfolio/composition/registry.ts b/src/components/portfolio/composition/registry.ts",
        '-  "cliente-existente": lazy(() => import("@/components/site/ExistingPage")),',
        '+  "salgados-da-fran": lazy(() => import("@/components/site/SalgadosDaFranPage")),',
        "",
      ].join("\n"),
      routeTreeDiff: [
        "diff --git a/src/routeTree.gen.ts b/src/routeTree.gen.ts",
        "+  '/portfolio/salgados-da-fran': typeof PortfolioSalgadosDaFranRoute",
        "",
      ].join("\n"),
    };
    expect(resolveVisualRegressionScope([
      route,
      component,
      "src/components/portfolio/composition/registry.ts",
      "src/routeTree.gen.ts",
    ], registrationClients, options)).toEqual([]);
    options.compositionRegistryDiff = [
      "diff --git a/src/components/portfolio/composition/registry.ts b/src/components/portfolio/composition/registry.ts",
      '+  "salgados-da-fran": lazy(() => import("@/components/site/SalgadosDaFranPage")),',
      "",
    ].join("\n");
    expect(resolveVisualRegressionScope([
      route,
      component,
      "src/components/portfolio/composition/registry.ts",
      "src/routeTree.gen.ts",
      "src/components/portfolio/PortfolioStandardShell.tsx",
    ], registrationClients, options)).toEqual([]);
  });

  test("captura GEO preserva o painel comercial e usa viewports canônicos", () => {
    const visual = readFileSync("scripts/playwright-visual-regression.mjs", "utf8");
    const workflow = readFileSync(".github/workflows/portfolio-gates.yml", "utf8");
    expect(visual).toContain("el.matches('main > aside')");
    expect(visual).toContain("O resumo comercial do GEO é conteúdo primário");
    expect(visual).toContain("pixelSha256Alternates");
    expect(visual).toContain("exactHashes.includes(pixelSha256(png))");
    expect(workflow).toContain('VISUAL_VIEWPORTS="$VISUAL_PRODUCTION_VIEWPORTS" node scripts/ci-with-prod-preview.mjs -- bun run test:visual');
    expect(workflow).toContain("desktop:1440x900,tablet:768x1024,mobile:390x844");
  });

  test("o próprio workflow ativa a comparação global sem aprovar baselines", () => {
    const path = ".github/workflows/portfolio-gates.yml";
    const workflow = readFileSync(path, "utf8");
    const classifier = workflow.slice(workflow.indexOf("RUN=false"), workflow.indexOf('echo "impacto visual'));
    const step = workflow.split("- name: Regressão visual (Production + baselines históricas)")[1].split("- name:")[0];
    expect(step).not.toMatch(/--(?:update|approve|record)|VISUAL_(?:UPDATE|APPROVE|RECORD)|approved-hashes\.json/);
    const runClassifier = (script, files) => Bun.spawnSync(
      ["bash", "-eo", "pipefail", "-c", [
        "node() {",
        '  if [ "$1" = scripts/resolve-visual-regression-scope.mjs ]; then command node "$@"; fi',
        "}",
        script,
      ].join("\n")],
      { env: { PATH: process.env.PATH, FILES: files } },
    );
    for (const event of ["pull_request", "push"]) {
      const script = classifier
        .replaceAll(' >> "$GITHUB_OUTPUT"', "")
        .replaceAll("${{ github.event_name }}", event)
        .replaceAll("${{ steps.e2e-scope.outputs.pwe_only }}", "false")
        .replaceAll("${{ steps.e2e-scope.outputs.services_only }}", "false")
        .replaceAll("${{ steps.e2e-scope.outputs.admin_images_only }}", "false");
      for (const files of [
        path,
        path + "\ntests/portfolio/visual-regression-scope.test.ts",
        path + ".bak",
        "scripts/playwright-visual-regression.mjs",
        "scripts/visual-baseline-policy.mjs",
        "scripts/playwright-visual-regression.mjs.bak",
        ".github/workflows/lighthouse.yml",
        "docs/guide.md",
      ]) {
        const result = runClassifier(script, files);
        const shouldRun = files.split("\n").some((file) =>
          [path, "scripts/playwright-visual-regression.mjs", "scripts/visual-baseline-policy.mjs"].includes(file),
        );
        expect(result.exitCode).toBe(0);
        expect(result.stdout.toString()).toBe(`run=${shouldRun}\nonly=\n`);
      }
      // Mesmo com o classificador auxiliar PWE marcado, governança do gate exige global.
      const scriptWithPwe = classifier
        .replaceAll(' >> "$GITHUB_OUTPUT"', "")
        .replaceAll("${{ github.event_name }}", event)
        .replaceAll("${{ steps.e2e-scope.outputs.pwe_only }}", "true")
        .replaceAll("${{ steps.e2e-scope.outputs.services_only }}", "false")
        .replaceAll("${{ steps.e2e-scope.outputs.admin_images_only }}", "false");
      for (const files of [path, "scripts/playwright-visual-regression.mjs", "scripts/visual-baseline-policy.mjs"]) {
        const result = runClassifier(scriptWithPwe, files);
        expect(result.exitCode).toBe(0);
        expect(result.stdout.toString()).toBe("run=true\nonly=\n");
      }
    }
  });

  test("baselines ausentes nunca são criadas nem aprovadas sem --update explícito", () => {
    expect(resolveVisualBaselineAction({ updateRequested: false, baselineExists: true })).toBe("compare");
    expect(resolveVisualBaselineAction({ updateRequested: false, baselineExists: false })).toBe("missing");
    expect(resolveVisualBaselineAction({ updateRequested: true, baselineExists: false })).toBe("write");
    expect(resolveVisualBaselineAction({ updateRequested: true, baselineExists: true })).toBe("write");

    const visual = readFileSync("scripts/playwright-visual-regression.mjs", "utf8");
    expect(visual).toContain("if (update) mkdirSync(baselineDir, { recursive: true });");
    expect(visual).toContain("missingBaselines.push(key)");
    expect(visual).not.toContain("if (update || !existsSync(baselinePath))");
    expect(visual).toContain("baselines gravadas por --update explícito");
  });

  test("escopo global preserva FAIL histórico como consultivo e mantém GEO bloqueante", () => {
    const workflow = readFileSync(".github/workflows/portfolio-gates.yml", "utf8");
    const step = workflow.split("- name: Regressão visual (Production + baselines históricas)")[1].split("- name:")[0];
    const script = step.split("run: |")[1];
    const matrix = step.match(/VISUAL_PRODUCTION_VIEWPORTS: (\S+)/)?.[1];
    expect(step).toContain("::warning title=Historical visual debt::");
    expect(step).toContain("**FAIL — não bloqueante**");
    expect(step).toContain("**FAIL — bloqueante**");
    expect(step).toContain('exit "$geo_status"');
    for (const [globalCode, geoCode] of [[0, 0], [1, 0], [0, 2], [1, 2]]) {
      const result = Bun.spawnSync(["bash", "-e", "-c", [
        "node() {",
        '  echo "$VISUAL_ONLY|$VISUAL_SKIP|$VISUAL_VIEWPORTS|$*"',
        "  if [ -n \"$VISUAL_ONLY\" ]; then return " + geoCode + "; fi",
        "  return " + globalCode,
        "}",
        script,
      ].join("\n")], {
        env: {
          PATH: process.env.PATH,
          VISUAL_ONLY: "",
          VISUAL_PRODUCTION_VIEWPORTS: matrix,
          GITHUB_STEP_SUMMARY: "/dev/null",
        },
      });
      const command = "scripts/ci-with-prod-preview.mjs -- bun run test:visual";
      const expected = [
        `|geo-funnel||${command}`,
        `geo-funnel||desktop:1440x900,tablet:768x1024,mobile:390x844|${command}`,
        `Visual global (sem GEO)=${globalCode} | GEO=${geoCode}`,
      ];
      if (globalCode !== 0) {
        expected.push("::warning title=Historical visual debt::A matriz histórica falhou; divergências permanecem registradas e não aprovadas. O GEO dedicado continua sendo o gate bloqueante.");
      }
      if (geoCode !== 0) {
        expected.push("::error title=GEO visual regression::A captura GEO dedicada falhou; este gate permanece bloqueante.");
      }
      expect(result.stdout.toString().trim().split("\n")).toEqual(expected);
      expect(result.exitCode).toBe(geoCode);
    }
  });

  test("portfolio-gates usa a ponta atual da base para E2E e regressão visual", () => {
    const workflow = readFileSync(".github/workflows/portfolio-gates.yml", "utf8");
    expect(workflow.split("PR_BASE_REF: ${{ github.event.pull_request.base.ref }}").length - 1).toBe(2);
    expect(workflow).toContain('refs/heads/${BASE_REF}:refs/remotes/origin/${BASE_REF}');
    expect(workflow).toContain('git rev-parse "refs/remotes/origin/${BASE_REF}"');
  });

  test("CLI resolve os diffs reais do PR e falha fechado sem evidência", () => {
    const resolver = readFileSync("scripts/resolve-visual-regression-scope.mjs", "utf8");
    expect(resolver).toContain("process.env.PR_BASE_SHA");
    expect(resolver).toContain("process.env.PR_HEAD_SHA");
    expect(resolver).toContain('"--diff-filter=A"');
    expect(resolver).toContain('"src/components/portfolio/composition/registry.ts"');
    expect(resolver).toContain('"src/routeTree.gen.ts"');
  });

});


  test("CSS exclusivo importado por alias @/styles limita o gate ao portfolio proprietário", () => {
    const pousada = {
      slug: "pousada-azul-atlantica",
      componentFile: "src/components/site/PousadaAzulAtlanticaPage.tsx",
    };
    expect(resolveVisualRegressionScope(
      [
        "src/components/site/PousadaAzulAtlanticaPage.tsx",
        "src/styles/pousada-azul-atlantica.css",
        "tests/portfolio/visual-regression-scope.test.ts",
        "scripts/resolve-visual-regression-scope.mjs",
      ],
      [...clients, pousada],
    )).toEqual(["pousada-azul-atlantica"]);
  });


test("localização server-side do GEO limita a regressão ao funil GEO", () => {
  const files = [
    "src/lib/core-location.server.ts",
    "src/lib/core-location.server.test.ts",
    "src/lib/geo-intelligence-location.server.ts",
    "docs/integrations/CORE-LOCATION-PLUGIN-R1.md",
    "scripts/resolve-visual-regression-scope.mjs",
    "tests/portfolio/visual-regression-scope.test.ts",
  ];
  expect(resolveVisualRegressionScope(files, clients)).toEqual(["geo-funnel"]);
  expect(resolveVisualRegressionScope([...files, "src/components/site/Header.tsx"], clients)).toEqual([]);
});
