# 0WEB C3 — Administração 360°, CRM e funis comerciais

Código: `0WEB-C3-COMMERCIAL-RELEASE-20261203` · 03/12/2026.

## Escopo e conciliação
- PR original [#594](https://github.com/hrq16000/zeroweb-2026/pull/594): inteligência 360° na rota existente `/app/portfolio`. Checkpoint e60e736488794d1cabe5cfe3a4fdbaa3e2310fff; reconciliada com a MAIN ea72d755efc3c61803844c1bebca6e05cb204c8a e corrigida no HEAD c659438bca11376b7d3b0791415ad71360f16f26.
- PR original [#573](https://github.com/hrq16000/zeroweb-2026/pull/573): contatos próprios e operação dos funis. Checkpoint 5df398addcb5ef3f27c801f56b1d15e6a9c2c2a4. Candidata conciliada sobre a #594 para testar a superfície administrativa integrada. Ordem: integrar #594 e depois #573, sem PR substituta.
- A MAIN avançou de 395b32d9cd93d6553095f6f61b8886a93ff5099b a ea72d755efc3c61803844c1bebca6e05cb204c8a durante a inspeção. Preservadas as políticas e entregas editoriais atuais; os documentos divergentes foram conciliados em três vias.
- Nenhum catálogo público, sitemap, canonical público, landing, motor de divulgação, PWE, performance global, RLS, migração ou novo banco alterado. Sem Lovable, sem envio de mensagens e sem inserção de leads de teste.

## Contratos
- `/app/portfolio`: indicadores da listagem real, busca, filtros combináveis, dados com proveniência, estágios comerciais mediante comando explícito do administrador e histórico existente `portfolio_client_settings_history`. Falha na leitura não vira zero nem estado confirmado; escrita exige autorização, confirmação da inserção e controle do último evento observado. Demos editoriais explicitamente indexáveis não promovem estágio comercial.
- `/app/funis/portfolios` e `/app/funis/numeros`: número comercial completo apenas após autenticação/autorização; destino versionado próprio por clientKey; Managed separado do cadastro legado não operacional. Chaves de linha únicas e soma de leads sem duplicação de formulário por aliases.
- Apresentações estáticas (`staticPresentation` já existente) são informativas e não lead-only. Bloqueadas criação/publicação administrativa e captação server-side. A classificação não modifica catálogo, estado comercial, registro de números ou páginas. Lead-only permanece para projetos autorizados sem WhatsApp. Formulário canônico/alias identifica o proprietário, não a chave arbitrária enviada pelo visitante; incompatibilidade bloqueia o envio antes de INSERT. Alertas institucionais não recebem conteúdo de lead de portfólio por fallback. Exceções de formulário dedicado preservadas para quando a apresentação for autorizada para captação.
- Triagem, revisão, origem, UTMs, protocolo, consentimento e entrega próprios continuam no motor existente; nenhum novo CRM nem canal.

## Evidência até a candidatura conciliada
- Bun: 80 testes aprovados, 0 falhas (11 arquivos: model/contrato comercial, contato administrativo, configuração global, runtime, funis individuais, isolamento, Infinito, Dona Garimpeira, Managed e contrato terminal).
- `node scripts/check-portfolio-funnel-operational.mjs`: exit 0. `node scripts/scan-source-privacy.mjs`: exit 0, avisos preexistentes de contatos públicos/falsos positivos permanecem; nenhum contato operacional novo no código público.
- HEAD anterior #594: build 47046129612, E2E 47046129611 e Publication Gate 47046129715 SUCCESS; portfolio-gates estático SUCCESS (47046129704).
- HEAD anterior #573: build 46371992376, E2E 46371992380 e Publication Gate 46371992434 SUCCESS. Job estático 141690725236 e funis individuais SUCCESS. Regressão visual global (job 141692069863, etapa 19) e Lighthouse (46371992413, shards) falharam no checkpoint antigo; não constituem aprovação. Gates finais devem ser conferidos no novo HEAD.
- Typecheck completo local limitado por memória (exit 137); execução completa no CI necessária. Não declarar PASS de build do novo HEAD até evidência. A validação autenticada de produção exige sessão administrativa válida (login e autorização reais); acesso Supabase direto não foi autorizado pelo conector. Não se efetuou alteração de dados de clientes, nem teste de escrita vivo. A persistência foi verificada por contrato/testes locais, não homologada com sessão real.
- Publicação: PENDENTE da aprovação dos gates críticos dos HEADs reconciliados, merge e verificação do host efetivo. Os checks globais não diretamente relacionados seguem a política de precedência de AGENTS.md (02/12), sem falsa aprovação. Atualizar este registro com SHAs integrados, deployment READY e HTTP real quando confirmados.

## Validação final
URLs: https://0web.com.br/app/portfolio · https://0web.com.br/app/funis/portfolios · https://0web.com.br/app/funis/numeros.
Confirmar proteção sem sessão e, somente com sessão autorizada, carregamento de listagem, busca, filtros, contatos e histórico. Não gravar oportunidade fictícia. Não abrir WhatsApp externo nem enviar mensagem. Verificar SHA real no deployment de Production e URL efetiva; READY isolado não basta.
