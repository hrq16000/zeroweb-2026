import { useEffect, useRef, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import {
  getGeoIntelligenceLocation,
  searchGeoIntelligenceMunicipalities,
} from "@/lib/geo-intelligence-location.functions";
import type { GeoIntelligenceMunicipality } from "@/lib/geo-intelligence-location";

type Props = {
  city: string;
  state: string;
  onChange: (municipality: GeoIntelligenceMunicipality | null) => void;
};

export function GeoIntelligenceLocationField({ city, state, onChange }: Props) {
  const getLocation = useServerFn(getGeoIntelligenceLocation);
  const searchMunicipalities = useServerFn(searchGeoIntelligenceMunicipalities);
  const [query, setQuery] = useState(city && state ? `${city}/${state}` : "");
  const [suggestions, setSuggestions] = useState<GeoIntelligenceMunicipality[]>([]);
  const [searching, setSearching] = useState(false);
  const [hint, setHint] = useState("");
  const edited = useRef(false);
  const requestId = useRef(0);

  // Resolve the visitor's city/UF silently. A manual edit always wins over a late GeoIP response.
  useEffect(() => {
    if (city && state) return;
    let active = true;
    void getLocation().then((location) => {
      if (!active || edited.current || !location) return;
      setQuery(`${location.city}/${location.state}`);
      onChange(location);
      setHint("Região aproximada detectada automaticamente.");
    }).catch(() => undefined);
    return () => { active = false; };
  }, []);

  useEffect(() => {
    if (!edited.current || query.trim().length < 2) {
      setSuggestions([]);
      setSearching(false);
      return;
    }

    const currentRequest = ++requestId.current;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setSearching(true);
      void searchMunicipalities({ data: { query: query.trim() } }).then((matches) => {
        if (controller.signal.aborted || currentRequest !== requestId.current) return;
        setSuggestions(matches);
        setSearching(false);

        const normalizedQuery = query.trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        const exact = matches.filter((item) => {
          const cityKey = item.city.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
          return normalizedQuery === cityKey || normalizedQuery === `${cityKey}/${item.state.toLowerCase()}`;
        });
        if (exact.length === 1) selectMunicipality(exact[0]);
      }).catch(() => {
        if (!controller.signal.aborted && currentRequest === requestId.current) {
          setSuggestions([]);
          setSearching(false);
        }
      });
    }, 220);

    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [query]);

  function selectMunicipality(municipality: GeoIntelligenceMunicipality) {
    edited.current = false;
    setQuery(`${municipality.city}/${municipality.state}`);
    setSuggestions([]);
    setHint("");
    onChange(municipality);
  }

  function handleEdit(value: string) {
    edited.current = true;
    setQuery(value);
    setSuggestions([]);
    setHint("");
    onChange(null);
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
        value={query}
        onChange={(event) => handleEdit(event.target.value)}
        placeholder="Ex.: Curitiba/PR"
      />
      {searching && <p className="mt-1.5 text-xs text-slate-300" role="status">Localizando município…</p>}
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
      {hint && <p className="mt-1.5 text-xs text-slate-300" role="status">{hint}</p>}
    </div>
  );
}
