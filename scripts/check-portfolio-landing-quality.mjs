#!/usr/bin/env node
/**
 * Quality matrix gate — camada editorial/visual do lifecycle.
 *
 * Documento mestre: docs/PORTFOLIO_LANDING_QUALITY_MATRIX.md
 *
 * LEGADO PROTEGIDO: só avalia slugs com manifesto
 * (src/config/portfolio-project-manifests.json, lifecycleContract >= 1).
 *
 * Uso:
 *   node scripts/check-portfolio-landing-quality.mjs
 *   node scripts/check-portfolio-landing-quality.mjs --slug=carecas-infotec
 *   node scripts/check-portfolio-landing-quality.mjs --json
 */
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { evaluateTruthFreshness } from "./lib/portfolio-truth-freshness.mjs";
import { extractSkeleton, skeletonSimilarity, SKELETON_SIMILARITY_LIMIT } from "./portfolio-skeleton.mjs";
import { evaluateStructuralOriginality } from "./portfolio-structural-originality.mjs";


const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const asJson = args.includes("--json");
const onlySlug = args.find((a) => a.startsWith("--slug="))?.split("=")[1];

const readJson = (p, fallback) => {
  const abs = path.resolve(root, p);
  if (!existsSync(abs)) return fallback;
  try {
    return JSON.parse(readFileSync(abs, "utf8"));
  } catch {
    return fallback;
  }
};

export const DIMENSIONS = [
  "ENTITY",
  "CONTENT",
  "MEDIA",
  "VISUAL_COMPOSITION",
  "ORIGINALITY",
  "DISCOVERY",
  "SEO",
  "CONVERSION",
  "PROOF",
  "RESPONSIVENESS",
  "PERFORMANCE",
  "ACCESSIBILITY",
  "QA",
];

/**
 * Dimensões de experiência — docs/PORTFOLIO_LANDING_EXPERIENCE_ADDENDUM.md §19.
 * FAIL sempre reprova. Ausência é warning enquanto contractVersion < 3.
 */
export const EXPERIENCE_DIMENSIONS = [
  "CONTENT_DEPTH",
  "VISUAL_RHYTHM",
  "MEDIA_NARRATIVE",
  "SECTION_VARIETY",
  "SIGNATURE_MOMENTS",
  "PROOF_DENSITY",
  "CONVERSION_CONTINUITY",
];

const EXPERIENCE_REQUIRED_FROM_CONTRACT = 3;

/**
 * Motion — docs/PORTFOLIO_LANDING_MOTION_ADDENDUM.md.
 * Dimensão de matriz + MOTION_QUALITY_GATE (§15).
 */
export const MOTION_DIMENSION = "MOTION_DESIGN";

export const MOTION_PROFILE_FIELDS = [
  "intensity",
  "personality",
  "entrance",
  "scroll",
  "hover",
  "typography",
  "media",
  "transitions",
  "signatureEffects",
  "reducedMotionStrategy",
];

export const MOTION_GATE_CHECKS = [
  "motionProfileDefined",
  "effectsMatchBrand",
  "entranceNotRepetitive",
  "contextualMicrointeraction",
  "signatureMotion",
  "ctaFeedback",
  "mobileAdapted",
  "reducedMotionCovered",
  "contentAccessibleWithoutMotion",
  "noTransformOverflow",
  "noHeavyDependency",
  "noPerformanceRegression",
  "noAggressiveLoop",
];

export const MOTION_QUALITY_PROFILE_KEYS = [
  "motionIntensity",
  "motionPurpose",
  "interactionDensity",
  "scrollExperience",
  "microinteractionQuality",
  "reducedMotionCoverage",
  "motionPerformance",
];

/** Retorna { failures, warnings } do MOTION_QUALITY_GATE. */
export function evaluateMotion(matrix, contractVersion) {
  const failures = [];
  const warnings = [];
  const required = Number(contractVersion) >= EXPERIENCE_REQUIRED_FROM_CONTRACT;
  const push = (msg) => (required ? failures : warnings).push(msg);

  const motion = matrix?.motion;
  if (!motion) {
    push("motion: bloco ausente na matriz (adendo de motion §15)");
    return { failures, warnings };
  }

  const profile = motion.profile;
  if (!profile) {
    push("motion: motionProfile não declarado (adendo de motion §4)");
  } else {
    for (const field of MOTION_PROFILE_FIELDS) {
      const value = profile[field];
      const empty =
        value === undefined ||
        value === null ||
        (typeof value === "string" && !value.trim()) ||
        (Array.isArray(value) && value.length === 0);
      if (empty) push(`motion: motionProfile.${field} vazio`);
    }
    const signature = profile.signatureEffects;
    if (Array.isArray(signature) && signature.length > 3) {
      push("motion: mais de 3 signatureEffects (adendo de motion §5)");
    }
  }

  for (const check of MOTION_GATE_CHECKS) {
    const entry = motion.gate?.[check];
    const status = typeof entry === "string" ? entry : entry?.status;
    if (!status) {
      push(`MOTION_QUALITY_GATE: item não avaliado — ${check}`);
      continue;
    }
    if (status === "FAIL") failures.push(`MOTION_QUALITY_GATE: ${check} FAIL`);
    if (status === "WARNING") warnings.push(`MOTION_QUALITY_GATE: ${check} warning`);
  }

  for (const key of MOTION_QUALITY_PROFILE_KEYS) {
    if (!motion.qualityProfile?.[key]) push(`motion: qualityProfile.${key} ausente (adendo de motion §14)`);
  }

  return { failures, warnings };
}

const STATUSES = new Set(["PASS", "WARNING", "FAIL", "NOT_APPLICABLE"]);

/**
 * Adendo de autonomia (docs/PORTFOLIO_PROJECT_AUTONOMY_ADDENDUM.md).
 * IDENTITY_COMPLETENESS_GATE · ABOVE_THE_FOLD_GATE · MOTION_PRESENCE_GATE ·
 * STRUCTURAL_SKELETON_SIMILARITY · PORTFOLIO_EMBED_GATE.
 */
export const IDENTITY_DECISIONS = [
  "REAL_LOGO",
  "NORMALIZED_LOGO",
  "WORDMARK_CREATED",
  "BRANDMARK_CREATED",
  "TEXT_ONLY_INTENTIONAL",
];

export const MOTION_PRESENCE_STATES = ["MOTION_DECLARED", "MOTION_IMPLEMENTED", "MOTION_OBSERVED"];

export function evaluateAutonomy({
  slug,
  matrix,
  componentSource = "",
  catalogItem,
  manifest,
  peers = [],
  contractVersion = 0,
}) {
  const failures = [];
  const warnings = [];
  const required = Number(contractVersion) >= EXPERIENCE_REQUIRED_FROM_CONTRACT;
  const push = (msg) => (required ? failures : warnings).push(msg);
  const autonomy = matrix?.autonomy;

  if (!autonomy) {
    push("autonomy: bloco ausente na matriz (adendo de autonomia §31)");
    return { failures, warnings };
  }

  // IDENTITY_COMPLETENESS_GATE (§3–§6)
  const identity = autonomy.identity ?? {};
  if (!IDENTITY_DECISIONS.includes(identity.decision)) {
    push(`IDENTITY_COMPLETENESS_GATE: decisão ausente/inválida (${IDENTITY_DECISIONS.join(" | ")})`);
  } else if (identity.decision !== "TEXT_ONLY_INTENTIONAL") {
    if (!identity.asset) push("IDENTITY_COMPLETENESS_GATE: decisão declara asset, mas nenhum arquivo registrado");
    else if (!componentSource.includes(String(identity.asset).replace(/^public/, ""))) {
      push("IDENTITY_COMPLETENESS_GATE: asset de identidade não é usado pela landing");
    }
    const generated = ["WORDMARK_CREATED", "BRANDMARK_CREATED"].includes(identity.decision);
    if (generated && identity.provenance !== "GENERATED_BRAND_ASSET") {
      push("IDENTITY_COMPLETENESS_GATE: identidade criada precisa de provenance GENERATED_BRAND_ASSET (§5)");
    }
  } else if (!identity.justification) {
    push("IDENTITY_COMPLETENESS_GATE: TEXT_ONLY_INTENTIONAL exige justificativa editorial");
  }

  // ABOVE_THE_FOLD_GATE (§7–§9)
  const atf = autonomy.aboveTheFold ?? {};
  if (!STATUSES.has(atf.status)) push("ABOVE_THE_FOLD_GATE: não avaliado");
  else if (atf.status === "FAIL") failures.push(`ABOVE_THE_FOLD_GATE: FAIL — ${atf.notes ?? "sem nota"}`);
  else if (atf.status === "WARNING") warnings.push(`ABOVE_THE_FOLD_GATE: ${atf.notes ?? "warning"}`);
  const heroMedia = matrix?.mediaPlanHeroMedia ?? autonomy.heroMedia;
  if (atf.status === "PASS" && !heroMedia?.asset && atf.visualStrategy !== "TEXT_LED_JUSTIFIED") {
    push("ABOVE_THE_FOLD_GATE: heroMedia não registrado (§9)");
  }

  // MOTION_PRESENCE_GATE (§14–§17)
  const presence = autonomy.motionPresence ?? {};
  if (!MOTION_PRESENCE_STATES.includes(presence.state)) {
    push(`MOTION_PRESENCE_GATE: estado ausente (${MOTION_PRESENCE_STATES.join(" | ")})`);
  } else if (presence.state === "MOTION_DECLARED") {
    push("MOTION_PRESENCE_GATE: motion apenas declarado, sem consumo no runtime (§14)");
  }
  if (presence.state && presence.state !== "MOTION_DECLARED") {
    const evidence = Array.isArray(presence.evidence) ? presence.evidence : [];
    if (!evidence.length) push("MOTION_PRESENCE_GATE: sem evidência de comportamento executado (§15)");
    // Poda uses native React/DOM motion instead of shared Motion primitives.
    // Keep this exception slug-scoped and require reveal, scroll and reduced motion.
    const nativePodaMotion =
      slug === "poda-arvores-curitiba" &&
      componentSource.includes("data-poda-reveal") &&
      componentSource.includes("IntersectionObserver") &&
      componentSource.includes('entry.target.classList.add("poda-revealed")') &&
      componentSource.includes("requestAnimationFrame(update)") &&
      componentSource.includes('matchMedia("(prefers-reduced-motion: reduce)")') &&
      componentSource.includes("reduced.matches");
    const motionInRuntime =
      /motion:\s*\{/.test(componentSource) ||
      /Motion(Reveal|Stagger|Parallax)/.test(componentSource) ||
      /motionIntensity:\s*"/.test(componentSource) ||
      nativePodaMotion;
    if (!motionInRuntime) {
      push("MOTION_PRESENCE_GATE: nenhuma seção configura motion no runtime");
    }
  }

  // STRUCTURAL_SKELETON_SIMILARITY (§18–§22) — medido no código, não declarado
  const own = extractSkeleton(componentSource);
  if (!own.length) push("STRUCTURAL_SKELETON: não foi possível extrair a topologia do componente");
  for (const peer of peers) {
    if (peer.slug === slug || !peer.skeleton?.length) continue;
    const ratio = skeletonSimilarity(own, peer.skeleton);
    if (ratio >= SKELETON_SIMILARITY_LIMIT) {
      failures.push(
        `STRUCTURAL_SKELETON_SIMILARITY: topologia ${(ratio * 100).toFixed(0)}% igual a ${peer.slug} (limite ${(SKELETON_SIMILARITY_LIMIT * 100).toFixed(0)}%)`,
      );
    } else if (ratio >= SKELETON_SIMILARITY_LIMIT - 0.1) {
      warnings.push(`STRUCTURAL_SKELETON: ${(ratio * 100).toFixed(0)}% de proximidade com ${peer.slug}`);
    }
  }

  // Conversão persistente (§10–§13)
  const floating = autonomy.floatingConversion ?? {};
  if (floating.mode === "enabled") {
    // Poda's native FAB calls start(), which opens the project's own dialog.
    const nativePodaFloating =
      slug === "poda-arvores-curitiba" &&
      componentSource.includes("data-poda-floating") &&
      componentSource.includes("onClick={()=>start(floating===") &&
      componentSource.includes("dialog.current?.showModal()");
    const floatingInRuntime =
      /floatingConversion:\s*\{[\s\S]{0,200}mode:\s*"enabled"/.test(componentSource) ||
      /placement=["'`]floating["'`]/.test(componentSource) ||
      /placement:\s*"floating"/.test(componentSource) ||
      nativePodaFloating;
    if (!floatingInRuntime) {
      push("floatingConversion declarado como enabled, mas ausente no runtime da landing");
    }
    if (floating.destination && floating.destination !== "funnel") {
      failures.push("floating CTA precisa apontar para o funil individual (§11)");
    }
  } else if (floating.mode === "disabled") {
    if (!floating.reason) push("floatingConversion desativado sem razão registrada (§10)");
  } else {
    push("floatingConversion não avaliado (enabled | disabled-with-reason)");
  }

  // PORTFOLIO_EMBED_GATE (§23–§27)
  const embed = autonomy.embed ?? {};
  if (!STATUSES.has(embed.status)) push("PORTFOLIO_EMBED_GATE: não avaliado");
  else if (embed.status === "FAIL") failures.push("P0 PORTFOLIO_EMBED_FAILURE: página vazia dentro de /portfolio (§25)");
  const embeddable =
    catalogItem?.live === true ||
    catalogItem?.status === "published" ||
    ["ready", "published"].includes(manifest?.stage ?? "");
  if (!embeddable) {
    failures.push("PORTFOLIO_EMBED_GATE: o card do catálogo não abriria a página no visualizador interno");
  }

  return { failures, warnings };
}

export function evaluateMatrix(slug, matrix, options = {}) {
  const failures = [];
  const warnings = [];

  if (!matrix) {
    return {
      slug,
      status: "MISSING",
      failures: [`quality matrix ausente: docs/portfolio/quality-matrix/${slug}.json`],
      warnings: [],
      score: null,
      technicalPass: false,
      editorialPass: false,
    };
  }

  failures.push(...evaluateTruthFreshness(matrix, { version: options.truthFreshnessContract, now: options.now }));

  for (const dim of DIMENSIONS) {
    const entry = matrix.dimensions?.[dim];
    if (!entry || !STATUSES.has(entry.status)) {
      failures.push(`dimensão não avaliada: ${dim}`);
      continue;
    }
    if (entry.status === "FAIL") failures.push(`${dim}: FAIL — ${entry.notes ?? "sem nota"}`);
    if (entry.status === "WARNING") warnings.push(`${dim}: ${entry.notes ?? "warning"}`);
  }

  const contractVersion = Number(options.contractVersion ?? matrix.contractVersion ?? 0);
  for (const dim of EXPERIENCE_DIMENSIONS) {
    const entry = matrix.dimensions?.[dim];
    if (!entry || !STATUSES.has(entry.status)) {
      const message = `dimensão de experiência não avaliada: ${dim} (adendo §19)`;
      if (contractVersion >= EXPERIENCE_REQUIRED_FROM_CONTRACT) failures.push(message);
      else warnings.push(message);
      continue;
    }
    if (entry.status === "FAIL") failures.push(`${dim}: FAIL — ${entry.notes ?? "sem nota"}`);
    if (entry.status === "WARNING") warnings.push(`${dim}: ${entry.notes ?? "warning"}`);
  }



  {
    const entry = matrix.dimensions?.[MOTION_DIMENSION];
    if (!entry || !STATUSES.has(entry.status)) {
      const message = `dimensão não avaliada: ${MOTION_DIMENSION} (adendo de motion §15)`;
      if (contractVersion >= EXPERIENCE_REQUIRED_FROM_CONTRACT) failures.push(message);
      else warnings.push(message);
    } else if (entry.status === "FAIL") {
      failures.push(`${MOTION_DIMENSION}: FAIL — ${entry.notes ?? "sem nota"}`);
    } else if (entry.status === "WARNING") {
      warnings.push(`${MOTION_DIMENSION}: ${entry.notes ?? "warning"}`);
    }
  }

  {
    const motion = evaluateMotion(matrix, contractVersion);
    failures.push(...motion.failures);
    warnings.push(...motion.warnings);
  }

  // Hero e Cover são avaliados separadamente (§7 e §8).
  for (const key of ["hero", "cover"]) {
    const status = matrix[key]?.status;
    if (!STATUSES.has(status)) failures.push(`${key} matrix não avaliada`);
    else if (status === "FAIL") failures.push(`${key}: FAIL — ${matrix[key].notes ?? "sem nota"}`);
    else if (status === "WARNING") warnings.push(`${key}: ${matrix[key].notes ?? "warning"}`);
  }

  // Coverage visual: toda seção registrada precisa de decisão visual deliberada.
  const coverage = Array.isArray(matrix.coverage) ? matrix.coverage : [];
  if (!coverage.length) failures.push("coverage visual matrix vazia");
  for (const row of coverage) {
    if (!row.mediaDecision) failures.push(`coverage sem mediaDecision: ${row.section}`);
    if (row.status === "FAIL") failures.push(`coverage FAIL em "${row.section}": ${row.notes ?? "sem nota"}`);
    if (row.status === "WARNING") warnings.push(`coverage warning em "${row.section}"`);
  }

  // Dead zones abertas são P0 (§14).
  for (const dz of matrix.deadZones ?? []) {
    if (dz.resolved) warnings.push(`dead zone resolvida: ${dz.section} — ${dz.resolution ?? ""}`);
    else failures.push(`VISUAL_DEAD_ZONE aberta: ${dz.section} (${dz.viewport ?? "?"})`);
  }

  // P0 declarados reprovam sempre.
  for (const p0 of matrix.p0 ?? []) failures.push(`P0: ${typeof p0 === "string" ? p0 : p0.issue}`);

  if (matrix.technicalPass !== true) failures.push("technicalPass não confirmado");
  if (matrix.editorialPass !== true) failures.push("editorialPass não confirmado");

  warnings.push(...(matrix.warnings ?? []));

  return {
    slug,
    status: failures.length ? "FAIL" : "PASS",
    failures,
    warnings,
    score: matrix.score?.total ?? null,
    technicalPass: matrix.technicalPass === true,
    editorialPass: matrix.editorialPass === true,
    ownerRequired: matrix.ownerRequired ?? [],
  };
}

// The sole authorized exception. Static evidence complements (does not replace) the
// handler and browser tests. Fail closed on a missing or changed contract.
export function evaluateAssistedContact({ slug, client, componentSource = "", routeSource = "", handlerSource = "", contacts = {}, evidence = {} }) {
  const key = "poda-arvores-curitiba";
  const failures = [];
  const check = (ok, message) => { if (!ok) failures.push("CONTACT_FUNNEL_GATE: ASSISTED_CONTACT — " + message); };
  check(slug === key && client?.slug === key && client?.clientKey === key && client?.contactMode === "funnelOnly" && client?.funnelVariant === "assisted_contact", "projeto/clientKey/modo não autorizado");
  check(componentSource.includes('data-funnel-provider="assisted_contact"') &&
    (/data-client-key="poda-arvores-curitiba"/.test(componentSource) ||
      (/data-client-key=\{clientContext\.clientKey\}/.test(componentSource) && /const clientContext\s*=\s*\{\s*clientKey:\s*"poda-arvores-curitiba"\s*\}/.test(componentSource))), "provider/clientKey divergente");
  check(/const handoffPath\s*=\s*"\/r\/whatsapp\/portfolio-poda-arvores-curitiba\?"\s*\+\s*new URLSearchParams\(\{\s*service:\s*kind,\s*place,\s*detail,\s*\.\.\.\(kind === "Lenha de eucalipto" \? \{ purpose: use \} : \{\}\)\s*\}\)/.test(componentSource), "rota ou parâmetros do handoff incorretos");
  const earlyRoute = /if\s*\(token === "portfolio-poda-arvores-curitiba"\)\s*\{\s*const \{ handlePodaWhatsAppRedirect \} = await import\("@\/lib\/poda-whatsapp\.server"\);\s*return handlePodaWhatsAppRedirect\(request\);\s*\}/.exec(routeSource);
  const central = /\b(?:supabase\w*|dynamic_form_leads|portfolio_client_settings|visitor_funnel_sessions|recordLeadDelivery|submitPublicLead|submitPortfolioQuiz|markLeadDelivered|consumeWhatsAppRedirectToken|localStorage|sessionStorage|indexedDB|sendBeacon|fetch|XMLHttpRequest)\b|\.from\s*\(|\.rpc\s*\(|\.insert\s*\(|\.upsert\s*\(|\.save\s*\(/i;
  const before = earlyRoute ? routeSource.slice(0, earlyRoute.index) : routeSource;
  // Only the actual prefix of the shared GET handler can affect this exception.
  check(Boolean(earlyRoute) && /GET:\s*async\s*\(\{\s*params,\s*request\s*\}\)\s*=>\s*\{\s*const token = String\(params\.token \?\? ""\)\.trim\(\);\s*$/.test(before) && !central.test(before), "handler exclusivo não retorna antes da lógica genérica");
  const phone = contacts[key]?.whatsapp;
  check(typeof phone === "string" && /^55\d{11}$/.test(phone) &&
    phone === evidence?.business?.officialWhatsapp &&
    evidence?.facts?.some(f => f.field === "commercial_whatsapp" && f.value === phone && f.status === "authorized_public_contact_2026-12-10") &&
    Object.entries(contacts).every(([other, row]) => other === key || row?.whatsapp !== phone) &&
    handlerSource.includes('resolveVersionedPortfolioWhatsApp("poda-arvores-curitiba")') &&
    handlerSource.includes('new URL("https://wa.me/" + phone)') &&
    /Location:\s*target\.toString\(\)/.test(handlerSource), "destino próprio versionado ausente/inválido");
  const expected = {
    places: ["Residência", "Sítio", "Chácara", "Empresa", "Outro"],
    treeDetails: ["Avaliar galhos", "Avaliar copa", "Condição da árvore", "Outro motivo"],
    woodDetails: ["1 pacote", "2 a 5 pacotes", "Mais de 5 pacotes", "Consultar quantidade"],
    purposes: ["Lareira", "Fogão a lenha", "Churrasqueira", "Outra finalidade"],
  };
  const readList = (name) => {
    const match = handlerSource.match(new RegExp("const\\s+" + name + "\\s*=\\s*(\\[[^\\]]*\\])\\s*;"));
    try { return JSON.parse(match?.[1] ?? "null"); } catch { return null; }
  };
  check(Object.entries(expected).every(([name, values]) => {
    const actual = readList(name);
    return JSON.stringify(actual) === JSON.stringify(values) && values.every(value => componentSource.includes(JSON.stringify(value)));
  }) && /const wood = service === "Lenha de eucalipto";/.test(handlerSource) &&
    /if\s*\(\(!wood && service !== "Poda de árvores"\)\s*\|\|\s*!places\.includes\(place\)\s*\|\|\s*!\(wood \? woodDetails : treeDetails\)\.includes\(detail\)\s*\|\|\s*\(wood && !purposes\.includes\(purpose\)\)\)\s*\{\s*return new Response\([^;]*status:\s*400/.test(handlerSource), "allowlist ou rejeição server-side inválida");
  check(/onSubmit=\{next\}/.test(componentSource) && /function next\([^)]*\)\s*\{\s*event\.preventDefault\(\);\s*setStep\(2\)/.test(componentSource) &&
    /step===2\?<div[\s\S]*?<dl[\s\S]*?\{kind\}[\s\S]*?\{place\}[\s\S]*?\{detail\}[\s\S]*?\{use\}[\s\S]*?onClick=\{\(\)=>setStep\(1\)\}>Editar<\/button>[\s\S]*?onClick=\{\(\)=>setStep\(3\)\}>Preparar WhatsApp<\/button>/.test(componentSource), "revisão e edição não comprovadas");
  const finalLink = /<a\b[^>]*href=\{handoffPath\}[^>]*>[\s\S]*?Abrir WhatsApp<\/a>/g;
  check((componentSource.match(finalLink) ?? []).length === 1 && /Preparar WhatsApp<\/button>[\s\S]*?<\/div><\/div>:<div[\s\S]*?href=\{handoffPath\}[\s\S]*?Abrir WhatsApp<\/a>/.test(componentSource), "clique final explícito não comprovado");
  const imports = [...handlerSource.matchAll(/(?:from\s*|import\s*\(|\bimport\s+)\s*["']([^"']+)["']/g)].map(m => m[1]);
  // Permit only the versioned contact registry and the pure formatting helper.
  const copySource = readFileSync(path.resolve(root, "src/lib/portfolio-message-frame.ts"), "utf8");
  check(imports.length === 2 && imports.includes("@/lib/portfolio-whatsapp-registry.server") &&
    imports.includes("./portfolio-message-frame") && !central.test(copySource) &&
    !/^\s*import\b/m.test(copySource) && !/\bimport\s*\(/.test(copySource) &&
    !central.test(handlerSource) && !central.test(componentSource) &&
    componentSource.includes("A 0WEB não armazena a consulta.") &&
    handlerSource.includes('status: 302') && handlerSource.includes('"Cache-Control": "no-store"'), "persistência central ou privacidade não comprovada");
  return failures;
}

export function evaluatePolicyGates({ slug, client, componentSource = "", mediaPlan, assistedContact }) {
  const failures = [];
  const contactMode = client?.contactMode;
  if (client?.funnelVariant === "assisted_contact") {
    const proof = assistedContact ?? {
      routeSource: readFileSync(path.resolve(root, "src/routes/r.whatsapp.$token.ts"), "utf8"),
      handlerSource: readFileSync(path.resolve(root, "src/lib/poda-whatsapp.server.ts"), "utf8"),
      contacts: readJson("src/config/portfolio-whatsapp.json", {}).contacts ?? {},
      evidence: readJson("docs/portfolio/enrichment/poda-arvores-curitiba.json", {}),
    };
    failures.push(...evaluateAssistedContact({ ...proof, slug, client, componentSource }));
  }
  if (contactMode === "funnelOnly") {
    if (/href\s*=\s*["'`]tel:/i.test(componentSource) || /tel:\+?\d/i.test(componentSource)) {
      failures.push("CONTACT_FUNNEL_GATE: contactMode=funnelOnly proíbe tel:");
    }
    if (/href\s*=\s*["'`](?:https?:\/\/)?(?:wa\.me|api\.whatsapp\.com)/i.test(componentSource)) {
      failures.push("CONTACT_FUNNEL_GATE: contato comercial bypassa o funil");
    }
    const provider = readJson("src/config/portfolio-hosted-form-registry.json", { forms: {} }).forms?.[client?.clientKey ?? slug];
    const verifiedHosted =
      provider?.status === "verified" &&
      provider?.provider === "jotform" &&
      provider?.consentRequired === true &&
      provider?.testSubmissionVerified === true &&
      provider?.clientKey === (client?.clientKey ?? slug) &&
      /^https:\/\/form\.jotform\.com\/\d+$/.test(provider?.url ?? "") &&
      componentSource.includes(provider.url) &&
      componentSource.includes('data-funnel-provider="jotform"');
    if (client?.funnelVariant !== "assisted_contact" && !/PortfolioCTAQuiz|FunnelCTAButton|submitPortfolioQuiz|useFunnel|renderCta/.test(componentSource) && !verifiedHosted) {
      failures.push("CONTACT_FUNNEL_GATE: mecanismo de funil ou formulário hospedado verificado não encontrado");
    }
  }

  const referenceOnly = mediaPlan?.inventory?.referenceOnlyAssets ?? [];
  for (const asset of referenceOnly) {
    if (asset?.editorialAllowed === true) continue;
    const publicPath = String(asset?.file ?? "").replace(/^public/, "");
    if (publicPath && componentSource.includes(publicPath)) {
      failures.push(`MEDIA_PURPOSE_GATE: asset ${publicPath} é EVIDENCE_ONLY/BRAND_REFERENCE e está em posição editorial`);
    }
  }

  return {
    slug,
    status: failures.length ? "FAIL" : "PASS",
    failures,
    contactMode,
  };
}

export function evaluateProjectQuality(slug, matrix, options = {}) {
  const manifests = readJson("src/config/portfolio-project-manifests.json", { projects: {} }).projects ?? {};
  const contractVersion =
    options.contractVersion ?? manifests[slug]?.contractVersion ?? matrix?.contractVersion ?? 0;
  const matrixResult = evaluateMatrix(slug, matrix, {
    contractVersion,
    truthFreshnessContract: manifests[slug]?.truthFreshnessContract,
    now: options.now,
  });
  const clients = readJson("src/config/portfolio-clients.json", []);
  const client = clients.find((item) => item.slug === slug);
  const componentSource = client?.componentFile
    ? readFileSync(path.resolve(root, client.componentFile), "utf8")
    : "";
  const mediaPlan = readJson(`docs/portfolio/media-plans/${slug}.json`, null);
  const policyResult = evaluatePolicyGates({
    slug,
    client,
    componentSource,
    mediaPlan,
  });

  // Adendo de autonomia: gates comparativos precisam do catálogo e dos pares.
  const catalogRaw = readJson("src/config/portfolio-catalog.json", []);
  const catalog = catalogRaw.projects ?? catalogRaw;
  const peers = Object.keys(manifests)
    .filter((peerSlug) => peerSlug !== slug)
    .map((peerSlug) => {
      const peerClient = clients.find((item) => item.slug === peerSlug);
      const file = peerClient?.componentFile ? path.resolve(root, peerClient.componentFile) : null;
      const source = file && existsSync(file) ? readFileSync(file, "utf8") : "";
      const skeleton = extractSkeleton(source);
      return {
        slug: peerSlug,
        skeleton,
        sectionOrder: skeleton,
        signature: manifests[peerSlug]?.structuralSignature ?? null,
        segment: manifests[peerSlug]?.structuralSignature?.segment ?? catalog.find((i) => i.slug === peerSlug)?.segment,
        lastUpdatedAt: manifests[peerSlug]?.lastUpdatedAt,
      };
    });

  const autonomyResult = evaluateAutonomy({
    slug,
    matrix: matrix ? { ...matrix, mediaPlanHeroMedia: mediaPlan?.heroMedia } : matrix,
    componentSource,
    catalogItem: catalog.find((item) => item.slug === slug),
    manifest: manifests[slug],
    peers,
    contractVersion,
  });

  const structuralResult = evaluateStructuralOriginality({
    slug,
    manifest: manifests[slug],
    sectionOrder: extractSkeleton(componentSource),
    peers,
  });

  const failures = [
    ...matrixResult.failures,
    ...policyResult.failures,
    ...autonomyResult.failures,
    ...structuralResult.failures,
  ];
  return {
    ...matrixResult,
    status: failures.length ? "FAIL" : "PASS",
    failures,
    warnings: [...matrixResult.warnings, ...autonomyResult.warnings, ...structuralResult.warnings],
    policyGates: policyResult,
    structuralOriginality: structuralResult,
  };
}


const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isCli) {
  const manifests = readJson("src/config/portfolio-project-manifests.json", { projects: {} }).projects ?? {};
  const slugs = Object.keys(manifests).filter((s) => !onlySlug || s === onlySlug);
  const results = slugs.map((slug) =>
    evaluateProjectQuality(slug, readJson(`docs/portfolio/quality-matrix/${slug}.json`, null)),
  );

  if (asJson) {
    console.log(JSON.stringify({ results }, null, 2));
  } else {
    console.log(`\n[quality-matrix] ${results.length} projeto(s) gerenciado(s)\n`);
    for (const r of results) {
      console.log(`${r.status === "PASS" ? "✅" : "⛔"} ${r.slug} — score=${r.score ?? "n/a"} technical=${r.technicalPass} editorial=${r.editorialPass}`);
      for (const f of r.failures) console.log(`     FAIL     ${f}`);
      for (const w of r.warnings) console.log(`     warning  ${w}`);
      for (const o of r.ownerRequired ?? []) console.log(`     OWNER_REQUIRED  ${o}`);
      console.log("");
    }
  }

  const failing = results.filter((r) => r.status !== "PASS");
  const enforce = process.env.PORTFOLIO_QUALITY_ENFORCE === "1";
  if (failing.length && enforce) {
    console.error(`[quality-matrix] ${failing.length} projeto(s) reprovado(s).`);
    process.exit(1);
  }
  process.exit(0);
}
