import { test, expect } from "bun:test";
import {
  jkMenu,
  jkCategories,
  jkOrder,
  normalizeJkCart,
  jkSearch,
  jkOrigin,
  jkOrderOrigin,
} from "../../src/lib/jk-order";
test("all 23 variants, seven categories and exact supplied prices", () => {
  expect(jkMenu.length).toBe(23);
  expect(jkCategories.length).toBe(7);
  expect(new Set(jkMenu.map((p) => p.id)).size).toBe(23);
  expect(jkMenu.map((p) => p.cents)).toEqual([
    1000, 1200, 1200, 900, 900, 900, 900, 900, 1400, 300, 300, 300, 300, 100, 100, 100, 100, 100,
    350, 350, 350, 100, 200,
  ]);
});
test("cart quantity and integer cents", () => {
  expect(jkOrder({ "pao-tradicional": 2, "mp-carne": 3, "ch-amendoim": 1 }).cents).toBe(3250);
  expect(jkOrder({ "pao-tradicional": 2, "mp-carne": 3, "ch-amendoim": 1 }).count).toBe(6);
  expect(
    normalizeJkCart({ "pao-tradicional": -1, "mp-carne": 1.5, "ch-amendoim": 10000, unknown: 10 }),
  ).toEqual({ "ch-amendoim": 999 });
  expect(jkOrder({}).cents).toBe(0);
});
test("search and sanitized attribution", () => {
  expect(jkSearch(" Chinéque ")).toBe("chineque");
  expect(
    jkOrigin(
      "https://0web.com.br/portfolio/jk-delicias-gourmet?utm_source=instagram&email=private@example.com",
    ),
  ).toBe("https://0web.com.br/portfolio/jk-delicias-gourmet?utm_source=instagram");
});

import { buildJkHandoff } from "../../deploy/jk-delicias-gourmet/order";
test("direct handoff recalculates prices, requires consent and complete delivery address", () => {
  const data = {
    cart: { "pao-tradicional": 2, "mp-carne": 3, "ch-amendoim": 1 },
    name: "Teste",
    mode: "entrega",
    address: {
      street: "Rua de Teste",
      number: "123",
      district: "Bairro Teste",
      city: "São José dos Pinhais",
    },
    consent: true,
  };
  const result = buildJkHandoff({ ...data, subtotalCents: 1 });
  expect(result.subtotalCents).toBe(3250);
  const url = new URL(result.redirect);
  expect(url.hostname).toBe("wa.me");
  expect(url.pathname).toBe("/554198798191");
  expect(url.searchParams.get("text")).toContain("32,50");
  expect(url.searchParams.get("text")).toContain("Rua de Teste");
  expect(() => buildJkHandoff({ ...data, consent: false })).toThrow();
  expect(() => buildJkHandoff({ ...data, address: { street: "Rua" } })).toThrow();
  expect(() => buildJkHandoff({ ...data, cart: {} })).toThrow();
});

test("handoff carries only canonical attribution, without unrelated query or URL credentials", () => {
  const source = "https://user:pass@preview.example/any?utm_source=instagram&utm_campaign=cardapio&email=private@example.com&cta=floating-cart";
  const canonical = "https://0web.com.br/portfolio/jk-delicias-gourmet?utm_source=instagram&utm_campaign=cardapio&cta=floating-cart";
  expect(jkOrderOrigin(source)).toBe(canonical);
  expect(jkOrderOrigin("not a URL")).toBe("https://0web.com.br/portfolio/jk-delicias-gourmet");
  const result = buildJkHandoff({ cart: { "pao-tradicional": 1 }, name: "Teste", mode: "retirada", consent: true, pageUrl: source });
  const message = new URL(result.redirect).searchParams.get("text")!;
  expect(message).toContain("Origem: " + canonical);
  expect(message).not.toContain("private@example.com");
  expect(message).not.toContain("user:pass");
});
