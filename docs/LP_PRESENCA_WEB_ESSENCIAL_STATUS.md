# 0WEB — Presença Web Essencial
## Registro de execução e publicação

> **Autoridade vigente:** a ordem R3 de 01/12/2026 substitui as afirmações conflitantes do histórico abaixo. O conteúdo anterior é preservado como registro da execução da PR #579, não como estado operacional atual.

## R3 — reconciliação e governança (01/12/2026)

- **Código de continuidade:** 0WEB-PWE-RESOLUCAO-R3-20261201.
- **Branch:** feat/presenca-web-essencial-r2, criada a partir da main 3e789f185bb8c97c4a09c877ad0a9a68d5ec2483.
- **Estratégia:** FIX-FORWARD; PR #579 permanece integrada. Nenhum rollback.
- **Publicação:** nenhum deploy, promoção ou novo projeto Vercel nesta rodada. A configuração versionada vercel.json já contém git.deploymentEnabled=false; auto-deploy Git está desativado. Não alterar essa configuração.
- **Vercel:** projeto existente continua com aliases 0web.com.br e www.0web.com.br anexados. A remoção não foi executada nesta sessão; não houve deploy, promoção ou alteração de projeto.
- **Domínio oficial:** verificação read-only de 01/12 via Google DoH + curl: apex e www resolvem para A 185.158.133.1 (TTL 3600); www responde 301 para o apex; apex responde HTTP/2 200 com canonical oficial. O browser exibiu a campanha. Isso confirma a rota e o host público atuais, mas não comprova a versão R2 nem o funcionamento do funil em produção. Nenhum DNS foi alterado.
- **Fila Lovable:** permanece pausada com 52 mensagens. Nenhuma mensagem enviada, reordenada ou removida; sincronização futura somente via Git.
- **WhatsApp:** +55 41 99745-2053 ratificado. O código lê SUPPORT_WHATSAPP_NUMBER exclusivamente do ambiente server-side; nenhum fallback hardcoded. UAZAPI_ALERT_NUMBER não foi adicionado porque não existe alerta interno neste fluxo.
- **Planilha privada:** aba Leads e cabeçalhos existentes foram lidos sem consultar dados pessoais. O esquema observado contém received_at, name, whatsapp, email, moment, plan, consent, consent_at, source, landing_page, utm_source, utm_medium, utm_campaign e utm_content. A linha de dados consultada estava vazia. O script acrescenta lead_id como chave técnica; a coluna source permanece vazia, sem inferência.
- **Apps Script:** Code.gs, manifesto e instruções foram versionados em apps-script/pwe-leads/. O deployment ainda não está ativo: depende de autorização no editor Apps Script e da criação do Web App pelo proprietário. Não foi inventada URL, credencial ou segredo.
- **Contrato da seção 9:** o texto literal da seção 9 original não foi recuperado nos documentos/conversas disponíveis. O script usa o esquema já existente na planilha e não o adendo posterior marcado como pendente. Confirmar a equivalência com a seção 9 antes de ativar o Web App.
- **Backup:** o endpoint faz até duas tentativas de 2s, reutilizando o mesmo lead_id UUID; aceita somente confirmação ok:true com o mesmo ID. Antes de enviar qualquer dado ao Apps Script, exige PRESENCA_WEB_FIELD_CONTRACT_CONFIRMED=yes no host; o script também exige PWE_FIELD_CONTRACT_CONFIRMED=yes em Script Properties. Como a seção 9 original não foi recuperada, ambos permanecem desativados. Sem URL/segredo/confirmação, registra backup_pending em log técnico sem PII/URL/segredo e não simula persistência nem fila durável. A conversão segue fail-open para o WhatsApp quando o número institucional estiver configurado.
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

1. Confirmar que os cabeçalhos existentes da aba Leads correspondem à allowlist da seção 9 original.
2. Implantar o Apps Script seguindo apps-script/pwe-leads/README.md, autorizar a planilha e fornecer somente a URL /exec por configuração segura do host — nunca em mensagem ou Git.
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

## Persistência e backup

**Não existe requisito de backup para esta campanha.**

- Não grava lead em Supabase.
- Não depende de variáveis Vercel para o WhatsApp institucional.
- Não depende de Google Sheets ou Apps Script.
- O envio encaminha dados e atribuição diretamente ao WhatsApp institucional.
- O endpoint não bloqueia a conversão por falta de planilha ou serviço externo.

O código Apps Script e a documentação de planilha foram removidos da campanha. A planilha temporária criada durante a investigação foi enviada à lixeira; não contém leads.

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
- **Contato e backup:** contato institucional +55 41 99745-2053 no resolvedor server-only; sem variáveis `SUPPORT_WHATSAPP_NUMBER`/`UAZAPI_ALERT_NUMBER`; sem backup, Sheets, Apps Script ou Supabase para a campanha.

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

---

## Checkpoint executivo R3 — 01/12/2026

**Branch:** `feat/presenca-web-essencial-r2`  
**HEAD no início deste checkpoint:** `efe470e20e543db4a20e8e96c8c69818c7768365`  
**PR de execução:** [#580](https://github.com/hrq16000/zeroweb-2026/pull/580)  
**Main observado:** `32df6148290c0acf1d7d69ae46833f386eaaf585`

### 1. Reconciliação com a navegação institucional

- PR #581 foi integrada à `main` em `32df6148290c0acf1d7d69ae46833f386eaaf585`.
- O Header desktop/mobile, Home, Footer e mapa humano do site já contêm links para `/presenca-web-essencial`.
- A rota da campanha também contém breadcrumb visual e JSON-LD BreadcrumbList, além de links contextuais para `/servicos` e páginas de serviço.
- A antiga nota de que a PR #581 deveria permanecer sem merge foi corrigida no comentário da própria PR; a solicitação explícita do proprietário autorizou a inclusão aditiva da navegação.
- O escopo do Lighthouse foi reconciliado com as mudanças de navegação da main: o workflow e `.lighthouserc.cjs` preservam simultaneamente o gate `navigation` e o gate móvel `pwe`. O classificador PWE também ignora documentação isolada, sem ignorar mudanças de código.

### 2. Estado observado no domínio público

- A página direta `https://0web.com.br/presenca-web-essencial` carregou na inspeção do navegador, mas apresentou a versão visual anterior: não foi observado breadcrumb visual nem os novos pontos de entrada do menu.
- O Lovable ainda exibe preview desatualizado e build malsucedido. As 52 mensagens continuam congeladas; nenhuma foi reativada e nenhum botão de publicação foi acionado.
- O projeto Vercel permanece congelado. O projeto ainda lista os domínios oficiais e um deployment READY, mas isso não comprova que o DNS atual esteja apontando para esse deployment.
- **DNS:** a verificação exigida por `dig/curl` ainda não foi comprovada nesta rodada. Não alterar DNS, aliases ou deployments. A última observação histórica de DNS não deve ser tratada como prova atual.
- Resultado: a rota existe no código e o caminho institucional foi integrado à main, mas a publicação efetiva da versão atual no domínio oficial permanece NÃO COMPROVADA.

### 3. Execução funcional da Rodada 1

- Modal limitado à viewport, rolagem interna e ações fixas: implementado na PR #580.
- Estado do formulário preservado no retorno/avanço: implementado e coberto pelo E2E.
- Telemetria atualiza o caminho antes da regra de ignore da campanha: implementado e coberto por teste unitário.
- Staging: `X-Robots-Tag: noindex,nofollow` via SSR; canonical continua apontando para a URL oficial.
- WhatsApp: `SUPPORT_WHATSAPP_NUMBER` lido no servidor por configuração de ambiente; sem número institucional hardcoded no bundle público.
- Backup: Apps Script versionado em `apps-script/pwe-leads/`; planilha privada existente localizada e cabeçalhos da aba `Leads` confirmados em leitura somente. O script usa `lead_id` UUID, deduplicação e LockService. Endpoint faz tentativa inicial + um retry, com timeout por tentativa e fallback para WhatsApp; sem fila persistente fictícia.
- O Apps Script ainda NÃO está implantado na conta proprietária. Permanecem necessários os Script Properties e a implantação como Web App descritos em `apps-script/pwe-leads/README.md`. Nenhuma credencial foi inventada ou gravada no Git.
- A autorização de restauração do backup contida na Ordem R3 prevalece sobre a anotação histórica anterior de que backup Sheets não era requisito. Registrar essa ratificação; não reverter a PR #579 nem o hotfix.

### 4. Gates — evidências e limites

| Gate | Evidência mais recente disponível | Estado |
|---|---|---|
| TypeScript/build/runtime | Build e runtime compatíveis no run `46591749690`, HEAD `1401e28` | PASS naquele HEAD |
| Hidratação SSR | Run `46591749759` | PASS naquele HEAD |
| E2E mobile 375×667 | Run `46591749759`; modal, scroll, ações, dados, UUID, UTMs e canonical/noindex | PASS naquele HEAD |
| E2E mobile 390×844 | Mesmo run; Event Timing máximo 56 ms | PASS naquele HEAD |
| Lighthouse mobile | Run `46591749664`, quatro shards | FAIL |
| Acessibilidade | Score 0,96 nos shards observados | PASS |
| CLS | 0,07 nos quatro shards observados | PASS |
| LCP | 2.480–2.720 ms; meta ≤2.500 ms | FAIL em três medições |
| TBT | 215–457 ms; meta ≤200 ms | FAIL nos quatro shards |
| INP lab | Event Timing Playwright ≤56 ms | PASS naquele HEAD |
| Revisão de diff/mergeabilidade | PR #580 permanece aberta; GitHub ainda informa `mergeable=false` | PENDENTE |
| Apps Script/Sheets real | Sem implantação/lead de teste confirmado | PENDENTE |
| DNS + domínio oficial | Sem evidência atual de `dig/curl` e sem smoke test de produção | PENDENTE |

**Diagnóstico Lighthouse:** o LCP continua dominado por atraso de renderização. No shard 0, FCP/LCP foram 2.700 ms, TBT 299 ms e CLS 0,07; o main thread somou aproximadamente 2,1 s, com cerca de 618 ms de avaliação de scripts. O bundle de entrada observado no relatório tinha aproximadamente 1,94 MB descomprimido / 557 KB transferidos, com cerca de 225 KB de JavaScript não utilizado. CSS global (74,5 KB transferidos) e a folha externa do Google Fonts também aparecem como recursos bloqueantes. O chunk específico da campanha era aproximadamente 47 KB descomprimido / 11,7 KB transferidos.

### 5. Micro-rodada de otimização e sincronização Git

- A prioridade de carregamento do logo foi reduzida para `fetchPriority="low"`, pois não é o elemento LCP.
- A rota da campanha deixou de importar o runtime `motion/react`; menu, hero, preview e revelações usam CSS/scroll-driven animation, preservando `prefers-reduced-motion`.
- A branch recebeu as regras de navegação da main nos arquivos de Lighthouse, mantendo os gates PWE e navigation separados.
- O último CI verde citado acima corresponde ao HEAD `1401e28c89f3dba4221dd121cc6b8f80ee3ceeee`. Os commits posteriores desta branch não têm execução de CI associada visível nesta consulta. Portanto, as alterações mais recentes ainda NÃO estão homologadas.
- Comparação atual: branch divergente da main; 20 commits à frente e 9 atrás no momento da consulta. O GitHub ainda reporta `mergeable=false`; não fazer merge nem forçar atualização enquanto esse estado não for resolvido e os gates não estiverem verdes.

### 6. Registro de desvios e ratificações

1. **PR #579:** manter o merge e o hotfix; nenhum rollback.
2. **Backup Sheets:** Ordem R3 ratifica a autorização original de restauração, substituindo a anotação histórica anterior que dispensava backup.
3. **Navegação:** PR #581 integrada à main; a solicitação do proprietário de inserir a campanha no menu e interligar os serviços constitui autorização aditiva, preservando o restante do Header/Footer.
4. **Datas:** usar exclusivamente `30/11/2026` ou `01/12/2026`; não reutilizar `31/11/2026`.
5. **Host:** nenhum deploy, promoção, mudança de DNS, remoção de alias ou publicação Lovable foi executado nesta Rodada 1.

### 7. Pendências e próxima ação

1. Resolver a divergência/mergeabilidade da PR #580 e obter CI no HEAD atual; não integrar antes disso.
2. Tratar o custo do bundle compartilhado/critical path. A evidência mostra que a maior parte do atraso não está isolada na rota PWE. Uma correção estrutural exige uma micro-rodada delimitada de code-splitting dos módulos compartilhados (Supabase/admin seed, blog e catálogo/portfólio) e validação de regressão das rotas afetadas; não afrouxar thresholds.
3. Proprietário implantar o Apps Script na conta Google autorizada, configurar Script Properties e fornecer o endpoint Web App para configurar os envs do host autorizado.
4. Fazer a verificação DNS read-only com `dig/curl`; sem alteração de DNS.
5. Somente depois de todos os gates verdes e das confirmações da seção 4 da Ordem R3, iniciar a Rodada 2 de publicação.

**Status executivo:** Rodada 1 em andamento, funcionalmente avançada, mas NÃO concluída. Não mergear, não publicar e não iniciar Rodada 2 ainda.
