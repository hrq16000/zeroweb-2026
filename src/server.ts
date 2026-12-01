import "./lib/error-capture";

import { consumeLastCapturedError, isClientAbortError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { applySecurityHeaders } from "./lib/security-headers";
import { applyStagingNoindex } from "./lib/staging-seo-headers";

type ServerEntry = {
  fetch: (request: Request, env: unknown, ctx: unknown) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  response: Response,
  request: Request,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!body.includes('"unhandled":true') || !body.includes('"message":"HTTPError"')) {
    return response;
  }

  if (request.signal.aborted) {
    return new Response(null, { status: 499 });
  }
  const capturedError = consumeLastCapturedError();
  if (isClientAbortError(capturedError)) {
    return new Response(null, { status: 499 });
  }
  console.error(capturedError ?? new Error(`h3 swallowed SSR error: ${body}`));
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function allowIndexableLocalAudit(env: unknown): boolean {
  const workerEnv = env as { LHCI_ALLOW_INDEXABLE_LOCAL?: unknown } | null;
  return (
    workerEnv?.LHCI_ALLOW_INDEXABLE_LOCAL === "1" ||
    (typeof process !== "undefined" && process.env?.LHCI_ALLOW_INDEXABLE_LOCAL === "1")
  );
}

function protectSsrHtml(response: Response): Response {
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("text/html")) return response;

  const headers = new Headers(response.headers);
  headers.set("cache-control", "private, no-cache, no-store, must-revalidate");
  headers.set("pragma", "no-cache");
  headers.set("expires", "0");
  // Preserve the framework-owned body stream. Wrapping it in TransformStream
  // makes a normal browser disconnect surface as node:_http_server "aborted"
  // after fetch() has already returned, beyond the request try/catch.
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      const normalized = await normalizeCatastrophicSsrResponse(response, request);
      return applyStagingNoindex(
        applySecurityHeaders(protectSsrHtml(normalized)),
        request,
        { allowIndexableLocal: allowIndexableLocalAudit(env) },
      );
    } catch (error) {
      // Cliente fechou a conexão no meio do stream: não é falha da aplicação.
      if (isClientAbortError(error)) return new Response(null, { status: 499 });
      console.error(error);
      const errorResponse = applySecurityHeaders(new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      }));
      return applyStagingNoindex(errorResponse, request);
    }
  },
};
