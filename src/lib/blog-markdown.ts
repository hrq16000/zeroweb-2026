import { parseContactIntent, type ContactIntent, type ContactPurpose } from "@/lib/contact-intent";

export type BlogMarkdownInline =
  | { type: "text"; value: string }
  | { type: "bold"; value: string }
  | { type: "italic"; value: string }
  | { type: "code"; value: string }
  | { type: "link"; value: string; href: string };

export type BlogMarkdownBlock =
  | { type: "heading"; level: 2 | 3 | 4; value: string }
  | { type: "paragraph"; value: string }
  | { type: "unordered-list"; items: string[] }
  | { type: "ordered-list"; items: string[] }
  | { type: "blockquote"; value: string }
  | { type: "table"; headers: string[]; rows: string[][] }
  | { type: "horizontal-rule" };

export type EditorialLinkPost = {
  slug: string;
  relatedServiceSlug?: string;
};

function splitMarkdownTableRow(line: string): string[] {
  const normalized = line.trim().replace(/^\|/, "").replace(/\|$/, "");
  return normalized.split("|").map((cell) => cell.trim());
}

function isMarkdownTableSeparator(line: string): boolean {
  const cells = splitMarkdownTableRow(line);
  return cells.length >= 2 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

/** Parseia somente Markdown editorial permitido; HTML arbitrário nunca é executado. */
export function parseBlogMarkdown(content: string): BlogMarkdownBlock[] {
  const blocks: BlogMarkdownBlock[] = [];
  const lines = content.replace(/\r\n?/g, "\n").split("\n");
  let paragraph: string[] = [];
  let listType: "unordered-list" | "ordered-list" | null = null;
  let listItems: string[] = [];

  const flushParagraph = () => {
    const value = paragraph.join(" ").trim();
    if (value) blocks.push({ type: "paragraph", value });
    paragraph = [];
  };
  const flushList = () => {
    if (listType && listItems.length) blocks.push({ type: listType, items: listItems });
    listType = null;
    listItems = [];
  };

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const line = lines[lineIndex] ?? "";
    const trimmed = line.trim();
    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    const nextLine = lines[lineIndex + 1] ?? "";
    if (trimmed.includes("|") && isMarkdownTableSeparator(nextLine)) {
      flushParagraph();
      flushList();
      const headers = splitMarkdownTableRow(trimmed);
      const rows: string[][] = [];
      lineIndex += 2;
      while (lineIndex < lines.length) {
        const row = (lines[lineIndex] ?? "").trim();
        if (!row || !row.includes("|")) break;
        if (!isMarkdownTableSeparator(row)) rows.push(splitMarkdownTableRow(row));
        lineIndex += 1;
      }
      lineIndex -= 1;
      blocks.push({ type: "table", headers, rows });
      continue;
    }

    const heading = trimmed.match(/^(#{1,4})\s+(.+?)\s*#*$/);
    if (heading) {
      flushParagraph();
      flushList();
      const level = Math.max(2, Math.min(4, heading[1]!.length)) as 2 | 3 | 4;
      blocks.push({ type: "heading", level, value: heading[2]!.trim() });
      continue;
    }

    if (/^(?:---+|\*\*\*+|___+)$/.test(trimmed)) {
      flushParagraph();
      flushList();
      blocks.push({ type: "horizontal-rule" });
      continue;
    }

    const unordered = trimmed.match(/^[-*+]\s+(.+)$/);
    const ordered = trimmed.match(/^\d+[.)]\s+(.+)$/);
    if (unordered || ordered) {
      flushParagraph();
      const nextType = unordered ? "unordered-list" : "ordered-list";
      if (listType && listType !== nextType) flushList();
      listType = nextType;
      listItems.push((unordered ?? ordered)![1]!.trim());
      continue;
    }

    flushList();
    const quote = trimmed.match(/^>\s?(.*)$/);
    if (quote) {
      flushParagraph();
      blocks.push({ type: "blockquote", value: quote[1]!.trim() });
      continue;
    }

    paragraph.push(trimmed);
  }

  flushParagraph();
  flushList();
  return blocks;
}

/** Converte links, ênfase e código inline sem permitir HTML ou protocolos inseguros. */
export function parseBlogMarkdownInline(value: string): BlogMarkdownInline[] {
  const tokens: BlogMarkdownInline[] = [];
  const pattern = /\[([^\]]+)\]\(([^)\s]+)(?:\s+"[^"]*")?\)|\*\*([^*]+)\*\*|__([^_]+)__|\x60([^\x60]+)\x60|\*([^*]+)\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(value)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({ type: "text", value: value.slice(lastIndex, match.index) });
    }

    if (match[1] && match[2]) {
      const href = match[2].trim();
      if (/^(?:https?:\/\/|\/(?!\/)|#)/i.test(href)) {
        tokens.push({ type: "link", value: match[1], href });
      } else {
        tokens.push({ type: "text", value: match[1] });
      }
    } else if (match[3] || match[4]) {
      tokens.push({ type: "bold", value: match[3] ?? match[4] ?? "" });
    } else if (match[5]) {
      tokens.push({ type: "code", value: match[5] });
    } else if (match[6]) {
      tokens.push({ type: "italic", value: match[6] });
    }

    lastIndex = match.index + match[0].length;
  }

  if (lastIndex < value.length) tokens.push({ type: "text", value: value.slice(lastIndex) });
  return tokens;
}

/** Direciona links legados de artigos diretamente à seção canônica incorporada. */
export function normalizeEditorialHref(
  href: string,
  editorialPosts: readonly EditorialLinkPost[],
): string | null {
  const raw = href.trim();
  if (!raw) return null;

  let local = raw;
  if (/^https?:\/\/(?:www\.)?0web\.com\.br(?=\/|$)/i.test(local)) {
    local = local.replace(/^https?:\/\/(?:www\.)?0web\.com\.br/i, "") || "/";
  }

  const legacyHub = local.match(/^\/blog\/?(?:\?([^#]*))?(?:#.*)?$/i);
  if (legacyHub) return "/servicos" + (legacyHub[1] ? "?" + legacyHub[1] : "");

  const legacyArticle = local.match(/^\/blog\/([^/?#]+)(?:\?([^#]*))?(?:#.*)?$/i);
  if (legacyArticle) {
    let slug = legacyArticle[1]!;
    try {
      slug = decodeURIComponent(slug);
    } catch {
      return null;
    }
    const post = editorialPosts.find((item) => item.slug === slug);
    if (!post?.relatedServiceSlug) return null;
    const query = legacyArticle[2] ? `?${legacyArticle[2]}` : "";
    return `/servicos/${post.relatedServiceSlug}${query}#guia-${post.slug}`;
  }

  if (local.startsWith("/") || local.startsWith("#")) return local;
  if (/^https?:\/\//i.test(local)) return local;
  return null;
}


export type EditorialContactContext = {
  postSlug: string;
  pagePath: string;
  serviceSlug?: string;
};

const EDITORIAL_CONTACT_PURPOSES = new Set<ContactPurpose>([
  "commercial",
  "diagnosis",
  "proposal",
  "partnership",
  "lgpd",
  "order-support",
]);
const EDITORIAL_SOURCE_RE = /^[a-z0-9_\\-.:/]{1,120}$/i;

/**
 * Converts only first-party contact links into a validated funnel intent.
 * The current canonical page always replaces stale legacy pagePath values.
 */
export function resolveEditorialContactIntent(
  href: string,
  context: EditorialContactContext,
): ContactIntent | null {
  let target: URL;
  try {
    target = new URL(href.trim(), "https://0web.com.br");
  } catch {
    return null;
  }

  const hostname = target.hostname.toLowerCase();
  if (hostname !== "0web.com.br" && hostname !== "www.0web.com.br") return null;

  const path = target.pathname.replace(/\\/+$/, "") || "/";
  if (path !== "/contato" && path !== "/lgpd") return null;

  const rawPurpose = target.searchParams.get("purpose");
  const purpose =
    rawPurpose && EDITORIAL_CONTACT_PURPOSES.has(rawPurpose as ContactPurpose)
      ? (rawPurpose as ContactPurpose)
      : path === "/lgpd"
        ? "lgpd"
        : "diagnosis";

  const rawSource = target.searchParams.get("source") ?? "";
  const fallbackSource = `editorial_${context.postSlug}`
    .replace(/[^a-z0-9_.:/-]/gi, "-")
    .slice(0, 120);
  const source = EDITORIAL_SOURCE_RE.test(rawSource) ? rawSource : fallbackSource;

  const params = new URLSearchParams(target.searchParams);
  params.set("purpose", purpose);
  params.set("source", source);
  params.set("placement", "article");
  params.set("pagePath", context.pagePath);
  params.set("contentSlug", context.postSlug);
  if (context.serviceSlug) params.set("serviceSlug", context.serviceSlug);

  return parseContactIntent(params);
}
