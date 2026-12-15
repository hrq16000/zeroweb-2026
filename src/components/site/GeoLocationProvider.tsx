import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  getGeoIntelligenceLocation,
  searchGeoIntelligenceMunicipalities,
} from "@/lib/geo-intelligence-location.functions";
import {
  findExactGeoIntelligenceMunicipality,
  normalizeGeoIntelligenceUF,
  type GeoIntelligenceMunicipality,
} from "@/lib/geo-intelligence-location";

export type SharedGeoLocation = GeoIntelligenceMunicipality & {
  source: "ip" | "manual" | "gps";
};

type GeoLocationContextValue = {
  location: SharedGeoLocation | null;
  status: "resolving" | "resolved";
  setManualLocation: (municipality: GeoIntelligenceMunicipality) => void;
  setDetectedLocation: (municipality: GeoIntelligenceMunicipality) => void;
  requestGpsFallback: () => Promise<SharedGeoLocation | null>;
};

const STORAGE_KEY = "0web_geo_location_v1";
const GeoLocationContext = createContext<GeoLocationContextValue | null>(null);

function readStoredLocation(): SharedGeoLocation | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const value = JSON.parse(raw) as Partial<SharedGeoLocation>;
    if (
      !Number.isSafeInteger(value.id) ||
      Number(value.id) <= 0 ||
      typeof value.city !== "string" ||
      !value.city.trim() ||
      typeof value.state !== "string" ||
      !normalizeGeoIntelligenceUF(value.state) ||
      (value.source !== "manual" && value.source !== "gps")
    ) return null;
    return {
      id: Number(value.id),
      city: value.city,
      state: normalizeGeoIntelligenceUF(value.state)!,
      source: value.source,
    };
  } catch {
    return null;
  }
}

function persistLocation(location: SharedGeoLocation) {
  if (typeof window === "undefined") return;
  try {
    // Persist only the canonical municipality pair. Never store IP or coordinates.
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(location));
  } catch {
    /* storage is optional */
  }
}

export function clearStoredGeoLocationOverride() {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(STORAGE_KEY);
  } catch {
    /* storage is optional */
  }
}

function isBrazil(country?: string) {
  const normalized = (country ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .trim()
    .toLowerCase();
  return normalized === "brasil" || normalized === "brazil";
}

export function GeoLocationProvider({ children }: { children: ReactNode }) {
  const getLocation = useServerFn(getGeoIntelligenceLocation);
  const searchMunicipalities = useServerFn(searchGeoIntelligenceMunicipalities);
  const [location, setLocation] = useState<SharedGeoLocation | null>(null);
  const [status, setStatus] = useState<"resolving" | "resolved">("resolving");
  const manualOverride = useRef(false);
  const locationRef = useRef<SharedGeoLocation | null>(location);
  const selectionVersion = useRef(0);
  locationRef.current = location;
  const getLocationRef = useRef(getLocation);
  const searchRef = useRef(searchMunicipalities);
  getLocationRef.current = getLocation;
  searchRef.current = searchMunicipalities;

  useEffect(() => {
    const stored = readStoredLocation();
    if (stored) {
      manualOverride.current = true;
      locationRef.current = stored;
      setLocation(stored);
      setStatus("resolved");
      return;
    }

    let active = true;
    void getLocationRef.current()
      .then((detected) => {
        if (!active || manualOverride.current) return;
        const next: SharedGeoLocation | null = detected ? { ...detected, source: "ip" } : null;
        locationRef.current = next;
        setLocation(next);
        setStatus("resolved");
      })
      .catch(() => {
        if (!active || manualOverride.current) return;
        locationRef.current = null;
        setLocation(null);
        setStatus("resolved");
      });

    return () => {
      active = false;
    };
  }, []);

  const setManualLocation = useCallback((municipality: GeoIntelligenceMunicipality) => {
    const next: SharedGeoLocation = { ...municipality, source: "manual" };
    selectionVersion.current += 1;
    manualOverride.current = true;
    locationRef.current = next;
    persistLocation(next);
    setLocation(next);
    setStatus("resolved");
  }, []);

  const setDetectedLocation = useCallback((municipality: GeoIntelligenceMunicipality) => {
    // The visitor explicitly restored the canonical IP suggestion after editing.
    const next: SharedGeoLocation = { ...municipality, source: "ip" };
    selectionVersion.current += 1;
    manualOverride.current = true;
    locationRef.current = next;
    clearStoredGeoLocationOverride();
    setLocation(next);
    setStatus("resolved");
  }, []);

  const requestGpsFallback = useCallback(async (): Promise<SharedGeoLocation | null> => {
    // GPS is never requested automatically and cannot replace an existing selection.
    if (status !== "resolved" || locationRef.current) return null;
    const versionAtStart = selectionVersion.current;
    // Keep the legacy GPS/reverse-geocoding module out of the global entry chunk.
    const { requestGpsThenFallback } = await import("@/lib/geo-location");
    const gps = await requestGpsThenFallback(null);
    if (selectionVersion.current !== versionAtStart || locationRef.current) return null;
    const state = normalizeGeoIntelligenceUF(gps?.stateCode ?? gps?.region ?? null);
    if (!gps?.city || !state || !isBrazil(gps.country)) return null;

    try {
      const matches = await searchRef.current({ data: { query: gps.city + "/" + state } });
      if (selectionVersion.current !== versionAtStart || locationRef.current) return null;
      const municipality = findExactGeoIntelligenceMunicipality(gps.city, state, matches);
      if (!municipality) return null;
      const next: SharedGeoLocation = { ...municipality, source: "gps" };
      selectionVersion.current += 1;
      manualOverride.current = true;
      locationRef.current = next;
      persistLocation(next);
      setLocation(next);
      setStatus("resolved");
      return next;
    } catch {
      return null;
    }
  }, [status]);

  return (
    <GeoLocationContext.Provider value={{ location, status, setManualLocation, setDetectedLocation, requestGpsFallback }}>
      {children}
    </GeoLocationContext.Provider>
  );
}

export function useGeoLocation() {
  const value = useContext(GeoLocationContext);
  if (!value) throw new Error("useGeoLocation must be used inside GeoLocationProvider");
  return value;
}
