export const GEO_INTELLIGENCE_FUNNEL_SLUG = "funnel-geo-intelligence-360";
export const GEO_INTELLIGENCE_LEAD_SOURCE = "geo-intelligence-360";
export const GEO_INTELLIGENCE_OFFER_SLUG = "posicionamento-ia";
export const GEO_INTELLIGENCE_PRICE_CENTS = 99_799;
export const GEO_INTELLIGENCE_LANDING_URL = "https://0web.com.br/posicionamento-ia";
export const GEO_INTELLIGENCE_COVERAGE_OPTIONS = ["nacional", "local", "regional", "internacional"] as const;
export type GeoIntelligenceCoverage = typeof GEO_INTELLIGENCE_COVERAGE_OPTIONS[number];

// Format check only. It does not verify ownership or WhatsApp availability.
export function isGeoIntelligencePhone(value: string): boolean {
  const phone = value.trim();
  if (!/^\+?[\d\s().-]+$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15 && !/^(\d)\1+$/.test(digits);
}

export { isGeoIntelligenceUF } from "./geo-intelligence-location";

export type GeoIntelligenceFormAnswers = {
  companyName: string;
  segment: string;
  mainOffer: string;
  city: string;
  state: string;
  municipalityIbgeId: number | null;
  locationSource: "" | "ip" | "ibge" | "manual";
  coverage: GeoIntelligenceCoverage | "";
  website: string;
  instagram: string;
  customerQuestion: string;
  objective: string;
  digitalPresence: string[];
  contactName: string;
  consent: boolean;
  email: string;
  phone: string;
};

export type GeoIntelligenceAttribution = {
  utm_source?: string | null;
  utm_medium?: string | null;
  utm_campaign?: string | null;
  utm_content?: string | null;
  utm_term?: string | null;
  gclid?: string | null;
  fbclid?: string | null;
  referrer?: string | null;
};

const clean = (value: string, max = 500) => value.trim().slice(0, max);
const optional = (value: string, max = 500) => clean(value, max) || null;

export function hasGeoIntelligenceContact(answers: Pick<GeoIntelligenceFormAnswers, "email" | "phone">) {
  return Boolean(clean(answers.email, 200) || clean(answers.phone, 40));
}

/**
 * Produces the canonical CRM record for this offer.
 * Contact details stay in the dedicated lead columns; the business brief and
 * consent/attribution snapshot stay in payload_json for the admin dossier.
 */
export function buildGeoIntelligenceLeadRecord(
  answers: GeoIntelligenceFormAnswers,
  attribution: GeoIntelligenceAttribution,
  consentedAt: string,
) {
  if (!answers.consent) throw new Error("GEO Intelligence consent is required.");
  const normalizedAttribution = {
    utm_source: optional(attribution.utm_source ?? "", 255),
    utm_medium: optional(attribution.utm_medium ?? "", 255),
    utm_campaign: optional(attribution.utm_campaign ?? "", 255),
    utm_content: optional(attribution.utm_content ?? "", 255),
    utm_term: optional(attribution.utm_term ?? "", 255),
    gclid: optional(attribution.gclid ?? "", 255),
    fbclid: optional(attribution.fbclid ?? "", 255),
    referrer: optional(attribution.referrer ?? "", 500),
  };

  return {
    name: clean(answers.contactName, 200),
    email: optional(answers.email, 200),
    phone: optional(answers.phone, 40),
    company: clean(answers.companyName, 200),
    source: GEO_INTELLIGENCE_LEAD_SOURCE,
    landing_page: GEO_INTELLIGENCE_LANDING_URL,
    hero_variant: "geo-intelligence-360",
    cta_variant: "dedicated-funnel-r1",
    ...normalizedAttribution,
    offer_slug: GEO_INTELLIGENCE_OFFER_SLUG,
    audience_tag: GEO_INTELLIGENCE_LEAD_SOURCE,
    payload_json: {
      funnel_slug: GEO_INTELLIGENCE_FUNNEL_SLUG,
      service_name: "GEO Intelligence 360°",
      package: {
        price_cents: GEO_INTELLIGENCE_PRICE_CENTS,
        currency: "BRL",
        display_price: "R$ 997,99",
      },
      answers: {
        empresa: clean(answers.companyName, 200),
        segmento: clean(answers.segment, 160),
        oferta_principal: clean(answers.mainOffer, 1000),
        cidade: clean(answers.city, 120),
        uf: clean(answers.state, 2).toUpperCase(),
        municipio_ibge_id: answers.municipalityIbgeId,
        origem_localidade: answers.locationSource,
        abrangencia: clean(answers.coverage, 80),
        site: optional(answers.website, 500),
        instagram: optional(answers.instagram, 160),
        pergunta_cliente: clean(answers.customerQuestion, 1200),
        objetivo: clean(answers.objective, 200),
        presenca_digital: answers.digitalPresence.map((item) => clean(item, 80)).filter(Boolean).slice(0, 12),
      },
      consent: {
        accepted: true,
        accepted_at: consentedAt,
        purpose: "Responder à solicitação sobre o serviço GEO Intelligence 360°.",
      },
      attribution: normalizedAttribution,
    },
  };
}
