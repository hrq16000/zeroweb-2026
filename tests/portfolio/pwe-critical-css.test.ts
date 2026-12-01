import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

describe("critical CSS and shell for Presença Web Essencial", () => {
  const root = readFileSync("src/routes/__root.tsx", "utf8");
  const pweCss = readFileSync("src/styles/pwe.css", "utf8");
  const globalShell = readFileSync("src/components/site/GlobalAppShell.tsx", "utf8");

  test("PWE loads only its route-scoped Tailwind stylesheet", () => {
    expect(root).toContain('String(match.routeId) === "/presenca-web-essencial"');
    expect(root).toContain("href: isPwe ? pweCss : appCss");
    expect(root).toContain("{isPwe ? (");
    expect(root).toContain("<Outlet />");
    expect(pweCss).toContain('@source "../routes/presenca-web-essencial.tsx"');
    expect(pweCss).toContain('@source "../components/ui/dialog.tsx"');
    expect(pweCss).not.toContain('@source "../src"');
  });

  test("global providers and non-campaign UI load only outside the PWE route", () => {
    expect(root).toContain("const GlobalAppShell = lazy");
    expect(root).toContain("<GlobalAppShell");
    expect(globalShell).toContain("QueryClientProvider");
    expect(globalShell).toContain("WaFunnelProvider");
    expect(globalShell).toContain("CartDrawerGate");
    expect(globalShell).toContain("Toaster");
  });
});
