import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { persistPweLeadBackup, type PweLeadBackupPayload } from "./pwe-lead-backup.server";

const lead: PweLeadBackupPayload = {
  lead_id: "f5c7f6b2-9a34-4d84-8c4a-65f2a34e10d2",
  received_at: "2026-12-01T05:00:00.000Z",
  name: "Pessoa Teste",
  whatsapp: "5541999990000",
  email: "teste@example.test",
  moment: "sem-site",
  plan: "mensal",
  consent: "yes",
  consent_at: "2026-12-01T05:00:00.000Z",
  landing_page: "https://0web.com.br/presenca-web-essencial",
  utm_source: "teste",
  utm_medium: "e2e",
  utm_campaign: "presenca-web-essencial",
  utm_content: "",
};

const env = {
  PRESENCA_WEB_APPS_SCRIPT_URL: "https://script.google.com/macros/s/testDeployment123/exec",
  PRESENCA_WEB_APPS_SCRIPT_SECRET: "unit-test-secret",
  PRESENCA_WEB_FIELD_CONTRACT_CONFIRMED: "yes",
};

describe("backup Google Sheets da Presença Web Essencial", () => {
  it("falha de forma explícita quando URL ou segredo não estão configurados", async () => {
    let calls = 0;
    const fetcher = (async () => {
      calls += 1;
      return new Response(JSON.stringify({ ok: true, lead_id: lead.lead_id }));
    }) as unknown as typeof fetch;

    const result = await persistPweLeadBackup(lead, { env: {}, fetcher });
    expect(result).toEqual({
      status: "backup_pending",
      attempts: 0,
      reason: "configuration_missing",
    });
    expect(calls).toBe(0);
  });

  it("não envia dados ao Apps Script antes da confirmação da allowlist original", async () => {
    let calls = 0;
    const fetcher = (async () => {
      calls += 1;
      return new Response(JSON.stringify({ ok: true, lead_id: lead.lead_id }));
    }) as unknown as typeof fetch;

    const result = await persistPweLeadBackup(lead, {
      env: { ...env, PRESENCA_WEB_FIELD_CONTRACT_CONFIRMED: "no" },
      fetcher,
    });
    expect(result).toEqual({
      status: "backup_pending",
      attempts: 0,
      reason: "field_contract_not_confirmed",
    });
    expect(calls).toBe(0);
  });

  it("recusa endpoint sem HTTPS ou fora do endpoint oficial do Apps Script", async () => {
    const result = await persistPweLeadBackup(lead, {
      env: { ...env, PRESENCA_WEB_APPS_SCRIPT_URL: "http://example.test/exec" },
      fetcher: (async () => new Response("{}")) as unknown as typeof fetch,
    });
    expect(result).toMatchObject({
      status: "backup_pending",
      attempts: 0,
      reason: "invalid_endpoint",
    });
  });

  it("confirma gravação somente quando o Apps Script devolve o mesmo lead_id", async () => {
    let calls = 0;
    const fetcher = (async (_input: RequestInfo | URL, init?: RequestInit) => {
      calls += 1;
      const body = JSON.parse(String(init?.body)) as Record<string, string>;
      expect(body.secret).toBe("unit-test-secret");
      expect(body.lead_id).toBe(lead.lead_id);
      return new Response(
        JSON.stringify({ ok: true, duplicate: false, lead_id: lead.lead_id }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    }) as typeof fetch;

    const result = await persistPweLeadBackup(lead, { env, fetcher });
    expect(result).toEqual({ status: "saved", attempts: 1, duplicate: false });
    expect(calls).toBe(1);
  });

  it("faz exatamente um retry com a mesma chave idempotente", async () => {
    let calls = 0;
    const seenIds: string[] = [];
    const fetcher = (async (_input: RequestInfo | URL, init?: RequestInit) => {
      calls += 1;
      const body = JSON.parse(String(init?.body)) as { lead_id: string };
      seenIds.push(body.lead_id);
      if (calls === 1) return new Response("temporarily unavailable", { status: 503 });
      return new Response(
        JSON.stringify({ ok: true, duplicate: true, lead_id: lead.lead_id }),
        { status: 200, headers: { "content-type": "application/json" } },
      );
    }) as typeof fetch;

    const result = await persistPweLeadBackup(lead, { env, fetcher });
    expect(result).toEqual({ status: "saved", attempts: 2, duplicate: true });
    expect(calls).toBe(2);
    expect(seenIds).toEqual([lead.lead_id, lead.lead_id]);
  });

  it("não bloqueia a conversão após duas falhas e informa backup_pending", async () => {
    let calls = 0;
    const fetcher = (async () => {
      calls += 1;
      throw new Error("network unavailable");
    }) as unknown as typeof fetch;

    const result = await persistPweLeadBackup(lead, { env, fetcher });
    expect(result).toEqual({
      status: "backup_pending",
      attempts: 2,
      reason: "request_failed",
    });
    expect(calls).toBe(2);
  });
});


describe("Apps Script protects spreadsheet cells from formula injection", () => {
  it("writes formula-like user text literally while preserving ordinary values", () => {
    const script = readFileSync("apps-script/pwe-leads/Code.gs", "utf8");
    const safeCell = runInNewContext(script + "\n sheetCellValue_;") as (value: unknown) => unknown;
    for (const value of ["=IMPORTXML(\"https://example.test\",\"//a\")", "+1+1", "-1+1", "@SUM(1,2)"]) {
      expect(safeCell(value)).toBe("'" + value);
    }
    expect(safeCell("Pessoa Teste")).toBe("Pessoa Teste");
    expect(safeCell("41999990000")).toBe("41999990000");
    expect(safeCell(42)).toBe(42);
    expect(script).toContain("row[headerMap[key]] = sheetCellValue_(lead[key])");
  });
});
