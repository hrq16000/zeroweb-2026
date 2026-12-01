# 0WEB — Presença Web Essencial
## Registro de execução e publicação

- **Data:** 1º de dezembro de 2026
- **Repositório:** `hrq16000/zeroweb-2026`
- **Branch:** `feat/presenca-web-essencial-r1`
- **PR:** #579
- **Rota:** `/presenca-web-essencial`
- **Contato institucional:** +55 41 99745-2053
- **Status:** correção final de contato e remoção de bloqueios artificiais; publicação oficial ainda depende da integração Git e do host que efetivamente atende `0web.com.br`.

## Entrega implementada

- Landing comercial própria, com preço e conteúdo derivados de `src/config/presenca-web-essencial.json`.
- Funil de três etapas com momento atual, plano, contato, consentimento e resumo.
- Captura de UTMs e mensagem contextualizada.
- Redirect server-side HTTP 303 para o WhatsApp institucional.
- Proteção anti-spam por honeypot e rate limit em memória.
- Metadados, canonical, JSON-LD, sitemap e imagem social.
- Rota legada e demais páginas do portal preservadas.

## Contato: regra definitiva

O número institucional universal dos funis próprios da 0WEB é **+55 41 99745-2053** (`5541997452053`).

- `getOperationalContact()` retorna esse número diretamente, em módulo server-only.
- `SUPPORT_WHATSAPP_NUMBER` e `UAZAPI_ALERT_NUMBER` foram removidas deste fluxo: eram nomes de variáveis de ambiente consultadas por código legado, não requisitos de negócio nem credenciais fornecidas pelo proprietário.
- A regra institucional não altera o isolamento dos portfólios: destinos individuais continuam resolvidos pelo registry de `clientKey`.

## Persistência e backup

**Não existe requisito de backup para esta campanha.**

- Não grava lead em Supabase.
- Não depende de Vercel Environment Variables para o WhatsApp institucional.
- Não depende de Google Sheets ou Apps Script.
- O envio encaminha os dados e a atribuição diretamente ao WhatsApp institucional, com confirmação humana no canal.
- O endpoint não bloqueia a conversão por falta de planilha ou serviço externo.

O Apps Script e a documentação de planilha foram removidos da implementação desta campanha. A planilha temporária criada durante a investigação foi descartada; não contém leads.

## CI e Git

- PR #579 mantém a implementação isolada até os checks aplicáveis terminarem.
- TypeScript, testes unitários, build de produção e E2E de hidratação já passaram no HEAD anterior à correção final.
- A correção final altera o resolvedor institucional, a rota de handoff, a divulgação de privacidade e os documentos; precisa receber CI no novo HEAD.
- Não fazer merge cego nem afirmar publicação antes de confirmar o SHA integrado.

## Host e publicação oficial

Evidência consultada em 1º de dezembro de 2026:

- Projeto Vercel existente: `zeroweb-2026`, ID `prj_IiJJUu2Rr4vV20tWJ6WaZ7nlr6xv`.
- `vercel.json` mantém `git.deploymentEnabled: false`; deploy de produção deve ser explícito, a partir de SHA aprovado da `main`.
- `0web.com.br` está anexado ao projeto Vercel, mas a configuração consultada está **misconfigured**: nameservers Cloudflare (`joaquin.ns.cloudflare.com`, `ligia.ns.cloudflare.com`) e A record atual `185.158.133.1`, diferente dos destinos recomendados pela Vercel.
- Não alterar DNS nesta entrega.
- O host atual do domínio oficial continua sendo o serviço apontado pelo DNS existente. Um deployment READY na Vercel, isoladamente, não publica a nova rota em `0web.com.br`.
- Projeto Lovable histórico do 0WEB: `18313c7b-223e-4a34-8548-d2c238b6caf1`. A API do conector Lovable apresentou erro interno durante esta execução; não declarar sincronização ou publicação nele sem confirmação.
- A publicação deve ocorrer pelo host oficial já associado ao domínio, sem criar outro projeto e sem alterar DNS.

## Próximo estado esperado

1. CI verde no HEAD final da PR #579.
2. Merge em `main`.
3. Sincronizar/publicar o SHA integrado no host que atende `0web.com.br`.
4. Verificar HTTP 200, canonical, metadata, layout mobile e CTA.
5. Testar o POST do funil e confirmar redirect 303 para `wa.me/5541997452053`.

Não declarar concluído antes da verificação pública da rota no domínio oficial.
