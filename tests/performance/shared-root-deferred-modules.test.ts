import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const read = (path: string) => readFileSync(path, "utf8");

test("public root defers cart, auth, debug, error and 404-only modules", () => {
  const root = read("src/routes/__root.tsx");
  const globalShell = read("src/components/site/GlobalAppShell.tsx");
  for (const path of [
    "components/site/CartDrawer",
    "components/site/AuthErrorGuard",
    "components/site/SpacingDebugOverlay",
    "components/site/ErrorState",
    "components/site/NotFoundPage",
  ]) {
    expect(root).not.toContain(`from "../${path}"`);
  }
  expect(root).toContain('pathname.startsWith("/app") || pathname.startsWith("/painel")');
  expect(root).toContain('new URLSearchParams(searchStr ?? "").get("debug") === "spacing"');
  expect(root).toContain('import("../components/site/GlobalAppShell")');
  expect(globalShell).toContain("<CartDrawerGate />");
  expect(globalShell).toContain('<Toaster position="top-center" richColors />');
});

test("blog, portfolio admin and service records load only at their route boundaries", () => {
  const portfolioDetail = read("src/routes/portfolio.$slug.tsx");
  const portfolioIndex = read("src/routes/portfolio.index.tsx");
  const blogPost = read("src/routes/blog.$slug.tsx");
  const serviceDetail = read("src/routes/servicos.$slug.tsx");

  expect(portfolioDetail).not.toContain('from "@/lib/portfolio-managed.functions"');
  expect(portfolioDetail).not.toContain('from "@/lib/portfolio-runtime.functions"');
  expect(portfolioDetail).toContain('import("@/lib/portfolio-managed.functions")');
  expect(portfolioDetail).toContain('import("@/lib/portfolio-runtime.functions")');
  expect(portfolioDetail).toContain('import("@/lib/portfolio-site-registry")');
  expect(portfolioDetail).toContain("head: async");

  expect(portfolioIndex).not.toContain('from "@/lib/portfolio-managed.functions"');
  expect(portfolioIndex).toContain('import("@/lib/portfolio-managed.functions")');

  expect(blogPost).not.toContain('from "@/lib/blog-data"');
  expect(blogPost).not.toContain('from "@/lib/blog-seo.functions"');
  expect(blogPost).toContain('import("@/lib/blog-data")');
  expect(blogPost).toContain('import("@/lib/blog-seo.functions")');

  expect(serviceDetail).not.toContain('import { getServicePublic');
  expect(serviceDetail).toContain('import("@/lib/services-public.functions")');
  expect(serviceDetail).toContain("const geoSet = new Set(GEO_SERVICE_SLUGS)");
});

test("the cart opens after its lazy chunk installs listeners, without losing the first click", () => {
  const gate = read("src/components/site/CartDrawerGate.tsx");
  const drawer = read("src/components/site/CartDrawer.tsx");
  expect(gate).toContain('import("@/components/site/CartDrawer")');
  expect(gate).toContain('window.addEventListener("0web:cart-open", onOpen)');
  expect(gate).toContain('window.dispatchEvent(new Event("0web:cart-open"))');
  expect(drawer).toContain("onReady?.()");
});

test("the contact funnel shell is deferred until the visitor opens the funnel", () => {
  const funnel = read("src/components/site/WaFunnelModal.tsx");
  expect(funnel).toContain('import("@/components/funnel/FunnelModalWrapper")');
  expect(funnel).toContain("const [hasOpened, setHasOpened] = useState(false)");
  expect(funnel).toContain("{hasOpened ? (");
  expect(funnel).toContain("<Suspense fallback={null}>");
});

test("the route loader only downloads the brand logo for a visible slow navigation", () => {
  const loader = read("src/components/site/RouteLoader.tsx");
  expect(loader).toContain('import("@/components/site/BrandLogo")');
  expect(loader).toContain("{visible && shouldShowOverlay ? (");
});

test("portfolio directory data is not pulled into unrelated initial routes", () => {
  const route = read("src/routes/portfolio.index.tsx");
  const directory = read("src/lib/portfolio-directory-items.ts");
  expect(route).toContain('head: async ({ match, loaderData }');
  expect(route).toContain('await import("@/lib/portfolio-directory-items")');
  expect(route).not.toContain('from "@/lib/portfolio-project-lifecycle"');
  expect(directory).toContain('from "@/lib/portfolio-project-lifecycle"');
  expect(directory).toContain("export function getVisiblePortfolioItems");
  expect(directory).toContain("isPublicPortfolioCatalogItem({ ...item, referenceVisible })");
  expect(directory).toContain("item.canonicalPath ??");
  expect(route).toContain("visibleItems.map");
  expect(route).toContain("crawlablePublishedItems.map");
});
