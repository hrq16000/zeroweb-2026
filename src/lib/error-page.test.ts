import { describe, expect, it } from "bun:test";
import { renderErrorPage } from "./error-page";

describe("server error fallback page", () => {
  const html = renderErrorPage();

  it("uses the Portuguese locale and prevents indexing", () => {
    expect(html).toContain('<html lang="pt-BR">');
    expect(html).toContain('<meta name="robots" content="noindex,nofollow"');
  });

  it("keeps navigation and recovery actions available without the app bundle", () => {
    expect(html).toContain('href="/solucoes"');
    expect(html).toContain('href="/portfolio"');
    expect(html).toContain('href="/contato"');
    expect(html).toContain("Tentar novamente");
    expect(html).toContain('role="alert"');
  });
});
