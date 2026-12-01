export const PRESENCA_WEB_PATH = "/presenca-web-essencial";

export const PWE_OFFER = {
  monthly: {
    installment: 299.99,
    installments: 12,
    total: 3599.88,
  },
  annual: {
    price: 2999.9,
    months: 12,
    paidMonths: 10,
    savings: 599.98,
  },
} as const;

export const PWE_MOMENT_VALUES = [
  "sem-site",
  "site-desatualizado",
  "melhorar-resultados",
] as const;

export type PweMoment = (typeof PWE_MOMENT_VALUES)[number];

export const PWE_MOMENTS: { value: PweMoment; label: string; detail: string }[] = [
  {
    value: "sem-site",
    label: "Ainda não tenho site",
    detail: "Quero começar com uma presença digital própria.",
  },
  {
    value: "site-desatualizado",
    label: "Tenho site, mas está desatualizado",
    detail: "Quero atualizar a apresentação do meu negócio.",
  },
  {
    value: "melhorar-resultados",
    label: "Tenho site e quero melhorar resultados",
    detail: "Quero organizar melhor minha presença digital.",
  },
];

export const PWE_PLAN_VALUES = ["mensal", "anual", "orientacao"] as const;
export type PwePlan = (typeof PWE_PLAN_VALUES)[number];

export const PWE_PLANS: { value: PwePlan; label: string; detail: string }[] = [
  {
    value: "mensal",
    label: "Plano mensal",
    detail: "12 pagamentos de R$ 299,99.",
  },
  {
    value: "anual",
    label: "Anual à vista",
    detail: "R$ 2.999,90 + registro do domínio como brinde.",
  },
  {
    value: "orientacao",
    label: "Ainda não sei, quero orientação",
    detail: "Quero entender qual opção combina com meu momento.",
  },
];

export const PWE_FAQ = [
  {
    q: "Preciso já ter um site?",
    a: "Não. O pacote contempla criação de um site ou otimização de um site existente. O formato e o escopo são definidos após entendermos seu negócio.",
  },
  {
    q: "O que está incluso na manutenção mensal?",
    a: "O pacote inclui uma manutenção mensal do site. O tipo de ajuste e os materiais necessários são alinhados previamente com a equipe.",
  },
  {
    q: "Quanto tempo leva para o site ficar pronto?",
    a: "O prazo depende do material, dos acessos e do escopo aprovado. A equipe confirma a previsão no alinhamento inicial, antes de começar.",
  },
  {
    q: "Como funciona o impulsionamento de R$ 50?",
    a: "O pacote contempla R$ 50 mensais em impulsionamento pago. A plataforma e a forma de veiculação são alinhadas antes da campanha.",
  },
  {
    q: "Como funciona o domínio grátis?",
    a: "No anual à vista, o registro do domínio é oferecido como brinde. Titularidade e condições de renovação são confirmadas na proposta.",
  },
  {
    q: "Quais são as condições de pagamento e cancelamento?",
    a: "O plano mensal está apresentado em 12 pagamentos de R$ 299,99. O anual à vista custa R$ 2.999,90. As condições de vigência e cancelamento são formalizadas na proposta antes da contratação.",
  },
] as const;

export function formatPweCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function getPweMomentLabel(value: string): string {
  return PWE_MOMENTS.find((item) => item.value === value)?.label ?? "Não informado";
}

export function getPwePlanLabel(value: string): string {
  return PWE_PLANS.find((item) => item.value === value)?.label ?? "Não informado";
}

export function normalizePwePhone(value: string): string {
  return value.replace(/\D/g, "");
}

export function buildPresencaWebMessage(input: {
  name: string;
  whatsapp: string;
  email: string;
  moment: PweMoment;
  plan: PwePlan;
  utmSource?: string;
  utmCampaign?: string;
}): string {
  const lines = [
    "Olá! Quero saber mais sobre o Pacote Presença Web Essencial da 0WEB.",
    "",
    "Nome: " + input.name,
    "Meu WhatsApp: " + input.whatsapp,
    "E-mail: " + input.email,
    "Momento atual: " + getPweMomentLabel(input.moment),
    "Plano de interesse: " + getPwePlanLabel(input.plan),
  ];

  if (input.utmSource) lines.push("Origem: " + input.utmSource);
  if (input.utmCampaign) lines.push("Campanha: " + input.utmCampaign);

  lines.push("", "Gostaria de conversar sobre os próximos passos.");
  return lines.join("\n");
}
