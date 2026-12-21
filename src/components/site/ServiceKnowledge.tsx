import { Link } from "@tanstack/react-router";
import { canonicalPosts, type BlogPost } from "@/lib/blog-data";
import { BlogContent } from "@/components/site/BlogContent";
import { relatedServices } from "@/lib/services-data";

type Props = { serviceSlug: string };

function relatedKnowledge(post: BlogPost, serviceSlug: string, relatedServiceSlugs: ReadonlySet<string>) {
  const candidates = [
    ...canonicalPosts.filter((item) => item.slug !== post.slug && item.category === post.category),
    ...canonicalPosts.filter((item) => item.slug !== post.slug && item.relatedServiceSlug === post.relatedServiceSlug),
    ...canonicalPosts.filter((item) => item.slug !== post.slug && item.relatedServiceSlug && relatedServiceSlugs.has(item.relatedServiceSlug)),
  ];
  const seen = new Set<string>();
  return candidates
    .filter((item) => {
      if (!item.relatedServiceSlug || seen.has(item.slug)) return false;
      seen.add(item.slug);
      return true;
    })
    .slice(0, 3)
    .map((item) => ({
      ...item,
      href: item.relatedServiceSlug === serviceSlug
        ? `#guia-${item.slug}`
        : `/servicos/${item.relatedServiceSlug}#guia-${item.slug}`,
    }));
}

/** Integra os artigos versionados à página do serviço que resolve a intenção. */
export function ServiceKnowledge({ serviceSlug }: Props) {
  const relatedPosts = canonicalPosts.filter((post) => post.relatedServiceSlug === serviceSlug);
  if (relatedPosts.length === 0) return null;

  const relatedServiceSlugs = new Set(relatedServices(serviceSlug, 4).map((service) => service.slug));

  return (
    <section id="conhecimento-integrado" className="py-16 bg-muted/20" aria-labelledby="service-knowledge-title">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">Conhecimento integrado</p>
        <h2 id="service-knowledge-title" className="mt-2 text-2xl lg:text-3xl font-bold">
          Guias e orientações sobre este serviço
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">
          Explicações, comparativos e orientações reunidos nesta página para você entender o assunto e avançar sem navegar por seções separadas.
        </p>

        <nav className="mt-7 rounded-2xl border border-border bg-card p-5" aria-label="Índice de conhecimento desta página" data-testid="service-knowledge-index">
          <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Nesta página</p>
          <ul className="mt-3 grid gap-2 sm:grid-cols-2">
            {relatedPosts.map((post) => (
              <li key={post.slug}>
                <a href={`#guia-${post.slug}`} className="text-sm font-medium text-primary underline-offset-4 hover:underline">
                  {post.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-8 space-y-3">
          {relatedPosts.map((post) => {
            const related = relatedKnowledge(post, serviceSlug, relatedServiceSlugs);
            return (
              <article key={post.slug} id={`guia-${post.slug}`} className="scroll-mt-24 overflow-hidden rounded-2xl border border-border bg-card">
                <details>
                  <summary className="cursor-pointer list-none p-5 [&::-webkit-details-marker]:hidden">
                    <span className="text-xs font-semibold uppercase tracking-wider text-primary">{post.category}</span>
                    <h3 className="mt-2 text-lg font-semibold leading-snug">{post.title}</h3>
                    <span className="mt-2 block text-sm leading-relaxed text-muted-foreground">{post.excerpt}</span>
                    <span className="mt-3 inline-flex text-xs font-semibold text-primary">Abrir orientação completa · {post.readTime}</span>
                  </summary>
                  <div className="border-t border-border px-5 py-6 sm:px-7">
                    <BlogContent content={post.content} postSlug={post.slug} pagePath={`/servicos/${serviceSlug}`} serviceSlug={serviceSlug} />
                    {post.faq && post.faq.length > 0 && (
                      <section className="mt-8" aria-label={`Perguntas frequentes: ${post.title}`}>
                        <h4 className="text-lg font-semibold">Perguntas frequentes</h4>
                        <dl className="mt-4 space-y-4">
                          {post.faq.map((item) => (
                            <div key={item.q}>
                              <dt className="font-semibold">{item.q}</dt>
                              <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{item.a}</dd>
                            </div>
                          ))}
                        </dl>
                      </section>
                    )}
                    {post.landingLink && (
                      <aside className="mt-8 rounded-3xl border border-primary/25 bg-primary/5 p-6 sm:p-8">
                        <p className="text-xs font-semibold uppercase tracking-wider text-primary">Próximo passo</p>
                        <h4 className="mt-2 text-xl font-bold">{post.landingLink.label}</h4>
                        <p className="mt-2 text-muted-foreground">{post.landingLink.description}</p>
                        <Link
                          to={post.landingLink.path}
                          className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 font-semibold text-primary-foreground"
                        >
                          Ver a página e fazer o diagnóstico
                        </Link>
                      </aside>
                    )}
                    {related.length > 0 && (
                      <nav className="mt-8 border-t border-border pt-6" aria-label={`Conhecimento relacionado: ${post.title}`} data-testid="editorial-related-links">
                        <h4 className="text-sm font-semibold uppercase tracking-wider text-primary">Continue explorando</h4>
                        <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                          {related.map((item) => (
                            <li key={item.slug}>
                              <a href={item.href} className="text-sm font-medium text-foreground underline decoration-border underline-offset-4 hover:text-primary hover:decoration-primary">
                                {item.title}
                              </a>
                            </li>
                          ))}
                        </ul>
                      </nav>
                    )}
                  </div>
                </details>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
