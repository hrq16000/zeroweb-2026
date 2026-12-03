import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import {
  commercialIndicators, demonstrationShare, indexState, hasConfiguredNoindex, intelligenceMatches, isCommercialStage,
  latestCommercialEvents, portfolioSlugFromWatchUrl, publicationState, type CommercialIntelligence,
} from "../../src/lib/portfolio-commercial-intelligence";

const record = (patch: Partial<CommercialIntelligence> = {}): CommercialIntelligence => ({
  publicUrl: "https://0web.com.br/portfolio/example", publication: "registered", publicationEvidence: [],
  index: "unknown", indexedCheckedAt: null, indexCoverage: null, contact: null,
  contactConfirmed: false, contactSource: null, destination: "lead_only",
  commercialStage: null, commercialEventId: null, commercialUpdatedAt: null, updatedAt: null,
  canRecord: true, issues: [], ...patch,
});

describe("operational intelligence, not synthetic business events", () => {
  test("publication independent of commercial status; a live draft is a registered demo", () => {
    expect(publicationState({ published: false, lifecycleStatus: "draft", catalogStatus: "draft", catalogLive: true })).toBe("demo_live");
    expect(publicationState({ published: true, lifecycleStatus: "published", catalogStatus: "draft", catalogLive: true })).toBe("demo_live");
    expect(publicationState({ published: true, lifecycleStatus: "published" })).toBe("registered");
    expect(publicationState({ published: true, lifecycleStatus: "archived" })).toBe("archived");
    expect(commercialIndicators([record()]).activeCommercial).toBe(0);
    expect(commercialIndicators([record()]).unknownCommercial).toBe(1);
  });
  test("latest authenticated history event wins and malformed states are not accepted", () => {
    const a = { id: "new", client_key: "a", new_value: "negotiation", created_at: "2026-12-03" };
    const b = { id: "old", client_key: "a", new_value: "presented", created_at: "2026-12-02" };
    const c = { id: "other", client_key: "b", new_value: "site_active", created_at: "2026-12-01" };
    const latest = latestCommercialEvents([a, b, c]);
    expect(latest.get("a")).toEqual(a);
    expect(latest.get("b")).toEqual(c);
    expect(isCommercialStage("published")).toBe(false);
    expect(isCommercialStage("contracted")).toBe(true);
  });
  test("index monitoring is not inference from publication, invalid URL or failed check", () => {
    const observed = { url: "https://0web.com.br/portfolio/example", indexed: true, last_checked_at: "2026-12-01", last_error: null, coverage_state: "indexed" };
    expect(indexState(false)).toBe("unknown");
    expect(indexState(false, observed)).toBe("indexed_record");
    expect(indexState(true, observed)).toBe("noindex_configured");
    expect(indexState(false, { ...observed, last_error: "unavailable" })).toBe("unknown");
    expect(indexState(false, { ...observed, indexed: false, last_checked_at: null })).toBe("unknown");
    expect(portfolioSlugFromWatchUrl("https://www.0web.com.br/portfolio/r_beauty")).toBe("r_beauty");
    expect(portfolioSlugFromWatchUrl("https://evil.example/portfolio/r_beauty")).toBeNull();
    expect(portfolioSlugFromWatchUrl("https://0web.com.br/portfolio/r_beauty?x=1")).toBeNull();
  });
  test("runtime publication overrides and registry noindex outrank stale indexed evidence", () => {
    const base = { published: true, lifecycleStatus: "published" };
    expect(hasConfiguredNoindex(base)).toBe(false);
    expect(hasConfiguredNoindex({ ...base, published: false, lifecycleStatus: "draft", editorialIndexable: true, catalogIndexable: true })).toBe(false);
    expect(hasConfiguredNoindex({ ...base, published: false, lifecycleStatus: "draft", editorialIndexable: true, prototypeIndexable: false })).toBe(true);
    expect(hasConfiguredNoindex({ ...base, published: false })).toBe(true);
    expect(hasConfiguredNoindex({ ...base, lifecycleStatus: "draft" })).toBe(true);
    expect(hasConfiguredNoindex({ ...base, lifecycleStatus: "archived" })).toBe(true);
    expect(hasConfiguredNoindex({ ...base, prototypeIndexable: false })).toBe(true);
    expect(hasConfiguredNoindex({ ...base, catalogIndexable: false })).toBe(true);
    expect(indexState(hasConfiguredNoindex({ ...base, published: false }), {
      url: "https://0web.com.br/portfolio/example", indexed: true, last_checked_at: "2026-12-01",
      last_error: null, coverage_state: "indexed",
    })).toBe("noindex_configured");
  });
  test("indicators and combined filters share one dataset; external stores not flagged as missing WhatsApp", () => {
    const a = record({ commercialStage: "pending_presentation" });
    const b = record({ commercialStage: "site_active", destination: "external_store" });
    const c = record({ contactConfirmed: true, destination: "whatsapp" });
    expect(commercialIndicators([a, b, c])).toEqual({
      total: 3, publicationRegistered: 3, contactUnconfirmed: 1, noRedirect: 1,
      pendingPresentation: 1, unknownCommercial: 1, activeCommercial: 1,
    });
    const filters = { commercial: "pending_presentation", publication: "registered", index: "all", destination: "lead_only", contact: "unconfirmed" };
    expect([a, b, c].filter((row) => intelligenceMatches(row, filters))).toEqual([a]);
    const demo = record({ destination: "information_only", publication: "demo_live" });
    expect(commercialIndicators([demo]).contactUnconfirmed).toBe(0);
    expect(commercialIndicators([demo]).noRedirect).toBe(0);
  });
  test("demonstration share is clear about non-contractual nature", () => {
    const message = demonstrationShare("Example", "https://0web.com.br/portfolio/example");
    expect(message).toContain("não representa contratação");
    expect(message).toContain("https://0web.com.br/portfolio/example");
    expect(message).not.toContain("cliente contratado");
  });
  test("server authorization and durable checked write; no invented lead or public write", () => {
    const source = readFileSync(new URL("../../src/lib/portfolio-admin.functions.ts", import.meta.url), "utf8");
    const mutation = source.split("export const recordPortfolioCommercialStage")[1].split("/** Detalhe")[0];
    expect(mutation).toContain(".middleware([requireSupabaseAuth])");
    expect(mutation).toContain("await assertAdmin(context.userId)");
    expect(mutation).toContain('from("portfolio_client_settings_history").insert');
    expect(mutation).toContain("expectedEventId");
    expect(mutation).toContain("if (error || !saved?.id)");
    expect(mutation).not.toContain('from("dynamic_form_leads")');
    expect(mutation).not.toContain('.upsert(');
  });
});
