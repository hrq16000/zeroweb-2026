#!/usr/bin/env node
/**
 * Portão do playbook: todo projeto em /portfolio/<slug> nasce completo.
 *
 * Valida, por cliente registrado:
 *  - componente exclusivo existente e sem Header/Footer da 0WEB;
 *  - diretório próprio de assets (salvo legado explicitamente marcado);
 *  - funil individual referenciado;
 *  - registro no site registry;
 *  - cobertura da casca compartilhada;
 *  - perfil de experiência/motion;
 *  - para creativeContractVersion >= 2: brief criativo e workbench não publicável.
 */
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { checkFrozenLegacyBaseline } from "./lib/portfolio-frozen-legacy-baseline.mjs";
import { checkNewPortfolioIndividualSiteVersion } from "./lib/portfolio-new-site-contract.mjs";
import { checkNewPortfolioPublication } from "./lib/portfolio-v4-publication-gate.mjs";
import { checkNewPortfolioSeoCopy } from "./lib/portfolio-v4-seo-copy-gate.mjs";
import { checkNewPortfolioDiscoveryClaims } from "./lib/portfolio-v4-discovery-claims-gate.mjs";

const root = process.cwd();
const read = (p) => (existsSync(resolve(root, p)) ? readFileSync(resolve(root, p), "utf8") : "");
const errors = [];

const clients = JSON.parse(read("src/config/portfolio-clients.json") || "[]");
const lifecycleManifests =
  JSON.parse(read("src/config/portfolio-project-manifests.json") || "{}").projects ?? {};
const legacyBaselineText = read("src/config/portfolio-legacy-baseline.json");
const baselineFreezeError = checkFrozenLegacyBaseline(legacyBaselineText);
if (baselineFreezeError) errors.push(baselineFreezeError);
const legacyBaselineRaw = JSON.parse(legacyBaselineText || "{}");
const legacyBaseline = new Set(legacyBaselineRaw.slugs ?? []);

if (legacyBaselineRaw.mode !== "FROZEN_LEGACY_BASELINE") {
  errors.push("baseline legado ausente ou inválido (src/config/portfolio-legacy-baseline.json)");
}
if (Number(legacyBaselineRaw.count ?? -1) !== legacyBaseline.size) {
  errors.push("baseline legado inconsistente: count não corresponde ao total de slugs congelados");
}
const blueprintRegistrySource = read("src/components/portfolio/blueprint/registry.ts");
// Projetos novos entram no registry de composição autoral; o Blueprint segue
// congelado nos três pilotos (docs/PORTFOLIO_UNIQUE_COMPOSITION_STANDARD.md).
const compositionRegistrySource = read("src/components/portfolio/composition/registry.ts");
const motionProfiles = JSON.parse(read("src/config/portfolio-motion-profiles.json") || "{}");
const catalogProjects = (() => {
  const c = JSON.parse(read("src/config/portfolio-catalog.json") || "[]");
  return c.projects ?? c;
})();
const staticOverrides = JSON.parse(read("src/config/portfolio-global-config.json") || "{}").overrides ?? {};
const catalogBySlug = new Map(catalogProjects.map((p) => [p.slug, p]));
const segmentBySlug = new Map(catalogProjects.map((p) => [p.slug, p.segment]));
const routeSource = read("src/routes/portfolio.$slug.tsx");
const registrySource = read("src/lib/portfolio-site-registry.ts");
const discoveryDocs = JSON.parse(read("src/config/portfolio-discovery.json") || "{}").projects ?? {};
const upsellConfigRaw = read("src/config/portfolio-upsell.json");
const sharedShellSource = read("src/components/portfolio/PortfolioStandardShell.tsx");
const sharedFooterSource = read("src/components/portfolio/PortfolioStandardFooter.tsx");
const sharedShellOwnsHostCredit =
  /<PortfolioStandardFooter/.test(sharedShellSource) &&
  /<PortfolioHostCredit/.test(sharedFooterSource);

const sharedShell = /<PortfolioStandardShell/.test(routeSource);
if (!sharedShell && !/<PortfolioUpsellPopup/.test(routeSource)) {
  errors.push("rota compartilhada não renderiza PortfolioUpsellPopup");
}
if (!sharedShell && !/<PortfolioShareButton/.test(routeSource)) {
  errors.push("rota compartilhada não renderiza PortfolioShareButton");
}

if (!upsellConfigRaw) {
  errors.push("configuração central do pop-up ausente (src/config/portfolio-upsell.json)");
} else {
  let cfg;
  try {
    cfg = JSON.parse(upsellConfigRaw);
  } catch {
    errors.push("src/config/portfolio-upsell.json inválido");
  }
  const d = cfg?.default;
  const required = ["kicker", "title", "description", "ctaLabel", "dismissLabel", "funnelSlug"];
  for (const key of required) {
    if (!d?.[key]) errors.push(`config do pop-up sem "${key}" no default`);
  }
  if (!Array.isArray(d?.bullets) || d.bullets.length === 0) {
    errors.push("config do pop-up sem bullets");
  }
  const disp = d?.display ?? {};
  if (!(disp.timerMs > 0) || !(disp.fallbackMs > 0) || !(disp.scrollPct > 0 && disp.scrollPct <= 1)) {
    errors.push("regras de exibição do pop-up inválidas (timerMs, fallbackMs, scrollPct)");
  }
}

const UNIVERSAL_FUNNELS = ["diagnostico-0web", "funnel-service", "funnel-order-support"];
const CREATIVE_PLACEHOLDER = /\[PREENCHER\]/i;
const SCAFFOLD_MARKER = /CREATIVE_BRIEF_REQUIRED/;

const INDIVIDUAL_SITE_CONTRACT_VERSION = 4;
const INDIVIDUAL_SITE_STANDARD = "docs/PORTFOLIO_INDIVIDUAL_SITE_SEO_STANDARD.md";
const INDIVIDUAL_SITE_GATES = [
  "PORTFOLIO_INDIVIDUAL_SITE_GATE",
  "PORTFOLIO_ENTITY_GATE",
  "PORTFOLIO_LOCAL_SEO_GATE",
  "PORTFOLIO_MEDIA_RICHNESS_GATE",
  "PORTFOLIO_DISCOVERY_GRAPH_GATE",
  "PORTFOLIO_INDEXABILITY_GATE",
];
const INDIVIDUAL_SITE_GATE_STATES = new Set([
  "not_started",
  "in_progress",
  "complete",
  "blocked",
  "not_applicable",
]);

for (const client of clients) {
  const label = `[${client.slug}]`;
  const catalogProject = catalogBySlug.get(client.slug);
  const isPublished = catalogProject?.status === "published";
  const isCreativeV2 = Number(client.creativeContractVersion ?? 0) >= 2;
  const lifecycleManifest = lifecycleManifests[client.slug];
  const isManaged = Boolean(lifecycleManifest);
  const isFrozenLegacy = legacyBaseline.has(client.slug);
  // Novo v4 publicado: os termos de descoberta anunciados precisam constar
  // da apresentação do próprio negócio, sem inventar cobertura territorial.
  errors.push(...checkNewPortfolioDiscoveryClaims(
    client.slug, lifecycleManifest, catalogProject, discoveryDocs[client.slug],
  ));
  // Contrato v4: não permitir que o catálogo exponha no sitemap uma URL
  // cujo manifesto editorial ainda não esteja published.
  errors.push(...checkNewPortfolioPublication(
    client.slug, lifecycleManifest, catalogProject, registrySource,
    client.routeFile.includes("portfolio.$slug.tsx"),
  ));
  // Apenas novos sites v4 publicados: copy editorial própria,
  // sem substituir texto nem exigir dados locais sem prova.
  errors.push(...checkNewPortfolioSeoCopy(
    client.slug, lifecycleManifest, catalogProject, catalogProjects,
  ));

  // LEGACY GROWTH GATE:
  // Os 90 slugs existentes em 2026-09-22 ficam congelados como dívida histórica.
  // Qualquer slug novo precisa nascer gerenciado pelo lifecycle/manifests.
  // Isso impede "novo projeto que nasce legado" e escapa dos gates de qualidade.
  if (!isManaged && !isFrozenLegacy) {
    errors.push(
      `${label} novo portfolio sem manifesto: todo slug fora do baseline congelado precisa nascer gerenciado pelo scaffold canônico`,
    );
  }

  if (!client.clientKey || !client.siteName) errors.push(`${label} registro incompleto`);

  const componentSource = read(client.componentFile);
  if (!componentSource) {
    errors.push(`${label} componente ausente: ${client.componentFile}`);
    continue;
  }

  for (const forbidden of ["@/components/site/Header", "@/components/site/Footer"]) {
    if (componentSource.includes(forbidden)) {
      errors.push(`${label} importa identidade da 0WEB (${forbidden})`);
    }
  }

  if (client.hostCaptureRequired && !/PortfolioHostCredit/.test(componentSource) && !sharedShellOwnsHostCredit) {
    errors.push(`${label} sem crédito de hospedagem (PortfolioHostCredit)`);
  }
  if (!client.legacySharedAssets && !existsSync(resolve(root, client.assetsDir))) {
    errors.push(`${label} sem diretório exclusivo de assets (${client.assetsDir})`);
  }

  const hasClientCta =
    /(PortfolioCTAQuiz|FunnelCTAButton|BeautyBookingQuiz|ProductActionGate|FunnelModalWrapper|InfinitoSpaLeadForm|submitPublicLead|submitPortfolioQuiz|data-funnel-provider|data-portfolio-external-cta)/.test(
      componentSource,
    );
  const staticDemo = staticOverrides[client.clientKey]?.staticPresentation === true;
  const hasStaticContract = catalogProject?.status === "draft" && (catalogProject.indexable !== true || catalogProject.live === true) &&
    staticOverrides[client.clientKey]?.contactFloating?.enabled === false &&
    componentSource.includes(`data-client-key="${client.clientKey}"`) &&
    componentSource.includes('data-portfolio-conversion="static-info"') && !hasClientCta &&
    !/<(?:form|iframe)\b|data-funnel-cta|form\.jotform\.com|wa\.me|api\.whatsapp\.com/.test(componentSource);
  if (staticDemo && !hasStaticContract) errors.push(`${label} contrato estático inválido (draft comercial, descoberta editorial coerente, sem captação, identidade própria)`);
  if (!staticDemo && !hasClientCta) {
    errors.push(`${label} nenhum CTA de funil próprio no componente do cliente`);
  }

  const declaredFunnels = [
    ...componentSource.matchAll(/(?:formSlug|funnelSlug)=["'`]([^"'`]+)["'`]/g),
  ].map((m) => m[1]);
  for (const slug of declaredFunnels) {
    if (UNIVERSAL_FUNNELS.includes(slug)) {
      errors.push(`${label} usa funil universal da 0WEB (${slug})`);
    }
  }
  if (!staticDemo && !/clientKey=["'`]/.test(componentSource) && !/clientKey:\s*["'`]/.test(componentSource) && !/data-funnel-provider=["'`]jotform["'`]/.test(componentSource) && !/data-portfolio-external-cta=["'`]/.test(componentSource)) {
    errors.push(`${label} CTA sem clientKey (roteamento privado de WhatsApp)`);
  }

  // --- Pipeline oficial de projetos NOVOS (lifecycle gerenciado) ---------
  // Legado protegido: só vale para slugs com manifesto de ciclo de vida.
  if (isManaged) {
    const versionError = checkNewPortfolioIndividualSiteVersion(client.slug, lifecycleManifest);
    if (versionError) errors.push(`${label} ${versionError}`);

    if (client.contactMode !== "funnelOnly") {
      errors.push(`${label} projeto gerenciado sem contactMode="funnelOnly"`);
    }
    if (!client.funnelType) {
      errors.push(`${label} projeto gerenciado sem funnelType (canal comercial do negócio)`);
    }

    if (Number(lifecycleManifest?.contractVersion ?? 0) >= INDIVIDUAL_SITE_CONTRACT_VERSION) {
      const contract = lifecycleManifest?.individualSiteContract;
      if (contract?.version !== 1) {
        errors.push(`${label} contrato v4 sem individualSiteContract.version=1`);
      }
      if (contract?.standard !== INDIVIDUAL_SITE_STANDARD) {
        errors.push(`${label} contrato v4 sem referência normativa a ${INDIVIDUAL_SITE_STANDARD}`);
      }
      for (const gate of INDIVIDUAL_SITE_GATES) {
        const state = contract?.gates?.[gate];
        if (!INDIVIDUAL_SITE_GATE_STATES.has(state)) {
          errors.push(`${label} ${gate} com estado inválido/ausente (${state ?? "ausente"})`);
          continue;
        }
        if (state === "complete") {
          const evidence = contract?.evidence?.[gate];
          if (!Array.isArray(evidence) || evidence.length === 0) {
            errors.push(`${label} ${gate}=complete sem evidência registrada`);
          }
        }
      }
    }

    if (
      !blueprintRegistrySource.includes(`"${client.slug}"`) &&
      !compositionRegistrySource.includes(`"${client.slug}"`)
    ) {
      errors.push(`${label} projeto gerenciado fora dos registries de composição/Blueprint`);
    }
  }

  // --- Creative contract v2 ---------------------------------------------
  if (isCreativeV2) {
    if (!client.creativeBriefFile) {
      errors.push(`${label} creativeContractVersion=2 sem creativeBriefFile`);
    } else {
      const brief = read(client.creativeBriefFile);
      if (!brief) {
        errors.push(`${label} creative brief ausente: ${client.creativeBriefFile}`);
      } else if (isPublished && CREATIVE_PLACEHOLDER.test(brief)) {
        errors.push(`${label} publicado com creative brief ainda contendo [PREENCHER]`);
      }
    }

    if (isPublished && SCAFFOLD_MARKER.test(componentSource)) {
      errors.push(`${label} publicado com workbench de scaffold (CREATIVE_BRIEF_REQUIRED)`);
    }

    // Novo portfolio publicado precisa de gramática de motion própria; o
    // default por segmento é fallback legado, não direção criativa final.
    if (isPublished && !motionProfiles.overrides?.[client.slug]) {
      errors.push(`${label} creative v2 publicado sem override próprio de motion`);
    }
  }

  // --- Contrato de experiência ------------------------------------------
  const segment = segmentBySlug.get(client.slug);
  const hasProfile = Boolean(
    motionProfiles.overrides?.[client.slug] ??
      (segment && motionProfiles.defaultsBySegment?.[segment]) ??
      motionProfiles.defaultsBySegment?.default,
  );
  if (!hasProfile) {
    errors.push(`${label} sem perfil de motion resolvível (segmento "${segment ?? "—"}")`);
  }

  const hasMotionSignal =
    /@\/components\/motion/.test(componentSource) ||
    /from "motion\/react"/.test(componentSource) ||
    /\banimate-/.test(componentSource) ||
    /\btransition\b|transition-/.test(componentSource) ||
    /(?:group-)?hover:/.test(componentSource) ||
    // Projeto conduzido pelo Portfolio Blueprint: o motion é declarado por
    // seção (`motion: { intensity | reveal | stagger }`) e executado pelo
    // renderer compartilhado, que usa os primitives de `@/components/motion`.
    (/PortfolioBlueprintRenderer/.test(componentSource) &&
      /motion:\s*\{/.test(componentSource));
  if (!hasMotionSignal) {
    errors.push(`${label} sem nenhum sinal de experiência/motion (página estática)`);
  }

  if (
    !/prefers-reduced-motion|@\/components\/motion|from "motion\/react"/.test(componentSource) &&
    /animation:[^;]*infinite/i.test(componentSource)
  ) {
    errors.push(`${label} animação infinita sem guarda de reduced motion`);
  }

  const usesSharedRoute = client.routeFile.includes("portfolio.$slug.tsx");
  if (usesSharedRoute) {
    if (registrySource && !registrySource.includes(`"${client.slug}"`)) {
      errors.push(`${label} ausente em src/lib/portfolio-site-registry.ts (sitemap/SEO/card)`);
    }
  } else {
    const dedicatedSource = read(client.routeFile);
    const dedicatedShell = /PortfolioStandardShell/.test(dedicatedSource);
    if (!dedicatedShell && !/PortfolioUpsellPopup/.test(componentSource)) {
      errors.push(`${label} rota dedicada sem pop-up de captação da 0WEB`);
    }
    if (dedicatedSource && !/rel: "canonical"|rel: 'canonical'/.test(dedicatedSource)) {
      errors.push(`${label} rota dedicada sem canonical`);
    }
  }
}

if (errors.length) {
  console.error(`[portfolio-scaffold] FAIL — ${errors.length} problema(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`[portfolio-scaffold] OK — ${clients.length} projeto(s) conformes ao playbook`);
