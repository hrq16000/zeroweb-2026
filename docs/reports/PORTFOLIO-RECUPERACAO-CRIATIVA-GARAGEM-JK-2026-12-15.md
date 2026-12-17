# Registro de avaliação e backlog — Garagem & Girassol e JK Delícias Gourmet

**Protocolo:** `0WEB-PORTFOLIO-RECUPERACAO-CRIATIVA-GARAGEM-JK-20261215-R1`  
**Data:** 15/12/2026 (BRT)  
**Repositório:** `hrq16000/zeroweb-2026`  
**Natureza desta rodada:** documentação e registro de backlog exclusivamente.  
**Estado da recuperação:** `DOCUMENTED_NOT_STARTED` — sem autorização para execução visual nesta rodada.

## 1. Registro do responsável

Em 15/12/2026, o responsável avaliou as páginas públicas de **Garagem & Girassol** e **JK Delícias Gourmet** como:

> “essas páginas estão decadentes.. horriveis”

A avaliação registra insatisfação grave com a qualidade visual e criativa atual. O fato de as páginas constarem como publicadas, integradas à `main` ou indexáveis **não significa que estejam aprovadas como entregas de qualidade**, nem que atendam ao novo patamar criativo da 0WEB.

Este registro preserva a avaliação do responsável. Não representa uma auditoria visual independente: nesta rodada, as páginas não foram alteradas nem submetidas a uma nova inspeção visual em navegador.

## 2. Estado técnico conhecido — não confundir publicação com qualidade

### Garagem & Girassol

- Rota: `/portfolio/garagem-girassol`.
- Catálogo em `main`: `status=published`, `live=true`, `indexable=true`.
- PR inicial #558 integrada em 27/11/2026; commit: `bb8e969ce546dbc32f52d7c50ac053c8c7e4b5c8`.
- Manifesto em `src/config/portfolio-project-manifests.json`: `visualQa.status=NOT_EXECUTED`; etapas de QA e publicação aparecem como `in_progress`.
- O manifesto registra que a publicação inicial foi priorizada a pedido do responsável e que QA runtime permanecia pendente. Isso não deve ser reescrito como homologação visual concluída.

### JK Delícias Gourmet

- Rota: `/portfolio/jk-delicias-gourmet`.
- Catálogo em `main`: `status=published`, `live=true`, `indexable=true`.
- PR #587 (implementação), #589 (publicação no catálogo) e #593 (refinamento) integradas.
- Manifesto em `src/config/portfolio-project-manifests.json`: `compositionContract=0`; `visualQa.status=BLOCKED_ENVIRONMENT`; baseline visual nativa/viewport ainda não capturada.
- O manifesto registra QA visual/interativo standalone aprovado, mas isso não equivale à captura e homologação visual da rota nativa no shell real.
- PR #616 (`feat/jk-cinematic-motion-r1`) permanece aberta. Este registro **não autoriza** atualizar, aprovar, integrar, fechar ou publicar essa PR.

### Fontes técnicas

- Catálogo: `src/config/portfolio-catalog.json`.
- Manifestos: `src/config/portfolio-project-manifests.json`.
- Brief Garagem: `docs/portfolio/briefs/garagem-girassol.md`.
- Brief JK: `docs/portfolio/briefs/jk-delicias-gourmet.md`.
- PRs: [#558](https://github.com/hrq16000/zeroweb-2026/pull/558), [#587](https://github.com/hrq16000/zeroweb-2026/pull/587), [#589](https://github.com/hrq16000/zeroweb-2026/pull/589), [#593](https://github.com/hrq16000/zeroweb-2026/pull/593), [#616](https://github.com/hrq16000/zeroweb-2026/pull/616).

**Limite da evidência:** este relatório confirma o estado documental/Git conhecido e registra a avaliação do responsável. Não afirma que foi feito novo teste HTTP, inspeção em navegador, Lighthouse ou verificação do deployment nesta rodada.

## 3. Ordem expressa de preservação — não executar agora

Até nova solicitação do responsável:

- Não redesenhar, reescrever, refatorar ou substituir qualquer uma das páginas.
- Não alterar CSS, componentes, imagens, textos, estrutura, rotas, catálogo ou manifestos de execução.
- Não alterar funis, destinatários, dados comerciais, pedidos, cardápios, contatos ou integrações.
- Não alterar SEO, canonical, robots, sitemap, indexabilidade, DNS, domínio ou host.
- Não despublicar, ocultar, colocar em `noindex`, remover do catálogo ou desativar as páginas.
- Não fazer merge, deploy, sincronização de host ou publicação relacionada a essa recuperação.
- Não avançar a PR #616 por inferência.

As duas páginas permanecem no estado publicado já registrado. O trabalho de recuperação fica documentado e **aguarda priorização e ordem futura**.

## 4. Direção obrigatória para uma futura recuperação

Quando houver autorização específica, a recuperação não deve ser tratada como simples polimento, troca de cores, inclusão de efeitos ou adaptação de outro portfólio.

Cada projeto deverá receber uma concepção criativa nova e independente, partindo da identidade, do segmento, do público, dos produtos/serviços, das mídias reais e da jornada comercial daquele cliente.

Aplicar integralmente:

- [Padrão global de experiência](../GLOBAL_WEB_EXPERIENCE_STANDARD.md), incluindo Cinematic Interaction 360°.
- [Governança de composição e referências](../PORTFOLIO_REFERENCE_COMPOSITION_GOVERNANCE_STANDARD.md): nenhum template, esqueleto, layout ou design-base compartilhado.
- [Padrão mínimo de entrega](../portfolio/PORTFOLIO-MINIMUM-DELIVERY-STANDARD.md).

A pesquisa deve explorar **múltiplos projetos independentes** na galeria Awwwards e outras referências pertinentes. Nenhum site individual será tratado como template. Garagem e JK também não devem ser usados como esqueletos uma da outra ou de clientes futuros.

A direção de cada projeto deverá definir de modo próprio: conceito, composição, hierarquia, navegação, tipografia, paleta, fotografia/vídeo, ritmo, movimento, interações, comportamento mobile e assinatura visual. A infraestrutura e os mecanismos comerciais podem ser preservados quando adequados; a aparência e a experiência precisam ser autorais.

## 5. Critérios para reabrir o trabalho — somente na futura execução

- Brief criativo independente para cada cliente.
- Pesquisa multi-referência registrada por princípios transferíveis, sem cópia.
- Nova composição integral, submetida ao teste sem marca (*No-Brand Test*).
- Revisão visual em 390, 768 e 1440 px, incluindo estados de movimento reduzido.
- Validação funcional dos CTAs e dos funis próprios, sem disparar pedidos ou mensagens reais de teste.
- Preservação e validação de conteúdo factual, mídias autorizadas, dados comerciais, SEO, indexabilidade e performance.
- Evidências visuais e técnicas reais; não declarar QA PASS sem execução.
- Publicação e sincronização somente dentro de uma ordem de execução futura.

## 6. Resultado desta rodada

**Concluído:** avaliação do responsável registrada; situação de publicação separada da situação de qualidade; lacunas documentais conhecidas registradas; backlog de recuperação criativa aberto para priorização futura.

**Não executado deliberadamente:** redesign, implementação, alteração de dados, merge de código de produto, deploy, publicação ou mudança de indexabilidade.

`DOCUMENTED_NOT_STARTED` — aguardar ordem expressa para iniciar a recuperação criativa de cada página.


## Addendum — nova autorização do responsável (16/12/2026)

O responsável autorizou a execução autônoma da recuperação criativa de Garagem & Girassol e JK Delícias Gourmet, com referências de repertório em https://astro.build/themes/. O estado DOCUMENTED_NOT_STARTED deste registro histórico foi encerrado por nova ordem; o trabalho agora está em branch isolada:

- Branch: feat/garagem-jk-cinematic-r2-20261216
- Base: main fe3212e4dc122622a538df5d88644bca4a7219a0
- Escopo: reconstrução autoral independente das duas experiências, scroll 3D, profundidade, textura, motion, microinterações, responsive e reduced-motion.
- Preservação: rotas, catálogo, SEO, mídia real, dados comerciais, funis e jornada de pedido.
- Nenhum outro portfólio será alterado.
- Nenhuma limpeza destrutiva de relatórios, branches ou artefatos será feita sem identificar consumidores ativos e trabalho exclusivo. A limpeza controlada existente será reconciliada separadamente.

Estado atual: IMPLEMENTATION_IN_PROGRESS. Não declarar publicação até merge na main e verificação do deployment no domínio canônico.
