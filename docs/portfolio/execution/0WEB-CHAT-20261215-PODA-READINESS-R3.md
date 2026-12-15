# 0WEB — Poda & Lenha R3: plano de execução e homologação

**Protocolo:** `0WEB-CHAT-20261215-PODA-READINESS-R3`  
**Repositório:** `hrq16000/zeroweb-2026`  
**Issue de acompanhamento:** [#618](https://github.com/hrq16000/zeroweb-2026/issues/618)  
**PR de reconciliação R2:** [#619](https://github.com/hrq16000/zeroweb-2026/pull/619)  
**MAIN de referência nesta documentação:** `2a4f47eb705064bc05d6ba0ab35494ecd8ef9736`  
**HEAD da PR #619 inspecionado:** `1b3c29779545c2bf8dc55c7bc6cfd7b4fb5b00f6`  
**Data da inspeção:** 15/12/2026

## 1. Objetivo

Registrar o plano operacional para concluir a homologação residual da demonstração Poda & Lenha e tratar a regressão visual tablet da Panificadora Doce Coração detectada pelo workflow compartilhado.

Este documento é plano e evidência de estado. **Não implementa correções de código, não altera baselines, não integra a PR #619 e não publica uma nova versão.**

A demonstração Poda & Lenha já está pública em:

- https://0web.com.br/portfolio/poda-arvores-curitiba
- https://0web.com.br/portfolio

A publicação editorial anterior não deve ser confundida com aprovação comercial do prestador. Permanecem válidos `stage=design`, `publish=not_started`, `technicalPass=false` e `editorialPass=false` até que cada gate seja demonstrado por evidência legítima.

## 2. Estado Git e CI confirmado

### PR #619

- Estado: aberta, não integrada.
- Branch: `docs/poda-release-reconciliation-20261210`.
- HEAD: `1b3c29779545c2bf8dc55c7bc6cfd7b4fb5b00f6`.
- MAIN: `2a4f47eb705064bc05d6ba0ab35494ecd8ef9736`.
- Branch reconciliada: zero commits atrás da MAIN; alterações documentais preservadas em 18 arquivos.
- GitHub reportou `mergeable=true`, mas `mergeable_state=unstable`; não tratar isso como autorização para merge.

### Checks da PR #619 no HEAD acima

| Controle | Run | Resultado |
|---|---:|---|
| QA específico Poda & Lenha | [49479641169](https://github.com/hrq16000/zeroweb-2026/actions/runs/49479641169) | PASS — 390/768/1440 |
| New Portfolio Publication Gate | [49479641184](https://github.com/hrq16000/zeroweb-2026/actions/runs/49479641184) | PASS |
| portfolio-gates | [49479641137](https://github.com/hrq16000/zeroweb-2026/actions/runs/49479641137) | Workflow PASS; ver ressalva abaixo |
| Build/validate | [49479641146](https://github.com/hrq16000/zeroweb-2026/actions/runs/49479641146) | PASS |
| E2E hidratação | [49479641208](https://github.com/hrq16000/zeroweb-2026/actions/runs/49479641208) | PASS |
| Lighthouse CI | [49479641129](https://github.com/hrq16000/zeroweb-2026/actions/runs/49479641129) | PASS |
| Doce Coração — QA visual compartilhado | [49479641020](https://github.com/hrq16000/zeroweb-2026/actions/runs/49479641020) | **FAIL — tablet** |

**Ressalva do portfolio-gates:** o workflow terminou verde, mas o relatório de readiness ainda registra Poda & Lenha com `score=n/a`, `technical=false`, `editorial=false` e `stage=design`. O workflow verde confirma a execução do controle, não a aprovação integral do ciclo comercial/readiness. Não alterar os estados para obter um PASS artificial.

### MAIN

Na MAIN de referência, os workflows recentes consultados estavam verdes: portfolio-gates, New Portfolio Publication Gate, SEO/JSON-LD, hidratação, build-validate e Lighthouse. Isso é uma fotografia do HEAD informado, não substitui a validação do HEAD final da PR.

## 3. Frente A — regressão visual tablet da Panificadora Doce Coração

**Evidência:** run [49479641020](https://github.com/hrq16000/zeroweb-2026/actions/runs/49479641020), job `152319706202`.

- QA funcional/SEO dos viewports 390, 768 e 1440: PASS.
- Captura NO-BRAND: gerada para revisão; não equivale a aprovação automática.
- Regressão visual desktop: 0,18%.
- Regressão visual mobile: 0,48%.
- Regressão visual tablet: **21,38%**, acima do limite vigente de **2%**.

### Procedimento obrigatório

1. Baixar e inspecionar as capturas tablet do artifact do run; comparar a captura atual com a baseline versionada.
2. Identificar a região e a causa da divergência: breakpoint/layout, tipografia, dimensões, mídia, conteúdo, estado de carregamento ou mudança intencional.
3. Comparar o diff da rota e os commits que alteraram a composição da Panificadora Doce Coração; não presumir que a divergência seja apenas ruído.
4. Se for regressão não intencional, corrigir somente o escopo comprovado em branch isolada e repetir QA funcional e visual nos três viewports.
5. Se for mudança intencional, apresentar evidência comparativa e solicitar aprovação humana explícita antes de atualizar qualquer baseline.
6. Reexecutar o workflow compartilhado e confirmar tablet dentro do limite de 2%, ou registrar a exceção aprovada com justificativa e evidência.

**Proibições:** não substituir, regenerar, apagar ou relaxar a baseline automaticamente; não elevar o limite de 2%; não mascarar a falha desativando o teste.

## 4. Frente B — readiness residual da Poda & Lenha

### 4.1 Evidência já disponível

- Quality matrix criada: `docs/portfolio/quality-matrix/poda-arvores-curitiba.json`, versão 2 / contrato 4.
- A matriz registra 22 dimensões, com estados PASS/WARNING sustentados por notas; `technicalPass=false` e `editorialPass=false` permanecem intencionais.
- QA focal no HEAD da PR #619: poda/lenha, revisão, edição, fechamento, SEO, destino WhatsApp e ausência de envio real em 390/768/1440.
- `searchQa` registra sete consultas executadas em Chromium no preview da PR:
  - Poda de árvores;
  - Lenha de eucalipto;
  - Lenha para churrasqueira;
  - Lenha para lareira;
  - Serviços de poda em Curitiba;
  - Anita Garibaldi;
  - poda Anita Garibaldi.
- As sete consultas encontraram a demonstração em primeiro lugar no catálogo versionado observado, nos viewports 390/768/1440. **Isso prova apenas o comportamento da busca do catálogo no preview; não prova ranking Google, indexação externa nem descoberta em todo o catálogo público.**
- `publicContactSearch` e `officialWebsite` estão pesquisados, sem correspondência externa verificável. `entityResolution=UNRESOLVED`.
- `socialProfiles.searched=false`; pesquisa dedicada em perfis sociais e ficha pública de mapas ainda não está documentada.
- Cinco imagens fotorealistas geradas por IA permanecem identificadas como ilustrativas; não são fotos reais nem prova de serviços executados.
- A oportunidade `uses-responsive-images` para cinco imagens é melhoria não bloqueante, não motivo para reabrir o release individual que já passou Lighthouse.

### 4.2 Lacunas que precisam de tratamento honesto

1. **Cobertura semântica de busca:** as sete consultas cobrem serviço, produtos/usos e localidade. Não há busca comprovada por nome comercial formal, pois o nome formal não foi resolvido, nem uma consulta de segmento claramente separada. Completar as categorias exigidas pelo avaliador (nome, segmento, serviço, produto/problema e localização) quando houver dado legítimo; se nome formal continuar desconhecido, registrar a limitação como bloqueio de entidade, sem inventar marca.
2. **Pesquisa de entidade:** atualizar `lastResearchAt`; executar e registrar pesquisa dedicada em redes sociais e ficha pública de mapas; aceitar resultado negativo como resultado válido; não atribuir perfis por semelhança de telefone/nome sem duas evidências independentes.
3. **SEO/indexabilidade específica:** verificar por HTTP no host de produção a rota Poda, canonical, robots, SSR e inclusão no sitemap correto. Registrar resposta, URL final, canonical e evidência do sitemap. O audit global do site (114 rotas; 293 URLs no sitemap antes e 266 depois; 27 URLs dinâmicas sem prova; zero regressões duras) não substitui evidência específica da rota Poda.
4. **Motion e acessibilidade:** validar os efeitos nativos realmente presentes, comportamento móvel, `prefers-reduced-motion`, conteúdo acessível sem movimento e ausência de overflow. O matcher genérico ainda deixa WARNING para motion/autonomia; não declarar PASS apenas porque o código contém listeners ou classes.
5. **Matriz:** atualizar cada dimensão somente após executar o controle correspondente e anexar evidência. Não transformar WARNING em PASS por conveniência; manter `technicalPass=false`/`editorialPass=false` enquanto houver gates não comprovados.
6. **Dados comerciais externos:** nome formal, cobertura, preços, horários, retirada/entrega, fotos reais e comprovação de trabalhos dependem do prestador. Não inventar, inferir ou converter dados das placas em endereço comercial, certificação ou aprovação.
7. **Contato:** preservar o fluxo `ASSISTED_CONTACT` já autorizado: opções enumeradas, revisão/edição, clique explícito e handoff WhatsApp. Não enviar mensagem real durante QA, não alegar lead salvo/entrega/agendamento, não introduzir banco, Supabase dedicado, secrets ou persistência central.

### 4.3 Critérios de encerramento da Poda

- Evidência HTTP de rota, canonical, robots, SSR e sitemap anexada.
- Cinco categorias de busca cobertas ou limitação formal de entidade documentada e aceita pelo gate responsável.
- Pesquisa de entidade atualizada, inclusive resultados negativos e fontes verificadas.
- Motion/reduced-motion e responsividade avaliados em 390/768/1440.
- Quality matrix coerente com os resultados reais; nenhum PASS presumido.
- Gates de readiness executados no HEAD final.
- O estado comercial continua draft/design enquanto não houver confirmação do prestador. A demonstração pública pode continuar acessível sem ser apresentada como site oficial aprovado.

## 5. Sequência de execução sem conflitos

1. **A — Doce Coração:** investigação visual tablet em branch própria; sem tocar na baseline.
2. **B — Poda:** completar pesquisa de entidade, cobertura semântica de busca, evidência HTTP/sitemap e validação de motion em branch separada da frente visual.
3. **C — Integração:** incorporar a MAIN atual por merge não destrutivo nas frentes que precisarem de integração; preservar histórico e nunca usar force-push.
4. **D — Homologação:** executar CI completo e rever os relatórios de readiness, não apenas o status verde do workflow.
5. **E — PR #619:** reavaliar checks e estado mergeable; integrar somente quando os checks exigidos estiverem verdes ou a falha compartilhada tiver disposição documentada e aprovada.
6. **F — Publicação:** a demonstração Poda já está publicada; não fazer novo deploy apenas por documentação. Se correções de código forem integradas, verificar o deployment e as rotas alteradas após o merge.

## 6. Critérios globais de segurança e preservação

- Não alterar baseline sem evidência e aprovação explícita.
- Não afrouxar thresholds nem remover gates para obter CI verde.
- Não inventar marca, endereço, avaliações, depoimentos, certificações, preços, cases ou fotos reais.
- Não converter demonstração editorial em aprovação comercial.
- Não disparar mensagens reais de WhatsApp em testes.
- Não introduzir banco, Supabase dedicado, secrets ou armazenamento central.
- Não fazer mudanças colaterais em outros portfólios.
- Toda correção deve ser pequena, isolada, validada e registrada com commit, run e artifact.

## 7. Próxima ação

Começar pela **Frente A — diagnóstico da divergência tablet da Doce Coração**, porque é a falha objetiva que mantém o workflow compartilhado vermelho. Em paralelo, preparar a Frente B como trabalho independente de evidência/readiness da Poda, sem bloquear a investigação visual nem alterar a página já publicada.

**Status deste protocolo:** documentação e plano registrados; execução técnica das frentes A e B ainda não iniciada por este documento.
