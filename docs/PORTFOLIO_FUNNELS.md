# Funis dos projetos em `/portfolio`

## Regra universal

O popup **“Quero meu site”** é o único funil universal da 0WEB dentro do universo `/portfolio`. Ele atende a conversão de novos clientes da 0WEB e pode usar o diagnóstico institucional.

## Regra dos projetos publicados

Todo CTA interno de um projeto publicado deve usar o contexto comercial do próprio cliente (`companySlug`) e o funil compatível com a ação:

- Mestre dos Serviços: orçamento de reparos e manutenção, com `companySlug: marido-de-aluguel`.
- Paraíso do Hot Dog: pedido comercial, com `companySlug: paraiso-do-hot-dog`.
- Demais clientes: devem declarar sua própria chave e intenção antes de abrir o funil.

Nenhum CTA interno pode herdar automaticamente o funil institucional da 0WEB. O componente `FunnelCTAButton` resolve a intenção do cliente antes de abrir o modal; o destinatário é lido do dado versionado do próprio `clientKey` em `src/config/portfolio-whatsapp.json`.

WhatsApp de portfolio **não é segredo**. Para portfólios versionados, não usar vault/cofre, secret/env obrigatório ou `portfolio_client_settings` como fonte do destino. Projetos Managed dinâmicos conservam seu cadastro operacional comum e o resolvedor existente, sem exigir cofre.

**Contato comercial de portfólio (30/11/2026):** telefone/WhatsApp comercial confirmado é dado comum, não segredo. Cadastrar por `clientKey` em `src/config/portfolio-whatsapp.json` (número ou `null`); não exigir cofre/secret/env para o destino dos portfólios versionados. Projetos Managed dinâmicos preservam seu cadastro administrativo comum existente, sem criar cofre ou fonte paralela. Mostrar número completo no painel administrativo autorizado. Referências `env:` existentes são apenas compatibilidade legada; migrar quando houver número comercial comprovado. Na landing, telefone confirmado pode aparecer como texto/JSON-LD, mas nunca como atalho clicável `tel:`, `wa.me` ou botão que burle a triagem. CTA abre funil curto, contextual, sem perguntas redundantes; persistir lead antes de abrir WhatsApp do mesmo cliente, sem fallback entre projetos. Endereço comercial, mapa, horário e links oficiais de Instagram/Facebook com galerias recentes reais são desejáveis. Não confundir dados comerciais com credenciais, PII de visitantes ou contatos privados de outros projetos. O funil comprova valor para o comerciante fechar serviço com a 0WEB; o popup institucional Quero meu site continua separado.

A interpretação original foi reafirmada pelo proprietário na [Issue #469](https://github.com/hrq16000/zeroweb-2026/issues/469#issuecomment-7267729806); prevalece sobre regras conflitantes de agentes. Não impor fotos obrigatórias, cobrança técnica ou perguntas irrelevantes ao comércio; sem destino legítimo, manter lead-only somente para projetos comerciais autorizados; apresentações estáticas sem captação não podem provisionar ou publicar funil. A amostra promocional pode ser indexável conforme a política vigente sem fingir que um canal não configurado está ativo.

## Checklist para novos projetos

1. Definir uma chave em `src/lib/portfolio-client-keys.ts`.
2. Criar a entrada correspondente em `src/config/portfolio-whatsapp.json`:
   - `whatsapp: "<numero>"` quando existir WhatsApp do próprio cliente;
   - `whatsapp: null` quando não existir ou não for o canal do projeto.
3. Declarar `companySlug` e `purpose` no CTA ou no wrapper do funil.
4. Escolher perguntas mínimas necessárias para o objetivo do projeto (orçamento, pedido, agendamento etc.), aproveitando contexto já conhecido.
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
3. Portfolio comercial autorizado com `whatsapp: null` pode concluir em modo lead-only: salva lead/protocolo e não cria redirect. Demonstração informativa (`staticPresentation=true`) não capta nem ativa funil, independentemente de registro histórico.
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
- a tela mostra o destino comercial efetivo completo do cadastro versionado do próprio projeto, somente a administradores autorizados; a visão `/app/funis/numeros` usa a mesma fonte; histórico legado pode permanecer mascarado sem reconstrução;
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
