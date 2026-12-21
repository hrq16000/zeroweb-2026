import test from "node:test";
import assert from "node:assert/strict";
import { composeServiceQuote, serviceQuantity } from "../../src/lib/service-quote.ts";

const services = [
  { id: "shelf", label: "Prateleira", unitPriceCents: 1234 },
  { id: "tap", label: "Torneira" },
  { id: "lamp", label: "Luminária", unitPriceCents: 500 },
];

test("combines known services, quantities and order deterministically", () => {
  const quote = composeServiceQuote(services, { tap: 1, shelf: 2, unknown: 20 });
  assert.equal(quote.summary, "2× Prateleira; 1× Torneira");
  assert.equal(quote.quantity, 3);
  assert.equal(quote.rows.length, 2);
  assert.equal(quote.estimatedSubtotalCents, null);
});
test("calculates only fully priced, safe integer-cent estimates", () => {
  assert.equal(composeServiceQuote(services, { lamp: 2, shelf: 3 }).estimatedSubtotalCents, 4702);
  assert.equal(composeServiceQuote(services, {}).estimatedSubtotalCents, null);
  assert.equal(composeServiceQuote([{ id: "x", label: "X", unitPriceCents: Number.MAX_SAFE_INTEGER }], { x: 2 }).estimatedSubtotalCents, null);
  assert.equal(composeServiceQuote([{ id: "x", label: "X", unitPriceCents: -1 }], { x: 1 }).estimatedSubtotalCents, null);
});
test("ignores invalid, inherited, duplicate and unknown selections", () => {
  const inherited = Object.create({ tap: 5 });
  inherited.shelf = 0;
  inherited.lamp = 101;
  assert.deepEqual(composeServiceQuote(services, inherited).rows, []);
  assert.equal(composeServiceQuote([...services, services[0]], { shelf: 1 }).rows.length, 1);
  for (const value of [NaN, Infinity, -1, 0, 1.5, 100, "2", null]) {
    assert.equal(serviceQuantity(value), 0);
  }
  assert.equal(serviceQuantity(99), 99);
});

import { readFileSync } from "node:fs";
test("Mestre pilot sends the composed service summary into the existing client funnel", () => {
  const source = readFileSync(new URL("../../src/components/site/MaridoDeAluguelPage.tsx", import.meta.url), "utf8");
  assert.match(source, /composeServiceQuote\(repairItems, selection\)/);
  assert.match(source, /clientKey="marido-de-aluguel"/);
  assert.match(source, /initialAnswers=\{serviceSummary \? \{ service: serviceSummary \} : undefined\}/);
  assert.match(source, /skipPrefilledSteps=\{Boolean\(serviceSummary\)\}/);
  assert.match(source, /quote\.rows\.map/);
  assert.match(source, /Valores sob avaliação/);
  assert.doesNotMatch(source, /wa\.me|api\.whatsapp\.com|unitPriceCents/);
});
