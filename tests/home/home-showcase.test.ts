import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import catalog from "../../src/config/portfolio-catalog.json";
import { HOME_SHOWCASE_SIZE, homeProjectPage, orderHomeProjects, type HomeProject } from "../../src/lib/home-project-selection";

describe("institutional showcase — deterministic and editorial", () => {
  test("SSR first selection is stable, curated, and eligible", () => {
    const items = orderHomeProjects(catalog as HomeProject[]);
    expect(items).toEqual(orderHomeProjects(catalog as HomeProject[]));
    expect(homeProjectPage(items, 0).map(x => x.slug)).toEqual([
      "garagem-girassol", "rj-servicos-drywall", "sos-presentes-cosmeticos", "renata-beauty", "dyzpromo", "rm-fretes",
    ]);
    expect(new Set(items.map(x => x.slug)).size).toBe(items.length);
    expect(items.every(x => x.status === "published" && x.live !== false && x.indexable !== false)).toBe(true);
    expect(Array.from({ length: Math.ceil(items.length / HOME_SHOWCASE_SIZE) }, (_, p) => homeProjectPage(items, p)).flat()).toEqual(items);
  });

  test("does not expose draft, offline, nonindexable, or duplicate entries", () => {
    const items = orderHomeProjects([
      {slug:"garagem-girassol",title:"Draft",status:"draft"},
      {slug:"rj-servicos-drywall",title:"Offline",status:"published",live:false},
      {slug:"dyzpromo",title:"Noindex",status:"published",indexable:false},
      {slug:"one",title:"One",status:"published"},
      {slug:"one",title:"Duplicate",status:"published"},
      {slug:"two",title:"Two",status:"published"},
    ]);
    expect(items.map(x => x.slug)).toEqual(["one","two"]);
  });

  test("navigation is explicit, announces selection, and retains canonical cover component", () => {
    const gallery = readFileSync("src/components/site/ProjetosNoAr.tsx", "utf8");
    expect(gallery).not.toContain("Math.random");
    expect(gallery).not.toContain("useEffect");
    expect(gallery).toContain('aria-controls="home-project-selection"');
    expect(gallery).toContain('role="status"');
    expect(gallery).toContain("<PortfolioCover");
    expect(gallery).toContain('useState(0)');
  });
});
