export const MIKAELA_SLUG = "mikaela-diarista";
export const MIKAELA_LAUNCH = "2026-12-12T00:00:00-03:00";
export const MIKAELA_FIRST_DATE = "2026-12-12";
export const MIKAELA_PRICE = 175;
export const MIKAELA_HOURS = 8;

export function isMikaelaLaunchOpen(now = Date.now()): boolean {
  return Number.isFinite(now) && now >= Date.parse(MIKAELA_LAUNCH);
}

export function mikaelaLocalDate(now = Date.now()): string {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Sao_Paulo", year: "numeric", month: "2-digit", day: "2-digit",
  }).formatToParts(new Date(now));
  const part = (type: string) => parts.find((item) => item.type === type)?.value;
  return [part("year"), part("month"), part("day")].join("-");
}

export function isMikaelaRequestDate(value: string, now = Date.now()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(now)) return false;
  const date = new Date(value + "T12:00:00Z");
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value &&
    value >= MIKAELA_FIRST_DATE && value >= mikaelaLocalDate(now);
}

export function isMikaelaPublicReady(contactConfigured: boolean, now = Date.now()): boolean {
  return contactConfigured && isMikaelaLaunchOpen(now);
}

export const environments = ["Casa", "Apartamento", "Outro ambiente (consultar)"] as const;
export const cleaningAreas = ["Cozinha", "Banheiros", "Quartos", "Sala", "Área de serviço", "Outros ambientes"] as const;
export const materialOptions = ["A combinar", "Tenho materiais de limpeza", "Preciso combinar os materiais"] as const;
export type CleaningArea = (typeof cleaningAreas)[number];
export type MaterialOption = (typeof materialOptions)[number];

// The announced offer is a single daily rate, not an hourly tariff.
export function mikaelaDailyOffer() {
  return { price: MIKAELA_PRICE, maxHours: MIKAELA_HOURS, requiresConfirmation: true as const };
}

export type MikaelaRequest = {
  environment: (typeof environments)[number];
  city: string;
  neighborhood: string;
  preferredDate: string;
  notes: string;
  consent: boolean;
  areas: CleaningArea[];
  materials: MaterialOption;
};

export function buildMikaelaMessage(request: MikaelaRequest): string {
  if (!request.consent || !environments.includes(request.environment) ||
      !request.city.trim() || !request.neighborhood.trim() ||
      !Array.isArray(request.areas) || request.areas.length > cleaningAreas.length ||
      !request.areas.every((area) => cleaningAreas.includes(area)) ||
      !materialOptions.includes(request.materials) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(request.preferredDate) ||
      request.preferredDate < "2026-12-12") {
    throw new Error("Confira os dados e autorize o encaminhamento.");
  }
  return [
    "Olá, Mikaela! Gostaria de consultar uma diária de limpeza.",
    "Diária promocional: R$ 175,00 — até 8 horas.",
    "Ambiente: " + request.environment,
    request.areas.length ? "Prioridades: " + [...new Set(request.areas)].join(", ") : "",
    "Materiais de limpeza: " + request.materials,
    "Cidade: " + request.city.trim(),
    "Bairro: " + request.neighborhood.trim(),
    "Data desejada: " + request.preferredDate.split("-").reverse().join("/"),
    request.notes.trim() ? "Observações: " + request.notes.trim() : "",
    "Podemos confirmar disponibilidade e o que está incluído?",
    "Origem: 0WEB / Mikaela Diarista",
  ].filter(Boolean).join("\n");
}
