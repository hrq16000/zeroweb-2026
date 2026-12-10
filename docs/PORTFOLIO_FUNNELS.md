# Funis dos projetos em `/portfolio`

## Regra universal

O popup **“Quero meu site”** é o único funil universal da 0WEB dentro do universo `/portfolio`. Ele atende a conversão de novos clientes da 0WEB e pode usar o diagnóstico institucional.

## Regra dos projetos publicados

Todo CTA interno de um projeto publicado deve usar o contexto comercial do próprio cliente (`companySlug`) e o funil compatível com a ação:

- Mestre dos Serviços: orçamento de reparos e manutenção, com `companySlug: marido-de-aluguel`.
- Paraíso do Hot Dog: pedido comercial, com `companySlug: paraiso-do-hot-dog`.
- Demais clientes: devem declarar sua própria chave e intenção antes de abrir o funil.

Nenhum CTA interno pode herdar automaticamente o funil institucional da 0WEB. O componente `FunnelCTAButton` resolve a intenção do cliente antes de abrir o modal; o destinatário é lido do dado versionado do próprio `clientKey` em `src/config/portfolio-whatsapp.json`.

WhatsApp de portfolio **não é segredo**. Não usar vault/cofre, secret/env obrigatório ou `portfolio_client_settings` como fonte do destino.

**Diretriz de contato comercial público (10/12/2026 — operador, precedência):** ao receber foto de placa, panfleto, cartão, banner ou anúncio com número comercial legível e vinculado ao projeto, usar esse número no portfólio, normalizado com DDI/DDD em `src/config/portfolio-whatsapp.json`. O envio da referência pelo operador autoriza usar o canal comercial nela anunciado; não exigir confirmação adicional de titularidade, Google, cofre, secret/env ou banco para esse contato. Registrar proveniência e distinguir canal configurado de entrega comprovada. Bloquear apenas número ilegível, conflitante, não comercial ou pertencente a terceiro alheio ao anúncio; nunca inventar dígitos nem usar fallback institucional. Todo CTA preserva revisão e consentimento explícito antes de abrir WhatsApp. Preferir resolução versionada server-side sem segredo; encaminhamento assistido sem banco é permitido quando explicitamente solicitado, sem alegar lead salvo ou mensagem enviada.

## Checklist para novos projetos

1. Definir uma chave em `src/lib/portfolio-client-keys.ts`.
2. Criar a entrada correspondente em `src/config/portfolio-whatsapp.json`:
   - `whatsapp: "<numero>"` quando existir WhatsApp do próprio cliente;
   - `whatsapp: null` quando não existir ou não for o canal do projeto.
3. Declarar `companySlug` e `purpose` no CTA ou no wrapper do funil.
4. Escolher perguntas próprias para o objetivo do projeto (orçamento, pedido, agendamento etc.).
5. Validar rotas, metadados e fluxo antes do deploy.

O texto “Protegido por 0WEB” identifica apenas a infraestrutura técnica; não transforma o funil do cliente em funil comercial da 0WEB.

Quando um portfolio ainda não possui override de perguntas, o fallback global é
um briefing de serviço (não panfletagem). Campanhas promocionais devem declarar
`proposalKind: "campaign"` explicitamente, evitando mistura de perguntas e da
mensagem de próximo passo entre clientes.

## Contrato terminal único (PORTFOLIO_FUNNEL_OPERATIONAL_GATE)

Existem três variantes de funil no portfólio, todas terminando no mesmo
contrato: `portfolio_quiz` (BeautyBookingQuiz), `dynamic_funnel`
(FunnelCTAButton/FunnelModalWrapper/FloatingFunnelCTA) e `external_store`
(projeto cuja conversão é a loja oficial do cliente, declarado em
`portfolio-clients.json`).

Regras invioláveis:

1. O lead é salvo **antes** de qualquer decisão de redirecionamento.
2. Portfolio com `whatsapp` válido cria o redirect somente para o número do mesmo `clientKey`.
3. Portfolio com `whatsapp: null` conclui normalmente em modo lead-only: salva lead/protocolo e não cria redirect.
4. Ausência de WhatsApp não é erro estrutural, não gera “canal indisponível” e não exige fallback.
5. Nunca usar número de outro cliente nem o WhatsApp institucional da 0WEB como fallback.
6. `external_store` segue o canal externo real do projeto e não exige WhatsApp.

Gate: `bun run check:portfolio-funnel-operational` (roda no `prebuild`).

## Separação: intenção de pedido, loja externa e delivery próprio

`funnelType=pedido` e `PortfolioCTAQuiz` registram uma **intenção comercial/lead**, não um pedido transacional durável. `external_store` é a conversão na loja real **externa** do cliente, não prova de que a 0WEB implementou checkout. Quando o escopo contratado exigir delivery próprio, seguir `docs/DELIVERY_PROJECT_ONBOARDING_PLAYBOOK.md` e `docs/DELIVERY_FUNCTIONAL_SYSTEM_STANDARD.md`: o CTA de compra só poderá finalizar por quote/order no servidor, pagamento conforme modalidade e protocolo verdadeiro, com `DELIVERY_READY=PASS` comprovado por testes reais. O funil atual permanece disponível como canal auxiliar, sem reclassificação retroativa dos projetos legados.

## Invariante: botão flutuante = funil do CTA da página

`scripts/sync-portfolio-quiz-configs.mjs` extrai o funil declarado em cada
página de cliente (`src/components/site/*.tsx`) e gera
`src/config/portfolio-quiz-configs.generated.ts`. O resolvedor
`resolvePortfolioStandards()` usa esse registro como `contactFloating.quizConfig`,
com precedência para um override explícito em `portfolio-global-config.json`.

- Regerar: `bun run sync:portfolio-quiz`
- Gate (roda no `prebuild`): `bun run validate:portfolio-quiz`

Funis montados em runtime (ex.: pedido do Paraíso do Hot Dog) não entram no
registro; nesses casos declare o funil no override do cliente.


## Painel administrativo por portfólio

A rota interna `/app/funis/portfolios` oferece uma visão operacional única dos
projetos sem alterar as páginas públicas.

Princípios:

- o slug canônico de funil individual continua sendo `funnel-<clientKey>`;
- o alias histórico `portfolio-<clientKey>` é reconhecido apenas para leitura,
  evitando duplicação;
- a tela mostra somente o destino mascarado resolvido do cadastro versionado do
  próprio projeto;
- ausência de destino é exibida como `lead-only`, não como falha;
- criar/publicar/despublicar atua apenas em `dynamic_forms` e
  `dynamic_form_questions`; HTML, SEO, imagens e lifecycle da landing não são
  tocados;
- o provisionamento é idempotente e deriva as perguntas da configuração
  canônica já existente do projeto;
- nenhum fallback entre clientes é criado.

A publicação automática existe apenas como ação administrativa explícita
“Criar e publicar”; a alternativa segura “Criar rascunho” permanece disponível.


## R1 — entrega única funcional (2026-12-02)

- Entrega de lançamento: URL pública visitável e funil real, com dispositivo móvel como prioridade; meta de 45 minutos. Pesquisa, implementação, testes e publicação são etapas internas da mesma rodada. Não exigir novas imagens para começar.
- Catálogo de alimentação: itens e preços fiéis, quantidades, cesta, subtotal em centavos, modo retirada/entrega, endereço se aplicável, observações, revisão explícita e contato exclusivo do comerciante. Sem inventar horário, frete, disponibilidade, pagamento, confirmação ou SLA.
- Pedido assistido: registrar lead antes do redirecionamento quando a infraestrutura compartilhada estiver disponível. Uma publicação isolada pode fazer encaminhamento direto da comanda revisada, sem persistência central, se a integração bloquear a URL; nesse caso informar a limitação, não anunciar registro nem confirmação e preservar o projeto Git-first. O cliente ainda envia a mensagem e o comerciante confirma. Não simular cobrança, despacho, rastreamento ou pedido transacional sem os respectivos componentes.
- Verificar seleção, remoção, cálculo, persistência da cesta, campos condicionais, revisão, destino e abertura pública. Não enviar pedido fictício ao comerciante. Evidências reais distinguem testes locais, deployment e fluxo externo.
- Rodadas posteriores exclusivamente de refinamento; nunca marcar gates como PASS sem evidência.

### Paridade de utilitários na primeira entrega

- Publicações isoladas (fora do shell nativo) também devem oferecer navegação persistente/aderente ao rolar quando a página for longa, retorno ao topo que não obstrua a cesta e "Copiar divulgação" com o **endereço público efetivamente validado**, texto específico do negócio e hashtags pertinentes.
- FAQ é um auxílio de decisão contextual: incluir dúvidas reais que removam atrito do funil (ex.: pedido, entrega, retirada, confirmação, pagamento), sem criar ofertas ou condições não verificadas.
- Incluir "Explore também" quando houver portfólios publicados relacionados, priorizando bairro, cidade e afinidade. Verificar URLs reais, não apontar para rascunhos; links da publicação isolada devem ser absolutos e não interromper o pedido. No shell nativo, reutilizar os utilitários compartilhados, sem controles duplicados.
- Testar esses recursos junto com o funil na mesma rodada, inclusive mobile, sem enviar mensagem de teste ao comerciante.
