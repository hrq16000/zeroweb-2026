import { describe, expect, test } from "bun:test";
import { copyFileSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const read = (path: string) => readFileSync(path, "utf8");

const GATES = [
  "PORTFOLIO_INDIVIDUAL_SITE_GATE",
  "PORTFOLIO_ENTITY_GATE",
  "PORTFOLIO_LOCAL_SEO_GATE",
  "PORTFOLIO_MEDIA_RICHNESS_GATE",
  "PORTFOLIO_DISCOVERY_GRAPH_GATE",
  "PORTFOLIO_INDEXABILITY_GATE",
];

describe("portfolio como site individual — contrato operacional", () => {
  test("scaffold cria contrato v4 e os seis gates universais", () => {
    const source = read("scripts/scaffold-portfolio-client.mjs");
    expect(source).toContain("contractVersion: 4");
    expect(source).toContain("individualSiteContract");
    expect(source).toContain("docs/PORTFOLIO_INDIVIDUAL_SITE_SEO_STANDARD.md");
    for (const gate of GATES) expect(source).toContain(gate);
  });

  test("scaffold gate valida estado e exige evidência quando complete", () => {
    const source = read("scripts/validate-portfolio-scaffold.mjs");
    expect(source).toContain("INDIVIDUAL_SITE_CONTRACT_VERSION = 4");
    expect(source).toContain('state === "complete"');
    expect(source).toContain("complete sem evidência registrada");
    for (const gate of GATES) expect(source).toContain(gate);
  });

  test("readiness bloqueia READY/PUBLISH com contrato incompleto", () => {
    const source = read("scripts/check-portfolio-project-readiness.mjs");
    expect(source).toContain("Number(manifest.contractVersion ?? 0) >= INDIVIDUAL_SITE_CONTRACT_VERSION");
    expect(source).toContain("precisa estar complete/not_applicable antes de READY/PUBLISH");
    expect(source).toContain("gate estrutural não pode ser not_applicable");
    expect(source).toContain("portfolio publicado exige estado complete");
  });

  test("norma especializada documenta a execução operacional", () => {
    const source = read("docs/PORTFOLIO_INDIVIDUAL_SITE_SEO_STANDARD.md");
    expect(source).toContain("Execução operacional do contrato");
    expect(source).toContain("individualSiteContract");
    for (const gate of GATES) expect(source).toContain(gate);
  });
});

describe("cardápio Açaí Cremoso — SEO do documento incorporado", () => {
  test("mantém o iframe noindex e a rota do portfólio indexável", () => {
    const html = read("public/images/acai-cremoso/loja.html");
    const page = read("src/components/site/AcaiCremosoPage.tsx");
    const route = read("src/routes/portfolio.$slug.tsx");
    expect(html).toContain('<meta name="robots" content="noindex,follow,max-image-preview:large">');
    expect(html).toContain('<link rel="canonical" href="https://0web.com.br/portfolio/acai-cremoso">');
    expect(page).toContain('src="/images/acai-cremoso/loja.html"');
    const acaiHead = route.split('if (loaderData?.slug === "acai-cremoso")')[1].split("if (loaderData?.slug")[0];
    expect(acaiHead).toContain('content:"index,follow,max-image-preview:large"');
    expect(acaiHead).toContain('https://0web.com.br/portfolio/acai-cremoso');
  });

  test("validador real do Lovable valida o HTML e inspeciona a mídia local", () => {
    const root = mkdtempSync(join(tmpdir(), "0web-seo-lovable-"));
    const validator = resolve("scripts/validate-seo-images.mjs");
    const source = resolve("public/images/acai-cremoso");
    const target = join(root, "dist", "client", "images", "acai-cremoso");
    const htmlPath = join(target, "loja.html");
    const html = read(join(source, "loja.html"));
    const verify = () =>
      spawnSync("node", [validator], {
        cwd: root,
        encoding: "utf8",
        env: {
          ...process.env,
          SKIP_SEO_IMAGE_CHECK: "0",
          SEO_MIN_W: "1200",
          SEO_MIN_H: "630",
          SEO_ALLOWED_FORMATS: "jpeg,png,webp,avif",
        },
      });
    try {
      mkdirSync(target, { recursive: true });
      writeFileSync(htmlPath, html);
      copyFileSync(join(source, "copos.webp"), join(target, "copos.webp"));
      const valid = verify();
      expect(valid.status).toBe(0);
      expect(valid.stdout).toContain("1 page(s) validated");
      expect(valid.stdout).not.toContain("cannot verify locally");

      writeFileSync(htmlPath, html.replace(/<link rel="canonical"[^>]+>/, ""));
      const missingCanonical = verify();
      expect(missingCanonical.status).toBe(1);
      expect(missingCanonical.stderr).toContain("missing canonical");

      writeFileSync(htmlPath, html);
      copyFileSync(join(source, "logo.webp"), join(target, "copos.webp"));
      const smallImage = verify();
      expect(smallImage.status).toBe(1);
      expect(smallImage.stderr).toContain("too small");
    } finally {
      rmSync(root, { recursive: true, force: true });
    }
  });
});
