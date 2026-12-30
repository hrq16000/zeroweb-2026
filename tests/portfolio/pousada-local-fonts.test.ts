import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

describe("Pousada — local fonts preserve the approved design without remote render blocking", () => {
  test("route owns identical licensed Latin fonts and retains the real hero preload", () => {
    const route = readFileSync("src/routes/portfolio.$slug.tsx", "utf8");
    const start = route.indexOf('if (loaderData?.slug === "pousada-azul-atlantica")');
    expect(start).toBeGreaterThan(-1);
    const head = route.slice(start, route.indexOf("// Descoberta editorial",start));
    expect(head).not.toContain("fonts.googleapis.com");
    expect(head).toContain('id:"paa-local-fonts"');
    expect(head).toContain('font-family:"DM Sans";font-style:normal;font-weight:400 800;font-display:swap');
    expect(head).toContain('font-family:"Playfair Display";font-style:normal;font-weight:500 700;font-display:swap');
    expect(head).toContain('href:"/fonts/tapera-velha/dm-sans-latin.woff2"');
    expect(head).toContain('href:"/fonts/tapera-velha/playfair-latin-500-700.woff2"');
    expect(head).toContain('href:"/images/pousada-azul-atlantica/hero.webp",fetchPriority:"high"');
    const hash = (file: string) => createHash("sha256").update(readFileSync("public/fonts/tapera-velha/"+file)).digest("hex");
    expect(hash("dm-sans-latin.woff2")).toBe("9fea608a947e67020c33cad9a6fe3d60c54119dfb8cff87768a8117a15ed7543");
    expect(hash("playfair-latin-500-700.woff2")).toBe("e0c764a8e9e1cce92163c55bac4b2ad6cd4cf8c696ce2289ab5c41565e65b7e2");
  });
});
