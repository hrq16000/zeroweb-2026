# 0WEB — Presença Web Essencial
## Registro de execução e publicação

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
