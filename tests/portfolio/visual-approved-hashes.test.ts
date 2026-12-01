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

  test("Home tablet/mobile approval is tied to the reviewed navigation evidence", () => {
    expect(home.evidence.runId).toBe(46589908526);
    expect(home.evidence.artifactId).toBe(15459595808);
    expect(home.evidence.artifactDigest).toBe("sha256:98dbf0cfae9f8ca188dc57e917ea500e596612a32c225a5d05d283108db6bb74");
    expect(home.evidence.headSha).toBe("3abd52e4c51178a9ad50aae678d470f032f10d7c");
    expect(Object.keys(home.viewports).sort()).toEqual(["mobile", "tablet"]);
    expect(home.viewports.tablet.pixelSha256).toBe("f830100b7516995a5c5379ca5446ee2b87adfa9c84227dd1c79cdca75c155047");
    expect(home.viewports.mobile.pixelSha256).toBe("c2a420075451d12f24f06fbbd8caddef2cd4ccfe0b93d021b6e9a3329e69616f");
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
