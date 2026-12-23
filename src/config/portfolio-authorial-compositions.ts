/**
 * Slugs que já possuem composição autoral própria em
 * src/components/portfolio/composition/registry.ts.
 *
 * Este arquivo é deliberadamente puro (sem React) para que os gates server-side
 * do Managed possam impedir READY/PUBLISH de um projeto novo enquanto ele ainda
 * depender do renderer genérico/preset.
 *
 * Ao promover um novo projeto Managed para composição autoral, adicione o slug
 * aqui NO MESMO PR que registra a página no registry de composições.
 */
export const PORTFOLIO_AUTHORIAL_COMPOSITION_SLUGS = [
  "poda-arvores-curitiba",
  "bruna-oliveira-studio-de-beleza",
  "relopar",
  "jk-delicias-gourmet",
  "garagem-girassol",
  "salgados-da-fran",
  "panificadora-doce-coracao-santo-antonio",
  "cantinho-da-tia-mari",
  "agropet-filt",
  "arildo-madeiras",
  "dona-garimpeira-brecho",
  "autoescola-aptos",
  "adhonep-curitiba",
  "pousada-azul-atlantica",
  "infinito-spa",
  "espaco-marli-nails-guaratuba",
  "bpl-locacoes-de-brinquedos",
  "toop-assados",
  "acai-cremoso",
  "tapera-velha",
  "delicias-da-cami",
] as const;

const AUTHORIAL_SET = new Set<string>(PORTFOLIO_AUTHORIAL_COMPOSITION_SLUGS);

export function hasAuthorialPortfolioComposition(slug: string): boolean {
  return AUTHORIAL_SET.has(slug);
}
