import { Fragment, useMemo, type ReactNode } from "react";
import { posts } from "@/lib/blog-data";
import { parseBlogContent } from "@/lib/blog-cta-marker";
import { normalizeEditorialHref, parseBlogMarkdown, parseBlogMarkdownInline, resolveEditorialContactIntent } from "@/lib/blog-markdown";
import { FunnelCTAButton } from "@/components/funnel/FunnelCTAButton";

type Props = {
  content: string;
  /** Slug do post — usado como origem padrão do CTA. */
  postSlug: string;
  pagePath: string;
  serviceSlug?: string;
};

const EDITORIAL_POST_LINKS = posts.map(({ slug, relatedServiceSlug }) => ({ slug, relatedServiceSlug }));

type InlineContext = Pick<Props, "postSlug" | "pagePath" | "serviceSlug">;

function renderInline(value: string, context: InlineContext): ReactNode[] {
  return parseBlogMarkdownInline(value).map((token, index) => {
    if (token.type === "bold") return <strong key={index}>{token.value}</strong>;
    if (token.type === "italic") return <em key={index}>{token.value}</em>;
    if (token.type === "code") return <code key={index}>{token.value}</code>;
    if (token.type === "link") {
      const href = normalizeEditorialHref(token.href, EDITORIAL_POST_LINKS);
      if (!href) return <Fragment key={index}>{token.value}</Fragment>;

      const contactIntent = resolveEditorialContactIntent(href, context);
      if (contactIntent) {
        return (
          <FunnelCTAButton
            key={index}
            pageType={context.serviceSlug ? "service" : "post"}
            serviceSlug={context.serviceSlug}
            intent={contactIntent}
            label={token.value}
            location={\`editorial-\${context.postSlug}\`}
            showArrow={false}
            className="inline font-medium text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-sm"
          />
        );
      }

      const external = /^https?:\/\//i.test(href);
      return (
        <a
          key={index}
          href={href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="font-medium text-primary underline underline-offset-4 decoration-primary/40 hover:decoration-primary"
        >
          {token.value}
        </a>
      );
    }
    return <Fragment key={index}>{token.value}</Fragment>;
  });
}

function renderMarkdown(content: string, context: InlineContext): ReactNode[] {
  const embeddedInService = Boolean(context.serviceSlug);
  return parseBlogMarkdown(content).map((block, index) => {
    if (block.type === "heading") {
      const level = Math.min(6, block.level + (embeddedInService ? 2 : 0));
      const className = "mt-7 mb-3 text-lg sm:text-xl font-semibold leading-snug text-foreground";
      if (level === 2) return <h2 key={index} className={className}>{renderInline(block.value, context)}</h2>;
      if (level === 3) return <h3 key={index} className={className}>{renderInline(block.value, context)}</h3>;
      if (level === 4) return <h4 key={index} className={className}>{renderInline(block.value, context)}</h4>;
      if (level === 5) return <h5 key={index} className={className}>{renderInline(block.value, context)}</h5>;
      return <h6 key={index} className={className}>{renderInline(block.value, context)}</h6>;
    }
    if (block.type === "paragraph") {
      return <p key={index} className="my-4 leading-relaxed">{renderInline(block.value, context)}</p>;
    }
    if (block.type === "unordered-list") {
      return (
        <ul key={index} className="my-5 list-disc space-y-2 pl-6 marker:text-primary">
          {block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, context)}</li>)}
        </ul>
      );
    }
    if (block.type === "ordered-list") {
      return (
        <ol key={index} className="my-5 list-decimal space-y-2 pl-6 marker:font-semibold marker:text-primary">
          {block.items.map((item, itemIndex) => <li key={itemIndex}>{renderInline(item, context)}</li>)}
        </ol>
      );
    }
    if (block.type === "blockquote") {
      return <blockquote key={index} className="my-5 border-l-2 border-primary/50 pl-4 italic text-muted-foreground">{renderInline(block.value, context)}</blockquote>;
    }
    if (block.type === "table") {
      const columnCount = Math.max(block.headers.length, ...block.rows.map((row) => row.length), 0);
      return (
        <div key={index} className="my-6 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] border-collapse text-sm">
            <thead className="bg-muted/50">
              <tr>
                {Array.from({ length: columnCount }, (_, column) => (
                  <th key={column} scope="col" className="border-b border-border px-4 py-3 text-left font-semibold">
                    {renderInline(block.headers[column] ?? "", context)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, rowIndex) => (
                <tr key={rowIndex} className="odd:bg-card even:bg-muted/20">
                  {Array.from({ length: columnCount }, (_, column) => (
                    <td key={column} className="border-b border-border/70 px-4 py-3 align-top">
                      {renderInline(row[column] ?? "", context)}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
    return <hr key={index} className="my-7 border-border" />;
  });
}

/** Renderiza Markdown editorial em HTML semântico e converte links antigos para destinos canônicos. */
export function BlogContent({ content, postSlug, pagePath, serviceSlug }: Props) {
  const segments = useMemo(
    () => parseBlogContent(content, `blog_${postSlug}`),
    [content, postSlug],
  );

  return (
    <div className="mt-6 text-base leading-relaxed text-foreground/90">
      {segments.map((seg, index) =>
        seg.kind === "text" ? (
          <Fragment key={`t-${index}`}>{renderMarkdown(seg.text, { postSlug, pagePath, serviceSlug })}</Fragment>
        ) : (
          <div key={`c-${index}`} className="my-8 flex justify-center" data-testid="blog-inline-cta">
            <FunnelCTAButton
              pageType={serviceSlug ? "service" : "post"}
              serviceSlug={serviceSlug}
              intent={{
                purpose: seg.purpose,
                source: seg.source,
                pagePath,
                placement: "article",
                serviceSlug,
              }}
              label={seg.label}
              location={seg.source}
            />
          </div>
        ),
      )}
    </div>
  );
}
