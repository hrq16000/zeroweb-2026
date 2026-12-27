import { alarmamSitemap } from "@/components/alarmam/project.server";
import portfolioCatalog from "@/config/portfolio-catalog.json";
import { PORTFOLIO_PROTOTYPES } from "@/lib/portfolio-site-registry";
import type { SitemapEntry } from "@/lib/sitemap-utils";
import { isPublicPortfolioCatalogItem, isPublicPortfolioDemo } from "@/lib/portfolio-public-catalog";

/**
 * Fonte única das URLs de clientes que podem entrar no sitemap de portfólio.
 *
 * O catálogo separa aprovação comercial de descoberta editorial. Demonstrações
 * explicitamente live=true, indexable=true permanecem descobríveis enquanto o
 * funil está em draft. Overrides comerciais não despublicam a demonstração
 * versionada; projetos gerenciados/privados mantêm o gate de publicação.
 */
export type PortfolioSitemapOverride = {
  slug: string;
  published: boolean;
  updated_at?: string | null;
  /** "managed" = projeto criado pelo painel, sem entrada no catálogo versionado. */
  project_kind?: string | null;
  reference_visible?: boolean | null;
};

type CatalogItem = {
  slug: string;
  status?: string;
  live?: boolean;
  indexable?: boolean;
  referenceVisible?: boolean;
};

/**
 * Igualar a inclusão no sitemap à regra indexable do runtime:
 * published=true não basta para lifecycle draft/imported/archived.
 * Estados nulos/legados seguem o fallback do runtime (published=true).
 */
export type PortfolioSitemapSettingsRow = PortfolioSitemapOverride & {
  lifecycle_status?: string | null;
};

export function normalizePortfolioSitemapOverride(
  row: PortfolioSitemapSettingsRow,
): PortfolioSitemapOverride {
  const lifecycle = String(row.lifecycle_status ?? "").trim();
  return {
    slug: row.slug,
    published: Boolean(row.published) && !["draft", "imported", "archived"].includes(lifecycle),
    updated_at: row.updated_at,
    project_kind: row.project_kind,
    reference_visible: typeof row.reference_visible === "boolean" ? row.reference_visible : undefined,
  };
}

/** Projetos autorais indexáveis da 0WEB que NÃO se passam por clientes oficiais.
 * Separados do catálogo comercial para preservar governança de clientes.
 */
const INDEXABLE_0WEB_DEMOS = ["sao-francisco-pet-center", "vidracaria-california", "old-school-bakecheri", "barbearia-do-guizao", "amadu-cafe", "fonte-construcoes-pintura", "mikaela-diarista", "gosto-de-verao", "rota-888-pastelaria", "sorveteria-do-parque-ii", "bem-me-cotton", "brecho-do-vidro"] as const;

/** Constrói a lista sem I/O; usada pela rota, pelos hooks e pelos testes. */
export function buildApprovedPortfolioEntries(
  overrides: readonly PortfolioSitemapOverride[] = [],
  catalogItems: readonly CatalogItem[] = portfolioCatalog,
): SitemapEntry[] {
  const catalog = new Map(catalogItems.map((item) => [item.slug, item]));
  const knownSlugs = new Set([...catalog.keys(), ...PORTFOLIO_PROTOTYPES.map((site) => site.slug)]);
  const runtime = new Map(overrides.map((item) => [item.slug, item]));

  // Projetos criados pelo painel não existem no catálogo versionado: entram no
  // sitemap apenas enquanto estiverem publicados, e saem ao serem arquivados.
  const managedSlugs = overrides
    .filter((item) => (item as { project_kind?: string }).project_kind === "managed" && item.published && item.reference_visible !== false)
    .map((item) => item.slug);

  const slugs = [...new Set([...knownSlugs, ...managedSlugs])].filter((slug) => {
    const item = catalog.get(slug);
    const site = PORTFOLIO_PROTOTYPES.find((candidate) => candidate.slug === slug);
    const override = runtime.get(slug);
    if (!item && !site) return Boolean(override?.published);
    const referenceVisible = override?.reference_visible ?? item?.referenceVisible ?? true;
    if (!referenceVisible) return false;
    // Autorização editorial explícita não depende do estado comercial do banco.
    if (item && isPublicPortfolioDemo({ ...item, referenceVisible })) return true;
    const approved = item
      ? isPublicPortfolioCatalogItem({ ...item, referenceVisible })
      : Boolean(site?.indexable);
    return approved && (!override || override.published);
  });

  return [
    { path: "/portfolio", changefreq: "daily", priority: "1.0" },
    ...alarmamSitemap(),
    { path: "/portfolio-em", changefreq: "weekly", priority: "0.8" },
    // Conceito editorial existente com canonical próprio e sem rota comercial duplicada.
    { path: "/portfolio-preview/leticia-reiche", changefreq: "monthly", priority: "0.5" },
    // Demonstrações editoriais são páginas públicas da 0WEB, não clientes
    // cadastrados. O sitemap permite a descoberta sem falsear o catálogo.
    ...INDEXABLE_0WEB_DEMOS
      .filter((slug) => !slugs.includes(slug) && !catalog.has(slug))
      .filter((slug) => runtime.get(slug)?.published !== false)
      .map((slug) => ({
        path: `/portfolio/${slug}`,
        changefreq: "monthly" as const,
        priority: "0.5",
      })),
    ...slugs.sort().map((slug) => {
      const updatedAt = runtime.get(slug)?.updated_at;
      return {
        path: `/portfolio/${slug}`,
        ...(updatedAt ? { lastmod: updatedAt } : {}),
        changefreq: "weekly" as const,
        priority: "0.9",
      };
    }),
  ];

}

/** Lê somente estados publicados do painel; falhas preservam o catálogo. */
export async function getPublishedPortfolioOverrides(): Promise<PortfolioSitemapOverride[]> {
  try {
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const fields = "slug,published,updated_at,project_kind,lifecycle_status";
    const load = (columns: string) => (supabaseAdmin as any)
      .from("portfolio_client_settings").select(columns).limit(1000);
    const result = await load(fields + ",reference_visible");
    const { data, error } = result.error?.message.includes("reference_visible")
      ? await load(fields)
      : result;
    if (error) throw new Error(error.message);
    return ((data ?? []) as PortfolioSitemapSettingsRow[]).map(normalizePortfolioSitemapOverride);
  } catch (error) {
    console.warn("[portfolio-sitemap] runtime overrides unavailable; using catalog", error);
    return [];
  }
}

export async function getApprovedPortfolioSitemapEntries(): Promise<SitemapEntry[]> {
  return buildApprovedPortfolioEntries(await getPublishedPortfolioOverrides());
}

/** URL canônica do sitemap dinâmico, usada pelo GSC e pelo IndexNow. */
export const PORTFOLIO_SITEMAP_URL = "https://0web.com.br/sitemap-portfolio.xml";

/**
 * Reenvia o sitemap e as URLs alteradas após um lote ser aprovado/publicado.
 * Falhas de integrações externas são retornadas como diagnóstico e não
 * desfazem a publicação do cliente.
 */
export async function syncPortfolioSitemapAndIndexing(
  supabase: any,
  changedSlugs: readonly string[] = [],
) {
  const entries = await getApprovedPortfolioSitemapEntries();
  const approvedUrls = entries.map((entry) => `https://0web.com.br${entry.path}`);
  const requested = new Set(changedSlugs);
  const changedUrls = requested.size
    ? approvedUrls.filter((url) =>
        [...requested].some((slug) => url.endsWith(`/portfolio/${slug}`)),
      )
    : approvedUrls.filter((url) => url !== "https://0web.com.br/portfolio");
  const indexNowUrls = [...new Set(["https://0web.com.br/portfolio", ...changedUrls])];

  const watchRows = approvedUrls.map((url) => ({
    url,
    section: "portfolio",
    sitemap: "sitemap-portfolio.xml",
  }));
  if (watchRows.length) {
    await supabase
      .from("url_index_watch")
      .upsert(watchRows, { onConflict: "url", ignoreDuplicates: true });
  }

  let gsc: { status: string; error?: string } = { status: "not_configured" };
  try {
    const { resolveProperty } = await import("@/lib/gsc-sync.server");
    const { submitSitemap } = await import("@/lib/gsc.server");
    const property = await resolveProperty();
    if (property.status === "selected") {
      await submitSitemap(property.siteUrl, PORTFOLIO_SITEMAP_URL);
      gsc = { status: "submitted" };
    } else {
      gsc = { status: property.status };
    }
  } catch (error) {
    gsc = { status: "error", error: error instanceof Error ? error.message : String(error) };
  }

  let indexNow: unknown = { submitted: 0, status: "not_run" };
  try {
    const { submitToIndexNow } = await import("@/lib/indexnow.server");
    indexNow = await submitToIndexNow(supabase, indexNowUrls);
  } catch (error) {
    indexNow = {
      submitted: 0,
      status: "error",
      error: error instanceof Error ? error.message : String(error),
    };
  }

  await supabase
    .from("gsc_sync_log")
    .insert({
      kind: "portfolio-sitemap",
      site_url: "https://0web.com.br",
      status: gsc.status,
      rows_count: approvedUrls.length,
      error_message: gsc.error ?? null,
      duration_ms: null,
    })
    .catch(() => null);

  return {
    sitemap: PORTFOLIO_SITEMAP_URL,
    approved: approvedUrls.length,
    changed: changedUrls.length,
    gsc,
    indexNow,
  };
}
