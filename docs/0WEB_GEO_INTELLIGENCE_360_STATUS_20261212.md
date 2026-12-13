# 0WEB — GEO Intelligence 360°: status e pendências

## Atualização R2 — 13/12/2026 · protocolo `0WEB-CHAT-20261212-GEO-FUNNEL-UNBLOCK-R1`

**PR de conclusão:** [#634](https://github.com/hrq16000/zeroweb-2026/pull/634)  
**Commit candidato:** `244f6fd82d157df74a07cc17f35213afd33349b4`  
**Main de referência:** `a12c3166613777f2a23d7021445be0fb7ce98cb5`

### Correções aplicadas nesta rodada

- Reconciliada a branch da PR #634 com o HEAD atual da `main`, preservando o histórico anterior.
- Corrigido o classificador de CI para comparar PRs com o HEAD atual da branch-base, evitando shards Lighthouse globais desnecessários.
- Ajustado o grid responsivo: painel comercial ao lado do formulário em desktop e abaixo em tablet/mobile.
- Corrigido o helper visual que ocultava indevidamente o `aside` sticky do pacote durante as capturas.
- Capturas GEO alinhadas a 1440×900, 768×1024 e 390×844.
- Logo institucional original mantida, com fundo claro para contraste e sem duplicação do nome 0WEB no cabeçalho.

### Evidência revisada

- Build de produção, compatibilidade Vercel, typecheck e testes unitários: **PASS**.
- Hidratação SSR: **PASS**.
- Lighthouse Performance/SEO — shard GEO: **PASS**.
- E2E dedicado: quatro etapas, validações, UTMs e layout responsivo: **PASS**; nenhum lead enviado.
- Axe-core: **PASS**.
- Sitemaps, indexabilidade e ícones: **PASS**.
- Capturas desktop/tablet/mobile revisadas e registradas em `tests/visual/approved-hashes.json`. Desktop e tablet têm duas variantes raster exatas individualmente revisadas (runs #49060407489 e #49061046996); o gate aceita somente hashes exatos dessas capturas, sem tolerância percentual adicional.

**Situação do release:** ainda não integrado à `main`; a aprovação visual foi registrada no candidato e precisa ser confirmada por nova execução dos gates. Depois disso, integrar a PR, sincronizar o Lovable e deixar a publicação final para o operador.

### Pendências operacionais de encerramento

1. Confirmar todos os workflows verdes no HEAD com os hashes aprovados.
2. Integrar a PR #634 à `main`.
3. Sincronizar e publicar pelo Lovable; validar as duas rotas públicas.
4. Executar uma submissão controlada autorizada e conferir protocolo, `lead_submissions`, notificação administrativa e planilha, se configurada. O E2E não cria registros de produção.
5. Manter o motor de análise e recomendações GEO como fase de produto separada; não está incluído no aceite do formulário.

---

**Código de referência:** `0WEB-CHAT-20261212-GEO-FUNNEL-UNIVERSAL-R1`  
**Data do registro:** 12/12/2026  
**Repositório:** `hrq16000/zeroweb-2026`  
**PR de implementação original:** [#622 — dedicated GEO funnel](https://github.com/hrq16000/zeroweb-2026/pull/622)  
**PR de correção visual:** [#626 — readability](https://github.com/hrq16000/zeroweb-2026/pull/626)

## Atualização de release — `0WEB-CHAT-20261212-GEO-FUNNEL-UNBLOCK-R1` (12/12/2026)

**Estado:** código integrado e publicação confirmada no domínio; homologação de gravação/CRM ainda pendente. As seções 1–8 abaixo são o checkpoint histórico anterior e não descrevem o estado atual das PRs.

### Feito

- O funil dedicado original da PR #622 já estava na `main`. A correção de legibilidade foi reconciliada pela [PR #633](https://github.com/hrq16000/zeroweb-2026/pull/633), merge `e430a32b2ec274bd0ecd40d9b5417bfd807abd34`: título/introdução mais curtos, maior contraste, resumo único de R$ 997,99 e quatro entregáveis, retirada dos cards laterais e da repetição de preço na etapa final. O fluxo de quatro etapas, consentimento e contrato de lead não foram alterados nessa PR.
- O acabamento do CTA final e rodapé da landing foi reconciliado pela [PR #635](https://github.com/hrq16000/zeroweb-2026/pull/635), merge `569a94cfe53154bda754e5a04723229a2e5b631e`. A PR antiga #629 tinha conflito; #626 e #629 foram fechadas como substituídas. A #635 preservou conteúdo, oferta, marca, CTAs e UTMs.
- O Lovable recebeu ambos os merges. A prévia indicava “Build malsucedido” e estava desatualizada; a tentativa de “Atualizar prévia” não a recuperou. O fluxo **Publicar alterações** foi acionado uma vez para `0web.com.br` e o editor respondeu **“Seu site foi atualizado”**.
- A URL pública `https://0web.com.br/funil-geo-intelligence-360` passou a exibir o título novo, o resumo único e não exibe “Por que pedimos isso?”. A landing `https://0web.com.br/posicionamento-ia` respondeu com título canônico e três CTAs para o funil, preservando `utm_source`/`utm_medium` e `placement`. O CSS do rodapé publicado apresentou fundo claro e espaçamento previstos.
- Navegação pública observada: CTA do cabeçalho abriu a rota dedicada com UTMs; as etapas 1→2→3→4 avançaram com dados fictícios **sem envio**. A validação de campos vazios na etapa 1 exibiu alerta. O teste posterior de contato vazio foi interrompido pelo operador antes de se obter resultado; não há protocolo ou submissão real confirmado.

### Gates e limites da evidência

- HEAD #633 `24e4bf00`: `build-validate`, hidratação e New Portfolio Publication Gate **success**; Lighthouse **failure** no shard 0 por assertivas de imagens em rotas de portfólio; `portfolio-gates` **failure** por 32 diferenças de regressão visual ampla (ex.: `espaco-cih-luh-tablet.png`). Essas falhas não são evidência de defeito na rota GEO e não foram apagadas nem declaradas PASS.
- HEAD #635 `49f71410`: os cinco workflows de PR — build, hidratação, Lighthouse, gate de publicação e `portfolio-gates` — **success**. Essa execução é do delta de CSS da landing sobre a base daquela PR; não substitui os resultados do HEAD #633 nem comprova CRM em produção.
- A mensagem de sucesso do Lovable e a verificação direta das duas rotas comprovam publicação da experiência visual observada. Não comprovam persistência de lead, notificação interna, entrega em planilha, ausência de duplicação em reenvio ou resultado em todos os viewports.

### Falta confirmar

1. Homologar envio controlado com dados autorizados e consentimento, conferir protocolo, registro em `lead_submissions`, notificação no painel e despacho à planilha **se configurada**; documentar falha e retry sem duplicar lead. Não usar contatos reais de terceiros.
2. Completar QA da rota em 390/768/1440 px, teclado e leitura de contraste/axe diretamente no funil; testar contato ausente, formato inválido e consentimento ausente sem envio real.
3. Acompanhar separadamente os achados de Lighthouse/imagens e baselines visuais da #633 no backlog de qualidade, com evidência por rota; não atribuir automaticamente essas diferenças ao GEO.
4. O motor de análise e recomendações de páginas GEO descrito na seção 6 continua uma fase de produto distinta, **não implementada** por este release.

**Contagem:** uma rodada de desbloqueio e publicação, seguida deste registro documental. Sem DNS, banco, credenciais, Max Mode ou alteração de contrato comercial.

---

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
