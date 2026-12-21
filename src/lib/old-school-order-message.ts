import { portfolioMessageFrame } from "./portfolio-message-frame";
export const oldSchoolOrderChoices = ["Bolo caseiro", "Doces artesanais", "Salgados", "Consultar cardápio"] as const;
export type OldSchoolOrderChoice = (typeof oldSchoolOrderChoices)[number];

type Order = {
  choice: OldSchoolOrderChoice;
  quantity: number;
  item?: string;
  pickup?: string;
  note?: string;
  originUrl?: string;
  visitorLocation?: { city: string; state: string } | null;
};

const pageUrl = "https://0web.com.br/portfolio/old-school-bakecheri";
const clean = (value: string | undefined, max: number) => value?.trim().replace(/\s+/g, " ").slice(0, max);

export function buildOldSchoolOrderMessage({ choice, quantity, item, pickup, note, originUrl = pageUrl, visitorLocation }: Order) {
  const menuOnly = choice === "Consultar cardápio";
  const extra = clean(note, 240);
  const flavor = menuOnly ? "" : clean(item, 80);
  const time = menuOnly ? "" : clean(pickup, 80);
  const quantities = {
    "Bolo caseiro": quantity === 1 ? "1 bolo caseiro" : `${quantity} bolos caseiros`,
    "Doces artesanais": `${quantity} ${quantity === 1 ? "porção" : "porções"} de doces artesanais`,
    "Salgados": `${quantity} ${quantity === 1 ? "unidade" : "unidades"} de salgados`,
  };
  const frame = portfolioMessageFrame(originUrl);
  return [
    menuOnly ? "*CONSULTA DE CARDÁPIO*" : "*CONSULTA DE ENCOMENDA*",
    "",
    "Olá, Old School Bakecheri! Tudo bem?",
    ...frame.opening,
    ...(visitorLocation ? [`📍 Sou de ${visitorLocation.city}/${visitorLocation.state}.`] : []),
    "",
    menuOnly
      ? "Queria consultar o cardápio e os horários de hoje."
      : `Gostaria de consultar disponibilidade e valor para retirada de ${quantities[choice]}.`,
    ...[flavor && `Sabor ou item: ${flavor}`, time && `Preferência de retirada: ${time}`, extra && `Observação: ${extra}`].filter(Boolean),
    "",
    menuOnly ? "Obrigado!" : "Aguardo a confirmação de disponibilidade, valor e horário de retirada. Obrigado!",
  ].join("\n") + (frame.footer ? "\n" + frame.footer : "");
}
