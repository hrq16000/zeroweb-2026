import { expect, spyOn, test } from "bun:test";
import { Children, isValidElement, Suspense, type ReactNode } from "react";
import { PORTFOLIO_PROTOTYPES } from "../../src/lib/portfolio-site-registry";
import { Route } from "../../src/routes/portfolio.$slug";
import { VERTICALS } from "../../src/routes/sites.$vertical";

// Inspeciona a escolha da rota sem montar as páginas nem acionar os funis.
function clientPage(node: ReactNode): ReactNode {
  if (!isValidElement<{ children?: ReactNode }>(node)) return undefined;
  if (node.type === Suspense) return node.props.children;
  return Children.toArray(node.props.children).map(clientPage).find((child) => child !== undefined);
}

test("cada slug registrado tem página própria e a vertical nunca substitui um cliente", () => {
  const loader = spyOn(Route, "useLoaderData");
  const render = Route.options.component as () => ReactNode;
  const pages = new Set();
  function resolve(slug: string, vertical: string) {
    loader.mockReturnValue({
      slug, vertical: VERTICALS[vertical], overrides: null, managed: null, visualFixture: false,
    });
    return clientPage(render());
  }

  try {
    expect(PORTFOLIO_PROTOTYPES.length).toBeGreaterThan(0);
    for (const { slug, vertical } of PORTFOLIO_PROTOTYPES) {
      expect(VERTICALS[vertical], slug).toBeDefined();
      const page = resolve(slug, vertical);
      if (!isValidElement(page) || !page.type) throw new Error(`Página ausente para ${slug}`);
      expect(pages.has(page.type), `Página reutilizada em ${slug}`).toBe(false);
      pages.add(page.type);
    }
    expect(resolve("sem-componente-de-teste", "restaurantes")).toBeNull();
  } finally {
    loader.mockRestore();
  }
});
