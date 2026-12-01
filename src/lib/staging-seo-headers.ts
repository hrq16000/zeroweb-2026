const OFFICIAL_HOSTS = new Set(["0web.com.br", "www.0web.com.br"]);

/**
 * Public preview/staging hosts must not be indexed. Canonical tags remain
 * owned by each route and continue pointing to the official 0WEB host.
 */
export function applyStagingNoindex(response: Response, request: Request): Response {
  let hostname = "";
  try {
    hostname = new URL(request.url).hostname.toLowerCase();
  } catch {
    hostname = (request.headers.get("host") ?? "").split(":")[0].toLowerCase();
  }

  if (OFFICIAL_HOSTS.has(hostname)) return response;

  const headers = new Headers(response.headers);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}
