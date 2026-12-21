import { describe, expect, test } from "bun:test";
import { buildMikaelaMessage, mikaelaDailyOffer, isMikaelaLaunchOpen, isMikaelaPublicReady, isMikaelaRequestDate, mikaelaLocalDate, type MikaelaRequest } from "../../src/lib/mikaela-diarista";
const sample: MikaelaRequest = { environment: "Casa", city: "São José dos Pinhais", neighborhood: "Centro", preferredDate: "2026-12-12", notes: "Priorizar a cozinha", consent: true, areas: ["Cozinha", "Banheiros"], materials: "A combinar" };
describe("Mikaela launch", () => {
  test("closed before midnight in Brazil", () => {
    expect(isMikaelaLaunchOpen(Date.parse("2026-12-12T02:59:59Z"))).toBe(false);
    expect(isMikaelaLaunchOpen(Date.parse("2026-12-12T03:00:00Z"))).toBe(true);
  });
  test("summary preserves offer and request", () => {
    const message = buildMikaelaMessage(sample);
    expect(message).toContain("R$ 175,00 — até 8 horas");
    expect(message).toContain("12/12/2026");
    expect(message).toContain("Centro");
  });
  test("consent and launch date required", () => {
    expect(() => buildMikaelaMessage({ ...sample, consent: false })).toThrow();
    expect(() => buildMikaelaMessage({ ...sample, preferredDate: "2026-12-11" })).toThrow();
  });
});

describe("Mikaela release and calendar safeguards", () => {
  const before = Date.parse("2026-12-12T02:59:59Z");
  const after = Date.parse("2026-12-12T03:00:00Z");
  test("requires both date and configured channel", () => {
    expect(isMikaelaPublicReady(true, before)).toBe(false);
    expect(isMikaelaPublicReady(false, after)).toBe(false);
    expect(isMikaelaPublicReady(true, after)).toBe(true);
  });
  test("uses the local day and rejects impossible or past dates", () => {
    expect(mikaelaLocalDate(before)).toBe("2026-12-11");
    expect(mikaelaLocalDate(after)).toBe("2026-12-12");
    expect(isMikaelaRequestDate("2026-12-12", after)).toBe(true);
    expect(isMikaelaRequestDate("2026-12-11", after)).toBe(false);
    expect(isMikaelaRequestDate("2027-02-30", after)).toBe(false);
    expect(isMikaelaRequestDate("2026-12-12", after + 86400000)).toBe(false);
  });
});

describe("Mikaela commercial planning", () => {
  test("daily offer is fixed and not an hourly quote", () => {
    expect(mikaelaDailyOffer()).toEqual({ price: 175, maxHours: 8, requiresConfirmation: true });
  });
  test("includes selected priorities and material choice in summary", () => {
    const message = buildMikaelaMessage({ ...sample, areas: ["Cozinha", "Banheiros", "Cozinha"], materials: "Tenho materiais de limpeza" });
    expect(message).toContain("Prioridades: Cozinha, Banheiros");
    expect(message).toContain("Materiais de limpeza: Tenho materiais de limpeza");
    expect(message).not.toContain("Banheiros, Cozinha");
  });
  test("optional priorities and unknown options", () => {
    expect(buildMikaelaMessage({ ...sample, areas: [] })).not.toContain("Prioridades:");
    expect(() => buildMikaelaMessage({ ...sample, areas: ["Inventado" as never] })).toThrow();
    expect(() => buildMikaelaMessage({ ...sample, materials: "Inventado" as never })).toThrow();
  });
});
