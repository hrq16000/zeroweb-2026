#!/usr/bin/env node
/**
 * Decide whether a PR must execute the full portfolio-specific browser suites.
 *
 * These suites exercise all registered client sites. They are required when a
 * changed file can alter portfolio routes, shells, CTAs, funnel plumbing, or
 * the shared runtime. Editorial/GEO/service-only changes keep their own E2E,
 * accessibility, indexability, and visual gates without crawling every client.
 *
 * Empty input fails closed: an unavailable Git diff must never skip the suites.
 */

import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const REQUIRED_PREFIXES = [
  "src/routes/portfolio.",
  "src/routes/portfolio-em.",
  "src/components/portfolio/",
  "src/components/site/Portfolio",
  "src/components/site/GlobalAppShell.tsx",
  "src/components/site/WaFunnelModal.tsx",
  "src/components/site/Header.tsx",
  "src/components/site/Footer.tsx",
  "src/components/site/TelemetryPageView.tsx",
  "src/components/funnel/",
  "src/hooks/useFunnel.ts",
  "src/lib/portfolio-",
  "src/config/portfolio-",
  "src/lib/contact-intent.ts",
  "src/lib/lead-intake.functions.ts",
  "src/lib/contact.server.ts",
  "src/lib/whatsapp",
  "src/routes/__root.tsx",
  "src/routeTree.gen.ts",
  "src/server.ts",
  "src/styles.css",
  "src/styles/",
  "package.json",
  "bun.lock",
  "bun.lockb",
];

function normalize(file) {
  return String(file ?? "").trim().replace(/\\/g, "/");
}

export function requiresPortfolioE2E(files) {
  const changed = [...(files ?? [])].map(normalize).filter(Boolean);
  if (changed.length === 0) return true;
  return changed.some((file) =>
    REQUIRED_PREFIXES.some((prefix) =>
      prefix.endsWith("/") || prefix.includes("*")
        ? file.startsWith(prefix.replace("*", ""))
        : file === prefix || file.startsWith(prefix),
    ),
  );
}

const invokedAsScript =
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (invokedAsScript) {
  const files = readFileSync(0, "utf8").split(/\\r?\\n/);
  process.stdout.write(requiresPortfolioE2E(files) ? "true" : "false");
}
