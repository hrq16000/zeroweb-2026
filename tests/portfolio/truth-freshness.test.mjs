import { test } from "node:test";
import assert from "node:assert/strict";
import { evaluateTruthFreshness } from "../../scripts/lib/portfolio-truth-freshness.mjs";

const now = Date.parse("2026-12-17T12:00:00Z");
const scopeTruth = {
  supported: ["retirada"], notSupported: ["entrega"], conditional: ["reserva"],
  requiresDiagnosis: [], claims: ["retirada"], geography: null, availabilityDependency: null,
  evidence: "ficha do teste", customerImpact: "retirada no balcão", placement: "AT_CLAIM",
};
const item = {
  field: "estoque", volatility: "diária", source: "fixture", owner: "equipe",
  verifiedAt: "2026-12-17", staleAfter: "2026-12-18", refreshStrategy: "consulta",
  fallbackWhenStale: "HIDE_UNTIL_REFRESHED", state: "DYNAMIC_VERIFIED", advertisedAsLive: true,
};
const check = (scope = {}, changes = {}) => evaluateTruthFreshness(
  { scopeTruth: { ...scopeTruth, ...scope }, freshness: [{ ...item, ...changes }] }, { version: 1, now },
);
test("legado sem adesão permanece inalterado", () => assert.deepEqual(evaluateTruthFreshness({}), []));
test("novo contrato exige a matriz mesmo sem dados variáveis", () => {
  assert.match(evaluateTruthFreshness({ scopeTruth, truthFreshnessContract: 1 })[0], /WITHOUT_SOURCE/);
  assert.deepEqual(evaluateTruthFreshness({ scopeTruth, truthFreshnessContract: 1, freshness: [] }), []);
});
test("dados com fonte em prazo e limites visíveis", () => assert.deepEqual(check(), []));
test("não tratar condição como garantia", () => assert.match(check({ claims: ["Reserva"] })[0], /SCOPE_OVERCLAIM/));
test("não esconder limites", () => assert.match(check({ placement: "FOOTER" })[0], /MATERIAL_LIMIT_HIDDEN/));
test("validade exclusiva e verificação futura", () => {
  for (const dates of [{ staleAfter: new Date(now).toISOString() }, { verifiedAt: "2026-12-19" }, { staleAfter: "?" }]) {
    assert.match(check({}, dates)[0], /STALE_DECISION_DATA/);
  }
});
test("dado estático não pode simular tempo real", () => assert.match(check({}, { state: "STATIC_VERIFIED" })[0], /FAKE_LIVE_AVAILABILITY/));
test("fonte obrigatória para exibição", () => assert.match(check({}, { source: " " }).join(), /VOLATILE_CLAIM_WITHOUT_SOURCE/));
test("sem fonte só admitir indisponibilidade explícita ou ocultação", () => {
  const fallback = { field: "estoque", state: "ASK_FOR_CURRENT_AVAILABILITY", fallbackWhenStale: "ASK_FOR_CURRENT_AVAILABILITY" };
  const run = (row) => evaluateTruthFreshness({ scopeTruth, freshness: [row] }, { version: 1, now });
  assert.deepEqual(run(fallback), []);
  assert.ok(run({ ...fallback, displaysValue: true }).length > 0);
  assert.ok(run(null).length > 0);
});
