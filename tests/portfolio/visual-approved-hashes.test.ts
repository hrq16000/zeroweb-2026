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

  test("Home keeps historical R1 evidence and pins the current reviewed pixels", () => {
    const r1 = home.history[0];
    expect(r1.evidence.runId).toBe(46594686714);
    expect(r1.evidence.artifactId).toBe(15461850006);
    expect(r1.evidence.artifactDigest).toBe("sha256:8decc805fc1517197be758bceeb1524880ef84ae787fa9d0a9be4af541e0c73c");
    expect(r1.evidence.headSha).toBe("dfe1f8ce57a62421ab4935bf0d7a8db242f30ff3");
    expect(r1.viewports.desktop.pixelSha256).toBe("e54c185a2640ffea9e2f987fc5697cc6cccd2cfdc86525f1bc2f98582a1dfe5c");
    expect(home.evidence.runId).toBe(49045178633);
    expect(home.evidence.artifactId).toBe(16647310898);
    expect(home.evidence.headSha).toBe("ea174d9d2d654b4a0279670130074931a0c16a95");
    expect(Object.keys(home.viewports).sort()).toEqual(["desktop", "mobile", "tablet"]);
    expect(home.viewports.desktop.pixelSha256).toBe("1894851e2691068ddf8c9ed843ac800cfb9cffe486d9a447e57482839de59660");
    expect(home.viewports.tablet.pixelSha256).toBe("ddd43fdca9f4d0eefa5dd5dd2d15a7f388b26bceea01fc2fb38d144fb81fe5ef");
    expect(home.viewports.mobile.pixelSha256).toBe("4877fb38eb773a7adc53bfe55781520f62d116ca32dbd098ac3016c4b0128824");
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
