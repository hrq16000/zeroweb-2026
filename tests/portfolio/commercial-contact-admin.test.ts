import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const read = (path: string) => readFileSync(path, "utf8");
describe("Contato comercial: painel autorizado e triagem pública preservada", () => {
  test("destino completo vem do próprio clientKey depois da autorização admin", () => {
    const server = read("src/lib/portfolio-funnel-admin.functions.ts");
    const list = server.slice(server.indexOf("export const listPortfolioFunnels"), server.indexOf("const provisionSchema"));
    expect(list).toContain(".middleware([requireSupabaseAuth])");
    expect(list.indexOf("await assertAdmin(context.userId)")).toBeGreaterThan(-1);
    expect(list.indexOf("await assertAdmin(context.userId)")).toBeLessThan(list.indexOf("destinationNumber: destination"));
    expect(list).toContain("resolveVersionedPortfolioWhatsApp(clientKey)");
    expect(list).toContain('destinationStatus: destination ? "configured" : "lead_only"');
  });
  test("ambas as telas mostram a fonte canônica sem máscara obrigatória", () => {
    const portfolios = read("src/routes/_authenticated/app.funis.portfolios.tsx");
    const numbers = read("src/routes/_authenticated/app.funis.numeros.tsx");
    expect(portfolios).toContain("{row.destinationNumber}");
    expect(portfolios).not.toContain("{row.destinationMasked}");
    expect(numbers).toContain("useServerFn(listPortfolioFunnels)");
    expect(numbers).toContain('r.destinationNumber ?? "—"');
    expect(numbers).toContain("r.managed_recipient_active");
  });
  test("cadastro existente continua restrito a administradores", () => {
    const source = read("src/lib/portfolio-client-settings.functions.ts");
    expect(source).toContain(".middleware([requireSupabaseAuth])");
    expect(source).toContain("await assertAdmin(context.userId)");
    expect(source).toContain('row.project_kind === "managed"');
  });
});
