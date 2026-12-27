import { localAreas, nearby } from "./local-areas";
import {
  findExactGeoIntelligenceMunicipality,
  normalizeGeoIntelligenceUF,
  type GeoIntelligenceMunicipality as Place,
} from "@/lib/geo-intelligence-location";
type Point = [number, number];
type Shape = {
  properties: { codarea: string };
  geometry:
    | { type: "Polygon"; coordinates: Point[][] }
    | { type: "MultiPolygon"; coordinates: Point[][][] };
};

// Even the reverse lookup runs on the device. Only public maps are requested.
function ringContains([x, y]: Point, ring: Point[]) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const [a, b] = ring[i],
      [c, d] = ring[j];
    if (b > y !== d > y && x < ((c - a) * (y - b)) / (d - b) + a)
      inside = !inside;
  }
  return inside;
}
export function areaAt(point: Point, features: Shape[]) {
  const match = features.filter(({ geometry: g }) => {
    const polygons = g.type === "Polygon" ? [g.coordinates] : g.coordinates;
    return polygons.some(
      ([boundary, ...holes]) =>
        ringContains(point, boundary) &&
        !holes.some((hole) => ringContains(point, hole)),
    );
  });
  return match.length === 1 ? String(match[0].properties.codarea) : null;
}
async function getMap(
  area: string,
  level: string,
  signal: AbortSignal,
): Promise<Shape[]> {
  const response = await fetch(
    "https://servicodados.ibge.gov.br/api/v3/malhas/" +
      area +
      "?formato=application/vnd.geo%2Bjson&intrarregiao=" +
      level +
      "&qualidade=minima",
    { signal, credentials: "omit", referrerPolicy: "no-referrer" },
  );
  if (!response.ok) throw new Error("mapa indisponível");
  return (await response.json()).features;
}
export async function reverse(point: Point, signal: AbortSignal) {
  const localId = areaAt(point, localAreas);
  if (localId)
    return nearby.find((place) => place.id === Number(localId)) ?? null;
  const uf = areaAt(point, await getMap("paises/BR", "UF", signal));
  if (!uf || !/^\d{2}$/.test(uf)) return null;
  const id = areaAt(point, await getMap("estados/" + uf, "municipio", signal));
  if (!id?.startsWith(uf)) return null;
  return (await import("./catalogue")).byId.get(Number(id)) ?? null;
}
export function deviceCity(): Promise<Place | null> {
  return new Promise((resolve) => {
    if (!navigator.geolocation) return resolve(null);
    let settled = false;
    const done = (place: Place | null) => {
      settled = true;
      clearTimeout(timer);
      resolve(place);
    };
    const timer = setTimeout(() => done(null), 16000);
    try {
      navigator.geolocation.getCurrentPosition(
        ({ coords }) => {
          if (settled) return;
          if (coords.accuracy > 15000) return done(null);
          void reverse(
            [coords.longitude, coords.latitude],
            AbortSignal.timeout(11000),
          ).then(done, () => done(null));
        },
        () => done(null),
        { timeout: 4800, maximumAge: 300000, enableHighAccuracy: false },
      );
    } catch {
      done(null);
    }
  });
}
export async function networkCity(
  cities: Place[] | Promise<Place[]>,
): Promise<Place | null> {
  try {
    // No IP parameter, cookies or referrer. Request only locality fields.
    const response = await fetch(
      "https://ipwho.is/?fields=success,country_code,city,region_code",
      {
        signal: AbortSignal.timeout(9500),
        referrerPolicy: "no-referrer",
        credentials: "omit",
        cache: "no-store",
      },
    );
    if (!response.ok) return null;
    const data = await response.json();
    const uf = normalizeGeoIntelligenceUF(data.region_code);
    if (
      !data.success ||
      data.country_code !== "BR" ||
      !uf ||
      typeof data.city !== "string"
    )
      return null;
    return (
      findExactGeoIntelligenceMunicipality(data.city, uf, nearby) ??
      findExactGeoIntelligenceMunicipality(data.city, uf, await cities)
    );
  } catch {
    return null;
  }
}
