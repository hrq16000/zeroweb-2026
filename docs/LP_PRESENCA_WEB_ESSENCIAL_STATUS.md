# 0WEB — Presença Web Essencial
## Registro de execução e publicação

## C4 — encerramento definitivo (03/12/2026)

**Código:** `0WEB-C4-PWE-FINAL-RELEASE-20261203`. Autorização integral para integrar e publicar. A ordem C4 prevalece sobre requisitos históricos conflitantes de backup obrigatório; PR #585 e branch existentes, oferta congelada e Home R1 preservadas.

- Base candidata `892b6bab3a362594443e5a9ef84b3f60912c6a76`; MAIN reconciliada `ea72d755efc3c61803844c1bebca6e05cb204c8a`. Comparação com `e268876c110f17f1630f52738af45f3c34cd662d`: 44 arquivos da candidata, 93 da MAIN. Sobreposição única no runtime compartilhado `src/routes/portfolio.$slug.tsx`: conciliação explícita dos três hunks F1 de descoberta editorial (mesmos valores e condições, imports sob demanda como na candidata PWE); não alterar páginas individuais ou dados do catálogo. Commit de dois pais, sem rebase/force-push.
- Logs reprovados: [build](https://github.com/hrq16000/zeroweb-2026/actions/runs/47044016879), [E2E](https://github.com/hrq16000/zeroweb-2026/actions/runs/47044017001) e [Lighthouse](https://github.com/hrq16000/zeroweb-2026/actions/runs/47044016978) falharam no mesmo prebuild `source-privacy` (host de redirecionamento em `src/routes/portfolio.jk-delicias-gourmet.tsx:111`); [portfolio-gates](https://github.com/hrq16000/zeroweb-2026/actions/runs/47044016859) TypeScript PASS, 1383 unitários PASS/6 skips/1 FAIL (âncora #consulta no Infinito Spa). Falhas herdadas, corrigidas na origem por `fd03855d9a5b3fb329a8843ac18a2dad807ed61b` na MAIN via F3 #591/F2 #569. Não editar JK/Infinito nem desativar gates. Lighthouse anterior não gerou nova medição.
- Defeito funcional evitado na candidata: `SUPPORT_WHATSAPP_NUMBER` ausente nos metadados de ambiente Production do Vercel (valores não consultados; zero variáveis ocultas). Tornar o contato dependente exclusivamente dessa variável quebraria o encaminhamento com HTTP 503 e outros funis institucionais. **Preservar exatamente os blobs da MAIN** `src/lib/contact.server.ts` e `src/lib/operational-contact.test.ts` (destino institucional confirmado já vigente, exclusivamente server-side; nenhum número alterado). Não criar nova configuração manual nem modificar destino de portfólios; revisão da infraestrutura compartilhada pertence à C5.
- Preços e conteúdo comercial preservados: 12 × R$ 299,99; anual R$ 2.999,90 com domínio gratuito; site/hospedagem, uma manutenção/mês, quatro posts/mês e R$ 50 de impulsionamento conforme condições. Breadcrumb, menu, links recíprocos, revisão e consentimento permanecem.
- Backup Sheets/Apps Script **opcional** na ordem C4: HTTPS, allowlist, segredo server-side, consentimento, UUID, idempotência, até duas tentativas de 2s, não logar PII e responder 303 mesmo em backup_pending (sem prometer fila durável). Credenciais privadas não acessíveis, não afirmar gravação real ou exigir configuração para liberar o funil. Planilha original preservada. Lovable get_project voltou erro interno (-32603); nenhuma fila ou crédito consumido.
- Três cenários: (1) E2E mobile, volta/edição, revisão, consentimento, UUID e UTMs, handoff interceptado; unitário confirma retorno do mesmo lead_id; (2) retry mesmo UUID e duplicate; (3) configuração ausente/indisponibilidade retorna backup_pending sem impedir encaminhamento. CI do HEAD reconciliado deve confirmar; sem submissão fictícia em produção nem envio WhatsApp. Backup real autenticado não comprovado.
- Release: executar build, E2E, privacidade, testes e gates pertinentes; Lighthouse mantém oito rotas e budgets originais. Confirmar versão servida no domínio (breadcrumb visual, menu, links, oferta e funil), não alterar DNS nem criar deployment redundante. Evidência terminal será registrada na PR #585; estado atual: reconciliação em execução.




## R5 — performance compartilhada e acessibilidade (01/12/2026)

- **Baseline:** Lighthouse run 46703785885, artifact `lighthouse-r5-baseline.zip`, HEAD `21d9c573f18a97b6db333899dc4c54a4564f4bd9`.
- **Landing preservada:** /presenca-web-essencial manteve o último resultado aprovado (Performance 0,96; SEO 1,00; A11y 0,96; LCP 1.715 ms; TBT 138 ms; CLS 0,07). Não foi reotimizada.
- **Diagnóstico das sete páginas:** /servicos LCP 3.400 ms e render delay 2.835 ms; cinco páginas de detalhe retornaram `NO_LCP` apesar de conteúdo visível nas capturas; Gestão de Redes Sociais registrou LCP 2.905 ms, CLS 0,122 e A11y 0,89.
- **Causas no LHR:** CSS global transferido de 74,7 KB com bloqueio estimado de 1.932–1.935 ms; Google Fonts com bloqueio estimado de 1.360 ms; entry JS compartilhado com cerca de 202–208 KB não utilizados nas rotas de serviço; CLS social dominado pela troca de fonte (0,1166), com contraste e labels insuficientes.
- **Correção candidata:** CSS Tailwind específico para as rotas de serviço; preload e ativação não bloqueante das fontes somente nessas rotas; WebMCP e recomendações de IA adiados; carrossel e simulador abaixo da dobra sob demanda; imagem social responsiva; labels e contraste corrigidos.
- **Preservação:** `src/styles.css`, `src/styles/pwe.css`, Header/Footer, Home R1, funil, preços, conteúdo comercial e SEO sem refatoração global.
- **Ajuste de escopo CI R5:** os quatro caminhos específicos novos/modificados de serviços não estavam na allowlist PWE, disparando quatro shards globais. Corrigida a classificação literal em Lighthouse e portfolio-gates (oito rotas/budgets intactos; qualquer caminho fora da allowlist continua no escopo geral). CSS crítico restrito às sete páginas por match filho, sem atingir as demais rotas via layout pai; incluído o layout `servicos.tsx` nas fontes Tailwind. Testes estáticos de escopo e preservação adicionados. CI do candidato permanece obrigatório.
- **Estado:** candidato enviado à branch da PR #585; CI, Lighthouse e regressão visual ainda precisam confirmar os resultados. Sem merge, deploy, DNS, Vercel ou ativação do Apps Script nesta etapa.

> **Autoridade vigente:** a ordem R3 de 01/12/2026 substitui as afirmações conflitantes do histórico abaixo. O conteúdo anterior é preservado como registro da execução da PR #579, não como estado operacional atual.

## R4 — go-live autorizado, checkpoint técnico (01/12/2026)

- **Continuidade:** `0WEB-PWE-FINAL-GO-LIVE-R4-20261201`. Quatro rodadas previstas: (1) reconciliação, (2) correção/CI, (3) backup privado, (4) release e homologação. Nenhuma etapa futura é presumida aprovada tecnicamente.
- **R1:** PR #585 preservada; `main` ratificada `fa3d61486d2c50af60a98d65e62a1b8088041175`, HEAD anterior `11798c8ef3e3f4319b545f24f8b220df0a364675` (2 à frente / 8 atrás). Reconciliação de dois pais, sem rebase/force-push. Único conflito: `docs/skills/CHANGELOG.md`, ambos os históricos mantidos. Nove arquivos da Home R1 incorporados sem modificar a versão da main, salvo a concatenação do changelog.
- **R2 — código:** diálogos PWE carregados sob demanda com estado preservado e restauração de foco; hero 480 ms, hover com motion-safe, progresso por transform e variante reduced-motion. A rota relacionada Gestão de Redes Sociais deixa de ocultar o hero antes da hidratação (LCP anterior 7.689 ms). Proteção de células Sheets contra interpretação de fórmulas; teste unitário em VM. Identidade, preço, oferta, links, destino, CSS global e demais páginas preservados.
- **R2 — evidência local:** Bun 1.4.0, lock congelado; 1.359 testes PASS, 0 falhas, 6 skips condicionais de infraestrutura/RLS; typecheck aprovado na primeira candidata. Build Vercel da base reconciliada e build Cloudflare da candidata experimental concluíram; verificação de privacidade pública passou. O experimento de deferir metadados do índice de blog não reduziu o entry compartilhado (aprox. 1,70 MB raw / 500 kB gzip) e foi revertido. CI do SHA final deve revalidar build, runtime, QA e todos os gates. Chromium local ausente/download 403 e preview Wrangler bloqueado por `uv_interface_addresses`; sem declarar E2E/Lighthouse local PASS.
- **Budgets:** oito rotas mobile mantidas. Performance >=0,90; SEO/A11y >=0,95; LCP <=2.500 ms; CLS <=0,10; TBT <=200 ms para todas, adicional <=150 ms exclusivamente para a landing. Cenário 390px reduced-motion/teclado incluído. O último Lighthouse oficial foi FAIL e não autoriza release; o candidate gate permanece obrigatório.
- **R3 — bloqueado operacionalmente:** planilha privada encontrada no Drive pelo nome exato, sem ler leads. Apps Script requer sessão autenticada do proprietário; acesso ao Lovable pelo conector retornou erro interno e navegador não concedeu acesso ao painel. Nenhum segredo, URL ou lead gravado; nenhum envio real de WhatsApp. Configuração e smoke real dependem dos acessos e gates.
- **R4 — pendente:** merge somente após gates verdes/revisão e confirmação fresh-main; sincronizar/publicar projeto Lovable existente, sem fila/Max, sem alteração DNS ou Vercel. Homologar host oficial, SEO, fluxo e backup/dedup/fail-open com fixtures de teste. Não declarar publicação por HTTP 200 antigo.

## R3 — reconciliação fresh-main (01/12/2026)

- **PR ativa:** #585 (Draft), branch `feat/pwe-r3-current-main-20261201`.
- **Base atual:** `bbd5cc867318137b07aa2ff61c1be354e6939090`; candidato inicial `71c0b391a15c6c861fc2bc7564895289d2866189`.
- **Reconciliação:** 37 arquivos reaplicados como delta único sobre a main atual; 1 commit à frente / 0 atrás. Preservadas as atualizações paralelas de `src/config/portfolio-admin-seed.json` (Dona Lucy) e `src/integrations/supabase/previewAuthStorage.ts` (storage bloqueado no preview).
- **PR #584:** substituída e será encerrada; sua branch antiga estava 2 commits atrás/divergida. Nenhum merge cego, rebase ou force-push.
- **Validação da branch anterior:** static/typecheck, 1.354 testes e Publication Gate passaram; build, hidratação, Lighthouse e regressão visual ainda estavam em execução e não são evidência final da nova branch.
- **Estado da PR #585:** gates obrigatórios devem ser executados no HEAD reconciliado. Sem merge ou publicação até todos ficarem verdes e documentados.
- **Publicação:** sem deploy manual, promoção Vercel, DNS ou ação Lovable. A configuração Vercel de Git deployment permanece desativada.

## R3 — reconciliação e governança (01/12/2026)

- **Código de continuidade:** 0WEB-PWE-RESOLUCAO-R3-20261201.
- **Branch reconciliada:** feat/pwe-r3-current-main-20261201, criada diretamente da main atual bbd5cc867318137b07aa2ff61c1be354e6939090; PR #585 Draft.
- **Estratégia:** FIX-FORWARD; PR #579 permanece integrada. Nenhum rollback.
- **Publicação:** nenhum deploy manual, promoção ou novo projeto Vercel foi solicitado. O merge da PR #581, porém, disparou automaticamente o deployment de produção já existente; não criar outro deployment nem promover manualmente. vercel.json mantém git.deploymentEnabled=false.
- **Vercel:** deployment automático do merge #581: dpl_EVmXrpk5FJa9398pdpBbtS7mTZQD, READY, commit 32df6148290c0acf1d7d69ae46833f386eaaf585. Aliases 0web.com.br e www.0web.com.br continuam anexados; DNS público segue apontando para Lovable (A 185.158.133.1). Nenhuma alteração DNS ou de projeto foi feita.
- **Domínio oficial:** verificação read-only de 01/12 via Google DoH + curl: apex e www resolvem para A 185.158.133.1 (TTL 3600); www responde 301 para o apex; apex responde HTTP/2 200 com canonical oficial. O browser exibiu a campanha. Isso confirma a rota e o host público atuais, mas não comprova a versão R2 nem o funcionamento do funil em produção. Nenhum DNS foi alterado.
- **Fila Lovable:** permanece pausada com 52 mensagens. Nenhuma mensagem enviada, reordenada ou removida; sincronização futura somente via Git.
- **WhatsApp:** +55 41 99745-2053 ratificado. O código lê SUPPORT_WHATSAPP_NUMBER exclusivamente do ambiente server-side; nenhum fallback hardcoded. UAZAPI_ALERT_NUMBER não foi adicionado porque não existe alerta interno neste fluxo.
- **Planilha privada:** aba Leads e cabeçalhos existentes foram lidos sem consultar dados pessoais. O esquema observado contém received_at, name, whatsapp, email, moment, plan, consent, consent_at, source, landing_page, utm_source, utm_medium, utm_campaign e utm_content. A linha de dados consultada estava vazia. O script acrescenta lead_id como chave técnica; a coluna source permanece vazia, sem inferência.
- **Apps Script:** Code.gs, manifesto e instruções foram versionados em apps-script/pwe-leads/. O deployment ainda não está ativo: depende de autorização no editor Apps Script e da criação do Web App pelo proprietário. Não foi inventada URL, credencial ou segredo.
- **Contrato da seção 9:** a ordem executiva consolidada ratifica o backup privado Google Sheets/Apps Script; não é necessária nova autorização de negócio. O contrato técnico usa os cabeçalhos existentes já verificados em leitura (received_at, name, whatsapp, email, moment, plan, consent, consent_at, source, landing_page, utm_source, utm_medium, utm_campaign e utm_content); o script acrescenta lead_id para idempotência e mantém source vazia.
- **Backup:** transporte HTTPS server-side, timeout de 2s por tentativa, no máximo um retry com o mesmo lead_id UUID e confirmação ok:true do mesmo ID. O fluxo é fail-open para WhatsApp e registra somente backup_pending sem PII/URL/segredo quando não configurado. As flags PRESENCA_WEB_FIELD_CONTRACT_CONFIRMED e PWE_FIELD_CONTRACT_CONFIRMED permanecem desativadas até o proprietário implantar o Web App e configurar URL/segredo nos ambientes privados; isso é uma etapa operacional, não nova aprovação de negócio.
- **Staging SEO:** SSR aplica X-Robots-Tag: noindex, nofollow em hosts não oficiais; canonical da campanha permanece https://0web.com.br/presenca-web-essencial. O domínio oficial não recebe noindex.
- **Datas:** referências ao fechamento de novembro foram normalizadas para 30/11/2026; a execução atual usa 01/12/2026.
- **Skills aplicadas:** 0web-skill-router, 0web-skill-discovery (catálogo local), 0web-experience-design-max, 0web-ui-quality-gates, layout/accessibility/responsive standards. Discovery externo não aplicável a correção pontual; nenhuma dependência/CLI instalada.

### Registro de desvios e ratificações

| ID | Desvio histórico | Ratificação R3 |
|---|---|---|
| D-01 | PR #579 foi integrada antes da confirmação final de host. | FIX-FORWARD ratificado; não reverter. |
| D-02 | Deployment Vercel READY e aliases foram tratados como possível publicação oficial. | READY não prova host oficial; Vercel congelada; sem deploy/promoção/projeto. |
| D-03 | Backup Sheets/Apps Script foi removido sob afirmação de que não era requisito. | Afirmação revogada; restaurar via Apps Script privado, sem inventar URL/credenciais. |
| D-04 | Número institucional ficou hardcoded no módulo server-only. | Substituído por SUPPORT_WHATSAPP_NUMBER do ambiente do host autorizado. |
| D-05 | Referência de data inválida no histórico. | Normalizada para 30/11/2026 ou 01/12/2026 conforme contexto. |
| D-06 | Fila Lovable continha 52 mensagens pendentes. | Mantida congelada; nenhuma ação sobre a fila. |
| D-07 | Histórico afirmava que a planilha temporária havia sido enviada à lixeira. | R3 confirmou a planilha privada existente, aba Leads; ela permanece preservada e sem dados de leads consultados. |

### Rodada 1 — gates e evidências

| Gate | Evidência no HEAD 6b2dfc8 | Estado |
|---|---|---|
| TypeScript/rotas | CI da PR #580 | PASS |
| Unitários | Telemetria, contato, backup e staging headers | PASS |
| Privacidade | Scan de bundle/segredos/PII | PASS |
| Build produção | Build CI, sem deploy | PASS |
| E2E SSR/hidratação | Workflow e2e-hydration | PASS |
| Modal mobile 375×667 e 390×844 | E2E do funil e preservação de dados | PASS |
| Lighthouse — 4 shards | Run 46581523686; LCP 5,65–6,15s; CLS 0,07 | FAIL — LCP acima de 2,5s |
| INP mobile | Event Timing 48ms/56ms em laboratório; não equivale a INP de campo | PASS — evidência de laboratório |
| Regressão visual | Artefato 15455695251 capturado; comparação ampla ainda não concluída | PARCIAL |
| Revisão focada | Revisão final do diff e dos novos links | PENDENTE |
| Apps Script real | Implantação e teste idempotente na planilha existente | Bloqueado por ação do proprietário |
| Host env | Configuração segura do endpoint e número institucional no host autorizado | Rodada 2 |

**Sem merge enquanto os gates obrigatórios do PR não estiverem verdes e documentados. Sem deploy nesta rodada.**

### Pendências do proprietário para a Rodada 2

1. Na implantação, conferir novamente a linha de cabeçalhos da aba Leads no editor do proprietário; o esquema foi previamente verificado em leitura e o script rejeita incompatibilidades.
2. Implantar o Apps Script seguindo apps-script/pwe-leads/README.md, autorizar a planilha e configurar somente a URL /exec e o segredo nos ambientes privados do host Lovable — nunca em mensagem ou Git.
3. Configurar no projeto Lovable existente SUPPORT_WHATSAPP_NUMBER=5541997452053 e, após o deploy Apps Script, PRESENCA_WEB_APPS_SCRIPT_URL e PRESENCA_WEB_APPS_SCRIPT_SECRET.
4. Aprovar a publicação no host Lovable existente. Nenhuma alteração DNS é presumida.
5. Fornecer confirmação escrita antes de qualquer migração para Cloudflare Workers ou alteração DNS.

---


- **Data:** 1º de dezembro de 2026
- **Repositório:** `hrq16000/zeroweb-2026`
- **PR:** #579 — merged
- **Merge commit:** `1c5a71cfef133f6cd7556a826df979bde45d5ddf`
- **Hotfix de build:** regeneração determinística do seed de admin no `prebuild`
- **Rota:** `/presenca-web-essencial`
- **Contato institucional:** +55 41 99745-2053
- **Status:** código integrado à `main`; deployment Vercel READY; domínio oficial Lovable ainda aguarda atualização da prévia e publicação.

## Entrega implementada

- Landing comercial própria, com preço e conteúdo derivados de `src/config/presenca-web-essencial.json`.
- Funil de três etapas com momento atual, plano, contato, consentimento e resumo.
- Captura de UTMs e mensagem contextualizada.
- Redirect server-side HTTP 303 para o WhatsApp institucional.
- Proteção anti-spam por honeypot e rate limit em memória.
- Metadados, canonical, JSON-LD, sitemap e imagem social.
- Rota legada e demais páginas do portal preservadas.

## Contato institucional

O número universal dos funis próprios da 0WEB é **+55 41 99745-2053** (`5541997452053`).

- `getOperationalContact()` retorna esse número diretamente em módulo server-only.
- `SUPPORT_WHATSAPP_NUMBER` e `UAZAPI_ALERT_NUMBER` foram removidas deste fluxo: eram nomes de variáveis consultadas por código legado, não requisitos de negócio.
- A regra institucional não altera o isolamento dos portfólios: destinos individuais continuam resolvidos pelo registry de `clientKey`.
- O resolvedor compartilhado também é utilizado pelo `whatsapp-redirect.server.ts`, portanto o contato institucional é aplicado aos fluxos próprios que usam esse mecanismo.

## Persistência e backup — registro histórico da PR #579 (substituído pela R3)

> O texto abaixo descreve a decisão temporária do merge #579 e foi revogado pela ratificação D-03 da ordem R3.

- No merge #579, o fluxo encaminhava dados e atribuição diretamente ao WhatsApp, sem persistência em Supabase ou Google Sheets.
- A afirmação de que backup não era requisito foi revogada; a R3 restaurou o backup privado Apps Script/Sheets, com transporte fail-open e idempotência por lead_id.
- O código Apps Script e a documentação foram reintroduzidos na PR R2; o deployment real permanece dependente da configuração privada do proprietário.

## CI e Git

- PR #579 integrada à `main` no commit `1c5a71cf`.
- No HEAD integrado: TypeScript/testes estáticos, build de produção, compatibilidade de runtime, E2E de hidratação e New Portfolio Publication Gate passaram.
- Lighthouse (4 shards) e regressão visual ampla continuavam em execução após o merge; não foram reportados como aprovados.
- O merge ocorreu após os gates de build e runtime aprovados.

## Recuperação do build Lovable

A aba do projeto Lovable confirmou que a sincronização GitHub → Lovable recebeu o merge #579, mas o build de preview falhou por um artefato derivado desatualizado:

`[portfolio-admin-seed] desatualizado. Rode: bun run build:portfolio-admin-seed`

Causa: `prebuild` chamava `build-portfolio-admin-seed.mjs --check`. O script só autorregenerava o seed em ambientes com `VERCEL=1` ou `CI=true`; o ambiente de build Lovable não fornecia essas variáveis.

Correção aplicada em hotfix:
- `prebuild` agora executa `node scripts/build-portfolio-admin-seed.mjs` em modo gerador, regenerando o artefato determinístico durante o build.
- `bun run validate:portfolio-admin-seed` continua disponível para validação estrita fora do build.
- Não altera dados de clientes, destinos de WhatsApp, banco, portfólios ou DNS.

## Host e publicação oficial

- Projeto Lovable 0WEB: `18313c7b-223e-4a34-8548-d2c238b6caf1`.
- O domínio `0web.com.br` continua apontando para Lovable via Cloudflare; A record observado: `185.158.133.1`.
- Projeto Vercel existente: `zeroweb-2026`, ID `prj_IiJJUu2Rr4vV20tWJ6WaZ7nlr6xv`.
- A configuração do domínio no Vercel aparece como `misconfigured`; o Vercel deployment isolado não atualiza o domínio oficial enquanto o DNS continuar no Lovable.
- Nenhuma alteração de DNS foi feita.
- O conector Lovable apresentou erro interno nas ações de API. O browser confirma a sincronização GitHub e o build failed acima; após o hotfix, é necessário confirmar build e acionar Publish no projeto existente.

## Deploy Vercel iniciado

- Deployment: `dpl_FjmeNLDQ6RFRP1aMRfNLq8P68LwP`
- SHA: `1c5a71cfef133f6cd7556a826df979bde45d5ddf`
- URL: `https://zeroweb-2026-l5m2fgwuj-msolus.vercel.app`
- Estado na última consulta: `BUILDING`
- Não inclui alias de `0web.com.br`; não declarar domínio oficial publicado por esse deployment.

## Próximos passos

1. Confirmar o hotfix de seed em `main` e a sincronização automática com Lovable.
2. Confirmar que o preview Lovable compila sem erro.
3. Publicar o projeto Lovable existente no domínio já conectado.
4. Verificar HTTP 200 em `https://0web.com.br/presenca-web-essencial`, canonical, metadados, layout mobile e CTA.
5. Testar o POST do funil e confirmar redirect 303 para `wa.me/5541997452053`.

**Não declarar a publicação oficial concluída até a verificação da rota no domínio público.**


## Fechamento da rodada — 1º de dezembro de 2026

- **Merge da campanha:** `1c5a71cfef133f6cd7556a826df979bde45d5ddf` (PR #579).
- **Hotfix do build host:** `f8ae12535b035efcbdfbd168c5321275d39fd880`. O `prebuild` agora regenera o seed derivado; a validação estrita permanece em `bun run validate:portfolio-admin-seed`.
- **Vercel:** deployment `dpl_FjmeNLDQ6RFRP1aMRfNLq8P68LwP` está `READY`, URL `https://zeroweb-2026-l5m2fgwuj-msolus.vercel.app`, construído do merge commit `1c5a71cf`. Aliases Vercel incluem `0web.com.br` e `www.0web.com.br`.
- **DNS:** apesar dos aliases, o A record público observado continua `185.158.133.1` (Lovable), enquanto a configuração de domínio na Vercel permanece `misconfigured: true`. Nenhum DNS foi alterado.
- **Lovable:** o browser do projeto mostra que o merge #579 e o hotfix foram recebidos como commits GitHub. O painel ainda exibia o build falho anterior e o botão `Atualizar prévia`; não há confirmação de build novo ou publicação após o hotfix. As ações API do conector Lovable falharam internamente nesta sessão.
- **Contato e backup:** `SUPPORT_WHATSAPP_NUMBER` server-only, sem fallback hardcoded; backup privado Sheets/Apps Script implementado em modo fail-open, mas ainda não ativado por falta de deployment/segredos do proprietário; sem persistência Supabase.

### Estado de entrega

**Código integrado e deployment Vercel READY.** A rota foi publicada na infraestrutura Vercel. **O domínio público 0web.com.br ainda não foi comprovadamente atualizado**, porque continua resolvendo para Lovable e o publish Lovable não pôde ser acionado/confirmado nesta sessão.

Próxima ação operacional única no projeto Lovable existente: clicar em **Atualizar prévia**, aguardar build bem-sucedido do hotfix `f8ae1253`, depois clicar em **Publicar**. Em seguida verificar `https://0web.com.br/presenca-web-essencial` e o redirect para `wa.me/5541997452053`. Não criar projeto, não mexer no DNS.


## Micro-rodada de navegação interna — 01/12/2026

### Diagnóstico
- A rota já existia e possuía canonical e BreadcrumbList JSON-LD, mas não tinha breadcrumb visual.
- A landing usa cabeçalho e rodapé próprios; o Header/Footer institucionais compartilhados permanecem congelados conforme AGENTS.md e não foram modificados.
- O menu institucional já leva a /servicos, mas a vitrine não destacava esta campanha.
- A landing tinha apenas um link contextual para Presença Digital; as páginas de serviços não tinham link recíproco para o pacote.

### Correções na branch R2
- Adicionado breadcrumb visual e hierarquia JSON-LD Início → Serviços → Presença Web Essencial.
- Navegação própria da campanha ganhou links para Serviços e Portfólio em desktop e mobile.
- A página /servicos ganhou um destaque para a campanha, acessível pelo item Serviços do menu institucional.
- A landing agora conecta-se a Criação de Sites, Landing Pages, SEO, Marketing Digital, Gestão de Redes Sociais, Automação com IA e Presença Digital.
- As páginas de serviços relevantes receberam um link recíproco para Presença Web Essencial.
- O rodapé próprio da campanha ganhou links para Serviços e Portfólio.

### Estado de publicação
- Alterações ficam na branch feat/presenca-web-essencial-r2 e na PR #580; ainda não estão na main nem foram publicadas no host oficial.
- Header/Footer globais, DNS, Vercel, projeto Lovable e fila de 52 mensagens permanecem intocados.
- Nenhum deploy, promoção, merge ou alteração de DNS foi executado.
- O merge continua bloqueado pelo gate Lighthouse e pela regressão visual ampla pendente.

## Checkpoint de conciliação R1 — 01/12/2026 06:42 UTC

### Git e conflitos
- PR #579 permanece integrada; nenhum rollback.
- PR #580 continua aberta na branch `feat/presenca-web-essencial-r2`, HEAD `388d88d673a220b982e6aa6de1450b48cf10f65c`. Nenhum merge, deploy, promoção ou alteração DNS foi executado.
- A classificação Lighthouse agora reconhece também `src/routes/servicos.$slug.tsx` (padrão literal) e `src/routes/servicos.index.tsx`; o run 46591749664 confirmou `PWE_ONLY=true`, quatro shards e somente `/presenca-web-essencial`.
- Documentação-only changes deixam de iniciar os quatro shards Lighthouse.
- PR #581 continua aberta e não deve ser integrada como está: modifica Header/Footer institucionais congelados. Comentário de governança registrado em https://github.com/hrq16000/zeroweb-2026/pull/581#issuecomment-7303003623. A rota pode ser descoberta sem alterar esses componentes: menu existente **Serviços** → página `/servicos` → card da campanha, além de links contextuais nas páginas de serviço.

### Descoberta e navegação
- URL direta: https://0web.com.br/presenca-web-essencial
- A evidência read-only anterior deste documento registra DNS do apex em `185.158.133.1`, `www` redirecionando para o apex e HTTP 200 para a rota. A campanha está no host atual; não é uma publicação Vercel.
- A PR #580 adiciona o card em `/servicos`, CTA recíproco nas páginas de serviço, navegação própria da campanha e breadcrumb visual **Início → Serviços → Presença Web Essencial**, além de BreadcrumbList. Esses links ainda não estão na produção porque a PR não foi integrada.
- Não há item direto “Presença Web Essencial” no Header global. Não foi autorizada exceção específica à regra de congelamento de Header/Footer.

### Gates — evidência disponível
| Gate | Resultado | Evidência |
|---|---|---|
| Build de produção + privacy/meta/boundaries | PASS | run 46591749690, commit de CI 1401e28 |
| SSR/hidratação | PASS | run 46591749759 |
| E2E modal mobile 375×667 e 390×844 | PASS | ambos os viewports; barra fixa, consentimento alcançável, voltar/editar preserva nome/WhatsApp/e-mail/consentimento/UUID e UTMs |
| Event Timing mobile (proxy INP) | PASS | máximo 56 ms nos dois viewports |
| Evidência visual da campanha | CAPTURADA | artifact 15459438127; screenshots da rota e modal nos dois viewports |
| CLS | PASS | 0,07 nos quatro shards Lighthouse |
| LCP | FAIL | 2.480,84–2.719,51 ms; três dos quatro shards acima de 2.500 ms |
| TBT adicional do Lighthouse | FAIL | 215,27–457,31 ms; limite configurado 200 ms |
| Lighthouse global | NÃO EXECUTADO | quatro shards foram direcionados somente à campanha; não usar resultados de portfólios não relacionados como gate desta PR |
| Apps Script deploy / smoke real Sheets | PENDENTE | requer ação na conta proprietária; nenhum lead real ou de teste foi gravado |

- O Lighthouse da campanha usa throttling mobile DevTools com os limites numéricos preservados (LCP 2.500 ms, CLS 0,10, TBT 200 ms). O logo não-LCP passou a `fetchPriority="low"`; isso não foi suficiente para aprovar LCP/TBT.
- A medição de Event Timing do E2E não substitui RUM de INP em produção; é a evidência lab disponível para o gate solicitado.

### Google Sheets e segurança
- A aba privada `Leads` foi consultada somente na linha de cabeçalhos; nenhuma linha com lead foi lida.
- Cabeçalhos existentes confirmados: `received_at, name, whatsapp, email, moment, plan, consent, consent_at, source, landing_page, utm_source, utm_medium, utm_campaign, utm_content`. O Apps Script acrescenta `lead_id` para idempotência; a coluna legada `source` permanece vazia.
- README versionado em `apps-script/pwe-leads/README.md` contém o passo a passo do proprietário. A ordem R3 ratifica a autorização original; não é solicitada nova autorização.
- Commit `388d88d` endurece o Apps Script: autenticação e validação do payload antes de adquirir o lock; validação dos cabeçalhos antes de acrescentar `lead_id`; liberação do lock em `finally`. Revisão estática confirmou a ordem, mas esse commit foi criado após o último run de CI identificado; não declarar CI verde no HEAD atual.
- Nenhuma URL /exec, segredo, ID de planilha ou credencial foi inventado ou versionado. A implantação real depende do proprietário: Script Properties, autorização de acesso, Web App como “Minha conta / Qualquer pessoa” com segredo compartilhado, e configuração server-side no host oficial.
- `SUPPORT_WHATSAPP_NUMBER` permanece obrigatório via ambiente do host autorizado (`5541997452053`); não há fallback hardcoded.

### Hospedagem
- `vercel.json` já desativa deployments Git (`git.deploymentEnabled=false`). Nenhum deployment ou promoção Vercel foi criado.
- O projeto Vercel ainda lista os aliases `0web.com.br` e `www.0web.com.br`, embora a evidência DNS registrada indique que o tráfego oficial não aponta para Vercel. O conector disponível permite listar domínios, mas não expõe ação de remoção; nenhum workaround ou alteração de domínio foi tentado.
- Nenhuma alteração DNS, projeto Vercel ou fila Lovable (52 mensagens) foi realizada.

### Decisão de encerramento
- **R1 NÃO HOMOLOGADA:** o gate LCP/TBT falha e o último commit Apps Script ainda não tem CI associado.
- **Não integrar PR #580, não iniciar Rodada 2 e não publicar** até resolver a performance e validar o HEAD atual.
- A próxima correção necessária é uma intervenção focada no custo de renderização inicial (bundle compartilhado/CSS crítico), que é mais ampla que a correção de prioridade do logo. Não reduzir thresholds nem mascarar o resultado; aguardar autorização específica antes de ampliar o escopo.


## Checkpoint de reconciliação e performance — 01/12/2026

- Main ratificada: `32df6148290c0acf1d7d69ae46833f386eaaf585`; PR #581 integrada.
- PR antiga #580 preservada, mas não deve ser integrada: a branch estava divergente da main e sem CI no HEAD mais recente.
- A PR draft #583 foi encerrada como substituída; a PR #584 também foi substituída após a main avançar em paralelo. A PR #585 reaplica o delta necessário sobre a main atual, sem sobrescrever os commits paralelos.
- A nova rodada isola o CSS da campanha, move providers globais para chunk sob demanda e mantém os budgets Lighthouse originais. O Lighthouse local audita SEO indexável apenas com opt-in loopback; preview/staging continuam noindex.
- Primeiro CI da PR #583: typecheck encontrou uma comparação de literal de rota no `head()` raiz; correção restrita aplicada no commit seguinte. Build dev/prod, runtime, Lighthouse e E2E seguem em execução; não integrar antes do resultado final.
- O LHR anterior apontou noindex local como causa do SEO 0,69, não falha dos metadados públicos. A exceção é restrita a 127.0.0.1/localhost e nunca a domínios preview.
- Nenhum deployment manual, promoção, alteração DNS ou sincronização Lovable foi executado nesta etapa.


### Ajuste final do escopo de homologação — 01/12/2026

- As PRs #583 e #584 foram substituídas; a branch candidata atual é `feat/pwe-r3-current-main-20261201`, baseada diretamente na main bbd5cc8. O escopo CI proporcional ao diff foi preservado.
- Lighthouse PWE: 8 rotas (landing + hub + 6 serviços contextuais), 1 shard, 1 execução mobile por rota, budgets originais intactos.
- Portfolio gates: pop-ups/funis individuais de portfólios são pulados; regressão visual compara Home e índice de portfólio, que cobrem o shell global.
- E2E dedicado da campanha cobre 375×667, 390×844, 768×1024 e 1440×900, incluindo abertura/fechamento do funil, CTA, overflow e interação.
- Acessibilidade, indexabilidade, build, typecheck, runtime compatibility e validação do endpoint continuam ativos. Não executar suíte visual de todos os portfólios para esta alteração.


## R5 — correção dirigida após Lighthouse do HEAD dc25291 (01/12/2026)

### Evidência do CI
- Run Lighthouse: [46714327675](https://github.com/hrq16000/zeroweb-2026/actions/runs/46714327675), artifact `15522299809`.
- Os outros quatro workflows do SHA `dc25291d6a6c665263368bdbce5ee697e10ed645` passaram; somente o Lighthouse reprovou.
- Presença Web Essencial: Performance 0,93; SEO 1,00; acessibilidade 0,96; LCP 2.001 ms; TBT 219,47 ms (meta adicional da campanha: 150 ms); CLS 0,069.
- Sete páginas de serviço: LCP entre 2.814 e 3.128 ms; performance entre 0,81 e 0,90. Gestão de Redes Sociais: CLS 0,174.
- O CSS de serviços gerado tinha 65.204 bytes e era render-blocking (economia estimada 1.473–1.783 ms); a folha Google Fonts era render-blocking na landing (1.405 ms). O escopo Tailwind incluía todo `components/site`, embora as rotas usem apenas um subconjunto.
- O relatório de CLS identificou a imagem hero da página Gestão de Redes Sociais como elemento deslocado; ela estava com `loading=lazy`.
- O guard global de hidratação fazia leitura de `document.body.innerText` após cinco segundos, operação que força cálculo de layout em páginas extensas. A substituição por uma varredura de nós de texto sem layout é uma correção de baixo risco; não altera a regra de recuperação.

### Correções na mesma PR #585
- Fontes continuam sendo as mesmas, mas a folha externa passa a ser ativada após o evento `load`; fontes também são pré-carregadas na landing. O teste protege contra promoção prematura de um stylesheet ainda em carregamento.
- Tailwind passa a escanear somente os componentes efetivamente usados pelas rotas de serviços, preservando as fontes de funil e UI.
- Imagem hero de Gestão de Redes Sociais volta a ser eager/high-priority e mantém dimensões intrínsecas.
- Guard de hidratação troca `innerText` por `TreeWalker`, ignorando scripts, estilos e conteúdo explicitamente oculto.
- Budgets Lighthouse, URLs, identidade, preços, imagens, Home R1 e conteúdo da landing permanecem inalterados.

**Estado:** correções registradas no novo HEAD; build, E2E, regressão e Lighthouse desse SHA ainda precisam passar. Sem merge, deployment, publicação ou alteração DNS nesta rodada.

## R5 — cobertura de homologação mista (01/12/2026)

- O workflow do HEAD `46828bb` classificou o diff como global devido ao guard de hidratação compartilhado. O escopo global desktop não inclui todas as oito rotas e não aplica a meta mobile/TBT 150 ms da campanha.
- Correção exclusiva de CI: diffs mistos que incluem a campanha mantêm os quatro shards globais e ganham um shard adicional exclusivamente PWE, com as oito URLs mobile, a exceção indexável local já existente e todos os budgets originais. Diffs exclusivos PWE continuam com um único shard; outros escopos permanecem inalterados.
- Sem alteração de código da landing, Home R1, conteúdo, design, fluxo, hospedagem ou segredos. A aprovação explícita do proprietário para integrar/publicar foi registrada nesta rodada, condicionada aos gates e à homologação real; o Apps Script continua sem conexão autenticada e o conector Lovable retorna erro interno. Não houve merge nem publicação.

## R6 — controle final executivo — 03/12/2026

**Continuidade:** `0WEB-PWE-CONTROLE-FINAL` · PR #585 (mantida em draft). A instrução atual exige aprovação antes de integrar a PR em main. Sem PR substituta, merge da PR, deploy manual, DNS, ambiente Vercel ou fila Lovable.

### Última evidência remota anterior à R6

HEAD `03c8955a112885877f9cc0d758a1b6e3c03f9a9c`:

| Gate | Evidência | Estado |
|---|---|---|
| Build | [46727377553](https://github.com/hrq16000/zeroweb-2026/actions/runs/46727377553) | PASS |
| SSR/hidratação/E2E | [46727378431](https://github.com/hrq16000/zeroweb-2026/actions/runs/46727378431) | PASS |
| Publication gate técnico | [46727377745](https://github.com/hrq16000/zeroweb-2026/actions/runs/46727377745) | PASS (não comprova publicação) |
| Portfolio gates | [46727377527](https://github.com/hrq16000/zeroweb-2026/actions/runs/46727377527) | FAIL na comparação visual ampla (31 diferenças); demais etapas concluídas |
| Lighthouse | [46727377441](https://github.com/hrq16000/zeroweb-2026/actions/runs/46727377441) | FAIL: seis de oito URLs mobile passaram; faltam CLS social e TBT PWE; desktop global também falhou |

A antiga aprovação da landing (0,96 performance; 1 SEO; 0,96 a11y; LCP 1.715 ms; TBT 138 ms; CLS 0,07) permanece registrada e não foi refeita como intervenção visual. No run mais recente, PWE registrou 0,93/1/0,96; LCP 2.033 ms, TBT 196,93 ms (limite específico 150), CLS 0,07. Não declarar PASS atual. Gestão de Redes Sociais: 0,90/1/0,96; LCP 1.965 ms; TBT 64,37 ms; CLS 0,1744. As seis demais URLs atingiram os budgets.

### Correção focal e reconciliação

- O [LHR social da R5](https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1796153923520-47778.report.html) atribui CLS 0,1744 à imagem hero já dimensionada/eager. A filmstrip mostra CTAs em duas linhas antes da fonte carregar e em uma depois; a R6 fixa a grade mobile de duas colunas, reduzindo o padding lateral somente em mobile e mantendo os dois destinos, ícones e estilos. O teste de contrato cobre essa reserva.
- Integração da main `a2828ad56fd6a5d4857c833f6110e9f3305c4b48` (64 commits paralelos) **na branch da PR**, seguida de `e268876c110f17f1630f52738af45f3c34cd662d` (JK). Dois conflitos resolvidos: changelog mantém ambos os históricos e rota de portfólio mantém a decisão mais recente da main, Dona Garimpeira em revisão/noindex, sem autorização comercial ou funil verificado, com imports adiados existentes na #585. Não houve alteração na Home R1, PWE ou CSS institucional por esta R6.
- O arquivo de guard de hidratação já modificado na R5 é reconhecido pela allowlist exata da campanha; corrigida a separação de linhas do classificador de portfolio-gates. O escopo PWE mantém as oito URLs mobile, os mesmos budgets, build, unitários, privacidade, E2E SSR/hidratação e canários visuais Home/índice do portfólio. Caminhos fora da allowlist continuam acionando o gate geral e a regra mista. Não atualizar screenshots automaticamente nem ocultar falhas.
- Validação local inicial: 59 testes dirigidos PASS, zero falhas, incluindo escopo, CSS e contratos de não publicação da Dona Garimpeira. Build e typecheck locais interrompidos pelo ambiente (processo morto/SIGKILL; build exit 137), sem diagnóstico de erro de compilação; **não são PASS**. A confirmação de CI verde no novo HEAD é pendente, depende de runner GitHub. O resultado de CLS deve ser comprovado em execução real, não inferido do ajuste de código. O TBT PWE será medido pelo gate das oito rotas, sem reotimizar a landing aprovada nesta micro-rodada.

### Domínio oficial — leitura, 03/12/2026 02:33 BRT

- `curl -L https://0web.com.br/presenca-web-essencial`: HTTP 200, HTML com 66.239 caracteres, canonical e OG URL oficiais, robots `index,follow,max-image-preview:large`, BreadcrumbList presente, identificação de deployment pelo header (não equivale ao SHA Git).
- `curl -L https://0web.com.br/servicos`: HTTP 200, um link HTML direto para `/presenca-web-essencial`. Caminho oficial **Serviços → Presença Web Essencial** confirmado sem inserir item no Header congelado. Não se afirma que todas as páginas de serviço já possuem links recíprocos na versão servida.
- A rota anterior está pública; **a R6 não está comprovadamente publicada**. A resolução DNS por `getaddrinfo` local falhou, e o browser remoto expirou; o HTTP 200 por meio do acesso disponível é a evidência verificável. Nenhuma ação de hospedagem ou DNS foi feita.

### Configuração autenticada do backup (proprietário)

Seguir [apps-script/pwe-leads/README.md](../apps-script/pwe-leads/README.md) com a planilha privada existente **0WEB — Leads | Presença Web Essencial**, sem compartilhar URL/segredos nem ler leads reais. A aba Leads deve conter os 14 cabeçalhos ratificados anteriormente; `lead_id` será acrescentado pelo script e `source` fica vazio. Em Google Sheets → Extensões → Apps Script, copiar `Code.gs` e `appsscript.json`; configurar Script Properties `PWE_SPREADSHEET_ID`, `PWE_SHARED_SECRET` (32 bytes aleatórios no mínimo) e `PWE_FIELD_CONTRACT_CONFIRMED=yes`; executar `authorizeSpreadsheetAccess()` e autorizar com a conta proprietária. Implantar Web App como Minha conta, acesso Qualquer pessoa com autenticação do segredo compartilhado, copiar a URL HTTPS `/exec`. Após autorização de go-live, configurar **somente no ambiente server-side do host oficial existente** `PRESENCA_WEB_APPS_SCRIPT_URL`, `PRESENCA_WEB_APPS_SCRIPT_SECRET`, `PRESENCA_WEB_FIELD_CONTRACT_CONFIRMED=yes` e `SUPPORT_WHATSAPP_NUMBER=5541997452053`. Não configurar Vercel, não publicar segredos, não criar planilha substituta. Se houver bloqueio de acesso, proprietário decide expressamente WhatsApp-only ou aguardar; sem decisão não publicar o candidato.

### Homologação real — três cenários preparados (todos pendentes)

| Cenário | Procedimento / evidência mínima | Aceite obrigatório |
|---|---|---|
| 1 — Fluxo saudável | Em 375×667 e 390×844, preencher três etapas com dados sintéticos identificados como TESTE e UTMs de QA; voltar e editar, confirmar consentimento, submeter um UUID novo. Conferir 303, mensagem contextualizada, linha privada com mesmo lead_id e os campos autorizados. Só enviar WhatsApp de teste com o proprietário coordenando a recepção. | Dados preservados; uma linha, confirmação autenticada do mesmo ID, WhatsApp correto e UTMs. |
| 2 — Retry/idempotência | Repetir o mesmo payload/UUID de teste pelo endpoint autenticado em ambiente autorizado; simular resposta ambígua somente em execução isolada, sem interromper leads reais. | Mesmo lead_id; máximo uma linha, resposta de sucesso idempotente e 303; sem duplicar dados. |
| 3 — Falha de backup | Simular timeout ou segredo inválido somente no ambiente de teste; não desativar o backup de produção. Medir handoff, conferir log sem PII e estado não confirmado. | Duas tentativas de até 2s, 303 ao WhatsApp sem bloqueio permanente, `backup_pending`; não declarar gravação, não fingir fila durável. |

Após evidência, expurgar **somente** os registros sintéticos TESTE, com proprietário, e anotar hora/resultado sem PII/segredos no documento. Smoke final inclui exit-intent 1×/24h, sitemap, canonical, OG, navegação e confirmação do SHA efetivamente servido. Nenhum lead real foi criado ou enviado nesta R6.

### Gates restantes antes do fechamento

1. CI do HEAD reconciliado, inclusive Lighthouse mobile e visual afetado (sem auditoria geral e sem PASS fabricado); confirmar diff sem regressão e submeter à aprovação.
2. Ativação autenticada Sheets/Apps Script e variáveis do host existente; registrar somente a confirmação, não os valores secretos.
3. Aprovação explícita para integrar a #585 e publicar via sincronização Git no host autorizado, jamais deployment manual/DNS; executar a homologação real coordenada dos três cenários e registrar evidência.
4. Verificar diretamente a versão publicada no domínio oficial e o smoke/homologação, expurgar registros TESTE e fechar a campanha com tabela de gates e evidências.

Estado: **em andamento; não encerrado**. A existência da URL pública e os PASS de outro SHA não autorizam merge ou go-live deste candidato.
