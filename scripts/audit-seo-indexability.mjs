#!/usr/bin/env node
/**
 * Auditoria de indexabilidade (robots, sitemap, canonicals, noindex/nofollow,
 * redirects e schema) com snapshot comparável antes/depois do build.
 *
 * Uso:
 *   node scripts/audit-seo-indexability.mjs --label=before [baseUrl]
 *   node scripts/audit-seo-indexability.mjs --label=after  [baseUrl]
 *
 * Saídas:
 *   seo-reports/indexability-<label>.json
 *   seo-reports/indexability-diff.md   (quando existem before e after)
 *
 * Este script NÃO inventa dados: tudo é observado por HTTP na URL informada.
 */
import fs from "node:fs";
import path from "node:path";
import { classifyIndexabilityDelta } from "./indexability-diff-policy.mjs";
import draftPolicy from "./lib/portfolio-draft-policy.cjs";
const { isUnpublishedDraftPortfolio } = draftPolicy;
import { classifySitemapInventoryDelta } from "./sitemap-inventory-diff-policy.mjs";
import { resolveSitemapChildFetchUrl } from "./sitemap-audit-origin.mjs";

const args = process.argv.slice(2);
const label = (args.find((a) => a.startsWith("--label=")) || "--label=after").split("=")[1];
const BASE = (args.find((a) => !a.startsWith("--")) || process.env.BASE_URL || "http://localhost:8080").replace(/\/$/, "");
const DIR = "seo-reports";
const OUT = path.join(DIR, `indexability-${label}.json`);

const clients = JSON.parse(fs.readFileSync("src/config/portfolio-clients.json", "utf8"));
// Allowlist explícita: rota de resumo legado de privacidade permanece acessível,
// mas não deve ser indexada nem anunciada no sitemap após a consolidação LGPD.
const INTENTIONAL_NOINDEX_ROUTES = new Set(["/privacidade"]);
const routes = ["/", "/portfolio", "/servicos", "/blog", ...clients.map((c) => `/portfolio/${c.slug}`), ...INTENTIONAL_NOINDEX_ROUTES];

const meta = (html, attr, value) => {
  const re = new RegExp(`<meta[^>]+${attr}=["']${value}["'][^>]*content=["']([^"']*)["']`, "i");
  const alt = new RegExp(`<meta[^>]+content=["']([^"']*)["'][^>]*${attr}=["']${value}["']`, "i");
  return (html.match(re) || html.match(alt) || [])[1] ?? null;
};

const canonicalOf = (html) => {
  const tag = (html.match(/<link[^>]+rel=["']canonical["'][^>]*>/i) || [])[0];
  return tag ? (tag.match(/href=["']([^"']+)["']/i) || [])[1] ?? null : null;
};

const schemasOf = (html) => {
  const out = [];
  for (const block of html.match(/<script[^>]+application\/ld\+json[^>]*>([\s\S]*?)<\/script>/gi) || []) {
    const json = block.replace(/^[\s\S]*?>/, "").replace(/<\/script>$/i, "");
    try {
      const parsed = JSON.parse(json);
      for (const node of Array.isArray(parsed) ? parsed : [parsed]) {
        const type = node?.["@type"];
        if (Array.isArray(type)) out.push(...type);
        else if (type) out.push(type);
        for (const g of node?.["@graph"] ?? []) if (g?.["@type"]) out.push(g["@type"]);
      }
    } catch {
      out.push("__invalid_json_ld__");
    }
  }
  return [...new Set(out)].sort();
};

const REDIRECT_STATUSES = new Set([301, 302, 303, 307, 308]);

async function fetchWithRedirectEvidence(url) {
  let currentUrl = url;
  let redirectStatus = null;
  let response;
  for (let hop = 0; hop < 6; hop++) {
    response = await fetch(currentUrl, { redirect: "manual" });
    if (!REDIRECT_STATUSES.has(response.status)) break;
    if (redirectStatus === null) redirectStatus = response.status;
    const location = response.headers.get("location");
    if (!location) break;
    const nextUrl = new URL(location, currentUrl);
    const baseOrigin = new URL(BASE).origin;
    if (nextUrl.origin !== baseOrigin && nextUrl.origin !== "https://0web.com.br") {
      throw new Error("redirect para host externo/não canônico");
    }
    currentUrl = nextUrl.origin === "https://0web.com.br" && baseOrigin !== nextUrl.origin
      ? `${baseOrigin}${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`
      : nextUrl.toString();
    if (hop === 5) throw new Error("redirect excedeu seis saltos");
  }
  return { response, finalUrl: currentUrl, redirectStatus };
}

async function auditRoute(route) {
  const entry = { route, status: null, redirectStatus: null, redirectedTo: null, canonical: null, robots: null, robotsHeader: null, noindex: false, nofollow: false, schemas: [], problems: [] };
  try {
    const { response: res, finalUrl, redirectStatus } = await fetchWithRedirectEvidence(`${BASE}${route}`);
    entry.status = res.status;
    entry.redirectStatus = redirectStatus;
    const finalPath = new URL(finalUrl).pathname;
    if (finalPath.replace(/\/$/, "") !== route.replace(/\/$/, "")) entry.redirectedTo = finalPath;
    const html = await res.text();
    entry.canonical = canonicalOf(html);
    entry.robots = meta(html, "name", "robots");
    entry.robotsHeader = res.headers.get("x-robots-tag");
    entry.noindex = /noindex/i.test(entry.robots ?? "") || /noindex/i.test(entry.robotsHeader ?? "");
    entry.nofollow = /nofollow/i.test(entry.robots ?? "") || /nofollow/i.test(entry.robotsHeader ?? "");
    entry.schemas = schemasOf(html);
    if (res.status !== 200) entry.problems.push(`status ${res.status}`);
    if (!entry.canonical) entry.problems.push("sem canonical");
    if (entry.noindex) entry.problems.push("noindex");
    if (entry.schemas.includes("__invalid_json_ld__")) entry.problems.push("JSON-LD inválido");
  } catch (error) {
    entry.problems.push(`erro: ${error.message}`);
  }
  return entry;
}

const EDITORIAL_RETIREMENT_PATH = /^\/(?:blog(?:\/|$)|blog-skyscraper(?:\/|$))/;

async function verifyEditorialRetirement(pathKey) {
  const sourceUrl = new URL(pathKey, "https://0web.com.br");
  const sourcePath = sourceUrl.pathname || "/";
  if (sourcePath === "/rss.xml") {
    const response = await fetch(`${BASE}${sourcePath}`, { redirect: "manual" });
    return response.status === 410
      ? { kind: "gone", source: pathKey, status: 410 }
      : { kind: "error", source: pathKey, reason: `RSS deveria responder 410; respondeu ${response.status}` };
  }
  if (!EDITORIAL_RETIREMENT_PATH.test(sourcePath)) return null;

  const probe = new URL(`${BASE}${sourcePath}`);
  for (const [key, value] of sourceUrl.searchParams) probe.searchParams.append(key, value);
  probe.searchParams.set("__indexability_audit", "r2");
  const response = await fetch(probe, { redirect: "manual" });
  if (response.status !== 301) {
    return { kind: "error", source: pathKey, reason: `esperado HTTP 301; recebido ${response.status}` };
  }
  const location = response.headers.get("location");
  if (!location) return { kind: "error", source: pathKey, reason: "HTTP 301 sem Location" };

  const target = new URL(location, probe);
  const baseOrigin = new URL(BASE).origin;
  if (target.origin !== baseOrigin && target.origin !== "https://0web.com.br") {
    return { kind: "error", source: pathKey, reason: "redirect para host externo/não canônico" };
  }
  const targetPath = target.pathname.replace(/\/$/, "") || "/";
  if (targetPath !== "/servicos" && !targetPath.startsWith("/servicos/")) {
    return { kind: "error", source: pathKey, reason: `destino fora do catálogo de serviços: ${targetPath}` };
  }
  if (target.searchParams.get("__indexability_audit") !== "r2") {
    return { kind: "error", source: pathKey, reason: "query string não preservada no redirect" };
  }

  // Mesmo quando Location usa o host canônico absoluto, consultar o caminho
  // no preview sob auditoria — nunca validar acidentalmente a produção antiga.
  const previewTarget = new URL(`${target.pathname}${target.search}`, BASE);
  const { response: finalResponse, finalUrl } = await fetchWithRedirectEvidence(previewTarget.toString());
  if (finalResponse.status !== 200 || finalUrl !== previewTarget.toString()) {
    return { kind: "error", source: pathKey, reason: `destino ${targetPath} respondeu HTTP ${finalResponse.status} em ${finalUrl}` };
  }
  const finalPath = new URL(finalUrl).pathname.replace(/\/$/, "") || "/";
  const finalHtml = await finalResponse.text();
  const canonical = canonicalOf(finalHtml);
  const destinationRobots = meta(finalHtml, "name", "robots") ?? "";
  const destinationRobotsHeader = finalResponse.headers.get("x-robots-tag") ?? "";
  if (/noindex|nofollow/i.test(destinationRobots) || /noindex|nofollow/i.test(destinationRobotsHeader)) {
    return { kind: "error", source: pathKey, reason: `destino não indexável (robots=${destinationRobots || "—"}; X-Robots-Tag=${destinationRobotsHeader || "—"})` };
  }
  if (finalPath !== targetPath || canonical !== `https://0web.com.br${finalPath}`) {
    return { kind: "error", source: pathKey, reason: `destino não canônico: ${finalPath} / ${canonical ?? "sem canonical"}` };
  }
  return { kind: "redirect", source: pathKey, target: finalPath, status: 301 };
}

async function mapLimit(items, limit, mapper) {
  const output = new Array(items.length);
  let cursor = 0;
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (cursor < items.length) {
      const index = cursor++;
      output[index] = await mapper(items[index]);
    }
  }));
  return output;
}

async function auditRobots() {
  const out = { status: null, disallow: [], sitemaps: [], problems: [] };
  try {
    const res = await fetch(`${BASE}/robots.txt`);
    out.status = res.status;
    const text = await res.text();
    out.disallow = [...text.matchAll(/^\s*Disallow:\s*(\S+)/gim)].map((m) => m[1]);
    out.sitemaps = [...text.matchAll(/^\s*Sitemap:\s*(\S+)/gim)].map((m) => m[1]);
    if (out.disallow.includes("/")) out.problems.push("Disallow: / bloqueia o site inteiro");
    if (!out.sitemaps.length) out.problems.push("robots.txt sem Sitemap:");
  } catch (error) {
    out.problems.push(`erro: ${error.message}`);
  }
  return out;
}

async function auditSitemap() {
  const out = { status: null, urls: [], children: [], childFetches: [], problems: [] };
  try {
    const res = await fetch(`${BASE}/sitemap.xml`);
    out.status = res.status;
    if (!res.ok) out.problems.push(`sitemap.xml respondeu HTTP ${res.status}`);
    const xml = await res.text();
    const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim());
    if (/<sitemapindex/i.test(xml)) {
      out.children = locs;
      for (const child of locs) {
        let sourceUrl = null;
        try {
          // O index anuncia 0web.com.br, mas o teste deve consultar o
          // PREVIEW sob auditoria, não URLs remotas da produção antiga.
          sourceUrl = resolveSitemapChildFetchUrl(child, BASE);
          const sub = await fetch(sourceUrl);
          out.childFetches.push({ canonical: child, fetchedFrom: sourceUrl, status: sub.status });
          if (!sub.ok) throw new Error(`HTTP ${sub.status}`);
          const subXml = await sub.text();
          if (!/<urlset\b/i.test(subXml)) throw new Error("resposta não contém urlset XML");
          out.urls.push(...[...subXml.matchAll(/<loc>([^<]+)<\/loc>/gi)].map((m) => m[1].trim()));
        } catch (error) {
          out.problems.push(`sitemap filho falhou (${child} em ${sourceUrl ?? "origem recusada"}): ${error.message}`);
        }
      }
    } else {
      out.urls = locs;
    }
    const dupes = out.urls.filter((u, i) => out.urls.indexOf(u) !== i);
    if (dupes.length) out.problems.push(`URLs duplicadas no sitemap: ${[...new Set(dupes)].length}`);
    if (!out.urls.length) out.problems.push("sitemap sem URLs");
  } catch (error) {
    out.problems.push(`erro: ${error.message}`);
  }
  return out;
}

const snapshot = {
  label,
  base: BASE,
  generatedAt: new Date().toISOString(),
  commit: process.env.GITHUB_SHA ?? null,
  robots: await auditRobots(),
  sitemap: await auditSitemap(),
  routes: [],
};
for (const route of routes) snapshot.routes.push(await auditRoute(route));

// Rotas públicas ausentes do sitemap.
const sitemapPaths = new Set(snapshot.sitemap.urls.map((u) => {
  try { return new URL(u).pathname.replace(/\/$/, "") || "/"; } catch { return u; }
}));
for (const route of snapshot.routes) {
  if (route.noindex || route.status !== 200) continue;
  const key = route.route.replace(/\/$/, "") || "/";
  if (!sitemapPaths.has(key)) route.problems.push("ausente do sitemap");
}

fs.mkdirSync(DIR, { recursive: true });
fs.writeFileSync(OUT, `${JSON.stringify(snapshot, null, 2)}\n`);

const totalProblems =
  snapshot.robots.problems.length +
  snapshot.sitemap.problems.length +
  snapshot.routes.reduce((n, r) => n + r.problems.length, 0);
console.log(`[indexability:${label}] ${snapshot.routes.length} rota(s), ${snapshot.sitemap.urls.length} URL(s) no sitemap, ${totalProblems} problema(s)`);
console.log(`[indexability:${label}] snapshot → ${OUT}`);

// ---------- diff antes/depois ----------
const beforePath = path.join(DIR, "indexability-before.json");
const afterPath = path.join(DIR, "indexability-after.json");
if (fs.existsSync(beforePath) && fs.existsSync(afterPath)) {
  const before = JSON.parse(fs.readFileSync(beforePath, "utf8"));
  const after = JSON.parse(fs.readFileSync(afterPath, "utf8"));
  const byRoute = (snap) => Object.fromEntries(snap.routes.map((r) => [r.route, r]));
  const b = byRoute(before);
  const a = byRoute(after);
  const catalog = [
    ...JSON.parse(fs.readFileSync("src/config/portfolio-catalog.json", "utf8")),
    ...JSON.parse(fs.readFileSync("src/config/portfolio-catalog-standalone.json", "utf8")),
  ];
  const draftRoutes = new Set(catalog
    .filter(isUnpublishedDraftPortfolio)
    .map((item) => `/portfolio/${item.slug}`));
  const inventoryPaths = (snapshot) => new Set(snapshot.sitemap.urls.map((url) => {
    try { return new URL(url).pathname.replace(/\/$/, "") || "/"; } catch { return url; }
  }));
  const beforeInventory = inventoryPaths(before);
  const afterInventory = inventoryPaths(after);
  const lines = [
    "# Auditoria de indexabilidade — antes vs. depois",
    "",
    `- Antes: \`${before.base}\` · ${before.generatedAt}`,
    `- Depois: \`${after.base}\` · ${after.generatedAt}`,
    `- Sitemap: ${before.sitemap.urls.length} → ${after.sitemap.urls.length} URL(s)`,
    `- robots.txt Disallow: ${before.robots.disallow.length} → ${after.robots.disallow.length}`,
    "",
    "| Rota | Status | Canonical | robots | Schemas | Regressão dura | Observação |",
    "| --- | --- | --- | --- | --- | --- | --- |",
  ];
  let regressions = 0;
  for (const route of [...new Set([...Object.keys(b), ...Object.keys(a)])].sort()) {
    const x = b[route];
    const y = a[route];
    const chg = (from, to) => (String(from ?? "—") === String(to ?? "—") ? String(to ?? "—") : `${from ?? "—"} → **${to ?? "—"}**`);
    const expectedUnpublishedDraft = draftRoutes.has(route)
      && !beforeInventory.has(route) && !afterInventory.has(route);
    const redirectTarget = y?.redirectedTo?.replace(/\/$/, "") || y?.redirectedTo;
    const delta = classifyIndexabilityDelta(x, y, {
      expectedUnpublishedDraft,
      newDraft: expectedUnpublishedDraft,
      beforeInSitemap: beforeInventory.has(route),
      afterInSitemap: afterInventory.has(route),
      redirectTargetInSitemap: Boolean(redirectTarget && afterInventory.has(redirectTarget)),
      allowIntentionalNoindex: INTENTIONAL_NOINDEX_ROUTES.has(route),
    });
    if (delta.hard) regressions++;
    const observation =
      delta.reason?.startsWith("redirect 301 verificado")
        ? delta.reason
        : delta.schemaDelta < 0
          ? `schema ${-delta.schemaDelta} menor no preview (não bloqueante; ambiente pode ter override runtime)`
          : delta.reason || "—";
    lines.push(
      `| \`${route}\` | ${chg(x?.status, y?.status)} | ${chg(x?.canonical, y?.canonical)} | ${chg(x?.robots, y?.robots)} | ${chg(x?.schemas.length, y?.schemas.length)} | ${delta.hard ? "⚠️ sim" : "não"} | ${observation} |`,
    );
  }
  // Comparar toda a malha XML além dos 100 HTMLs inspecionados.
  // Páginas locais/categorias sem backend entram como pendência explícita;
  // remoção de portfólio/URL estática ou host temporário bloqueia o gate.
  const disappearedPaths = [...beforeInventory].filter((p) => !afterInventory.has(p)).sort();
  const legacyEditorialPaths = disappearedPaths.filter((p) => {
    const pathname = new URL(p, "https://0web.com.br").pathname.replace(/\/$/, "") || "/";
    return pathname === "/rss.xml" || EDITORIAL_RETIREMENT_PATH.test(pathname);
  });
  const retirementResults = await mapLimit(legacyEditorialPaths, 8, verifyEditorialRetirement);
  const verifiedRedirects = retirementResults
    .filter((item) => item?.kind === "redirect")
    .map(({ source, target }) => ({ source, target }));
  const verifiedGone = retirementResults
    .filter((item) => item?.kind === "gone")
    .map(({ source }) => source);
  const retirementErrors = retirementResults
    .filter((item) => item?.kind === "error")
    .map((item) => `${item.source}: ${item.reason}`);
  const intentionalNoindexRoutes = after.routes
    .filter((route) => INTENTIONAL_NOINDEX_ROUTES.has(route.route)
      && route.status === 200 && route.noindex === true && route.nofollow === false)
    .map((route) => route.route);
  const sitemapDelta = classifySitemapInventoryDelta(before.sitemap.urls, after.sitemap.urls, {
    verifiedRedirects,
    verifiedGone,
    intentionalNoindexRoutes,
  });
  const childErrors = after.sitemap.problems ?? [];
  const deltaPath = path.join(DIR, "indexability-sitemap-diff.json");
  fs.writeFileSync(deltaPath, JSON.stringify({
    generatedAt: new Date().toISOString(),
    beforeBase: before.base,
    afterBase: after.base,
    ...sitemapDelta,
    verifiedEditorialRetirements: retirementResults.filter((item) => item?.kind === "redirect" || item?.kind === "gone"),
    retirementErrors,
    childErrors,
  }, null, 2) + "\n");

  lines.push(
    "",
    "## Malha XML — publicações por ambiente",
    "",
    "| Evidência | Domínio público / antes | Preview / depois |",
    "| --- | ---: | ---: |",
    "| Entradas de sitemap | " + sitemapDelta.beforeCount + " | " + sitemapDelta.afterCount + " |",
    "| Capitais dinâmicas sem confirmação no preview | — | " + sitemapDelta.dynamicLocal.length + " |",
    "| Categorias dinâmicas sem confirmação no preview | — | " + sitemapDelta.dynamicCategories.length + " |",
    "| URLs estáticas/portfólios desaparecidos | — | " + sitemapDelta.missingProtected.length + " |",
    "| URLs editoriais aposentadas com redirect/410 comprovado | — | " + (verifiedRedirects.length + verifiedGone.length) + " |",
    "| URLs intencionalmente noindex retiradas do sitemap | — | " + sitemapDelta.resolvedNoindex.length + " |",
    "| Hosts não canônicos / duplicatas no preview | — | " +
      (sitemapDelta.nonCanonical.length + sitemapDelta.duplicatePaths.length) + " |",
    "",
    "**Atenção:** diferenças dinâmicas não comprovam despublicação no site público",
    "nem autorização para habilitar indexação sem fonte de publicação.",
    "",
  );
  if (sitemapDelta.warnings.length) {
    lines.push("### Publicações dinâmicas a verificar", "", ...sitemapDelta.warnings.map((w) => "- " + w), "");
  }
  if (retirementErrors.length) {
    lines.push("### Redirecionamentos editoriais não comprovados", "", ...retirementErrors.map((p) => "- " + p), "");
  }
  if (sitemapDelta.hardProblems.length || childErrors.length || retirementErrors.length) {
    lines.push("### Regressões bloqueantes de sitemap", "",
      ...[...sitemapDelta.hardProblems, ...retirementErrors, ...childErrors].map((p) => "- " + p), "");
  }
  regressions += sitemapDelta.hardProblems.length + childErrors.length;
  console.log("[sitemap-inventory] antes " + sitemapDelta.beforeCount +
    " · depois " + sitemapDelta.afterCount +
    " · dinamicas sem prova " + sitemapDelta.warnings.length +
    " · redirects editoriais comprovados " + (verifiedRedirects.length + verifiedGone.length) +
    " · redirects editoriais não comprovados " + retirementErrors.length +
    " · regressões duras " + (sitemapDelta.hardProblems.length + childErrors.length));
  console.log("[sitemap-inventory] detalhes → " + deltaPath);
  lines.push("", regressions ? `**${regressions} regressão(ões) duras detectada(s).**` : "Nenhuma regressão dura de indexabilidade detectada.");
  const diffPath = path.join(DIR, "indexability-diff.md");
  fs.writeFileSync(diffPath, `${lines.join("\n")}\n`);
  console.log(`[indexability] diff → ${diffPath} (${regressions} regressão(ões))`);
  if (regressions && process.env.INDEXABILITY_STRICT === "1") process.exit(1);
}
