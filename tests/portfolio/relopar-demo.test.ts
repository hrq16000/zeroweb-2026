import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
const read = (path: string) => readFileSync(path, "utf8");
const slug = "relopar";
describe("Relopar public demonstration", () => {
  test("isolates demonstration and disables unverified destination", () => {
    const page = read("src/components/site/ReloparPage.tsx");
    const route = read("src/routes/portfolio.relopar.tsx");
    const contacts = JSON.parse(read("src/config/portfolio-whatsapp.json")).contacts;
    const form = JSON.parse(read("src/config/portfolio-hosted-form-registry.json")).forms[slug];
    expect(page).toContain('data-funnel-provider="local_demo"');
    expect(page).toContain('Revisar consulta');
    expect(page).toContain('Concluir simulação');
    expect(page).toContain('topic={title}');
    expect(page).not.toMatch(/<iframe|fetch\(|localStorage|sessionStorage|submitPublicLead|wa\.me/);
    expect(route).toContain('index,follow,max-image-preview:large,max-snippet:-1');
    expect(route).toContain('conversionNarrativeEnabled={false}');
    expect(route).toContain('contactFloatingEnabled={false}');
    expect(contacts[slug].whatsapp).toBeNull();
    expect(form.publicIntake).toBe(false);
  });
  test("keeps official catalog state, sitemap and assets separate", () => {
    const catalog = JSON.parse(read("src/config/portfolio-catalog.json"));
    const entry = catalog.find((item: {slug: string}) => item.slug === slug);
    expect(entry.status).toBe("draft");
    expect(entry.indexable).toBe(true);
    expect(read("src/lib/portfolio-site-registry.ts")).toMatch(/slug: "relopar"[^\n]+indexable: true/);
    expect(read("src/routeTree.gen.ts")).toContain("./routes/portfolio.relopar");
    expect(read("public/images/relopar/logo.svg")).toContain("<svg");
    expect(read("public/images/relopar/social-og.svg")).toContain("<svg");
  });
});
