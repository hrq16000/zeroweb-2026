// Subtle location capture: IP-based geolocation with optional GPS confirmation.
// All values cached in sessionStorage to avoid re-fetching.

export type GeoInfo = {
  city?: string;
  neighborhood?: string;
  region?: string;
  country?: string;
  stateCode?: string;
  latitude?: number;
  longitude?: number;
  source: "ip" | "gps" | "ip+gps";
};

const KEY = "0web_geo_v1";

function readCache(): GeoInfo | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as GeoInfo;
    const safe = { ...parsed };
    delete safe.latitude;
    delete safe.longitude;
    if ("latitude" in parsed || "longitude" in parsed) {
      sessionStorage.setItem(KEY, JSON.stringify(safe));
    }
    return safe;
  } catch { return null; }
}

function writeCache(g: GeoInfo) {
  const safe = { ...g };
  delete safe.latitude;
  delete safe.longitude;
  try { sessionStorage.setItem(KEY, JSON.stringify(safe)); } catch { /* noop */ }
}

let inflight: Promise<GeoInfo | null> | null = null;

/** Subliminal IP-based geo lookup. Cached. Never throws. */
export async function getIpGeo(): Promise<GeoInfo | null> {
  if (typeof window === "undefined") return null;
  const cached = readCache();
  if (cached) return cached;
  if (inflight) return inflight;
  inflight = (async () => {
    try {
      // Serviço de terceiros: pode devolver 429 (rate limit) ou cair.
      // Nesse caso a geolocalização é apenas omitida — nunca bloqueia a página.
      const r = await fetch(
        "https://ipwho.is/?fields=success,city,region,country,district,suburb,neighborhood",
        { cache: "force-cache", signal: AbortSignal.timeout(2500) },
      );
      if (!r.ok) return null;
      const j = await r.json();
      if (!j?.success) return null;
      const g: GeoInfo = {
        city: j.city || undefined,
        neighborhood: j.district || j.suburb || j.neighborhood || undefined,
        region: j.region || undefined,
        country: j.country || undefined,
        source: "ip",
      };
      writeCache(g);
      return g;
    } catch { return null; }
    finally { inflight = null; }
  })();
  return inflight;
}

/** GPS only after an explicit user action. Pass null to skip any legacy IP lookup. */
export async function requestGpsThenFallback(ipOverride?: GeoInfo | null): Promise<GeoInfo | null> {
  if (typeof window === "undefined") return null;
  const ip = ipOverride === undefined ? await getIpGeo() : ipOverride;
  if (!("geolocation" in navigator)) return ip;
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const merged: GeoInfo = {
          ...(ip || { source: "gps" as const }),
          source: ip ? "ip+gps" : "gps",
        };
        // Reverse-geocode only after the visitor explicitly requests GPS.
        // Coordinates stay transient and are never written to sessionStorage or lead metadata.
        try {
          const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=10&addressdetails=1&lat=${pos.coords.latitude}&lon=${pos.coords.longitude}`, {
            headers: { "Accept-Language": "pt-BR" },
          });
          const j = await r.json();
          const addr = j?.address ?? {};
          merged.city = addr.city || addr.town || addr.village || addr.municipality || merged.city;
          merged.region = addr.state || merged.region;
          const stateCode = addr["ISO3166-2-lvl4"] || addr.state_code;
          merged.stateCode = typeof stateCode === "string" ? stateCode : undefined;
          merged.country = addr.country || merged.country;
        } catch { /* keep any existing locality; never persist coordinates */ }
        writeCache(merged);
        resolve(merged);
      },
      () => resolve(ip),
      { enableHighAccuracy: false, timeout: 6000, maximumAge: 600000 },
    );
  });
}

export function formatLocation(g: GeoInfo | null | undefined): string {
  if (!g) return "";
  return [g.neighborhood, g.city, g.region].filter(Boolean).join(" / ");
}

// ---------------------------------------------------------------------------
// Captura silenciosa (sem prompt de GPS) — usada para enriquecer o lead.
// Falha em silêncio: se o IP-geo não responder, a sessão segue normal.
// ---------------------------------------------------------------------------

export function slugifyGeo(v: string | undefined | null): string | undefined {
  if (!v) return undefined;
  const s = v
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return s || undefined;
}

/** Dispara a resolução por IP em background. Nunca lança, nunca bloqueia. */
export function primeGeoSilently(): void {
  if (typeof window === "undefined") return;
  void getIpGeo().catch(() => null);
}

/** Geo por IP com timeout curto — estimativa, nunca exibida ao visitante. */
export async function getGeoForLead(timeoutMs = 1200): Promise<GeoInfo | null> {
  if (typeof window === "undefined") return null;
  const cached = readCache();
  if (cached) return cached;
  return Promise.race([
    getIpGeo().catch(() => null),
    new Promise<null>((r) => setTimeout(() => r(null), timeoutMs)),
  ]);
}

/** Bairro inferido pela URL quando o visitante veio de um hub /bairros-*. */
export function inferNeighborhoodSlug(pathname: string): string | undefined {
  const m = /^\/bairros-(?:bh|cwb)\/([a-z0-9-]+)\/?$/.exec(pathname);
  return m?.[1];
}
