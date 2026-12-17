export const oldSchoolOrderChoices = ["Bolo caseiro", "Doces artesanais", "Salgados", "Consultar cardápio"] as const;
export type OldSchoolOrderChoice = (typeof oldSchoolOrderChoices)[number];

type Order = {
  choice: OldSchoolOrderChoice;
  quantity: number;
  item?: string;
  pickup?: string;
  note?: string;
  includeCompliment?: boolean;
};

const pageUrl = "https://0web.com.br/portfolio/old-school-bakecheri";
const creationUrl = "https://0web.com.br/servicos/criacao-de-sites";
const clean = (value: string | undefined, max: number) => value?.trim().replace(/\s+/g, " ").slice(0, max);

export function buildOldSchoolOrderMessage({ choice, quantity, item, pickup, note, includeCompliment = false }: Order) {
  const menuOnly = choice === "Consultar cardápio";
  const extra = clean(note, 240);
  const flavor = menuOnly ? "" : clean(item, 80);
  const time = menuOnly ? "" : clean(pickup, 80);
  const quantities = {
    "Bolo caseiro": quantity === 1 ? "1 bolo caseiro" : `${quantity} bolos caseiros`,
    "Doces artesanais": `${quantity} ${quantity === 1 ? "porção" : "porções"} de doces artesanais`,
    "Salgados": `${quantity} ${quantity === 1 ? "unidade" : "unidades"} de salgados`,
  };
  return [
    menuOnly
      ? "Olá, Old School Bakecheri! Queria consultar o cardápio e os horários de hoje."
      : `Olá, Old School Bakecheri! Gostaria de consultar disponibilidade e valor para retirada de ${quantities[choice]}.`,
    ...[flavor && `Sabor ou item: ${flavor}`, time && `Preferência de retirada: ${time}`, extra && `Observação: ${extra}`].filter(Boolean),
    "",
    `🔗 Página que visitei: ${pageUrl}`,
    ...(includeCompliment ? ["✨ A página é linda, parabéns!"] : []),
    "",
    menuOnly ? "Obrigado!" : "Aguardo a confirmação de disponibilidade, valor e horário de retirada. Obrigado!",
    "",
    "——",
    "Site criado pela 0WEB. Tenha sua página com domínio próprio, design exclusivo e um funil para receber pedidos, agendamentos ou orçamentos.",
    `Conheça: ${creationUrl}`,
  ].join("\n");
}
