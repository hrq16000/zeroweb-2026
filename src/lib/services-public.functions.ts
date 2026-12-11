import { GOOGLE_BUSINESS_ONE_TIME_PRICE, LOCAL_TRAFFIC_OFFER, SITE_EXPRESS_PRICE } from "@/lib/service-commercial-scope";
// Server fns públicas para ler serviços da tabela public.services.
// Faz fallback para o arquivo services-data.ts caso a tabela esteja vazia ou
// o serviço não exista lá ainda. Usado por /servicos e /servicos/$slug.
import { SOCIAL_MEDIA_SLUG, SOCIAL_MEDIA_CATALOG, SOCIAL_MEDIA_CONDITIONS, SOCIAL_MEDIA_SEO_DESCRIPTION } from "./social-media-offers";
import { createServerFn } from "@tanstack/react-start";
import { canonicalServiceCoverUrl } from "@/lib/service-cover-bindings";
import { isKnownLegacyServiceImage } from "@/lib/service-legacy-image-recovery";
import { recoverGoogleAdsGallery } from "@/lib/service-gallery-recovery";
import { z } from "zod";
import { SERVICES, type ServiceData, type ServiceCategory } from "@/lib/services-data";
import blogMarketingCover from "@/assets/blog-marketing.webp";
import blogAutomacaoCover from "@/assets/blog-automacao-leads.jpg";
import blogChatbotCover from "@/assets/blog-ia-whatsapp.jpg";
import blogSocialCover from "@/assets/blog-meta-ads.jpg";
import blogSitesCover from "@/assets/blog-sites.webp";
import blogRoiTrafegoCover from "@/assets/blog-roi-trafego.jpg";
import blogGoogleAdsCover from "@/assets/blog-google-ads.jpg";
import heroDashboardCover from "@/assets/hero-dashboard.webp";
import coverLocal from "@/assets/cover-local.jpg";
import coverSeo from "@/assets/cover-seo.jpg";
import coverSiteExpress from "@/assets/cover-site-express.jpg";
import coverTrafegoPago from "@/assets/cover-trafego-pago.jpg";
import coverGoogleAds from "@/assets/cover-google-ads.jpg";



import { isServiceSolution } from "@/lib/is-solution";
import { getSupabasePublicServer, getSupabaseAdminOptional } from "@/lib/supabase-public.server";

type DbServiceRow = {
  slug: string;
  name: string;
  category: string;
  title: string;
  h1: string;
  description: string;
  service_type: string;
  problems: unknown;
  benefits: unknown;
  process: unknown;
  faq: unknown;
  keywords: unknown;
  cta_label: string;
  image_path: string | null;
  image_alt: string | null;
  seo_title: string | null;
  seo_description: string | null;
  display_order: number;
  price: number | string | null;
  price_period: string | null;
  delivery_days: string | null;
  conditions: string | null;
  show_in_menu: boolean | null;
  show_in_footer: boolean | null;
  show_in_home_featured: boolean | null;
  show_in_sitemap: boolean | null;
  is_solution: boolean | null;
  funnels: unknown;
  gallery: unknown;
  sections: unknown;
  og_image_path: string | null;
  og_type: string | null;
  schema_jsonld: unknown;
  rich_html: string | null;
};

/**
 * Aceita tanto array de strings puras quanto array de objetos
 * `{title, description}` (formato usado no painel novo). Para objetos,
 * concatena "Título — Descrição" preservando o conteúdo editorial.
 */
function asStringArray(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v
    .map((x) => {
      if (typeof x === "string") return x;
      if (x && typeof x === "object") {
        const o = x as { title?: unknown; description?: unknown; label?: unknown; text?: unknown };
        const title = String(o.title ?? o.label ?? "").trim();
        const desc = String(o.description ?? o.text ?? "").trim();
        if (title && desc) return `${title} — ${desc}`;
        return title || desc;
      }
      return "";
    })
    .filter((x): x is string => Boolean(x));
}

/**
 * Aceita `{step, desc}` legado e o novo `{step, title, description}` do painel.
 */
function asProcess(v: unknown): { step: string; desc: string }[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((x): x is Record<string, unknown> => typeof x === "object" && x !== null)
    .map((x) => {
      const step = String(x.title ?? x.step ?? "").trim();
      const desc = String(x.description ?? x.desc ?? "").trim();
      return { step, desc };
    })
    .filter((x) => x.step || x.desc);
}

function asFaq(v: unknown): { q: string; a: string }[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((x): x is { q?: unknown; a?: unknown } => typeof x === "object" && x !== null)
    .map((x) => ({ q: String(x.q ?? ""), a: String(x.a ?? "") }))
    .filter((x) => x.q && x.a);
}

/**
 * Aceita tanto o shape legado `{path, alt}` quanto o novo `{url, alt, kind}`
 * usado pelo painel do CMS (URLs assinadas em `/__l5e/...` que já são absolutas).
 */
function asGalleryRaw(v: unknown): { path: string; alt: string | null }[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((x): x is Record<string, unknown> => typeof x === "object" && x !== null)
    .map((x) => ({
      path: String(x.path ?? x.url ?? ""),
      alt: x.alt == null ? null : String(x.alt),
    }))
    .filter((x) => x.path);
}

function asSections(v: unknown): { title: string; body: string }[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((x): x is { title?: unknown; body?: unknown } => typeof x === "object" && x !== null)
    .map((x) => ({ title: String(x.title ?? ""), body: String(x.body ?? "") }))
    .filter((x) => x.title || x.body);
}

function asFunnels(v: unknown): Record<string, string> {
  if (!v || typeof v !== "object" || Array.isArray(v)) return {};
  const out: Record<string, string> = {};
  for (const [k, val] of Object.entries(v as Record<string, unknown>)) {
    if (typeof val === "string" && val) out[k] = val;
  }
  return out;
}

export type GalleryItem = { path: string; url: string | null; alt: string | null };
// JSON-LD block; typed loosely so TanStack's serialization check accepts it.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type SchemaBlock = Record<string, any>;
export type PublicServiceFull = ServiceData & {
  imagePath: string | null;
  imageUrl: string | null;
  imageAlt: string | null;
  seoTitle: string | null;
  seoDescription: string | null;
  price: number | null;
  pricePeriod: string | null;
  deliveryDays: string | null;
  conditions: string | null;
  showInMenu: boolean;
  showInFooter: boolean;
  showInHomeFeatured: boolean;
  showInSitemap: boolean;
  isSolution: boolean;
  isSolutionFlag: boolean | null;
  funnels: Record<string, string>;
  gallery: GalleryItem[];
  sections: { title: string; body: string }[];
  ogImagePath: string | null;
  ogImageUrl: string | null;
  ogType: string;
  schemaJsonLd: SchemaBlock[];
  richHtml: string | null;
};

function asSchemaBlocks(v: unknown): SchemaBlock[] {
  if (!Array.isArray(v)) return [];
  return v.filter((x): x is SchemaBlock => typeof x === "object" && x !== null && !Array.isArray(x));
}

function normalizePublicServiceRow(row: DbServiceRow): DbServiceRow {
  if (row.slug === SOCIAL_MEDIA_SLUG) {
    const service = SERVICES[SOCIAL_MEDIA_SLUG];
    return {
      ...row,
      ...SOCIAL_MEDIA_CATALOG,
      title: service.title,
      h1: service.h1,
      seo_title: service.title,
      seo_description: SOCIAL_MEDIA_SEO_DESCRIPTION,
      benefits: service.benefits,
      process: service.process,
      faq: service.faq,
      conditions: SOCIAL_MEDIA_CONDITIONS,
      schema_jsonld: [],
      rich_html: null,
      sections: [],
    };
  }
  if (row.slug === "site-express") {
    return {
      ...row,
      name: "Site Express",
      price: SITE_EXPRESS_PRICE,
      price_period: null,
      title: "Site Express · Turnkey Profissional · A partir de R$ 499 · 0WEB",
      h1: "Site profissional chave-na-mão",
      description:
        "Site profissional sob medida, mobile-first e focado em conversão, entregue chave-na-mão pelo nosso time. A partir de R$ 499.",
      benefits: asStringArray(row.benefits).length
        ? asStringArray(row.benefits).map((x) =>
            x
              .replace(/Entrega\s+em\s+24h/gi, "Entrega chave-na-mão")
              .replace(/24\s*horas|24h/gi, "fluxo turnkey"),
          )
        : row.benefits,
      cta_label: "Quero meu Site Express",
      delivery_days: "Turnkey profissional",
    };
  }

  if (row.slug === "google-meu-negocio") {
    return {
      ...row,
      // A URL /__l5e legada deu 502 no host público; preferir coverLocal
      // já versionado. Qualquer upload novo, diferente, continua prioritário.
      image_path: isKnownLegacyServiceImage(row.slug, row.image_path) ? null : row.image_path,
      og_image_path: isKnownLegacyServiceImage(row.slug, row.og_image_path) ? null : row.og_image_path,
      price: GOOGLE_BUSINESS_ONE_TIME_PRICE,
      price_period: null,
      conditions: "Plano Único: R$397 em pagamento único. Plano PRO: R$247/mês por 3 meses.",
    };
  }

  if (row.slug === LOCAL_TRAFFIC_OFFER.slug) {
    return { ...row, price: 0, price_period: null, is_solution: true };
  }

  if (row.slug === "trafego-pago") {
    return {
      ...row,
      price: 0,
      price_period: null,
      conditions:
        "Mídia paga à parte; recomendamos investimento inicial a partir de R$1.500/mês em mídia. Taxa de gestão sob consulta conforme escopo e verba.",
    };
  }

  if (row.slug === "site-24h") {
    return {
      ...row,
      name: "Site Express Legado",
      title: "Site Express Profissional por R$499 · 0WEB",
      h1: "Site profissional chave-na-mão",
      description:
        "Site profissional, responsivo e otimizado entregue em fluxo turnkey. R$499 com hospedagem, SSL e SEO inclusos.",
      cta_label: "Quero meu Site Express",
      delivery_days: "Turnkey profissional",
    };
  }

  return row;
}

function mapRow(
  row: DbServiceRow,
  imageUrl: string | null = null,
  gallery: GalleryItem[] = [],
  ogImageUrl: string | null = null,
): PublicServiceFull {
  row = normalizePublicServiceRow(row);
  return {
    slug: row.slug,
    name: row.name,
    category: row.category as ServiceCategory,
    title: row.seo_title || row.title,
    h1: row.h1,
    description: row.description || row.seo_description || "",
    serviceType: row.service_type,
    problems: asStringArray(row.problems),
    benefits: asStringArray(row.benefits),
    process: asProcess(row.process),
    faq: asFaq(row.faq),
    keywords: asStringArray(row.keywords),
    ctaLabel: row.cta_label,
    imagePath: row.image_path,
    imageUrl: imageUrl ?? canonicalServiceCoverUrl(row.slug) ?? RECOVERED_COVERS[row.slug] ?? generatedServiceCover(row.slug, row.name, row.category),
    imageAlt: row.image_alt,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    price: row.price == null ? null : Number(row.price),
    pricePeriod: row.price_period,
    deliveryDays: row.delivery_days,
    conditions: row.conditions,
    showInMenu: row.show_in_menu ?? true,
    showInFooter: row.show_in_footer ?? true,
    showInHomeFeatured: row.show_in_home_featured ?? true,
    showInSitemap: row.show_in_sitemap ?? true,
    isSolutionFlag: row.is_solution ?? null,
    isSolution: isServiceSolution({ is_solution: row.is_solution, price: row.price }),
    funnels: asFunnels(row.funnels),
    gallery,
    sections: asSections(row.sections),
    ogImagePath: row.og_image_path,
    ogImageUrl: ogImageUrl ?? imageUrl ?? canonicalServiceCoverUrl(row.slug) ?? RECOVERED_COVERS[row.slug] ?? generatedServiceCover(row.slug, row.name, row.category),
    ogType: row.og_type || "website",
    schemaJsonLd: asSchemaBlocks(row.schema_jsonld),
    richHtml: row.rich_html,
  };
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function signImage(sb: any, path: string | null): Promise<string | null> {
  if (!path) return null;
  if (!sb) return null;
  if (/^https?:\/\//i.test(path) || path.startsWith("/__l5e/")) return path;
  try {
    const { data } = await sb.storage
      .from("service-images")
      .createSignedUrl(path, 60 * 60 * 24 * 7);
    return data?.signedUrl ?? null;
  } catch {
    return null;
  }
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function signGallery(sb: any, raw: unknown): Promise<GalleryItem[]> {
  const items = asGalleryRaw(raw);
  return Promise.all(
    items.map(async (it) => ({
      path: it.path,
      alt: it.alt,
      url: await signImage(sb, it.path),
    })),
  );
}

const COLS =
  "slug,name,category,title,h1,description,service_type,problems,benefits,process,faq,keywords,cta_label,image_path,image_alt,seo_title,seo_description,display_order,price,price_period,delivery_days,conditions,show_in_menu,show_in_footer,show_in_home_featured,show_in_sitemap,is_solution,funnels,gallery,sections,og_image_path,og_type,schema_jsonld,rich_html";

const RETIRED_SERVICE_SLUGS = new Set(["site-24h"]);

// Recupera capas que já existem no projeto quando o painel perdeu a referência
// do Storage. Cada fallback é explícito e semanticamente ligado ao produto.
export const RECOVERED_COVERS: Record<string, string> = {
  // Capas já recuperadas de ativos históricos do portal.
  "site-profissional-197": "/images/services/site-profissional-197.png",
  "site-express": coverSiteExpress,
  "criacao-de-sites": blogSitesCover,
  "landing-pages": blogRoiTrafegoCover,
  "landing-page": blogRoiTrafegoCover,
  "loja-virtual": heroDashboardCover,
  "trafego-pago": coverTrafegoPago,
  "trafego-pago-local": coverLocal,
  "google-ads-299": coverGoogleAds,
  seo: coverSeo,
  "google-meu-negocio": coverLocal,
  "marketing-digital": blogMarketingCover,
  "automacao-com-ia": blogAutomacaoCover,
  "chatbot-whatsapp": blogChatbotCover,
  "gestao-redes-sociais": blogSocialCover,
}

const COVER_PALETTES = [
  ["#dff8f0", "#0f766e"],
  ["#e4edff", "#1d4ed8"],
  ["#fff0d8", "#b45309"],
  ["#f3e8ff", "#7e22ce"],
  ["#e0f2fe", "#0369a1"],
];

function generatedServiceCover(slug: string, name: string, category: string): string {
  const index = [...slug].reduce((sum, char) => sum + char.charCodeAt(0), 0) % COVER_PALETTES.length;
  const [background, accent] = COVER_PALETTES[index];
  const safeName = name.replace(/[&<>"']/g, "");
  const safeCategory = category.replace(/[&<>"']/g, "").toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 960 640"><rect width="960" height="640" fill="${background}"/><circle cx="790" cy="90" r="220" fill="${accent}" opacity=".14"/><circle cx="130" cy="590" r="260" fill="${accent}" opacity=".1"/><path d="M0 480C190 390 285 530 470 455s300-175 490-40v225H0Z" fill="${accent}" opacity=".12"/><rect x="80" y="82" width="180" height="34" rx="17" fill="${accent}" opacity=".16"/><text x="170" y="105" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" font-weight="700" letter-spacing="2" fill="${accent}">${safeCategory}</text><rect x="80" y="180" width="800" height="260" rx="38" fill="#fff" opacity=".78"/><circle cx="170" cy="310" r="62" fill="${accent}" opacity=".9"/><path d="M143 310h54M170 283v54" stroke="#fff" stroke-width="10" stroke-linecap="round"/><text x="280" y="300" font-family="Arial,sans-serif" font-size="42" font-weight="700" fill="#172033">${safeName}</text><text x="280" y="345" font-family="Arial,sans-serif" font-size="19" fill="#526070">Produto digital 0WEB</text></svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

// Sem fallbacks de imagem: capa vem 100% do painel administrativo
// (coluna image_path da tabela services + bucket service-images).
const fileFallback = (s: ServiceData): PublicServiceFull => ({
  ...s,
  imagePath: null,
  imageUrl: null,
  imageAlt: null,
  seoTitle: null,
  seoDescription: null,
  price: s.slug === SOCIAL_MEDIA_SLUG ? SOCIAL_MEDIA_CATALOG.price : null,
  pricePeriod: s.slug === SOCIAL_MEDIA_SLUG ? SOCIAL_MEDIA_CATALOG.price_period : null,
  deliveryDays: null,
  conditions: s.slug === SOCIAL_MEDIA_SLUG ? SOCIAL_MEDIA_CONDITIONS : null,
  showInMenu: true,
  showInFooter: true,
  showInHomeFeatured: true,
  showInSitemap: true,
  isSolutionFlag: null,
  isSolution: s.slug === SOCIAL_MEDIA_SLUG ? false : isServiceSolution({ is_solution: null, price: null }),
  funnels: {},
  gallery: [],
  sections: [],
  ogImagePath: null,
  ogImageUrl: null,
  ogType: "website",
  schemaJsonLd: [],
  richHtml: null,
});


type DbStorefrontRow = {
  slug: string;
  name: string;
  category: string;
  description: string;
  keywords: unknown;
  display_order: number;
  price: number | string | null;
  price_period: string | null;
  is_solution: boolean | null;
  image_path: string | null;
  image_alt: string | null;
};

export type PublicStorefrontService = {
  slug: string;
  name: string;
  category: string;
  description: string;
  keywords: string[];
  displayOrder: number;
  price: number;
  pricePeriod: string | null;
  imageUrl: string;
  imageAlt: string | null;
};

// Diretório complementar: não transforma soluções em produtos nem inventa
// capa/valor. A vitrine transacional mantém seu contrato atual.
export type PublicServiceDirectoryItem = {
  slug: string;
  name: string;
  category: string;
  description: string;
  keywords: string[];
  hasPublishedPrice: boolean;
};

const STOREFRONT_COLS =
  "slug,name,category,description,keywords,display_order,price,price_period,is_solution,image_path,image_alt";

function normalizeStorefrontRow(row: DbStorefrontRow): DbStorefrontRow {
  if (row.slug === SOCIAL_MEDIA_SLUG) {
    return { ...row, ...SOCIAL_MEDIA_CATALOG };
  }
  if (row.slug === "site-express") {
    return {
      ...row,
      name: "Site Express",
      price: SITE_EXPRESS_PRICE,
      price_period: null,
      description:
        "Site profissional sob medida, mobile-first e focado em conversão, entregue chave-na-mão pelo nosso time. A partir de R$ 499.",
    };
  }
  if (row.slug === "google-meu-negocio") {
    return {
      ...row,
      image_path: isKnownLegacyServiceImage(row.slug, row.image_path) ? null : row.image_path,
      price: GOOGLE_BUSINESS_ONE_TIME_PRICE,
      price_period: null,
    };
  }
  if (row.slug === "trafego-pago") {
    return { ...row, price: 0, price_period: null };
  }
  return row;
}

/**
 * Loader enxuto da vitrine /servicos.
 *
 * Não carrega FAQ, processo, benefícios, sections, rich HTML, schema, galeria
 * nem OG image. Assina somente a capa principal; fallbacks de capa preservam
 * a mesma identidade já usada pelo catálogo completo.
 */
export const listServicesStorefront = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const sbPublic = getSupabasePublicServer();
    if (!sbPublic) throw new Error("supabase public client indisponível");
    const signer = await getSupabaseAdminOptional();
    const { data, error } = await sbPublic
      .from("services")
      .select(STOREFRONT_COLS)
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (error) throw error;

    const rows = (data ?? []) as unknown as DbStorefrontRow[];
    const mapped = await Promise.all(
      rows.map(async (raw) => {
        if (RETIRED_SERVICE_SLUGS.has(raw.slug)) return null;
        const row = normalizeStorefrontRow(raw);
        const price = row.price == null ? null : Number(row.price);
        const isSolution = isServiceSolution({
          is_solution: row.is_solution,
          price: row.price,
        });
        if (row.slug === LOCAL_TRAFFIC_OFFER.slug || isSolution || !Number.isFinite(price) || !price || price <= 0) return null;

        const signedCover = await signImage(signer, row.image_path);
        const imageUrl =
          signedCover ??
          canonicalServiceCoverUrl(row.slug) ??
          RECOVERED_COVERS[row.slug] ??
          null;

        // Contrato da vitrine: produto sem capa real/canônica não recebe
        // placeholder nem ocupa espaço em /servicos.
        if (!imageUrl) return null;

        return {
          slug: row.slug,
          name: row.name,
          category: row.category,
          description: row.description,
          keywords: asStringArray(row.keywords),
          displayOrder: row.display_order,
          price,
          pricePeriod: row.price_period,
          imageUrl,
          imageAlt: row.image_alt,
        } satisfies PublicStorefrontService;
      }),
    );

    const services = mapped.filter(
      (service): service is PublicStorefrontService => service !== null,
    );
    const productSlugs = new Set(services.map((service) => service.slug));
    const directory: PublicServiceDirectoryItem[] = rows
      .filter((row) => !RETIRED_SERVICE_SLUGS.has(row.slug) && !productSlugs.has(row.slug))
      .map(normalizeStorefrontRow)
      .map((row) => ({
        slug: row.slug,
        name: row.name,
        category: row.category,
        description: row.description,
        keywords: asStringArray(row.keywords),
        hasPublishedPrice: row.slug === LOCAL_TRAFFIC_OFFER.slug ||
          (Number.isFinite(Number(row.price)) && Number(row.price) > 0),
      }));
    return { services, directory, directorySource: "db" as const };
  } catch (err) {
    console.error("[listServicesStorefront] unavailable", err);
    const directory: PublicServiceDirectoryItem[] = Object.values(SERVICES)
      .filter((service) => !RETIRED_SERVICE_SLUGS.has(service.slug))
      .map((service) => ({
        slug: service.slug,
        name: service.name,
        category: service.category,
        description: service.description,
        keywords: service.keywords,
        hasPublishedPrice: false,
      }));
    return { services: [] as PublicStorefrontService[], directory, directorySource: "file" as const };
  }
});

export const listServicesPublic = createServerFn({ method: "GET" }).handler(async () => {
  try {
    const sbPublic = getSupabasePublicServer();
    if (!sbPublic) throw new Error("supabase public client indisponível");
    const signer = await getSupabaseAdminOptional();
    const { data, error } = await sbPublic
      .from("services")
      .select(COLS)
      .eq("is_active", true)
      .order("display_order", { ascending: true });
    if (error) throw error;
    const rows = (data ?? []) as unknown as DbServiceRow[];
    const mapped = await Promise.all(
      rows.map(async (raw) => {
        const r = normalizePublicServiceRow(raw);
        const gallery = recoverGoogleAdsGallery(
          r.slug,
          await signGallery(signer, r.gallery),
          { campaigns: blogGoogleAdsCover, results: blogRoiTrafegoCover },
        );
        return mapRow(
          r,
          await signImage(signer, r.image_path),
          gallery,
          await signImage(signer, r.og_image_path),
        );
      }),
    );
    // Banco é a única fonte de verdade. Slugs antigos do arquivo só aparecem
    // se ainda não foram migrados (legado de SEO city pages).
    const seen = new Set(mapped.map((s) => s.slug));
    for (const s of Object.values(SERVICES)) {
      if (RETIRED_SERVICE_SLUGS.has(s.slug)) continue;
      if (!seen.has(s.slug)) mapped.push(fileFallback(s));
    }
    return { services: mapped };
  } catch (err) {
    console.error("[listServicesPublic] fallback to file", err);
    return { services: Object.values(SERVICES).filter((s) => !RETIRED_SERVICE_SLUGS.has(s.slug)).map(fileFallback) };
  }
});


export const getServicePublic = createServerFn({ method: "GET" })
  .inputValidator((data: unknown) => z.object({ slug: z.string().min(1).max(120) }).parse(data))
  .handler(async ({ data }) => {
    try {
      const sbPublic = getSupabasePublicServer();
      if (!sbPublic) throw new Error("supabase public client indisponível");
      const signer = await getSupabaseAdminOptional();
      // Bloqueios transitórios da borda (HTML "Attention Required") não devem
      // derrubar a página para o conteúdo estático: tenta de novo com backoff.
      let row: unknown = null;
      let lastError: unknown = null;
      for (let attempt = 0; attempt < 3; attempt++) {
        const res = await sbPublic
          .from("services")
          .select(COLS)
          .eq("slug", data.slug)
          .eq("is_active", true)
          .maybeSingle();
        if (!res.error) { row = res.data; lastError = null; break; }
        lastError = res.error;
        const msg = String((res.error as { message?: string }).message ?? "");
        if (!/<!DOCTYPE|<html|cloudflare|fetch failed|timeout/i.test(msg)) break;
        await new Promise((r) => setTimeout(r, 250 * (attempt + 1)));
      }
      if (lastError) throw lastError;
      if (row) {
        const r = normalizePublicServiceRow(row as unknown as DbServiceRow);
        const imageUrl = await signImage(signer, r.image_path);
        // A galeria antiga do Google Ads referencia três assets Lovable 404.
        // Capa repetida é omitida; duas imagens editoriais locais substituem
        // somente os itens históricos conhecidos, sem mudar novos uploads.
        const gallery = recoverGoogleAdsGallery(
          r.slug,
          await signGallery(signer, r.gallery),
          { campaigns: blogGoogleAdsCover, results: blogRoiTrafegoCover },
        );
        const ogImageUrl = await signImage(signer, r.og_image_path);
        return { service: mapRow(r, imageUrl, gallery, ogImageUrl), source: "db" as const };
      }
    } catch (err) {
      const msg = String((err as { message?: string })?.message ?? err);
      console.error(
        "[getServicePublic] fallback to file",
        data.slug,
        /<!DOCTYPE|<html/i.test(msg) ? "upstream returned HTML block page" : msg.slice(0, 300),
      );
    }
      if (RETIRED_SERVICE_SLUGS.has(data.slug)) return { service: null };
      const fallback = SERVICES[data.slug];
    if (!fallback) return { service: null, source: "none" as const };
    return { service: fileFallback(fallback), source: "file" as const };
  });

export type PublicService = Awaited<ReturnType<typeof listServicesPublic>>["services"][number];
