import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const page = readFileSync(
  new URL("../src/content/posicionamento-ia-r7.html", import.meta.url),
  "utf8",
);

describe("GEO Intelligence 360° R8 campaign contract", () => {
  it("preserves the approved opening and adds the dedicated story experience", () => {
    expect(page).toContain('id="inicio"');
    expect(page).toContain('id="entregas"');
    expect(page).toContain('id="jornada"');
    expect(page).toContain('id="r8SoundToggle"');
    expect(page).toContain('id="processo"');
  });

  it("routes campaign CTAs to the dedicated GEO funnel, not generic contact", () => {
    expect(page).toContain("/funnel-geo-intelligence-360");
    expect(page).not.toContain("https://0web.com.br/contato?purpose=proposal&amp;source=geo-intelligence-360");
  });

  it("keeps sound opt-in and provides a reduced-motion fallback", () => {
    expect(page).toContain('aria-pressed="false"');
    expect(page).toContain('soundToggle.addEventListener("click", toggleSound)');
    expect(page).toContain("@media (prefers-reduced-motion: reduce)");
  });
});
