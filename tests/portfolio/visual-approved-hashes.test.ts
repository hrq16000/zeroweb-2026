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

  test("as 29 diferenças revisadas usam exclusivamente hashes exatos", () => {
    const expected = [
      ["dyzpromo","desktop","c0ec62d7ab05231ced4391b943106d1d4faabba9d2f08561ce3bb8ab98bbcc34"],
      ["studio-de-cilios","desktop","1296297b96632db33bb0d6dd2e8c02ce3e988fc72b0272257722b3eb17045cb8"],
      ["refrigeracao-maresia","desktop","f77e5458bbc8022c74e292b5a3b5bfb50432c48cd4413c4a8a97367f9b06b54c"],
      ["lk-alvenaria","desktop","15429723624ef80bc74a37e524f438ade804d40c6299fd9d763b68680b798b13"],
      ["lucas-arruma-maquina-lavar","desktop","531fd94612770be9e7a99fe00c8d2aeadd08d9ff76feb5e227742a222344871e"],
      ["espaco-cih-luh","desktop","97599f9422e680b4e71c4ed11b186f81fd148406b9e1306165a104049ea22d6b"],
      ["diego-montador-moveis","desktop","2c2f5fd9d4b8735496787c97e9b807971e7845f31d118ea0557f432c6931027b"],
      ["eletrovale-eletromecanica","desktop","24dbc9ec17d58bf10107d5ef050e7f17031b76d41bed129b8470401a6b3dd44a"],
      ["eletro-solucoes-eficazes","desktop","eaa0804176d99ac2db93808e3928196fb09b53b28c16e47e42fc73b52f0e56d7"],
      ["paulo-mestre-de-obras","desktop","3a0fb26c13283dae2b376950a767cacc184fb5955efd4ac757b7fd9ab81a4c87"],
      ["refrigeracao-maresia","tablet","1416e7903f9ab5ac089599a831cd4ac0c8669845286ff28072974974599fd388"],
      ["lk-alvenaria","tablet","26cfe5004a066789ddf9476108a3e6c6d442297f643329cbedde6d710a1f9fbd"],
      ["lucas-arruma-maquina-lavar","tablet","4c56166ee894fba6c756c80ed7cd4e8335996e1b966bf638f8cd78e9bf742ca1"],
      ["studio-de-cilios","tablet","894b6e8d71c67f706940b420b4fc706bd2c43cb7f5c47b4d011c7438b6b6a148"],
      ["paulo-mestre-de-obras","tablet","decc2ccbd76cb3c517b85aeb7c5b10bc8f759705fd11d1356c468fea2969eaf1"],
      ["espaco-cih-luh","tablet","ee6104ca93a99247ab1b6ea3db7d1cf6f3c4f51d16ddc1e77fe2da29a6b75de8"],
      ["diego-montador-moveis","tablet","987a9a56e6202bc40707bc593de63705ff56aa3f5d079850699dabb7aff0d3e7"],
      ["eletrovale-eletromecanica","tablet","cf85188a1ed19e14f9191cd26dd5932d5f9d041db6e7f5e11caf93cc9185918a"],
      ["eletro-solucoes-eficazes","tablet","070e5335c8e3bdf7d3ba8f8befa4c28c1f5c8fb5a8cba60556cb86145078062f"],
      ["refrigeracao-maresia","mobile","ca7c209c5f6344be609ae517c2ebd6e5f73cd38b58ef2b5907248e5eafad1070"],
      ["studio-de-cilios","mobile","aa00ad124e82a715d3584ef0f43d3573a67a543df1351d0f594864ff83a4ac33"],
      ["lk-alvenaria","mobile","f47672dad2b75775daf44178219af4841cd9a40762b891d120316d976773b764"],
      ["lucas-arruma-maquina-lavar","mobile","6b90dedb57338fefa7c1ba430ff84d5b35e6fe0a8fcb28a8532607370ead147f"],
      ["paulo-mestre-de-obras","mobile","fd3bcb95f2c6fa7bbe2ad9dc1767d2c6eb0182edf17dd9f5d656eab92d9f480b"],
      ["ecommerce-on","mobile","37de33f5da1c8ac424357f7bdf45b13346e7b2c97430e714470f4543d568b664"],
      ["espaco-cih-luh","mobile","377ed4019977932556572f4318bbf4b66988e7e559f0b52e237cf8880db4fcda"],
      ["diego-montador-moveis","mobile","5e5e8e8da48749a337569ae97526daf9c5d224926baa61b8ad7e5426580846dd"],
      ["eletrovale-eletromecanica","mobile","a564aaad8c0d064ea9c4c579b8d814b5af7baca8840c1bf6d6c08e7aa6a79254"],
      ["eletro-solucoes-eficazes","mobile","aa7a4055e2ea383cf90030bdf5388f6edce3beee49f4fa310d9a3c4e6729f1b4"],
    ];
    const sizes: Record<string, [number, number]> = { desktop: [1280, 900], tablet: [834, 1112], mobile: [393, 852] };
    for (const [slug, viewport, hash] of expected) {
      const reference = approvals[slug].viewports[viewport];
      expect([reference.width, reference.height]).toEqual(sizes[viewport]);
      const variants = reference.pixelSha256s ?? [reference.pixelSha256];
      expect(variants).toContain(hash);
      expect(variants.every((value: string) => /^[a-f0-9]{64}$/.test(value))).toBe(true);
    }
    expect(approvals.dyzpromo.viewports.desktop.pixelSha256s).toHaveLength(4);
    expect(source).toContain("approvedHashesForViewport.includes(pixelSha256(png))");
    expect(source).toContain("Number(approval.width) === png.width");
    expect(source).toContain("Number(approval.height) === png.height");
  });

  test("Doce Coração aprova somente o tablet editorial revisado, sem trocar baseline", () => {
    const approved = approvals["panificadora-doce-coracao-santo-antonio"];
    expect(approved.evidence.runId).toBe(47050434364);
    expect(approved.evidence.artifactId).toBe(15693136306);
    expect(approved.evidence.artifactDigest).toBe("sha256:e0af5da3cc2e48494c82f6190c98ef25cd6cca0cd6f604989681f70b0933b6ca");
    expect(approved.evidence.headSha).toBe("c6233cf65c94c8a7975b27b66e6ec772aee46178");
    expect(Object.keys(approved.viewports)).toEqual(["tablet"]);
    expect(approved.viewports.tablet).toEqual({
      width: 834,
      height: 1112,
      pixelSha256: "6fcc9921c821f1a63dec2f79ae44ff38a8781b0e17a4f5adabe5d163c1299b21",
    });
  });

  test("capturas sem baseline são inventariadas sem aprovação e máscaras mantêm teste independente", () => {
    expect(source).toContain("missingReferences.push");
    expect(source).toContain("SEM REFERÊNCIA HISTÓRICA");
    expect(source).toContain("coverage.json");
    const workflow = readFileSync(".github/workflows/portfolio-gates.yml", "utf8");
    expect(workflow).toContain("Contrato de mídias administradas (fixtures existentes)");
    expect(workflow).toContain("node scripts/playwright-portfolio-runtime-visual-fixtures.mjs");
    expect(workflow).toContain('PORTFOLIO_RUNTIME_VISUAL_FIXTURES: "1"');
  });
});
