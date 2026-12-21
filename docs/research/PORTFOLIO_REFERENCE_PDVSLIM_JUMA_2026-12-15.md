# 0WEB Reference Corpus — PDV Slim / Juma Pizzaria

**Protocolo:** `0WEB-CHAT-20261215-DELICIAS-CAMI-PDVSLIM-REFERENCE-R1`  
**Data da captura:** 2026-12-15  
**Classe:** `COMPOSITION_REFERENCE`  
**Uso:** `USE` — considerar capacidades compatíveis em todos os projetos 0WEB; reinterpretar por segmento e objetivo, sem copiar a composição.

**Proveniência da inspeção:** URL pública indicada pelo operador e snapshot HTML/DOM fornecido na conversa em `Texto colado(20261215-235511).txt`. O snapshot foi lido e teve o conteúdo visível extraído. Não houve navegação interativa, screenshot, clique em controles, autenticação nem pedido real. A inspeção confirma o conteúdo que aparece no snapshot, não a execução dos comportamentos.

## 1. Fontes registradas

| Fonte | Uso | Limite |
|---|---|---|
| [Juma Pizzaria — loja pública PDV Slim](https://pdvslim.com.br/loja/jumapizzaria) | Referência primária de vitrine, categorias, destaques, combos, seleção de entrega e continuidade de navegação | Snapshot DOM fornecido pelo operador; comportamento de clique e checkout não testados |
| [PDV Slim — site institucional](https://pdvslim.com.br/) | Declarações comerciais do fornecedor sobre módulos de operação | Alegações do fornecedor, não inspeção técnica |
| [PDV Slim — política de privacidade](https://pdvslim.com.br/privacidade) | Referência documental de categorias de dados e finalidades declaradas | Política publicada não comprova implementação técnica |
| [PDV Slim — termos de uso](https://pdvslim.com.br/termos) | Referência documental de responsabilidades e dados do lojista | Termos não comprovam execução, disponibilidade ou controles reais |

## 2. Evidências observadas no snapshot da loja Juma

O conteúdo visível do snapshot apresenta:

- **Identidade e orientação:** título da página “Juma Pizzaria”, identificação da loja e chamada “Escolha sua pizza favorita”.
- **Consentimento:** aviso de cookies com distinção entre cookies necessários e analíticos, link para política de privacidade e ações “Recusar” e “Aceitar”. O funcionamento e a persistência da escolha não foram testados.
- **Modalidade/localidade:** indicação “Entrega no endereço informado” com ação “Trocar”. O seletor e a validação do endereço não foram exercitados.
- **Navegação por categorias:** exatamente **Todos**, **Mais Vendidas**, **Combos**, **Pizzas**, **Queridinhas** e **Bebidas** no snapshot. Não foi observada a categoria “Esfirras” nesta captura.
- **Destaques:** seção “Mais Vendidas” e rótulos “Mais vendido” em alguns itens.
- **Cards de produto:** imagens, nomes, descrições em parte dos itens e preços próximos da decisão.
- **Combos:** ofertas agrupadas com composição resumida dos itens incluídos e preço do pacote.
- **Categorias e produtos:** itens de pizza salgada, pizza doce, combinações meio a meio e bebidas.
- **Incentivo promocional:** chamada “Brinde de Hoje!” com pizza doce como brinde e condição textual de pedido mínimo de R$ 39,00. A validade, elegibilidade e regras completas não foram verificadas; não reutilizar essa oferta como fato de outro estabelecimento.
- **Navegação inferior:** ações visíveis “Cardápio”, “Carrinho”, “Pedidos” e “Perfil”; o rótulo do carrinho aparece acompanhado de contador no snapshot.

**Importante:** o snapshot não mostra um aviso de loja fechada, nem uma mensagem de envio adiado até a reabertura. Portanto, estado aberto/fechado e envio diferido **não são evidências desta captura**. A indicação de entrega selecionada não comprova cobertura, frete ou prazo.

## 3. O que permanece NÃO VERIFICADO

Não atribuir à página ou ao fornecedor, com base apenas neste snapshot:

- Clique e comportamento real de filtros, cards, navegação inferior, controles de quantidade ou ações de adicionar.
- Persistência do carrinho, recuperação entre sessões ou dispositivos e sincronização de pedidos.
- Variantes, bordas, adicionais, sabores fracionados ou personalização avançada.
- Campos, validação de endereço, cálculo de frete, raio de entrega ou disponibilidade por região.
- Checkout, Pix, cartão, dinheiro, troco, conciliação ou confirmação de pagamento.
- Status, rastreamento, fila de cozinha, KDS, estoque, caixa, relatórios, permissões ou console administrativo.
- Validade e regras completas do brinde promocional.
- Estado atual da loja, horários, responsividade, acessibilidade, motion, transições ou performance em breakpoints.

As páginas de privacidade, termos e site institucional são fontes documentais ou declarações do fornecedor, não prova independente da execução técnica.

## 4. Gramática de decisão reutilizável

Absorver capacidades e funções; não reproduzir a silhueta, sequência exata ou aparência da referência:

1. **Orientação imediata:** deixar claro qual negócio está aberto e qual decisão o visitante pode tomar.
2. **Consentimento compreensível:** explicar cookies e separar o necessário do opcional, com escolhas claras e política acessível.
3. **Contexto de atendimento:** apresentar modalidade e localidade relevantes antes de solicitar dados.
4. **Descoberta por categorias:** filtros curtos e navegáveis aproximam o usuário do item ou serviço correto.
5. **Destaques legítimos:** priorizar mais vendidos ou opções recomendadas somente com base verificável ou curadoria explicitamente editorial.
6. **Card de decisão:** mídia, nome, descrição objetiva, preço e disponibilidade devem ficar próximos.
7. **Pacotes e combinações:** descrever o que está incluído antes da seleção; discriminar quantidades e condições.
8. **Incentivo promocional:** mostrar benefício e condição juntos; publicar apenas promoções aprovadas e com regras verdadeiras.
9. **Continuidade entre superfícies:** preservar o caminho entre catálogo, carrinho/cotação, pedidos ou perfil quando esses módulos existirem.
10. **Disponibilidade explícita:** aberto, fechado, agenda futura ou indisponível deve vir de fonte real. O estado fechado não foi observado neste snapshot.
11. **Destino operacional:** cada CTA deve levar a pedido, orçamento, reserva ou atendimento com responsável e estado de confirmação definidos.

## 5. Aplicabilidade por segmento

| Segmento | Capacidades a considerar | Adaptação obrigatória |
|---|---|---|
| Alimentação e delivery | Categorias, destaques, combos, adicionais, carrinho, entrega/retirada e disponibilidade | Preço, disponibilidade, prazo, frete, pagamento e status precisam vir de regras reais |
| Varejo e e-commerce | Catálogo, filtros, cards, variantes, kits, carrinho, estoque e entrega/retirada | Usar SKU, disponibilidade e frete reais; não inventar estoque |
| Serviços técnicos e profissionais | Catálogo de serviços, filtros por problema/escopo, configurador de orçamento, agenda e status | Trocar “produto” por escopo, modalidade, localidade, urgência e SLA comprovável |
| Beleza, estética e agendamentos | Menu de serviços, duração, profissional, agenda, pacote, sinal e confirmação | Horários e profissionais precisam vir de disponibilidade real; proteger dados sensíveis |
| Eventos e locações | Pacotes, datas, capacidade, extras, entrega/montagem, caução e devolução | Controlar disponibilidade por data e regras contratuais |
| B2B e distribuição | Catálogo, preço por faixa, quantidades, carrinho de cotação e aprovação | Separar orçamento de pedido confirmado; registrar condições comerciais |
| Hospedagem e turismo | Busca por datas, ocupação, opções, extras, reserva e confirmação | Usar disponibilidade e regras reais; uma reserva pode ser melhor que um carrinho |
| Portfólios editoriais e campanhas | Cards, categorias e navegação temática | Não forçar carrinho, pagamento ou checkout quando não existe intenção transacional |

## 6. Componentes e capacidades a considerar no repertório 0WEB

- `StorefrontShell`: estrutura e identidade próprias do estabelecimento.
- `ConsentManager`: consentimento informado e preferências de cookies.
- `CategoryNavigation`: filtros e navegação por grupos.
- `CatalogItemCard`: mídia, nome, resumo, preço e disponibilidade.
- `VariantConfigurator` / `BundleBuilder`: opções e composição de pacotes.
- `CartOrQuoteBuilder`: quantidades, subtotais e revisão.
- `FulfillmentSelector`: entrega, retirada, atendimento remoto ou presencial.
- `StoreAvailabilityState`: aberto, fechado, agenda futura ou indisponibilidade, somente quando houver fonte de verdade.
- `CheckoutAdapter`: pagamento ou encaminhamento, conforme infraestrutura real.
- `OrderOrBookingTimeline`: confirmação e estados operacionais.
- `CustomerNavigation`: acesso a pedidos e perfil, quando houver esses módulos.
- `OperatorQueue`: painel de execução, cozinha, agenda ou atendimento.
- `InventoryAndReporting`: estoque, caixa, relatórios, permissões e auditoria quando o produto exigir.

Cada componente deve declarar fonte de verdade, persistência, estados de erro, acessibilidade, segurança e fallback. A presença visual de um controle não prova que sua operação existe.

## 7. Regra universal de consideração — ativação condicionada

Esta referência integra o repertório de **todo projeto 0WEB**. Em cada novo portfólio, página, campanha, portal, loja ou funil, a equipe deve considerar as capacidades compatíveis e registrar a decisão como `USE`, `ADAPT`, `REJECT` ou `NOT_APPLICABLE`.

A consideração é universal; a ativação não é. Aplicar catálogo, filtros, pacotes, carrinho, perfil, agenda, consentimento ou estados somente quando fizerem sentido para a intenção e houver fonte de verdade e operação compatíveis. Não impor comércio a páginas editoriais ou serviços que exigem orçamento/agenda.

## 8. Originalidade e propriedade intelectual

- Não copiar layout, ordem exata de seções, CSS, código, texto, marca, fotos, nomes de produtos ou preços da Juma/PDV Slim.
- Não afirmar que a 0WEB implementou KDS, estoque, caixa, multi-loja ou pagamento porque esses recursos aparecem em materiais de terceiros.
- Não inferir interações que o snapshot não comprovou.
- Usar o benchmark para melhorar ergonomia, clareza, continuidade e cobertura de estados; a composição final deve ser específica de cada cliente.

## 9. Caso Delícias da Cami — limite funcional

A página `/portfolio/delicias-da-cami` utiliza a gramática de catálogo e combos com uma comanda assistida: quantidades, subtotal recalculado no servidor, escolha de tele-entrega/retirada, revisão, consentimento e handoff ao WhatsApp.

**Não é um PDV transacional:** não possui pagamento online, estoque, fila durável de pedidos, painel de cozinha nem persistência central. O WhatsApp é o destino da solicitação assistida, não uma confirmação de pedido pago ou aceito. Não declarar `DELIVERY_READY=PASS` nem equiparar essa página ao sistema completo especificado em `DELIVERY_FUNCTIONAL_SYSTEM_STANDARD.md`.

## 10. Próxima evidência interativa

Quando houver acesso interativo autorizado, capturar desktop/tablet/mobile e testar, sem realizar pedido real: consentimento, categoria, card, composição de combo, carrinho, navegação inferior, endereço, modalidade, validações, checkout até antes de uma confirmação real e acessibilidade. Registrar separadamente o que foi visto, testado e apenas anunciado pelo fornecedor.
