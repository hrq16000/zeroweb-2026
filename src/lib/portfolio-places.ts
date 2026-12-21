/**
 * Locais reais do portfólio, derivados exclusivamente do catálogo versionado.
 *
 * Nada aqui é inventado: cidade, estado e bairro vêm dos campos `city`,
 * `state` e `location` de `portfolio-catalog.json`. Serve para gerar hubs
 * regionais (/portfolio-em/<local>) que apontam para os projetos daquele
 * lugar, dando ao Google um caminho de rastreamento por região.
 */
import portfolioCatalog from "@/config/portfolio-catalog.json";

export type PortfolioPlaceProject = {
  slug: string;
  title: string;
  subtitle?: string;
  summary?: string;
  segment?: string;
  image?: string;
  location?: string;
  city: string;
  state: string;
  neighborhood?: string;
};

export type PortfolioPlaceHub = {
  /** slug da URL: "curitiba-pr" ou "sitio-cercado-curitiba-pr" */
  slug: string;
  kind: "city" | "neighborhood";
  /** Nome curto: "Curitiba" ou "Sítio Cercado" */
  name: string;
  city: string;
  state: string;
  /** Rótulo completo para títulos. */
  label: string;
  projects: PortfolioPlaceProject[];
  /** Para bairros: slug do hub da cidade. */
  parentSlug?: string;
};

type CatalogItem = {
  slug: string;
  title: string;
  subtitle?: string;
  summary?: string;
  segment?: string;
  image?: string;
  location?: string;
  city?: string;
  state?: string;
  status?: string;
  live?: boolean;
  referenceVisible?: boolean;
};

export function slugifyPlace(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Extrai o bairro do rótulo "Bairro · Cidade — UF", quando existir. */
export function extractNeighborhood(location: string | undefined, city: string): string | undefined {
  if (!location) return undefined;
  const head = location.split("·")[0]?.trim();
  if (!head) return undefined;
  const clean = head.replace(/—.*$/, "").trim();
  if (!clean) return undefined;
  const normalized = slugifyPlace(clean);
  if (!normalized || normalized === slugifyPlace(city)) return undefined;
  // Descarta descrições genéricas ("Curitiba e região", "Loja online", ...).
  if (/(regiao|region|online|atendimento|brasil|litoral|metropolitana)/.test(normalized)) return undefined;
  if (clean.includes(",")) return undefined;
  if (clean.split(/\s+/).length > 4) return undefined;
  return clean.replace(/^Bairro\s+/i, "").trim();
}

function isPublished(item: CatalogItem, visibility: Record<string, boolean>) {
  const referenceVisible = visibility[item.slug] ?? item.referenceVisible ?? true;
  return referenceVisible && (item.status === "published" || item.status === "approved") && item.live !== false;
}

export function portfolioPlaceHubs(visibility: Record<string, boolean> = {}): PortfolioPlaceHub[] {
  const byCity = new Map<string, PortfolioPlaceHub>();
  const byNeighborhood = new Map<string, PortfolioPlaceHub>();

  for (const raw of portfolioCatalog as CatalogItem[]) {
    if (!isPublished(raw, visibility)) continue;
    const city = (raw.city ?? "").trim();
    const state = (raw.state ?? "").trim();
    if (!city || !state) continue;
    // Rótulos genéricos ("Brasil", "região a confirmar") não viram hub regional.
    if (/(regiao|brasil|confirmar)/.test(slugifyPlace(city))) continue;
    const neighborhood = extractNeighborhood(raw.location, city);
    const project: PortfolioPlaceProject = {
      slug: raw.slug,
      title: raw.title,
      subtitle: raw.subtitle,
      summary: raw.summary,
      segment: raw.segment,
      image: raw.image,
      location: raw.location,
      city,
      state,
      neighborhood,
    };

    const citySlug = `${slugifyPlace(city)}-${state.toLowerCase()}`;
    const cityHub =
      byCity.get(citySlug) ??
      ({
        slug: citySlug,
        kind: "city",
        name: city,
        city,
        state,
        label: `${city} — ${state}`,
        projects: [],
      } satisfies PortfolioPlaceHub);
    cityHub.projects.push(project);
    byCity.set(citySlug, cityHub);

    if (neighborhood) {
      const hoodSlug = `${slugifyPlace(neighborhood)}-${citySlug}`;
      const hoodHub =
        byNeighborhood.get(hoodSlug) ??
        ({
          slug: hoodSlug,
          kind: "neighborhood",
          name: neighborhood,
          city,
          state,
          label: `${neighborhood} · ${city} — ${state}`,
          projects: [],
          parentSlug: citySlug,
        } satisfies PortfolioPlaceHub);
      hoodHub.projects.push(project);
      byNeighborhood.set(hoodSlug, hoodHub);
    }
  }

  return [...byCity.values(), ...byNeighborhood.values()]
    .filter((hub) => hub.projects.length > 0)
    .sort((a, b) => b.projects.length - a.projects.length || a.label.localeCompare(b.label, "pt-BR"));
}

export function findPortfolioPlaceHub(slug: string, visibility: Record<string, boolean> = {}): PortfolioPlaceHub | undefined {
  return portfolioPlaceHubs(visibility).find((hub) => hub.slug === slug);
}

export function portfolioPlacePath(slug: string): string {
  return `/portfolio-em/${slug}`;
}

export function portfolioCityHubs(visibility: Record<string, boolean> = {}): PortfolioPlaceHub[] {
  return portfolioPlaceHubs(visibility).filter((hub) => hub.kind === "city");
}

export function portfolioNeighborhoodHubs(city?: string, visibility: Record<string, boolean> = {}): PortfolioPlaceHub[] {
  return portfolioPlaceHubs(visibility).filter(
    (hub) => hub.kind === "neighborhood" && (!city || hub.city === city),
  );
}

/** Hubs regionais (cidade e bairro) que contêm um projeto específico. */
export function portfolioPlaceHubsForProject(slug: string, visibility: Record<string, boolean> = {}): PortfolioPlaceHub[] {
  return portfolioPlaceHubs(visibility)
    .filter((hub) => hub.projects.some((project) => project.slug === slug))
    .sort((a, b) => (a.kind === b.kind ? 0 : a.kind === "neighborhood" ? -1 : 1));
}
