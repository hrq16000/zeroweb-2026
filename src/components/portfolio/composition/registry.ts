/**
 * Registry das composições autorais (docs/PORTFOLIO_UNIQUE_COMPOSITION_STANDARD.md).
 *
 * Projetos novos entram AQUI, não no registry do Blueprint. Cada entrada é uma
 * página escrita à mão sobre `PortfolioCompositionRoot`: a plataforma só
 * resolve o slug, nunca a composição.
 */
import { lazy, type ComponentType, type LazyExoticComponent } from "react";
import { PORTFOLIO_AUTHORIAL_COMPOSITION_SLUGS } from "@/config/portfolio-authorial-compositions";

let pousadaPagePromise: Promise<{ default: ComponentType }> | undefined;

function loadPousadaPage() {
  pousadaPagePromise ??= import("@/components/site/PousadaAzulAtlanticaPage").then((m) => ({
    default: m.PousadaAzulAtlanticaPage,
  }));
  return pousadaPagePromise;
}

/** Preloads only the Pousada chunk; other portfolio routes remain code-split. */
export async function preloadCompositionPage(slug: string): Promise<void> {
  if (slug === "pousada-azul-atlantica") await loadPousadaPage();
}

export const compositionPages: Record<string, LazyExoticComponent<ComponentType>> = {
  "poda-arvores-curitiba": lazy(() => import("@/components/site/PodaArvoresCuritibaPage").then((m) => ({ default: m.PodaArvoresCuritibaPage }))),
  "bruna-oliveira-studio-de-beleza": lazy(() => import("@/components/site/BrunaOliveiraStudioPage").then((m) => ({ default: m.BrunaOliveiraStudioPage }))),
  "relopar": lazy(() => import("@/components/site/ReloparPage").then((m) => ({ default: m.ReloparPage }))),
  "jk-delicias-gourmet": lazy(() => import("@/components/site/JkDeliciasGourmetPage").then((m) => ({ default: m.JkDeliciasGourmetPage }))),
  "delicias-da-cami": lazy(() => import("@/components/site/DeliciasDaCamiPage").then((m) => ({ default: m.DeliciasDaCamiPage }))),
  "garagem-girassol": lazy(() => import("@/components/site/GaragemGirassolPage").then((m) => ({ default: m.GaragemGirassolPage }))),
  "salgados-da-fran": lazy(() => import("@/components/site/SalgadosDaFranPage").then((m) => ({ default: m.SalgadosDaFranPage }))),
  "panificadora-doce-coracao-santo-antonio": lazy(() =>
    import("@/components/site/PanificadoraDoceCoracaoSantoAntonioPage").then((m) => ({ default: m.PanificadoraDoceCoracaoSantoAntonioPage })),
  ),
  "cantinho-da-tia-mari": lazy(() => import("@/components/site/CantinhoTiaMariPage").then((m) => ({default:m.CantinhoTiaMariPage}))),
  "agropet-filt": lazy(() => import("@/components/site/AgropetFiltPreviewPage").then((m) => ({ default: m.AgropetFiltPage }))),
  "arildo-madeiras": lazy(() =>
    import("@/components/site/ArildoMadeirasPage").then((m) => ({ default: m.ArildoMadeirasPage })),
  ),
  // Autorada e preparada, mas inacessível via /portfolio/:slug enquanto
  // não houver prototype publicado ou Managed PUBLISHED no loader.
  "dona-garimpeira-brecho": lazy(() =>
    import("@/components/site/DonaGarimpeiraBrechoPage").then((m) => ({ default: m.DonaGarimpeiraBrechoPage })),
  ),
  "autoescola-aptos": lazy(() =>
    import("@/components/site/AutoescolaAptosPage").then((m) => ({ default: m.AutoescolaAptosPage })),
  ),
  "adhonep-curitiba": lazy(() =>
    import("@/components/site/AdhonepCuritibaPage").then((m) => ({ default: m.AdhonepCuritibaPage })),
  ),
  "espaco-marli-nails-guaratuba": lazy(() => import("@/components/site/EspacoMarliNailsGuaratubaPage").then((m) => ({ default: m.EspacoMarliNailsGuaratubaPage }))),
  "bpl-locacoes-de-brinquedos": lazy(() => import("@/components/site/BplLocacoesBrinquedosPage").then((m) => ({ default: m.BplLocacoesBrinquedosPage }))),
  "toop-assados": lazy(() => import("@/components/site/ToopAssadosPreviewPage").then((m) => ({ default: m.ToopAssadosLivePage }))),
  // "<slug>": lazy(() => import("@/components/site/<Componente>").then((m) => ({ default: m.<Componente> }))),
  "pousada-azul-atlantica": lazy(loadPousadaPage),
  "infinito-spa": lazy(() => import("@/components/site/InfinitoSpaPage").then((m) => ({ default: m.InfinitoSpaPage }))),
};

export const compositionSlugs = Object.keys(compositionPages);

const declaredAuthorial = [...PORTFOLIO_AUTHORIAL_COMPOSITION_SLUGS].sort();
const registeredAuthorial = [...compositionSlugs].sort();
if (declaredAuthorial.join("|") !== registeredAuthorial.join("|")) {
  throw new Error(
    "[portfolio-composition] registry visual e contrato server-side divergiram. " +
      "Atualize portfolio-authorial-compositions.ts e composition/registry.ts no mesmo PR.",
  );
}

export function getCompositionPage(slug: string): LazyExoticComponent<ComponentType> | undefined {
  return compositionPages[slug];
}

// `lazy` fica importado mesmo com o mapa vazio: o scaffold insere entradas aqui.
void lazy;
