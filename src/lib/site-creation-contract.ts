import { z } from "zod";
import { primary, extra } from "@/lib/site-profissional/choices";

export const SITE_CREATION_PATH = "/servicos/criacao-de-sites";
export const SITE_CREATION_SOURCE = "criacao-de-sites";
export const SITE_CREATION_NEEDS = [
  { id: "invisivel", label: "Quero aparecer no Google" },
  { id: "credibilidade", label: "Preciso de um site profissional" },
  { id: "parado", label: "Quero organizar minha presença digital" },
  { id: "contato", label: "Quero melhorar atendimento e automação" },
  { id: "renovar", label: "Já tenho um site e quero melhorar" },
  { id: "loja", label: "Quero apresentar e vender meus produtos" },
] as const;
export type SiteCreationNeed = (typeof SITE_CREATION_NEEDS)[number]["id"];
export const SITE_CREATION_SEGMENTS = [...primary, ...extra] as const;
export const SITE_CREATION_PRIORITIES = ["Mais clientes", "Credibilidade", "Pedidos no WhatsApp", "Orçamentos", "Aparecer no Google", "Melhorar velocidade e experiência"] as const;
export const SITE_CREATION_ENTRY_POINTS = ["hero", "recomendador", "familia", "assinatura", "final", "footer"] as const;
export type SiteCreationEntryPoint = (typeof SITE_CREATION_ENTRY_POINTS)[number];

const tag = z.string().trim().max(255).nullish();
const needIds = SITE_CREATION_NEEDS.map(n => n.id);
export const siteCreationIntakeSchema = z.object({
  need: z.string().refine((v): v is SiteCreationNeed => needIds.includes(v as SiteCreationNeed), "Escolha uma necessidade."),
  segment: z.string().refine(v => SITE_CREATION_SEGMENTS.includes(v), "Escolha um segmento."),
  priority: z.enum(SITE_CREATION_PRIORITIES),
  municipality: z.object({
    id: z.number().int().positive(),
    city: z.string().trim().min(2).max(120),
    state: z.string().trim().regex(/^[A-Z]{2}$/),
    source: z.enum(["ip", "manual", "ibge", "gps"]),
  }).strict(),
  name: z.string().trim().min(2).max(100),
  phone: z.string().regex(/^[1-9]{2}(?:9\d{8}|[2-5]\d{7})$/),
  consent: z.literal(true),
  entry: z.enum(SITE_CREATION_ENTRY_POINTS),
  website: z.literal(""),
  attribution: z.object({
    utm_source: tag, utm_medium: tag, utm_campaign: tag, utm_content: tag,
    utm_term: tag, gclid: tag, fbclid: tag,
  }).strict().default({}),
}).strict();
export type SiteCreationIntake = z.infer<typeof siteCreationIntakeSchema>;

export function normalizeSiteCreationPhone(raw: string) {
  return raw.replace(/\D/g, "").replace(/^55(?=\d{10,11}$)/, "").slice(0,11);
}
export function maskSiteCreationPhone(raw: string) {
  const n = normalizeSiteCreationPhone(raw);
  return n.length <= 2 ? n : "(" + n.slice(0,2) + ") " + n.slice(2).replace(/^(\d{4,5})(\d{4})$/, "$1-$2");
}
export function needLabel(id: SiteCreationNeed) {
  return SITE_CREATION_NEEDS.find(n => n.id === id)?.label ?? "";
}
export function buildSiteCreationLeadRecord(input: SiteCreationIntake, municipality: SiteCreationIntake["municipality"], consentedAt: string) {
  return {
    name: input.name,
    phone: input.phone,
    source: SITE_CREATION_SOURCE,
    landing_page: SITE_CREATION_PATH,
    ...input.attribution,
    payload_json: {
      source: SITE_CREATION_SOURCE,
      funnel: "criacao-de-sites-r3",
      placement: input.entry,
      need: needLabel(input.need),
      need_id: input.need,
      segment: input.segment,
      priority: input.priority,
      city: municipality.city,
      state: municipality.state,
      ibge: municipality.id,
      geo_location: { city: municipality.city, state: municipality.state, municipality_ibge_id: municipality.id, source: municipality.source },
      consent: true,
      consented_at: consentedAt,
    },
  };
}
