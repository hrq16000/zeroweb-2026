# 0WEB Growth Engine F5 — inteligência comercial e operação 360°

Código: `0WEB-GROWTH-F5-COMMERCIAL-INTELLIGENCE-20261203`

## Rodada 1 — implementação isolada

- Base de inspeção: `e268876c110f17f1630f52738af45f3c34cd662d`. Base remota reconciliada: `f554a713ac158a24186c5680ee9b507124761170` (F3/Relopar #591; hashes dos dois arquivos existentes da F5 idênticos).
- Branch: `feat/growth-f5-commercial-intelligence`.
- PR #573: aberta, mergeable=false, HEAD observado `5df398addcb5ef3f27c801f56b1d15e6a9c2c2a4`. Seus 17 arquivos não são editados nesta frente; os contratos de destino são consumidos sem alterar suas implementações.
- Rota existente: `/app/portfolio`; preserva edição por slug, managed, importação, conformidade, relatórios e demais painéis.

## Feito — implementação

- Visão por projeto com nome, slug, ramo, cidade/UF, URL canônica, publicação declarada, conformidade, indexação registrada, número comercial autorizado, evidência de confirmação, destino, atualização, pendências, manifesto e fontes de publicação. Os registros são identificados como registros, não como prova de disponibilidade HTTP.
- Filtros combinados com busca tolerante a acentos e os filtros existentes. Indicadores calculados da mesma listagem, sem valores fictícios ou dedução de contratação a partir de uma publicação.
- Estágios comerciais independentes: pendente de apresentação, apresentado, negociação, contratado, site comercial ativo, suspenso; sem evento = desconhecido. Demo publicada por link sem promoção de status técnico.
- Atalhos para clientes, números, funis, pedidos/leads, indexação e detalhe administrativo. Copiar URL/divulgação e abrir página quando houver registro de publicação. Texto neutro de demonstração para projetos sem site comercial ativo; reutilização da copy canônica para sites comerciais registrados, sem modificar o motor de divulgação público.
- As consultas adicionais e a gravação são server-side, autenticadas e exigem admin/super_admin. A gravação append-only usa o campo reservado `commercial_stage_v1` em `portfolio_client_settings_history` (actor, timestamp, old_value, new_value). Um evento confirmado é fonte do estágio; não há migração, alteração de lifecycle, inserção de lead ou tabela nova. A leitura de estado antes da gravação detecta uma versão já desatualizada; em concorrência simultânea os eventos são preservados e o último vence por timestamp/id. A edição é desabilitada quando o histórico não responde ou clientKey é ambíguo. A interface só informa gravação após retorno positivo da inserção.
- Monitor existente `url_index_watch` usado com correspondência de domínio/path exatos e data de verificação; erro/ausência não implica não indexado. Proveniência de contato: registro versionado e histórico de revisão; divergência de fingerprint não é considerada confirmação.
- `lead_only` é modo legítimo de captação, não erro de funil; o indicador sem redirecionamento identifica ausência de canal direto, sem inferir perda de lead. Loja externa permanece distinta.
- Escopo restrito aos componentes e serviço do admin. Sem alterações no catálogo público, páginas, Home, SEO, funis públicos, RLS, DNS ou Lovable.

## Validação nesta execução

- Contratos lidos: AGENTS.md, 0WEB_EXECUTION_CONTRACT, 0WEB_GIT_FIRST_RELEASE_AND_SEO_POLICY, CONTRATO_MOTOR_ATENDIMENTO_E_CRM, PORTFOLIO_FUNNELS, PORTFOLIO_ADMIN_STANDARD; skills locais consultadas: router, orchestration, design-system, UI quality gates, Emil Design Engineering e Anti Generic Experience. Direção administrativa: densidade funcional, hierarquia clara, tokens existentes, ações de toque, sem motion decorativo.
- Seis testes de contrato/modelo executados com Node 24 (adaptador temporário de asserções Bun): 6/6 PASS. Teste Bun equivalente versionado em `tests/portfolio/commercial-intelligence.test.ts`. Inclui independência do status comercial, histórico, indexação, filtros/indicadores, copy de demonstração e guardas de autorização/persistência.
- `git diff --check`: PASS.
- Scanner de privacidade executado: FAIL em referência preexistente ao hostname de destino na rota pública JK Delícias Gourmet (`src/routes/portfolio.jk-delicias-gourmet.tsx:111`), não alterada pela F5. Não relaxar o scanner nem editar a frente pública conflitante; reconciliar correção da frente responsável antes de integrar se o gate continuar falhando.
- Build e testes completos: aguardando CI; Bun não disponível localmente, instalação offline de dependências falhou por pacote não cacheado. Não foram afrouxados gates.
- Banco real: as conexões Supabase disponíveis retornaram ausência de permissão para o project_id 0WEB `lxajhxocyqzwwbcfahya`. Nenhuma gravação de homologação foi realizada em projeto real. Não afirmar RLS/CRUD em produção homologados com base em testes estáticos.
- QA autenticado (390/768/1440, teclado, busca, filtragem, clipboard, gravação após recarregar, acesso não-admin) e confirmação de Production: pendentes, dependentes de build/gates e acesso à sessão administrativa autorizada.

## Publicação, rollback e continuidade

- Não publicar antes de build/testes aplicáveis. Integrar PR própria somente se gates críticos passarem e após reconciliar MAIN. Não usar PR #573 para alterar outras frentes.
- Confirmar deployment Production e host oficial, verificar acesso sem sessão e homologar com conta admin autorizada sem inserir leads sintéticos nem marcar contratação falsa.
- Rollback por revert da PR e release anterior; o histórico append-only preserva eventos já registrados, sem efeitos em páginas públicas. O status técnico/comercial continua independente.
- Status: implementado e validado por testes de contrato; integração, build e homologação real ainda não comprovados.


## Microcorreção de revisão da PR #594

- HEAD inicial `9f577cfd2d9573d5fc7a08b191f05453fd29d92f`: Typecheck, unitários Bun, privacidade fonte, integridade, isolamento, catálogo, build-validate (desenvolvimento e produção, privacidade do bundle, SEO e sitemap) e E2E hidratação aprovados. Gate de publicação novo aprovado. A referência de hostname JK do checkout anterior já foi corrigida na base remota F3; scanner do candidato verde.
- Achado P2 da revisão Codex: um registro histórico indexado não pode prevalecer sobre noindex efetivo. Novo cálculo considera `published`, lifecycle e restrições do catálogo e registry de protótipos, usando o mesmo requisito de publicação do runtime. Teste de regressão adicionado; somente a F5 foi alterada.
- Rota oficial `https://www.0web.com.br/app/portfolio` acessada sem sessão: redirecionamento ao login Google em `https://0web.com.br/auth?next=%2Fapp`, comprovando proteção da versão servida anterior. Sessão administrativa não disponível; não simular contratação nem realizar gravação fictícia. CI do novo HEAD deve ser novamente confirmado.
