import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

describe("critical CSS and shell for Presença Web Essencial", () => {
  const root = readFileSync("src/routes/__root.tsx", "utf8");
  const pweCss = readFileSync("src/styles/pwe.css", "utf8");
  const globalShell = readFileSync("src/components/site/GlobalAppShell.tsx", "utf8");
  const server = readFileSync("src/server.ts", "utf8");
  const previewRunner = readFileSync("scripts/preview-prod.mjs", "utf8");
  const hydrationGuard = readFileSync("src/lib/hydration-guard.ts", "utf8");

  test("PWE loads only its route-scoped Tailwind stylesheet", () => {
    expect(root).toContain('String(match.routeId) === "/presenca-web-essencial"');
    expect(root).toContain("href: isPwe ? pweCss : isServicePerfRoute ? servicesCss : appCss");
    expect(root).toContain("isPwe || isServicePerfRoute");
    expect(root).toContain('media: "print", id: "0web-fonts"');
    expect(root).toContain("{isPwe || isAnnualOffer ? (");
    expect(root).toContain("<Outlet />");
    expect(pweCss).toContain('@source "../routes/presenca-web-essencial.tsx"');
    expect(pweCss).toContain('@source "../components/ui/dialog.tsx"');
    expect(pweCss).not.toContain('@source "../src"');
  });

  test("legacy render-bound portfolios retain their stylesheet and defer only the shared font sheet", () => {
    expect(root).toContain('["pousada-azul-atlantica", "adhonep-curitiba"].includes');
    expect(root).toContain("isAnnualOffer || isRenderBoundPortfolio");
    expect(root).toContain('media: "print", id: "0web-fonts"');
    expect(root).toContain('window.addEventListener("load", activate, { once: true })');
    expect(root).toContain('usePortfolioFirstFrame || useSiteFirstFrame ? { media: "print"');
  });

  test("global providers and non-campaign UI load only outside the PWE route", () => {
    expect(root).toContain("const GlobalAppShell = lazy");
    expect(root).toContain("<GlobalAppShell");
    expect(globalShell).toContain("QueryClientProvider");
    expect(globalShell).toContain("WaFunnelProvider");
    expect(globalShell).toContain("CartDrawerGate");
    expect(globalShell).toContain("Toaster");
  });

  test("campaign dialogs load on intent with their own Tailwind source", () => {
    const route = readFileSync("src/routes/presenca-web-essencial.tsx", "utf8");
    const dialogs = readFileSync("src/components/site/PweDialogs.tsx", "utf8");
    expect(route).toContain('lazy(() => import("@/components/site/PweDialogs")');
    expect(route).toContain("{dialogsRequested ? (");
    expect(route).not.toContain('from "@radix-ui/react-dialog"');
    expect(pweCss).toContain('@source "../components/site/PweDialogs.tsx"');
    expect(dialogs).toContain('onCloseAutoFocus={restoreFocus}');
    expect(route).toContain("pwe-enter 480ms");
    expect(route).toContain("motion-safe:hover:-translate-y-1");
  });

  test("related social service paints its hero before client hydration", () => {
    const social = readFileSync("src/routes/servicos.gestao-redes-sociais.tsx", "utf8");
    const hero = social.slice(social.indexOf("{/* HERO */}"), social.indexOf("</section>", social.indexOf("{/* HERO */}")));
    expect(hero).toContain("<h1");
    expect(hero).not.toContain('initial={{ opacity: 0');
    expect(hero).toContain('loading="eager"');
    expect(hero).toContain('fetchPriority="high"');
  });

  test("hydration guard avoids layout-forcing full-page text reads", () => {
    expect(hydrationGuard).toContain("document.createTreeWalker(document.body, 4, null)");
    expect(hydrationGuard).not.toContain("document.body.innerText");
  });

  test("LHCI indexability opt-in reaches only the local Worker binding", () => {
    expect(server).toContain('workerEnv?.LHCI_ALLOW_INDEXABLE_LOCAL === "1"');
    expect(server).toContain("allowIndexableLocalAudit(env)");
    expect(previewRunner).toContain('LHCI_ALLOW_INDEXABLE_LOCAL: process.env.LHCI_ALLOW_INDEXABLE_LOCAL === "1" ? "1" : undefined');
  });
});
