# 0WEB Reference Corpus — PDV Slim / Juma Pizzaria

**Protocolo de captura:** \`0WEB-CHAT-20261215-DELICIAS-CAMI-PDVSLIM-REFERENCE-R1\`  
**Data da captura:** 2026-12-15  
**Classe de autoridade:** \`COMPOSITION_REFERENCE\`  
**Uso recomendado:** \`USE\` — absorver padrões de catálogo e decisão; nunca copiar a silhueta visual.  
**Estado da evidência:** texto público capturado; inspeção interativa, screenshots e teste de checkout não executados.

## 1. Fontes registradas

| Fonte | Uso | Limite |
|---|---|---|
| [Juma Pizzaria — loja pública PDV Slim](https://pdvslim.com.br/loja/jumapizzaria) | Referência primária de storefront, navegação por categorias, combos e estado fechado | Conteúdo indexado/capturado; não houve teste de JavaScript, carrinho ou pagamento |
| [PDV Slim — política de privacidade](https://pdvslim.com.br/privacidade) | Referência documental de categorias de dados e finalidades declaradas | Política publicada não comprova a implementação técnica |
| [PDV Slim — termos de uso](https://pdvslim.com.br/termos) | Referência documental de responsabilidades, dados do lojista e segregação declarada | Termos não comprovam execução, disponibilidade ou controles reais |

## 2. Evidências observadas na vitrine Juma

A captura pública apresenta:

- Identificação da loja e chamada para escolha do produto.
- Navegação por categorias: **Todos**, **Mais Vendidas**, **Combos**, **Pizzas**, **Esfirras**, **Queridinhas** e **Bebidas**.
- Agrupamento de itens em seções, com rótulos de categoria e destaque de produtos.
- Cards com imagem, nome e preço; alguns cards incluem descrição.
- Combos com composição resumida dos itens incluídos e preço do pacote.
- Indicação explícita de entrega no endereço informado.
- Estado de loja fechada que permite montar o pedido e informa que o envio será liberado quando a loja abrir.

A evidência é suficiente para registrar padrões de descoberta de produtos e comunicação de disponibilidade. Não comprova a implementação de todos os controles do sistema.

## 3. O que NÃO foi comprovado

Não atribuir à página pública, sem nova inspeção:

- Carrinho, persistência do carrinho ou recuperação entre dispositivos.
- Variantes, bordas, adicionais, sabores fracionados ou personalização avançada.
- Campos de identificação, validação de endereço, cálculo de frete ou raio de entrega.
- Checkout, Pix, cartão, dinheiro, troco, conciliação ou confirmação de pagamento.
- Status de pedido, rastreamento, fila de cozinha ou operação KDS.
- Estoque, relatórios, gestão de caixa, permissões ou console administrativo.
- Motion, transições, acessibilidade ou comportamento real em breakpoints.

A política de privacidade lista categorias de dados pessoais e finalidades declaradas pelo fornecedor; isso é evidência documental, não uma inspeção técnica da loja. Os termos também são declarações do fornecedor, não prova independente de execução.

## 4. Gramática reutilizável

A referência deve ser decomposta em capacidades, não em layout:

1. **Orientação rápida:** o visitante entende que está em uma loja e qual ação é esperada.
2. **Descoberta por categorias:** filtros horizontais curtos reduzem a distância até o produto.
3. **Destaques com propósito:** mais vendidos e combos podem encurtar a escolha quando houver dados ou curadoria legítima.
4. **Card de decisão:** mídia, nome, descrição objetiva e preço ficam próximos.
5. **Combos como oferta composta:** a composição do pacote é descrita antes da decisão.
6. **Disponibilidade explícita:** o estado fechado não deve parecer erro; informar o que continua permitido e quando a ação será liberada.
7. **Entrega contextual:** declarar a modalidade e solicitar somente os dados necessários àquela modalidade.
8. **Continuidade operacional:** a experiência pública deve conduzir a um pedido, orçamento ou reserva que tenha destino operacional definido.

## 5. Aplicabilidade por segmento

| Segmento | Capacidades que podem ser adaptadas | Adaptação obrigatória |
|---|---|---|
| Alimentação e delivery | Categorias, mais vendidos, combos, adicionais, carrinho, entrega/retirada, estado aberto/fechado | Preço, disponibilidade, prazo, frete, pagamento e status precisam vir de regras reais |
| Varejo e e-commerce | Catálogo, filtros, cards, variantes, kits, carrinho, estoque e entrega/retirada | Usar SKU, disponibilidade e frete reais; não inventar estoque |
| Serviços técnicos e profissionais | Catálogo de serviços, filtros por problema/escopo, configurador de orçamento, agenda e status | Trocar “produto” por escopo, modalidade, localidade, urgência e SLA comprovável |
| Beleza, estética e agendamentos | Menu de serviços, duração, profissional, agenda, pacote, sinal e confirmação | Horários e profissionais precisam vir de disponibilidade real; proteger dados sensíveis |
| Eventos e locações | Pacotes, datas, capacidade, extras, entrega/montagem, caução e devolução | Controlar disponibilidade por data e regras contratuais |
| B2B e distribuição | Catálogo, preço por faixa, quantidades, carrinho de cotação e aprovação | Separar orçamento de pedido confirmado; registrar condições comerciais |
| Hospedagem e turismo | Busca por datas, ocupação, opções, extras, reserva e confirmação | Usar disponibilidade e regras reais; uma reserva pode ser melhor que um carrinho |
| Portfólios editoriais e campanhas | Cards, categorias e navegação temática | Não forçar carrinho, pagamento ou checkout quando não existe intenção transacional |

## 6. Componentes reutilizáveis a considerar no repertório 0WEB

- \`StorefrontShell\`: estrutura e identidade próprias do estabelecimento.
- \`CategoryNavigation\`: filtros e navegação por grupos.
- \`CatalogItemCard\`: mídia, nome, resumo, preço e disponibilidade.
- \`VariantConfigurator\` / \`BundleBuilder\`: opções e composição de pacotes.
- \`CartOrQuoteBuilder\`: quantidades, subtotais e revisão.
- \`FulfillmentSelector\`: entrega, retirada, atendimento remoto ou presencial.
- \`StoreAvailabilityState\`: aberto, fechado, agenda futura ou indisponibilidade.
- \`CheckoutAdapter\`: pagamento ou encaminhamento, conforme infraestrutura real.
- \`OrderOrBookingTimeline\`: confirmação e estados operacionais.
- \`OperatorQueue\`: painel de execução, cozinha, agenda ou atendimento.
- \`InventoryAndReporting\`: estoque, caixa, relatórios, permissões e auditoria quando o produto exigir.

Cada componente precisa declarar sua fonte de verdade, persistência, estados de erro, acessibilidade, segurança e fallback. A presença visual de um controle não prova que sua operação existe.

## 7. Regra de aplicação universal

Esta referência passa a integrar o repertório de todo projeto 0WEB **quando houver uma decisão de catálogo, seleção, pacote, orçamento, reserva, pedido ou disponibilidade**. O agente deve considerar as capacidades compatíveis, registrar as usadas/rejeitadas e adaptar a jornada ao segmento.

Não aplicar automaticamente em toda página. Em um portfólio sem comércio, o padrão pode ser inaplicável. A regra é universal para consideração, não universal para ativação.

## 8. Originalidade e propriedade intelectual

- Não copiar layout, ordem exata de seções, CSS, código, texto, marca, fotos, nomes de produtos ou preços da Juma/PDV Slim.
- Não afirmar que a 0WEB implementou KDS, estoque, caixa, multi-loja ou pagamento porque esses recursos aparecem em materiais de terceiros.
- Não inferir interações que a captura não comprovou.
- Usar o benchmark para melhorar ergonomia, clareza, continuidade e cobertura de estados; a composição final deve ser específica de cada cliente.

## 9. Caso Delícias da Cami — limite da implementação atual

A página \`/portfolio/delicias-da-cami\` utiliza a gramática de catálogo e combos com uma comanda assistida: quantidades, subtotal recalculado no servidor, escolha de tele-entrega/retirada, revisão, consentimento e handoff ao WhatsApp.

**Não é um PDV transacional:** não possui pagamento online, estoque, fila durável de pedidos, painel de cozinha nem persistência central. O WhatsApp é o destino da solicitação assistida, não uma confirmação de pedido pago ou aceito. Não declarar \`DELIVERY_READY=PASS\` nem equiparar essa página ao sistema completo especificado em \`DELIVERY_FUNCTIONAL_SYSTEM_STANDARD.md\`.

## 10. Próximas evidências úteis

Quando houver acesso interativo autorizado, capturar desktop/tablet/mobile e testar, sem realizar pedido real: abertura/fechamento, categoria, card, composição de combo, carrinho, endereço, modalidade, validações, checkout, mensagens de erro e acessibilidade. Registrar separadamente o que foi visto, testado e apenas anunciado pelo fornecedor.
