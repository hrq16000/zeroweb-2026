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
import { requestGpsThenFallback } from "@/lib/geo-location";

export type SharedGeoLocation = GeoIntelligenceMunicipality & {
  source: "ip" | "manual" | "gps";
};

type GeoLocationContextValue = {
  location: SharedGeoLocation | null;
  status: "resolving" | "resolved";
  setManualLocation: (municipality: GeoIntelligenceMunicipality) => void;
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
  const getLocationRef = useRef(getLocation);
  const searchRef = useRef(searchMunicipalities);
  getLocationRef.current = getLocation;
  searchRef.current = searchMunicipalities;

  useEffect(() => {
    const stored = readStoredLocation();
    if (stored) {
      manualOverride.current = true;
      setLocation(stored);
      setStatus("resolved");
      return;
    }

    let active = true;
    void getLocationRef.current()
      .then((detected) => {
        if (!active || manualOverride.current) return;
        setLocation(detected ? { ...detected, source: "ip" } : null);
        setStatus("resolved");
      })
      .catch(() => {
        if (!active || manualOverride.current) return;
        setLocation(null);
        setStatus("resolved");
      });

    return () => {
      active = false;
    };
  }, []);

  const setManualLocation = useCallback((municipality: GeoIntelligenceMunicipality) => {
    const next: SharedGeoLocation = { ...municipality, source: "manual" };
    manualOverride.current = true;
    persistLocation(next);
    setLocation(next);
    setStatus("resolved");
  }, []);

  const requestGpsFallback = useCallback(async (): Promise<SharedGeoLocation | null> => {
    // GPS is never requested automatically and cannot replace an existing selection.
    if (status !== "resolved" || location) return null;
    const gps = await requestGpsThenFallback(null);
    const state = normalizeGeoIntelligenceUF(gps?.stateCode ?? gps?.region ?? null);
    if (!gps?.city || !state || !isBrazil(gps.country)) return null;

    try {
      const matches = await searchRef.current({ data: { query: `${gps.city}/${state}` } });
      const municipality = findExactGeoIntelligenceMunicipality(gps.city, state, matches);
      if (!municipality) return null;
      const next: SharedGeoLocation = { ...municipality, source: "gps" };
      manualOverride.current = true;
      persistLocation(next);
      setLocation(next);
      setStatus("resolved");
      return next;
    } catch {
      return null;
    }
  }, [location, status]);

  return (
    <GeoLocationContext.Provider value={{ location, status, setManualLocation, requestGpsFallback }}>
      {children}
    </GeoLocationContext.Provider>
  );
}

export function useGeoLocation() {
  const value = useContext(GeoLocationContext);
  if (!value) throw new Error("useGeoLocation must be used inside GeoLocationProvider");
  return value;
}
