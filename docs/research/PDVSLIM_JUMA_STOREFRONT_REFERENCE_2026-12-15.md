# 0WEB — Referência de storefront e operação food service: PDV Slim / Juma Pizzaria

**Protocolo de captura:** `0WEB-CHAT-20261215-DELICIAS-CAMI-PDVSLIM-REFERENCE-R1`  
**Data da captura:** 15–16/12/2026  
**Status:** referência externa registrada · evidência parcial · uso aditivo e seletivo  
**URL principal:** https://pdvslim.com.br/loja/jumapizzaria  
**Fonte institucional complementar:** https://pdvslim.com.br/platform

## 1. Decisão de repertório

A loja pública Juma Pizzaria é uma referência a ser considerada sempre que um projeto 0WEB tiver compatibilidade real com catálogo, restaurante, encomendas, retirada, delivery ou comércio de alimentos. Ela não é um template obrigatório e não deve impor a mesma interface a negócios diferentes.

A referência deve ser tratada como um conjunto de possibilidades de produto e operação. A composição visual, a arquitetura de informação, a densidade, os componentes, a narrativa e a jornada de conversão continuam sendo desenhados especificamente para cada estabelecimento.

**Regra:** absorver mecanismos úteis; nunca copiar marca, textos, imagens, código, aparência proprietária ou silhueta visual.

## 2. Limite da inspeção desta captura

A URL específica `/loja/jumapizzaria` foi aberta em 15/12/2026, mas a resposta de leitura não expôs linhas de HTML nem controles interativos. Portanto, não se declara nesta captura que tenham sido verificados visualmente o catálogo, a seleção de sabores, os adicionais, o carrinho, o checkout, o cálculo de frete ou os meios de pagamento da loja Juma.

A página institucional `/platform` apresenta alegações do fornecedor sobre recursos do Slim: gestão de pedidos em tempo real para mesas, balcão e delivery; KDS; mesas e comandas; controle de caixa; estoque; relatórios; usuários e permissões; aprovações e auditoria; metas por turno; multi-lojas; PWA e operação offline. Esses pontos são **declarações públicas do fornecedor**, não testes independentes da loja Juma nem garantias de disponibilidade em todos os planos.

## 3. Catálogo de mecanismos que podem ser avaliados

Aplicar apenas quando fizer sentido para o modelo real do cliente:

- **Vitrine comercial:** categorias, produtos, imagens, descrições, preços e disponibilidade claramente apresentados.
- **Configuração de produto:** tamanhos, sabores, combinações, bordas, adicionais, observações e limites por produto, quando existirem no cardápio real.
- **Carrinho/comanda:** quantidades, edição de itens, subtotal atualizado e revisão antes de enviar.
- **Modalidade de atendimento:** entrega, retirada e consumo no local, somente quando o estabelecimento oferecer essas opções.
- **Regras de entrega:** endereço, área atendida, taxa, prazo, pedido mínimo e disponibilidade, com cálculo autoritativo e dados confirmados.
- **Estados operacionais:** recebido, aceito, em preparo, pronto, saiu para entrega, entregue, cancelado; usar apenas se houver operação capaz de manter esses estados.
- **Cozinha/KDS:** fila de pedidos, itens, observações, tempos, estações e sinalização de preparo, quando houver equipe e dispositivo para operar.
- **Caixa e conciliação:** fechamento, meios de pagamento, estornos, sangria e histórico, apenas em módulo operacional real.
- **Estoque e ficha técnica:** baixa coerente com vendas, ingredientes, rendimento e custo, quando houver dados confiáveis.
- **Equipe e permissões:** funções por operador, trilha de auditoria e autorização para cancelamentos ou alterações sensíveis.
- **Multiunidade:** catálogo, preço, disponibilidade, equipe e pedidos segregados por loja, caso o negócio tenha mais de uma unidade.
- **Experiência móvel/PWA:** fluxo rápido e legível em celular e tablet; considerar conectividade e estados offline sem prometer sincronização não implementada.

## 4. Princípios de experiência reutilizáveis

1. Tornar o próximo passo evidente: escolher, configurar, adicionar, revisar e enviar.
2. Manter preço, quantidade e subtotal próximos da decisão.
3. Não esconder custos, restrições, prazos ou condições relevantes.
4. Preservar o contexto do carrinho ao navegar entre categorias.
5. Distinguir solicitação enviada, pedido recebido pelo servidor e pedido confirmado pelo estabelecimento.
6. Oferecer feedback explícito para carregamento, erro, indisponibilidade e sucesso.
7. Evitar exigir cadastro longo antes de o cliente entender o pedido.
8. Projetar o fluxo mobile primeiro, sem reduzir desktop a uma versão esticada.
9. Dar autonomia à operação sem expor dados de outros estabelecimentos.
10. Garantir acessibilidade, teclado, foco, contraste e suporte a movimento reduzido.

## 5. Requisitos de arquitetura 0WEB

A referência não altera os padrões já existentes. Continuam obrigatórios:

- `docs/DELIVERY_FUNCTIONAL_SYSTEM_STANDARD.md`
- `docs/DELIVERY_STOREFRONT_UX_STATE_MATRIX.md`
- `docs/DELIVERY_CHECKOUT_ORDER_STANDARD.md`
- `docs/DELIVERY_MENU_PRICING_STANDARD.md`
- `docs/DELIVERY_DATA_SECURITY_STANDARD.md`
- `docs/DELIVERY_OPERATIONAL_VALIDATION_STANDARD.md`

O storefront público e a operação administrativa são superfícies distintas. WhatsApp pode ser canal auxiliar de notificação ou atendimento, mas não substitui persistência, idempotência, validação de preço, criação de pedido e histórico quando o escopo contratado exigir e-commerce transacional. Não afirmar pedido confirmado antes de confirmação durável do servidor.

Não introduzir banco dedicado, credenciais, pagamentos, integrações, módulos ou custos sem decisão e autorização específicas do projeto.

## 6. Matriz de compatibilidade

| Tipo de projeto | Possibilidades a avaliar | Não presumir |
|---|---|---|
| Pizzaria | sabores, tamanhos, bordas, adicionais, entrega, retirada, KDS | regras de montagem ou preço não fornecidas |
| Restaurante/lanchonete | categorias, combos, adicionais, observações, fila de preparo | integração com marketplace ou pagamento online |
| Confeitaria/doceria | encomendas por quantidade, tamanhos, datas e observações | agenda, capacidade ou prazo sem confirmação |
| Buffet/festas | pacotes, pessoas, itens, orçamento e disponibilidade | preço fechado ou disponibilidade automática |
| Comércio varejista | catálogo, variantes, estoque e retirada | operação de food service ou KDS |
| Prestador de serviços | catálogo de serviços, escopo, agenda e orçamento | carrinho de produtos ou fluxo de cozinha |

## 7. Como aplicar em novos portfólios

Antes de reutilizar qualquer mecanismo, registrar no creative brief:

- evidência de que o cliente oferece aquela modalidade;
- necessidade do comprador que o mecanismo resolve;
- dado de origem para preço, prazo, disponibilidade e condições;
- estado operacional responsável por confirmar a ação;
- alternativa quando o recurso não estiver disponível;
- comportamento em mobile, teclado e reduced motion.

A adoção é seletiva por projeto. Nenhuma referência externa autoriza copiar a composição ou transformar todos os portfólios em uma mesma loja.

## 8. Fontes e proveniência

- Loja indicada pelo operador: https://pdvslim.com.br/loja/jumapizzaria — aberta, mas sem DOM legível ou inspeção interativa nesta captura.
- Página institucional Slim: https://pdvslim.com.br/platform — conteúdo público do fornecedor usado para mapear categorias de capacidade e operação; alegações comerciais não equivalem a validação técnica.
- Referências de arquitetura já mantidas no repositório: padrões DELIVERY listados na seção 5.

**Uso futuro:** esta nota integra o repertório institucional 0WEB para briefings, projetos de restaurante/delivery e avaliações de compatibilidade. Deve ser enriquecida quando houver acesso visual/interativo verificável à loja Juma, sem reescrever a proveniência desta captura.
