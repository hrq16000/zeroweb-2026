import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { useServerFn } from "@tanstack/react-start";
import { listGeoIntelligenceMunicipalitiesByUf, searchGeoIntelligenceMunicipalities } from "@/lib/geo-intelligence-location.functions";
import {
  findUnambiguousGeoIntelligenceSelection,
  GEO_INTELLIGENCE_UFS,
  normalizeGeoIntelligenceText,
  normalizeGeoIntelligenceUF,
  parseGeoIntelligenceLocationQuery,
  type GeoIntelligenceLocation,
  type GeoIntelligenceMunicipality,
} from "@/lib/geo-intelligence-location";
import { useGeoLocation } from "@/components/site/GeoLocationProvider";

export type GeoIntelligenceLocationSelection = {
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
  onChange: (municipality: GeoIntelligenceLocationSelection | null) => void;
  id?: string;
  label?: string;
  placeholder?: string;
  variant?: "dark" | "light";
  /** Business territory may be prefilled from the visitor but must not replace visitor context. */
  locationScope?: "visitor" | "business";
  showGpsFallback?: boolean;
};

const optionId = (fieldId: string, id: number) => `${fieldId}-option-${id}`;

export function GeoIntelligenceLocationField({
  city,
  state,
  municipalityIbgeId,
  locationSource,
  onChange,
  id = "geo-city",
  label,
  placeholder = "Ex.: Curitiba/PR",
  variant = "dark",
  locationScope = "visitor",
  showGpsFallback = true,
}: Props) {
  const searchMunicipalities = useServerFn(searchGeoIntelligenceMunicipalities);
  const listMunicipalities = useServerFn(listGeoIntelligenceMunicipalitiesByUf);
  const { location, status: locationStatus, setManualLocation, setDetectedLocation, requestGpsFallback } = useGeoLocation();
  const [query, setQuery] = useState(city && state ? `${city}/${state}` : city || "");
  const [suggestions, setSuggestions] = useState<GeoIntelligenceMunicipality[]>([]);
  const [searching, setSearching] = useState(false);
  const [lookupFailed, setLookupFailed] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [gpsPending, setGpsPending] = useState(false);
  const [gpsFailed, setGpsFailed] = useState(false);
  const [browseUf, setBrowseUf] = useState("");
  const [browseOptions, setBrowseOptions] = useState<GeoIntelligenceMunicipality[]>([]);
  const [browseStatus, setBrowseStatus] = useState<"idle" | "loading" | "failed">("idle");
  const browseRequest = useRef(0);
  const canOfferGps = showGpsFallback && locationStatus === "resolved" && !location && !municipalityIbgeId;
  const edited = useRef(false);
  const interactionVersion = useRef(0);
  const autoDetected = useRef<GeoIntelligenceLocation | null>(
    locationSource === "ip" && city && state && municipalityIbgeId
      ? { id: municipalityIbgeId, city, state, source: "ip" }
      : null,
  );
  const requestId = useRef(0);
  const onChangeRef = useRef(onChange);
  const searchRef = useRef(searchMunicipalities);
  onChangeRef.current = onChange;
  searchRef.current = searchMunicipalities;

  // The root provider resolves once. A confirmed manual/GPS selection wins over later IP results.
  useEffect(() => {
    if (edited.current || !location) return;
    const parsedCity = parseGeoIntelligenceLocationQuery(city);
    const suffix = /^(.*?)(?:\s*\/\s*|\s*,\s*|\s+-\s+)([a-z]{2})$/i.exec(city.trim());
    const candidateCity = parsedCity.state ? parsedCity.city : suffix ? suffix[1].trim() : city.trim();
    const embeddedState = parsedCity.state ?? suffix?.[2]?.toUpperCase();
    const cityMatches = !city.trim() ||
      (normalizeGeoIntelligenceText(candidateCity) === normalizeGeoIntelligenceText(location.city) &&
        (!embeddedState || normalizeGeoIntelligenceUF(embeddedState) === location.state));
    const stateMatches = !state.trim() || normalizeGeoIntelligenceUF(state) === location.state;
    if (!cityMatches || !stateMatches) return;

    if (location.source === "ip") {
      autoDetected.current = { id: location.id, city: location.city, state: location.state, source: "ip" };
    }
    setQuery(`${location.city}/${location.state}`);
    onChangeRef.current({
      id: location.id,
      city: location.city,
      state: location.state,
      source: location.source === "ip" ? "ip" : location.source === "manual" ? "manual" : "ibge",
    });
  }, [city, state, location]);

  const selectMunicipality = useCallback((municipality: GeoIntelligenceMunicipality) => {
    interactionVersion.current += 1;
    edited.current = false;
    setQuery(municipality.city + "/" + municipality.state);
    setSuggestions([]);
    setActiveIndex(-1);
    setLookupFailed(false);
    if (locationScope === "visitor") {
      // Only a visitor-locality choice may update the session-wide visitor context.
      setManualLocation(municipality);
    }
    onChangeRef.current({ ...municipality, source: "manual" });
  }, [locationScope, setManualLocation]);

  useEffect(() => {
    if (!edited.current || query.trim().length < 2) {
      setSuggestions([]);
      setSearching(false);
      setActiveIndex(-1);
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
        setActiveIndex(-1);
        setLookupFailed(false);

        // A complete, unambiguous city/UF pair is selected without an extra click.
        const selection = findUnambiguousGeoIntelligenceSelection(query, matches);
        if (selection) selectMunicipality(selection);
      }).catch(() => {
        if (active && currentRequest === requestId.current) {
          setSuggestions([]);
          setSearching(false);
          setActiveIndex(-1);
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
    interactionVersion.current += 1;
    const parsed = parseGeoIntelligenceLocationQuery(value);
    const detected = autoDetected.current;
    if (detected && parsed.state === detected.state &&
      normalizeGeoIntelligenceText(parsed.city) === normalizeGeoIntelligenceText(detected.city)) {
      edited.current = false;
      setQuery(value);
      setSuggestions([]);
      setActiveIndex(-1);
      setLookupFailed(false);
      if (locationScope === "visitor") setDetectedLocation(detected);
      onChangeRef.current(detected);
      return;
    }

    edited.current = true;
    setQuery(value);
    setSuggestions([]);
    setActiveIndex(-1);
    setLookupFailed(false);
    if (parsed.state && parsed.city.length >= 2) {
      onChangeRef.current({ id: null, city: parsed.city, state: parsed.state, source: "manual" });
    } else {
      onChangeRef.current(null);
    }
  }

  async function handleGpsFallback() {
    if (!canOfferGps || gpsPending) return;
    setGpsFailed(false);
    const interactionAtStart = interactionVersion.current;
    const previousQuery = query;
    const wasEdited = edited.current;
    edited.current = false;
    setSuggestions([]);
    setActiveIndex(-1);
    setGpsPending(true);
    try {
      const detected = await requestGpsFallback();
      // A manual edit/selection made while GPS or IBGE lookup was pending wins.
      if (interactionVersion.current !== interactionAtStart) return;
      if (detected) {
        setQuery(detected.city + "/" + detected.state);
        onChangeRef.current({
          id: detected.id,
          city: detected.city,
          state: detected.state,
          source: "ibge",
        });
      } else {
        edited.current = wasEdited;
        setQuery(previousQuery);
        setGpsFailed(true);
      }
    } catch {
      if (interactionVersion.current === interactionAtStart) {
        edited.current = wasEdited;
        setQuery(previousQuery);
        setGpsFailed(true);
      }
    } finally {
      setGpsPending(false);
    }
  }

  async function browseMunicipalities(state: string) {
    const current = ++browseRequest.current;
    setBrowseUf(state);
    setBrowseOptions([]);
    setBrowseStatus(state ? "loading" : "idle");
    if (!state) return;
    try {
      const matches = await listMunicipalities({ data: { state } });
      if (browseRequest.current !== current) return;
      setBrowseOptions(matches);
      setBrowseStatus(matches.length ? "idle" : "failed");
    } catch {
      if (browseRequest.current === current) setBrowseStatus("failed");
    }
  }

  function handleKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "Escape" && suggestions.length > 0) {
      event.preventDefault();
      setSuggestions([]);
      setActiveIndex(-1);
      return;
    }
    if (suggestions.length === 0) return;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((current) => current < 0 ? 0 : (current + 1) % suggestions.length);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((current) => current < 0 ? suggestions.length - 1 : (current - 1 + suggestions.length) % suggestions.length);
    } else if (event.key === "Enter" && activeIndex >= 0) {
      event.preventDefault();
      selectMunicipality(suggestions[activeIndex]);
    }
  }

  const light = variant === "light";
  const inputClass = light
    ? "mt-1 w-full min-h-11 rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
    : "mt-2 min-h-12 w-full rounded-xl border border-white/30 bg-[#13243a] px-4 py-3 text-base text-white placeholder:text-slate-200 outline-none transition focus:border-cyan-300 focus:ring-2 focus:ring-cyan-300/25";
  const resolvedLabel = label ?? (locationScope === "business" ? "Cidade principal *" : "Cidade / UF *");
  const labelClass = light ? "block text-sm font-medium text-foreground" : "block text-sm font-semibold text-white";
  const listClass = light
    ? "mt-2 max-h-48 overflow-y-auto rounded-xl border border-border bg-card p-1 shadow-xl"
    : "mt-2 max-h-48 overflow-y-auto rounded-xl border border-white/20 bg-[#13243a] p-1 shadow-xl";
  const optionClass = light
    ? "min-h-11 w-full rounded-lg px-3 py-2 text-left text-sm text-foreground hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
    : "min-h-11 w-full rounded-lg px-3 py-2 text-left text-sm text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300";

  return (
    <div className="min-w-0">
      <label className={labelClass} htmlFor={id}>{resolvedLabel}</label>
      <input
        id={id}
        className={inputClass}
        maxLength={120}
        autoComplete="address-level2"
        autoCapitalize="words"
        spellCheck={false}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={suggestions.length > 0}
        aria-controls={`${id}-suggestions`}
        aria-activedescendant={activeIndex >= 0 ? optionId(id, suggestions[activeIndex].id) : undefined}
        data-municipality-ibge-id={municipalityIbgeId ?? ""}
        data-location-source={locationSource}
        value={query}
        onChange={(event) => handleEdit(event.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
      />
      {locationStatus === "resolving" && !city && !state && (
        <p className={light ? "mt-1.5 text-xs text-muted-foreground" : "mt-1.5 text-xs text-slate-300"} role="status">
          Detectando município e UF…
        </p>
      )}
      {locationSource === "ip" && (
        <p className={light ? "mt-1.5 text-xs text-muted-foreground" : "mt-1.5 text-xs text-slate-300"} role="status">
          {locationScope === "business"
            ? "Preenchemos com a sua região. Ajuste só se a empresa atende em outra cidade."
            : "Cidade e UF aproximadas detectadas automaticamente. Ajuste somente se necessário."}
        </p>
      )}
      {canOfferGps && (
        <button
          type="button"
          onClick={() => void handleGpsFallback()}
          disabled={gpsPending}
          className={light ? "mt-1.5 text-xs text-muted-foreground underline underline-offset-2 disabled:opacity-50" : "mt-1.5 text-xs text-slate-300 underline underline-offset-2 disabled:opacity-50"}
        >
          {gpsPending ? "Localizando…" : "Usar minha localização por GPS"}
        </button>
      )}
      {canOfferGps && gpsFailed && (
        <p className={light ? "mt-1.5 text-xs text-muted-foreground" : "mt-1.5 text-xs text-slate-300"} role="status">
          O GPS não conseguiu preencher sua região. Você também pode selecionar na lista sem digitar.
        </p>
      )}
      {locationStatus === "resolved" && !location && !municipalityIbgeId && (
        <details className="mt-2">
          <summary className="cursor-pointer text-sm underline underline-offset-2">Escolher na lista sem digitar</summary>
          <label className={labelClass} htmlFor={`${id}-browse-state`}>UF</label>
          <select id={`${id}-browse-state`} value={browseUf} onChange={(event) => void browseMunicipalities(event.target.value)} className={inputClass}>
            <option value="">Selecione o estado</option>
            {Array.from(GEO_INTELLIGENCE_UFS).sort().map((uf) => <option key={uf}>{uf}</option>)}
          </select>
          <label className={labelClass} htmlFor={`${id}-browse-city`}>Município</label>
          <select id={`${id}-browse-city`} value="" disabled={!browseOptions.length} onChange={(event) => {
            const selected = browseOptions.find(({ id }) => id === Number(event.target.value));
            if (selected) {
              setBrowseUf("");
              setBrowseOptions([]);
              selectMunicipality(selected);
              requestAnimationFrame(() => document.getElementById(id)?.focus());
            }
          }} className={inputClass}>
            <option value="">{browseStatus === "loading" ? "Carregando municípios…" : "Selecione o município"}</option>
            {browseOptions.map(({ id, city }) => <option key={id} value={id}>{city}</option>)}
          </select>
          {browseStatus === "failed" && <button type="button" className="mt-2 text-sm underline" onClick={() => void browseMunicipalities(browseUf)}>Lista indisponível. Tentar novamente</button>}
        </details>
      )}
      {searching && <p className={light ? "mt-1.5 text-xs text-muted-foreground" : "mt-1.5 text-xs text-slate-300"} role="status">Localizando município…</p>}
      {!searching && locationSource === "manual" && query.trim().length >= 2 && !municipalityIbgeId && suggestions.length === 0 && (
        <p className={light ? "mt-1.5 text-xs text-muted-foreground" : "mt-1.5 text-xs text-slate-300"} role="status">
          {lookupFailed
            ? "Catálogo temporariamente indisponível. Tente novamente."
            : "Não encontramos essa combinação. Confira a cidade e a UF."}
        </p>
      )}
      {suggestions.length > 0 && (
        <ul id={`${id}-suggestions`} role="listbox" className={listClass}>
          {suggestions.map((item, index) => (
            <li key={item.id} role="presentation">
              <button
                id={optionId(id, item.id)}
                type="button"
                role="option"
                aria-selected={activeIndex === index}
                className={`${optionClass} ${activeIndex === index ? (light ? "bg-muted" : "bg-white/10") : ""}`}
                onMouseDown={(event) => event.preventDefault()}
                onMouseEnter={() => setActiveIndex(index)}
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
