import { useCallback, useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  getGeoIntelligenceLocation,
  searchGeoIntelligenceMunicipalities,
} from "@/lib/geo-intelligence-location.functions";
import {
  normalizeGeoIntelligenceText,
  parseGeoIntelligenceLocationQuery,
  type GeoIntelligenceLocation,
  type GeoIntelligenceMunicipality,
} from "@/lib/geo-intelligence-location";

type LocationSelection = {
  id: number | null;
  city: string;
  state: string;
  source: "ip" | "ibge" | "manual";
};

type Props = {
  city: string;
  state: string;
  municipalityIbgeId: number | null;
  locationSource: "" | "ip" | "ibge" | "manual";
  onChange: (municipality: LocationSelection | null) => void;
};

export function GeoIntelligenceLocationField({ city, state, municipalityIbgeId, locationSource, onChange }: Props) {
  const getLocation = useServerFn(getGeoIntelligenceLocation);
  const searchMunicipalities = useServerFn(searchGeoIntelligenceMunicipalities);
  const [query, setQuery] = useState(city && state ? `${city}/${state}` : "");
  const [suggestions, setSuggestions] = useState<GeoIntelligenceMunicipality[]>([]);
  const [searching, setSearching] = useState(false);
  const [lookupFailed, setLookupFailed] = useState(false);
  const edited = useRef(false);
  const autoDetected = useRef<GeoIntelligenceLocation | null>(null);
  const requestId = useRef(0);
  const onChangeRef = useRef(onChange);
  const getLocationRef = useRef(getLocation);
  const searchRef = useRef(searchMunicipalities);
  onChangeRef.current = onChange;
  getLocationRef.current = getLocation;
  searchRef.current = searchMunicipalities;

  // GeoIP is silent and approximate. Never overwrite a visitor's manual correction.
  useEffect(() => {
    if (city && state) return;
    let active = true;
    void getLocationRef.current().then((location) => {
      if (!active || edited.current || !location) return;
      autoDetected.current = location;
      setQuery(`${location.city}/${location.state}`);
      onChangeRef.current(location);
    }).catch(() => undefined);
    return () => { active = false; };
  }, [city, state]);

  const selectMunicipality = useCallback((municipality: GeoIntelligenceMunicipality) => {
    edited.current = false;
    setQuery(`${municipality.city}/${municipality.state}`);
    setSuggestions([]);
    setLookupFailed(false);
    onChangeRef.current({ ...municipality, source: "ibge" });
  }, []);

  useEffect(() => {
    if (!edited.current || query.trim().length < 2) {
      setSuggestions([]);
      setSearching(false);
      return;
    }

    const currentRequest = ++requestId.current;
    let active = true;
    const timer = window.setTimeout(() => {
      setSearching(true);
      void searchRef.current({ data: { query: query.trim() } }).then((matches) => {
        if (!active || currentRequest !== requestId.current) return;
        setSuggestions(matches);
        setSearching(false);

        const parsed = parseGeoIntelligenceLocationQuery(query);
        const exact = matches.filter((item) =>
          normalizeGeoIntelligenceText(item.city) === normalizeGeoIntelligenceText(parsed.city) &&
          (!parsed.state || item.state === parsed.state),
        );
        if (exact.length === 1) selectMunicipality(exact[0]);
      }).catch(() => {
        if (active && currentRequest === requestId.current) {
          setSuggestions([]);
          setSearching(false);
          setLookupFailed(true);
        }
      });
    }, 220);

    return () => {
      active = false;
      window.clearTimeout(timer);
    };
  }, [query, selectMunicipality]);

  function handleEdit(value: string) {
    const parsed = parseGeoIntelligenceLocationQuery(value);
    const detected = autoDetected.current;
    if (detected && parsed.state === detected.state &&
      normalizeGeoIntelligenceText(parsed.city) === normalizeGeoIntelligenceText(detected.city)) {
      edited.current = false;
      setQuery(value);
      setSuggestions([]);
      setLookupFailed(false);
      onChangeRef.current(detected);
      return;
    }

    edited.current = true;
    setQuery(value);
    setSuggestions([]);
    setLookupFailed(false);
    if (parsed.state && parsed.city.length >= 2) {
      onChangeRef.current({ id: null, city: parsed.city, state: parsed.state, source: "manual" });
    } else {
      onChangeRef.current(null);
    }
  }

  return (
    <div className="min-w-0">
      <label className="block text-sm font-semibold text-white" htmlFor="geo-city">
        Cidade principal *
      </label>
      <input
        id="geo-city"
        className="mt-2 min-h-12 w-full rounded-xl border border-white/30 bg-[#13243a] px-4 py-3 text-base text-white placeholder:text-slate-200 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/25"
        maxLength={120}
        autoComplete="address-level2"
        autoCapitalize="words"
        spellCheck={false}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={suggestions.length > 0}
        aria-controls="geo-city-suggestions"
        data-municipality-ibge-id={municipalityIbgeId ?? ""}
        data-location-source={locationSource}
        value={query}
        onChange={(event) => handleEdit(event.target.value)}
        placeholder="Ex.: Curitiba/PR"
      />
      {searching && <p className="mt-1.5 text-xs text-slate-300" role="status">Localizando município…</p>}
      {!searching && query.trim().length >= 2 && locationSource === "manual" && !municipalityIbgeId && suggestions.length === 0 && (
        <p className="mt-1.5 text-xs text-slate-300" role="status">
          {lookupFailed
            ? "Catálogo temporariamente indisponível. Tente novamente."
            : "Não encontramos essa combinação. Confira a cidade e a UF."}
        </p>
      )}
      {suggestions.length > 0 && (
        <ul id="geo-city-suggestions" role="listbox" className="mt-2 max-h-48 overflow-y-auto rounded-xl border border-white/20 bg-[#13243a] p-1 shadow-xl">
          {suggestions.map((item) => (
            <li key={item.id} role="presentation">
              <button
                type="button"
                role="option"
                aria-selected={false}
                className="min-h-11 w-full rounded-lg px-3 py-2 text-left text-sm text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectMunicipality(item)}
              >
                {item.city}/{item.state}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
