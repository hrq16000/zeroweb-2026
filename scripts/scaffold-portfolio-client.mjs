#!/usr/bin/env node
/**
 * Gerador parametrizado de novos sites em /portfolio/<slug>.
 *
 * V2: o scaffold cria infraestrutura, NÃO um template visual pronto.
 * Ele gera:
 *  - registro em src/config/portfolio-clients.json
 *  - chave em src/lib/portfolio-client-keys.ts
 *  - workbench não publicável até direção criativa ser concluída
 *  - creative brief obrigatório
 *  - diretório próprio de assets
 *  - migration do funil individual em DRAFT
 *
 * Uso:
 *   node scripts/scaffold-portfolio-client.mjs --slug pizzaria-do-ze \
 *     --name "Pizzaria do Zé" [--client-key pizzaria-do-ze] [--cta proposal]
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";

const root = process.cwd();
const args = process.argv.slice(2);
const flag = (name) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 ? args[i + 1] : undefined;
};

const slug = flag("slug");
const siteName = flag("name");
const ctaMode = flag("cta") ?? "proposal";
const clientKey = flag("client-key") ?? slug;
const dryRun = args.includes("--dry-run");
// Opt-in: only adds a BLOCKED delivery-readiness draft; it never enables orders.
const transactionalDelivery = args.includes("--delivery-transactional");

/** Canal comercial: o funil individual nasce com o tipo do negócio. */
const FUNNEL_TYPES = {
  orcamento: "Solicitar orçamento",
  pedido: "Fazer pedido",
  agendamento: "Agendar atendimento",
  diagnostico: "Solicitar diagnóstico",
  reserva: "Consultar disponibilidade",
  solicitacao: "Solicitar atendimento",
  contato: "Iniciar contato",
};
const funnelType = flag("funnel-type") ?? "orcamento";
if (!FUNNEL_TYPES[funnelType]) {
  console.error(`[scaffold] --funnel-type inválido. Use: ${Object.keys(FUNNEL_TYPES).join(", ")}`);
  process.exit(1);
}
const ctaLabel = FUNNEL_TYPES[funnelType];
// Agendamento real é opt-in e nasce bloqueado até existir backend + OAuth + RLS.
// "agendamento" sem backend continua sendo captação de intenção pelo funil.
const managedBookingRequested = args.includes("--managed-booking") || funnelType === "agendamento";

if (!slug || !siteName) {
  console.error("Uso: node scripts/scaffold-portfolio-client.mjs --slug <slug> --name \"<Nome>\"");
  process.exit(1);
}
if (!/^[a-z0-9][a-z0-9_-]*$/.test(slug)) {
  console.error("[scaffold] slug inválido (use minúsculas, números, - ou _)");
  process.exit(1);
}

const pascal = slug
  .split(/[-_]/)
  .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
  .join("");
const componentName = `${pascal}Page`;
const componentFile = `src/components/site/${componentName}.tsx`;
const assetsDir = `public/images/${slug}`;
const funnelSlug = `funnel-${slug}`;
const normalizedClientKey = clientKey.toUpperCase().replace(/[^A-Z0-9]+/g, "_");
const secretName = `PORTFOLIO_WHATSAPP_${normalizedClientKey}`;
const creativeBriefFile = `docs/portfolio/briefs/${slug}.md`;

const written = [];
const write = (relPath, content) => {
  const full = resolve(root, relPath);
  if (existsSync(full)) {
    console.warn(`[scaffold] já existe, mantido: ${relPath}`);
    return;
  }
  if (!dryRun) {
    mkdirSync(resolve(full, ".."), { recursive: true });
    writeFileSync(full, content, "utf8");
  }
  written.push(relPath);
};

/**
 * DELIVERY — opt-in classification only. Scaffolding a landing with
 * "--funnel-type pedido" is NOT a transactional checkout.
 * Never mutate shared storefront routes or publish payment/order capability.
 */
if (transactionalDelivery) {
  const reference = JSON.parse(
    readFileSync(resolve(root, "docs/delivery/DELIVERY_READINESS_MANIFEST.example.json"), "utf8"),
  );
  const deliveryManifestPath = `docs/portfolio/delivery-readiness/${slug}.json`;
  const deliveryManifest = {
    ...reference,
    storeId: null, // Never invent or assume an onboarded store ID.
    clientKey,
    projectSlug: slug,
    environment: "draft-only",
    implementationStatus: "NOT_IMPLEMENTED",
    productionEnabled: false,
    notes: [
      "DRAFT ONLY: this file does not implement or enable a delivery storefront.",
      "An order/checkout/operational system must be built and tested separately.",
      "All readiness gates start NOT_EXECUTED; the fail-closed preflight returns BLOCKED.",
      "No storeId or production permissions are inferred from the portfolio slug.",
    ],
    gates: reference.gates.map((gate) => ({
      id: gate.id,
      status: "NOT_EXECUTED",
      evidence: null,
    })),
  };
  write(deliveryManifestPath, `${JSON.stringify(deliveryManifest, null, 2)}\n`);
  console.warn(
    `[scaffold:delivery] ${slug}: apenas manifesto BLOCKED; sem checkout, pedido ou pagamento implementado.`,
  );
}

/**
 * BOOKING — somente contrato de readiness. Não cria conta, slot, reserva,
 * profissional, painel ou dados falsos. Esta capacidade é tenant-scoped.
 */
if (managedBookingRequested) {
  const readiness = {
    schemaVersion: 1,
    capability: "portfolio_managed_booking",
    slug,
    clientKey,
    sourceFunnelIntent: funnelType,
    mode: "managed_booking",
    implementationStatus: "NOT_IMPLEMENTED",
    productionEnabled: false,
    googleLoginOnly: true,
    adminAccessConfigured: false, // E-mails são privados e nunca versionados no repositório.
    gates: [
      "google_oauth_verified",
      "admin_email_whitelist_and_server_authorization",
      "tenant_rls_isolation_verified",
      "service_and_staff_catalog_real",
      "work_hours_and_exceptions_saved",
      "transactional_slot_conflict_guard",
      "persistent_booking_and_protocol",
      "public_booking_e2e_pass",
      "client_admin_e2e_pass",
      "public_seo_and_private_noindex_pass",
    ].map((id) => ({ id, status: "NOT_EXECUTED", evidence: null })),
    standard: "docs/PORTFOLIO_BOOKING_CLIENT_ADMIN_STANDARD.md",
    note: "DRAFT/BLOCKED. Existing funnel captures only booking intent. This manifest does not enable live appointments.",
  };
  write(
    `docs/portfolio/booking-readiness/${slug}.json`,
    `${JSON.stringify(readiness, null, 2)}\n`,
  );
  console.warn(
    `[scaffold:booking] ${slug}: manifesto BLOCKED; sem reserva confirmada ou painel de cliente operacional.`,
  );
}

/**
 * SCAFFOLD DE COMPOSIÇÃO — docs/PORTFOLIO_UNIQUE_COMPOSITION_STANDARD.md §16.
 *
 * O scaffold NÃO gera mais landing visual pronta (hero + serviços + provas +
 * FAQ + CTA). Ele entrega dados, brief, capacidades e estado incompleto. A
 * composição visual só nasce depois do Creative Composition Brief, escrita à
 * mão pelo projeto sobre `PortfolioCompositionRoot` (infraestrutura pura).
 *
 * `--motion-template` foi descontinuado: cobertura de motion é capacidade
 * disponível, nunca coreografia pré-montada.
 */
const segment = flag("segment") ?? "";
const heroImage = flag("hero") ?? "";
if (args.includes("--motion-template")) {
  console.warn(
    "[scaffold] --motion-template foi removido: motion pré-montado reintroduz template. " +
      "Declare a gramática de motion no Creative Composition Brief.",
  );
}

const componentSource = `import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";
import { PortfolioCompositionRoot } from "@/components/portfolio/composition/PortfolioCompositionRoot";
import { PortfolioHostCredit } from "@/components/portfolio/PortfolioHostCredit";
import {
  COMPOSITION_BRIEF_REQUIRED,
  type CtaRenderOptions,
  type PortfolioComposition,
} from "@/lib/portfolio-composition";

/**
 * WORKBENCH de ${siteName} (/portfolio/${slug}) — PROJECT COMPOSITION.
 *
 * NÃO PUBLICAR enquanto o marcador COMPOSITION_BRIEF_REQUIRED existir.
 *
 * Regras (docs/PORTFOLIO_UNIQUE_COMPOSITION_STANDARD.md):
 *  - não existe esqueleto de portfólio: header, hero, grid, ordem e
 *    encerramento são decisões autorais deste cliente;
 *  - Careca's, Moreira e JKL são pilotos funcionais, NÃO referência visual;
 *  - preencher ${creativeBriefFile} (13 campos) ANTES de escrever qualquer JSX;
 *  - nada inventado: sem avaliação, endereço, telefone, garantia, métrica ou
 *    certificação sem fonte auditável;
 *  - todo contato passa pelo funil \`${funnelSlug}\` (contactMode=funnelOnly).
 */
export const SCAFFOLD_STATE = COMPOSITION_BRIEF_REQUIRED;

export const composition: PortfolioComposition = {
  slug: "${slug}",
  theme: {}, // tokens do cliente, definidos pela identidade real
  // TODO(brief): motionIntensity é consequência da narrativa, não default.
  renderCta: ({ children, className, placement }: CtaRenderOptions) => (
    <FunnelCTAButton
      clientKey="${clientKey}"
      companySlug="${slug}"
      formSlug="${funnelSlug}"
      location={\`${slug}_\${placement}\`}
      className={className}
    >
      {children}
    </FunnelCTAButton>
  ),
  // Camada institucional 0WEB: host credit aqui, popup pelo shell compartilhado.
  afterContent: <PortfolioHostCredit />,
  brief: {
    businessPersonality: "[PREENCHER]",
    creativeConcept: "[PREENCHER]",
    visualMetaphor: "[PREENCHER]",
    spatialLanguage: "[PREENCHER]",
    heroConcept: "[PREENCHER]",
    navigationConcept: "[PREENCHER]",
    contentRhythm: "[PREENCHER]",
    mediaNarrative: "[PREENCHER]",
    proofNarrative: "[PREENCHER]",
    conversionNarrative: "[PREENCHER]",
    motionNarrative: "[PREENCHER]",
    signatureMoments: ["[PREENCHER]"],
    compositionFingerprint: {
      heroGeometry: "[PREENCHER]",
      headerTreatment: "[PREENCHER]",
      sectionGraph: "[PREENCHER]",
      contentOrder: ["[PREENCHER]"],
      gridTopology: "[PREENCHER]",
      mediaDistribution: "[PREENCHER]",
      backgroundRhythm: "[PREENCHER]",
      proofPlacement: "[PREENCHER]",
      ctaDistribution: "[PREENCHER]",
      navigationPattern: "[PREENCHER]",
      motionSignature: "[PREENCHER]",
      closingStructure: "[PREENCHER]",
      roleGraph: ["[PREENCHER]"],
      mediaCadence: ["[PREENCHER]"],
      interactionLoci: ["[PREENCHER]"],
      decisionAidPlacement: ["[PREENCHER]"],
      densityRhythm: ["[PREENCHER]"],
      mobileCompositionStrategy: "[PREENCHER]",
    },
  },
};

export function ${componentName}() {
  // A composição abaixo é INTENCIONALMENTE vazia: escrever o JSX autoral do
  // cliente aqui, derivado do brief. Copiar a estrutura de outro projeto
  // reprova no PROJECT_UNIQUENESS_GATE.
  return (
    <PortfolioCompositionRoot composition={composition}>
      <main data-scaffold-state={SCAFFOLD_STATE} className="px-6 py-24">
        <h1 className="text-3xl font-black">${siteName}</h1>
        <p className="mt-4 max-w-prose text-muted-foreground">
          Composição pendente. Preencher o Creative Composition Brief
          (${creativeBriefFile}) e então compor a página. Segmento declarado:
          ${segment || "[PREENCHER]"}${heroImage ? ` · mídia candidata: ${heroImage}` : ""}.
        </p>
      </main>
    </PortfolioCompositionRoot>
  );
}
`;

const creativeBriefSource = `# Creative Composition Brief — ${siteName}

Contrato: composição v2 · Slug: \`${slug}\` · Client key: \`${clientKey}\`
Norma: docs/PORTFOLIO_UNIQUE_COMPOSITION_STANDARD.md

> Preencher ANTES de escrever qualquer JSX. Nenhum campo pode permanecer como
> \`[PREENCHER]\` quando o projeto estiver \`published\`.
> Careca's, Moreira e JKL são pilotos funcionais — não referência visual.

## Composição (obrigatório)

- businessPersonality: [PREENCHER]
- creativeConcept: [PREENCHER]
- visualMetaphor: [PREENCHER]
- spatialLanguage: [PREENCHER]
- heroConcept: [PREENCHER]
- navigationConcept: [PREENCHER]
- contentRhythm: [PREENCHER]
- mediaNarrative: [PREENCHER]
- proofNarrative: [PREENCHER]
- conversionNarrative: [PREENCHER]
- motionNarrative: [PREENCHER]
- signatureMoments: [PREENCHER]

## Composition fingerprint (comparado pelo PROJECT_UNIQUENESS_GATE)

- heroGeometry: [PREENCHER]
- headerTreatment: [PREENCHER]
- sectionGraph: [PREENCHER]
- contentOrder: [PREENCHER]
- gridTopology: [PREENCHER]
- mediaDistribution: [PREENCHER]
- backgroundRhythm: [PREENCHER]
- proofPlacement: [PREENCHER]
- ctaDistribution: [PREENCHER]
- navigationPattern: [PREENCHER]
- motionSignature: [PREENCHER]
- closingStructure: [PREENCHER]
- roleGraph: [PREENCHER]
- mediaCadence: [PREENCHER]
- interactionLoci: [PREENCHER]
- decisionAidPlacement: [PREENCHER]
- densityRhythm: [PREENCHER]
- mobileCompositionStrategy: [PREENCHER]

## Matrizes de composição v2

- ROLE_MATRIX: [PREENCHER]
- COMPOSITION_MATRIX: [PREENCHER]
- RHYTHM_MEDIA_MATRIX: [PREENCHER]
- ANTI_COPY_MATRIX: [PREENCHER]

## Base editorial

- businessTruth: [PREENCHER]
- audience: [PREENCHER]
- singleGoal: [PREENCHER]
- typePairing: [PREENCHER]
- colorRoles: [PREENCHER]
- imageStrategy: [PREENCHER]
- nearestPortfolioRisks: [PREENCHER]
- antiTemplateDecisions: [PREENCHER]

## Assets oficiais recebidos

[PREENCHER]

## Skills selecionadas

[PREENCHER]

## Skills rejeitadas e motivo

[PREENCHER]

## Validação final

- [ ] identidade escopada ao cliente
- [ ] override de motion próprio
- [ ] hero/composição distintos dos portfolios mais próximos
- [ ] imagens classificadas corretamente
- [ ] funil individual funcional
- [ ] secret server-side configurado quando houver contato oficial
- [ ] mobile/desktop/teclado/reduced-motion
- [ ] originality + a11y + performance + privacy + build
`;

const migrationName = `${new Date().toISOString().replace(/[-:TZ.]/g, "").slice(0, 14)}_seed_${slug.replace(/-/g, "_")}_funnel.sql`;
const migrationSource = `-- Funil individual de ${siteName} (${funnelSlug}).
-- Scaffold V2: nasce DRAFT. Preencha perguntas reais e só então publique.

insert into public.dynamic_forms (slug, name, status, description)
values ('${funnelSlug}', '${siteName}', 'draft', 'Funil individual de ${siteName}')
on conflict (slug) do update
  set name = excluded.name,
      status = excluded.status,
      description = excluded.description;

-- TODO: inserir etapas reais em public.dynamic_form_questions.
-- TODO: depois de validar o fluxo, alterar o status para 'published'.
`;

write(componentFile, componentSource);
write(creativeBriefFile, creativeBriefSource);
write(`${assetsDir}/.gitkeep`, "");
write(`supabase/migrations/${migrationName}`, migrationSource);

// --- Ciclo de vida oficial (docs/PORTFOLIO_PROJECT_LIFECYCLE.md) -----------
const today = new Date().toISOString().slice(0, 10);

// Enrichment stub: pesquisa ainda não realizada, sem dados fictícios.
write(
  `docs/portfolio/enrichment/${slug}.json`,
  `${JSON.stringify(
    {
      doc: "Registro de Entity Enrichment (docs/PORTFOLIO_ENTITY_ENRICHMENT_STANDARD.md). Stub do scaffold: nenhuma pesquisa realizada ainda.",
      slug,
      lastResearchAt: null,
      researchLedger: Object.fromEntries(
        [
          "googleEntity",
          "website",
          "instagram",
          "facebook",
          "otherSocial",
          "directories",
          "phone",
          "address",
          "hours",
          "services",
          "products",
          "media",
          "reviews",
          "identity",
        ].map((k) => [
          k,
          {
            searched: false,
            found: false,
            resolved: false,
            verified: false,
            accessible: false,
            ingestable: false,
            usable: false,
          },
        ]),
      ),
      identity: {},
      entity: {
        candidates: [],
        resolutionStatus: "UNRESOLVED",
        resolutionSignals: [],
        unresolvedJustification: null,
      },
      evidence: [],
      sources: [],
      google: { placeId: null, dataId: null, cid: null, status: "not_searched" },
      reviews: { items: [], status: "NOT_SEARCHED" },
      photos: { items: [], status: "NOT_SEARCHED" },
      social: { instagram: { searched: false }, facebook: { searched: false }, other: [] },
      website: { searched: false, url: null },
      location: {},
      services: [],
      media: { discovery: { searched: false }, assets: [] },
      facts: [],
      conflicts: [],
      unverified: [],
      /** Controle de custo: cada chamada do provider fica registrada aqui. */
      providerCalls: [],
    },
    null,
    2,
  )}\n`,
);

// Media plan stub: nenhuma seção pode ficar silenciosamente sem mídia.
write(
  `docs/portfolio/media-plans/${slug}.json`,
  `${JSON.stringify(
    {
      doc: "Media plan (docs/PORTFOLIO_PROJECT_LIFECYCLE.md §7). Preencher antes de fechar o Blueprint.",
      slug,
      status: "MEDIA_ENRICHMENT_NOT_STARTED",
      inventory: {
        realBusinessPhotos: [],
        officialBrandAssets: [],
        externalMedia: [],
        licensedMedia: [],
        generatedMedia: [],
        graphicMedia: [],
        missingMedia: [],
      },
      discovery: {
        searched: false,
        sources: [
          "OWNER_SUPPLIED",
          "GOOGLE_PUBLIC_MEDIA",
          "OFFICIAL_SOCIAL",
          "OFFICIAL_WEBSITE",
          "OFFICIAL_BRAND",
          "LICENSED_MEDIA",
          "GENERATED_CONTEXTUAL_MEDIA",
        ],
        result: null,
      },
      /** Material recebido só para identificar/confirmar dado. Nunca vira Hero/capa automaticamente. */
      referenceOnlyAssets: [],
      /**
       * section | mediaRole | source | asset | provenance | status | mediaNarrative
       * mediaNarrative (adendo §11): ESTABLISH_CONTEXT · SHOW_REALITY · EXPLAIN_SERVICE ·
       * PROVE_CAPABILITY · CREATE_EMOTION · BREAK_VISUAL_RHYTHM · SUPPORT_CONVERSION · BRAND_RECALL
       */
      sections: [],
      // Prebuild gera WebP do heroMedia.asset local quando aprovado=true.
      // Para logo/galeria, declarar { source, role, approved: true, widths? }.
      // Nunca converte referencia remota nem altera o asset original.
      heroMedia: null,
      performanceImages: [],
      cover: { asset: null, strategy: null, approved: false, checks: {} },
      lastUpdatedAt: today,
    },
    null,
    2,
  )}\n`,
);

// Quality matrix stub: avaliada DEPOIS da implementação e ANTES do readiness.
write(
  `docs/portfolio/quality-matrix/${slug}.json`,
  `${JSON.stringify(
    {
      doc: "Quality matrix (docs/PORTFOLIO_LANDING_QUALITY_MATRIX.md + docs/PORTFOLIO_LANDING_EXPERIENCE_ADDENDUM.md + docs/PORTFOLIO_LANDING_MOTION_ADDENDUM.md). Avaliar antes de readiness/publish.",
      slug,
      matrixVersion: 2,
      contractVersion: 3,
      truthFreshnessContract: 1,
      scopeTruth: {
        supported: [], notSupported: [], conditional: [], requiresDiagnosis: [],
        claims: [], geography: null, availabilityDependency: null,
        evidence: null, customerImpact: null, placement: null,
      },
      freshness: [],
      evaluatedAt: null,
      technicalPass: false,
      editorialPass: false,
      score: { total: null, byDimension: {} },
      /**
       * Além das 13 dimensões clássicas, avaliar as de experiência (adendo §19):
       * CONTENT_DEPTH · VISUAL_RHYTHM · MEDIA_NARRATIVE · SECTION_VARIETY ·
       * SIGNATURE_MOMENTS · PROOF_DENSITY · CONVERSION_CONTINUITY
       */
      dimensions: {},
      /** adendo §2/§13/§14/§21 — direção declarada, não default técnico. */
      experience: {
        visualRhythm: null,
        signatureMoments: [],
        motionNarrative: null,
        heroArchetype: null,
      },
      /**
       * MOTION_QUALITY_GATE — docs/PORTFOLIO_LANDING_MOTION_ADDENDUM.md §15.
       * Preencher com a estratégia real de movimento deste negócio; copiar o
       * motion profile de outro cliente é reprovação de originalidade.
       */
      motion: {
        doc: "docs/PORTFOLIO_LANDING_MOTION_ADDENDUM.md",
        profile: {
          intensity: null,
          personality: null,
          entrance: [],
          scroll: [],
          hover: [],
          typography: [],
          media: [],
          transitions: [],
          signatureEffects: [],
          reducedMotionStrategy: null,
          mobileStrategy: null,
        },
        narrativeRoles: {},
        gate: {},
        qualityProfile: {
          motionIntensity: null,
          motionPurpose: null,
          interactionDensity: null,
          scrollExperience: null,
          microinteractionQuality: null,
          reducedMotionCoverage: null,
          motionPerformance: null,
        },
      },
      qualityProfile: {
        visualDensity: null,
        editorialDepth: null,
        motionIntensity: null,
        mediaRichness: null,
        proofLevel: null,
        interactionLevel: null,
        localContext: null,
        conversionIntensity: null,
      },
      /**
       * Adendo de autonomia — docs/PORTFOLIO_PROJECT_AUTONOMY_ADDENDUM.md.
       * IDENTITY_COMPLETENESS_GATE · ABOVE_THE_FOLD_GATE ·
       * MOTION_PRESENCE_GATE · STRUCTURAL_SKELETON_SIMILARITY ·
       * PORTFOLIO_EMBED_GATE. Nenhum destes é opcional para contrato >= 3.
       */
      autonomy: {
        doc: "docs/PORTFOLIO_PROJECT_AUTONOMY_ADDENDUM.md",
        identity: {
          // REAL_LOGO | NORMALIZED_LOGO | WORDMARK_CREATED | BRANDMARK_CREATED | TEXT_ONLY_INTENTIONAL
          decision: null,
          asset: null,
          provenance: null,
          evidence: null,
        },
        aboveTheFold: { status: null, visualStrategy: null, notes: null },
        // MOTION_DECLARED | MOTION_IMPLEMENTED | MOTION_OBSERVED
        motionPresence: { state: null, evidence: [] },
        floatingConversion: { mode: null, label: null, destination: "funnel", reason: null },
        embed: { status: null, checkedAt: null, notes: null },
        structuralSkeleton: { topology: [], rationale: null },
      },
      hero: { status: null, criteria: {} },
      cover: { status: null, criteria: {} },
      coverage: [],
      deadZones: [],
      mediaSourceMix: {},
      p0: [],
      warnings: [],
      ownerRequired: [],
    },
    null,
    2,
  )}\n`,
);

// Discovery stub no índice de busca.
const discoveryPath = resolve(root, "src/config/portfolio-discovery.json");
if (existsSync(discoveryPath)) {
  const discovery = JSON.parse(readFileSync(discoveryPath, "utf8"));
  discovery.projects ??= {};
  if (!discovery.projects[slug]) {
    discovery.projects[slug] = {
      aliases: [siteName],
      categories: [],
      services: [],
      equipment: [],
      products: [],
      problems: [],
      useCases: [],
      locality: [],
      keywords: [],
    };
    if (!dryRun) writeFileSync(discoveryPath, `${JSON.stringify(discovery, null, 2)}\n`, "utf8");
    written.push("src/config/portfolio-discovery.json");
  }
}

// Manifesto do ciclo de vida: nasce draft, nunca ready/published.
const manifestPath = resolve(root, "src/config/portfolio-project-manifests.json");
if (existsSync(manifestPath)) {
  const manifests = JSON.parse(readFileSync(manifestPath, "utf8"));
  manifests.projects ??= {};
  if (!manifests.projects[slug]) {
    manifests.projects[slug] = {
      slug,
      lifecycleContract: 1,
      /**
       * Contrato v4: mantém os gates de experiência e adiciona o contrato
       * operacional "cada portfolio = site individual".
       */
      contractVersion: 4,
      truthFreshnessContract: 1,
      individualSiteContract: {
        version: 1,
        standard: "docs/PORTFOLIO_INDIVIDUAL_SITE_SEO_STANDARD.md",
        gates: {
          PORTFOLIO_INDIVIDUAL_SITE_GATE: "not_started",
          PORTFOLIO_ENTITY_GATE: "not_started",
          PORTFOLIO_LOCAL_SEO_GATE: "not_started",
          PORTFOLIO_MEDIA_RICHNESS_GATE: "not_started",
          PORTFOLIO_DISCOVERY_GRAPH_GATE: "not_started",
          PORTFOLIO_INDEXABILITY_GATE: "not_started",
        },
        evidence: {
          PORTFOLIO_INDIVIDUAL_SITE_GATE: [],
          PORTFOLIO_ENTITY_GATE: [],
          PORTFOLIO_LOCAL_SEO_GATE: [],
          PORTFOLIO_MEDIA_RICHNESS_GATE: [],
          PORTFOLIO_DISCOVERY_GRAPH_GATE: [],
          PORTFOLIO_INDEXABILITY_GATE: [],
        },
      },
      /** >= 1 ativa o STRUCTURAL_ORIGINALITY_GATE como bloqueio (adendo estrutural §7). */
      structuralContract: 1,
      /**
       * Composição autoral obrigatória: preencher com IDs de
       * src/config/portfolio-structural-families.json antes de READY.
       * Herdar a assinatura de outro projeto é reprovação (§6).
       */
      structuralSignature: {
        segment: null,
        layoutFamily: null,
        heroFamily: null,
        sectionRhythm: null,
        proofStyle: null,
        mediaNarrative: null,
        ctaStyle: null,
        motionProfile: null,
      },
      structuralOriginalityReview: { approved: false, reviewedAt: null, notes: null },
      /** PROJECT_UNIQUENESS_GATE v2 — inclui jornada/ritmo além da silhueta. */
      compositionContract: 2,
      compositionFingerprint: null,
      perceptualReview: {
        screenshots: { 390: null, 1440: null },
        comparedWith: [],
        noBrandTest: null,
      },
      contentFacts: { ownSourcedContent: false },
      stage: "draft",

      lifecycle: {
        intake: "complete",
        entityDiscovery: "not_started",
        entityResolution: "not_started",
        evidence: "not_started",
        media: "not_started",
        mediaPlan: "not_started",
        content: "not_started",
        discovery: "not_started",
        /** Contrato de conteúdo/capacidades — NÃO define layout. */
        blueprint: "not_started",
        /** Creative Composition Brief + composição autoral (bloqueia READY). */
        composition: "not_started",
        seo: "not_started",
        funnel: "not_started",
        cover: "not_started",
        qa: "not_started",
        publish: "not_started",
      },
      blockers: [],
      warnings: [],
      ownerRequired: [],
      searchQa: [],
      visualQa: { status: "NOT_EXECUTED", notes: null, evaluatedAt: null },
      notes: {
        enrichment: `docs/portfolio/enrichment/${slug}.json`,
        mediaPlan: `docs/portfolio/media-plans/${slug}.json`,
      },
      lastUpdatedAt: today,
    };
    if (!dryRun) writeFileSync(manifestPath, `${JSON.stringify(manifests, null, 2)}\n`, "utf8");
    written.push("src/config/portfolio-project-manifests.json");
  }
}

// Registro central de clientes
const registryPath = resolve(root, "src/config/portfolio-clients.json");
const registry = JSON.parse(readFileSync(registryPath, "utf8"));
if (!registry.some((c) => c.slug === slug)) {
  registry.push({
    clientKey,
    slug,
    siteName,
    routeFile: "src/routes/portfolio.$slug.tsx",
    componentFile,
    assetsDir,
    ctaMode,
    funnelType,
    contactMode: "funnelOnly",
    socialProofRequired: false,
    hostCaptureRequired: true,
    creativeContractVersion: 2,
    creativeBriefFile,
  });
  if (!dryRun) writeFileSync(registryPath, `${JSON.stringify(registry, null, 2)}\n`, "utf8");
  written.push("src/config/portfolio-clients.json");
}

// Allowlist de client keys
const keysPath = resolve(root, "src/lib/portfolio-client-keys.ts");
if (existsSync(keysPath)) {
  const source = readFileSync(keysPath, "utf8");
  if (!source.includes(`"${clientKey}"`)) {
    const patched = source.replace(/(\[\s*)/, `$1\n  "${clientKey}",`);
    if (!dryRun) writeFileSync(keysPath, patched, "utf8");
    written.push("src/lib/portfolio-client-keys.ts");
  }
}

// Projeto novo entra no registry de COMPOSIÇÃO. O registry do Blueprint está
// congelado nos três pilotos (docs/PORTFOLIO_UNIQUE_COMPOSITION_STANDARD.md §5).
const compositionRegistryPath = resolve(root, "src/components/portfolio/composition/registry.ts");
if (existsSync(compositionRegistryPath)) {
  const source = readFileSync(compositionRegistryPath, "utf8");
  if (!source.includes(`"${slug}"`)) {
    const patched = source.replace(
      /(export const compositionPages[\s\S]*?= \{\n)/,
      `$1  "${slug}": lazy(() =>\n    import("@/components/site/${componentName}").then((m) => ({ default: m.${componentName} })),\n  ),\n`,
    );
    if (!dryRun) writeFileSync(compositionRegistryPath, patched, "utf8");
    written.push("src/components/portfolio/composition/registry.ts");
  }
}

console.log(`\n[scaffold:v2] ${siteName} → /portfolio/${slug}`);
if (transactionalDelivery) {
  console.log(`[scaffold:delivery] readiness: docs/portfolio/delivery-readiness/${slug}.json — DELIVERY_READY=BLOCKED`);
}

for (const file of written) console.log(`  + ${file}`);

console.log(`
Pipeline obrigatório (docs/PORTFOLIO_PROJECT_LIFECYCLE.md):
  intake → entity discovery → entity resolution → public enrichment →
  media discovery → content → search discovery → blueprint → funnel → seo →
  cover/OG → qa → ready → publish

Próximos passos obrigatórios:
  0. Entity discovery + resolution e, só então, enrichment público
     (node scripts/ingest-portfolio-serpapi.mjs --slug ${slug} --place-id <id>).
  1. Preencher ${creativeBriefFile} ANTES de desenhar a página.
  2. Substituir o workbench por composição autoral e remover CREATIVE_BRIEF_REQUIRED.
  3. Registrar catálogo + site registry + rota lazy.
  4. Adicionar assets oficiais/próprios em ${assetsDir}.
  5. Criar override próprio em src/config/portfolio-motion-profiles.json.
  6. Preencher o funil ${funnelSlug}, validar e só então mudar para published.
  7. Cadastrar o secret privado ${secretName} (somente servidor), se houver contato oficial.
  8. Preencher individualSiteContract com evidências reais dos seis gates antes de READY/PUBLISH.
  9. Rodar gates de scaffold, boundaries, meta, originality, a11y, privacy, test e build.

Herdados automaticamente pela rota compartilhada: captação 0WEB,
compartilhamento, breadcrumbs e infraestrutura SEO. A autonomia editorial,
visual, de entidade, mídia e descoberta continua obrigatória e deve ser
evidenciada no individualSiteContract. Visual NÃO é herdado.
`);
