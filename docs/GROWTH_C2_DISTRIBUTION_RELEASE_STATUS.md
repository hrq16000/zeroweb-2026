# 0WEB C2 — Distribution Release Status

Código: `0WEB-C2-DISTRIBUTION-RELEASE-20261203` · 03/12/2026
PR de implementação: [#596](https://github.com/hrq16000/zeroweb-2026/pull/596).
PR editorial: [#578](https://github.com/hrq16000/zeroweb-2026/pull/578), integrada em `ea72d755efc3c61803844c1bebca6e05cb204c8a` (cinco workflows verdes antes do merge).

## Escopo integrado na candidata C2

- Continuidade do motor original F4, HEAD de referência `f23d834da31d41005cec8e949d4d2b82745c254d`.
- MAIN inicial atualizada: `547276a601ff6275b0bf278bc832966035c0fb72` (C1); depois da #578, merge normal sem conflitos reproduzido localmente com MAIN `ea72d755efc3c61803844c1bebca6e05cb204c8a`. Nenhum arquivo do delta F4 cruzava as 61 alterações da MAIN.
- Cópia promocional individualizada, URL oficial/UTMs estritas, Web Share com URL separada, cancelamento sem cópia, fallback clipboard moderno/legado/manual acessível, descoberta cruzada e aviso não modal 0WEB.
- CTA institucional usa o funil canônico existente; prioridade do funil do cliente preservada. Nenhum contato, preço, promoção, avaliação, resultado ou contratação inventados. Nenhuma publicação social, anúncio ou contratação.
- O briefing oficial `docs/marketing/BRIEFING_OFICIAL_0WEB_SOCIAL_MEDIA_12_MESES.md` é referência editorial (Do Zero ao Digital, identidade e CTA ao site oficial, informações comprovadas, autorização de uso).
- Sem alteração de catálogo, sitemap, canonical (C1), painel (C3), landing (C4), baseline/performance globais (C5) ou funil central. A única adaptação individual é a conexão da JK ao componente compartilhado no slot já existente; mantém CTA, visual local, cesta, revisão, destino e versão standalone isolada. Nenhuma dependência nova, Max mode ou alteração de DNS.

## Adaptação necessária da JK

A rota JK usa `shareButtonInClientContent` e implementava uma cópia privada, fora do motor universal. Foi injetado `PortfolioShareButton` no slot existente, em posição inline e com as classes locais JK, sem duplicar botão nem substituir lógica de pedido. A variante standalone continua com seu fallback existente; o domínio 0WEB passa a usar o mesmo payload/UTM/clipboard/share dos demais portfólios. O código compartilhado aceita classe opcional para o botão de share, não muda os demais clientes.

## Evidências

- Head original: build-validate, Publication Gate e E2E hidratação aprovados; job de tipos, unitários, privacidade, marca e validadores aprovado. [portfolio-gates](https://github.com/hrq16000/zeroweb-2026/actions/runs/47046610382), etapa de distribuição aprovada no build real em Chromium (390/768/1440), antes da reconciliação. Lighthouse e os demais gates ainda não eram conclusivos nessa inspeção.
- Evidência histórica: `docs/GROWTH_F4_DISTRIBUTION_STATUS.md` (fixture isolada local, sem alegar SSR/Production).
- Após reconciliação: `bun test src/lib/portfolio-share.test.ts`: **10 PASS / 572 asserções**, incluindo todas as copies do catálogo atual (108 registros), UTMs e conteúdos específicos Catharine/JK; `node --check scripts/playwright-portfolio-distribution.mjs` e `git diff --check` PASS.
- Gate de distribuição estendido apenas no próprio script: Catharine (cópia, share, cancelamento, fallback, copy manual, aviso), JK (clipboard real do Chromium, payload Web Share interceptado, fallback real de URL, descoberta, prioridade da cesta e fechamento). Viewports 390/768/1440, overflow e erros de hidratação. Não envia pedido, lead ou conteúdo externo. Resultado do head reconciliado deve ser lido nos checks da #596, não inferido das evidências anteriores.

- Fixture local do head `743c191d1c2bd844fc280aa0ad1d2a679bcfc969`, com componentes reais (JK, ShareButton, UpsellPopup, SeoNetwork), CSS JK + Tailwind compilado e integrações externas stubadas: **PASS 390/768/1440** em Catharine (copy/native/cancel/link/legacy/manual/popup) e JK (clipboard real, native/link, descoberta, cesta com item selecionado e prioridade sobre aviso institucional). Não comprova assets completos nem SSR do portal. A entrada do teste foi corrigida para selecionar um produto antes do modal (cesta vazia leva ao cardápio por design). Typecheck integral local encerrado por limite ambiental (137); TSX parse dos três arquivos e unitários PASS; CI integral é a evidência canônica.
- MAIN avançou com C3/#594 em `038b4ed7aa527aef7d78b66f95660504949fcead`, sete arquivos administrativos sem interseção com C2, preservados por merge normal.

## Homologação do head 2903e3f e reconciliação final

- **PASS** New Portfolio Publication Gate [47050919226](https://github.com/hrq16000/zeroweb-2026/actions/runs/47050919226), build-validate [47050919144](https://github.com/hrq16000/zeroweb-2026/actions/runs/47050919144) (dev, prod, SEO, privacidade, isolamento), E2E hidratação [47050919216](https://github.com/hrq16000/zeroweb-2026/actions/runs/47050919216) (SSR/dehydrated e browser), tipo/unitários/privacidade/identidade/boundaries/catalog/meta/scaffold/originalidade no job 144062340729.
- **PASS** job 144065747468, [portfolio-gates 47050919346](https://github.com/hrq16000/zeroweb-2026/actions/runs/47050919346): build integral, sitemaps HTTP, popup único e etapa "Distribuição compartilhada — cópia, Web Share, fallback e pop-up" concluíram com sucesso no Chromium sobre worker real. Regressão global de funis ainda em execução e Lighthouse na fila naquele checkpoint; não inferir PASS integral.
- Fixture complementar: 38 testes / 2.345 asserções, axe-core focalizado zero violações WCAG A/AA nos controles de share e aviso em ambos os canários e nos três viewports; JK seleciona item, percorre cesta/dados/revisão (sem envio) com popup oculto e sem interseção de caixas com CTA flutuante.
- A MAIN avançou para `1471481237eceedc0861c4583c970f413ca7a113` por C4/C5/PR #586 Vidraçaria (9 commits; 54 arquivos). Nova MAIN tem hidratação/Publication Gate e deployment Vercel READY `dpl_2bymWxiUcRT3JJKFgDcujFv48Zm3`. Simulação Git merge-tree limpa: única interseção `.github/workflows/portfolio-gates.yml`. No merge real preserva-se escopo C5 de PWE-only, acrescentando exclusivamente a condição `pwe_only != true` na etapa nova de distribuição. Nenhum runtime C2 mudou em relação a 2903e3f já homologado. **57 PASS / 2.435 asserções** no checkout reconciliado (share, JK, POPUP, Catharine, grafo, escopo E2E/Lighthouse); `git diff --check` PASS.

## Publicação e fonte de estado

Antes do merge C2, os canários oficiais retornavam 200 e canonical próprio, porém o HTML não possuía o novo marcador `data-portfolio-share-controls`. O host efetivo é verificado separadamente da Vercel, cuja versão Production READY então registrada era `395b32d9cd93d6553095f6f61b8886a93ff5099b`. Uma rota 200 ou deployment READY isolado não comprova liberação C2.

- [Catharine Lima Studio](https://0web.com.br/portfolio/catharine-lima-studio)
- [JK Delícias Gourmet](https://0web.com.br/portfolio/jk-delicias-gourmet)
- [PR #596 com checks, SHA de merge e registro pós-release](https://github.com/hrq16000/zeroweb-2026/pull/596)
- [GitHub Actions](https://github.com/hrq16000/zeroweb-2026/actions)
- [Vercel Production](https://vercel.com/msolus/zeroweb-2026/deployments)

Os resultados posteriores (head final, CI, SHA MAIN, deployment efetivo e host oficial) serão registrados na PR e neste documento conforme comprovados, sem disparar deploy de documentação. Native share no Chromium headless testa a chamada e o payload, não o diálogo do sistema operacional. Não declarar aquisição de clientes nem sucesso de transação a partir desses testes.

Rollback: revert normal da #596 e restauração da última versão estável do host pelo responsável, se necessário. Não reverter #578 (documentação independente).


## 03/12/2026 — Continuidade da release e correção de clique pré-hidratação

Checkpoint: `0WEB-FINAL-RELEASE-R2-20261203`.
Base MAIN verificada: `168f0ceda04359bc7fcaa8d3e4f626e2f1e0b4aa` (#597 redes oficiais; #596 e #598 preservadas).

- **Feito:** CI da MAIN: build-validate, hidratação, SEO Diff, SEO/JSON-LD e Publication Gate SUCCESS. [portfolio-gates 47104132286](https://github.com/hrq16000/zeroweb-2026/actions/runs/47104132286/job/144245863930) falhou na etapa distribuição: PASS em 390/768, timeout de 30s em 1440 na primeira espera de clipboard (linha 47), não em persistência ou envio. A causa provável é a interação com botão SSR visível antes do handler React montar; ainda requer CI para confirmação.
- **Correção implementada na candidata:** os dois botões compartilhados (copiar divulgação e compartilhar link) começam desabilitados no HTML SSR e são habilitados pelo efeito de montagem; guard adicional impede execução prematura. O teste inclui cenário SSR sem JavaScript, exige ambos desabilitados e mantém clique único, asserções de clipboard real, cancelamento, fallback, popup, isolamento e cesta em 390/768/1440. Nenhum retry de clique, timeout ampliado, redução de gate, nova dependência, mudança de payload/destino ou contato real.
- **Validação local:** `node --check` do harness e inspeção automatizada do contrato de estado inicial/guard dos dois botões aprovadas. Bun e checkout completo indisponíveis neste executor; não equivale a build, typecheck ou Playwright.
- **Em andamento:** PR isolada, apenas componente, harness e este checkpoint. CI real necessário para validar a hipótese e confirmar 3/3 viewports. Skill router, AGENTS, contrato de execução e política Git-first consultados; descoberta/design material não aplicáveis porque não há redesign ou dependências.
- **Demais frentes (não modificadas):** #599 contraste Home HEAD `7351b8f0`, build/hidratação/Publication Gate PASS, Lighthouse/portfolio-gates em andamento na inspeção; #561 mesma região CSS (evitar sobreposição); #573, #576, #577 e #561 com build, E2E e Publication Gate históricos PASS e portfolio-gates reprovado. #577 Lighthouse/QA Doce PASS. Candidatas anteriores à #586/#596/#597 devem ser reconciliadas com MAIN antes de interpretar a diferença do sitemap (366→338, 27 dinâmicas sem prova e 1 regressão dura na execução antiga da #577). Não dispensar uma perda real de indexabilidade. Não injetar credencial do banco no preview.
- **Pendente:** confirmar CI candidato, separar regressão funcional/SEO real de diagnóstico global consultivo; reconciliar as quatro PRs legadas sem sobrescrever a política de indexação atual; publicação no host efetivo após integração segura. Nenhum merge, deploy, alteração DNS, banco, envio comercial ou Lovable Max nesta etapa.
