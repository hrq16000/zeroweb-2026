#!/usr/bin/env node
/**
 * Resolve o menor escopo seguro para regressão visual.
 *
 * Retorna uma lista CSV de slugs somente quando TODOS os arquivos visuais
 * relevantes pertencem a portfolios individuais identificados. Se houver
 * componente compartilhado, rota, CSS global, ativo não resolvido ou qualquer
 * outra superfície visual ampla, retorna string vazia => gate global.
 */
import { existsSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

function normalize(file) {
  return String(file ?? "").trim().replace(/\\/g, "/");
}

export function routeComponentClients(routeSource) {
  const source = String(routeSource ?? "");
  const imports = new Map();

  for (const match of source.matchAll(
    /const\s+(\w+)\s*=\s*lazy\(\(\)\s*=>\s*import\("(@\/components\/site\/[^"]+)"\)/gs,
  )) {
    const [, symbol, importPath] = match;
    imports.set(symbol, importPath.replace(/^@\//, "src/") + ".tsx");
  }

  const resolved = [];
  for (const match of source.matchAll(/slug\s*===\s*"([^"]+)"\s*\?\s*\(\s*<(\w+)/gs)) {
    const [, slug, symbol] = match;
    const componentFile = imports.get(symbol);
    if (componentFile) resolved.push({ slug, componentFile });
  }

  return resolved;
}

export function compositionRegistryClients(registrySource) {
  const source = String(registrySource ?? "");
  const resolved = [];
  for (const match of source.matchAll(
    /"([a-z0-9-]+)"\s*:\s*lazy\(\(\)\s*=>\s*import\("(@\/components\/site\/[A-Za-z0-9_-]+)"\)/gs,
  )) {
    const [, slug, importPath] = match;
    resolved.push({ slug, componentFile: importPath.replace(/^@\//, "src/") + ".tsx" });
  }
  return resolved;
}

function isBroadVisualFile(file) {
  return (
    file.startsWith("src/components/") ||
    file.startsWith("src/pages/") ||
    file.startsWith("src/styles/") ||
    file.startsWith("src/assets/") ||
    file.startsWith("src/routes/") ||
    file.startsWith("public/") ||
    /\.(?:css|scss)$/.test(file) ||
    /^tailwind/.test(file) ||
    /^vite\.config/.test(file) ||
    file === "bun.lock"
  );
}

const LOCAL_DIRECTORY_FILES = new Set([
  "src/components/portfolio/PortfolioSeoNetwork.tsx",
  "src/lib/portfolio-place-directory.ts",
  "src/lib/portfolio-places.ts",
  "src/lib/portfolio-seo-network.ts",
  "src/routes/portfolio-em.$local.tsx",
]);

// Casos representativos estáveis para a família local-first:
// - Jardim Itália: bairro com categorias distintas;
// - Mirassol/Guaratuba: fallback por cidade fora do cluster principal.
// Os thresholds continuam idênticos; este escopo só evita cobrar dívida
// histórica de páginas que o diff local-directory não toca.
const LOCAL_DIRECTORY_REPRESENTATIVE_SLUGS = [
  "ag-electrical-services",
  "marmitaria-dom-diego",
  "mirassol-conserta-celular",
  "guaratuba-oficina-nautica",
];

function portfolioIndexScope(files) {
  const relevant = files
    .map(normalize)
    .filter(Boolean)
    .filter(
      (file) =>
        !file.startsWith("tests/") &&
        file !== "scripts/resolve-visual-regression-scope.mjs" &&
        file !== ".lighthouserc.cjs",
    );

  if (!relevant.length) return null;
  return relevant.every((file) => file === "src/routes/portfolio.index.tsx")
    ? ["portfolio-index"]
    : null;
}

const INSTITUTIONAL_NAV_REQUIRED_FILES = [
  "src/components/site/Header.tsx",
  "src/components/site/Footer.tsx",
  "src/config/brand-integrity.json",
  "src/routes/index.tsx",
  "src/routes/mapa-do-site.tsx",
];
const INSTITUTIONAL_NAV_ALLOWED_FILES = new Set([
  ...INSTITUTIONAL_NAV_REQUIRED_FILES,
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
  ".github/workflows/lighthouse.yml",
  ".github/workflows/portfolio-gates.yml",
  ".lighthouserc.cjs",
]);

// A navegação institucional usa Header/Footer compartilhados somente nas
// superfícies institucionais. Portfólios individuais usam PortfolioStandardShell.
function institutionalNavigationScope(files) {
  const relevant = files
    .map(normalize)
    .filter(Boolean)
    .filter((file) => !file.startsWith("tests/") && file !== "scripts/resolve-visual-regression-scope.mjs");

  if (!relevant.length || !relevant.every((file) => INSTITUTIONAL_NAV_ALLOWED_FILES.has(file))) {
    return null;
  }
  if (!INSTITUTIONAL_NAV_REQUIRED_FILES.every((file) => relevant.includes(file))) return null;
  return ["home", "portfolio-index"];
}

const HOME_EDITORIAL_ALLOWED_FILES = new Set([
  "src/routes/index.tsx",
  "src/components/site/HomeAgencyExperienceR1.tsx",
  "docs/STATUS_EXECUCAO.md",
  "docs/skills/CHANGELOG.md",
  "docs/reports/HOME_AGENCIA_INTEGRADA_R1_2026-12-01.md",
]);

// Uma mudança editorial isolada da Home mantém os gates visuais/SEO da
// superfície institucional, sem reexecutar E2E de pop-up e funis de clientes.
// Qualquer arquivo de runtime fora desta allowlist volta ao escopo global.
// A faixa animada de capacidades é exclusiva da Home. Seu CSS não altera
// o shell dos portfólios; manter a comparação visual restrita à rota institucional.
// O formulário GEO é uma rota própria, sem shell de portfólio.
function geoLocationServerScope(files) {
  const relevant = files
    .map(normalize)
    .filter(Boolean)
    .filter((file) => !file.startsWith("tests/") && file !== "scripts/resolve-visual-regression-scope.mjs");
  const allowed = new Set([
    "src/lib/core-location.server.ts",
    "src/lib/core-location.server.test.ts",
    "src/lib/geo-intelligence-location.server.ts",
    "docs/integrations/CORE-LOCATION-PLUGIN-R1.md",
  ]);
  if (!relevant.includes("src/lib/geo-intelligence-location.server.ts")) return null;
  if (!relevant.every((file) => allowed.has(file))) return null;
  return ["geo-funnel"];
}

function geoFunnelScope(files) {
  const relevant = files
    .map(normalize)
    .filter(Boolean)
    .filter((file) => !file.startsWith("tests/") && file !== "scripts/resolve-visual-regression-scope.mjs");
  const allowed = new Set([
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
  ]);
  if (!relevant.includes("src/routes/funil-geo-intelligence-360.tsx")) return null;
  if (!relevant.every((file) => allowed.has(file))) return null;
  return ["geo-funnel"];
}

function homeMotionScope(files) {
  const relevant = files
    .map(normalize)
    .filter(Boolean)
    .filter((file) => !file.startsWith("tests/") && file !== "scripts/resolve-visual-regression-scope.mjs");
  const allowed = new Set([
    "src/components/site/home-agency-motion.css",
    ".github/workflows/portfolio-gates.yml",
    ".github/workflows/lighthouse.yml",
    ".lighthouserc.cjs",
    "scripts/playwright-visual-regression.mjs",
  ]);
  if (!relevant.includes("src/components/site/home-agency-motion.css")) return null;
  if (!relevant.every((file) => allowed.has(file))) return null;
  return ["home"];
}

function homeEditorialScope(files) {
  const relevant = files
    .map(normalize)
    .filter(Boolean)
    .filter((file) => !file.startsWith("tests/") && file !== "scripts/resolve-visual-regression-scope.mjs");

  const required = [
    "src/routes/index.tsx",
    "src/components/site/HomeAgencyExperienceR1.tsx",
  ];
  if (!required.every((file) => relevant.includes(file))) return null;
  if (!relevant.every((file) => HOME_EDITORIAL_ALLOWED_FILES.has(file))) return null;
  return ["home", "portfolio-index"];
}

function localDirectoryRepresentativeScope(files) {
  const relevant = files
    .map(normalize)
    .filter(Boolean)
    .filter(
      (file) =>
        !file.startsWith("tests/") &&
        file !== "scripts/resolve-visual-regression-scope.mjs",
    );

  if (!relevant.length) return null;
  if (!relevant.every((file) => LOCAL_DIRECTORY_FILES.has(file))) return null;

  const exercisesLocalDirectory =
    relevant.includes("src/routes/portfolio-em.$local.tsx") ||
    relevant.includes("src/lib/portfolio-seo-network.ts") ||
    relevant.includes("src/components/portfolio/PortfolioSeoNetwork.tsx");

  return exercisesLocalDirectory ? [...LOCAL_DIRECTORY_REPRESENTATIVE_SLUGS] : null;
}

/**
 * Reconhece uma PR que cria APENAS uma prévia independente não indexável,
 * mantendo todo o gate sobre a PRÉVIA (e não sobre ~100 páginas antigas).
 *
 * A rota deve ser nova, carregar um componente exclusivo e CSS exclusivo.
 * Qualquer outro componente/rota/config de cliente continua impondo gate global.
 * Os arquivos de infraestrutura listados são os próprios mecanismos que
 * permitem o teste de prévias, não código de renderização compartilhado.
 */
export function previewOnlyScope(files) {
  const names = files.map(normalize).filter(Boolean);
  const routes = names.filter((file) => /^src\/routes\/portfolio-preview\.[a-z0-9-]+\.tsx$/.test(file));
  if (routes.length !== 1) return null;
  const route = routes[0];
  const slug = route.match(/^src\/routes\/portfolio-preview\.([a-z0-9-]+)\.tsx$/)?.[1];
  if (!slug) return null;

  let source, componentSource;
  try {
    source = readFileSync(resolve(process.cwd(), route), "utf8");
  } catch {
    return null;
  }
  const match = source.match(/from\s+["']@\/components\/site\/([A-Za-z0-9_-]+)["']/);
  if (!match) return null;
  const component = `src/components/site/${match[1]}.tsx`;
  try {
    componentSource = readFileSync(resolve(process.cwd(), component), "utf8");
  } catch {
    return null;
  }
  const cssMatch = componentSource.match(/import\s+["']\.\/([a-z0-9-]+\.css)["']/);
  if (!cssMatch) return null;
  const css = `src/components/site/${cssMatch[1]}`;

  // Qualquer arquivo fora desta allowlist retorna null (gate global).
  const permitted = new Set([
    route, component, css, "src/routeTree.gen.ts",
    `docs/portfolio/drafts/${slug}-pilot.md`,
    "scripts/resolve-visual-regression-scope.mjs",
    "scripts/playwright-visual-regression.mjs",
    ".lighthouserc.cjs",
    ".github/workflows/lighthouse.yml",
    ".github/workflows/portfolio-gates.yml",
    "tests/portfolio/preview-route-scope.test.mjs",
  ]);
  if (!names.every((name) => permitted.has(name))) return null;

  // A rota deve declarar privacidade e negar produção. Não confiar só em nome.
  if (!source.includes("noindex,nofollow") ||
      !source.includes("throw notFound()") ||
      !source.includes("VERCEL_ENV")) return null;
  return [`preview-${slug}`];
}

/**
 * Individual newly authored demo pages can be tested without re-running
 * historical clients, but only when an exact local route → component → CSS
 * triplet is present. Any shared UI diff remains global.
 */
function diffChangeLines(diff) {
  return String(diff ?? "")
    .split(/\r?\n/)
    .filter((line) => /^[+-]/.test(line) && !/^(---|\+\+\+)/.test(line));
}

/**
 * A new standalone portfolio can be tested by its own route when the PR adds
 * the route and its exclusive component. Tailwind-only pages need no CSS file.
 * The check fails closed if the component or stylesheet is shared.
 */
function dedicatedNewClientFiles(clients, addedFiles = new Set()) {
  const registered = new Map(
    clients
      .filter((client) => client?.slug && client?.componentFile)
      .map((client) => [client.slug, normalize(client.componentFile)]),
  );
  const candidates = [...addedFiles]
    .map((file) => normalize(file).match(/^src\/routes\/portfolio\.([a-z0-9-]+)\.tsx$/))
    .filter(Boolean)
    .map((match) => ({ slug: match[1], routeFile: "src/routes/portfolio." + match[1] + ".tsx" }));

  const discovered = [];
  const byComponent = new Map();
  const byStylesheet = new Map();

  for (const { slug, routeFile } of candidates) {
    let routeSource;
    try {
      routeSource = readFileSync(resolve(process.cwd(), routeFile), "utf8");
    } catch {
      continue;
    }

    const refs = [...routeSource.matchAll(/from ["']@\/components\/site\/([A-Za-z0-9_-]+)["']/g)];
    if (refs.length !== 1) continue;

    const component = "src/components/site/" + refs[0][1] + ".tsx";
    if (!addedFiles.has(component) || registered.get(slug) !== component) continue;
    if (!existsSync(resolve(process.cwd(), component))) continue;

    const componentSource = readFileSync(resolve(process.cwd(), component), "utf8");
    const cssRefs = [...componentSource.matchAll(/import ["']\.\/([a-zA-Z0-9_-]+\.css)["']/g)];
    if (cssRefs.length > 1) continue;

    let stylesheet = null;
    if (cssRefs.length === 1) {
      stylesheet = "src/components/site/" + cssRefs[0][1];
      if (!addedFiles.has(stylesheet) || !existsSync(resolve(process.cwd(), stylesheet))) continue;
    }

    discovered.push({ routeFile, component, stylesheet, slug });
    byComponent.set(component, (byComponent.get(component) ?? 0) + 1);
    if (stylesheet) byStylesheet.set(stylesheet, (byStylesheet.get(stylesheet) ?? 0) + 1);
  }

  const owned = new Map();
  for (const item of discovered) {
    if (byComponent.get(item.component) !== 1) continue;
    if (item.stylesheet && byStylesheet.get(item.stylesheet) !== 1) continue;
    owned.set(item.routeFile, item.slug);
    owned.set(item.component, item.slug);
    if (item.stylesheet) owned.set(item.stylesheet, item.slug);
  }
  return owned;
}

function safeCompositionRegistryDiff(diff, owned) {
  const changes = diffChangeLines(diff);
  if (!changes.length || changes.some((line) => line.startsWith("-"))) return false;

  const additions = changes.filter((line) => line.startsWith("+"));
  const components = [...owned.entries()].filter(([file]) => file.startsWith("src/components/site/") && file.endsWith(".tsx"));
  if (!components.length || additions.length !== components.length) return false;

  return additions.every((line) =>
    components.some(([file, slug]) => {
      const importPath = file.replace(/^src\//, "@/").replace(/\.tsx$/, "");
      return line.includes('"' + slug + '": lazy(') && line.includes('import("' + importPath + '")');
    }),
  );
}

function safeRouteTreeDiff(diff, owned) {
  const changes = diffChangeLines(diff);
  if (!changes.length || changes.some((line) => line.startsWith("-"))) return false;

  const routes = [...owned.entries()].filter(([file]) => /^src\/routes\/portfolio\.[a-z0-9-]+\.tsx$/.test(file));
  return routes.length > 0 && routes.every(([file]) => {
    const slug = file.match(/^src\/routes\/portfolio\.([a-z0-9-]+)\.tsx$/)?.[1];
    return slug && changes.some((line) => line.includes("/portfolio/" + slug));
  });
}

export function resolveVisualRegressionScope(files, clients, options = {}) {
  const previewScope = previewOnlyScope(files);
  if (previewScope) return previewScope;
  const indexScope = portfolioIndexScope(files);
  if (indexScope) return indexScope;

  const geoLocationServer = geoLocationServerScope(files);
  if (geoLocationServer) return geoLocationServer;

  const geoFunnel = geoFunnelScope(files);
  if (geoFunnel) return geoFunnel;

  const homeMotion = homeMotionScope(files);
  if (homeMotion) return homeMotion;

  // The Home rail stylesheet is owned by HomeAgencyMotion (Home only).
  // Reuse the existing institutional gate for this isolated CSS change; any
  // additional runtime file keeps the normal fail-closed scope.
  const railFiles = files.map(normalize).filter(Boolean).filter(file => !file.startsWith("tests/"));
  const railAllowed = new Set([
    "src/components/site/home-agency-motion.css",
    "scripts/audit-accessibility.mjs",
    "scripts/verify-doce-coracao.mjs",
    ".github/workflows/doce-coracao-visual-qa.yml",
    "scripts/resolve-visual-regression-scope.mjs",
  ]);
  if (railFiles.includes("src/components/site/home-agency-motion.css") && railFiles.every(file => railAllowed.has(file))) {
    return ["home", "portfolio-index"];
  }

  const homeScope = homeEditorialScope(files);
  if (homeScope) return homeScope;

  const navigationScope = institutionalNavigationScope(files);
  if (navigationScope) return navigationScope;

  const localDirectoryScope = localDirectoryRepresentativeScope(files);
  if (localDirectoryScope) return localDirectoryScope;

  const byComponent = new Map();
  const stylesheetOwners = new Map();
  for (const client of clients.filter((item) => item?.componentFile && item?.slug)) {
    const componentFile = normalize(client.componentFile);
    byComponent.set(componentFile, client.slug);
    try {
      const componentSource = readFileSync(resolve(process.cwd(), componentFile), "utf8");
      for (const match of componentSource.matchAll(/import ["']\.\/([a-zA-Z0-9_-]+\.css)["']/g)) {
        const stylesheet = componentFile.replace(/[^/]+$/, match[1]);
        const owners = stylesheetOwners.get(stylesheet) ?? new Set();
        owners.add(client.slug);
        stylesheetOwners.set(stylesheet, owners);
      }
      // CSS namespaced by client under src/styles can be scoped safely when
      // exactly one registered portfolio component imports the stylesheet.
      for (const match of componentSource.matchAll(/import ["']@\/styles\/([a-zA-Z0-9_-]+\.css)["']/g)) {
        const stylesheet = "src/styles/" + match[1];
        const owners = stylesheetOwners.get(stylesheet) ?? new Set();
        owners.add(client.slug);
        stylesheetOwners.set(stylesheet, owners);
      }
    } catch {
      // Component ausente ou dinâmico não ganha escopo individual por inferência.
    }
  }
  for (const [stylesheet, owners] of stylesheetOwners) {
    if (owners.size === 1) byComponent.set(stylesheet, [...owners][0]);
  }
  const knownSlugs = new Set(clients.map((client) => client?.slug).filter(Boolean));
  const addedFiles = options.addedFiles instanceof Set ? options.addedFiles : new Set(options.addedFiles ?? []);
  const newRoutesOwned = dedicatedNewClientFiles(clients, addedFiles);
  const registryIsSafe = safeCompositionRegistryDiff(options.compositionRegistryDiff, newRoutesOwned);
  const routeTreeIsSafe = safeRouteTreeDiff(options.routeTreeDiff, newRoutesOwned);
  const scoped = new Set();
  let sawVisualFile = false;

  for (const raw of files) {
    const file = normalize(raw);
    if (!file) continue;

    // Generated routeTree changes are scoped ONLY in presence of a
    // verified dedicated route and its exclusive component and CSS.
    const changedOwnedRoute = files.some((candidate) =>
      /^src\/routes\/portfolio\.[a-z0-9-]+\.tsx$/.test(normalize(candidate)) &&
      newRoutesOwned.has(normalize(candidate)),
    );
    if (file === "src/routeTree.gen.ts") {
      if (changedOwnedRoute && routeTreeIsSafe) continue;
      return []; // Rotas geradas sem uma nova rota exclusiva e aditiva: gate global.
    }

    if (file === "src/components/portfolio/composition/registry.ts" && registryIsSafe) {
      continue;
    }

    const newClientSlug = newRoutesOwned.get(file);
    if (newClientSlug) {
      sawVisualFile = true;
      scoped.add(newClientSlug);
      continue;
    }

    const componentSlug = byComponent.get(file) ?? (["src/components/site/PousadaIntroSplash.tsx", "src/styles/pousada-azul-atlantica-intro.css"].includes(file) ? "pousada-azul-atlantica" : undefined);
    if (componentSlug) {
      sawVisualFile = true;
      scoped.add(componentSlug);
      continue;
    }

    // Uma rota dedicada e registrada afeta só seu portfólio; rotas genéricas
    // (como portfolio.$slug.tsx) continuam sujeitas ao gate global.
    const dedicatedRoute = file.match(/^src\/routes\/portfolio\.([a-z0-9-]+)\.tsx$/);
    if (dedicatedRoute && knownSlugs.has(dedicatedRoute[1])) {
      sawVisualFile = true;
      scoped.add(dedicatedRoute[1]);
      continue;
    }

    const assetMatch = file.match(/^public\/images\/([^/]+)\//);
    if (assetMatch && (
      knownSlugs.has(assetMatch[1]) || newRoutesOwned.has(`src/routes/portfolio.${assetMatch[1]}.tsx`)
    )) {
      sawVisualFile = true;
      scoped.add(assetMatch[1]);
      continue;
    }

    if (isBroadVisualFile(file)) {
      // Há impacto visual que não pode ser atribuído com segurança a um único
      // portfolio. String vazia preserva o comportamento global existente.
      return [];
    }
  }

  return sawVisualFile ? [...scoped].sort() : [];
}

const invokedAsScript =
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (invokedAsScript) {
  const clients = JSON.parse(
    readFileSync(resolve(process.cwd(), "src/config/portfolio-clients.json"), "utf8"),
  );
  const routeClients = routeComponentClients(
    readFileSync(resolve(process.cwd(), "src/routes/portfolio.$slug.tsx"), "utf8"),
  );
  const compositionClients = compositionRegistryClients(
    readFileSync(resolve(process.cwd(), "src/components/portfolio/composition/registry.ts"), "utf8"),
  );
  const mergedClients = [...clients];
  for (const discovered of [...routeClients, ...compositionClients]) {
    if (!mergedClients.some(
      (client) =>
        client?.slug === discovered.slug ||
        normalize(client?.componentFile) === normalize(discovered.componentFile),
    )) {
      mergedClients.push(discovered);
    }
  }
  const input = readFileSync(0, "utf8")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
  const options = {};
  const base = process.env.PR_BASE_SHA;
  const head = process.env.PR_HEAD_SHA;
  if (base && head) {
    try {
      const gitDiff = (...args) => execFileSync("git", args, {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      });
      options.addedFiles = new Set(
        gitDiff("diff", "--diff-filter=A", "--name-only", base, head)
          .split("\n")
          .map(normalize)
          .filter(Boolean),
      );
      options.compositionRegistryDiff = gitDiff(
        "diff", "--unified=0", base, head, "--",
        "src/components/portfolio/composition/registry.ts",
      );
      options.routeTreeDiff = gitDiff(
        "diff", "--unified=0", base, head, "--", "src/routeTree.gen.ts",
      );
    } catch {
      // Falha fechada: sem evidência Git completa, o resolvedor mantém o gate global.
    }
  }
  process.stdout.write(resolveVisualRegressionScope(input, mergedClients, options).join(","));
}
