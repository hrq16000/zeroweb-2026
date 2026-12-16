import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";

const baseUrl = (process.env.POUSADA_LCP_BASE_URL || "http://127.0.0.1:5173").replace(/\/$/, "");
const targetUrl = `${baseUrl}/portfolio/pousada-azul-atlantica?0web_preview=1`;
const browser = await chromium.launch({ headless: true });

// Warm the lazy route once before measuring. Vite dev may compile the route and
// reconnect HMR after its first request; that can remount the shell seconds after
// first paint and create a false late-LCP candidate in the diagnostic page.
const warmupContext = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "no-preference",
});
try {
  const warmup = await warmupContext.newPage();
  await warmup.goto(targetUrl, { waitUntil: "domcontentloaded", timeout: 90000 });
  await warmup.locator('.paa-page[data-interactive="true"]').waitFor({ state: "visible", timeout: 60000 });
  await warmup.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
  await warmup.waitForTimeout(1000);
} finally {
  await warmupContext.close();
}

const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: "no-preference",
});
await mkdir("review", { recursive: true });
await context.tracing.start({ screenshots: true, snapshots: true, sources: true });

let report;
let failed = false;
const fail = (message) => {
  console.error("[pousada-lcp] FAIL:", message);
  failed = true;
};

try {
  const pageErrors = [];
  const page = await context.newPage();
  page.on("pageerror", (error) => { pageErrors.push(error.message); console.error("[pousada-lcp] pageerror:", error.message); });
  page.on("console", (message) => {
    if (message.type() === "error") console.error("[pousada-lcp] console:", message.text().slice(0, 600));
  });

  await page.addInitScript(() => {
    const diagnostic = {
      lcp: [],
      samples: [],
      mainHeroRemovals: 0,
      blankFramesAfterFirstHero: 0,
      firstHeroSeen: false,
      heroRemovalDetails: [],
    };
    Object.defineProperty(window, "__paaLcpDiagnostic", { value: diagnostic });

    try {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          const element = entry.element;
          diagnostic.lcp.push({
            startTime: Math.round(entry.startTime),
            size: entry.size,
            tagName: element?.tagName || null,
            id: element?.id || null,
            className: typeof element?.className === "string" ? element.className : null,
            url: element instanceof HTMLImageElement ? element.currentSrc : null,
          });
        }
      });
      observer.observe({ type: "largest-contentful-paint", buffered: true });
    } catch (error) {
      diagnostic.lcpObserverError = String(error);
    }

    const sampleHero = () => {
      const mainImage = document.querySelector(".paa-page .paa-hero-photo img");
      const fallbackImage = document.querySelector(".paa-intro-splash--loading .paa-intro-splash__fallback-visual img");
      const image = mainImage || fallbackImage;
      if (image) diagnostic.firstHeroSeen = true;
      const style = image ? getComputedStyle(image) : null;
      const rect = image?.getBoundingClientRect();
      const visible = Boolean(
        image &&
        rect &&
        rect.width > 0 &&
        rect.height > 0 &&
        style?.display !== "none" &&
        style?.visibility === "visible" &&
        Number(style?.opacity || 0) > 0
      );
      if (diagnostic.firstHeroSeen && !visible) diagnostic.blankFramesAfterFirstHero += 1;

      const state = {
        at: Math.round(performance.now()),
        source: mainImage ? "page" : fallbackImage ? "fallback" : "none",
        visible,
        width: rect ? Math.round(rect.width) : 0,
        height: rect ? Math.round(rect.height) : 0,
        opacity: style?.opacity || null,
        visibility: style?.visibility || null,
      };
      const previous = diagnostic.samples[diagnostic.samples.length - 1];
      if (
        !previous ||
        previous.source !== state.source ||
        previous.visible !== state.visible ||
        previous.width !== state.width ||
        previous.opacity !== state.opacity
      ) diagnostic.samples.push(state);

      if (performance.now() < 5000) requestAnimationFrame(sampleHero);
    };
    requestAnimationFrame(sampleHero);

    const containsMainHero = (node) => {
      if (!(node instanceof Element)) return false;
      return node.matches(".paa-page .paa-hero-photo img") || Boolean(node.querySelector(".paa-page .paa-hero-photo img"));
    };
    const mutations = new MutationObserver((records) => {
      for (const record of records) {
        for (const node of record.removedNodes) {
          if (containsMainHero(node)) {
            diagnostic.mainHeroRemovals += 1;
            const removedImage = node instanceof HTMLImageElement ? node : node.querySelector(".paa-hero-photo img");
            const currentHero = document.querySelector(".paa-page .paa-hero-photo img");
            const fallbackImage = document.querySelector(".paa-intro-splash--loading .paa-intro-splash__fallback-visual img");
            const removedSrc = removedImage instanceof HTMLImageElement ? (removedImage.currentSrc || removedImage.src) : null;
            const currentSrc = currentHero instanceof HTMLImageElement ? (currentHero.currentSrc || currentHero.src) : null;
            diagnostic.heroRemovalDetails.push({
              at: Math.round(performance.now()),
              removedTag: node.tagName,
              removedClass: typeof node.className === "string" ? node.className : "",
              removedSrc,
              currentHeroPresent: Boolean(currentHero),
              currentHeroComplete: currentHero instanceof HTMLImageElement && currentHero.complete && currentHero.naturalWidth > 0,
              currentSrc,
              sameSource: Boolean(removedSrc && currentSrc && removedSrc === currentSrc),
              fallbackPresent: Boolean(fallbackImage),
            });
          }
        }
      }
    });
    mutations.observe(document, { childList: true, subtree: true });
  });

  const response = await page.goto(targetUrl, { waitUntil: "domcontentloaded", timeout: 90000 });
  if (!response || response.status() >= 400) fail(`Route respondeu ${response?.status() ?? "sem resposta"}`);

  const checkpoints = [100, 300, 600, 900, 1300, 1800, 2400];
  let previous = 0;
  for (const checkpoint of checkpoints) {
    await page.waitForTimeout(checkpoint - previous);
    await page.screenshot({ path: `review/pousada-first-paint-${checkpoint}ms.png` });
    previous = checkpoint;
  }

  await page.locator('.paa-page[data-interactive="true"]').waitFor({ state: "visible", timeout: 60000 });
  await page.waitForFunction(() => {
    const image = document.querySelector(".paa-page .paa-hero-photo img");
    return image instanceof HTMLImageElement && image.complete && image.naturalWidth > 0;
  }, undefined, { timeout: 30000 });
  await page.waitForTimeout(350);

  report = await page.evaluate(() => {
    const image = document.querySelector(".paa-page .paa-hero-photo img");
    const ancestors = [];
    for (let element = image; element instanceof HTMLElement; element = element.parentElement) {
      const style = getComputedStyle(element);
      ancestors.push({
        tagName: element.tagName,
        className: typeof element.className === "string" ? element.className : "",
        display: style.display,
        visibility: style.visibility,
        opacity: Number(style.opacity),
        transform: style.transform,
        animationName: style.animationName,
        clipPath: style.clipPath,
        filter: style.filter,
        willChange: style.willChange,
      });
      if (element.classList.contains("paa-page")) break;
    }

    const rect = image?.getBoundingClientRect();
    const hit = rect ? document.elementFromPoint(rect.left + rect.width * 0.25, rect.top + rect.height * 0.25) : null;
    const openingMotion = document.querySelector(".paa-opening-light");
    const openingMotionStyle = openingMotion ? getComputedStyle(openingMotion) : null;
    const openingOverlay = document.querySelector(".paa-intro-splash--opening");
    const openingOverlayStyle = openingOverlay ? getComputedStyle(openingOverlay) : null;
    const diagnostic = window.__paaLcpDiagnostic || {};

    return {
      pageInteractive: Boolean(document.querySelector('.paa-page[data-interactive="true"]')),
      heroImage: image ? {
        present: true,
        complete: image.complete,
        naturalWidth: image.naturalWidth,
        naturalHeight: image.naturalHeight,
        loading: image.loading,
        decoding: image.decoding,
        fetchPriority: image.fetchPriority,
        transform: getComputedStyle(image).transform,
        animationName: getComputedStyle(image).animationName,
        hitTargetInsideHero: Boolean(hit?.closest(".paa-hero-photo")),
      } : { present: false },
      ancestors,
      openingMotion: openingMotionStyle ? {
        pointerEvents: openingMotionStyle.pointerEvents,
        sweepAnimation: getComputedStyle(openingMotion, "::before").animationName,
        bloomAnimation: getComputedStyle(openingMotion, "::after").animationName,
      } : null,
      openingOverlay: openingOverlayStyle ? { display: openingOverlayStyle.display, visibility: openingOverlayStyle.visibility, opacity: openingOverlayStyle.opacity } : null,
      lcp: diagnostic.lcp || [],
      samples: diagnostic.samples || [],
      mainHeroRemovals: diagnostic.mainHeroRemovals || 0,
      blankFramesAfterFirstHero: diagnostic.blankFramesAfterFirstHero || 0,
      heroRemovalDetails: diagnostic.heroRemovalDetails || [],
    };
  });

  await writeFile("review/pousada-lcp-diagnostics.json", JSON.stringify(report, null, 2));
  console.log("[pousada-lcp] diagnostics:", JSON.stringify(report));

  if (!report.pageInteractive) fail("A página não chegou ao estado interativo.");
  if (!report.heroImage.present || !report.heroImage.complete || report.heroImage.naturalWidth === 0) fail("Fotografia principal não ficou pronta para pintura.");
  if (report.heroImage.loading !== "eager" || report.heroImage.decoding !== "async" || report.heroImage.fetchPriority !== "high") fail("Prioridade/decodificação da fotografia LCP incorreta.");
  if (report.heroImage.transform !== "none" || report.heroImage.animationName !== "none") fail("A fotografia LCP está transformada ou animada.");
  if (!report.heroImage.hitTargetInsideHero) fail("A camada de abertura está interceptando a área da fotografia.");
  if (report.heroRemovalDetails.length && report.blankFramesAfterFirstHero === 0) console.log("[pousada-lcp] transient DOM replacement observed without a blank frame; accepted.");
  if (report.blankFramesAfterFirstHero > 0) fail("Foi detectado quadro vazio após a primeira pintura do hero.");
  if (report.openingOverlay && report.openingOverlay.display !== "none") fail("A camada fixa de abertura está visível e pode encobrir o LCP.");
  if (!report.openingMotion || report.openingMotion.pointerEvents !== "none" || !report.openingMotion.sweepAnimation.includes("paa-opening-sweep")) fail("A animação de abertura não está ativa na hero ou está interceptando interação.");
  if (report.ancestors.some((item) => item.display === "none" || item.visibility !== "visible" || item.opacity <= 0)) fail("Um ancestral do LCP impede a pintura.");
  const finalLcp = report.lcp[report.lcp.length - 1];
  if (!finalLcp) fail("PerformanceObserver não registrou LCP.");
  else if (finalLcp.startTime > 2500) fail(`LCP local acima de 2.500 ms: ${finalLcp.startTime} ms`);

  // Exercise the actual portfolio catalog's embedded viewer, not just the direct route.
  const catalogPage = await context.newPage();
  catalogPage.on("pageerror", (error) => { pageErrors.push(error.message); console.error("[pousada-embed] pageerror:", error.message); });
  const catalogResponse = await catalogPage.goto(`${baseUrl}/portfolio`, { waitUntil: "domcontentloaded", timeout: 90000 });
  if (!catalogResponse || catalogResponse.status() >= 400) fail(`Catálogo /portfolio respondeu ${catalogResponse?.status() ?? "sem resposta"}`);
  await catalogPage.waitForLoadState("networkidle", { timeout: 10000 }).catch(() => {});
  await catalogPage.waitForFunction(
    () => Boolean(window.__0WEB_RENDER_MODE__) && (document.body?.innerText.trim().length ?? 0) >= 40,
    undefined,
    { timeout: 60000 },
  );

  await catalogPage.getByRole("textbox", { name: "Buscar projetos do portfólio" }).fill("Pousada Azul Atlântica");
  const previewButton = catalogPage.getByRole("button", { name: "Abrir preview de Pousada Azul Atlântica" });
  await previewButton.waitFor({ state: "visible", timeout: 60000 });
  await previewButton.click();
  await catalogPage.waitForTimeout(500);
  await catalogPage.screenshot({ path: "review/pousada-catalog-preview-click.png" });
  const afterClick = await catalogPage.evaluate(() => {
    const dialog = document.querySelector('[role="dialog"]');
    const frames = Array.from(document.querySelectorAll("iframe")).map((frame) => {
      const rect = frame.getBoundingClientRect();
      const style = getComputedStyle(frame);
      return {
        title: frame.title,
        src: frame.getAttribute("src"),
        width: Math.round(rect.width),
        height: Math.round(rect.height),
        display: style.display,
        visibility: style.visibility,
        opacity: style.opacity,
      };
    });
    return {
      url: location.href,
      dialogText: dialog?.textContent?.trim()?.slice(0, 300) || null,
      dialogVisible: Boolean(dialog && getComputedStyle(dialog).display !== "none" && getComputedStyle(dialog).visibility === "visible"),
      frames,
    };
  });
  console.log("[pousada-embed] after-click:", JSON.stringify(afterClick));
  const dialog = catalogPage.getByRole("dialog");
  await dialog.waitFor({ state: "visible", timeout: 15000 });
  const iframeLocator = dialog.locator('iframe[title="Preview de Pousada Azul Atlântica"]');
  await iframeLocator.waitFor({ state: "attached", timeout: 15000 });
  await iframeLocator.waitFor({ state: "visible", timeout: 15000 });
  const embeddedPage = catalogPage.frameLocator('iframe[title="Preview de Pousada Azul Atlântica"]');
  await embeddedPage.locator('.paa-page[data-interactive="true"]').waitFor({ state: "visible", timeout: 60000 });
  const embeddedImageReady = await embeddedPage.locator(".paa-hero-photo img").evaluate(async (image) => {
    await image.decode();
    return image.complete && image.naturalWidth > 0;
  });
  if (!embeddedImageReady) fail("A fotografia LCP não decodificou dentro do visualizador incorporado.");
  await catalogPage.waitForTimeout(250);
  await catalogPage.screenshot({ path: "review/pousada-embedded-viewer.png" });

  const embedReport = await catalogPage.evaluate(() => {
    const frame = document.querySelector('iframe[title="Preview de Pousada Azul Atlântica"]');
    const rect = frame?.getBoundingClientRect();
    const src = frame?.getAttribute("src") || "";
    const url = new URL(src, window.location.origin);
    const bodyText = frame?.contentDocument?.body?.innerText?.trim()?.length || 0;
    const interactive = Boolean(frame?.contentDocument?.querySelector('.paa-page[data-interactive="true"]'));
    return {
      title: frame?.getAttribute("title") || null,
      src,
      path: url.pathname,
      previewParam: url.searchParams.get("preview"),
      width: rect ? Math.round(rect.width) : 0,
      height: rect ? Math.round(rect.height) : 0,
      bodyText,
      pageInteractive: interactive,
    };
  });
  report.embed = embedReport;
  report.pageErrors = pageErrors;
  await writeFile("review/pousada-lcp-diagnostics.json", JSON.stringify(report, null, 2));
  console.log("[pousada-embed] diagnostics:", JSON.stringify(embedReport));

  if (pageErrors.length) fail("Foram registrados erros JavaScript durante a abertura ou incorporação da Pousada.");
  if (embedReport.path !== "/portfolio/pousada-azul-atlantica" || embedReport.previewParam !== "1") fail("O iframe não aponta para a rota publicada da Pousada em modo preview.");
  if (embedReport.width < 320 || embedReport.height < 300) fail("O visualizador incorporado não possui dimensões úteis.");
  if (embedReport.bodyText < 40 || !embedReport.pageInteractive) fail("O iframe abriu, mas o conteúdo da Pousada não hidratou dentro do visualizador.");
} catch (error) {
  fail(error instanceof Error ? error.stack || error.message : String(error));
} finally {
  await context.tracing.stop({ path: "review/pousada-lcp-hydration-trace.zip" }).catch((error) => {
    console.error("[pousada-lcp] trace save failed:", String(error));
  });
  await browser.close();
}

if (failed) process.exitCode = 1;
else console.log("[pousada-lcp] PASS: hero SSR, hidratação, estilos computados e LCP verificados.");
