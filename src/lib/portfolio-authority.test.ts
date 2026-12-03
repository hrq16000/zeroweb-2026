import { describe, expect, test } from "bun:test";
import catalog from "@/config/portfolio-catalog.json";
import {
  AUTHORITY_APPLICATIONS,
  AUTHORITY_FAQ,
  authorityApplications,
} from "@/lib/portfolio-authority";
import { isPublicPortfolioCatalogItem } from "@/lib/portfolio-public-catalog";

describe("autoridade digital baseada em referências publicadas", () => {
  test("cinco modalidades distintas e todos os exemplos têm registro público", () => {
    const items = authorityApplications();
    expect(items.length).toBe(5);
    expect(new Set(items.map((item) => item.id)).size).toBe(5);
    for (const item of items) {
      const entry = catalog.find((project) => project.slug === item.slug);
      expect(entry && isPublicPortfolioCatalogItem(entry)).toBe(true);
      expect(item.projectName).toBe(entry?.title);
      expect(item.locality).toBe([entry?.city, entry?.state].filter(Boolean).join(" — "));
      expect("metrics" in item).toBe(false);
      expect("clientKey" in item).toBe(false);
    }
  });

  test("rejeita rascunho, offline, noindex, projeto removido e runtime despublicado", () => {
    const [reference] = AUTHORITY_APPLICATIONS;
    const entry = { slug: reference.slug, title: "Teste", status: "published" };
    expect(authorityApplications([{ ...entry, status: "draft" }])).toEqual([]);
    expect(authorityApplications([{ ...entry, live: false }])).toEqual([]);
    expect(authorityApplications([{ ...entry, indexable: false }])).toEqual([]);
    expect(authorityApplications([])).toEqual([]);
    expect(
      authorityApplications([entry], {
        [entry.slug]: { published: false, lifecycle: "published" },
      }),
    ).toEqual([]);
    expect(
      authorityApplications([entry], { [entry.slug]: { published: true, lifecycle: "archived" } }),
    ).toEqual([]);
    expect(authorityApplications([entry])).toHaveLength(1);
  });

  test("protótipos estão rotulados e pedido assistido não equivale a compra", () => {
    const items = authorityApplications();
    expect(items.find((item) => item.id === "agendamento")?.demonstration).toBe(true);
    expect(items.find((item) => item.id === "pedido-assistido")?.explanation).toContain(
      "não equivale a checkout",
    );
    expect(AUTHORITY_FAQ).toHaveLength(6);
    expect(AUTHORITY_FAQ.at(-1)?.a).toContain("não são garantidos");
  });
});
