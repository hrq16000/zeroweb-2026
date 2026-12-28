import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const css = readFileSync("src/styles/site-profissional.css", "utf8");
const motion = css.slice(css.indexOf("/* R12 | Movimento editorial"));
const route = readFileSync("src/routes/site-profissional.tsx", "utf8");

describe("0WEB R12 movimento editorial", () => {
  test("motion progressivo e isolado para preferência explícita", () => {
    expect(motion).toContain("@media (prefers-reduced-motion: no-preference)");
    expect(motion).toContain("animation-timeline: scroll(root block)");
    expect(motion).toContain("animation-timeline: view(block)");
    expect(motion).toContain("pointer-events: none");
    expect(motion).not.toMatch(/infinite|visibility:\s*hidden|display:\s*none|@import|url\(/);
    expect(motion).not.toMatch(/animation(?:-name)?:[^;]*sp-entry-/);
  });
  test("preserva CTA nativo e galeria existentes", () => {
    expect(route).toContain("siteProfessionalNativeAction(Route.useSearch())");
    expect(route).toContain("<CampaignGallery />");
    expect(route.match(/<SiteQuiz\b/g)?.length).toBe(1);
    expect(motion).toContain(".sp99 :is(.sp-entry-button, .sp-action):active");
  });
});
