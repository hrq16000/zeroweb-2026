import portfolioCatalog from "@/config/portfolio-catalog.json";
import portfolioShareCopy from "@/config/portfolio-share-copy.json";


type PortfolioCatalogItem = {
  slug: string;
  clientKey: string;
  title: string;
  tags: string[];
  summary?: string;
  subtitle?: string;
  city?: string;
  state?: string;
  badge?: string;
  status?: string;
  locale?: string;
};

const CATALOG = portfolioCatalog as PortfolioCatalogItem[];

function hashtag(value: string) {
  return `#${value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-zA-Z0-9]+/g, " ")
    .trim()
    .split(/\s+/)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("")}`;
}

function findCatalogItem(slug: string): PortfolioCatalogItem | undefined {
  return CATALOG.find((item) => item.slug === slug || item.clientKey === slug);
}

/**
 * Texto de divulgação pronto para WhatsApp, Instagram e e-mail.
 * A fonte é o catálogo canônico: um novo cliente recebe a mesma estrutura
 * sem duplicar copy no componente da página.
 */
export function normalizePortfolioShareMessage(value: string) {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/\\n/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""))
    .join("\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function isValidPortfolioShareMessage(slug: string, value: string) {
  const message = normalizePortfolioShareMessage(value);
  const canonicalUrl = `https://0web.com.br/portfolio/${slug}`;
  const urls = message.match(/https?:\/\/[^\s]+/g) ?? [];
  const hashtags = message.match(/#[A-Za-z0-9_]+/g) ?? [];

  return (
    message.length >= 120 &&
    message.includes("\n\n") &&
    urls.length === 1 &&
    urls[0] === canonicalUrl &&
    message.split("\n").some((line) => line.trim() === canonicalUrl) &&
    hashtags.length > 0 &&
    hashtags.at(-1) === "#0WEB" &&
    !/\[[^\]]+\]\(https?:\/\//.test(message) &&
    !containsShareContact(message)
  );
}


// Public promotion must never carry operational contact details. Phone-like
// sequences deliberately exclude short service/model numbers such as F1.
function containsShareContact(value: string) {
  return /(?:wa\.me|api\.whatsapp\.com|whatsapp\.com\/send|mailto:|tel:|[\w.+-]+@[\w.-]+\.[a-z]{2,}|(?:\+?\d{1,3}[ .-]?)?\(?\d{2,3}\)?[ .-]?\d{4,5}[ .-]?\d{4})/i.test(value);
}

const DEMO_DISCLOSURE = /demonstrativ|demonstração|demostraci[oó]n|não (?:é|se trata de) (?:o |um )?site oficial|no es (?:el |un )?sitio oficial/i;

function approvedCopyFor(item: PortfolioCatalogItem | undefined, slug: string) {
  return portfolioShareCopy[slug as keyof typeof portfolioShareCopy]
    ?? (item ? portfolioShareCopy[item.slug as keyof typeof portfolioShareCopy] : undefined);
}

/** Publication/indexability is not a commercial authorization. Explicit
 * demonstration evidence wins; unknown/draft projects use neutral language. */
export function portfolioShareKind(slug: string): "demonstration" | "published" | "unconfirmed" {
  const item = findCatalogItem(slug);
  const copy = approvedCopyFor(item, slug);
  if (DEMO_DISCLOSURE.test([item?.badge, item?.summary, copy].filter(Boolean).join(" "))) {
    return "demonstration";
  }
  return item?.status === "published" ? "published" : "unconfirmed";
}

export function portfolioShareCanonicalUrl(slug: string): string | null {
  const item = findCatalogItem(slug);
  const canonical = item?.slug ?? slug;
  return /^[a-z0-9][a-z0-9_-]{0,100}$/.test(canonical)
    ? `https://0web.com.br/portfolio/${canonical}`
    : null;
}

const SHARE_UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const;

/** Only explicitly present, bounded campaign tokens travel with a public share.
 * Never propagate click IDs, user identifiers, free search terms or preview flags.
 * Canonical metadata remains unchanged. */
export function buildPortfolioShareUrl(slug: string, search = ""): string | null {
  const canonical = portfolioShareCanonicalUrl(slug);
  if (!canonical) return null;
  const url = new URL(canonical);
  const params = new URLSearchParams(search);
  for (const key of SHARE_UTM_KEYS) {
    const values = params.getAll(key);
    const value = values[0];
    if (values.length === 1 && value && /^[a-z0-9][a-z0-9_-]{0,63}$/i.test(value)
        && !/\d{6,}|token|email|phone|cpf|lead[-_]?id|session[-_]?id/i.test(value)) {
      url.searchParams.set(key, value);
    }
  }
  return url.toString();
}

export function buildPortfolioSharePayload(slug: string, siteName?: string, runtimeCopy?: string, search = "") {
  const canonical = portfolioShareCanonicalUrl(slug);
  const url = buildPortfolioShareUrl(slug, search);
  if (!canonical || !url) return null;
  const message = buildPortfolioShareMessage(slug, siteName, runtimeCopy);
  return {
    url,
    // Keep the complete one-click promotional copy and a separate URL for the
    // Web Share API, so system shares never contain duplicate links.
    promotion: message.replace(canonical, url),
    text: message.split("\n").filter(line => line.trim() !== canonical).join("\n").replace(/\n{3,}/g, "\n\n").trim(),
  };
}

export function buildPortfolioShareMessage(
  slug: string,
  siteName?: string,
  runtimeCopy?: string,
) {
  const item = findCatalogItem(slug);
  const canonicalSlug = item?.slug ?? slug;

  const kind = portfolioShareKind(slug);
  const approvedCopy = approvedCopyFor(item, slug);
  // For a demonstration, only explicitly labelled editorial copy may be used;
  // the managed override cannot silently turn it into a commercial offer.
  if (runtimeCopy && kind === "published") {
    const normalizedRuntimeCopy = normalizePortfolioShareMessage(runtimeCopy);
    if (isValidPortfolioShareMessage(canonicalSlug, normalizedRuntimeCopy)) {
      return normalizedRuntimeCopy;
    }
  }
  if (approvedCopy && (kind === "published" || (kind === "demonstration" && DEMO_DISCLOSURE.test(approvedCopy)))) {
    const normalizedApprovedCopy = normalizePortfolioShareMessage(approvedCopy);
    if (isValidPortfolioShareMessage(canonicalSlug, normalizedApprovedCopy)) {
      return normalizedApprovedCopy;
    }
  }

  // Never infer an official website, availability or an active contact from
  // catalog publication alone. Unknown or unconfirmed copy stays editorial.
  const name = item?.title ?? siteName ?? "Este negócio";
  const safeName = containsShareContact(name) ? "Este negócio" : name;
  const detail = item?.subtitle ?? "";
  const region = [item?.city, item?.state].filter(Boolean).join(" — ");
  const facts = [detail, region].filter(value => value && !containsShareContact(value)).join(" · ");
  const tags = [...new Set([hashtag(safeName), ...(item?.tags ?? []).filter(tag => !containsShareContact(tag)).slice(0, 4).map(hashtag), ...(region ? [hashtag(region)] : [])].filter(tag => tag !== "#" && tag !== "#0WEB"))];
  const url = portfolioShareCanonicalUrl(canonicalSlug) ?? "https://0web.com.br/portfolio";
  const spanish = item?.locale === "es-CL";
  const intro = spanish
    ? `Conoce la propuesta digital de ${safeName} presentada por 0WEB.`
    : `Conheça a apresentação digital de ${safeName} na 0WEB.`;
  const disclosure = spanish
    ? "Presentación de portafolio; no confirma un sitio oficial ni disponibilidad comercial."
    : kind === "demonstration"
      ? "Demonstração independente da 0WEB; não é o site oficial do estabelecimento."
      : "Apresentação de portfólio; consulte informações e condições diretamente nos canais oficiais do estabelecimento.";
  return [intro, facts, disclosure, url, [...tags, "#0WEB"].join(" ")].filter(Boolean).join("\n\n");
}
