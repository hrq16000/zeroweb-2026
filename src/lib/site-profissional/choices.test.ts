import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { qualified, needs, priorities, pair } from "./choices";
import { byId, cities } from "./catalogue";
import { areaAt } from "./detect";
import { nativeStep } from "./native.server";
import { suggestGeoIntelligenceMunicipalities } from "@/lib/geo-intelligence-location";

test("R1: pares IBGE e homônimos permanecem distintos", () => {
  expect(byId.size).toBe(cities.length);
  expect(pair(byId.get(4106902)!)).toBe("Curitiba/PR");
  expect(pair(byId.get(1721000)!)).toBe("Palmas/TO");
  const options = suggestGeoIntelligenceMunicipalities("palmas", cities).map(
    pair,
  );
  expect(options).toContain("Palmas/TO");
  expect(options).toContain("Palmas/PR");
  expect(
    suggestGeoIntelligenceMunicipalities("Curitiba/TO", cities),
  ).toHaveLength(0);
});
test("R1: descarta GPS fora da área ou em áreas ambíguas", () => {
  const polygon: Parameters<typeof areaAt>[1][number] = {
    properties: { codarea: "41" },
    geometry: {
      type: "Polygon",
      coordinates: [
        [
          [0, 0],
          [0, 5],
          [5, 5],
          [5, 0],
          [0, 0],
        ],
      ],
    },
  };
  expect(areaAt([1, 1], [polygon])).toBe("41");
  expect(areaAt([6, 1], [polygon])).toBeNull();
  expect(areaAt([1, 1], [polygon, polygon])).toBeNull();
});
test("R2/R3: não aceitar respostas livres nem combinações incompatíveis", () => {
  expect(qualified(needs[1], "Serviços", "Deixar rápido/profissional")).toBe(
    true,
  );
  expect(qualified(needs[0], "Serviços", "Deixar rápido/profissional")).toBe(
    false,
  );
  expect(qualified(needs[0], "Outro", priorities(needs[0])[0])).toBe(false);
  expect(qualified("livre", "Saúde", "Credibilidade")).toBe(false);
});
test("R1–R3: mesmos acessos, busca sem resposta livre, sem formulário antigo", () => {
  const page = readFileSync("src/routes/site-profissional.tsx", "utf8");
  const quiz = readFileSync("src/lib/site-profissional/Quiz.tsx", "utf8");
  expect(page.match(/onClick=\{openRequest\}/g)?.length).toBeGreaterThanOrEqual(
    3,
  );
  expect(page + quiz).not.toMatch(
    /Digite sua cidade|<textarea|O que sua empresa faz\?/i,
  );
  expect(quiz).toContain('type="search"');
  const inputs = quiz.match(/<input\b[^>]*>/g) ?? [];
  for (const input of inputs.filter((x) =>
    /name="(segment|services|city|priority|ibge)"/.test(x),
  ))
    expect(input).toContain('type="hidden"');
  expect(quiz).toContain("max={5}");
});
test("R1–R3: HTML sem JS respeita a mesma sequência e lista fechada", async () => {
  const request = new Request(
    "https://0web.com.br/api/public/site-profissional",
    {
      headers: {
        "cf-ipcountry": "BR",
        "cf-ipcity": "Palmas",
        "cf-region-code": "TO",
      },
    },
  );
  const fields = { services: needs[1], segment: "Serviços" };
  const middle = await nativeStep(request, fields).text();
  expect(middle).toContain("Palmas/TO");
  expect(middle).toContain("Passo 3 de 5");
  expect(middle).not.toContain('name="phone"');
  const last = await nativeStep(request, {
    ...fields,
    ibge: "1721000",
    priority: "Credibilidade",
  }).text();
  expect(last).toContain("Passo 5 de 5");
  expect(last).toContain('type="tel"');
  expect(last).not.toContain("<textarea");
});
