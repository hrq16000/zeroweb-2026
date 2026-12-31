import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const rootRoute = readFileSync("src/routes/__root.tsx", "utf8");
const serviceCss = readFileSync("src/styles/services.css", "utf8");
const serviceIndex = readFileSync("src/routes/servicos.index.tsx", "utf8");
const globalCss = readFileSync("src/styles.css", "utf8");

test("service routes use scoped CSS while global stylesheet remains the default", () => {
  expect(rootRoute).toContain('import servicesCss from "../styles/services.css?url";');
  expect(rootRoute).toContain("isPwe ? pweCss : isServicePerfRoute ? servicesCss : appCss");
  expect(rootRoute).toContain("isPwe || isServicePerfRoute");
  expect(rootRoute).toContain('window.addEventListener("load", activate, { once: true })');
  expect(serviceCss).toContain('@source "../routes/servicos.index.tsx";');
  expect(serviceCss).toContain('@source "../routes/servicos.$slug.tsx";');
  expect(serviceCss).toContain('@source "../components/site/Header.tsx";');
  expect(serviceCss).toContain('@source "../components/site/ServiceCoverImage.tsx";');
  expect(serviceCss).not.toContain('@source "../components/site";');
  expect(serviceCss).not.toContain('@source "../src";');
  expect(globalCss).toContain('@source "../src";');
});

test("PWE and Home keep their existing stylesheet selection", () => {
  expect(rootRoute).toContain('String(match.routeId) === "/presenca-web-essencial"');
  expect(rootRoute).toContain("isPwe ? pweCss : isServicePerfRoute ? servicesCss : appCss");
});

test("non-critical service integrations are deferred", () => {
  expect(serviceIndex).not.toContain('import { useWebMCP } from "use-webmcp-tool";');
  expect(serviceIndex).toContain("ServicesWebMcpRegistration");
  expect(serviceIndex).toContain("webMcpReady");
});


test("only the explicit service index and target details get the scoped stylesheet", () => {
  expect(rootRoute).not.toContain('return routeId === "/servicos" ||');
  expect(rootRoute).toContain('routeId === "/servicos/" || routeId === "/servicos/gestao-redes-sociais"');
  expect(serviceCss).toContain('@source "../routes/servicos.tsx";');
});


test("social hero reserves two CTA columns on mobile during the font swap", () => {
  const socialRoute = readFileSync("src/routes/servicos.gestao-redes-sociais.tsx", "utf8");
  expect(socialRoute).toContain('className="mt-7 grid grid-cols-2 gap-3 sm:flex sm:flex-wrap" data-social-hero-actions');
  expect(socialRoute).toContain('px-2 sm:px-6 py-3.5 text-center');
  expect(socialRoute).toContain('Escolher plano <ArrowRight className="w-4 h-4 shrink-0"');
});


test("two audited service details preload local licensed typography; header outside main scope",()=>{
  const detail=readFileSync("src/routes/servicos.$slug.tsx","utf8");
  const refinement=readFileSync("src/components/site/service-editorial-refinement.css","utf8");
  const editorial=readFileSync("src/components/site/site-creation-experience.css","utf8");
  expect(detail).toContain('"/fonts/service-detail/inter.woff2"');
  expect(detail).toContain('"/fonts/service-detail/space-grotesk.woff2"');
  expect(detail).toContain('service-font-local');
  expect(refinement).toContain('font-display:optional');
  expect(refinement).toContain(".service-font-local :is(h1,h2,h3,h4)");
  expect(detail).toContain("if (!relatedReady) return;");
  expect(detail).toContain("[slug, relatedReady]");
  expect(editorial).not.toContain("feTurbulence");
});


test("primeira dobra preserva tipografia da Criação e elimina font swap na Automação",()=>{
  const detail=readFileSync("src/routes/servicos.$slug.tsx","utf8");const refinement=readFileSync("src/components/site/service-editorial-refinement.css","utf8");const creation=readFileSync("src/components/site/SiteCreationExperience.tsx","utf8");
  expect(detail).toContain('params.slug === "criacao-de-sites" ? [');expect(detail).toContain('slug === "automacao-com-ia" ? " service-font-system"');
  expect(refinement).toContain(".service-font-system :is(h1,h2,h3,h4){font-family:system-ui");expect(creation).toContain("resizeWhenVisible");expect(creation).toContain('loading="lazy" decoding="async" fetchPriority="low"');
});
