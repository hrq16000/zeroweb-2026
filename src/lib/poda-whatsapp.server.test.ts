import { describe, expect, it } from "bun:test";
import { handlePodaWhatsAppRedirect } from "./poda-whatsapp.server";

describe("Poda & Lenha public WhatsApp handoff", () => {
  it("encaminha lenha ao número da placa com contexto revisado", () => {
    const request = new Request(
      "https://0web.com.br/r/whatsapp/portfolio-poda-arvores-curitiba?service=Lenha%20de%20eucalipto&place=Ch%C3%A1cara&detail=2%20a%205%20pacotes&purpose=Churrasqueira",
    );
    const response = handlePodaWhatsAppRedirect(request);
    expect(response.status).toBe(302);
    expect(response.headers.get("cache-control")).toBe("no-store");
    const destination = new URL(response.headers.get("location") ?? "");
    expect(destination.hostname).toBe("wa.me");
    expect(destination.pathname).toBe("/5541998145163");
    const text = destination.searchParams.get("text") ?? "";
    expect(text).toContain("Churrasqueira");
    expect(text).toContain("https://0web.com.br/portfolio/poda-arvores-curitiba");
    expect(text).toContain("A página é linda, parabéns!");
    expect(text.endsWith("https://0web.com.br/servicos/criacao-de-sites")).toBe(true);
    expect(destination.searchParams.get("text")).toContain("2 a 5 pacotes");
  });

  it("encaminha poda com o motivo selecionado", () => {
    const request = new Request(
      "https://0web.com.br/r/whatsapp/portfolio-poda-arvores-curitiba?service=Poda%20de%20%C3%A1rvores&place=Resid%C3%AAncia&detail=Avaliar%20copa",
    );
    const response = handlePodaWhatsAppRedirect(request);
    expect(response.status).toBe(302);
    const destination = new URL(response.headers.get("location") ?? "");
    expect(destination.pathname).toBe("/5541998145163");
    expect(destination.searchParams.get("text")).toContain("Avaliar copa");
  });

  it("no domínio do cliente mantém o destino e não injeta a propaganda", () => {
    const request = new Request("https://poda.example/r/whatsapp/portfolio-poda-arvores-curitiba?service=Poda%20de%20%C3%A1rvores&place=Resid%C3%AAncia&detail=Avaliar%20copa");
    const response = handlePodaWhatsAppRedirect(request);
    const target = new URL(response.headers.get("location") ?? "");
    expect(target.pathname).toBe("/5541998145163");
    expect(target.searchParams.get("text")).toContain("Avaliar copa");
    expect(target.searchParams.get("text")).not.toContain("0WEB");
  });

  it("rejeita valores fora das opções do formulário", () => {
    const request = new Request(
      "https://0web.com.br/r/whatsapp/portfolio-poda-arvores-curitiba?service=Outro&place=Resid%C3%AAncia&detail=Qualquer",
    );
    expect(handlePodaWhatsAppRedirect(request).status).toBe(400);
  });
});
