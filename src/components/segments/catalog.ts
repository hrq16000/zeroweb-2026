/** Only the six interactive examples. The full catalog lives in VERTICALS. */
export const experiences = [
  {
    slug: "oficinas",
    label: "Oficinas",
    project: "moreira-auto-mecanica",
    cover: "segmentos/assembly.webp",
  },
  {
    slug: "imobiliarias",
    label: "Imobiliárias",
    project: "jkl-decor",
    cover: "rj-servicos-drywall/acabamento-sala.webp",
  },
  {
    slug: "lojas",
    label: "Lojas",
    project: "angel-mix-brecho",
    cover: "reuse-house-brecho/capa-card.jpg",
  },
  {
    slug: "comercios",
    label: "Comércio",
    project: "old-school-bakecheri",
    cover: "old-school-bakecheri/cafe-640.webp",
  },
  {
    slug: "beleza",
    label: "Beleza",
    project: "barbearia-do-guizao",
    cover: "barbearia-do-guizao/cadeira.webp",
  },
  {
    slug: "prestadores-de-servicos",
    label: "Prestadores",
    project: "fonte-construcoes-pintura",
    cover: "fonte-construcoes-pintura/depois.webp",
  },
] as const;
export type Experience = (typeof experiences)[number];
export const number = (i: number) => String(i + 1).padStart(2, "0");
