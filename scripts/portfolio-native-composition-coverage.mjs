/**
 * Native route coverage. A draft commercial state may still be publicly live
 * and indexable. Never use commercial status as a proxy for public presence.
 */
import { resolve } from "node:path";
import { existsSync } from "node:fs";
import { COMPOSITION_CONTRACT_V2, evaluateProjectUniqueness } from "./portfolio-project-uniqueness.mjs";

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function publicIndexable(record) {
  if (!record || record.live === false || record.indexable === false) return false;
  return record.status === "published" || (record.live === true && record.indexable === true);
}

export function nativePublicCandidates(before, after) {
  if (!Array.isArray(before) || !Array.isArray(after)) throw Error("catálogo nativo precisa ser array");
  function index(rows) {
    const result = new Map();
    for (const row of rows) {
      if (!SLUG.test(row?.slug ?? "") || result.has(row.slug))
        throw Error("slug inválido ou duplicado no catálogo nativo: " + row?.slug);
      result.set(row.slug, row);
    }
    return result;
  }
  const old = index(before);
  return [...index(after).values()].filter(p => publicIndexable(p) && !publicIndexable(old.get(p.slug)))
    .map(p => p.slug).sort();
}

export function compositionCoverage(standard, native, manifests) {
  const projects = manifests?.projects ?? {};
  const rows = new Map();
  for (const item of [...standard, ...native].filter(publicIndexable)) {
    const project = projects[item.slug];
    const contract = project?.compositionFingerprint ? project : item;
    const governed = Number(contract?.compositionContract ?? 0) >= 1 &&
      Boolean(contract?.compositionFingerprint);
    rows.set(item.slug, { slug: item.slug, covered: governed, source: project?.compositionFingerprint ? "manifest" : "native", status: governed ? "GOVERNED" : project ? "LEGACY_MANIFEST" : "UNCOVERED" });
  }
  return [...rows.values()].sort((a,b) => a.slug.localeCompare(b.slug));
}

export function validateNewNativeComposition(slug, catalog, manifests, hasFile = existsSync) {
  const errors = [];
  const item = catalog.find(p => p.slug === slug);
  if (!item || !publicIndexable(item)) return ["site nativo público não localizado"];
  if (!hasFile(resolve("src/routes/portfolio." + slug + ".tsx"))) errors.push("rota nativa autoral ausente");
  if (typeof item.clientKey !== "string" || !item.clientKey.trim()) errors.push("clientKey nativo ausente");
  if (!item.title || String(item.summary ?? "").trim().length < 80) errors.push("título/resumo factual individual ausente");
  if (!hasFile(resolve("docs/portfolio/briefs/" + slug + ".md"))) errors.push("brief criativo individual ausente");
  const native = item;
  if (Number(native.compositionContract ?? 0) < COMPOSITION_CONTRACT_V2)
    errors.push("contrato de composição v2 ausente no registro nativo");
  const peers = [
    ...Object.values(manifests?.projects ?? {}).map(p => ({slug:p.slug,fingerprint:p.compositionFingerprint})),
    ...catalog.map(p => ({slug:p.slug,fingerprint:p.compositionFingerprint})),
  ];
  const evaluation = evaluateProjectUniqueness({
    slug, compositionContract:native.compositionContract ?? COMPOSITION_CONTRACT_V2,
    fingerprint:native.compositionFingerprint, perceptualReview:native.perceptualReview,
    contentFacts:native.contentFacts,
  }, peers);
  if (evaluation.status !== "PASS") errors.push("PROJECT_UNIQUENESS_GATE: " + evaluation.details.join(" | "));
  for (const viewport of ["390","768","1440"]) {
    const image = native?.perceptualReview?.screenshots?.[viewport];
    if (typeof image !== "string" || image !== "docs/portfolio/qa/" + slug + "/" + viewport + ".png" || !hasFile(resolve(image)))
      errors.push("evidência visual versionada ausente: " + viewport);
  }
  return errors;
}
