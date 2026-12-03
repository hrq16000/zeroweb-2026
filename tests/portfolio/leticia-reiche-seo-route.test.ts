import { describe, expect, it } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
import { isPublicPortfolioCatalogItem } from "@/lib/portfolio-public-catalog";
const read = (path: string) => readFileSync(path, "utf8");
describe("Letícia Reiche — demonstração pública não oficial", () => {
  it("permite acesso direto à demonstração canônica indexável", () => {
    const route = read("src/routes/portfolio-preview.leticia-reiche.tsx");
    const routeTree = read("src/routeTree.gen.ts");
    expect(route).toContain('createFileRoute("/portfolio-preview/leticia-reiche")');
    expect(route).not.toContain("isPreviewEnvironment");
    expect(route).not.toContain("throw notFound()");
    expect(route).toContain('rel: "canonical"');
    expect(route).toContain("index,follow,max-image-preview:large,max-snippet:-1");
    expect(routeTree).toContain("portfolio-preview/leticia-reiche");
    expect(routeTree.split("    | '/portfolio-preview/leticia-reiche'").length - 1).toBe(3);
    expect(existsSync("src/routes/portfolio.leticia-reiche.tsx")).toBe(false);
  });
  it("permite descoberta editorial sem aprovação comercial", () => {
    const item = JSON.parse(read("src/config/portfolio-catalog.json")).find((x: any) => x.slug === "leticia-reiche");
    const managed = JSON.parse(read("src/config/portfolio-project-manifests.json")).projects;
    const manifest = JSON.parse(read("docs/portfolio/drafts/leticia-reiche-manifest.json"));
    expect(managed["leticia-reiche"]).toBeUndefined();
    expect(item).toBeUndefined();
    const draft = JSON.parse(read("docs/portfolio/drafts/leticia-reiche-catalog.json"));
    expect(draft.status).toBe("draft"); expect(draft.live).toBe(true); expect(draft.indexable).toBe(true);
    expect(isPublicPortfolioCatalogItem(draft)).toBe(true);
    expect(manifest.slug).toBe("leticia-reiche");
    expect(manifest.stage).toBe("design"); expect(manifest.decision).toBe("PUBLIC_DEMO_AUTHORIZED_COMMERCIAL_PENDING");
    expect(manifest.publicationException.mode).toBe("public-editorial-indexable");
    expect(manifest.publicationException.authorizedPublicPresentation).toBe(true);
    expect(manifest.publicationException.indexable).toBe(true);
    expect(manifest.blockers.some((blocker: string) => blocker.startsWith("QA_PENDING"))).toBe(false);
    expect(manifest.blockers.some((blocker: string) => blocker.startsWith("CLIENT_APPROVAL_PENDING"))).toBe(true);
  });
  it("restringe o ambiente de QA local e verifica o aviso realmente exibido", () => {
    const runner = read("scripts/preview-prod.mjs");
    const visual = read("scripts/playwright-visual-regression.mjs");
    expect(runner).toContain('process.env.VERCEL_ENV === "preview"');
    expect(runner).toContain('PASSTHROUGH.VERCEL_ENV = "preview"');
    expect(runner).toContain('"--ip", "127.0.0.1"');
    expect(visual).toContain('page.locator("body").innerText()');
    expect(visual).toContain("prévia não informa caráter não oficial");
  });
  it("usa somente identidade autoral e remove campanha sem confirmação", () => {
    const page = read("src/components/site/LeticiaReichePreviewPage.tsx");
    const brand = JSON.parse(read("src/config/portfolio-brand-review.json")).projects["leticia-reiche"];
    expect(page).toContain("não é site oficial");
    expect(page).not.toMatch(/Jotform|jotform|iframe|Natal 2026|40%|Belford Roxo/);
    expect(brand.authored).toBe(true); expect(brand.brandReview).toBe("PENDING_CLIENT_APPROVAL");
    const assets = JSON.parse(read("src/config/portfolio-assets.json"));
    expect(assets.clients["leticia-reiche"]).toBeUndefined();
    expect(page).toContain("/images/leticia-reiche/logo.svg");
  });
});
