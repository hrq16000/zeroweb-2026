export type GeoIntelligenceLeadForMessage = {
  id: string;
  name?: string | null;
  company?: string | null;
  audience_tag?: string | null;
  payload_json?: unknown;
};

function asRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function clean(value: unknown, max = 180): string {
  if (typeof value !== "string" && typeof value !== "number") return "";
  return String(value)
    .replace(/[\u0000-\u001f\u007f]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function getGeoIntelligenceProtocol(leadId: string): string {
  const fragment = leadId.replace(/[^a-f0-9]/gi, "").slice(0, 8).toUpperCase();
  return "GEO-" + (fragment || "NOVO");
}

export function buildGeoIntelligenceMessage(lead: GeoIntelligenceLeadForMessage): string {
  const payload = asRecord(lead.payload_json);
  const location = [clean(payload.city, 80), clean(payload.state, 2)]
    .filter(Boolean)
    .join("/");
  const lines = [
    "Olá! Quero conversar sobre o GEO Intelligence 360° da 0WEB.",
    "Protocolo: " + getGeoIntelligenceProtocol(lead.id),
    "Empresa: " + (clean(lead.company, 120) || "Não informada"),
    "Contato: " + (clean(lead.name, 120) || "Não informado"),
    "Segmento: " + (clean(lead.audience_tag, 100) || "Não informado"),
    location ? "Localidade: " + location : "",
    clean(payload.coverage_mode, 40) ? "Abrangência: " + clean(payload.coverage_mode, 40) : "",
    clean(payload.website, 180) ? "Site: " + clean(payload.website, 180) : "",
    clean(payload.instagram, 120) ? "Instagram: " + clean(payload.instagram, 120) : "",
    clean(payload.main_offer, 220) ? "Oferta prioritária: " + clean(payload.main_offer, 220) : "",
    clean(payload.target_audience, 180) ? "Público desejado: " + clean(payload.target_audience, 180) : "",
    clean(payload.priority_questions, 240) ? "Perguntas recorrentes: " + clean(payload.priority_questions, 240) : "",
    clean(payload.differentials, 240) ? "Diferenciais: " + clean(payload.differentials, 240) : "",
    "Serviço: GEO Intelligence 360° — investimento apresentado de R$ 997,99.",
  ];
  return lines.filter(Boolean).join("\n").slice(0, 1600);
}
