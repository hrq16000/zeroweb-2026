# Portfólio Inteligente 360° — R1 inventário e R2/R3 piloto Mestre dos Serviços

ID: `0WEB-PORTFOLIO-INTELIGENTE-360-JM-20261208` · 08/12/2026
Base auditada: `161517c345407a472f892f7ef1a6c02b8726256d` · Referência: pesquisa JM na PR #606. Escopo autorizado: evolução incremental via GitHub, sem alterar infraestrutura, zona institucional, destinos, preços ou estados comerciais.

## R1 — evidência da arquitetura

Inventário recursivo da árvore Git (3.593 entradas, resposta não truncada) e leitura dirigida dos contratos e componentes. `portfolio-catalog.json`: 109 registros (100 published, 9 draft); `portfolio-clients.json`: 108 registros estáticos. A vitrine pública consultada anteriormente informava 112; a contagem Git não é inventário do catálogo gerenciado em runtime nem prova de discrepância operacional.

| Capacidade | Evidência na base | Decisão |
|---|---|---|
| Funil/roteamento por cliente e intenção | `FunnelCTAButton`, `FunnelModalWrapper`, `portfolio-funnel-config.ts`, `portfolio-funnel-context.ts`, registros versionados | REUSE; sem criar outro modal/servidor |
| Contexto pré-preenchido | `BeautyBookingQuiz.tsx` aceita `initialAnswers` e `skipPrefilledSteps`; `FunnelRunner.tsx` suporta prefill | REUSE contrato do quiz nesta landing |
| Envio, persistência e revisão | `submitPortfolioQuiz` em `dynamic-funnel.functions.ts` recebe serviço com até 8000 caracteres, contextos de pedido e resolve cliente/destino; quiz apresenta mensagem antes do botão final | REUSE, não transformar envio em ação automática |
| Cesta, subtotais e pesquisa | `jk-order.ts`, `JkDeliciasGourmetPage.tsx`, `ParaisoHotDogPage.tsx`, `cart.ts` | REUSE ideias de engenharia e centavos; não misturar preços, catálogo ou fluxo institucional |
| Agendamento | `portfolio-booking-contract.ts`: disponibilidade/estados puros, não comprova reserva real | REUSE somente para projetos de agendamento |
| Vidraçaria | `VidracariaCaliforniaDemoPage.tsx`: medidas e aplicação, demo local; PR #602 modelo operacional ainda em draft | NÃO ALTERAR; não sobrepor frente ativa |
| Mestre dos Serviços | `MaridoDeAluguelPage.tsx`: seis categorias, textos já publicados, cinco alternativas unitárias do quiz e uma opção genérica de vários reparos; nenhum seletor de múltiplos itens/quantidades | ADAPT com lista específica e transferência ao quiz |
| LK Alvenaria e Raphael Construções | Componentes próprios; quiz com escopo/etapas/obra | R4, investigar necessidade por intenção; não substituir narrativa |
| Preços de reparo do piloto | Sem tabela verificável nas fontes inspecionadas | Sob avaliação; proibir preço inventado |
| Destino do Mestre | `portfolio-whatsapp.json`: null; ledger `portfolio-funnel-destinations.json`: CONFLICT (contato atribuído à instituição); manifesto recipient=false | Preservar lead-only e o cliente próprio; NÃO ativar WhatsApp, não solicitar segredos, não redirecionar a 0WEB |

A inspeção é estática e não comprova persistência real no host, entrega ou permissões produtivas. Contrato terminal permanece o vigente; nenhuma interação com banco, nenhum lead de teste.

## R2 — componente de engenharia compartilhável

`src/lib/service-quote.ts`: composição pura e determinística a partir de catálogo explícito de IDs/labels; quantidade inteira 1–99; ignora desconhecidos, inválidos, herdados e duplicados; resumo textual de todos os itens. Subtotal estimado em centavos exclusivamente quando todos os preços unitários forem explícitos, válidos e aritmeticamente seguros; não retorna valor monetário parcial como orçamento completo. Sem UI, rede, persistência, dados de cliente, canal ou dependências próprias. Fixtures de preço em testes são sintéticas, não oferecem tarifa.

## R3 — piloto incremental

`src/components/site/MaridoDeAluguelPage.tsx`: mantém hero, seis categorias, conteúdo, mídia, identidade e FAQ; acrescenta 17 opções derivadas das descrições publicadas com checkbox, ajuste de quantidade, contador, lista revisável e limpeza. CTA do resumo e CTAs locais reutilizam `MestreCTA` → `PortfolioCTAQuiz` com `initialAnswers.service` e `skipPrefilledSteps` quando há seleção, sem modificar config do quiz gerado. Visitante escolhe imóvel, região, urgência, observação e revê mensagem; não repete a escolha já feita. Seleção permanece na página ao fechar modal; o reset do restante do quiz é comportamento legado. Sem itens, orçamento original continua disponível. CTA global flutuante e link de contingência já existentes não recebem estado da lista nesta rodada; permanecem no mecanismo original por isolamento, próximos candidatos a paridade contextual após inventário de shell.

Preço, materiais, urgência e disponibilidade sob avaliação; ausência de preço explícito no piloto preservada. Canal próprio ausente é limitação operacional, não corrigir por inferência; a seleção vira solicitação via mecanismo existente, não confirmação de agendamento/pagamento.

### Mini-direção autoral e uso de recursos

Público: moradores, responsáveis por imóvel e pequenos comércios com uma lista de reparos. Objetivo: organizar várias tarefas antes de conversar, sem atribuir preço/agenda. Personalidade: prática, cuidadosa, direta. Metáfora: lista de tarefas de uma visita, integrada ao catálogo existente (não layout da JM). Mantidos navy/âmbar, tipografia, navegação, imagens e cadência; nenhuma animação nova ou dependência, nenhuma troca de hero. Controles nativos reconhecíveis, rótulos, foco visível, áreas de toque, contador anunciado, quebra de linha. Densidade e mobile deverão ser comprovados no navegador. Seleção local somente; rascunho não persiste após recarga; nenhum dado pessoal digitado na lista.

Skills locais consultadas: 0web-skill-discovery, 0web-portfolio-art-direction, 0web-experience-design-max, 0web-design-system, 0web-ui-quality-gates, catálogo/registry e orientações anti-generic/Emil. USED: lógica pura, desenho incremental, checkbox acessível, reutilização do funil. REJECTED: novo framework, motion extra, pacote de formulários, cópia de composição externa, preço sem fonte. Catálogo local e primitives React suficientes para essa alteração focal; instalação ou nova pesquisa externa de skill sem ganho material não realizada. Sem Lovable, custos, banco ou credenciais.

## Validação e continuidade

- `node --test tests/portfolio/service-quote.test.mjs`: **4/4 PASS** em cópia temporária dos três arquivos; combinação/ordem/qty, preço parcial desconhecido, overflow, inválidos e contrato estático de transferência ao quiz. Não confundir teste estático com E2E.
- `mestreQuiz` existente comparado literalmente ao original: inalterado. Nenhuma alteração ao registro gerado, aos destinos ou ao motor de submissão.
- R1: inventário concluído. R2/R3: candidato implementado, validação CI e QA real pendentes. Gates esperados: build, testes, SSR/SEO, portfolio, hidratação; QA 390/768/1440, teclado, seleção/remoção, quantidade, pré-fill, revisão e isolamento sem envio real. Não marcar publicação/release/indexação Google antes de evidência.
- R4: depois de homologar piloto, validar paridade do CTA flutuante, definir outros segmentos por necessidade; R5: integração e verificação do host efetivo mediante gates e projeto elegível. Preservar PR #606 e a frente #602; nenhum merge cego nem alteração de outros portfólios.
