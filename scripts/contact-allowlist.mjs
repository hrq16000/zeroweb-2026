/**
 * Camada ÚNICA de resolução de contatos permitidos no bundle público.
 *
 * Regra do projeto: nenhum contato da 0WEB (telefone, e-mail, wa.me) pode ser
 * embutido no JavaScript do cliente — o atendimento sempre passa pelo funil e
 * pela rota tokenizada /r/whatsapp/$token, resolvida no servidor.
 *
 * A única exceção são contatos de CLIENTES exibidos em páginas-vitrine do
 * portfólio (o número mostrado é do próprio cliente, público por natureza).
 * Toda allowlist vive aqui e é consumida pelos dois validadores de build.
 */

/**
 * Contato comercial público (não é PII de visitante). Fica separado dos
 * contatos de clientes para o relatório distinguir a origem do match.
 */
export const BUSINESS_ALLOWED_DIGITS = new Set(["554198755277"]);

/**
 * Dígitos (E.164 sem "+") de contatos de clientes autorizados em vitrines.
 * `5541995072700` — telefone público da Careca's Infotec, confirmado na ficha
 * pública do Google (Place ID ChIJjxhi67_73JQRgGgv4G2-G18) e exibido na
 * própria vitrine do cliente.
 * `5541997940764` — telefone público da Moreira Auto Mecânica, confirmado na
 * ficha pública do Google (Place ID ChIJgYYezAz63JQRk2SRKP5Usqk). Aparece só
 * como texto e no JSON-LD da vitrine: nunca como `tel:`, WhatsApp ou botão.
 * `5541991425088` — telefone público da JKL Decor, confirmado na ficha pública
 * do Google (Place ID ChIJX_1YSWLIYqoRuK5h3vDp5OY) e pelo responsável. Aparece
 * só como texto e no JSON-LD: nunca como `tel:`, WhatsApp ou botão.
 */
export const CLIENT_ALLOWED_DIGITS = new Set([
  "5548998458006", // Fonte Construções — WhatsApp comercial confirmado por Henrique.
  "554196048639",
  "554198755277",
  "5541995072700",
  "5541997940764",
  "5541991425088",
  "5541988915268", // Amadú Café: canal empresarial divulgado em publicação da cafeteria.
  "5541998560265", // Old School Bakecheri — WhatsApp comercial publicado no perfil da casa.
  "5541996873334", // Guizão — WhatsApp comercial autorizado por Henrique para esta vitrine.
  "555484007453", // Delícias da Cami — número exato informado pelo operador no texto da encomenda.
]);

/** Prefixos de chunks que são páginas-vitrine de clientes. */
export const CLIENT_CHUNK_PREFIXES = [
  "-fonte-pintura-runtime",
  "portfolio.fonte-construcoes-pintura",
  "BeautyBookingQuiz",
  "RenataBeautyView",
  "RBeautyEditorialView",
  "portfolio.renata-beauty",
  "portfolio.r_beauty",
  "DyzPromoPage",
  "portfolio.dyzpromo",
  "CarecasInfotecPage",
  "portfolio.carecas-infotec",
  "MoreiraAutoMecanicaPage",
  "portfolio.moreira-auto-mecanica",
  "JklDecorPage",
  "portfolio.jkl-decor",
  "portfolio.delicias-da-cami",
  "portfolio.amadu-cafe",
  "portfolio.old-school-bakecheri",
  "portfolio.barbearia-do-guizao",
  "-guizao-runtime",
];

/** Telefone formatado de cliente autorizado ou do contato comercial oficial. */
export const CLIENT_ALLOWED_PHONE =
  /^(?:\+?55[- ]?\(?41\)?[- ]?9?(?:9604-?8639|9875-?5277|9507-?2700|9794-?0764|9142-?5088)|\+?55[- ]?\(?54\)?[- ]?8400-?7453)$/;

/** Chunks do painel autenticado (leaks viram warning, não erro). */
export const ADMIN_CHUNK_PREFIXES = [
  "app.pedidos",
  "app.servicos",
  "app.leads",
  "app.painel",
  "app.dashboard",
  "app.crm",
  "app.usuarios",
  "app.integracoes",
  "app.configuracoes",
  "app.marketplace",
  "app.b2b",
  "app.landing-overrides",
  "app.seo-google",
  "app.hydration",
  "app.indexacao-portfolio",
];

export function isClientShowcaseChunk(name) {
  return CLIENT_CHUNK_PREFIXES.some((p) => name.startsWith(p));
}

export function isAdminChunk(name) {
  return ADMIN_CHUNK_PREFIXES.some((p) => name.startsWith(p));
}

export function isAllowedWaDigits(digits) {
  if (!digits) return false;
  return CLIENT_ALLOWED_DIGITS.has(digits) || BUSINESS_ALLOWED_DIGITS.has(digits);
}

/**
 * Correlaciona o nome do chunk com a rota provável, para o relatório apontar
 * "onde" o dado entrou (ex.: `portfolio.renata-beauty-XYZ.js` → /portfolio/renata-beauty).
 */
export function routeHintFromChunk(name) {
  const base = name.replace(/-[A-Za-z0-9_-]{6,}\.js$/, "").replace(/\.js$/, "");
  if (base.startsWith("app.")) return `/${base.replace(/\./g, "/")} (painel)`;
  if (/^[a-z0-9._$-]+$/.test(base)) return `/${base.replace(/^index$/, "").replace(/\./g, "/")}`;
  return `componente ${base}`;
}
