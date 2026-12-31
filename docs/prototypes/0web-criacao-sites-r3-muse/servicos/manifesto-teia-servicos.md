# Teia de serviços 0WEB — continuação R3 (31/12/2026)

Autorização do Rike: mexer em /servicos/seo e outras páginas de /servicos que merecem aparência personalizada; tudo index on, sitemap, Search Console. Isolamento mantido: protótipos + registro Git; Ponto integra/publica.

## Protótipos desta leva (cada um diferente de verdade)
- **SEO** (`seo.html`) — radar de busca/SERP viva: simulador de busca rotulado, frentes ligáveis subindo posição simulada, comparador antes/depois, recomendador de dor → etapas sem envio real.
- **Loja Virtual** (`loja-virtual.html`) — prateleira viva: montar por frentes (catálogo/pagamento/frete/cupom/recuperação), vitrine/carrinho simulado rotulado, ficha modal, etapas.
- **Automação com IA** (`automacao-com-ia.html`) — circuito de conversa: simulador de atendimento com bastidores, mapa de fluxo clicável, etapas.
- `index.html` — índice da teia.

Padrão: conteúdo visível por padrão, motion transform/opacity com reaparição, reduced-motion, overflow 0 em 390/1440, sem cliente/resultado/avaliação/preço inventados, sem preço avulso/carrinho de contratação, sem WhatsApp público.

## Mapa de links (atualizado)
Ser encontrado: SEO ↔ Google Meu Negócio ↔ Marketing Digital ↔ Tráfego Pago → Criação de Sites.
Vender online: Loja Virtual ↔ Landing Pages ↔ Catálogo Digital ↔ Tráfego Pago → portfólios.
Atender: Automação com IA ↔ Chatbot WhatsApp ↔ Sistemas Web ↔ SEO.
Modalidades mensal/anual e portfólio ligam todos os nós ao mesmo cadastro.

## Indexação conferida (somente leitura, 31/12/2026)
- robots.txt: Allow / para todos; Disallow só áreas admin/auth/api; Sitemap declarado.
- Meta robots index,follow + canonical próprios: /servicos, /servicos/seo, /servicos/criacao-de-sites, /servicos/trafego-pago conferidos.
- sitemap.xml é índice com 12 sub-sitemaps; sitemap-services.xml tem 23 URLs de serviços (inclui seo, loja-virtual, automacao-com-ia, criacao-de-sites).
- **Pendências para o Ponto:** `/servicos/sistemas-web` responde 200 mas NÃO está no sitemap-services.xml; slug de SaaS do inventário (`desenvolvimento-de-saas`) retorna 404 — confirmar slug real e incluir no sitemap se a página existir. Nenhuma alteração feita em produção.
- **Search Console:** sem acesso autenticado neste ambiente e sem pedir credencial nova — pendência para Rike/Ponto reenviar sitemap.xml e solicitar indexação de /servicos/seo após a integração/publicação das páginas personalizadas.

## Próximas da teia (ordem sugerida)
Google Meu Negócio, Landing Pages, Chatbot WhatsApp, Identidade Visual, Marketing Digital — uma personalidade por página, sem espelho.
