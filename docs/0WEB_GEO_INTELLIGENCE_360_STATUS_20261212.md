# 0WEB — GEO Intelligence 360°: status e pendências

**Código de referência:** `0WEB-CHAT-20261212-GEO-FUNNEL-UNIVERSAL-R1`  
**Data do registro:** 12/12/2026  
**Repositório:** `hrq16000/zeroweb-2026`  
**PR de implementação original:** [#622 — dedicated GEO funnel](https://github.com/hrq16000/zeroweb-2026/pull/622)  
**PR de correção visual:** [#626 — readability](https://github.com/hrq16000/zeroweb-2026/pull/626)

## 1. Estado confirmado

- A PR #622 foi integrada à `main`.
- A landing comercial está na rota `/posicionamento-ia`.
- O formulário dedicado está na rota `/funil-geo-intelligence-360`.
- A landing possui três CTAs destinados ao funil dedicado. O código também encaminha parâmetros de campanha/posição e preserva parâmetros UTM e identificadores de anúncio.
- A PR #626 contém somente a revisão visual do formulário GEO e ainda está **aberta, não integrada à main**.
- A PR #626 altera `src/routes/funil-geo-intelligence-360.tsx`; não altera DNS, infraestrutura, banco ou outros portais.

## 2. O que já existe no código

### Landing e encaminhamento

- Página comercial GEO: `src/routes/posicionamento-ia.ts` e `src/content/posicionamento-ia-r7.html`.
- Funil dedicado: `src/routes/funil-geo-intelligence-360.tsx`.
- A landing substitui três CTAs antigos por links para o funil dedicado e propaga UTMs, `gclid` e `fbclid`.

### Quatro etapas do formulário

1. **Empresa:** nome, segmento e oferta principal.
2. **Mercado:** cidade, UF, abrangência, site e Instagram.
3. **Objetivo:** pergunta do cliente, objetivo e presença digital.
4. **Contato:** nome, WhatsApp/e-mail e consentimento obrigatório.

O cliente valida os campos e o servidor repete a validação com Zod. A submissão também carrega o registro de consentimento e a atribuição de campanha.

### Registro e despacho do lead

- `submitGeoIntelligenceLead` monta o registro específico GEO e usa o mecanismo compartilhado de persistência em `lead_submissions`.
- `dispatchCrmLead` tenta localizar o lead recém-gravado, encaminhar a linha à planilha de CRM quando a integração estiver configurada e criar notificações internas para administradores.
- O código apresenta um protocolo de referência após a resposta positiva da persistência.

**Limite da evidência:** a existência do código e a aprovação do build não comprovam, por si só, uma gravação real em produção, a entrega na planilha ou o recebimento da notificação administrativa. Essa confirmação operacional continua pendente.

## 3. Correção visual da PR #626

A PR #626 implementa:

- remoção dos cards laterais redundantes;
- um único resumo comercial com preço e entregáveis;
- remoção da repetição do preço na quarta etapa;
- maior contraste em campos, placeholders, rótulos, textos auxiliares e consentimento;
- título e introdução mais curtos.

O formulário mantém as quatro etapas, as validações, o consentimento, a persistência e o despacho CRM existentes.

## 4. Resultado dos gates — commit avaliado

**Commit avaliado:** `df370d6676a48192071793dadf3ac99e6e5c5970` (HEAD da PR #626 antes deste registro documental).

| Verificação | Resultado |
|---|---|
| Build / compatibilidade runtime | PASS |
| E2E de SSR e hidratação | PASS |
| Lighthouse CI — quatro shards | PASS |
| Testes unitários, typecheck e validadores estáticos | PASS |
| New Portfolio Publication Gate | PASS |
| Gate global `portfolio-gates` | **FAIL — axe-core** |

### Falha objetiva do gate

O passo `Acessibilidade (axe-core)` reportou uma violação séria de contraste na rota raiz `/`:

- regra: `color-contrast`;
- seletores: `.ha-rail-track > span:nth-child(1)`, `.ha-rail-track > span:nth-child(3)` e `.ha-rail-track > span:nth-child(5)`;
- rota `/servicos`: zero violações nesse relatório.

A falha registrada é na Home e não identifica a rota GEO como origem. O relatório desta execução não apresenta uma medição axe específica para `/funil-geo-intelligence-360`; portanto, a acessibilidade da rota GEO ainda precisa de verificação direcionada.

## 5. Pendências para concluir e publicar

### P0 — Desbloqueio de qualidade

1. Corrigir o contraste dos três elementos `.ha-rail-track` na Home, em frente controlada, sem ampliar o escopo da correção visual GEO.
2. Reexecutar o gate `portfolio-gates` e confirmar que o axe-core não mantém violações sérias/críticas.
3. Executar auditoria de acessibilidade diretamente em `/funil-geo-intelligence-360`.

### P0 — Homologação funcional do funil

4. Executar teste de navegador específico do funil em larguras mobile, tablet e desktop (390, 768 e 1440 px).
5. Percorrer as quatro etapas com dados válidos e testar as validações negativas, inclusive ausência de consentimento e ausência de canal de contato.
6. Fazer uma submissão controlada de homologação e confirmar: resposta de sucesso, protocolo, registro em `lead_submissions`, notificação no painel e entrega à planilha quando configurada.
7. Testar os três CTAs da landing e confirmar destino correto, parâmetros de campanha e preservação de UTMs.
8. Confirmar o comportamento de erro/reenvio sem duplicar leads. Não usar dados pessoais de clientes em testes.

### P0 — Release

9. Aguardar gates obrigatórios verdes e integrar a PR #626 à `main`.
10. Confirmar que o Lovable reconheceu o commit da `main`, sincronizar e deixar a publicação final para o operador no Lovable.
11. Após a publicação pelo Lovable, validar publicamente:
    - `https://0web.com.br/posicionamento-ia`;
    - `https://0web.com.br/funil-geo-intelligence-360`;
    - navegação entre landing e funil;
    - quatro etapas, submissão e confirmação do lead.

**Não há tarefa de DNS nesta sequência.** O fluxo de release é GitHub `main` → sincronização Lovable → publicação no Lovable → validação pública.

## 6. Produto GEO ainda não implementado: recomendações de páginas

A landing e o formulário coletam briefing comercial. Eles **não implementam ainda o motor que analisa a empresa e recomenda quais páginas devem ser criadas**.

Essa entrega precisa ser tratada como fase de produto separada, integrada ao painel administrativo 0WEB, sem confundi-la com o formulário de captação.

### Escopo funcional pendente

1. Analisar segmento, oferta, território, cobertura, presença digital e perguntas dos clientes.
2. Gerar recomendações de páginas por serviço, cidade/região, segmento e intenção de busca.
3. Para cada recomendação, apresentar título, slug/URL sugerida, consulta-alvo, intenção, território, prioridade, justificativa e pauta do conteúdo.
4. Identificar páginas existentes para evitar duplicidade e canibalização.
5. Permitir revisar, aprovar, rejeitar, editar e acompanhar cada recomendação no painel.
6. Após aprovação, permitir gerar o conteúdo e encaminhar a página para o fluxo de publicação, com links internos, canonical, sitemap e indexabilidade coerentes.

### Entregáveis comerciais que exigem fluxo de execução

O resumo comercial do formulário lista cinco perguntas estratégicas, vinte matérias GEO, vinte diretórios brasileiros e um fórum Premium de perguntas e respostas. No código atual, esses itens aparecem como composição do pacote; não há evidência, nesta entrega, de um motor que gere, publique ou gerencie automaticamente esses entregáveis.

Antes de vender a execução como automação já disponível, documentar o processo operacional, responsável, evidência de entrega e acompanhamento no painel.

## 7. Fora do escopo desta conclusão

- Alterações de DNS.
- Criação de novo projeto ou novo portal.
- Migrações ou alterações de banco.
- Alterações de credenciais ou infraestrutura.
- Implementação do motor de recomendações dentro da PR #626.

## 8. Critério de encerramento

A frente só pode ser marcada como concluída quando:

- [ ] PR #626 integrada à `main`.
- [ ] Gates obrigatórios aprovados.
- [ ] Lovable sincronizado e publicação executada pelo operador.
- [ ] Landing e funil validados em produção.
- [ ] Submissão real controlada confirmada no painel/CRM.
- [ ] Pendência do motor de recomendações registrada como fase própria, com escopo e aceite definidos.

**Status neste registro:** implementação original integrada; correção visual em PR aberta; build, hidratação e Lighthouse aprovados no commit avaliado; gate global de acessibilidade reprovado por contraste na Home; homologação de submissão real e motor de recomendações ainda pendentes.


## Continuidade R2 — 12/12/2026

- A correção de contraste da Home foi integrada à `main` pela PR #631.
- A antiga PR #626 permanece como referência histórica; a atualização visual do formulário foi reaplicada sobre a `main` corrigida nesta frente R2.
- A rota `/funil-geo-intelligence-360` recebe captura visual dedicada, Lighthouse próprio e auditoria axe-core; não herda o gate visual dos portfólios.
- O E2E percorre as quatro etapas, valida campos obrigatórios, canal de retorno, consentimento e preservação de UTMs. Ele para antes do envio e não cria leads de teste.

### Limites de homologação operacional

- O código de persistência do lead e o despacho assíncrono para CRM estão implementados, mas a gravação real e a notificação efetiva ainda precisam de homologação operacional controlada. Este release não simula sucesso de banco/CRM.
- O formulário registra uma solicitação comercial; não processa pagamento e não redireciona automaticamente para WhatsApp.
- As entregas do pacote (5 perguntas estratégicas, 20 matérias, 20 diretórios e fórum Premium) não são geradas automaticamente pelo formulário. A execução desses entregáveis permanece uma etapa operacional separada.
- Portanto, navegação e validações podem ser homologadas por E2E; persistência/CRM e execução do pacote não devem ser declaradas concluídas sem prova operacional.
