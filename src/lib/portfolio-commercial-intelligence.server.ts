/** Server-only enrichment of the existing portfolio admin list. */
import { createHash } from "node:crypto";
import type { SupabaseClient } from "@supabase/supabase-js";
import type { Database } from "@/integrations/supabase/types";
import catalog from "@/config/portfolio-catalog.json";
import clients from "@/config/portfolio-clients.json";
import destinationLedger from "@/config/portfolio-funnel-destinations.json";
import dates from "@/config/portfolio-project-dates.json";
import { findPortfolioPrototype } from "@/lib/portfolio-site-registry";
import { getProjectManifest } from "@/lib/portfolio-project-lifecycle";
import { resolveVersionedPortfolioWhatsApp } from "@/lib/portfolio-whatsapp-registry.server";
import { resolvePortfolioStandards } from "@/lib/portfolio-global-config";
import { isPublicPortfolioDemo } from "@/lib/portfolio-public-catalog";
import { sanitizeManagedProject } from "@/lib/portfolio-managed";
import type { AdminOverrides, MergedProject } from "@/lib/portfolio-admin";
import {
  COMMERCIAL_HISTORY_FIELD, isCommercialStage, latestCommercialEvents, indexState, hasConfiguredNoindex,
  portfolioSlugFromWatchUrl, publicationState,
  type CommercialEvent, type CommercialIntelligence, type DestinationState, type IndexRecord,
} from "@/lib/portfolio-commercial-intelligence";

if (typeof window !== "undefined") throw new Error("Admin intelligence is server-only.");

type Admin = SupabaseClient<Database>;
type Project = MergedProject & { projectKind: "registry" | "managed" };
type CatalogEntry = { slug: string; clientKey?: string; status?: string; live?: boolean; indexable?: boolean };
type ClientEntry = { clientKey: string; funnelVariant?: string };
const CATALOG = new Map((catalog as CatalogEntry[]).map((x) => [x.slug, x]));
const CLIENTS = new Map((clients as ClientEntry[]).map((x) => [x.clientKey, x]));
const LEDGER = destinationLedger.entries as Record<string, { status: string; source?: string }>;
const DATES = dates.projects as Record<string, { updatedAt?: string }>;

async function loadCommercialEvents(admin: Admin) {
  const events: CommercialEvent[] = [];
  for (let from = 0; ; from += 500) {
    const { data, error } = await admin.from("portfolio_client_settings_history")
      .select("id,client_key,new_value,created_at")
      .eq("field", COMMERCIAL_HISTORY_FIELD)
      .order("created_at", { ascending: false }).order("id", { ascending: false }).range(from, from + 499);
    if (error) throw error;
    events.push(...data);
    if (data.length < 500) return latestCommercialEvents(events);
  }
}

async function loadIndexRecords(admin: Admin) {
  const records = new Map<string, IndexRecord>();
  for (let from = 0; ; from += 500) {
    const { data, error } = await admin.from("url_index_watch")
      .select("url,indexed,last_checked_at,last_error,coverage_state")
      .eq("section", "portfolio").order("last_checked_at", { ascending: false, nullsFirst: false })
      .order("url").range(from, from + 499);
    if (error) throw error;
    for (const row of data) {
      const slug = portfolioSlugFromWatchUrl(row.url);
      if (slug && !records.has(slug)) records.set(slug, row);
    }
    if (data.length < 500) return records;
  }
}

async function loadRevisions(admin: Admin) {
  const result = new Map<string, { new_status: string; provenance_source: string | null; destination_fingerprint: string | null }>();
  for (let from = 0; ; from += 500) {
    const { data, error } = await admin.from("portfolio_destination_revisions")
      .select("client_key,new_status,provenance_source,destination_fingerprint")
      .order("confirmed_at", { ascending: false }).order("id", { ascending: false }).range(from, from + 499);
    if (error) throw error;
    for (const row of data) if (!result.has(row.client_key)) result.set(row.client_key, row);
    if (data.length < 500) return result;
  }
}

export async function enrichCommercialIntelligence(admin: Admin, projects: Project[], rows: Map<string, AdminOverrides>) {
  // Partial data must remain unknown, not be silently converted into zero or a confirmed state.
  const [commercial, indexing, revisions] = await Promise.allSettled([
    loadCommercialEvents(admin), loadIndexRecords(admin), loadRevisions(admin),
  ]);
  const sources = {
    commercial: commercial.status === "fulfilled",
    indexing: indexing.status === "fulfilled",
    revisions: revisions.status === "fulfilled",
  };
  const projectKeys = new Map<string, number>();
  for (const p of projects) projectKeys.set(p.clientKey, (projectKeys.get(p.clientKey) ?? 0) + 1);
  const intelligence = new Map<string, CommercialIntelligence>();
  for (const p of projects) {
    const raw = rows.get(p.slug);
    const entry = CATALOG.get(p.slug);
    const manifest = getProjectManifest(p.slug);
    const publication = publicationState({ published: p.published, lifecycleStatus: p.lifecycleStatus, catalogLive: entry?.live, catalogStatus: entry?.status });
    const managed = p.projectKind === "managed" ? sanitizeManagedProject(raw) : null;
    const managedRaw = raw as (AdminOverrides & { funnel_recipient?: string }) | undefined;
    const managedDigits = managedRaw?.funnel_recipient?.replace(/\D/g, "") ?? "";
    const contact = p.projectKind === "managed"
      ? (/^\d{10,15}$/.test(managedDigits) ? managedDigits : null)
      : resolveVersionedPortfolioWhatsApp(p.clientKey);
    const external = CLIENTS.get(p.clientKey)?.funnelVariant === "external_store";
    const historic = LEDGER[p.clientKey] ?? LEDGER[p.slug];
    const revision = revisions.status === "fulfilled" ? revisions.value.get(p.clientKey) : undefined;
    // Follow the existing destination-confirm fingerprint contract: exact match, never suffix inference.
    const revisionMatches = Boolean(contact && revision?.destination_fingerprint === createHash("sha256")
      .update(`${process.env.IP_HASH_SALT ?? "0web-default-salt"}:wa:${contact}`).digest("hex").slice(0, 32));
    const contactConfirmed = Boolean(contact && (revision
      ? revision.new_status === "VERIFIED" && revisionMatches
      : p.projectKind === "registry" && sources.revisions && historic?.status === "VERIFIED"));
    const staticPresentation = p.projectKind === "registry" && resolvePortfolioStandards(p.clientKey).staticPresentation;
    const destination: DestinationState = staticPresentation ? "information_only" : p.projectKind === "managed"
      ? !managed ? "unknown"
        : managed.funnelDeliveryMode === "lead_only" ? "lead_only"
        : managed.hasFunnelDestination && contact && p.published && p.lifecycleStatus === "published" ? "whatsapp" : "inactive"
      : external ? "external_store" : contact ? "whatsapp" : "lead_only";
    const watch = indexing.status === "fulfilled" ? indexing.value.get(p.slug) : undefined;
    const noindex = hasConfiguredNoindex({
      published: p.published, lifecycleStatus: p.lifecycleStatus,
      catalogIndexable: entry?.indexable, prototypeIndexable: findPortfolioPrototype(p.slug)?.indexable,
      editorialIndexable: p.projectKind === "registry" && !!entry && isPublicPortfolioDemo(entry),
    }) || (managed !== null && !managed.indexable);
    const event = commercial.status === "fulfilled" ? commercial.value.get(p.clientKey) : undefined;
    const uniqueClient = projectKeys.get(p.clientKey) === 1;
    const commercialStage = uniqueClient && isCommercialStage(event?.new_value) ? event.new_value : null;
    const publicationEvidence = [
      `Admin: ${p.lifecycleStatus}; published=${p.published ? "sim" : "não"} (${p.imported ? "banco" : "seed"})`,
      ...(entry ? [`Catálogo: ${entry.status ?? "sem status"}; live=${entry.live === undefined ? "não informado" : entry.live ? "sim" : "não"}`] : []),
      ...(manifest ? [`Manifesto: ${manifest.stage}; publish=${manifest.lifecycle.publish}; ${manifest.lastUpdatedAt}`] : []),
    ];
    const issues = [
      ...p.conformance.issues,
      ...(manifest?.blockers ?? []),
      ...(!contactConfirmed && !external && !staticPresentation ? ["Contato comercial sem confirmação registrada"] : []),
      ...(staticPresentation ? ["Demonstração informativa; captação não autorizada"] : []),
      ...(destination === "lead_only" || destination === "inactive" ? ["Sem redirecionamento operacional ao estabelecimento"] : []),
      ...(commercialStage === "pending_presentation" ? ["Apresentação comercial pendente registrada"] : []),
      ...(!commercialStage ? ["Situação comercial não registrada ou indisponível"] : []),
      ...(!uniqueClient ? ["clientKey não exclusivo; registro comercial desabilitado"] : []),
      ...(entry?.status === "draft" && p.published ? ["Divergência: admin publicado / catálogo em rascunho"] : []),
    ];
    intelligence.set(p.slug, {
      publicUrl: `https://0web.com.br/portfolio/${encodeURIComponent(p.slug)}`,
      publication, publicationEvidence, index: indexState(noindex, watch),
      indexedCheckedAt: watch?.last_checked_at ?? null,
      indexCoverage: watch?.coverage_state ?? null,
      contact, contactConfirmed,
      contactSource: contact ? revision ? revision.provenance_source ?? "Revisão administrativa"
        : p.projectKind === "managed" ? "Cadastro Managed" : historic?.source ?? "Registro versionado" : null,
      destination, commercialStage, commercialEventId: uniqueClient ? event?.id ?? null : null,
      commercialUpdatedAt: uniqueClient ? event?.created_at ?? null : null,
      updatedAt: raw?.updated_at ?? p.updatedAt ?? manifest?.lastUpdatedAt ?? DATES[p.slug]?.updatedAt ?? null,
      canRecord: sources.commercial && uniqueClient,
      issues: Array.from(new Set(issues)),
    });
  }
  return { intelligence, sources };
}
