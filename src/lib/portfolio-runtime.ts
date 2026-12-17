/**
 * RESOLVER ÚNICO DE RUNTIME DO PORTFÓLIO (Frente A).
 *
 * Política central de precedência — não repetir `db || json` em componentes:
 *
 *   effective.campo = override_do_banco_válido ?? valor_do_registry/rota
 *
 * "Válido" significa: string não vazia, sem contato operacional, e — para
 * assets — caminho interno permitido. Campo vazio no banco = herda registry,
 * então limpar o override no admin é o rollback natural.
 *
 * Este módulo é puro (sem I/O) para poder ser usado no SSR, no cliente,
 * nos testes e no gate `check:portfolio-runtime-overrides`.
 */
import { containsPublicContact, isSafeAssetPath } from "@/lib/portfolio-public-safety";
import { isValidPortfolioShareMessage, normalizePortfolioShareMessage } from "@/lib/portfolio-share";

export type PortfolioLifecycle = "imported" | "draft" | "published" | "archived";

/** Linha crua vinda de public.portfolio_client_settings (colunas públicas). */
export type PortfolioRuntimeRow = {
  slug?: string | null;
  client_key?: string | null;
  display_name?: string | null;
  seo_title?: string | null;
  seo_description?: string | null;
  seo_keywords?: string | null;
  canonical_url?: string | null;
  logo_url?: string | null;
  hero_image_url?: string | null;
  hero_headline?: string | null;
  hero_subheadline?: string | null;
  social_image_url?: string | null;
  social_version?: string | null;
  cta_label?: string | null;
  share_copy?: string | null;
  gallery?: unknown;
  brand_colors?: unknown;
  lifecycle_status?: string | null;
  published?: boolean | null;
  archived_at?: string | null;
  reference_visible?: boolean | null;
  content_version?: number | null;
  motion_settings?: unknown;
  seo_schema?: unknown;
};

/**
 * Ajuste fino de movimento por landing (painel de motion).
 * É regulagem, não redesign: intensidade, teto de parallax e liga/desliga de
 * efeitos. Nada aqui inventa animação nova nem altera conteúdo.
 */
export type PortfolioMotionSettings = {
  intensity?: "SUBTLE" | "BALANCED" | "EXPRESSIVE" | "IMMERSIVE";
  /** Deslocamento máximo de parallax em px (0 desliga). */
  parallaxMax?: number;
  hover?: boolean;
  counters?: boolean;
  /** Multiplicador de duração/stagger, 0.5x a 2x. */
  speed?: number;
};

/** Overrides já sanitizados: só entra aqui o que pode ir ao runtime público. */
export type PortfolioRuntimeOverrides = {
  displayName?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  canonicalUrl?: string;
  logoUrl?: string;
  heroImageUrl?: string;
  heroHeadline?: string;
  heroSubheadline?: string;
  socialImageUrl?: string;
  socialVersion?: string;
  ctaLabel?: string;
  shareCopy?: string;
  gallery?: string[];
  brandColors?: Record<string, string>;
  lifecycle: PortfolioLifecycle;
  published: boolean;
  referenceVisible?: boolean;
  contentVersion: number;
  motion?: PortfolioMotionSettings;
  /** JSON-LD administrável, já sanitizado e serializado (string JSON). */
  seoSchema?: string;
};

/** Valores derivados dos registries/rota, usados como fallback. */
export type PortfolioRuntimeBase = {
  slug: string;
  title: string;
  description: string;
  keywords?: string;
  canonicalUrl: string;
  socialImage: string;
  logoUrl?: string;
  heroImageUrl?: string;
  shareCopy?: string;
  lifecycle?: PortfolioLifecycle;
  published?: boolean;
  indexable?: boolean;
  /** Descoberta editorial versionada, independente de aprovação comercial. */
  editorialIndexable?: boolean;
  referenceVisible?: boolean;
};

export type PortfolioRuntimeEffective = PortfolioRuntimeBase & {
  heroHeadline?: string;
  heroSubheadline?: string;
  ctaLabel?: string;
  gallery: string[];
  brandColors: Record<string, string>;
  lifecycle: PortfolioLifecycle;
  published: boolean;
  referenceVisible: boolean;
  indexable: boolean;
  robots: string;
  /** Regulagem de movimento vinda do painel; ausente = perfil da landing. */
  motion?: PortfolioMotionSettings;
  /** JSON-LD administrável (string JSON sanitizada) ou ausente. */
  seoSchema?: string;
  /** Campos que vieram do banco (para a matriz de suporte e para o gate). */
  overriddenFields: string[];
};

const HEX = /^#[0-9a-fA-F]{3,8}$/;

function text(value: unknown, max = 400): string | undefined {
  if (typeof value !== "string") return undefined;
  const v = value.trim().replace(/\s+/g, " ");
  if (!v || v.length > max) return undefined;
  if (containsPublicContact(v)) return undefined;
  if (/[<>]/.test(v)) return undefined; // sem HTML/XSS em campo administrável
  return v;
}

function fitSeoText(value: string, max: number): string {
  const normalized = value.trim().replace(/\s+/g, " ");
  if (normalized.length <= max) return normalized;

  const clipped = normalized.slice(0, max + 1);
  const boundary = clipped.lastIndexOf(" ");
  const cutAt = boundary >= Math.floor(max * 0.7) ? boundary : max;

  return normalized
    .slice(0, cutAt)
    .replace(/[,:;–—-]+$/u, "")
    .trim();
}

function asset(value: unknown): string | undefined {
  const v = text(value, 300);
  if (!v) return undefined;
  return isSafeAssetPath(v) ? v : undefined;
}

const INTENSITIES = ["SUBTLE", "BALANCED", "EXPRESSIVE", "IMMERSIVE"] as const;

/** Nada entra sem estar dentro dos limites do contrato global de movimento. */
export function sanitizeMotionSettings(value: unknown): PortfolioMotionSettings | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const raw = value as Record<string, unknown>;
  const out: PortfolioMotionSettings = {};
  if (typeof raw.intensity === "string" && (INTENSITIES as readonly string[]).includes(raw.intensity)) {
    out.intensity = raw.intensity as PortfolioMotionSettings["intensity"];
  }
  if (typeof raw.parallaxMax === "number" && Number.isFinite(raw.parallaxMax)) {
    out.parallaxMax = Math.max(0, Math.min(48, Math.round(raw.parallaxMax)));
  }
  if (typeof raw.hover === "boolean") out.hover = raw.hover;
  if (typeof raw.counters === "boolean") out.counters = raw.counters;
  if (typeof raw.speed === "number" && Number.isFinite(raw.speed)) {
    out.speed = Math.max(0.5, Math.min(2, Math.round(raw.speed * 100) / 100));
  }
  return Object.keys(out).length ? out : undefined;
}

/**
 * JSON-LD administrável. Só passa objeto/array JSON puro, com `@context` do
 * schema.org, sem HTML, sem contato operacional e dentro de um teto de tamanho.
 * Retorna a string já serializada para o `<script type="application/ld+json">`.
 */
export function sanitizeSeoSchema(value: unknown): string | undefined {
  if (value === null || value === undefined) return undefined;
  let parsed: unknown = value;
  if (typeof value === "string") {
    const raw = value.trim();
    if (!raw) return undefined;
    try {
      parsed = JSON.parse(raw);
    } catch {
      return undefined;
    }
  }
  if (!parsed || typeof parsed !== "object") return undefined;
  let serialized: string;
  try {
    serialized = JSON.stringify(parsed);
  } catch {
    return undefined;
  }
  if (serialized.length > 20000) return undefined;
  if (/<\/?script|<|>/i.test(serialized)) return undefined;
  if (containsPublicContact(serialized)) return undefined;
  if (!serialized.includes("schema.org")) return undefined;
  return serialized;
}

function lifecycleOf(row: PortfolioRuntimeRow): PortfolioLifecycle {
  const raw = String(row.lifecycle_status ?? "").trim();
  if (raw === "draft" || raw === "published" || raw === "archived" || raw === "imported") return raw;
  return row.published ? "published" : "imported";
}

/**
 * Sanitiza a linha do banco. Nada aqui confia no admin:
 * contato operacional, HTML, URL externa e canonical arbitrária são descartados.
 */
export function sanitizePortfolioRuntimeRow(
  slug: string,
  row: PortfolioRuntimeRow | null | undefined,
): PortfolioRuntimeOverrides | null {
  if (!row) return null;
  const canonicalAllowed = `https://0web.com.br/portfolio/${slug}`;
  const canonical = text(row.canonical_url, 300);

  const gallery = Array.isArray(row.gallery)
    ? (row.gallery as unknown[]).map(asset).filter((v): v is string => Boolean(v))
    : undefined;

  const brandColors: Record<string, string> = {};
  if (row.brand_colors && typeof row.brand_colors === "object" && !Array.isArray(row.brand_colors)) {
    for (const [key, value] of Object.entries(row.brand_colors as Record<string, unknown>)) {
      if (/^[a-z0-9_-]{2,32}$/i.test(key) && typeof value === "string" && HEX.test(value.trim())) {
        brandColors[key] = value.trim();
      }
    }
  }

  return {
    displayName: text(row.display_name, 160),
    seoTitle: text(row.seo_title, 65),
    seoDescription: text(row.seo_description, 165),
    seoKeywords: text(row.seo_keywords, 400),
    // Canonical é derivada do slug protegido: só aceitamos a própria URL.
    canonicalUrl: canonical === canonicalAllowed ? canonical : undefined,
    logoUrl: asset(row.logo_url),
    heroImageUrl: asset(row.hero_image_url),
    heroHeadline: text(row.hero_headline, 160),
    heroSubheadline: text(row.hero_subheadline, 300),
    socialImageUrl: asset(row.social_image_url),
    socialVersion: /^[A-Za-z0-9._-]{1,40}$/.test(String(row.social_version ?? ""))
      ? String(row.social_version)
      : undefined,
    ctaLabel: text(row.cta_label, 80),
    shareCopy:
      typeof row.share_copy === "string" &&
      row.share_copy.trim().length <= 2000 &&
      !containsPublicContact(row.share_copy) &&
      !/[<>]/.test(row.share_copy) &&
      isValidPortfolioShareMessage(slug, row.share_copy)
        ? normalizePortfolioShareMessage(row.share_copy)
        : undefined,
    gallery: gallery && gallery.length > 0 ? gallery : undefined,
    brandColors: Object.keys(brandColors).length ? brandColors : undefined,
    lifecycle: lifecycleOf(row),
    published: Boolean(row.published),
    referenceVisible: typeof row.reference_visible === "boolean" ? row.reference_visible : undefined,
    contentVersion: Number(row.content_version ?? 0),
    motion: sanitizeMotionSettings(row.motion_settings),
    seoSchema: sanitizeSeoSchema(row.seo_schema),
  };
}

/** Aplica a precedência BANCO > REGISTRY sobre os valores da rota. */
export function applyPortfolioRuntime(
  base: PortfolioRuntimeBase,
  overrides: PortfolioRuntimeOverrides | null | undefined,
): PortfolioRuntimeEffective {
  const overridden: string[] = [];
  const take = <T,>(field: string, value: T | undefined, fallback: T): T => {
    if (value === undefined) return fallback;
    overridden.push(field);
    return value;
  };

  const lifecycle = overrides?.lifecycle ?? base.lifecycle ?? "published";
  const published = overrides ? overrides.published : (base.published ?? true);
  const referenceVisible = overrides?.referenceVisible ?? base.referenceVisible ?? true;
  // Visibilidade na vitrine é independente da publicação e do ciclo de vida.
  const indexable = referenceVisible && base.indexable !== false && (base.editorialIndexable === true || (lifecycle === "published" && published));

  const socialVersion = overrides?.socialVersion;
  let socialImage = take("socialImage", overrides?.socialImageUrl, base.socialImage);
  if (socialVersion && socialImage) {
    overridden.push("socialVersion");
    socialImage = `${socialImage}${socialImage.includes("?") ? "&" : "?"}v=${socialVersion}`;
  }

  if (overrides?.heroHeadline) overridden.push("heroHeadline");
  if (overrides?.heroSubheadline) overridden.push("heroSubheadline");
  if (overrides?.gallery?.length) overridden.push("gallery");
  if (overrides?.ctaLabel) overridden.push("ctaLabel");
  if (overrides?.brandColors) overridden.push("brandColors");
  if (overrides?.motion) overridden.push("motion");

  const resolvedTitle = take("title", overrides?.seoTitle ?? overrides?.displayName, base.title);
  const resolvedDescription = take("description", overrides?.seoDescription, base.description);

  return {
    slug: base.slug,
    title: fitSeoText(resolvedTitle, 65),
    description: fitSeoText(resolvedDescription, 165),
    keywords: take("keywords", overrides?.seoKeywords, base.keywords),
    canonicalUrl: base.editorialIndexable ? base.canonicalUrl : (overrides?.canonicalUrl ?? base.canonicalUrl),
    socialImage,
    logoUrl: take("logo", overrides?.logoUrl, base.logoUrl),
    heroImageUrl: take("hero", overrides?.heroImageUrl, base.heroImageUrl),
    heroHeadline: overrides?.heroHeadline,
    heroSubheadline: overrides?.heroSubheadline,
    ctaLabel: overrides?.ctaLabel,
    shareCopy: take("shareCopy", overrides?.shareCopy, base.shareCopy),
    gallery: overrides?.gallery ?? [],
    brandColors: overrides?.brandColors ?? {},
    motion: overrides?.motion,
    seoSchema: overrides?.seoSchema,
    lifecycle,
    published,
    referenceVisible,
    indexable,
    robots: indexable ? "index,follow,max-image-preview:large" : "noindex,nofollow",
    overriddenFields: [...new Set(overridden)],
  };
}
