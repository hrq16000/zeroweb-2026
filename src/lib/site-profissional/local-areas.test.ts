import { expect, test } from "bun:test";
import { areaAt, reverse } from "./detect";
import { localAreas, nearby } from "./local-areas";
import { byId } from "./catalogue";

test("R1: a malha da campanha corresponde à lista canônica do IBGE", () => {
  expect(nearby.length).toBe(6);
  for (const place of nearby) expect(place).toEqual(byId.get(place.id));
  expect(areaAt([-48.33, -10.18], localAreas)).toBeNull();
});

test("R1: GPS na região funciona até com rede indisponível", async () => {
  const signal = AbortSignal.abort();
  expect(await reverse([-49.27, -25.43], signal)).toEqual(byId.get(4106902));
  expect(await reverse([-49.205, -25.531], signal)).toEqual(byId.get(4125506));
});
