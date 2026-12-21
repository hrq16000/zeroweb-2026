import { describe, expect, test } from "bun:test";
import { geoCampaignHref } from "./geo-campaign-links";

describe("geoCampaignHref", () => {
  test("gera link da landing com atribuição institucional", () => {
    expect(geoCampaignHref("Home Feature")).toBe(
      "/posicionamento-ia?utm_source=0web&utm_medium=internal&utm_campaign=geo-intelligence-360&utm_content=home-feature",
    );
  });

  test("normaliza caracteres e usa fallback para posicionamento vazio", () => {
    expect(geoCampaignHref("Header / Desktop Menu")).toContain("utm_content=header-desktop-menu");
    expect(geoCampaignHref("***")).toContain("utm_content=institutional");
  });
});
