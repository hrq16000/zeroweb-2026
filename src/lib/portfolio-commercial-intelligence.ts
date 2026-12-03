/** Private admin view model. No public funnel, catalog or SEO writes. */
export const COMMERCIAL_STAGES = [
  "pending_presentation", "presented", "negotiation", "contracted", "site_active", "suspended",
] as const;
export type CommercialStage = (typeof COMMERCIAL_STAGES)[number];
export const COMMERCIAL_LABELS: Record<CommercialStage, string> = {
  pending_presentation: "Pendente de apresentação",
  presented: "Apresentado ao prospect",
  negotiation: "Em negociação",
  contracted: "Cliente contratado",
  site_active: "Site comercial ativo",
  suspended: "Projeto suspenso",
};

export const COMMERCIAL_HISTORY_FIELD = "commercial_stage_v1";
export function isCommercialStage(value: unknown): value is CommercialStage {
  return typeof value === "string" && (COMMERCIAL_STAGES as readonly string[]).includes(value);
}
export type CommercialEvent = {
  id: string;
  client_key: string;
  new_value: string | null;
  created_at: string;
};

/** Ordered newest first by timestamp, then id. A malformed latest event is unknown. */
export function latestCommercialEvents(events: CommercialEvent[]) {
  const latest = new Map<string, CommercialEvent>();
  for (const event of events) {
    if (!latest.has(event.client_key)) latest.set(event.client_key, event);
  }
  return latest;
}
export type PublicationState = "registered" | "demo_live" | "not_published" | "archived";
export function publicationState(input: {
  published: boolean; lifecycleStatus: string; catalogLive?: boolean; catalogStatus?: string;
}): PublicationState {
  if (input.lifecycleStatus === "archived") return "archived";
  if (input.catalogLive === true && input.catalogStatus === "draft") return "demo_live";
  if (input.published) return "registered";
  return "not_published";
}
export const PUBLICATION_LABELS: Record<PublicationState, string> = {
  registered: "Publicação registrada",
  demo_live: "Demo publicada por link (registro)",
  not_published: "Demonstração criada / não publicada",
  archived: "Arquivado tecnicamente",
};

export type IndexState = "noindex_configured" | "indexed_record" | "not_indexed_record" | "unknown";
export type IndexRecord = {
  url: string; indexed: boolean; last_checked_at: string | null; last_error: string | null;
  coverage_state: string | null;
};
/** Mirrors the runtime publication restriction: historic GSC evidence cannot override it. */
export function hasConfiguredNoindex(input: {
  published: boolean; lifecycleStatus: string; catalogIndexable?: boolean; prototypeIndexable?: boolean; editorialIndexable?: boolean;
}): boolean {
  return input.catalogIndexable === false || input.prototypeIndexable === false ||
    (input.editorialIndexable !== true && (!input.published || input.lifecycleStatus !== "published"));
}
export function indexState(noindex: boolean, record?: IndexRecord): IndexState {
  if (noindex) return "noindex_configured";
  if (!record?.last_checked_at || record.last_error) return "unknown";
  return record.indexed ? "indexed_record" : "not_indexed_record";
}
export const INDEX_LABELS: Record<IndexState, string> = {
  noindex_configured: "Noindex configurado",
  indexed_record: "Indexado (último registro)",
  not_indexed_record: "Não indexado (último registro)",
  unknown: "Sem verificação de indexação",
};
export function portfolioSlugFromWatchUrl(value: string): string | null {
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || !["0web.com.br", "www.0web.com.br"].includes(url.hostname) ||
        url.port || url.username || url.password || url.hash || url.search) return null;
    return /^\/portfolio\/([a-z0-9_-]+)\/?$/.exec(url.pathname)?.[1] ?? null;
  } catch { return null; }
}

export type DestinationState = "whatsapp" | "lead_only" | "external_store" | "information_only" | "inactive" | "unknown";
export const DESTINATION_LABELS: Record<DestinationState, string> = {
  whatsapp: "WhatsApp próprio",
  lead_only: "Lead-only (sem redirecionamento)",
  external_store: "Loja externa",
  information_only: "Demonstração · sem captação",
  inactive: "Sem destino ativo",
  unknown: "Destino não verificado",
};
export type CommercialIntelligence = {
  publicUrl: string;
  publication: PublicationState;
  publicationEvidence: string[];
  index: IndexState;
  indexedCheckedAt: string | null;
  indexCoverage: string | null;
  contact: string | null;
  contactConfirmed: boolean;
  contactSource: string | null;
  destination: DestinationState;
  commercialStage: CommercialStage | null;
  commercialEventId: string | null;
  commercialUpdatedAt: string | null;
  updatedAt: string | null;
  canRecord: boolean;
  issues: string[];
};
export type IntelligenceSources = { commercial: boolean; indexing: boolean; revisions: boolean };

export function commercialIndicators(rows: CommercialIntelligence[]) {
  return {
    total: rows.length,
    publicationRegistered: rows.filter((r) => r.publication === "registered" || r.publication === "demo_live").length,
    contactUnconfirmed: rows.filter((r) => !r.contactConfirmed && r.destination !== "external_store" && r.destination !== "information_only").length,
    noRedirect: rows.filter((r) => r.destination === "lead_only" || r.destination === "inactive").length,
    pendingPresentation: rows.filter((r) => r.commercialStage === "pending_presentation").length,
    unknownCommercial: rows.filter((r) => r.commercialStage === null).length,
    activeCommercial: rows.filter((r) => r.commercialStage === "site_active").length,
  };
}
export function intelligenceMatches(row: CommercialIntelligence, filters: {
  commercial: string; publication: string; index: string; destination: string; contact: string;
}) {
  return (filters.commercial === "all" || (row.commercialStage ?? "unknown") === filters.commercial) &&
    (filters.publication === "all" || row.publication === filters.publication) &&
    (filters.index === "all" || row.index === filters.index) &&
    (filters.destination === "all" || row.destination === filters.destination) &&
    (filters.contact === "all" ||
      (filters.contact === "confirmed" && row.contactConfirmed) ||
      (filters.contact === "unconfirmed" && !row.contactConfirmed && row.destination !== "external_store" && row.destination !== "information_only"));
}

/** Copy for uncontracted/unknown projects must not impersonate the establishment. */
export function demonstrationShare(name: string, url: string) {
  return `Conheça a demonstração digital de ${name}, desenvolvida pela 0WEB.\n\nVeja a proposta de presença digital:\n${url}\n\nDemonstração para apresentação comercial; não representa contratação ou aprovação do estabelecimento.\n\n#0WEB`;
}
