import { describe, expect, test } from "bun:test";
import { isPortfolioInformationOnly, portfolioFormOwner, portfolioSubmissionAllowed } from "../../src/lib/portfolio-funnel-authorization";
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
    expect(list).toContain('destinationStatus: informationOnly ? "information_only" : destination ? "configured" : "lead_only"');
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
  test("demonstração estática não é lead-only e não pode ativar captação administrativa", () => {
    const server = read("src/lib/portfolio-funnel-admin.functions.ts");
    expect(server).toContain('const informationOnly = resolvePortfolioStandards(clientKey).staticPresentation');
    expect(server).toContain('if (resolvePortfolioStandards(clientKey).staticPresentation)');
    expect(server).toContain('if (data.status === "published" && resolvePortfolioStandards(clientKey).staticPresentation)');
  });
  test("isolamento de destino usa o proprietário do formulário e bloqueia demos reais", () => {
    const cfg = JSON.parse(read("src/config/portfolio-global-config.json"));
    const demos = Object.entries(cfg.overrides).filter(([, row]) => (row as {staticPresentation?: boolean}).staticPresentation);
    expect(demos.length).toBeGreaterThan(0);
    for (const [key] of demos) {
      expect(isPortfolioInformationOnly(key)).toBe(true);
      expect(portfolioSubmissionAllowed("funnel-service", key)).toBe(false);
      expect(portfolioSubmissionAllowed(`funnel-${key}`)).toBe(false);
      expect(portfolioSubmissionAllowed(`portfolio-${key}`, "dona-garimpeira-brecho")).toBe(false);
    }
    expect(portfolioFormOwner("funnel-dona-garimpeira-brecho")).toBe("dona-garimpeira-brecho");
    expect(portfolioSubmissionAllowed("funnel-dona-garimpeira-brecho", "relopar")).toBe(false);
    expect(portfolioSubmissionAllowed("funnel-service")).toBe(true);
    // Synthetic keys exercise only the pure policy; no lead or database write.
    const managed = { portfolio_managed: true, client_key: "managed-example" };
    expect(portfolioFormOwner("portfolio-managed-example", managed)).toBe("managed-example");
    expect(portfolioSubmissionAllowed("portfolio-managed-example", "managed-example", managed)).toBe(true);
    expect(portfolioSubmissionAllowed("portfolio-managed-example", "relopar", managed)).toBe(false);
    expect(portfolioSubmissionAllowed("portfolio-managed-other", null, managed)).toBe(false);
    expect(portfolioSubmissionAllowed("funnel-service", "managed-example")).toBe(false);
    expect(portfolioSubmissionAllowed("funnel-dona-garimpeira-brecho", "dona-garimpeira-brecho")).toBe(true);
    const funnel = read("src/lib/dynamic-funnel.functions.ts");
    expect(funnel.indexOf("if (!portfolioSubmissionAllowed(form.slug, data.client_metadata?.client_key, form.config_json))")).toBeLessThan(funnel.indexOf('.from("dynamic_form_leads")'));
    expect(funnel).toContain("if (isPortfolioInformationOnly(data.clientKey))");
    expect(read("src/lib/lead-intake.functions.ts")).toContain('if (isPortfolioInformationOnly("infinito-spa"))');
  });
  test("cadastro existente continua restrito a administradores", () => {
    const source = read("src/lib/portfolio-client-settings.functions.ts");
    expect(source).toContain(".middleware([requireSupabaseAuth])");
    expect(source).toContain("await assertAdmin(context.userId)");
    expect(source).toContain('row.project_kind === "managed"');
    expect(source).toContain('sanitizeManagedProject(row)?.funnelDeliveryMode === "whatsapp"');
  });
});
