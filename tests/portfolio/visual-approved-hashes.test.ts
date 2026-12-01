import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

describe("aprovação visual criptográfica", () => {
  const approvals = JSON.parse(readFileSync("tests/visual/approved-hashes.json", "utf8"));
  const source = readFileSync("scripts/playwright-visual-regression.mjs", "utf8");
  const item = approvals["ag-electrical-services"];
  const home = approvals["home"];

  test("aceitação exige hash exato de pixels, sem alterar o threshold", () => {
    expect(source).toContain('const threshold = Number(process.env.VISUAL_THRESHOLD ?? 0.02)');
    expect(source).toContain("approvedPixelReference");
    expect(source).toContain('createHash("sha256")');
  });

  test("Home desktop/tablet/mobile approval is tied to the reviewed R1 evidence", () => {
    expect(home.evidence.runId).toBe(46594686714);
    expect(home.evidence.artifactId).toBe(15461850006);
    expect(home.evidence.artifactDigest).toBe("sha256:8decc805fc1517197be758bceeb1524880ef84ae787fa9d0a9be4af541e0c73c");
    expect(home.evidence.headSha).toBe("dfe1f8ce57a62421ab4935bf0d7a8db242f30ff3");
    expect(Object.keys(home.viewports).sort()).toEqual(["desktop", "mobile", "tablet"]);
    expect(home.viewports.desktop.pixelSha256).toBe("e54c185a2640ffea9e2f987fc5697cc6cccd2cfdc86525f1bc2f98582a1dfe5c");
    expect(home.viewports.tablet.pixelSha256).toBe("3156564ff01c9618941172f390e064e8bb1eefe0942532ce45578f10823c7f11");
    expect(home.viewports.mobile.pixelSha256).toBe("1cf06f43d0f89af9fef7e1993e6186a0533a710db3f8f98181628f37cb27f02c");
  });

  test("evidência A&G é rastreável ao run revisado", () => {
    expect(item.evidence.runId).toBe(36505601849);
    expect(item.evidence.artifactId).toBe(11009260617);
    expect(item.evidence.headSha).toBe("f4fb77e3383a0fd44befa01c34b1f7ee2709ca51");
  });

  test("desktop, tablet e mobile usam somente hashes SHA-256 completos", () => {
    expect(Object.keys(item.viewports).sort()).toEqual(["desktop", "mobile", "tablet"]);
    for (const viewport of Object.values(item.viewports) as Array<{ pixelSha256: string; width: number; height: number }>) {
      expect(viewport.pixelSha256).toMatch(/^[a-f0-9]{64}$/);
      expect(viewport.width).toBeGreaterThan(0);
      expect(viewport.height).toBeGreaterThan(0);
    }
  });
});
