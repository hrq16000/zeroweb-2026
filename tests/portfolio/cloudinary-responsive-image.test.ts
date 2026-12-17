import { describe, expect, test } from "bun:test";
import { buildCloudinaryResponsiveSrcSet } from "../../src/lib/cloudinary-responsive-image";

describe("Cloudinary responsive image candidates", () => {
  const source = "https://res.cloudinary.com/dqnwlodjs/image/upload/c_limit,w_525/q_auto:eco/v1797404541/0web/portfolios/tapera-velha/pizza.webp";

  test("replaces only the width while preserving quality, version and asset", () => {
    expect(buildCloudinaryResponsiveSrcSet(source, [240, 360, 525])).toBe([
      "https://res.cloudinary.com/dqnwlodjs/image/upload/c_limit,w_240/q_auto:eco/v1797404541/0web/portfolios/tapera-velha/pizza.webp 240w",
      "https://res.cloudinary.com/dqnwlodjs/image/upload/c_limit,w_360/q_auto:eco/v1797404541/0web/portfolios/tapera-velha/pizza.webp 360w",
      "https://res.cloudinary.com/dqnwlodjs/image/upload/c_limit,w_525/q_auto:eco/v1797404541/0web/portfolios/tapera-velha/pizza.webp 525w",
    ].join(", "));
  });

  test("adds a width-limited transform when the Cloudinary URL has no width", () => {
    expect(buildCloudinaryResponsiveSrcSet(
      "https://res.cloudinary.com/demo/image/upload/q_auto/v123/foto.webp",
      [320],
    )).toContain("/image/upload/c_limit,w_320/q_auto/v123/foto.webp 320w");
  });

  test("rejects untrusted hosts, non-image URLs and unsafe width arrays", () => {
    expect(buildCloudinaryResponsiveSrcSet("https://example.com/image/upload/v1/foto.webp", [320])).toBeUndefined();
    expect(buildCloudinaryResponsiveSrcSet("https://res.cloudinary.com/demo/video/upload/v1/foto.webp", [320])).toBeUndefined();
    for (const widths of [[], [360, 240], [240, 240], [32], [2500], [240, 320, 360, 480, 560, 640, 720]]) {
      expect(buildCloudinaryResponsiveSrcSet(source, widths)).toBeUndefined();
    }
  });
});
