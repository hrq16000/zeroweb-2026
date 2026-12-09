export const MIKAELA_SLUG = "mikaela-diarista";
export const MIKAELA_LAUNCH = "2026-12-12T00:00:00-03:00";
export const MIKAELA_PRICE = 175;
export const MIKAELA_HOURS = 8;

export function isMikaelaLaunchOpen(now = Date.now()): boolean {
  return Number.isFinite(now) && now >= Date.parse(MIKAELA_LAUNCH);
}

export const environments = ["Casa", "Apartamento", "Outro ambiente (consultar)"] as const;
export type MikaelaRequest = {
  environment: (typeof environments)[number];
  city: string;
  neighborhood: string;
  preferredDate: string;
  notes: string;
  consent: boolean;
};

export function buildMikaelaMessage(request: MikaelaRequest): string {
  if (!request.consent || !environments.includes(request.environment) ||
      !request.city.trim() || !request.neighborhood.trim() ||
      !/^\d{4}-\d{2}-\d{2}$/.test(request.preferredDate) ||
      request.preferredDate < "2026-12-12") {
    throw new Error("Confira os dados e autorize o encaminhamento.");
  }
  return [
    "Olá, Mikaela! Gostaria de consultar uma diária de limpeza.",
    "Diária promocional: R$ 175,00 — até 8 horas.",
    "Ambiente: " + request.environment,
    "Cidade: " + request.city.trim(),
    "Bairro: " + request.neighborhood.trim(),
    "Data desejada: " + request.preferredDate.split("-").reverse().join("/"),
    request.notes.trim() ? "Observações: " + request.notes.trim() : "",
    "Podemos confirmar disponibilidade e o que está incluído?",
    "Origem: 0WEB / Mikaela Diarista",
  ].filter(Boolean).join("\n");
}
