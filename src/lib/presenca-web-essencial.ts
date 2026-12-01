import offerConfigRaw from "@/config/presenca-web-essencial.json?raw";

const offerConfig = JSON.parse(offerConfigRaw) as {
  monthlyInstallment: number;
  monthlyInstallments: number;
  annualPrice: number;
  annualMonths: number;
  annualPaidMonths: number;
  boostMonthly: number;
};

export const PRESENCA_WEB_PATH = "/presenca-web-essencial";

export const PWE_OFFER = {
  monthly: {
    installment: offerConfig.monthlyInstallment,
    installments: offerConfig.monthlyInstallments,
    total: Math.round(offerConfig.monthlyInstallment * offerConfig.monthlyInstallments * 100) / 100,
  },
  annual: {
    price: offerConfig.annualPrice,
    months: offerConfig.annualMonths,
    paidMonths: offerConfig.annualPaidMonths,
    savings: Math.round((offerConfig.monthlyInstallment * offerConfig.monthlyInstallments - offerConfig.annualPrice) * 100) / 100,
  },
  boostMonthly: offerConfig.boostMonthly,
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
    detail: PWE_OFFER.monthly.installments + " pagamentos de " + formatPweCurrency(PWE_OFFER.monthly.installment) + ".",
  },
  {
    value: "anual",
    label: "Anual à vista",
    detail: formatPweCurrency(PWE_OFFER.annual.price) + " + registro do domínio como brinde.",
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
    q: "Como funciona o impulsionamento de " + formatPweCurrency(PWE_OFFER.boostMonthly) + "?",
    a: "O pacote contempla " + formatPweCurrency(PWE_OFFER.boostMonthly) + " mensais em impulsionamento pago. A plataforma e a forma de veiculação são alinhadas antes da campanha.",
  },
  {
    q: "Como funciona o domínio grátis?",
    a: "No anual à vista, o registro do domínio é oferecido como brinde. Titularidade e condições de renovação são confirmadas na proposta.",
  },
  {
    q: "Quais são as condições de pagamento e cancelamento?",
    a: "O plano mensal está apresentado em " + PWE_OFFER.monthly.installments + " pagamentos de " + formatPweCurrency(PWE_OFFER.monthly.installment) + ". O anual à vista custa " + formatPweCurrency(PWE_OFFER.annual.price) + ". As condições de vigência e cancelamento são formalizadas na proposta antes da contratação.",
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


function cleanMessageField(value: string, maxLength = 180): string {
  return value.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, maxLength);
}

export function buildPresencaWebMessage(input: {
  name: string;
  whatsapp: string;
  email: string;
  moment: PweMoment;
  plan: PwePlan;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
}): string {
  const lines = [
    "Olá! Quero saber mais sobre o Pacote Presença Web Essencial da 0WEB.",
    "",
    "Nome: " + cleanMessageField(input.name, 100),
    "Meu WhatsApp: " + cleanMessageField(input.whatsapp, 20),
    "E-mail: " + cleanMessageField(input.email, 254),
    "Momento atual: " + getPweMomentLabel(input.moment),
    "Plano de interesse: " + getPwePlanLabel(input.plan),
  ];

  const utmValues = [
    ["utm_source", input.utmSource],
    ["utm_medium", input.utmMedium],
    ["utm_campaign", input.utmCampaign],
    ["utm_content", input.utmContent],
  ] as const;
  const utmSummary = utmValues
    .filter(([, value]) => Boolean(value))
    .map(([key, value]) => key + "=" + cleanMessageField(value ?? "", 120))
    .join(" | ");
  if (utmSummary) lines.push("UTMs: " + utmSummary);

  lines.push("", "Gostaria de conversar sobre os próximos passos.");
  return lines.join("\n");
}
