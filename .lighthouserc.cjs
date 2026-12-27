/**
 * Lighthouse CI config.
 *
 * Runs against the published / preview URL and fails CI when Performance or
 * SEO scores drop below the targets, or when Core Web Vitals regress.
 *
 * Local: `bun run lhci` (requires LHCI_TARGET_URL env or defaults to preview).
 * CI:    .github/workflows/lighthouse.yml
 */
const fs = require("node:fs");
const IS_PULL_REQUEST =
  process.env.LHCI_IS_PULL_REQUEST === "1" ||
  process.env.GITHUB_EVENT_NAME === "pull_request";
const USE_LOCAL_SERVER =
  process.env.LHCI_USE_LOCAL === "1" ||
  IS_PULL_REQUEST;
const TARGET_URL = USE_LOCAL_SERVER
  ? "http://127.0.0.1:8080"
  : process.env.LHCI_TARGET_URL || "https://0web.com.br";
const clients = JSON.parse(fs.readFileSync("src/config/portfolio-clients.json", "utf8"));
const portfolioCatalog = [
  ...JSON.parse(fs.readFileSync("src/config/portfolio-catalog.json", "utf8")),
  ...JSON.parse(fs.readFileSync("src/config/portfolio-catalog-standalone.json", "utf8")),
];
const { isUnpublishedDraftPortfolio } = require("./scripts/lib/portfolio-draft-policy.cjs");
const draftPortfolioSlugs = new Set(portfolioCatalog.filter(isUnpublishedDraftPortfolio).map(({ slug }) => slug));
const shardCount = Math.max(1, Number(process.env.LHCI_SHARD_COUNT || 1));
const shardIndex = Math.max(0, Number(process.env.LHCI_SHARD_INDEX || 0));
const LIGHTHOUSE_SCOPE = process.env.LHCI_SCOPE || "full";
const PREVIEW_ONLY = LIGHTHOUSE_SCOPE === "preview";
const NAVIGATION_ONLY = LIGHTHOUSE_SCOPE === "navigation";
const HOME_ONLY = LIGHTHOUSE_SCOPE === "home";
const GEO_FUNNEL_ONLY = LIGHTHOUSE_SCOPE === "geo-funnel";
const PWE_ONLY = LIGHTHOUSE_SCOPE === "pwe";
const pweUrls = PWE_ONLY && shardIndex === 0
  ? [
      `${TARGET_URL}/presenca-web-essencial`,
      `${TARGET_URL}/servicos`,
      `${TARGET_URL}/servicos/criacao-de-sites`,
      `${TARGET_URL}/servicos/landing-pages`,
      `${TARGET_URL}/servicos/seo`,
      `${TARGET_URL}/servicos/marketing-digital`,
      `${TARGET_URL}/servicos/gestao-redes-sociais`,
      `${TARGET_URL}/servicos/automacao-com-ia`,
    ]
  : [];
const LIGHTHOUSE_ONLY = (process.env.LHCI_ONLY || "")
  .split(",")
  .map((slug) => slug.trim())
  .filter(Boolean);
// Draft portfolios can be reachable for review while intentionally remaining noindex.
// The indexability gate separately requires HTTP 200, a self-canonical and noindex.
// SEO is downgraded to a warning only when the entire selected scope is draft;
// mixed scopes exclude draft slugs rather than weakening published-page SEO.
const DEMO_ONLY =
  LIGHTHOUSE_SCOPE === "portfolio" &&
  LIGHTHOUSE_ONLY.length > 0 &&
  LIGHTHOUSE_ONLY.every((slug) => /^[a-z0-9-]+$/.test(slug) && draftPortfolioSlugs.has(slug));
const selectedPortfolioSlugs = LIGHTHOUSE_ONLY.filter(
  (slug) => DEMO_ONLY || !draftPortfolioSlugs.has(slug),
);

const homeUrls = HOME_ONLY && shardIndex === 0 ? [`${TARGET_URL}/`] : [];
const geoFunnelUrls = GEO_FUNNEL_ONLY && shardIndex === 0
  ? [`${TARGET_URL}/funil-geo-intelligence-360`]
  : [];

const regionalUrls =
  LIGHTHOUSE_SCOPE === "regional" && shardIndex === 0
    ? [`${TARGET_URL}/portfolio/servicos-locais/barreiro`]
    : [];
// Mesmo orçamento (>=90 performance, >=95 SEO/A11y) aplicado às páginas
// afetadas por mudanças exclusivas de imagens da loja e dos destaques.
const serviceUrls = LIGHTHOUSE_SCOPE === "services" && shardIndex === 0
  ? [
      `${TARGET_URL}/`,
      `${TARGET_URL}/servicos`,
      `${TARGET_URL}/servicos/site-express`,
      `${TARGET_URL}/servicos/google-ads-299`,
      `${TARGET_URL}/servicos/google-meu-negocio`,
      `${TARGET_URL}/servicos/presenca-digital`,
      `${TARGET_URL}/servicos/trafego-pago-local`,
      `${TARGET_URL}/servicos/seo`,
    ]
  : [];
const navigationUrls = NAVIGATION_ONLY && shardIndex === 0
  ? [
      `${TARGET_URL}/`,
      `${TARGET_URL}/servicos`,
      `${TARGET_URL}/portfolio`,
      `${TARGET_URL}/mapa-do-site`,
    ]
  : [];
const previewUrls = PREVIEW_ONLY && shardIndex === 0
  ? LIGHTHOUSE_ONLY.filter((name) => /^preview-[a-z0-9-]+$/.test(name))
      .map((name) => `${TARGET_URL}/portfolio-preview/${name.slice(8)}`)
  : [];
const portfolioIndexOnly = LIGHTHOUSE_ONLY.includes("portfolio-index");
const individualPortfolioOnly = selectedPortfolioSlugs.filter((slug) => slug !== "portfolio-index");
const portfolioUrls = LIGHTHOUSE_SCOPE === "services" || PREVIEW_ONLY || NAVIGATION_ONLY || HOME_ONLY || GEO_FUNNEL_ONLY || PWE_ONLY ? [] : individualPortfolioOnly.length
  ? individualPortfolioOnly.map((slug) => `${TARGET_URL}/portfolio/${slug}`)
  : LIGHTHOUSE_ONLY.length
    ? []
    : LIGHTHOUSE_SCOPE === "regional"
      ? []
      : clients
          .filter(({ slug }, index) => !draftPortfolioSlugs.has(slug) && index % shardCount === shardIndex)
          .map(({ slug }) => `${TARGET_URL}/portfolio/${slug}`);
const commonUrls =
  LIGHTHOUSE_SCOPE === "services" || PREVIEW_ONLY || NAVIGATION_ONLY || HOME_ONLY || GEO_FUNNEL_ONLY || PWE_ONLY ? [] :
  portfolioIndexOnly && shardIndex === 0
    ? [`${TARGET_URL}/portfolio`]
    : LIGHTHOUSE_ONLY.length === 0 && LIGHTHOUSE_SCOPE !== "regional" && shardIndex === 0
      ? [
          `${TARGET_URL}/`,
          `${TARGET_URL}/blog`,
          `${TARGET_URL}/blog/3-palavras-chatgpt-respostas-inteligentes`,
          `${TARGET_URL}/servicos`,
          `${TARGET_URL}/servicos/criacao-de-sites`,
          `${TARGET_URL}/site-profissional`,
          `${TARGET_URL}/portfolio`,
        ]
      : [];

const baselineAssertions = {
  // Budgets mínimos — bloqueiam o PR quando quebrados.
  "categories:performance": ["error", { minScore: 0.9 }],
  // Uma prévia deliberadamente noindex não é uma página elegível ao Google.
  // SEO público permanece obrigatório nos portfolios indexáveis.
  "categories:seo": [PREVIEW_ONLY || DEMO_ONLY || GEO_FUNNEL_ONLY ? "warn" : "error", { minScore: 0.95 }],
  "categories:accessibility": ["error", { minScore: 0.95 }],
  "categories:best-practices": ["warn", { minScore: 0.9 }],

  // Core Web Vitals (lab proxies; INP estimated via TBT)
  "largest-contentful-paint": ["error", { maxNumericValue: 2500 }],
  "cumulative-layout-shift": ["error", { maxNumericValue: 0.1 }],
  "total-blocking-time": ["error", { maxNumericValue: 200 }],
  "first-contentful-paint": ["warn", { maxNumericValue: 1800 }],

  // SEO musts
  "meta-description": "error",
  "document-title": "error",
  "html-has-lang": "error",
  "canonical": PREVIEW_ONLY ? "off" : "error",
  "robots-txt": "error",
  "image-alt": "error",
  "http-status-code": "error",

  // Performance dos projetos de portfólio: imagens e JS sob demanda.
  "uses-responsive-images": ["warn", { maxLength: 0 }],
  "modern-image-formats": ["warn", { maxLength: 0 }],
  "offscreen-images": ["error", { maxLength: 0 }],
  "unused-javascript": ["warn", { maxNumericValue: 150000 }],
  "uses-long-cache-ttl": ["warn", { maxNumericValue: 200000 }],
};

// Ecommerce On is reachable but deliberately omitted from the reference shelf and
// sitemap (covered by portfolio-sitemap.test.ts). Keep collecting Lighthouse for
// it; only its aggregate SEO grade is advisory. All individual audits still run.
const hiddenReferencePath = "/portfolio/ecommerce-on";
const isHiddenReference = portfolioCatalog.some(({ slug, referenceVisible }) =>
  slug === "ecommerce-on" && referenceVisible === false);
const hiddenReferenceSuffix = hiddenReferencePath + "/?(?:[?#]|$)";
const auditsHiddenReference = isHiddenReference && portfolioUrls.some((url) => new URL(url).pathname === hiddenReferencePath);

module.exports = {
  ci: {
    collect: {
      url: [...pweUrls, ...navigationUrls, ...homeUrls, ...geoFunnelUrls, ...previewUrls, ...regionalUrls, ...serviceUrls, ...commonUrls, ...portfolioUrls],
      ...(USE_LOCAL_SERVER
        ? {
            // PR e push em main medem o artefato do próprio commit.
            // O SEO do artefato público deve ser medido sem a proteção de staging do loopback.
            // Prévias seguem noindex e workflow_dispatch continua auditando a URL externa.
            startServerCommand: PREVIEW_ONLY
              ? "VERCEL_ENV=preview bun run build && VERCEL_ENV=preview bun run preview:prod"
              : "bun run build && LHCI_ALLOW_INDEXABLE_LOCAL=1 bun run preview:prod",
            startServerReadyPattern: "Ready on",
            startServerReadyTimeout: 180000,
          }
        : {}),
      numberOfRuns: NAVIGATION_ONLY || HOME_ONLY || GEO_FUNNEL_ONLY || PWE_ONLY ? 1 : 2,
      settings: {
        ...(PWE_ONLY ? { formFactor: "mobile", throttlingMethod: "devtools" } : { preset: "desktop" }),
        chromeFlags: "--no-sandbox --headless=new",
      },
    },
    assert: PWE_ONLY ? {
      assertMatrix: [
        { assertions: baselineAssertions },
        // Tighten only the acquisition landing; retain every existing assertion on all eight routes.
        { matchingUrlPattern: "^https?://[^/]+/presenca-web-essencial(?:[/?#]|$)", assertions: {
          "total-blocking-time": ["error", { maxNumericValue: 150 }],
        } },
      ],
    } : auditsHiddenReference && !PREVIEW_ONLY && !DEMO_ONLY ? {
      assertMatrix: [
        { matchingUrlPattern: "^https?://[^/?#]+(?=/)(?!" + hiddenReferenceSuffix + ")", assertions: baselineAssertions },
        { matchingUrlPattern: "^https?://[^/?#]+" + hiddenReferenceSuffix, assertions: {
          ...baselineAssertions,
          "categories:seo": ["warn", { minScore: 0.95 }],
        } },
      ],
    } : { assertions: baselineAssertions },
    upload: {
      target: "temporary-public-storage",
    },
  },
};
