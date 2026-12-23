import { describe, expect, test } from "bun:test";
import { readFileSync, statSync } from "node:fs";
import { resolve } from "node:path";

const source = readFileSync(resolve(__dirname, "../../src/routes/servicos.site-express.tsx"), "utf8");
describe("Site Express — contrato comercial e SEO", () => {
  test("mantém uma única compra e uma única orientação na oferta hero", () => {
    const hero = source.slice(source.indexOf('className="sx-hero"'), source.indexOf('id="exemplos"'));
    expect(source.match(/<ServicePurchasePanel\b/g)?.length).toBe(1);
    expect(source.match(/<ProductActionGate\b/g)?.length).toBe(1);
    expect(hero).toContain('id="comprar"');
    expect(hero).toContain("<ServicePurchasePanel");
    expect(hero).toContain("<ProductActionGate");
    expect(source).toContain("SITE_EXPRESS_PRICE.toFixed(2)");
    expect(hero).toContain("no primeiro ano");
    expect(hero).toContain("R$ 29/mês");
  });
  test("não duplica a rota e usa mídia real da vitrine, explicitamente editorial", () => {
    expect(source).toContain('createFileRoute("/servicos/site-express")');
    expect(source).toContain('rel: "canonical", href: URL');
    expect(source).toContain('property: "og:image", content: SOCIAL');
    expect(source).toContain('name: "twitter:image", content: SOCIAL');
    expect(statSync(resolve(__dirname, "../../public/images/servicos/site-express-r1-social.jpg")).size).toBeGreaterThan(0);
    expect(source).toContain("Projetos demonstrativos da vitrine 0WEB");
    expect(source).not.toContain("100% de uptime");
    expect(source).not.toContain("Agências cobram R$");
    expect(source).toContain("SITE_EXPRESS_FAQ as FAQ");
  });
});
