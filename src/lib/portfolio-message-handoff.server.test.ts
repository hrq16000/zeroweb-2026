import { describe, expect, it } from "vitest";
import { handlePortfolioMessageHandoff } from "./portfolio-message-handoff.server";

const post = (body: URLSearchParams, origin = "https://0web.com.br") =>
  new Request("https://0web.com.br/portfolio/teste", { method: "POST", body, headers: { Origin: origin } });

describe("handoff da vitrine sem persistência", () => {
  it.each(["amadu-cafe", "barbearia-do-guizao", "fonte-construcoes-pintura"])("resolve o destino no servidor para %s", async (slug) => {
    const response = await handlePortfolioMessageHandoff(post(new URLSearchParams({ message: "Consulta revisada ✨ & café" })), slug);
    expect(response.status).toBe(303);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const target = new URL(response.headers.get("location")!);
    expect(target.origin).toBe("https://wa.me");
    expect(target.pathname).toMatch(/^\/55\d{11}$/);
    expect(target.searchParams.get("text")).toBe("Consulta revisada ✨ & café");
  });
  it("encaminha Gosto de Verão somente ao número informado", async () => {
    const response = await handlePortfolioMessageHandoff(post(new URLSearchParams({ message: "Consulta de sabores" })), "gosto-de-verao");
    expect(response.status).toBe(303);
    expect(new URL(response.headers.get("location")!).pathname).toBe("/5541920002931");
  });
  it("não aceita destino de outro site ou cliente desconhecido", async () => {
    const data = new URLSearchParams({ message: "Consulta" });
    expect((await handlePortfolioMessageHandoff(post(data, "https://example.com"), "amadu-cafe")).status).toBe(403);
    expect((await handlePortfolioMessageHandoff(post(data), "loja-inexistente")).status).toBe(404);
  });
  it("não encaminha mensagem vazia, duplicada ou maior que o limite", async () => {
    for (const data of [new URLSearchParams("message="), new URLSearchParams("message=A&message=B"), new URLSearchParams({message: "z".repeat(1801)})]) {
      const response = await handlePortfolioMessageHandoff(post(data), "amadu-cafe");
      expect(response.status).toBe(400);
      expect(response.headers.has("location")).toBe(false);
    }
  });
});


describe("Brechó do Vidro", () => {
  it("encaminha Brechó somente ao número confirmado após consentimento explícito", async () => {
    const body = new URLSearchParams({ message: "Consulta revisada: vidro 80 × 80 cm & espessura 8 mm", consent: "yes", phone: "5541920002931" });
    const response = await handlePortfolioMessageHandoff(post(body), "brecho-do-vidro");
    expect(response.status).toBe(303);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const target = new URL(response.headers.get("location")!);
    expect(target.origin).toBe("https://wa.me");
    expect(target.pathname).toBe("/5541984781959");
    expect(target.searchParams.get("text")).toBe(body.get("message"));
    for (const invalid of [new URLSearchParams({ message: "Consulta sem consentimento" }), new URLSearchParams("message=Consulta&consent=yes&consent=no")]) {
      const denied = await handlePortfolioMessageHandoff(post(invalid), "brecho-do-vidro");
      expect(denied.status).toBe(400);
      expect(denied.headers.has("location")).toBe(false);
    }
    for (const key of ["rota-888-pastelaria", "sorveteria-do-parque-ii", "bem-me-cotton"]) {
      const denied = await handlePortfolioMessageHandoff(post(body), key);
      expect(denied.status).toBe(404);
      expect(denied.headers.has("location")).toBe(false);
    }
  });
});
