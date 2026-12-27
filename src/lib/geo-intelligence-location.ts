export const GEO_INTELLIGENCE_UFS = new Set([
  "AC", "AL", "AP", "AM", "BA", "CE", "DF", "ES", "GO",
  "MA", "MT", "MS", "MG", "PA", "PB", "PR", "PE", "PI",
  "RJ", "RN", "RS", "RO", "RR", "SC", "SP", "SE", "TO",
]);

export type GeoIntelligenceMunicipality = {
  id: number;
  city: string;
  state: string;
};

export type GeoIntelligenceLocation = GeoIntelligenceMunicipality & {
  source: "ip";
};

export function normalizeGeoIntelligenceText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();
}

const GEO_INTELLIGENCE_STATE_NAMES: Record<string, string> = {
  acre: "AC", alagoas: "AL", amapa: "AP", amazonas: "AM", bahia: "BA",
  ceara: "CE", "distrito federal": "DF", "espirito santo": "ES", goias: "GO",
  maranhao: "MA", "mato grosso": "MT", "mato grosso do sul": "MS",
  "minas gerais": "MG", para: "PA", paraiba: "PB", parana: "PR",
  pernambuco: "PE", piaui: "PI", "rio de janeiro": "RJ",
  "rio grande do norte": "RN", "rio grande do sul": "RS", rondonia: "RO",
  roraima: "RR", "santa catarina": "SC", "sao paulo": "SP", sergipe: "SE",
  tocantins: "TO",
};

export function normalizeGeoIntelligenceUF(value: string | null | undefined): string | null {
  const raw = value?.trim().toUpperCase() ?? "";
  const uf = raw.startsWith("BR-") ? raw.slice(3) : raw;
  if (GEO_INTELLIGENCE_UFS.has(uf)) return uf;
  const stateName = normalizeGeoIntelligenceText(value ?? "").replace(/^estado(?: de)?\s+/, "");
  return GEO_INTELLIGENCE_STATE_NAMES[stateName] ?? null;
}

export function isGeoIntelligenceUF(value: string): boolean {
  return normalizeGeoIntelligenceUF(value) !== null;
}

export function parseGeoIntelligenceLocationQuery(value: string): {
  city: string;
  state: string | null;
} {
  const query = value.trim();
  const match = /^(.*?)(?:\s*\/\s*|\s*,\s*|\s+-\s+)([a-z]{2})$/i.exec(query);
  const city = (match?.[1] ?? query).trim();
  return {
    city,
    state: match ? normalizeGeoIntelligenceUF(match[2]) : null,
  };
}

export function parseVercelGeoIntelligenceHint(headers: {
  country: string | null;
  region: string | null;
  city: string | null;
}): { city: string; state: string } | null {
  if (headers.country?.trim().toUpperCase() !== "BR") return null;
  const state = normalizeGeoIntelligenceUF(headers.region);
  if (!state || !headers.city) return null;

  let city = headers.city;
  try {
    city = decodeURIComponent(city);
  } catch {
    return null;
  }
  city = city.trim().replace(/\s+/g, " ");
  if (!/^[\p{L}\p{M}0-9 .'-]{2,100}$/u.test(city)) return null;
  return { city, state };
}

type IbgeMunicipalityRecord = {
  id?: unknown;
  nome?: unknown;
  microrregiao?: { mesorregiao?: { UF?: { sigla?: unknown } | null } | null } | null;
  "regiao-imediata"?: { "regiao-intermediaria"?: { UF?: { sigla?: unknown } | null } | null } | null;
  UF?: { sigla?: unknown } | null;
};

export function normalizeGeoIntelligenceMunicipalities(value: unknown): GeoIntelligenceMunicipality[] {
  if (!Array.isArray(value)) return [];
  const result: GeoIntelligenceMunicipality[] = [];

  for (const raw of value) {
    if (!raw || typeof raw !== "object") continue;
    const item = raw as IbgeMunicipalityRecord;
    const id = Number(item.id);
    const city = typeof item.nome === "string" ? item.nome.trim() : "";
    const rawUF =
      item.microrregiao?.mesorregiao?.UF?.sigla ??
      item["regiao-imediata"]?.["regiao-intermediaria"]?.UF?.sigla ??
      item.UF?.sigla;
    const state = normalizeGeoIntelligenceUF(typeof rawUF === "string" ? rawUF : null);
    if (!Number.isSafeInteger(id) || id <= 0 || !state ||
      !/^[\p{L}\p{M}0-9 .'-]{2,100}$/u.test(city)) continue;
    result.push({ id, city, state });
  }

  return result;
}

export function findExactGeoIntelligenceMunicipality(
  city: string,
  state: string | null,
  municipalities: GeoIntelligenceMunicipality[],
): GeoIntelligenceMunicipality | null {
  const normalizedCity = normalizeGeoIntelligenceText(city);
  const normalizedState = state ? normalizeGeoIntelligenceUF(state) : null;
  if (!normalizedCity || (state && !normalizedState)) return null;

  const matches = municipalities.filter((item) =>
    normalizeGeoIntelligenceText(item.city) === normalizedCity &&
    (!normalizedState || item.state === normalizedState),
  );
  return matches.length === 1 ? matches[0] : null;
}

export function findUnambiguousGeoIntelligenceSelection(
  query: string,
  matches: GeoIntelligenceMunicipality[],
): GeoIntelligenceMunicipality | null {
  const parsed = parseGeoIntelligenceLocationQuery(query);
  const normalizedCity = normalizeGeoIntelligenceText(parsed.city);
  if (!normalizedCity) return null;
  const exact = matches.filter((item) =>
    normalizeGeoIntelligenceText(item.city) === normalizedCity &&
    (!parsed.state || item.state === parsed.state),
  );
  const hasLongerPrefix = matches.some((item) => {
    const candidate = normalizeGeoIntelligenceText(item.city);
    return candidate.startsWith(normalizedCity) && candidate !== normalizedCity;
  });
  return exact.length === 1 && (parsed.state !== null || !hasLongerPrefix)
    ? exact[0]
    : null;
}

export function suggestGeoIntelligenceMunicipalities(
  query: string,
  municipalities: GeoIntelligenceMunicipality[],
  limit = 8,
): GeoIntelligenceMunicipality[] {
  const parsed = parseGeoIntelligenceLocationQuery(query);
  const term = normalizeGeoIntelligenceText(parsed.city);
  const suffix = /^(.*?)(?:\s*\/\s*|\s*,\s*|\s+-\s+)([a-z]{2})$/i.exec(query.trim());
  if (term.length < 2 || (suffix && !normalizeGeoIntelligenceUF(suffix[2]))) return [];

  return municipalities
    .filter((item) =>
      (!parsed.state || item.state === parsed.state) &&
      normalizeGeoIntelligenceText(item.city).includes(term),
    )
    .sort((a, b) => {
      const aStarts = normalizeGeoIntelligenceText(a.city).startsWith(term) ? 0 : 1;
      const bStarts = normalizeGeoIntelligenceText(b.city).startsWith(term) ? 0 : 1;
      return aStarts - bStarts || a.city.localeCompare(b.city, "pt-BR") || a.state.localeCompare(b.state);
    })
    .slice(0, Math.max(1, Math.min(limit, 12)));
}


export type GeoIntelligenceLocationQuestion = {
  key: string;
  label?: string;
  type?: string;
  options?: Array<{ value: string; label?: string }>;
};

export type GeoIntelligenceLocationAnswerPair = {
  cityKey?: string;
  stateKey?: string;
  combinedKey?: string;
  city: string;
  state: string;
};

function normalizeLocationQuestionKey(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function isCombinedLocationQuestion(question: GeoIntelligenceLocationQuestion): boolean {
  const key = normalizeLocationQuestionKey(question.key);
  const label = normalizeGeoIntelligenceText(question.label ?? "");
  return /^(city|cidade|municipio|municipality|localidade)_?(state|uf)$/.test(key) ||
    /\b(cidade|municipio|municipality)\s*(?:\/|e)\s*(?:uf|estado)\b/.test(label) ||
    /\blocalizacao\b/.test(label);
}

function isCityLocationQuestion(question: GeoIntelligenceLocationQuestion): boolean {
  if (isCombinedLocationQuestion(question)) return false;
  const key = normalizeLocationQuestionKey(question.key);
  const label = normalizeGeoIntelligenceText(question.label ?? "");
  return /(^|_)(city|cidade|municipio|municipality|localidade)(_|$)/.test(key) ||
    /\b(cidade|municipio|municipality|localidade)\b/.test(label);
}

function isStateLocationQuestion(question: GeoIntelligenceLocationQuestion): boolean {
  if (isCombinedLocationQuestion(question)) return false;
  const key = normalizeLocationQuestionKey(question.key);
  const label = normalizeGeoIntelligenceText(question.label ?? "");
  return /(^|_)(state|estado|uf)(_|$)/.test(key) ||
    (/\b(uf|estado)\b/.test(label) && !/estado civil/.test(label));
}

function normalizeLocationOptionToken(value: string): string {
  return normalizeGeoIntelligenceText(value).replace(/[^a-z0-9]/g, "");
}

function stateNameForUF(state: string): string | null {
  return Object.entries(GEO_INTELLIGENCE_STATE_NAMES).find(([, uf]) => uf === state)?.[0] ?? null;
}

function resolveLocationQuestionValue(
  question: GeoIntelligenceLocationQuestion | undefined,
  aliases: string[],
  fallback: string,
): string | null {
  if (!question) return fallback;
  if (question.type === "checkbox") return null;
  if (question.type === "radio" || question.type === "select") {
    const expected = new Set(aliases.map(normalizeLocationOptionToken).filter(Boolean));
    const matches = (question.options ?? []).filter((option) =>
      expected.has(normalizeLocationOptionToken(option.value)) ||
      expected.has(normalizeLocationOptionToken(option.label ?? "")),
    );
    const values = [...new Set(matches.map((option) => option.value))];
    return values.length === 1 ? values[0] : null;
  }
  return fallback;
}

export function findGeoIntelligenceLocationFields(questions: GeoIntelligenceLocationQuestion[]) {
  const combinedKeys: string[] = [];
  const cityKeys: string[] = [];
  const stateKeys: string[] = [];
  for (const question of questions) {
    if (isCombinedLocationQuestion(question)) combinedKeys.push(question.key);
    else if (isCityLocationQuestion(question)) cityKeys.push(question.key);
    else if (isStateLocationQuestion(question)) stateKeys.push(question.key);
  }
  return { cityKeys, stateKeys, combinedKeys };
}

function existingCityMatchesLocation(value: unknown, location: GeoIntelligenceMunicipality): boolean {
  if (typeof value !== "string" || !value.trim()) return true;
  const raw = value.trim();
  const parsed = parseGeoIntelligenceLocationQuery(raw);
  const suffix = /^(.*?)(?:\s*\/\s*|\s*,\s*|\s+-\s+)([a-z]{2})$/i.exec(raw);
  const city = parsed.state ? parsed.city : suffix ? suffix[1].trim() : raw;
  const embeddedState = parsed.state ?? suffix?.[2]?.toUpperCase();
  return normalizeGeoIntelligenceText(city) === normalizeGeoIntelligenceText(location.city) &&
    (!embeddedState || normalizeGeoIntelligenceUF(embeddedState) === location.state);
}

function existingStateMatchesLocation(value: unknown, location: GeoIntelligenceMunicipality): boolean {
  if (typeof value !== "string" || !value.trim()) return true;
  return normalizeGeoIntelligenceUF(value) === location.state;
}

export function buildGeoIntelligenceLocationPrefill(
  questions: GeoIntelligenceLocationQuestion[],
  location: GeoIntelligenceMunicipality,
  existingAnswers: Record<string, unknown> = {},
): Record<string, string> {
  const fields = findGeoIntelligenceLocationFields(questions);
  const questionByKey = new Map(questions.map((question) => [question.key, question]));
  const result: Record<string, string> = {};
  const combined = location.city + "/" + location.state;
  const stateName = stateNameForUF(location.state);

  for (const key of fields.combinedKeys) {
    if (!existingCityMatchesLocation(existingAnswers[key], location)) continue;
    const value = resolveLocationQuestionValue(questionByKey.get(key), [combined, location.city], combined);
    if (value !== null) result[key] = value;
  }

  for (const cityKey of fields.cityKeys) {
    const group = locationQuestionGroup(cityKey);
    const stateKey = fields.stateKeys.find((key) => locationQuestionGroup(key) === group) ??
      (fields.stateKeys.length === 1 ? fields.stateKeys[0] : undefined);
    const existingCity = existingAnswers[cityKey];
    const existingState = stateKey ? existingAnswers[stateKey] : undefined;
    if (!existingCityMatchesLocation(existingCity, location) ||
      !existingStateMatchesLocation(existingState, location)) continue;

    if (stateKey) {
      if (typeof existingCity !== "string" || !existingCity.trim()) {
        const value = resolveLocationQuestionValue(questionByKey.get(cityKey), [location.city], location.city);
        if (value !== null) result[cityKey] = value;
      }
      if (typeof existingState !== "string" || !existingState.trim()) {
        const aliases = stateName ? [location.state, stateName] : [location.state];
        const value = resolveLocationQuestionValue(questionByKey.get(stateKey), aliases, location.state);
        if (value !== null) result[stateKey] = value;
      }
    } else {
      const value = resolveLocationQuestionValue(questionByKey.get(cityKey), [combined, location.city], combined);
      if (value !== null) result[cityKey] = value;
    }
  }

  return result;
}

function locationQuestionGroup(key: string): string {
  return normalizeLocationQuestionKey(key)
    .replace(/city|cidade|municipio|municipality|localidade|state|estado|uf/g, "")
    .replace(/^_+|_+$/g, "");
}

/** Only forms that actually ask for UF may require a complete pair.
 * Legacy city/region answers remain verbatim, not verified municipality data.
 */
export function validateGeoIntelligenceLocationAnswerCompleteness(
  questions: GeoIntelligenceLocationQuestion[],
  answers: Record<string, unknown>,
  country: string,
): void {
  if (country.trim().toUpperCase() !== "BR") return;
  const fields = findGeoIntelligenceLocationFields(questions);
  const pairs = collectGeoIntelligenceLocationAnswerPairs(questions, answers);
  const requiredKeys = [
    ...fields.combinedKeys,
    ...fields.cityKeys.filter((cityKey) => fields.stateKeys.some((stateKey) =>
      locationQuestionGroup(stateKey) === locationQuestionGroup(cityKey),
    ) || fields.stateKeys.length === 1),
  ];
  for (const key of requiredKeys) {
    const value = answers[key];
    if (typeof value === "string" && value.trim() &&
      !pairs.some((pair) => pair.cityKey === key || pair.combinedKey === key)) {
      throw new Error("Informe município e UF juntos para validar a localização.");
    }
  }
}

export function collectGeoIntelligenceLocationAnswerPairs(
  questions: GeoIntelligenceLocationQuestion[],
  answers: Record<string, unknown>,
): GeoIntelligenceLocationAnswerPair[] {
  const fields = findGeoIntelligenceLocationFields(questions);
  const pairs: GeoIntelligenceLocationAnswerPair[] = [];
  const seen = new Set<string>();

  for (const key of fields.combinedKeys) {
    const raw = answers[key];
    if (typeof raw !== "string" || !raw.trim()) continue;
    const parsed = parseGeoIntelligenceLocationQuery(raw);
    const suffix = /^(.*?)(?:\s*\/\s*|\s*,\s*|\s+-\s+)([a-z]{2})$/i.exec(raw.trim());
    const state = parsed.state ?? suffix?.[2]?.toUpperCase() ?? "";
    const city = parsed.state ? parsed.city : suffix ? suffix[1].trim() : raw.trim();
    if (!city || !state) continue;
    const signature = `combined:${key}`;
    if (seen.has(signature)) continue;
    seen.add(signature);
    pairs.push({ combinedKey: key, city, state });
  }

  for (const cityKey of fields.cityKeys) {
    const rawCity = answers[cityKey];
    if (typeof rawCity !== "string" || !rawCity.trim()) continue;
    const parsed = parseGeoIntelligenceLocationQuery(rawCity);
    const suffix = /^(.*?)(?:\s*\/\s*|\s*,\s*|\s+-\s+)([a-z]{2})$/i.exec(rawCity.trim());
    const city = parsed.state ? parsed.city : suffix ? suffix[1].trim() : rawCity.trim();
    const group = locationQuestionGroup(cityKey);
    const stateKey = fields.stateKeys.find((key) => locationQuestionGroup(key) === group) ??
      (fields.stateKeys.length === 1 ? fields.stateKeys[0] : undefined);
    const rawState = stateKey ? answers[stateKey] : undefined;
    const state = typeof rawState === "string" && rawState.trim()
      ? rawState.trim()
      : parsed.state ?? suffix?.[2]?.toUpperCase() ?? "";
    if (!city || !state) continue;
    const signature = `${cityKey}:${stateKey ?? ""}`;
    if (seen.has(signature)) continue;
    seen.add(signature);
    pairs.push({ cityKey, stateKey, city, state });
  }

  return pairs;
}
