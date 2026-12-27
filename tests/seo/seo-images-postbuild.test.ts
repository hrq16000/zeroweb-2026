import { describe, expect, test } from "bun:test";
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import sharp from "sharp";

const validator = resolve("scripts/validate-seo-images.mjs");
const embeddedMenu = readFileSync("public/images/acai-cremoso/loja.html", "utf8");

async function validate(html: string, width = 1200) {
  const cwd = mkdtempSync(join(tmpdir(), "seo-images-test-"));
  try {
    const client = join(cwd, "dist/client");
    mkdirSync(join(client, "images/acai-cremoso"), { recursive: true });
    writeFileSync(join(client, "images/acai-cremoso/loja.html"), html);
    await sharp({ create: { width, height: 630, channels: 3, background: "white" } })
      .png().toFile(join(client, "images/social.png"));
    const env = { ...process.env };
    delete env["SKIP_SEO_IMAGE_CHECK"];
    delete env["SEO_MIN_W"];
    delete env["SEO_MIN_H"];
    delete env["SEO_ALLOWED_FORMATS"];
    const result = spawnSync("node", [validator], { cwd, env, encoding: "utf8" });
    return {
      status: result.status,
      output: result.stdout + result.stderr,
      report: JSON.parse(readFileSync(join(cwd, "dist/seo-report.json"), "utf8")),
    };
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
}

const indexable = `<title>Site</title>
<meta name="description" content="Descrição">
<link rel="canonical" href="https://0web.com.br/portfolio/teste">
<meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:image" content="https://0web.com.br/images/social.png">
<meta name="twitter:image" content="https://0web.com.br/images/social.png">`;

describe("SEO image postbuild scope", () => {
  test("excludes the real noindex embedded menu without disabling validation", async () => {
    const result = await validate(embeddedMenu);
    expect(result.status).toBe(0);
    expect(result.report.skippedNoindex).toBe(1);
    expect(result.report.validatedPages).toBe(0);
  });

  test("recognizes reordered, quoted and case-insensitive noindex attributes", async () => {
    const result = await validate(`<meta content='NOINDEX, follow' NAME='ROBOTS'>`);
    expect(result.status).toBe(0);
    expect(result.report.skippedNoindex).toBe(1);
  });

  test("still rejects indexable pages missing sharing images", async () => {
    const result = await validate(`<title>Site</title><meta name=robots content=index>`);
    expect(result.status).toBe(1);
    expect(result.output).toContain("missing og:image");
    expect(result.output).toContain("missing twitter:image");
    expect(result.report.skippedNoindex).toBe(0);
  });

  test("resolves Nitro client images locally instead of treating them as external", async () => {
    const result = await validate(indexable);
    expect(result.status).toBe(0);
    expect(result.report.validatedPages).toBe(1);
    expect(result.report.warnings).toEqual([]);
  });

  test("still rejects undersized local images in Nitro output", async () => {
    const result = await validate(indexable, 600);
    expect(result.status).toBe(1);
    expect(result.output).toContain("too small 600x630");
    expect(result.report.warnings).toEqual([]);
  });
});