import { OFFICIAL_SOCIAL_LINKS } from "@/config/official-social-links";
import type { QueryClient } from "@tanstack/react-query";
import {
  Outlet,
  createRootRouteWithContext,
  useRouter,
  useRouterState,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { lazy, Suspense, useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import pweCss from "../styles/pwe.css?url";
import servicesCss from "../styles/services.css?url";
import portfolioFirstFrameCss from "../styles/portfolio-first-frame.css?url";
import faviconAsset from "../assets/favicon-0web.png.asset.json";
import { AnalyticsBootstrap } from "../components/site/AnalyticsBootstrap";
import { RouteLoader } from "../components/site/RouteLoader";
import { GeoLocationProvider } from "../components/site/GeoLocationProvider";
import { HYDRATION_GUARD_SCRIPT } from "@/lib/hydration-guard";
import { FUNNEL_EARLY_CLICK_SCRIPT } from "@/lib/funnel-early-click";

// Heavy and route-exclusive UI stays out of the public entry chunk.
const NotFoundComponent = lazy(() =>
  import("../components/site/NotFoundPage").then(({ NotFoundPage }) => ({ default: NotFoundPage })),
);
const ErrorState = lazy(() =>
  import("../components/site/ErrorState").then(({ ErrorState }) => ({ default: ErrorState })),
);
const GlobalAppShell = lazy(() =>
  import("../components/site/GlobalAppShell").then(({ GlobalAppShell }) => ({ default: GlobalAppShell })),
);
const TelemetryPageView = lazy(() =>
  import("../components/site/TelemetryPageView").then(({ TelemetryPageView }) => ({ default: TelemetryPageView })),
);

// 404 chrome is not needed on successful routes; keep its modules out of the shared entry chunk.
const Header = lazy(() => import("../components/site/Header").then(({ Header }) => ({ default: Header })));
const Footer = lazy(() => import("../components/site/Footer").then(({ Footer }) => ({ default: Footer })));

function ErrorComponent({ error, reset }: { error: unknown; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    void import("../lib/lovable-error-reporting")
      .then(({ reportLovableError }) => reportLovableError(error, { boundary: "tanstack_root_error_component" }))
      .catch(() => {});
  }, [error]);

  const isDev = import.meta.env.DEV;
  const normalizedError = error instanceof Error ? error : new Error(String(error));
  const message = normalizedError.message;
  const looksLikeMissingRoute = /Failed to (load|fetch dynamically imported|resolve).*\/routes\//i.test(
    message,
  );

  const diagnostics = isDev ? (
    <>
      <p className="font-mono text-[11px] leading-relaxed text-foreground/80 break-words">
        {normalizedError.name}: {message}
      </p>
      {looksLikeMissingRoute ? (
        <p className="text-foreground/80">
          Parece que um arquivo de rota foi renomeado/removido. Limpe o cache do Vite e reinicie:
          <code className="mt-1 block rounded bg-background px-2 py-1 text-foreground">
            rm -rf node_modules/.vite .vite .output && bun run dev
          </code>
        </p>
      ) : null}
    </>
  ) : null;

  return (
    <Suspense fallback={<div role="status" className="min-h-screen grid place-items-center bg-background text-muted-foreground">Carregando a tela de erro…</div>}>
      <ErrorState
        kind="500"
        onRetry={() => {
          router.invalidate();
          reset();
        }}
        diagnostics={diagnostics}
      />
    </Suspense>
  );
}

const portfolioSlugsWithFastPaint = ["renata-beauty", "tapera-velha"];
const portfolioFastPaintStylesheetId = "0web-full-portfolio-css";

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: ({ matches }) => {
    const hasErrorMatch = matches.some((match) => {
      const status = String(match.status);
      return status === "notFound" || status === "error";
    });
    const isSiteCampaign = matches.some(({ routeId }) => String(routeId) === "/site-profissional");
    const isSegmentPortal = !hasErrorMatch && matches.some(({ routeId }) =>
      String(routeId).startsWith("/site-profissional_/segmentos/"),
    );
    const isAnnualOffer = matches.some(({ routeId }) => String(routeId) === "/site-90-por-ano");
    const useSiteFirstFrame = isSiteCampaign || isSegmentPortal || isAnnualOffer;
    const isPwe = matches.some((match) => String(match.routeId) === "/presenca-web-essencial");
    const serviceSlugMatch = matches.find((match) => String(match.routeId) === "/servicos/$slug");
    const serviceSlug = String((serviceSlugMatch?.params as { slug?: string } | undefined)?.slug ?? "");
    const isServicePerfRoute =
      matches.some((match) => {
        const routeId = String(match.routeId);
        // /servicos is the parent match for every service child; match only the index and target detail.
        return routeId === "/servicos/" || routeId === "/servicos/gestao-redes-sociais";
      }) ||
      (Boolean(serviceSlugMatch) && ["criacao-de-sites", "landing-pages", "seo", "marketing-digital", "automacao-com-ia"].includes(serviceSlug));
    // These showcases use their own styles/fallback stack for the first frame.
    // Keep route and first-frame CSS blocking; load shared enhancements later.
    const isPortfolioPerfRoute = matches.some(({ routeId, params }) => {
      const id = String(routeId);
      return portfolioSlugsWithFastPaint.some((slug) => id === "/portfolio/" + slug) ||
        (id === "/portfolio/$slug" &&
          portfolioSlugsWithFastPaint.includes(String((params as { slug?: string }).slug ?? "")));
    });
    const isPortfolioGallery = matches.some(({ routeId }) => String(routeId) === "/portfolio/");
    const usePortfolioFirstFrame = isPortfolioPerfRoute || isPortfolioGallery;
    // APTOS retains its full route CSS, but its remote font sheet need not block paint.
    const isAptosPortfolio = matches.some(({ routeId, params }) => String(routeId) === "/portfolio/$slug" &&
      String((params as { slug?: string }).slug ?? "") === "autoescola-aptos");
    // LHCI #778: legacy Pousada and ADHONEP paint is blocked by the shared remote
    // font sheet (235–276 ms). Preserve their route styles, fonts, and motion;
    // use the existing non-blocking font activation mechanism only for these slugs.
    const isRenderBoundPortfolio = matches.some(({ routeId, params }) =>
      String(routeId) === "/portfolio/$slug" &&
      ["pousada-azul-atlantica", "adhonep-curitiba"].includes(String((params as { slug?: string }).slug ?? "")));
    const deferSharedFontCss = isPwe || isServicePerfRoute || usePortfolioFirstFrame || isAptosPortfolio || isAnnualOffer || isRenderBoundPortfolio;
    return ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { name: "theme-color", content: "#0066FF" },
      { title: "0WEB · Tecnologia que gera crescimento" },
      { name: "description", content: "Sites, sistemas, IA e marketing digital para empresas que querem crescer." },
      { property: "og:site_name", content: "0WEB" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" },
      // Google Search Console — verificação de propriedade (0web.com.br)
      { name: "google-site-verification", content: "8T74s_DMPj2w764HA4c_vL7zVpKJU9GU6o2piGK0Fbc" },
      ...(hasErrorMatch ? [{ name: "robots", content: "noindex,nofollow" }] : []),
    ],
    links: [
      ...(usePortfolioFirstFrame ? [{ rel: "stylesheet", href: portfolioFirstFrameCss }] : []),
      {
        rel: "stylesheet",
        href: isPwe ? pweCss : isServicePerfRoute ? servicesCss : appCss,
        ...(usePortfolioFirstFrame || useSiteFirstFrame ? { media: "print", id: portfolioFastPaintStylesheetId, fetchPriority: "low" as const } : {}),
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
      ...(isPwe ? [] : [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }]),
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32.png" },
      { rel: "icon", type: "image/png", sizes: "192x192", href: "/favicon-192.png" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png" },
      // The campaign uses a local system stack, including its first paint.
      ...((isSiteCampaign || isSegmentPortal) ? [] : [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" as const },
        ...(!usePortfolioFirstFrame && !isAnnualOffer ? [{ rel: "preload", href: "https://fonts.gstatic.com/s/inter/v21/UcC73FwrK3iLTeHuS_nVMrMxCp50SjIa1ZL7W0Q5nw.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" as const }] : []),
        ...(!usePortfolioFirstFrame && !isAnnualOffer ? [{ rel: "preload", href: "https://fonts.gstatic.com/s/spacegrotesk/v22/V8mDoQDjQSkFtoMM3T6r8E7mPbF4C_k3HqU.woff2", as: "font", type: "font/woff2", crossOrigin: "anonymous" as const }] : []),
        {
          rel: "stylesheet",
          href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap",
          ...(deferSharedFontCss ? { media: "print", id: "0web-fonts" } : {}),
        },
      ]),
    ],
    scripts: [
      { children: HYDRATION_GUARD_SCRIPT },
      ...(deferSharedFontCss ? [{
        children: `(() => { const link = document.getElementById("0web-fonts"); if (!link) return; const activate = () => { link.media = "all"; }; if (document.readyState === "complete") activate(); else window.addEventListener("load", activate, { once: true }); })();`,
      }] : []),
      ...(!isPwe ? [{ children: FUNNEL_EARLY_CLICK_SCRIPT }] : []),
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://0web.com.br/#org",
              name: "0WEB",
              url: "https://0web.com.br",
              logo: "https://0web.com.br/favicon.ico",
              taxID: "41.723.708/0001-58",
              areaServed: { "@type": "Country", name: "Brasil" },
              sameAs: OFFICIAL_SOCIAL_LINKS.map(({ href }) => href),
            },
            {
              "@type": "WebSite",
              "@id": "https://0web.com.br/#website",
              url: "https://0web.com.br",
              name: "0WEB",
              inLanguage: "pt-BR",
              publisher: { "@id": "https://0web.com.br/#org" },
              potentialAction: [
                {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: "https://0web.com.br/portfolio?q={search_term_string}",
                  },
                  "query-input": "required name=search_term_string",
                },
                {
                  "@type": "SearchAction",
                  target: {
                    "@type": "EntryPoint",
                    urlTemplate: "https://0web.com.br/servicos?q={search_term_string}",
                  },
                  "query-input": "required name=search_term_string",
                },
              ],
            },
          ],
        }),
      },
    ],
    });
  },
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const documentLanguage = pathname === "/portfolio/infinito-spa" || pathname.startsWith("/portfolio/infinito-spa/") ? "es-CL" : "pt-BR";
  return (
    <html lang={documentLanguage}>
      <head>
        <HeadContent />
      </head>
      <body>
        {/* GTM noscript fallback is injected client-side by AnalyticsBootstrap when a valid GTM ID is configured. */}
        <GeoLocationProvider>{children}</GeoLocationProvider>
        <PortfolioStylesheetUpgrade pathname={pathname} />
        <Scripts />
      </body>
    </html>
  );
}

function PortfolioStylesheetUpgrade({ pathname }: { pathname: string }) {
  useEffect(() => {
    const path = pathname.replace(/\/$/, "");
    const useSiteFirstFrame = path === "/site-90-por-ano" || path === "/site-profissional" || path === "/site-profissional/segmentos" || path.startsWith("/site-profissional/segmentos/");
    if (!useSiteFirstFrame && path !== "/portfolio" && !portfolioSlugsWithFastPaint.some((slug) => path === "/portfolio/" + slug)) return;

    let afterPaint = 0;
    let apply = 0;
    const useFullStyles = () => {
      const link = document.getElementById(portfolioFastPaintStylesheetId);
      if (link instanceof HTMLLinkElement) link.media = "all";
    };
    const schedule = () => {
      // Do not block the initial render on the app-wide utility bundle.
      afterPaint = requestAnimationFrame(() => { apply = requestAnimationFrame(useFullStyles); });
    };
    if (useSiteFirstFrame || document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      cancelAnimationFrame(afterPaint);
      cancelAnimationFrame(apply);
    };
  }, [pathname]);
  return null;
}

function ScrollToTop() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const hash = useRouterState({ select: (s) => s.location.hash });
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (hash) return; // preserve in-page anchor scrolling
    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const currentY = window.scrollY || document.documentElement.scrollTop || 0;
    // Se estiver muito longe do topo, faz um salto instantâneo para evitar
    // animação longa e travada; caso contrário, sobe de forma suave.
    if (reduce || currentY > 2400) {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
    }
  }, [pathname, hash]);
  return null;
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const searchStr = useRouterState({ select: (s) => s.location.searchStr });
  const needsAuthGuard = pathname.startsWith("/app") || pathname.startsWith("/painel");
  const showSpacingDebug = new URLSearchParams(searchStr ?? "").get("debug") === "spacing";

  // A localidade do visitante é resolvida globalmente pelo GeoLocationProvider a partir dos
  // cabeçalhos GeoIP da Vercel e validada no catálogo oficial do IBGE. GPS permanece como
  // último recurso, somente após ação explícita do visitante.



  const isPwe = pathname === "/presenca-web-essencial";
  // The annual offer owns its native form and contextual quiz. It does not
  // need the global cart, institutional WhatsApp modal, or auth shell.
  const isAnnualOffer = pathname.replace(/\/$/, "") === "/site-90-por-ano";

  return (
    <>
      <AnalyticsBootstrap />
      {!isPwe ? <Suspense fallback={null}><TelemetryPageView /></Suspense> : null}
      <ScrollToTop />
      <RouteLoader />
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      {isPwe || isAnnualOffer ? (
        <Outlet />
      ) : (
        <Suspense fallback={<div className="min-h-screen bg-background" aria-busy="true" />}>
          <GlobalAppShell
            queryClient={queryClient}
            needsAuthGuard={needsAuthGuard}
            showSpacingDebug={showSpacingDebug}
          >
            <Outlet />
          </GlobalAppShell>
        </Suspense>
      )}
    </>
  );
}
