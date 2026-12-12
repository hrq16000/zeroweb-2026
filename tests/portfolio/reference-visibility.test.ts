import { describe, expect, it } from "bun:test";
import { isPublicPortfolioCatalogItem } from "@/lib/portfolio-public-catalog";
import { seedBySlug, mergeProject } from "@/lib/portfolio-admin";
import { applyPortfolioRuntime } from "@/lib/portfolio-runtime";
import { portfolioCityHubs } from "@/lib/portfolio-places";
import { buildApprovedPortfolioEntries } from "@/lib/portfolio-sitemap.server";

describe("portfolio reference visibility", () => {
  it("excludes hidden projects from public catalog discovery", () => {
    expect(isPublicPortfolioCatalogItem({
      status: "published",
      live: true,
      indexable: true,
      referenceVisible: false,
    })).toBe(false);
  });

  it("keeps Ecommerce On in admin data while hiding it from regional public counts", () => {
    const seed = seedBySlug("ecommerce-on");
    expect(seed).toBeDefined();
    const project = mergeProject(seed!, null);
    expect(project.referenceVisible).toBe(false);
    expect(project.published).toBe(true);
    expect(project.lifecycleStatus).toBe("published");

    const curitiba = portfolioCityHubs().find((hub) => hub.city === "Curitiba" && hub.state === "PR");
    expect(curitiba?.projects.some((item) => item.slug === "ecommerce-on")).toBe(false);

    const restored = portfolioCityHubs({ "ecommerce-on": true })
      .find((hub) => hub.city === "Curitiba" && hub.state === "PR");
    expect(restored?.projects.some((item) => item.slug === "ecommerce-on")).toBe(true);
  });

  it("allows the admin override to restore references without changing publication", () => {
    const seed = seedBySlug("ecommerce-on")!;
    const project = mergeProject(seed, {
      reference_visible: true,
      published: true,
      lifecycle_status: "published",
    });
    expect(project.referenceVisible).toBe(true);
    expect(project.published).toBe(true);
    expect(project.lifecycleStatus).toBe("published");
  });

  it("keeps the direct route available but noindex while hidden", () => {
    const base = {
      slug: "ecommerce-on",
      title: "Ecommerce On",
      description: "Agência digital",
      canonicalUrl: "https://0web.com.br/portfolio/ecommerce-on",
      socialImage: "/og-default.jpg",
      lifecycle: "published" as const,
      published: true,
      indexable: true,
      referenceVisible: false,
    };
    const hidden = applyPortfolioRuntime(base, null);
    expect(hidden.indexable).toBe(false);
    expect(hidden.robots).toBe("noindex,nofollow");

    const visible = applyPortfolioRuntime(base, {
      lifecycle: "published",
      published: true,
      referenceVisible: true,
      contentVersion: 0,
    } as any);
    expect(visible.indexable).toBe(true);
    expect(visible.robots).toContain("index,follow");
  });

  it("removes the hidden route from the portfolio sitemap and restores it on admin override", () => {
    const hidden = buildApprovedPortfolioEntries([
      { slug: "ecommerce-on", published: true, reference_visible: false },
    ]);
    expect(hidden.some((entry) => entry.path === "/portfolio/ecommerce-on")).toBe(false);

    const visible = buildApprovedPortfolioEntries([
      { slug: "ecommerce-on", published: true, reference_visible: true },
    ]);
    expect(visible.some((entry) => entry.path === "/portfolio/ecommerce-on")).toBe(true);
  });
});
