export const SITE_EXPRESS_PRICE = 499;
export const GOOGLE_BUSINESS_ONE_TIME_PRICE = 397;

export const LOCAL_TRAFFIC_OFFER = {
  slug: "trafego-pago-local",
  minimumMonthlyFee: 499,
} as const;

// Contrato comercial institucional. As descrições não substituem o escopo
// do produto cadastrado, nem autorizam serviços adicionais automaticamente.
export const COMMERCIAL_FAMILIES = [
  { id: "web", title: "Sites e presença digital", goal: "Criar ou renovar sua presença online", category: "Web", slug: "criacao-de-sites", detail: "Sites, landing pages, portfólios, catálogos e lojas.", confirm: "Quantidade de páginas, conteúdo, domínio, hospedagem, suporte e manutenções." },
  { id: "search", title: "Google e descoberta", goal: "Ser encontrado nas buscas", category: "SEO", slug: "seo", detail: "SEO, otimização técnica, busca local e perfil empresarial.", confirm: "Páginas, região, conteúdo, ferramentas e frequência de acompanhamento." },
  { id: "ads", title: "Anúncios e conversão", goal: "Gerar oportunidades e vendas", category: "Tráfego", slug: "trafego-pago", detail: "Campanhas, landing pages, mensuração e otimização.", confirm: "Gestão, verba de mídia, criativos, contas, canais e período." },
  { id: "social", title: "Redes sociais e conteúdo", goal: "Fortalecer sua comunicação", category: "Social", slug: "gestao-redes-sociais", detail: "Artes, conteúdo, reestruturação de perfis e gestão.", confirm: "Volume, formatos, canais, legendas, publicação e serviços extras." },
  { id: "automation", title: "IA, automação e sistemas", goal: "Reduzir trabalho manual", category: "IA", slug: "automacao-com-ia", detail: "Integrações, chatbots, software e fluxos operacionais.", confirm: "Funcionalidades, integrações, limites de uso, licenças, manutenção e suporte." },
  { id: "brand", title: "Marca, design e mídia", goal: "Profissionalizar a identidade", category: "Branding", slug: "identidade-visual", detail: "Identidade visual, materiais, comunicação e produção audiovisual.", confirm: "Quantidade de peças, formatos, revisões, direitos de uso, captação e produção." },
] as const;

export const COMMERCIAL_SCOPE_RULE =
  "A contratação cobre somente os entregáveis e condições informados para a opção escolhida. Adicionais e mudanças de escopo são orçados separadamente, antes da execução.";

export const COMMERCIAL_APPROVAL_RULE =
  "Projetos sob medida têm escopo, cronograma, investimento e custos recorrentes definidos na proposta. Nenhuma contratação adicional é presumida.";

export function normalizeCatalogText(value: string) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export function serviceScopeConfirmations(category: string): string {
  const key = normalizeCatalogText(category);
  if (/social/.test(key)) return COMMERCIAL_FAMILIES[3].confirm;
  if (/seo|busca|local/.test(key)) return COMMERCIAL_FAMILIES[1].confirm;
  if (/trafego|marketing|conversao|ads/.test(key)) return COMMERCIAL_FAMILIES[2].confirm;
  if (/\bia\b|automacao|sistema|saas|tecnologia/.test(key)) return COMMERCIAL_FAMILIES[4].confirm;
  if (/branding|design|conteudo|midia|visual/.test(key)) return COMMERCIAL_FAMILIES[5].confirm;
  if (/web|commerce|site|loja/.test(key)) return COMMERCIAL_FAMILIES[0].confirm;
  return "Entregáveis, prazos, materiais necessários, custos recorrentes e suporte.";
}
