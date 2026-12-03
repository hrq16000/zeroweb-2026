#!/usr/bin/env node
/**
 * Auditoria pública de indexabilidade de todos os clientes em /portfolio/:slug.
 *
 * Fonte de verdade: src/config/portfolio-clients.json.
 * Verifica status HTTP, canonical própria, robots, metadados sociais, ícone,
 * JSON-LD e presença no sitemap de portfólio. Gera relatório versionável em
 * seo-reports/portfolio-indexability-latest.json.
 *
 * Uso:
 *   node scripts/audit-portfolio-indexability.mjs [fetchBaseUrl] [canonicalBaseUrl]
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { selectPortfolioRuntimeAuditTargets } from "./lib/portfolio-runtime-audit-targets.mjs";

const FETCH_BASE = (process.argv[2] || "https://0web.com.br").replace(/\/$/, "");
const CANONICAL_BASE = (process.argv[3] || "https://0web.com.br").replace(/\/$/, "");
const CONCURRENCY = 5;
const USER_AGENT = "0web-portfolio-indexability-audit/1.0";
const REQUESTED_SLUG = process.argv[4] || process.env.PORTFOLIO_AUDIT_SLUG || "";

const clients = JSON.parse(await readFile("src/config/portfolio-clients.json", "utf8"));
const manifests = JSON.parse(await readFile("src/config/portfolio-project-manifests.json", "utf8")).projects ?? {};
const catalog = JSON.parse(await readFile("src/config/portfolio-catalog.json", "utf8"));
const publicDemo = (item) => item?.status === "draft" && item?.live === true && item?.indexable === true;
const publicDemoSlugs = new Set(catalog.filter(publicDemo).map((item) => item.slug));
const draftV4Slugs = new Set(
  Object.entries(manifests)
    .filter(([slug, m]) => Number(m?.contractVersion ?? 0) >= 4 && m?.stage !== "published" && !publicDemoSlugs.has(slug))
    .map(([slug]) => slug),
);
// Novo projeto em draft nao pode ser tratado como URL publicada no monitor
// HTTP; mesmo assim, seu eventual vazamento no sitemap ainda e falha P0.
const auditedClients = [...new Map([...clients, ...catalog.filter(publicDemo)].map((client) => [client.slug, client])).values()]
  .filter((client) => !draftV4Slugs.has(client.slug));

function decodeEntities(value = "") {
  return value
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");
}

function attribute(tag, name) {
  return decodeEntities(tag.match(new RegExp(`${name}=["']([^"']+)["']`, "i"))?.[1] ?? "");
}

function findMeta(html, attributeName, attributeValue) {
  const tags = html.match(/<meta\b[^>]*>/gi) ?? [];
  const tag = tags.find((candidate) => attribute(candidate, attributeName) === attributeValue);
  return tag ? attribute(tag, "content") : "";
}

function findLink(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  const tag = tags.find((candidate) => attribute(candidate, "rel").split(/\s+/).includes(rel));
  return tag ? attribute(tag, "href") : "";
}

function findLinks(html, rel) {
  const tags = html.match(/<link\b[^>]*>/gi) ?? [];
  return tags
    .filter((candidate) => attribute(candidate, "rel").split(/\s+/).includes(rel))
    .map((candidate) => attribute(candidate, "href"))
    .filter(Boolean);
}

function extractSitemapUrls(xml) {
  return new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((match) => decodeEntities(match[1].trim()).replace(/\/$/, "")));
}

function hasValidJsonLd(html) {
  const blocks = [...html.matchAll(/<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
  if (!blocks.length) return false;
  return blocks.some(([, raw]) => {
    try {
      const parsed = JSON.parse(decodeEntities(raw.trim()));
      return Boolean(parsed && (parsed["@context"] || parsed["@type"] || parsed["@graph"]));
    } catch {
      return false;
    }
  });
}

async function fetchText(url) {
  const response = await fetch(url, {
    redirect: "follow",
    headers: { "user-agent": USER_AGENT, accept: "text/html,application/xml,text/plain" },
  });
  return { response, body: await response.text() };
}

async function auditClient(client, sitemapUrls) {
  const path = client.path ?? `/portfolio/${client.slug}`;
  const url = `${FETCH_BASE}${path}`;
  const expectedCanonical = `${CANONICAL_BASE}${path}`;
  const expectedFetchUrl = url.replace(/\/$/, "");
  const failures = [];
  const warnings = [];

  try {
    const { response, body } = await fetchText(url);
    const canonical = findLink(body, "canonical").replace(/\/$/, "");
    const robots = findMeta(body, "name", "robots").toLowerCase();
    const title = decodeEntities(body.match(/<title>([\s\S]*?)<\/title>/i)?.[1]?.trim() ?? "");
    const description = findMeta(body, "name", "description");
    const ogTitle = findMeta(body, "property", "og:title");
    const ogDescription = findMeta(body, "property", "og:description");
    const ogUrl = findMeta(body, "property", "og:url").replace(/\/$/, "");
    const ogImage = findMeta(body, "property", "og:image");
    const icons = findLinks(body, "icon");
    const globalIcons = new Set(["/favicon.ico", "/favicon.svg", "/favicon-32.png", "/favicon-192.png"]);
    const icon = [...icons].reverse().find((candidate) => !globalIcons.has(candidate)) ?? "";
    const schema = hasValidJsonLd(body);

    if (response.status !== 200) failures.push(`HTTP ${response.status}`);
    if (response.url.replace(/\/$/, "") !== expectedFetchUrl) failures.push(`redirecionou para ${response.url}`);
    if (canonical !== expectedCanonical) failures.push(`canonical inválida: ${canonical || "ausente"}`);
    if (!robots || robots.includes("noindex")) failures.push(`robots inválido: ${robots || "ausente"}`);
    if (!title) failures.push("title ausente");
    if (!description) failures.push("description ausente");
    if (!ogTitle || !ogDescription || !ogUrl || !ogImage) failures.push("Open Graph incompleto");
    if (ogUrl && ogUrl !== expectedCanonical) failures.push(`og:url inválida: ${ogUrl}`);
    if (ogImage && !/^https:\/\//.test(ogImage)) failures.push(`og:image não absoluta: ${ogImage}`);
    if (!icon) failures.push("ícone próprio ausente (somente ícones globais encontrados)");
    if (/Portfólio 0WEB/i.test(title) && !publicDemoSlugs.has(client.slug) && !client.editorial) failures.push("title herdou a marca 0WEB");
    if (!schema) failures.push("JSON-LD ausente ou inválido");
    if (!sitemapUrls.has(expectedCanonical)) failures.push("ausente do sitemap-portfolio.xml");
    if (title.length > 65) warnings.push(`title longo (${title.length})`);
    if (description.length > 165) warnings.push(`description longa (${description.length})`);

    return {
      slug: client.slug,
      url,
      status: response.status,
      title,
      canonical,
      robots,
      ogImage,
      icon,
      schema,
      sitemap: sitemapUrls.has(expectedCanonical),
      failures,
      warnings,
    };
  } catch (error) {
    failures.push(error instanceof Error ? error.message : String(error));
    return { slug: client.slug, url, status: 0, failures, warnings };
  }
}

async function mapWithConcurrency(items, limit, mapper) {
  const results = new Array(items.length);
  let cursor = 0;
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, async () => {
      while (cursor < items.length) {
        const index = cursor++;
        results[index] = await mapper(items[index]);
      }
    }),
  );
  return results;
}

const sitemapUrl = `${FETCH_BASE}/sitemap-portfolio.xml`;
const { response: sitemapResponse, body: sitemapXml } = await fetchText(sitemapUrl);
if (!sitemapResponse.ok) throw new Error(`${sitemapUrl} retornou HTTP ${sitemapResponse.status}`);
const sitemapUrls = extractSitemapUrls(sitemapXml);
const prefix = `${CANONICAL_BASE}/portfolio/`;
const sitemapClientSlugs = [...sitemapUrls]
  .filter((url) => url.startsWith(prefix))
  .map((url) => url.slice(prefix.length))
  .filter((slug) => /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug));
const leakedUnpublishedV4 = sitemapClientSlugs.filter((slug) => draftV4Slugs.has(slug)).sort();
const versionedSlugs = new Set(clients.map((client) => client.slug));
const runtimeTargets = selectPortfolioRuntimeAuditTargets({
  sitemapSlugs: sitemapClientSlugs,
  versionedSlugs,
  requestedSlug: REQUESTED_SLUG,
});
const alreadyAudited = new Set(auditedClients.map((client) => client.slug));
const auditTargets = [
  ...auditedClients,
  ...(REQUESTED_SLUG ? [] : [{ slug: "leticia-reiche", path: "/portfolio-preview/leticia-reiche", editorial: true }]),
  ...[...runtimeTargets.runtimeSlugs, ...runtimeTargets.requestedExtraSlugs]
    .filter((slug) => !alreadyAudited.has(slug))
    .map((slug) => ({ slug })),
];
// A targeted versioned draft is also inspected: absence from the public
// sitemap must report failure, rather than claiming it was published.
if (runtimeTargets.requestedSlug && !auditTargets.some((client) => client.slug === runtimeTargets.requestedSlug)) {
  auditTargets.push({ slug: runtimeTargets.requestedSlug });
}
const rows = await mapWithConcurrency(auditTargets, CONCURRENCY, (client) => auditClient(client, sitemapUrls));

const failures = rows.flatMap((row) => row.failures.map((failure) => `${row.slug}: ${failure}`));
for (const slug of leakedUnpublishedV4) failures.push(`${slug}: v4 nao publicado apareceu no sitemap`);
if (runtimeTargets.requestedMissingSitemap) {
  failures.push(`${runtimeTargets.requestedMissingSitemap}: URL solicitada ausente do sitemap-portfolio.xml`);
}
const warnings = rows.flatMap((row) => row.warnings.map((warning) => `${row.slug}: ${warning}`));
const report = {
  generatedAt: new Date().toISOString(),
  fetchBaseUrl: FETCH_BASE,
  canonicalBaseUrl: CANONICAL_BASE,
  sitemapUrl,
  skippedDraftV4: [...draftV4Slugs].sort(),
  sitemapClientSlugs,
  leakedUnpublishedV4,
  runtimeDiscoveredSlugs: runtimeTargets.runtimeSlugs,
  requestedSlug: runtimeTargets.requestedSlug,
  requestedMissingSitemap: runtimeTargets.requestedMissingSitemap,
  total: rows.length,
  passed: rows.filter((row) => row.failures.length === 0).length,
  failed: rows.filter((row) => row.failures.length > 0).length,
  warningCount: warnings.length,
  rows,
};

await mkdir("seo-reports", { recursive: true });
await writeFile("seo-reports/portfolio-indexability-latest.json", `${JSON.stringify(report, null, 2)}\n`);

for (const row of rows) {
  console.log(`${row.failures.length ? "[FAIL]" : "[ok]  "} /portfolio/${row.slug}${row.warnings.length ? ` · ${row.warnings.join("; ")}` : ""}`);
}
console.log(`\n[portfolio-indexability] ${report.passed}/${report.total} aprovados · ${warnings.length} aviso(s)`);
console.log("[portfolio-indexability] relatório → seo-reports/portfolio-indexability-latest.json");
console.log(`[portfolio-indexability] novos v4 ainda em rascunho: ${draftV4Slugs.size} (fora da auditoria HTTP); vazamentos sitemap: ${leakedUnpublishedV4.length}`);
console.log(`[portfolio-indexability] URLs runtime não versionadas descobertas e auditadas: ${runtimeTargets.runtimeSlugs.length}`);
if (runtimeTargets.requestedSlug) console.log(`[portfolio-indexability] verificação direcionada: /portfolio/${runtimeTargets.requestedSlug}`);

if (failures.length) {
  console.error("\nFalhas:");
  for (const failure of failures) console.error(` - ${failure}`);
  process.exit(1);
}
