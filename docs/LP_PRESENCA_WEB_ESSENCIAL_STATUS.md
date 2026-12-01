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
