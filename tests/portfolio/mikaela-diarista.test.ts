import { describe, expect, test } from "bun:test";
import { buildMikaelaMessage, isMikaelaLaunchOpen, type MikaelaRequest } from "../../src/lib/mikaela-diarista";
const sample: MikaelaRequest = { environment: "Casa", city: "São José dos Pinhais", neighborhood: "Centro", preferredDate: "2026-12-12", notes: "Priorizar a cozinha", consent: true };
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
