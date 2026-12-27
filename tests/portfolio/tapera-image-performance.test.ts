import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";

const tapera = readFileSync("src/components/site/TaperaVelhaPage.tsx", "utf8");

describe("Tapera Velha — responsive slots", () => {
  it("selects existing Cloudinary widths without changing the menu assets", () => {
    const combo = tapera.match(/<PortfolioImage src=\{combo.image\}[^>]+\/>/)?.[0] ?? "";
    const pizza = tapera.match(/<PortfolioImage src=\{pizza.image\}[^>]+\/>/)?.[0] ?? "";
    expect(combo).toContain("cloudinaryWidths={[320, 480, 560]}");
    expect(pizza).toContain("cloudinaryWidths={[240, 320, 360]}");
    expect(combo).toContain("(min-width:1101px) calc(22vw - 12px)");
    expect(pizza).toContain("(min-width:1101px) calc(17.6vw - 11px)");
    expect(combo).toContain("(min-width:781px)");
    expect(pizza).toContain("(min-width:781px)");
    expect(0.22 * 1350 - 12).toBeLessThanOrEqual(320);
    expect(0.176 * 1350 - 11).toBeLessThanOrEqual(240);
  });
});
