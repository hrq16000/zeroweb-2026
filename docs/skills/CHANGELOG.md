## 2026-12-27 — Correção do postbuild SEO

- Escopo: bugfix do validador, sem mudança de página, imagem ou configuração de indexação. Stack: 0web-skill-router, stack-tanstack-start e descoberta local 0web-skill-discovery; mídia/design/marketplaces externos rejeitados por não serem necessários.
- Regra: exigências Discover aplicam-se a HTML indexável, não a documentos explicitamente noindex. Cardápio Açaí Cremoso incorporado conferido; build, build:dev, seo:images e workflows compartilham o mesmo validador. Canonical e controles de privacidade mantidos separados e inalterados.
- Evidência: diagnóstico de produção e HTML real lidos; cinco regressões PASS; suíte 1695 PASS/0 FAIL; compilação automática OK. Imagens em dist/client agora verificadas localmente; nenhuma variável de bypass usada. Publicação não executada.

## 2026-12-27 — Correção de cidade nos funis

- Escopo: bugfix de validação compartilhada, sem UI/redesign. Skills aplicadas: 0web-skill-router, stack-tanstack-start, stack-tanstack-start-cloud, lead-capture-forms, cloud-database-access e browser-testing. Design/discovery externo e alteração de notificações rejeitados por não pertencerem à correção.
- Evidência: configurações publicadas lidas; rejeição reproduzida; 52 testes focais PASS (incluindo handler real isolado); edição/retorno/avanço de cidade no preview sem envio; compilação automática OK. Respostas legadas preservadas e pares explícitos continuam validados. Nenhum contato real ou publicação.

## 2026-12-01 — Presença Web Essencial R4: continuidade Git-first

- Stack local: 0web-skill-router, 0web-experience-design-max, 0web-ui-quality-gates; padrões Motion/A11y e Landing Motion Evidence. Direção visual, fatos, layout e marca existentes preservados; discovery externo, novos pacotes e redesign rejeitados por redundância/escopo.
- Diálogos sob demanda (feedback de carregamento e foco), entrada hero abaixo de 500 ms, progress transform e motion-safe; hero da rota social relacionada visível antes de JS. Proteção contra fórmula em Sheets; nenhuma alteração de preço, logo, Header/Footer, fontes ou CSS global.
- Gates: 1.359 testes locais PASS, 6 skips condicionais, build local concluído na candidata experimental; índice de blog revertido por ausência de redução mensurável do entry. Lighthouse, evidência temporal/visual e E2E real precisam ser homologados pelo CI do novo HEAD; CUA não autorizou editor do proprietário, navegador local indisponível. Sem Max mode, fila, deployment, DNS, secrets ou novas dependências runtime.

## 2026-12-01 — 0WEB Presença Web Essencial R3 (branch-only)

- Tarefa: correção pontual do funil mobile, preservação de estado, transição de telemetria, transporte Apps Script fail-open e noindex SSR de staging.
- Stack local efetivamente aplicado: 0web-skill-router + 0web-skill-discovery (catálogo local) + 0web-experience-design-max + 0web-ui-quality-gates; standards de responsividade, acessibilidade, layout e execução Git-first.
- Correções: modal com header/footer fixos e scroll interno/safe-area; estado controlado para nome/WhatsApp/e-mail/consentimento; UUID v4 preservado em ida-volta-ida; telemetria atualiza lastPath antes de ignorar a rota da campanha.
- Backup: Apps Script versionado com segredo em Script Properties, lock, deduplicação por lead_id, allowlist derivada dos cabeçalhos já existentes e endpoint HTTPS com duas tentativas de 2s. Deployment manual do proprietário permanece pendente; sem URL/segredo não há persistência nem fila durável.
- SEO: X-Robots-Tag noindex/nofollow via SSR em hosts não oficiais; canonical oficial preservado.
- QA previsto no PR: unitários direcionados, build, SSR/hidratação, E2E mobile 375/390, Event Timing ≤200ms, screenshots e Lighthouse 4 shards. Nenhum deployment Vercel, nenhuma alteração DNS, nenhuma sincronização/ação na fila Lovable.
- Discovery externo NOT_APPLICABLE: bugfix delimitado sem nova dependência; catálogo local cobriu a competência necessária. Nenhuma skill externa/CLI/pacote instalado.
- Evidência de runtime e gates será anexada após os workflows do PR; não declarar PASS antes dos resultados reais.

## 2026-12-01 — Reconciliação da Home R1 com a main concorrente

- **Preservação de histórico:** branch R1 reconciliada com main bbd5cc867318137b07aa2ff61c1be354e6939090 por merge commit de dois pais, sem reescrever histórico.
- **Deltas da main:** 3cbadeac adicionou fallback seguro quando localStorage está bloqueado; bbd5cc8 atualizou a galeria de imagens de Dona Lucy Salgados. Nenhum arquivo sobreposto com a Home R1.
- **CI R1 anterior:** 5/5 workflows SUCCESS no HEAD f6171d66; Lighthouse attempt 2 PASS (Home 0,90, Serviços 0,94, Portfólio 0,93, Mapa 0,96).
- **CI da main:** build, hidratação, Lighthouse, SEO/JSON-LD e Publication Gate SUCCESS; portfolio-gates ainda em execução no checkpoint. RLS Security Gate não conseguiu validar a credencial e pulou os testes reais; não houve finding de política.
- **Próximo passo:** CI global do HEAD combinado e merge da PR #582 somente após gates aplicáveis verdes. Nenhuma publicação, alteração DNS ou deploy.

## 2026-12-01 — Fechamento da Home 0WEB Agência Digital Integrada (R1)

- **Resultado:** revisão manual do diff da PR #582 concluída; nove arquivos no escopo aprovado, sem findings P0/P1 e sem threads inline pendentes.
- **CI no HEAD 4f45f7ecd00310bc2394075bd0be2b19f66ee0e7:** 5/5 workflows SUCCESS (build, hidratação, Lighthouse, portfolio-gates e publication gate). Typecheck, unit tests, validadores, axe-core, indexabilidade, ícones e regressão visual PASS.
- **Evidência visual:** Home desktop/tablet/mobile com hashes aprovados; run 46594686714, artifact 15461850006; baselines binárias e threshold de 2% preservados.
- **SKIPs:** somente fluxos E2E de portfólios individuais não alterados e jobs de publicação de novos portfólios não aplicáveis à Home.
- **Revisão automatizada:** Codex não concluiu por quota; CodeRabbit não iniciou por elegibilidade do repositório. Nenhum finding inline registrado.
- **Release:** nenhuma publicação executada. git.deploymentEnabled=false; Production READY atual ainda aponta para SHA da main pós-#581. Vercel informa domínio externo/misconfigured e redirect apex→www incompatível com canonical apex. Alinhamento de origem/DNS/canonical e autorização de release permanecem fora desta rodada.

### 2026-12-01 — Home 0WEB: Agência Digital Integrada (R1) — registro de implementação inicial

- **Tarefa:** reformulação da Home para pequenas empresas, MEIs e negócios locais; posicionamento “Agência Digital Integrada”.
- **Stack selecionado:** `0web-skill-router`, `0web-skill-discovery`, `0web-experience-design-max`, `0web-portfolio-art-direction`, `0web-landing-page-premium`, `0web-landing-experience`, `0web-design-system`, `0web-ui-quality-gates`, `web-design-guidelines` (princípios) e `react-best-practices` (princípios). Apple HIG usado como revisão de interação; layout híbrido Grid/Flexbox.
- **Decisões:** preservar a identidade 0WEB e o conceito “Do Zero ao Digital”; substituir linguagem técnica por caminhos orientados à necessidade; não criar estatísticas, depoimentos ou garantias; manter catálogo dinâmico, projetos/capas reais, FAQ e CTA/funil canônico. Reutilizar `MotionScope`/`MotionChoreo`; nenhuma dependência, CLI ou script externo instalado/executado.
- **Discovery/rejeições:** catálogo local e registry consultados; nenhuma skill CRO externa selecionada por redundância com as skills de landing existentes. Parallax, marquee, float e efeitos de mídia pesada classificados como `NOT_APPLICABLE` para esta Home; manter conteúdo fail-open e reduced-motion.
- **Conciliação:** PR #581 integrada à main (merge `32df6148`); PR #582 retargetada para main e branch atualizada com merge commit. PR #561 não integrada devido à divergência de 44 commits e falhas Lighthouse/portfolio-gates no último SHA conhecido.
- **Eficiência de CI:** adicionado escopo estrito para mudanças apenas da Home (Home + índice do portfólio), preservando os thresholds Lighthouse e os gates visuais/acessibilidade; E2E de pop-up/funil de portfólios é omitido somente quando nenhuma superfície de cliente foi alterada. Teste fail-closed cobre fallback ao escopo global.
- **Aprovação visual R1:** capturas Home desktop 1280x900, tablet 834x1112 e mobile 393x852 inspecionadas; hashes exatos registrados em `tests/visual/approved-hashes.json` com run 46594686714/artifact 15461850006. Apenas a Home recebe aprovação explícita; baselines binárias e threshold global de 2% não foram alterados. Reexecução do visual gate pendente.
- **Correção do gate unitário:** atualizada a asserção da aprovação visual da Home para os hashes R1 desktop/tablet/mobile. O primeiro rerun apontou apenas a expectativa antiga vinculada à evidência da PR #581; nenhum código de runtime foi alterado nesta correção.
- **Validação:** CI/QA vinculados ao HEAD reconciliado; estado `PENDING` até conclusão dos workflows. Não alegar build, visual QA, performance, merge ou publicação sem evidência.

# Skill changelog / usage log

## 2026-11-29 — Reconciliação da PR #559

- Preservados 17 commits posteriores da main `38188f1d`; apenas os seis arquivos da candidata de inteligência de marketing. Piloto offline reexecutado: 7/7 testes Node e demo sintética PASS; CI integral do novo HEAD pendente. Sem UI, dados, anúncios, rede, dependências, Lovable ou deploy.

## 2026-11-26 — Inteligência de marketing: curadoria e piloto offline

- Inspecionados dez upstreams por README, licença e SHA; Marketing Skills/Claude Ads/Paid Media Agent adotados como princípios, não executáveis. Playbook e limites registrados em `docs/skills/MARKETING_INTELLIGENCE_ADOPTION_2026-11-26.md`.
- Piloto autoral de relatório pago em JSON agregado, janelas fechadas e dados ausentes explícitos; 7 testes Node locais PASS, demonstração sintética executada. Sem pacotes, credenciais, rede, alteração de campanhas, banco, UI, funil ou runtime.
- Aplicação condicional dos demais serviços; nenhuma integração externa instalada, nenhuma conta publicitária conectada e nenhuma publicação Production exigida para este piloto local.

## 2026-11-24 — Lighthouse assinado, CRM atômico e painel de recebimentos

- Competências locais: router/discovery, design-system e UI quality gates para painel administrativo; referências Experience Design lidas para avaliação, sem ativar Max mode. Runtime, server-functions, grants/roles e segurança de secrets revisados. Sem pacote, identidade global, portfólio ou integração externa nova; marketplace/art direction/mídia NOT_APPLICABLE ao histórico operacional.
- Receptor HMAC-only, limite streaming de 64 KiB, idempotência e proveniência; workflow envia inclusive medições failed. Chave salva pelo formulário seguro, usuário confirmou GitHub. Medição real Dlara 92/100/100 recebida no banco/relida UI; unsigned 401, retry mesmo ID. Origem CLI assinada, não fingir origem de workflow ainda não homologado.
- Migração aditiva aplicada: função CRM SECURITY INVOKER com lock/portal/estados terminais/EXECUTE service_role, sem backfill; data original e identidade de ingestão Lighthouse. Nota sintética gravada e relida pelo CRM; terminal recusado sem alterar histórico/interação; limpeza exata/read-back zero. Helper lê portal por RLS do usuário antes de privilégio; nenhuma policy aberta.
- /painel-lighthouse sob _authenticated: 25 medições, cobertura 12/12, filtros/paginação/detalhes/JSON, origem assinada vs Actions vs histórica, decisão separada do gate. Desktop/390px/reduced-motion/foco e visitante protegido; cinco páginas públicas atuais 200/zero pageerror, Centro Mega com conteúdo e produtos reais intactos.
- 1239 testes PASS/0 FAIL, 7 verificações SQL/mutações PASS, brand/boundaries/meta/diff/YAML/harness PASS; Bun 1.4.4 local, não afirmar 1.4.0/build oficial. Sem Max mode, terceiros, media generation ou novo pacote. AGENTS.md permanece intacto: orçamento excedido por regras do usuário impede nova regra estrutural.
- Release e IA/Codex NÃO concluídos: main b394e920 contém só planejamento, #548 ainda Draft; restrição OAuth anterior não contornada; RLS remoto failure/BLOCKED_MISSING_SECRET. Automação Actions ainda 0 recebimentos; requer receptor publicado + execução oficial. Evidência: docs/reports/LIGHTHOUSE_CRM_AUTOMATION_2026-11-24.md.

## 2026-11-24 — Publicação solicitada, matriz factual e transporte de testes

- Contratos de execução/Git-first/RLS relidos; referências locais de skill router/discovery/quality gates tratadas como documentação, sem ativar drafts ou executar terceiros. Runtime/server-functions/grants/roles consultados para diagnóstico, sem alterar permissões. Design/mídia/redesign NOT_APPLICABLE: identidades e Blueprint congelados preservados.
- 24 medições reais em 12 rotas públicas: 18 reprovações e 6 aprovações individuais importadas com origem/data; painel autenticado confirma leitura. LHCI oficial falha em 7 rotas dos dois lotes principais, mas passa lote Carecas/JKL pela agregação oficial; matriz conservadora preserva toda execução reprovada. Sem aprovação manual, nota CRM ou atribuição de SHA servido não comprovado.
- Relatório antigo arquivado integralmente; todas as 59 medições antigas e 33 rotas não reavaliadas continuam disponíveis com datas, somadas a 24 medições/12 rotas atuais. Painel distingue origem pública de CI e preserva metadados administrativos noindex; token de cor do gráfico corrigido sem alterar tema global.
- Preload happy-dom restaura fetch/Request/Response/Headers/Abort nativos: 6 testes reais RLS/identidade e suíte final 1225 PASS/0 FAIL, incluindo dois novos testes sintéticos. QA autenticado 45 rotas/24 notas/gráfico visível e sete rotas públicas em 1440/390px sem pageerror/overflow; brand/boundaries/meta/diff/harness PASS. Sem novos pacotes/lock/secrets/settings. Bun local 1.4.4 registrado, não afirmar execução 1.4.0.
- Release apenas agendada, não comprovada; CI remoto/RLS/webhook/integração OAuth/pessoas continuam com bloqueios explícitos. Trigger real previamente aplicado, CRM atual sem leads/histórico, candidato atômico inativo. Evidência: docs/reports/PUBLICATION_LIGHTHOUSE_HOMOLOGATION_2026-11-24.md.

## 2026-11-24 — Rodada 2, trigger autorizado e candidatos críticos de pintura

- Stack local: 0web-skill-router, discovery de competências pertinentes, 0web-experience-design-max, art-direction/design-system como preservação de identidade, 0web-ui-quality-gates para verdade de evidência, SSR/semântica/reduced-motion/QA; runtime/server-functions/roles/grants consultados. Sem redesign, marketplace install ou pacote novo: redundantes/incompatíveis com manutenção pontual.
- Trigger mínimo autorizado aplicado; 2 testes RLS isolados PASS, leitura/escrita direta protegidas; CI remoto BLOCKED_MISSING_SECRET. Limpeza autorizada de duas fixtures antigas com guards transacionais e read-back zero; agentes/dados reais/ledger intocados.
- Dez composições com opt-in crítico sem wrapper DOM ou initial oculto; default e seções posteriores preservados. Wrapper inválido p/div da Centro Mega deixou de existir só no opt-in, hydration error resolvido na prova. Experimento de Blueprint rejeitado e revertido integralmente: Carecas/JKL permanecem congelados e pendentes.
- 35 testes focados PASS; 80 provas browser em sete larguras/reduced-motion PASS; 10 funis abrem/fecham sem envio; 10 páginas com conteúdo sem JS. Imagens derivadas locais reconstruídas pelo gerador existente. Brand/boundaries/meta/diff PASS; harness build OK.
- Suíte inteira 1221 PASS/2 FAIL preservados (user_ref timeout + requisição RLS com happy-dom); agrupamento inadequado intermediário rejeitado. Bun 1.4.4 local vs 1.4.0 exigido; sem build manual/rerun LHCI. Não declarar score ≥90 ou release verde.
- #548 gate compartilhado terminou SUCCESS; update-branch #548/#530 HTTP 403 por OAuth App da organização, não contornado. Sem integração/deploy/R3. Evidência: docs/reports/GROWTH_ENGINE_R2_CHECKPOINT_2026-11-24.md.

## 2026-11-24 — Candidatos adicionais Lighthouse/CRM/SQL legado

- Autorização das três frentes às 06:40 UTC; resposta posterior limita deduplicação/ledger a achados documentados, sem alterações. Somente preparação, fixtures sintéticas, sem publicação/migração/dados reais/permissões/configuração/agents.
- Stack local revisto: router → discovery de competências locais → quality gates de estados/verdade de medição; contratos de runtime, server-functions, roles/grants e RLS. Art direction/mídia/motion/redesign e novos pacotes/marketplaces visuais NOT_APPLICABLE: nenhuma composição material alterada. Conhecimento de skills draft consultado como referência dos contratos, sem executar terceiros.
- Política pura compartilhada LHCI: ausentes/invalidas falham, A11y/TBT preservados, todas as medições e reprovações no report/painel; snapshots antigos somente em memória. Planilha informa falhas reais/concorrência, protege encerrados e preserva edições pendentes. Nota transacional é candidato INATIVO fora de src/migrations; SQL legado sem DROP/FK e sem catch-all.
- Validação: 44 testes focused PASS; 7 verificações PostgreSQL local PASS, incluindo mutações negativas; brand/boundaries/diff PASS; harness build OK. Bun disponível 1.4.4 vs requisito 1.4.0 registrado; nenhuma dependência/lock alterado. Sem suite/QA/remediação real que escreva no backend; pendências reais de trigger/CI/produção mantidas.
- Evidência/detalhes/limitações: docs/reports/RLS_LIGHTHOUSE_ADDITIONAL_PREPARATION_2026-11-24.md. Preservar handler atual de notas até autorização de migração + types + homologação; não ativar RPC inexistente e não inventar release PASS.

## 2026-11-24 — Conferência dos caminhos relacionados RLS/Lighthouse

- Mesmo escopo de preparação e stack de diagnóstico; sem publicação, migração, permissões/settings, agentes, mídia ou redesign.
- Lidos trechos pertinentes dos 19 produtores/consumidores diretos de lead/history, caminhos dinâmicos, triggers, cron e 12 composições incluindo Blueprint e motion/react.
- Provas isoladas: ingestão aceita métricas ausentes e TBT=400 como passed; consolidação de LHR real 0,82 gera zero problems. Sem endpoint externo chamado nem relatório inserido no banco.
- Achados adicionais de planilha/notas, SQL legado, deduplicação e ledger registrados/submetidos a autorização; registros terminais e dados reais preservados. Não declarar esses caminhos homologados por leitura.
- Evidência em docs/reports/RLS_LIGHTHOUSE_FLOW_SWEEP_2026-11-24.md; pendências anteriores de aplicação RLS, runner remoto e medição Lighthouse mantidas.

## 2026-11-24 — Preparação RLS/Lighthouse, sem publicação

- Stack: 0web-skill-router, 0web-skill-discovery como seleção de competências locais, 0web-ui-quality-gates como revisão de performance/evidência; contratos de runtime, grants, roles, privacidade e execução híbrida preservados.
- Reprodução real: timeout de 5000 ms escondia constraint inválida de visitantes; trigger SECURITY INVOKER sem policy INSERT bloqueia histórico. Corrigidos testes/runner e exigida evidência positiva/negativa; SQL de elevação preparado fora de migrations, não aplicado.
- Validação: isolamento PASS no backend, sensível FAIL real preservado; 6 testes auxiliares PASS; fixture PostgreSQL descartável PASS e duas mutações detectadas. Suíte 1187 PASS / 1 FAIL. Fixtures sintéticas limpas.
- Lighthouse: artifacts existentes da #530, 24 LHR/12 páginas; medidos seletores/timings reais, render delay e bytes evitáveis. Corrigido parser de tabelas aninhadas com 6 testes PASS e matriz de remediação própria por cliente; nenhuma página/sistema de motion alterado e nenhum LHCI rerun.
- Recursos externos de redesign/mídia/novas bibliotecas rejeitados por ausência de revisão visual material. Engine SQL temporária somente em /tmp; nenhuma dependência no app. PostgreSQL nativo bloqueado por usuário de SO, fallback WASM validado; falha inicial de substituição $$ corrigida antes do PASS.
- Brand/boundaries/diff PASS, harness build OK. MCP/OAuth, agentes, clientes, preços, SEO, banco real e publicação intocados. Evidência: docs/reports/RLS_LIGHTHOUSE_PREPARATION_2026-11-24.md + CSV. Pendentes aplicação autorizada do SQL e homologação de CI/desempenho; nenhuma alegação de segurança geral ou release verde.

## 2026-11-24 — Growth Engine 360°, exclusivamente Rodada 1

- Stack pertinente: 0web-skill-router (docs/diagnóstico), contrato de execução, Git-first, crescimento aditivo e protocolo conservador de fila; regras de isolamento e segurança preservadas.
- Inventário paginado: 47 PRs, 566 branches, 17 issues sem PR, 27 deployments; catálogo 99 (98 publicados/1 draft), 87 overrides legacy, zero Managed. Não confundir branches/aliases com novos clientes.
- Descoberta adicional: Relopar implementada em branch exclusiva sem checks/PR de HEAD, além da PR documental. Sete entidades novas fora da main; Dona Garimpeira permanece draft; São Francisco publicado fora do catálogo e Moreira com lifecycle divergente.
- Evidência reaproveitada, não testes novos: #548 agora gate compartilhado SUCCESS, Draft/mergeable clean e divergente da main; #530 individual SUCCESS, 3 shards atingem 12 outros clientes e 38 diferenças compartilhadas; #539 parcial, Angel Mix 85/90; RLS remoto falha no preflight e difere dos dois FAIL locais históricos.
- Consultas públicas em GET e metadata administrativa sem PII/contatos; nenhuma edição de código, banco, agentes, DNS, segurança ou publicação. Recursos de redesign/motion/mídia/auditoria nova rejeitados por não pertencerem à Rodada 1; zero dependências instaladas.
- Validação do inventário: seis páginas de branches completas, PR/issues/deployments sem página seguinte, CSVs sem duplicação de linhas e links dos jobs conferidos. Relatório e snapshots em docs/reports/GROWTH_ENGINE_360_R1_2026-11-24.md. NO-GO para Production; rodadas posteriores não iniciadas.

## 2026-11-24 — Publicação administrativa e correções editoriais autorizadas

- Stack: 0web-skill-router → 0web-skill-discovery → 0web-experience-design-max → 0web-design-system → 0web-ui-quality-gates; contratos de servidor, auth/roles e conexões consultados.
- Catálogo/marketplaces reavaliados: competências locais cobrem painel tabelar, permissões e QA; novas bibliotecas/efeitos/skills externas são redundantes neste escopo. Documentação original Vercel consultada para criação de token.
- Direção: ferramenta administrativa densa, seções não enquadradas, Flexbox com wrap para ações, tabela com overflow interno; tokens e componentes existentes. Nenhuma alteração na zona institucional congelada.
- Painel em `/app/publicacao`: dados reais da main e Vercel via conexões server-side; somente admin/super_admin; seleção e cópia de SHA, checks e histórico sem deploy automático. Respostas projetadas sem chaves, e-mails ou leads.
- Link de `/sobre` aponta para `/cases`; galeria de redes sociais identifica as fotografias editoriais sem apresentá-las como equipe/sede da 0WEB. Preços, imagens e CTAs preservados.
- Motion: apenas feedback de consulta com redução de movimento; reveals, parallax, marquee e assinatura cinematográfica não aplicáveis à ferramenta. MCP/OAuth/agentes intocados.
- Vercel negou criar token (403); reconexão segura concluída, projeto/equipe/histórico HTTP 200. PR #530: gate individual da Doce Coração aprovado; três shards globais falham em outras páginas, não são falhas específicas do novo cliente.
- Validação final: 14 testes focados PASS; brand/privacy PASS; QA admin autenticado, visitante bloqueado, 390px sem overflow e zero pageerror; link cases e seis imagens/aviso conferidos. Harness build OK. Suíte geral: 1174 PASS / 2 FAIL em RLS existente; não afrouxada. Uma publicação exata 873a1938 terminou ERROR por cloudflare:workers, sem retry. Evidência e continuidade em docs/reports/PUBLICATION_ADMIN_RECONNECTION_2026-11-24.md.

## 2026-11-23 — Integrações de agentes MCP

- Stack: 0web-skill-router, documentação oficial app-mcp TanStack/OAuth e WebMCP Tools. Referências visuais e marketplaces não aplicáveis: nenhuma revisão de composição.
- MCP protegido em `/mcp`: `list_products`, `get_product`; cliente caller-scoped, sem admin, sem acesso a leads, mutações ou alteração de RLS.
- OAuth ativado no Lovable Cloud existente; DCR, consent path e allow-list confirmados. Nenhum banco novo, DNS ou funil alterado.
- Google via broker preservado; retorno canônico seguro no `/auth`. Consentimento com estados de erro e ações approve/deny; ferramenta browser-local somente lê os 12 itens visíveis em `/servicos`.
- Manifest extraído com 2 ferramentas; harness build OK; 11 testes focados PASS. Suíte completa: 1160 PASS, 2 timeouts nos testes RLS existentes (sem alterar testes/políticas).
- Browser: acesso anônimo e token de sessão não-OAuth retornam 401; ausência de authorization_id exibe erro; visitante retorna ao login com consent URL preservada; loja renderiza 12 produtos.
- Limitação comprovada: lookup real de autorização retorna 400 `validation_failed: unauthorized request origin` em localhost. Approve/deny, code exchange e consultas OAuth não homologados ponta a ponta; requer republicação e teste na origem autorizada. Não houve publicação nesta rodada.
- Browser local não oferece WebMCP nativo: registro real não verificável nesse Chromium; experiência normal permanece operacional.
- Zod mantido em ^3.24.2 (resolvido 3.25.76); upgrade inicial para 4 foi descartado por incompatibilidade com contratos existentes.

## 2026-09-21 — Centro Mega Store Concept · social commerce autônomo

- **Escopo:** evolução material de `/portfolio/centro-mega` para amostra de loja virtual tecnológica + outlet.
- **Pesquisa:** Linktree oficial, Instagram/Facebook, loja/contato pública, índice público de postagens e apoio cadastral foram revalidados; posts não legíveis não viraram SKU inventado.
- **Produtos sociais:** Poco X5 Pro 8GB/256GB e Tênis Dunk Low Pro foram convertidos em cards com provenance. O preço do Poco é rotulado como histórico de 25/01/2024; estoque/preço/tamanho atuais permanecem sob consulta.
- **Categorias:** celulares, acessórios, tênis, bonés, calçados e outlet; categorias fornecidas pelo responsável entram como demonstração sem preço/estoque fictício.
- **Experiência:** hero neon imersivo, busca, filtros, vitrine, Outlet Mode, cards de fontes sociais, canais/unidades e “Minha seleção”.
- **Carryover:** itens selecionados seguem em `initialAnswers` + `orderContext.order_items`; o funil usa intent `pedido`.
- **Isolamento:** `contactMode=funnelOnly`; WhatsApp operacional da Centro Mega permanece `null`, portanto nenhum fallback cross-client foi criado.
- **Motion:** perfil próprio `IMMERSIVE / NEON_COMMERCE`, usando CSS/primitives existentes, sem nova biblioteca pesada.
- **SEO:** schema específico `Store + ElectronicsStore`, sem Product/Offer com estoque/preço não verificável.
- **Documentação:** brief, enrichment, media plan, relatório e teste dedicado foram adicionados/atualizados.
- **Regra SOME:** evolução soma Store Concept à identidade existente; nenhuma prova histórica foi reclassificada como condição atual.

## 2026-09-21 — conhecimento aditivo · Landing Page Premium 0WEB

- **Origem:** documentação fornecida pelo responsável e incorporada como conhecimento complementar, sem alterar páginas públicas nesta rodada.
- **Nova skill:** `.agents/skills/0web-landing-page-premium/SKILL.md`.
- **Princípio central:** cada landing/portfolio deve funcionar como mini-site completo da marca, não como catálogo ou template recolorido.
- **Arquitetura:** modular e adaptativa; módulos são repertório, nunca checklist nem ordem fixa.
- **Anti-template:** se trocar nome e cor e a página ainda servir para outro cliente, a composição continua genérica.
- **Completude:** identidade + conteúdo + mídia + prova + navegação + SEO + mobile + acessibilidade + performance + conversão.
- **Evidência:** fatos, prova social, localização, preços, ratings, certificações e mídia documental permanecem evidence-first; ausência de prova não autoriza invenção.
- **Conversão:** em `/portfolio/:slug`, funil e `client_key` continuam individuais, sem cross-client ou fallback de outro cliente.
- **Referências:** estudar princípios de estrutura, hierarquia, densidade, ritmo e conversão; nunca clonar marca, texto, imagem ou composição proprietária.
- **Integração:** skill registrada em `REGISTRY.md` e adicionada ao roteamento/orquestração de novas landings, portfolios e redesigns materiais.
- **Regra SOME:** esta camada **soma/agrega** às normas existentes; não substitui Zero Generic, Decision Intelligence, Art Direction, Resource Utilization, Landing Experience ou Quality Gates.
- **Runtime:** nenhuma landing, CTA, funil, WhatsApp, asset ou identidade pública foi alterada.

## 2026-09-21 — piloto R3 · BTB Construção / Mapa da Reforma

- **Escopo:** primeiro portfolio legado escolhido para aplicar de forma explícita R1/R2/R3 + Resource Utilization Gate em uma evolução material, sem usar os demais projetos como lote automático.
- **Pesquisa:** reexecutada resolução pública de entidade/site/social/telefone/mídia. Nenhuma entidade BTB de Curitiba foi resolvida com confiança; homônimos externos foram rejeitados e nenhum dado/mídia deles foi promovido.
- **Decisão:** a barreira principal deixou de ser “mostrar serviços” e passou a ser “organizar uma reforma com várias frentes antes do orçamento”.
- **Experiência:** hero full-bleed, `Mapa da Reforma` multi-seleção, índice linear de frentes, linha de processo e fechamento focado.
- **Context carryover:** `PortfolioCTAQuiz` recebeu `initialAnswers` + `skipPrefilledSteps`; a BTB carrega serviço/tipo de espaço já escolhidos e começa o funil na primeira informação ausente. Chamadas antigas permanecem inalteradas.
- **Claims:** desconto/parcelamento e “profissionais qualificados” removidos por falta de revalidação; garantia de 90 dias permanece como condição fornecida pelo cliente.
- **Mídia:** hero/capa/OG classificados como não documentais; flyer permanece `EVIDENCE_ONLY`; nenhuma foto pública externa foi copiada.
- **SEO:** JSON-LD específico da BTB passa a usar `GeneralContractor` + serviços reais, sem telefone/endereço/review inventados.
- **Funil:** `client_key=btb-construcao`, `funnelType=orcamento`, `contactMode=funnelOnly`; destino operacional preservado e registrado como `CONFIGURED_UNVERIFIED`, sem fallback cross-client.
- **Documentação:** brief v3, enrichment, media plan, Resource Effort Ledger, relatório de evolução e teste dedicado.
- **Publicação:** somente após preview/gates do head final; este registro não presume PASS antes de observação.

## 2026-09-21 — norma oficial · empenho máximo no uso de recursos do portfolio

- **Decisão oficial:** todo novo `/portfolio/:slug`, redesign material e evolução relevante deve descobrir, avaliar, tentar e registrar o uso do máximo de recursos **relevantes e não redundantes**; ignorar recurso útil por conveniência passa a reprovar a entrega.
- **Novo padrão:** criado `docs/PORTFOLIO_RESOURCE_UTILIZATION_STANDARD.md` com classes de recursos, `Resource Effort Ledger`, regra de parada razoável, anti-Frankenstein, Definition of Done e `RESOURCE_UTILIZATION_GATE`.
- **Escopo de recursos:** fontes/evidência, mídia/identidade, skills, layout/interação/motion, decision aids R1/R2/R3, SEO/IA, acessibilidade, performance, funil, analytics, QA e continuidade de contexto.
- **Obrigação:** recurso material não usado precisa ser `REJECTED`, `ATTEMPTED_BLOCKED` ou `NOT_APPLICABLE` com justificativa. Ausência de dado após tentativa honesta é aceitável; ausência de esforço não é.
- **Proteção:** “usar mais recursos” não significa instalar mais bibliotecas nem adicionar efeitos sem função. Factualidade, segurança, privacidade, acessibilidade, performance e isolamento do cliente continuam com precedência.
- **Propagação oficial:** regra adicionada a `AGENTS.md`, contrato de execução, Lifecycle, Skills Governance, Premium Acceptance, Capability Palette, New Client Playbook, Creative Direction, Autonomy Addendum e skills de Experience Design Max, Art Direction e Autonomous Pipeline.
- **Runtime:** mudança exclusivamente de governança/documentação; nenhuma landing, CTA, funil, WhatsApp, asset ou identidade pública foi alterada nesta rodada.

## 2026-09-21 — varredura R3 · inteligência profunda para novas landing pages

- **Tarefa:** revarrer as referências do material RD Station “34 Exemplos de Landing Pages que convertem” e somar conhecimento atual sem substituir contratos existentes.
- **Princípio:** `SOME = SOMAR/AGREGAR`; R1/R2, Blueprint, Creative Direction, Premium Acceptance, Unique Composition, Funnel, SEO, Privacy, Accessibility, Performance e quality gates permanecem válidos.
- **Pesquisa:** 25 referências nomeadas reavaliadas; 23 continuam com presença oficial atual resolvida, UNIFACIG permanece `OFFICIAL_PARTIAL` para a campanha exata e Ext Trade Tech permanece `REFERENCE_ONLY` por ausência de domínio atual resolvido com segurança.
- **R3 agregada:** `pageMode`, `decisionVelocity`, `informationScent`, `selfSegmentation`, `contextCarryover`, `commitmentLadder`, `claimEvidenceGraph`, `riskAdjustedPersuasion`, `actionStateModel`, `humanEscalationPolicy`, `responseExpectationContract`, `freshnessPolicy`, `navigationLeakagePolicy`, `mobileDecisionBudget` e `experimentReadiness`.
- **Gates novos:** velocidade de decisão, scent, auto-segmentação, carryover, claim/evidence, risco, expectativa pós-conversão, freshness, leakage, orçamento mobile, coerência ponta a ponta e experiment readiness.
- **Adoção:** padrão normativo, playbook, Blueprint, Creative Direction e skills `0web-portfolio-autonomous-pipeline`, `0web-portfolio-art-direction` e `0web-experience-design-max` passaram a exigir a avaliação aditiva V3 antes da composição de novos projetos.
- **Proteções:** nenhum template visual foi criado; nenhum claim externo foi promovido para clientes; nenhuma regra de isolamento de funil/WhatsApp foi alterada.

## 2026-09-20 — varredura R2 · 25 referências e parâmetros de decisão

- **Tarefa:** completar a varredura marca a marca do material RD Station e transformar os achados em parâmetros aditivos para novas landing pages.
- **Cobertura:** 25 referências nomeadas registradas em ledger próprio; 23 presenças oficiais atuais acessíveis, 1 revalidação parcial (UNIFACIG) e Ext Trade Tech mantida como `REFERENCE_ONLY` por ausência de resolução oficial atual segura.
- **Novos parâmetros:** origem/intenção do tráfego, tipo de oferta, complexidade/riscos, incertezas, decision aids, demonstração de valor, profiling progressivo/finalidade por campo, transparência, localidade/viabilidade, continuidade multicanal, pós-conversão e mensuração.
- **Gates adicionados:** continuidade de contexto, finalidade de campo, decision aid, location fit, transparência operacional, continuidade cross-channel e resolução da fonte atual.
- **Integração:** Research Intelligence, Creative Direction, Art Direction skill, Experience Design Max, Blueprint e pipeline autônomo passam a ler o perfil de decisão antes de definir composição.
- **Regra:** SOME = somar/agregar; nenhuma referência vira template e nenhum claim externo entra sem provenance/evidência.

## 2026-09-20 — Pesquisa profunda de landing pages · corpus RD Station 34 + sites atuais

- **Tarefa:** fazer nova varredura aditiva (“somar/agregar, nunca substituir”) sobre os 34 exemplos de LP enviados e revalidar as marcas/páginas oficiais ainda acessíveis.
- **Corpus:** RD Station, Lexos, Suri Shop, Dinbrasil, Cristallux, Grupo Paraíso, SENAI/educação, UNIFACIG, Sincor-SP, NR, FAISP, Mercafacil, Dígitro, Cocari, Psicologus, Biscoitê, Suprimed, Lavland, Hemocord, PSG Academy, Fibercom e LOCLAV; campanhas/templates sem URL pública atual foram tratados apenas pelo material-fonte, sem inferência.
- **Achado:** não existe estrutura universal curta/longa. Profundidade, prova, CTA, formulário e ordem narrativa precisam seguir estágio do funil, risco da decisão, audiência e quantidade de evidência.
- **Padrão novo:** criado `PORTFOLIO_LANDING_RESEARCH_INTELLIGENCE_STANDARD.md` com `LandingIntentProfile`, oito arcos narrativos, gates de clareza/fricção/prova/continuidade, parâmetros de densidade e baseline técnico de performance/acessibilidade/schema.
- **Integração:** skill autônoma, adendo de autonomia e router `AGENTS.md` passam a exigir essa inteligência antes da composição visual de projeto novo.
- **Proteções:** referências servem para repertório e CRO; continuam proibidos clone visual, reutilização de identidade/assets e claims sem evidência. Funil individual e contato server-side permanecem inalterados.
- **Runtime:** zero mudança em páginas públicas, CTAs, WhatsApp, catálogo ou componentes nesta rodada documental.

## 2026-09-20 — fechamento canônico · Catharine Lima Studio

- **Tarefa:** consolidar em uma única fonte o estado publicado da Catharine, sem reabrir auditoria nem alterar a experiência do cliente.
- **Governança/skills:** nenhuma skill externa nova instalada; revisão apoiada no roteamento e padrões canônicos de lifecycle, provenance de mídia, quality gates, conversão/funil e isolamento por cliente já documentados em `AGENTS.md` e `docs/AGENT_SKILLS_GOVERNANCE.md`.
- **Achados:** a implementação canônica já estava em `main`; a branch histórica `feat/catharine-lima-studio-publish-20260920` estava divergida (6 à frente / 19 atrás) e não deve ser mesclada. Facebook identificado mas não ingerível; nenhuma mídia social foi copiada ou falsamente apresentada como real.
- **Documentação:** criado media plan canônico e relatório de fechamento; o contrato de execução passou a exigir revalidação de `origin/main` imediatamente antes de merge/publicação para impedir branch stale ou slug duplicado.
- **Lifecycle:** não houve enrollment retroativo no manifesto gerenciado nesta rodada documental, pois isso ativaria gates estruturais adicionais sem a correspondente migração de registry/quality matrix. A decisão e o próximo passo opcional ficaram explicitamente registrados no relatório de fechamento.
- **Runtime:** zero alteração em layout, textos públicos, SEO, assets ativos, funil, WhatsApp ou rotas.

## 2026-09-13 — matriz visual do convite ADHONEP Curitiba

- **Tarefa:** integrar ao projeto a referência visual enviada pelo responsável.
- **Skills:** roteamento 0WEB, direção de arte de portfólio, design system e quality gates.
- **Aplicação:** a matriz foi recomposta em uma nova cena editorial de sala executiva vazia, em navy, dourado, vidro e pedra, sem texto, marcas ou pessoas identificáveis.
- **Proteções:** a imagem está classificada como `BRAND_COMPOSITION`, não como prova documental; conteúdo, funil e zona institucional permaneceram inalterados.
- **Validação:** tipagem, boundaries, privacidade, viewport desktop/mobile e build.

## 2026-09-13 — painel, publicação protegida, captação e mídia editorial

- **Tarefa:** consolidar projetos legados e gerenciados no painel, expor perfil de
  qualidade, proteger a publicação unitária por gates e criar captação e geração
  de mídia sem inventar provas.
- **Skills:** roteamento 0WEB, direção de arte, design system, acessibilidade,
  qualidade de interface, lifecycle e integridade de dados do portfólio.
- **Aplicação:** 91 projetos visíveis; publicação bloqueada por conteúdo, qualidade,
  conformidade ou destino ausente; captação com três origens mensuráveis; gerador
  administrativo de rascunhos para hero, social, seções e variações.
- **Proteções:** Mestre dos Serviços não foi publicado; nenhum destino ambíguo foi
  confirmado; imagens geradas não são aplicadas automaticamente; zona institucional
  e composições dos clientes permaneceram intactas.
- **Validação:** tipagem, testes de destino, boundaries, navegação autenticada e uma
  geração real passaram sem erro.

## 2026-09-12 — vida visual e motion da Home2 · rodada 2

- **Tarefa:** corrigir mídia invisível e enriquecer profundidade, transições,
  microinterações e narrativa de scroll somente em `/home2`.
- **Skills efetivamente aplicadas:** `0web-skill-router`, `0web-skill-discovery`,
  `0web-design-system`, `0web-ui-quality-gates`, `docs/design/MOTION.md`, revisão
  HIG de foco/movimento e limites do contrato global de performance.
- **Aplicação:** motion fail-open, imagens editoriais reais, CTA flutuante oficial,
  parallax limitado ao desktop, reveal por contexto, menu escalonado, foco visível,
  conteúdo integral e estático em `prefers-reduced-motion`.
- **Proteções:** nenhuma alteração em `/`, `/portfolio/:slug`, funis, SEO global,
  dependências, identidade institucional congelada ou publicação.

## 2026-09-12 — convergência visual isolada da Home2

- **Tarefa:** aproximar composição, proporção, ritmo e motion da rota experimental
  `/home2` à referência WCRIA, sem copiar marca, textos, imagens ou dados.
- **Skills:** `0web-skill-router`, `0web-portfolio-art-direction`,
  `0web-design-system`, motion acessível e `0web-ui-quality-gates`.
- **Direção:** home institucional editorial e cinematográfica; hero tipográfico,
  montagem assimétrica, serviços sem aparência SaaS, mídia full-bleed e capítulos
  claros/escuros com motion contextual exclusivo.
- **Proteções:** `/`, `/portfolio/:slug`, estilos globais, identidade congelada e
  funis de clientes permaneceram fora do escopo; nenhuma dependência foi adicionada.

## 2026-09-09 — capas reais priorizadas por visita

- **Tarefa:** continuar a substituição de capas provisórias usando a audiência
  real do portfólio como critério de prioridade.
- **Skills:** `0web-skill-router`, direção editorial de capas, privacidade de
  mídia e quality gates do portfólio.
- **Mudanças:** Route 66 passou a usar a fotografia real do interior já enviada;
  Estrutura Nacional passou a usar a fotografia real tratada da sede.
- **Autenticidade:** nenhuma arte gerada foi reclassificada como foto e nenhum
  asset de outro cliente foi reutilizado. Itens sem fonte oficial segura seguem
  no backlog editorial.
- **Zona congelada:** nenhum arquivo institucional da 0WEB foi alterado.

## 2026-09-09 — correção determinística da trava de marca

- **Tarefa:** corrigir a falha do `prebuild` na integridade institucional sem
  alterar a logo, o cabeçalho, o rodapé ou a aparência global da 0WEB.
- **Causa comprovada:** cinco hashes foram gravados incorretamente no commit que
  criou o congelamento; os arquivos atuais já possuíam esses mesmos conteúdos no
  commit imediatamente anterior e não sofreram mudanças posteriores.
- **Correção:** o manifesto foi sincronizado com os conteúdos legítimos já
  existentes, preservando o hash correto do PNG oficial.
- **Prevenção:** a mesma validação obrigatória do build/CI agora também roda no
  pre-commit, sem bypass, para impedir que uma divergência chegue novamente à
  etapa de publicação.
- **Skills:** `0web-skill-router`; investigação de bug e governança de marca.

## 2026-09-08 — zona institucional 0WEB congelada

- **Decisão oficial:** logo, fonte, `Header`, `Footer`, `BrandLogo`, estilos
  globais e respectivos manifests da 0WEB não podem ser alterados por ciclos
  de portfólio ou manutenção de clientes.
- **Skills aplicadas:** `0web-skill-router`, `0web-skill-discovery`,
  `0web-design-system` e `0web-ui-quality-gates`.
- **Trava técnica:** o manifesto de integridade agora protege o PNG original,
  a referência do asset, os componentes institucionais e `src/styles.css`;
  o gate roda no prebuild e no CI.
- **Exceção:** somente autorização explícita do responsável, changelog e
  revisão visual da raiz permitem atualizar essa zona.

## 2026-09-08 — restauração da marca 0WEB e reconstrução do Dentinho

- **Tarefa:** corrigir a regressão visual posterior à publicação do Brutus sem
  alterar conteúdo ou identidade de outros clientes.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`,
  `0web-portfolio-art-direction`, `0web-design-system`,
  `0web-ui-quality-gates` e `imagegen`.
- **Marca raiz:** recuperado o arquivo PNG original da 0WEB (900×277),
  versionado em `public/0web-logo.png`; removida a reconstrução SVG que havia
  substituído a arte institucional. O manifesto de integridade agora protege
  o arquivo original correto.
- **Auto Socorro Dentinho:** removida a combinação inválida de variáveis CSS
  que deixava o texto claro sem contraste; a página foi recomposta com
  identidade naval/laranja, hierarquia própria, imagens conceituais exclusivas
  de diagnóstico e funil individual preservado.
- **Transparência de mídia:** as duas imagens novas são identificadas na página
  como composição conceitual, sem alegar representar pessoas, oficina ou
  serviços documentais do cliente.

## 2026-09-08 — Auto Socorro Dentinho

- Projeto real integrado à `main` com identidade, capa, logo, funil, SEO e registro de catálogo próprios.
- Skills aplicadas: `0web-skill-router`, discovery, direção de arte, design system e quality gates.
- Publicação feita somente no repositório oficial `zeroweb-2026`.

## 2026-09-08 — Your Brutus Burguer

- Criação de `/portfolio/your-brutus-burguer` com `0web-skill-router`, discovery, direção de arte, design system, quality gates e imagegen.
- Direção: rota noturna editorial; as artes geradas são composição de marca, não prova documental.
- Entregues: página própria, logo conceitual, OG, cartão, panfleto, catálogo, copy de divulgação, motion e funil individual server-side.
- Gates executados: boundaries, catálogo, assets, scaffold, meta e build; avisos de rota legada não pertencem a esta entrega.

## 2026-09-07 — sincronização determinística do seed administrativo

- Classificação: correção de build/governança; aplicado `0web-skill-router` e o
  contrato canônico de conformidade do portfólio.
- Regenerado `portfolio-admin-seed.json` após o gerador social preencher os
  `socialVersion` derivados dos arquivos JPEG de 21 projetos.
- A causa foi restrita a dados gerados desatualizados; nenhuma página, rota,
  identidade, funil, contato ou regra comercial foi alterada.
- A validação integral também detectou `atendimento` fora do vocabulário
  canônico de intenções no Centro Mega; o valor foi normalizado para `contato`,
  preservando integralmente os textos e a experiência do funil existente.

## 2026-09-06 — auditoria geral de qualidade e sincronização

- Auditoria profunda do catálogo canônico: **83/83** projetos isolados, com
  logos, ícones sociais, contratos de identidade, metadados, funis e presença
  validados sem falhas bloqueantes.
- Sincronizado o seed administrativo versionado (`portfolio-admin-seed.json`)
  com os registries atuais; o check determinístico voltou a passar para os 83
  projetos.
- Corrigida a imagem hero de LK Alvenaria com `fetchPriority="high"` e
  removido do texto público o exemplo de telefone que acionava o scanner de
  privacidade.
- Typecheck passou. O build de produção iniciou corretamente, mas excedeu o
  limite de memória do processo durante a compilação Nitro; os avisos de
  `inputValidator()` e diretivas `use client` pertencem às dependências e ficam
  registrados para atualização controlada.
- Backlog editorial identificado: 38 capas ainda pendentes de origem, 7 artes
  com contato/PII embutido e 14 sem asset real confirmado. Esses itens não
  quebram rotas nem WhatsApp, mas devem receber revisão visual e novas capas
  sociais autorais em uma rodada dedicada.

## 2026-09-06 — frente editorial e fila de capas

- O painel de originalidade agora mostra a próxima ação recomendada por status
  de capa (`CONTACT_OR_PII`, `PROMOTIONAL_MATERIAL`, `LOGO_ONLY`, `NO_REAL_ASSET`,
  `UNCERTAIN_ORIGIN` e `NEEDS_CROP`).
- Criado `docs/PORTFOLIO_EDITORIAL_REMEDIATION.md` com a fila priorizada e o
  critério de aceite para transformar pendências em capas editoriais válidas,
  sem apresentar arte gerada como prova real do cliente.

## 2026-09-06 — auditoria crítica de runtime e regressões

- Reexecutada a inspeção de runtime em viewport mobile e desktop com Chromium
  headless local: **83/83 páginas renderizadas, P0 = 0**; os quatro P0
  anteriores eram evidência stale gerada quando o navegador não conseguia
  iniciar no Windows.
- Corrigida a dependência de logo 0WEB hospedada em `/__l5e`: existe agora
  fallback SVG versionado no Git, usado também por `BrandLogo` e `Header`,
  eliminando imagem quebrada em ambientes locais/CI.
- Corrigido overflow mobile detectado em Paraíso do Hot Dog.
- Regenerados e validados os registros de quizzes, seed administrativo,
  originalidade, qualidade visual e runtime.
- Gates atuais: typecheck OK; 83 catálogos/assets/logos; 222 rotas; privacidade
  pública OK; performance de imagens OK; visual quality enforce com P0 = 0.
- Permanecem como backlog P1 editorial: 14 crops severos, 12 capas sem
  dedicação, 6 baixa resolução e 6 pares de composição com similaridade alta.

## 2026-09-02 — catálogo por segmentos e ramos existentes

- A navegação de `/portfolio/` passou a derivar todos os segmentos diretamente do catálogo canônico.
- Incluído filtro de ramos, alimentado apenas pelas tags já cadastradas em cada projeto; não há categorias ou negócios inventados.

## 2026-09-02 — HBK Iluminação LED Atacadão

- Publicado o projeto real `/portfolio/hbk-iluminacao-led` com marca, capa social e Kit de Presença exclusivos.
- Aplicados catálogo, conversão, narrativa, funil, privacidade e SEO regional para soluções LED voltadas a obras e reformas.

## 2026-09-02 — JC Revestimentos

- Publicado o projeto real `/portfolio/jc-revestimentos` com marca, imagem social e Kit de Presença exclusivos.
- Aplicados os padrões de catálogo, privacidade, conversão, narrativa, funil e SEO regional para Uberaba, Curitiba.

## 2026-09-01 — Denise Gomes · Psicóloga

- **Projeto real publicado:** nova rota canônica `/portfolio/denise-gomes-psicologa`
  para atendimento e avaliação psicológica de adultos em São José dos Pinhais.
- **Skills aplicadas:** `sites-building`, `imagegen`, `0web-skill-router`,
  `0web-skill-discovery`, `0web-design-system` e `0web-ui-quality-gates`, com
  revisão pelos padrões de cliente, presença, conversão, narrativa, funil,
  acessibilidade, responsividade e motion.
- **Identidade exclusiva:** marca própria em violeta, lavanda e verde-sálvia;
  foto enviada foi recortada para remover o contato direto do bundle e recebeu
  imagem OG horizontal 1200×630 exclusiva.
- **Conversão e conteúdo:** hero orientado ao acolhimento, temas confirmados
  (ansiedade, burnout e relacionamentos), fluxo de avaliação, Instagram real,
  funil individual e divulgação exclusiva, sem preço, depoimento ou promessa
  clínica inventada.
- **Kit de presença:** cartão e panfleto são renderizados com a logo, a imagem
  social, os serviços e a região do próprio slug.

## 2026-09-01 — capa do Galileu e prioridade visual do catálogo

- **Galileu:** confirmada a arte oficial enviada como hero do projeto e definida
  a imagem social horizontal própria como capa explícita do catálogo.
- **Catálogo global:** projetos sem `image` explícita agora priorizam a imagem
  social/OG do próprio slug; a logo fica como fallback, evitando capas cortadas
  ou ampliadas como se fossem fotografias.
- **Skill aplicada:** `sites-building`, preservando a arquitetura existente e a
  publicação exclusiva pelo repositório oficial na `main`.

## 2026-09-01 — ordem do conteúdo, autenticidade e capas únicas do portfólio

- **Correção estrutural:** `PortfolioStandardShell` agora apresenta o bloco
  “Sobre o projeto” no início, envolve o conteúdo do cliente em uma fronteira
  única, oculta rodapés legados e encerra cada página com um único rodapé
  canônico após o Kit de Presença.
- Controles flutuantes observam exclusivamente o rodapé canônico
  (`data-portfolio-canonical-footer`), evitando sobreposição e falsos gatilhos
  causados por rodapés legados ocultos.
- **Autenticidade pública:** os 62 registros do catálogo foram normalizados
  como projetos reais, sem selos ou descrições de “amostra/conceito”; copy de
  prova e CTAs também foram particularizados para cada slug.
- **Capas e identidade:** capas OG geradas para lotes legados passaram a usar
  ilustração relacionada ao segmento, nome, cidade e serviços do próprio
  projeto; nenhuma capa aponta para `/images/concepts/` ou é compartilhada.
- **Conteúdo legado:** removidos placeholders “Substitua por...” e linguagem de
  conceito nas páginas de brechós, alimentação e pizzaria; a seção de papelaria
  da SOS agora descreve o Kit de Presença sem atribuir aprovação inexistente.
- **Skills/padrões:** `sites-building` (arquitetura de site existente),
  `0web-skill-router`, `0web-skill-discovery`, `0web-design-system`,
  `0web-ui-quality-gates`, `PORTFOLIO_CLIENT_STANDARD`,
  `PORTFOLIO_PRESENCE_KIT_STANDARD`, `PORTFOLIO_CONVERSION_INTELLIGENCE_STANDARD`
  e `PORTFOLIO_CONVERSION_NARRATIVE_STANDARD`.

## 2026-09-01 — Liz Moraes Nail Designer

- **Adição:** projeto oficial e público `/portfolio/liz-moraes-nail-designer` para manicure, pedicure, spa dos pés, esmaltação em gel e molde F1 no Centro de São José dos Pinhais.
- **Identidade:** logo exclusiva e prévia social horizontal geradas com `imagegen`, além da arte de serviços fornecida pelo negócio; paleta preto, rosé e rose-gold coerente com a marca.
- **Conversão:** quiz de agendamento próprio, CTAs por etapa, prova social e narrativa sem misturar segmentos; divulgação exclusiva do projeto.
- **Proteção:** telefone operacional não é embutido no bundle público; preços e endereço exibidos são somente os dados fornecidos no material do cliente.

## 2026-09-01 — L&J Cleaning

- **Adição:** projeto oficial `/portfolio/lj-cleaning` para higienização de sofás, limpeza automotiva, colchões, tapetes, carpetes e puffs.
- **Identidade:** logo própria em azul e laranja, com a arte fornecida pelo negócio vinculada como imagem principal.
- **Conversão:** funil, narrativa e divulgação exclusivos; telefone operacional permanece somente no servidor.

## 2026-09-01 — Galileu Locação de Brinquedos

- **Adição:** projeto oficial `/portfolio/galileu-locacao-brinquedos` para locação de tobogã inflável, cama elástica, piscina de bolinhas e outras atrações para festas.
- **Identidade:** logo própria gerada com `imagegen`, com paleta azul, amarela e multicolorida coerente com a arte fornecida.
- **Conversão:** funil, narrativa, divulgação e CTA exclusivos; telefone operacional permanece somente no servidor.

## 2026-09-01 — MIRO TECH

- **Adição:** projeto oficial `/portfolio/miro-tech` para manutenção de TVs, computadores, micro-ondas e recuperação de dados em São José dos Pinhais.
- **Identidade:** logo própria em preto, branco e verde-limão, com arte fornecida pelo negócio como hero.
- **Conversão:** funil, narrativa e divulgação exclusivos, com seção de presença digital preparada para futuras redes sociais oficiais.
- **Proteção:** telefone operacional permanece somente no servidor; nenhum preço, avaliação, depoimento ou promessa adicional foi inventado.

## 2026-09-01 — Premium Envelopamentos

- **Adição:** projeto oficial `/portfolio/premium-envelopamentos` para plotagem de móveis, envelopamento de geladeiras e comunicação visual em Curitiba e região.
- **Identidade:** logo própria gerada com `imagegen`, hero fornecido pelo negócio e galeria complementar coerente com o serviço.
- **Conversão:** CTA/funil exclusivo, narrativa própria, divulgação exclusiva e bloco do Instagram oficial `premiumenvelopamentos`.
- **Proteção:** telefone operacional permanece somente no servidor; a página não inventa preço, avaliação, depoimento ou promessa além dos dados fornecidos.

## 2026-09-01 — padrão de conversão e inteligência de portfólios

- **Classificação:** `portfolio-client-site`, `funnel`, `content/SEO`, `accessibility-fix`, `docs`.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates` e revisão de referência em navegador.
- **Alteração:** formalizada a sequência de conversão (benefício, dois CTAs, serviços, prova real, oferta confirmada e CTA final), leitura semântica por mecanismos/LLMs e a regra de que links sem URL pública real devem abrir o funil seguro do próprio cliente.

## 2026-09-01 — padrão de Kit de Presença

- **Classificação:** `docs`, `portfolio-client-site`, `content/SEO`.
- **Skills:** `0web-skill-router`, `0web-design-system` e `0web-ui-quality-gates`.
- **Alteração:** formalizado o contrato para copy exclusiva, imagem social própria e mockups conceituais de cartão/panfleto por cliente, incluindo o cadastro mínimo para lotes de comércios sem presença digital.

## 2026-09-01 — compartilhamento promocional e galeria de portfólios

- **Classificação:** `portfolio-client-site`, `component-refactor`, `content/SEO`, `accessibility-fix`.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates` e `imagegen`.
- **Direção:** catálogo como galeria visual, com cards orientados pela imagem e ações secundárias compactas; em cada site, o botão universal permanece discreto para não competir com o CTA do cliente.
- **Alterações:** uma fonte canônica gera a mensagem de divulgação com nome, resumo, tags e URL do cliente; o botão copia essa mensagem no site individual e no card do catálogo. A&G Electrical Services recebeu nova arte social editorial, substituindo o recorte de documento técnico.
- **Validação:** `validate-portfolio-assets`, `validate-portfolio-boundaries`, `validate-portfolio-catalog` e `validate-portfolio-meta` aprovados. Não há Bun funcional neste ambiente para executar a suíte completa/build; o CI permanece responsável por esses gates.

## 2026-08-30 — ciclo 1: segurança, RLS e governança de dados

- **Classificação:** `backend/RLS`, `dashboard`, `bugfix`, `docs`.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`, `supabase` e `pdf`. Nenhuma skill externa foi instalada: o catálogo local cobre o escopo e fontes de marketplace não adicionariam controle verificável.
- **Achado global:** `listServiceCatalog` usava cliente privilegiado de servidor sem middleware de sessão. Agora exige usuário autenticado e super administrador, preservando a RLS como defesa em profundidade.
- **RLS:** importada a migration `20260830034105_06cdf2fa-f0ef-49c1-a8bc-e1d34a07cdec.sql`, que restringe leitura de `service_catalog` e consolida UPDATE autorizado em `lead_submissions`.
- **Governança:** criada a rota protegida `/app/auditoria/acessos`; CRM e catálogo registram metadados de leitura/escrita em `audit_logs`, sem repetir PII ou conteúdo de notas.
- **Teste:** adicionado `tests/rls/sensitive_data_access.test.ts` e `test:rls-sensitive`. Exige credenciais de ambiente de teste e faz limpeza em `finally`; sem service role retorna `SKIP`, nunca aprovação implícita.
- **Reescaneamento:** `scan-source-privacy` aprovado; `validate-client-privacy` aprovou o bundle público, com dois avisos confinados a chunks administrativos. A auditoria de dependências ficou pendente porque este ambiente não dispõe de Bun/npm funcional e o projeto usa `bun.lock`.
- **PDF:** `output/pdf/relatorio-seguranca-ciclo-1-2026-08-30.pdf` criado, renderizado e revisado visualmente em duas páginas.

## 2026-08-30 — ciclo de reconciliação Lovable e blindagem do portfólio

- **Tarefa:** reconciliar as alterações feitas pelo Lovable, impedir regressões globais e avançar o ciclo de performance, SEO e qualidade de `/portfolio`.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, Apple HIG/accessibility, React Best Practices e Browser QA.
- **Reconciliação:** `santos-montador-de-moveis` confirmado nos contratos de cliente, catálogo e assets, com funil e prova social próprios; 30 sites independentes permanecem parametrizados.
- **Correções:** busca SSR de `/portfolio` passou a usar search params validados pela rota, eliminando mismatch de hidratação; filtragem/ordenação foram memorizadas e diferidas; apenas a primeira imagem recebe prioridade; logo da Águia Sul passou pelo componente otimizado; favicons pesados de Renata Beauty foram trocados por WebP.
- **Dependências:** `@tanstack/react-router-ssr-query` foi fixado em `1.167.1`, `@tanstack/query-core` foi declarado diretamente em `5.101.4` e o `package-lock.json` regenerado para ficar consistente com o `bun.lock`, evitando versões duplicadas ou incompatíveis no build SSR.
- **Resiliência:** o scanner de privacidade ganhou fallback de leitura direta de `src/` quando o índice Git do OneDrive estiver indisponível.
- **Validação:** TypeScript; build client/SSR; boundaries, catálogo, meta, scaffold, standards, performance, assets e privacidade; auditoria local de indexabilidade 30/30; QA visual mobile de catálogo, Santos e Chyrley sem overflow, funil cruzado ou sobreposição no crédito 0WEB.

## 2026-08-28 — novo portfolio Açaí Total Araucária

- Página de delivery para copões e litrões de açaí em Araucária.
- Cardápio digital, CTA de pedido, motion, SEO local, prova social e funil próprio.
- Fotos e logo fornecidas otimizadas em WebP; telefone protegido em `ACAI_TOTAL_ARAUCARIA_WHATSAPP_NUMBER`.

## 2026-08-28 — novo portfolio Mary Diarista

- Página para diárias, pós-obra, pós-mudança e organização em Curitiba.
- Agenda parametrizada para quintas-feiras, clientes semanais, quinzenais e atendimentos esporádicos.
- Arte otimizada em WebP, funil individual, prova social, SEO local e motion mobile-first.
- Telefone protegido server-side em `MARY_DIARISTA_WHATSAPP_NUMBER`.

## 2026-08-28 — novo portfolio Eisenfer Tubos e Aços

- Página de catálogo B2B para tubos, perfis, chapas e telhas metálicas em São José dos Pinhais.
- Skills: `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, otimização mobile-first.
- Artes reais otimizadas em WebP, funil de cotação, prova social, SEO local, catálogo e links oficiais.
- Telefone protegido server-side em `EISENFER_TUBOS_ACOS_WHATSAPP_NUMBER`.

## 2026-08-28 — novo portfolio Eletro Soluções Eficazes

- Página para instalações, iluminação, manutenção e automação elétrica em Pinhais e região.
- Skills: `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, performance mobile-first.
- Arte fornecida otimizada em WebP, funil individual, prova social, SEO local e Instagram oficial.
- Telefone protegido server-side em `ELETRO_SOLUCOES_EFICAZES_WHATSAPP_NUMBER`.

## 2026-08-28 — novo portfolio Eletrovale Eletromecânica

- Página industrial para manutenção e rebobinamento de bombas, motores, motoredutores e motofreios.
- Skills: `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, performance mobile-first.
- Foto real otimizada em WebP, funil individual, prova social, SEO local e canais oficiais.
- Telefone protegido server-side em `ELETROVALE_ELETROMECANICA_WHATSAPP_NUMBER`.

## 2026-08-28 — novo portfolio Águia Sul Sinalização

- **Tarefa:** criar presença B2B para pintura e sinalização horizontal em Curitiba e região.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, otimização mobile-first.
- **Alterações:** página exclusiva com motion, logo fornecida otimizada em WebP, serviços de estacionamento/pintura industrial, funil, prova social, SEO local e catálogo.
- **Privacidade:** telefone/e-mail não entram no bundle; produção requer `AGUIA_SUL_SINALIZACAO_WHATSAPP_NUMBER` server-side.

## 2026-08-28 — novo portfolio Diego Montador de Móveis

- **Tarefa:** criar site independente para montagem/desmontagem de móveis, consertos e instalações no Sítio Cercado, Curitiba.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, `imagegen`, performance mobile-first.
- **Alterações:** página exclusiva com motion, capa editorial gerada e otimizada em WebP, catálogo/SEO/sitemap, funil individual, prova social e popup de captação 0WEB.
- **Privacidade:** telefone não entra no bundle; produção requer `DIEGO_MONTADOR_MOVEIS_WHATSAPP_NUMBER` server-side.

## 2026-08-28 — novo portfolio Espaço CIH & LUH

- **Tarefa:** criar site para o casal das unhas, com alongamento em gel, reconstruções, pedicure e cuidados podológicos.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, performance mobile-first.
- **Alterações:** oferta de 10% OFF para as 10 primeiras clientes, arte fornecida otimizada em WebP, CTA/funil próprio, prova social, SEO, sitemap e assets por cliente.
- **Privacidade:** telefone não entra no bundle; destinatário será resolvido por secret server-side `ESPACO_CIH_LUH_WHATSAPP_NUMBER`.

## 2026-08-28 — atualização promocional Renata Beauty

- **Tarefa:** atualizar oferta de extensão de cílios para Volume Brasileiro, Egípcio ou Fox Eyes por R$ 100,00.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, otimização mobile-first.
- **Alterações:** nova arte promocional em WebP aplicada ao hero e aos metadados sociais, copy de oferta atualizada e CTA preservado.

## 2026-08-28 — novo portfolio Salão da Marcia

- **Tarefa:** criar site local de beleza em Cidade Jardim, São José dos Pinhais, com depilação, cabelos, pé e mão.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, performance mobile-first.
- **Alterações:** componente exclusivo, três artes fornecidas otimizadas para WebP, CTA/funil próprio, prova social, SEO, sitemap e assets por cliente.
- **Privacidade:** telefone não entra no bundle; destinatário será resolvido por secret server-side `SALAO_DA_MARCIA_WHATSAPP_NUMBER`.

## 2026-08-28 — novo portfolio No Brilho Higienização

- **Tarefa:** criar site local para higienização profissional de estofados a domicílio em São José dos Pinhais.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, performance mobile-first.
- **Alterações:** componente exclusivo, arte fornecida otimizada para WebP, CTA/funil próprio, prova social, SEO, sitemap e assets por cliente.
- **Privacidade:** telefone não entra no bundle; destinatário será resolvido por secret server-side `NO_BRILHO_HIGIENIZACAO_WHATSAPP_NUMBER`.

## 2026-08-28 — novo portfolio Ecommerce On

- **Tarefa:** criar site de cliente para agência digital com SEO, e-commerce, mídia, conteúdo e automação.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, performance mobile-first.
- **Alterações:** componente exclusivo com imagens fornecidas, CTA/funil próprio, prova social, SEO, sitemap e assets WebP.
- **Privacidade:** telefones das filiais não entram no bundle; destinatários serão resolvidos por secret server-side `ECOMMERCE_ON_WHATSAPP_NUMBER`.
- **Validação:** executar validadores de catálogo, boundaries, assets e TypeScript antes do merge.

## 2026-08-28 — novo portfolio Paulo Mestre de Obras

- **Tarefa:** criar site de cliente para pedreiro, azulejista, construção civil, reformas e reparos.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, performance mobile-first.
- **Alterações:** componente exclusivo, imagem anexada otimizada para WebP, CTA/funil próprio, prova social, SEO, sitemap e assets por cliente.
- **Privacidade:** telefone não entra no bundle; destinatário será resolvido por secret server-side `PAULO_MESTRE_DE_OBRAS_WHATSAPP_NUMBER`.
- **Validação:** executada após integração do catálogo, rota, assets e migration.

## 2026-08-28 — novo portfolio Lucas Arruma Máquina de Lavar

- **Tarefa:** criar site de cliente para diagnóstico, conserto e manutenção de máquinas de lavar.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, imagegen/performance mobile-first.
- **Alterações:** componente exclusivo, imagem anexada otimizada para WebP, CTA/funil próprio, prova social, SEO, sitemap e assets por cliente.
- **Privacidade:** telefone não entra no bundle; destinatário será resolvido por secret server-side `LUCAS_ARRUMA_MAQUINA_LAVAR_WHATSAPP_NUMBER`.
- **Validação:** executada após integração do catálogo, rota, assets e migration.

## 2026-08-28 — novo portfolio Chyrley Doces & Festas

- **Tarefa:** criar site de cliente para bolos, kits festa, salgados, docinhos e Copo da Felicidade em Rio Bonito.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, imagegen e performance mobile-first.
- **Alterações:** slug `confeitaria-chyrley`, componente exclusivo, capa e galeria com imagens reais anexadas, imagem complementar gerada sem texto, CTA/funil próprio, prova social, SEO, sitemap e assets WebP.
- **Conteúdo:** hero de conversão, ofertas, galeria, modalidades de retirada/envio, pagamento e fluxo de encomenda.
- **Privacidade:** telefone não entra no bundle; destinatário será resolvido por secret server-side `CONFEITARIA_CHYRLEY_WHATSAPP_NUMBER`. Perfis sociais não foram inventados.
- **Validação:** pendente executar após preencher a secret de produção e validar migration no ambiente Supabase.

## 2026-08-28 — pedidos extensos sem rejeição no funil

- O contrato server-side de `answers.service` passou de 180 para 4000 caracteres, alinhado ao limite já aplicado ao `orderContext.order_items`.
- Novos leads registram `metadata_json.funnel_slug = portfolio-<clientKey>`, além do `client_key` e contexto estruturado.
- O painel prefere o slug persistido e mantém fallback compatível para leads anteriores.

## 2026-08-28 — paridade da prévia e mensagem final dos portfolios

- Corrigida a prévia “sua mensagem está personalizada”, que ainda usava copy antiga.
- Todos os `PortfolioCTAQuiz` passam a mostrar nome do cliente, URL completa, elogio “A página é linda, parabéns!” e localização estimada.
- Geo-IP silencioso passou a aceitar bairro (`district`/`suburb`/`neighborhood`) além de cidade e região; ausência de dado mantém fallback sem localização.
- O gerador final server-side recebeu a mesma frase, evitando divergência entre prévia e mensagem enviada.

## 2026-08-28 — painel de leads com contexto de pedido e cliente

- O funil de portfolio aceita `orderContext` estruturado e o Paraíso do Hot Dog envia itens, total, modalidade e observação em campos próprios.
- O painel identifica leads pelo slug virtual `portfolio-<clientKey>` e pelo nome do cliente, preservando o mecanismo compartilhado sem agrupar tudo como `funnel-service`.
- Filtros do painel aceitam os slugs virtuais sem alterar a consulta dos funis institucionais.

## 2026-08-28 — correção do pedido Paraíso do Hot Dog

- Removido truncamento fixo de 175 caracteres que cortava listas grandes, modalidade e total.
- A observação do carrinho (endereço, troco e instruções) passa a acompanhar o resumo enviado ao funil.
- O quiz usa `proposalKind: service`, evitando classificar pedidos como campanha/funnel-service genérico.

## 2026-08-28 — documentação consolidada da parametrização global

- **Tarefa:** documentar o contrato completo de `/portfolio/<slug>` e do CTA/funil.
- **Skills:** `0web-skill-router`, `0web-ui-quality-gates`, design system, acessibilidade, responsivo e performance.
- **Documentado:** shell compartilhado, isolamento de identidade, mensagem com nome/URL/elogio, geo-IP silencioso, resolução server-side, prova social, popup 0WEB, SEO, sitemap, assets, mídia, motion, performance, filtros e onboarding de novos clientes.
- **Validação:** boundaries, meta, assets, Schema.org, canonicals, rotas e `git diff --check`.

## 2026-08-27 — Fundação skills-first

**Task:** criar infraestrutura canônica de skills, registry, roteamento,
segurança e design docs para o ecossistema 0WEB.

**Skills considered:** frontend-design, ui-craft, apple-design-skill,
tasteful-ui, open-design, uxui-principles, ux-discovery, vercel agent-skills,
ui-ux-agent-skill-system, Figma MCP skills, K-Dense ui-ux-design.

**Skills used:** princípios de `frontend-design` (direção estética explícita,
anti-AI-slop), `ui-craft` (tokens, responsivo, motion, a11y, polish),
Apple HIG local (`.design-rules/`) para hierarquia, foco, estados e touch
targets, Vercel `composition-patterns`/`react-best-practices` para as regras de
API de componente e performance.

**Skills rejected:** downloads externos e ZIPs não auditados (risco de execução
de código de terceiros); `K-Dense ui-ux-design` (upstream indisponível);
Figma MCP (sem sessão desktop ativa neste ambiente).

**Changes:** `.agents/skills/{0web-skill-router,0web-design-system,0web-ui-quality-gates}`,
`docs/skills/*`, `docs/design/*`, seção de roteamento no `AGENTS.md`.

**Validation:** ver seção de execução no PR (typecheck, `bun test`,
`bun run validate:portfolio-boundaries`).

**Template para próximas tarefas**

```text
TASK:
SKILLS CONSIDERED:
SKILLS USED / WHY:
FINDINGS (CRITICAL/HIGH/MEDIUM/LOW):
CHANGES:
VALIDATION (comandos + saída real):
SKILLS REJECTED / REASON:
```

## Automação e validação de /portfolio

- Skills: `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`.
- Entregas: gerador `scaffold:portfolio`, validador estrutural
  `validate:portfolio-scaffold` (no prebuild), E2E de pop-up, regressão visual,
  auditoria axe-core, budgets Lighthouse ampliados, painel de performance dos
  portfólios e página viva do design system.
- Validação: `bun test` (183 pass), `validate:portfolio-boundaries`,
  `validate:portfolio-meta`, `validate:portfolio-scaffold`, typecheck e build.

## 2026-08-27 — Descoberta dinâmica de skills

**Task:** substituir o catálogo estático por um processo de descoberta, ranking,
revisão de segurança e composição dinâmica de skills.

**Changes:** nova skill `.agents/skills/0web-skill-discovery` (pipeline
TASK→CLASSIFY→FIND→RANK→SECURITY→SELECT→EXECUTE→CROSS-REVIEW→TEST→VISUAL QA→SHIP,
modelo de autoridade por camada, landing page policy evidence-first, regra
anti-redundância, cross-review); `Step 1.5` no `0web-skill-router`; novo vocabulário
de status e fila de auditoria em `docs/skills/REGISTRY.md`.

**Skills rejected:** nenhuma instalada nesta rodada — as 11 candidatas entram como
`SECURITY_REVIEW_REQUIRED`/`REFERENCE_ONLY`/`REDUNDANT` até revisão do repositório original.

**Validation:** `bun test` + typecheck (docs/skills only, sem impacto de runtime).

## Governança de skills + gates do pop-up

- Tarefa: dashboard de skills, relatório evidence-first, testes de pipeline,
  guardrails de landing, scanner de privacidade pré-build, métricas temporais,
  simulação/amostragem, canais de alerta e integração ao CI.
- Skills usadas: `0web-skill-router` (classificação e stack),
  `0web-design-system` (tokens e componentes dos painéis),
  `0web-ui-quality-gates` (estados, foco, alvos ≥44px, evidência),
  `.design-rules` Apple HIG (revisão de hierarquia e leitura).
- Skills rejeitadas: landing-page skills (tarefa não é landing) e todas as de
  status `SECURITY_REVIEW_REQUIRED`/`QUARANTINED` (sem auditoria da origem).
- Validação real: `bun test` 216 pass / 0 fail; `bunx tsgo --noEmit` limpo;
  `bun run build` com todos os gates OK e bundle público sem contatos;
  `bun run scan:source-privacy` OK; `bun run test:e2e:portfolio-popup`
  7 sites OK; verificação visual dos painéis sem erros de console.
- Relatório evidence-first: `docs/skills/evidence/popup-governanca.md`.

# 2026-08-27 — monitoramento e Lighthouse de portfólios

# 2026-08-27 — contrato canônico do catálogo

# 2026-08-27 — catálogo mobile-first (ciclo 3)

- `/portfolio` passou a derivar identidade, segmento e tipo do catálogo canônico.
- Adicionados filtro por tipo, ordenação A–Z, query params e carregamento incremental de cards.
- Mantido o fallback visual legado durante a migração de conteúdo, evitando regressão de imagens/copy.
- Gates de catálogo, boundaries, metadata e performance aprovados.

- Criado `src/config/portfolio-catalog.json` com metadados de descoberta para 10 itens.
- Adicionado `validate:portfolio-catalog` ao prebuild e ao workflow de gates.
- O gate verifica campos obrigatórios, slugs únicos/válidos, tags e cobertura de clientes registrados.
- A migração dos cards da rota para essa fonte única fica planejada para o próximo ciclo, evitando alterar dados históricos sem revisão.

- Skills aplicadas: `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates` e padrão oficial de clientes.
- Implementado: captura nativa de LCP/CLS/INP por slug, ingestão server-side limitada, Lighthouse CI para todos os slugs registrados e upload de relatórios JSON/HTML.
- Validação: `validate:portfolio-boundaries`, `validate:portfolio-meta` e `validate:portfolio-performance` aprovados. Build local iniciou e regenerou `routeTree.gen.ts`; typecheck completo ficou limitado pelo tempo do ambiente.
- Publicação: depende de `LHCI_TARGET_URL` apontando para o deploy/preview; nenhuma credencial ou deploy foi inventado.

# 2026-08-28 — catálogo canônico, Web Vitals e gates (ciclo 4)

## 2026-08-28 — novo portfolio LK Alvenaria

- **Tarefa:** criar site independente para construção civil, fundação, alvenaria, concretagem, revestimentos, drywall, calçadas e reformas.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, motion/responsivo e otimização mobile-first de imagens.
- **Alterações:** slug `lk-alvenaria`, página exclusiva, catálogo, sitemap, SEO local, imagem social/ícone próprios, galeria real da obra em WebP, funil de orçamento individual, prova social e crédito 0WEB.
- **Conteúdo:** contrato, emissão de nota fiscal, garantia, compromisso, transparência e orçamento personalizado conforme material fornecido.
- **Privacidade:** telefone e e-mail não entram no bundle; produção requer secret server-side `LK_ALVENARIA_WHATSAPP_NUMBER`.
- **Validação:** executar boundaries, meta, catálogo, assets, typecheck e diff antes do PR.

## 2026-08-28 — novo portfolio Vila da Capivara

- **Tarefa:** criar site independente para confeitaria, kits festa, bolos, brigadeiros gourmet e salgados em Campo Comprido, Curitiba.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, motion/responsivo e otimização mobile-first de imagens.
- **Alterações:** slug `vila-da-capivara`, página exclusiva, catálogo, sitemap, SEO local, imagem social/ícone próprios, galeria de kits reais em WebP, funil individual, prova social e crédito 0WEB.
- **Conteúdo:** kits para 10, 20, 50, 70 e 100 pessoas com preços fornecidos; domínio `viladacapivara.com` e Instagram oficial informados pelo cliente.
- **Privacidade:** telefone não entra no bundle; produção requer secret server-side `VILA_DA_CAPIVARA_WHATSAPP_NUMBER`.
- **Validação:** executar boundaries, meta, catálogo, assets, typecheck e diff antes do PR.

## 2026-08-28 — novo portfolio A&G Electrical Services

- **Tarefa:** criar site independente de elétrica geral, infraestrutura de redes, cabeamento UTP, CFTV e organização de racks.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, motion/responsivo e otimização mobile-first de imagens.
- **Alterações:** slug `ag-electrical-services`, página exclusiva, catálogo, sitemap, SEO local, logo/OG próprios, portfólio Laserway real otimizado em WebP, funil técnico individual, prova social e crédito 0WEB.
- **Conteúdo:** soluções residenciais, prediais, comerciais e industriais; galeria de racks e infraestrutura fornecida pelo cliente.
- **Privacidade:** telefone fornecido não entra no bundle; produção requer secret server-side `AG_ELECTRICAL_SERVICES_WHATSAPP_NUMBER`.
- **Validação:** executar boundaries, meta, catálogo, assets, typecheck e diff antes do PR.

## 2026-08-28 — novo portfolio Refrigeração Maresia

- **Tarefa:** criar site independente para manutenção e conserto de geladeiras e freezers em Curitiba e Região Metropolitana.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, motion/responsivo e otimização mobile-first de imagens.
- **Alterações:** slug `refrigeracao-maresia`, página exclusiva, catálogo, sitemap, SEO local, ícone/OG próprios, imagem real otimizada em WebP, funil de diagnóstico individual, prova social e crédito 0WEB.
- **Conteúdo:** recarga de gás, troca de motor, troca de sensor, manutenção preventiva/corretiva e valor inicial de R$ 150 conforme arte fornecida.
- **Privacidade:** telefone fornecido não entra no bundle; produção requer secret server-side `REFRIGERACAO_MARESIA_WHATSAPP_NUMBER`.
- **Validação:** executar boundaries, meta, catálogo, assets, typecheck e diff antes do PR.

## 2026-08-28 — novo portfolio Studio de Cílios

- **Tarefa:** criar página independente para extensão de cílios com os serviços Mega Brasileiro, Mega Egípcio, Mega Fox Eyes e Fio a Fio.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, motion/responsivo e otimização mobile-first de imagens.
- **Alterações:** slug `studio-de-cilios`, página exclusiva, catálogo, sitemap, SEO, ícone/OG próprios, galeria real otimizada em WebP, CTA/funil individual, prova social e crédito 0WEB.
- **Conteúdo:** preços reais das artes (R$ 130 e R$ 100), navegação por estilos, galeria de referências, processo de atendimento e agendamento.
- **Privacidade:** telefone fornecido não entra no bundle; produção requer secret server-side `STUDIO_DE_CILIOS_WHATSAPP_NUMBER`. Nome comercial/cidade não foram inventados além do título neutro informado.
- **Validação:** executar boundaries, meta, catálogo, assets, typecheck e diff antes do PR.

## 2026-08-28 — novo portfolio MP Festas e Eventos

- **Tarefa:** criar site independente para decoração de festas em Araucária e região, com pacotes Festa na Mesa, Clássica e Premium.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, motion/responsivo e otimização mobile-first de imagens.
- **Alterações:** slug `mp-festas-eventos`, página exclusiva, catálogo, sitemap, SEO local, ícone/OG próprios, galeria real otimizada para WebP, CTA/funil individual, prova social e crédito de hospedagem.
- **Conteúdo:** hero de conversão, preços informados pelo cliente (R$ 160/R$ 250/R$ 350), galeria de temas, atendimento local, agenda limitada e link oficial do Instagram informado no material.
- **Privacidade:** telefone e destinatário não entram no bundle; produção requer secret server-side `MP_FESTAS_EVENTOS_WHATSAPP_NUMBER`. Link de Facebook em formato share não foi publicado como rede oficial.
- **Validação:** `validate-portfolio-boundaries`, `validate-portfolio-meta`, `validate-portfolio-catalog`, `validate-portfolio-assets` e `git diff --check` executados; todos os gates passaram após correção de whitespace.

## 2026-08-28 — RJ Serviços de Drywall

- Task: novo site independente em `/portfolio/rj-servicos-drywall`, com identidade, imagens, funil, SEO local e motion próprios.
- Skills: `0web-skill-router`, `0web-skill-discovery`, `0web-design-system`, `0web-ui-quality-gates`, Apple HIG e `imagegen`.
- Findings: contato da arte de referência permaneceu fora do bundle; prova social sem métricas inventadas; imagens otimizadas; `prefers-reduced-motion` respeitado.
- Changes: cliente/catálogo/registry, página exclusiva, tema semântico, SEO local, dois assets próprios, migration e roteamento server-side do WhatsApp.
- Skills externas de landing/CRO rejeitadas por redundância e ausência de auditoria upstream; nenhum template instalado.

- Integrada a branch `codex/portfolio-catalog-cycle4` preservando as alterações existentes.
- Migration `20260828001000_create_portfolio_web_vitals.sql` aplicada (RLS, acesso público revogado, service_role apenas, índices por slug/métrica/data).
- Novo painel `/painel-web-vitals` com p75 de LCP/CLS/INP, amostras e alertas por slug (`src/lib/portfolio-vitals-metrics.functions.ts`, guarda de admin).
- `/portfolio` passou a derivar os cards do catálogo canônico com tipagem explícita; filtros de segmento, tipo, busca e ordenação persistidos na URL.
- `LHCI_TARGET_URL` corrigido para o domínio real de produção; Lighthouse CI cobre todos os slugs registrados e publica relatórios JSON/HTML como artefatos.
- Regressão visual estabilizada (espera por rede ociosa e imagens decodificadas) — 16 capturas em 0,00% de diferença.
- Gates executados: catálogo, boundaries, meta, scaffold, performance, `bun test` (230), `bun run build`, a11y, E2E de popup e de funis, regressão visual.

## 2026-08-28 — correção de CTA superior no funil

- Task: corrigir funis abertos por CTAs no topo que ficavam atrás do cabeçalho/preview em alguns `/portfolio/<slug>`.
- Skills: `0web-skill-router`, `0web-ui-quality-gates`, padrão oficial de clientes e revisão de acessibilidade Radix Dialog.
- Finding: `FunnelModalWrapper` usava o mesmo nível `z-50` do shell de preview; em stacking contexts aninhados o overlay e o painel eram parcialmente encobertos.
- Change: camada parametrizada do modal (`z-[100]`, conteúdo `z-[101]`, fechar `z-[102]`) com comentário de contrato, preservando fallback sem JavaScript e foco/ESC do Dialog.
- Auditoria transversal: removida a duplicação de rodapé nos clientes que já possuem footer editorial e adicionado `PortfolioBackToTop` universal, com alvo de toque de 44px e posição acima do CTA flutuante.

## 2026-08-28 — performance de portfolios (ciclo 1)

- Skills aplicadas: `0web-skill-router`, `0web-ui-quality-gates` e Vercel React Best Practices.
- Auditoria: 8 rotas HTTP 200; HTML SSR entre 30–88 KB; assets raster críticos acima de 1,9 MB identificados; gate de imagens passou.
- Próximo ciclo engatilhado em `docs/PERFORMANCE_PORTFOLIO_AUDIT.md`: conversão WebP/AVIF, budgets LCP/CLS/INP, waterfall de hidratação e QA funcional por slug.

## 2026-08-28 — modal de CTA portalizado

- Finding: CTAs superiores dentro do preview eram renderizados em stacking contexts transformados; o `position: fixed` podia calcular o painel fora da viewport.
- Change: `BeautyBookingQuiz` agora monta o diálogo em `document.body` via portal, mantendo o mesmo funil, foco, fechamento e fallback.
- Validation: reprodução Playwright confirmou bounding box negativo antes da correção; boundaries, diff e hooks de pre-commit passaram após a correção.

## 2026-08-28 — performance parametrizada (ciclo 2 iniciado)

- Criado `src/config/portfolio-performance.json` com budgets de LCP/CLS/INP, limites de bytes, formatos preferidos e política de adiamento de overlays/telemetria.
- Documentação atualizada para que novos clientes herdem os mesmos limites e exceções sejam explícitas por slug.
- Geradas 8 variantes WebP com Sharp; referências públicas atualizadas, com reduções de até 95% e originais preservados.

## 2026-08-28 — assets e prova social por cliente

- Criado `src/config/portfolio-assets.json` como contrato único de ícone, imagem social, política mobile-first e copy de prova social por slug.
- A rota passou a resolver favicon/OG image pelo contrato; `PortfolioStandardShell` garante prova social própria com guard anti-duplicação.

## 2026-08-28 — gate automático de assets

- Criado `validate:portfolio-assets` e incluído no `prebuild`.
- O gate bloqueia clientes sem `icon`, `socialImage` ou `proof`, além de verificar a existência dos arquivos públicos referenciados.

## 2026-08-28 — contexto global no handoff de portfolios

- Mensagens do WhatsApp agora começam com `Vim pela página da *<cliente>*...`, incluem URL completa e uma linha de contexto de experiência.
- O handler server-side do funil de portfolio captura cidade/região por geolocalização aproximada do IP e inclui bairro somente quando o provedor fornece `district`, `suburb` ou `neighborhood`.
- IP, user-agent e identificadores internos continuam fora da mensagem; o fallback permanece sem localização quando a consulta falhar.

## 2026-08-28 — catálogo compacto e navegação mobile-first

- A vitrine `/portfolio` foi compactada para grade responsiva (2 colunas mobile, 3 tablet, 4 desktop e até 6 em telas amplas), cards com resumo truncado e mídia menor.
- Hero da vitrine teve espaçamento reduzido para acelerar descoberta e diminuir rolagem.
- Gates de boundaries, meta, assets e diff passaram; a priorização geográfica por cidade/IP fica como etapa posterior, condicionada a consentimento e dados confiáveis.

## 2026-08-28 — priorização local silenciosa no catálogo

- **Tarefa:** próximo ciclo do `/portfolio`, favorecendo projetos da cidade estimada do visitante.
- **Skills:** `0web-skill-router`, `0web-ui-quality-gates`, acessibilidade/responsivo e performance.
- **Achados:** o catálogo já tinha localização estruturada por projeto, mas a ordenação ignorava a cidade do visitante.
- **Alteração:** resolução IP em background, usando cache de sessão e falha silenciosa; quando a cidade coincide, os cards locais sobem apenas na ordenação padrão. Busca, filtros e ordem alfabética permanecem determinísticos.
- **Privacidade:** não solicita GPS, não exibe o endereço estimado e não envia a cidade ao cliente; sem retorno do provedor, mantém a ordem original.
- **Validação:** `validate:portfolio-boundaries`, `validate:portfolio-meta`, `validate:portfolio-assets` e `git diff --check`.

## 2026-08-28 — carregamento progressivo das imagens do catálogo

- **Tarefa:** novo ciclo de performance para a vitrine `/portfolio`.
- **Skills:** `0web-skill-router`, `0web-ui-quality-gates` e performance/responsivo.
- **Alteração:** somente os dois primeiros cards recebem prioridade alta; demais imagens usam lazy-loading, `decoding=async` e `sizes` coerentes com 2/3/4/6 colunas.
- **Resultado esperado:** menor custo de rede e renderização inicial em mobile, sem remover conteúdo indexável.
- **Validação:** gates de portfolios, metadados e assets aprovados; pre-commit com Schema.org, canonicals e rotas.

## 2026-08-28 — conteúdo rico do Mestre dos Serviços

- Corrigido o nome público do cliente no catálogo para **Mestre dos Serviços**; “marido de aluguel” permanece como categoria/termo SEO.
- Hero, navegação, rodapé e copy atualizados para a marca correta.
- Adicionada seção de presença social com links oficiais do Instagram e Facebook, imagem de case e microanimação com respeito ao reduced-motion global.
- Domínio oficial `mestredosservicos.com.br` permanece visível e clicável.

## 2026-08-28 — novo portfolio JKL Marcenaria

- Criada página exclusiva para móveis sob medida em MDF, com hero, soluções, diferenciais, CTA guiado e prova social temática.
- Skills aplicadas: `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, direção mobile-first e motion acessível.
- Arte real da cozinha otimizada para WebP e registrada como ícone/imagem social do slug.
- Funil individual `funnel-jkl-marcenaria` criado; contato resolvido server-side por `JKL_MARCENARIA_WHATSAPP_NUMBER`.

## 2026-08-28 — auditoria global de overlays, funis e catálogo

- Contato flutuante agora se oculta quando o rodapé entra na viewport, sem cobrir o crédito 0WEB; retorno ao topo segue acessível.
- Fallback de `PortfolioCTAQuiz` passou a briefing de serviço; campanha só é usada com `proposalKind: "campaign"` explícito (D.Y.Z parametrizado).
- Catálogo raiz mantém blocos responsivos e adiciona carregamento incremental ao aproximar-se do fim; CTA reduzido para “Carregar mais”.

## 2026-08-28 — correção de rota Studio de Cílios

- Adicionado o segmento `beleza` ao mapa de verticais compartilhado; `/portfolio/studio-de-cilios` deixa de cair em 404 e mantém seus metadados e componente exclusivos.
- Validados boundaries, metadados, catálogo e TypeScript.

## 2026-08-28 — ciclo 1/4: isolamento semântico global dos funis

- **Tarefa:** eliminar a mistura de copy de panfletagem nos CTAs de `/portfolio/<slug>` e preservar URL, localidade aproximada e elogio à página no handoff.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`, `0web-design-system`, Apple Design/accessibility, `0web-ui-quality-gates` e regras de `PORTFOLIO_FUNNELS`.
- **Descoberta/seleção:** o stack local cobre integralmente formulário, isolamento de cliente, acessibilidade e QA React; skills externas foram rejeitadas como redundantes para este bugfix e nenhuma dependência foi adicionada.
- **Achado:** o componente distinguia serviço na lista de opções, mas quatro subtítulos, o título da mensagem e o “Próximo passo” ainda dependiam apenas de `mode="proposal"`; o servidor também não persistia o tipo semântico da solicitação.
- **Alteração:** criada uma fonte única de copy para `booking`, `service` e `campaign`; serviço virou o fallback seguro, campanha exige `proposalKind="campaign"`; prévia, metadata do lead e handoff final agora preservam o mesmo tipo.
- **Proteção contra regressão:** testes garantem que serviço nunca contenha “promotores/campanha/panfletagem” e que a D.Y.Z mantenha a linguagem própria de campanha.
- **Validação:** 20 testes unitários, TypeScript, boundaries (29), meta (6), catálogo (32/29), scaffold (29), assets (29), build SSR, canonicals (194/0), privacidade do bundle e dist sem contato operacional. QA mobile a 393 px: Chyrley sem overflow e mensagem correta; D.Y.Z com opt-in de campanha; console sem erros/avisos.

## 2026-08-28 — ciclo 2/4: indexabilidade e identidade SEO por cliente

- **Tarefa:** auditar globalmente as rotas públicas de `/portfolio/<slug>` e impedir regressões de 404, canonical, robots, sitemap, imagem social, ícone e Schema.org.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`, `0web-design-system`, Apple Design/accessibility, `0web-ui-quality-gates` e padrões de cliente/SEO do portfólio.
- **Achados:** `studio-de-cilios` já responde HTTP 200 e consta no sitemap publicado; 26 páginas da rota compartilhada ainda exibem “Portfólio 0WEB” no `<title>` público, contrariando a identidade independente do cliente; a descrição do Paraíso do Hot Dog excedia o budget recomendado.
- **Alterações:** removida a marca 0WEB dos títulos, `og:title` e nome do `WebPage` dos clientes; criada descrição/keywords específicas para o Paraíso do Hot Dog; adicionada auditoria automática por slug em `scripts/audit-portfolio-indexability.mjs` e comando `audit:portfolio-indexability`.
- **Proteção contra regressão:** a auditoria deriva os 29 clientes do cadastro canônico e exige HTTP 200 sem desvio, canonical/`og:url` próprios, robots indexável, title/description, Open Graph completo, ícone não global, JSON-LD válido e entrada no sitemap.
- **Validação:** ambiente local/SSR aprovado em 29/29 rotas, sem falhas e sem avisos; relatório em `seo-reports/portfolio-indexability-latest.json`. A produção atual ainda reprova os 26 títulos antigos até receber este deploy.

## 2026-08-28 — Santos Montador de Móveis

- Tarefa: novo site independente em `/portfolio/santos-montador-de-moveis`, com funil, SEO local, imagem autoral e motion.
- Stack: `0web-skill-router`, `0web-skill-discovery`, `0web-design-system`, Imagegen, Apple Design/acessibilidade, motion, Vercel React Best Practices e `0web-ui-quality-gates`.
- Decisão: direção “oficina residencial premium”, identidade própria em azul-marinho, laranja e marfim; foto hero gerada sem texto ou contato; CTAs usam `clientKey` e resolução server-side.
- Skills externas: nenhuma instalada; as referências locais cobriram direção, engenharia, acessibilidade, performance e QA sem introduzir dependências ou risco adicional.
- Validação: registrada ao final da execução após boundaries, catálogo, metadados, testes, build e QA visual.

## 2026-09-01 — ciclos finais de portfólio: presença, SEO e OG

- **Tarefa:** concluir a parametrização transversal de presença, conteúdo e prévias sociais para os portfólios publicados.
- **Skills aplicadas:** `0web-skill-router`, `0web-skill-discovery`, `0web-design-system`, `0web-ui-quality-gates` e os padrões de cliente, presença e conversão/SEO.
- **Decisão visual:** o Kit de Presença é gerado a partir de nome, segmento, cidade e serviços do próprio slug; cartão e panfleto são identificados como conceito, sem usar contato, preço ou identidade de outro cliente.
- **SEO/OG:** a auditoria confirmou que a produção ainda não contém os commits novos (SOS responde 404 até o deploy). O conversor de OG deixou de depender de ImageMagick local e passa a usar `sharp`, dependência declarada do projeto, para gerar JPEG 1200×630 e cache-busting durante o prebuild.
- **Skills externas:** nenhuma instalada. A camada local cobriu arquitetura, acessibilidade e QA; uma skill externa seria redundante e adicionaria superfície de segurança sem resolver a ausência de runtime de imagem nesta máquina.
- **Validação:** catálogo, boundaries, scaffold, rota, privacidade e performance aprovados; a validação de OG local fica condicionada à instalação das dependências do projeto, que é executada no build de deploy.

## 2026-09-01 — prospecção Rua Quirino Zagonel

- **Tarefa:** mapear oportunidades de portfólio no Jardim Itália, São José dos Pinhais, para a próxima leva de projetos.
- **Skills aplicadas:** `0web-skill-router`, `0web-skill-discovery`, `0web-design-system` e `0web-ui-quality-gates`.
- **Decisão:** registrar 12 candidatos em documento oficial; 10 estão prontos para briefing e 2 dependem de confirmação do nome/atividade atual. Nenhum candidato foi publicado automaticamente com dados especulativos.
- **Validação:** fontes públicas cruzadas por endereço e atividade; duplicidades do nº 1374 foram agrupadas como uma única oportunidade até confirmação.
- **Expansão:** segunda varredura adicionou quatro pistas (Supermercado Itália, Mercado Sol Nascente, empresa de sinalização no nº 130 e organização no nº 257), elevando o universo bruto para 16 registros sem publicar duplicatas.

## 2026-09-01 — primeiro ciclo de projetos Quirino Zagonel

- **Tarefa:** estruturar os quatro primeiros candidatos prioritários: Marmitaria Dom Diego, Beto Pastéis, Woodhouse Hambúrgueres e D’Lara.
- **Skills aplicadas:** `sites-building`, `0web-skill-router`, `0web-skill-discovery`, `0web-design-system`, `0web-ui-quality-gates` e `imagegen`.
- **Alterações:** componentes exclusivos, pastas próprias de assets, imagens conceituais sem texto/contato, funis individuais, chaves privadas, catálogo, registry, narrativas e divulgação por slug.
- **Decisão:** os quatro registros entram como `draft` e `indexable: false` até confirmação comercial; nenhuma página publica preço, telefone, avaliação ou promessa não confirmada.
- **Validação:** catálogo 38 itens/35 clientes, scaffold 35/35, performance 35/35 e assets 35/35 aprovados.

## 2026-09-01 — guia comercial regional indexável

- **Tarefa:** conectar projetos a bairro, cidade, estado e ramo para navegação regional e descoberta por proximidade.
- **Alterações:** Jardim Itália (São José dos Pinhais) adicionado ao mapa de bairros; páginas `/portfolio/<segmento>/<bairro>` agora priorizam a região metropolitana e exibem projetos canônicos associados ao local.
- **SEO:** a rota regional mantém canonical, robots indexável, geo metadata, BreadcrumbList, LocalBusiness/Service e ItemList; drafts continuam não indexáveis individualmente.
- **Validação:** boundaries, catálogo e scaffold aprovados após a inclusão da camada regional.

## 2026-09-01 — descoberta regional na vitrine principal

- **Tarefa:** permitir que o visitante encontre a região do Jardim Itália diretamente em `/portfolio/`.
- **Alterações:** adicionada seção de guia comercial regional com link para o cluster indexável e cards dos projetos canônicos associados à Rua Quirino Zagonel.
- **Validação:** catálogo, boundaries, metadados e rotas aprovados após a alteração.

## 2026-09-01 — refinamento dos quatro drafts regionais

- **Tarefa:** retirar placeholders genéricos dos quatro projetos da Rua Quirino Zagonel.
- **Alterações:** heróis, descrições, cards de serviço e CTA foram particularizados para Marmitaria Dom Diego, Beto Pastéis, Woodhouse e D’Lara; imagens foram alinhadas ao formato real `.png`.
- **Proteção:** o texto continua declarando conceito demonstrativo e não cria preço, contato, avaliação ou promessa comercial.
- **Validação:** performance, boundaries, catálogo e assets aprovados para 35 projetos.

## 2026-09-01 — equilíbrio nacional do guia comercial

- **Tarefa:** corrigir a apresentação do catálogo para representar o alcance nacional do guia comercial.
- **Alterações:** a vitrine `/portfolio/` deixou de destacar uma única rua/região e passou a exibir uma grade equilibrada de bairros/cidades de PR e MG, com link para explorar todas as regiões.
- **Regra:** regiões específicas permanecem acessíveis por clusters próprios, mas nenhuma é tratada como centro do catálogo nacional.
- **Validação:** rotas, catálogo e boundaries aprovados.

## 2026-09-01 — portão obrigatório de localização

- **Tarefa:** impedir que novos projetos entrem sem contexto geográfico e comercial.
- **Alterações:** criado `validate:portfolio-regional`, integrado ao `prebuild`, exigindo ramo, bairro/região, cidade e estado em todos os registros; cinco projetos legados tiveram a localização textual normalizada.
- **Validação:** 38 projetos aprovados no guia regional e catálogo canônico íntegro.

## 2026-09-01 — onda Curitiba: pequenos comércios e brechós

- **Tarefa:** iniciar nova leva de projetos locais em Curitiba com foco em brechós e pequenos comércios.
- **Projetos:** Toquinho de Gente (Sítio Cercado), REuse House (Jardim das Américas), Brechó São Francisco (São Francisco) e Angel Mix (Novo Mundo).
- **Alterações:** componentes, imagens conceituais, assets, narrativas, divulgação, funis e localização regional próprios; todos entram como `draft` e `noindex` até confirmação.
- **Validação:** catálogo 42 itens/39 clientes, boundaries 39/39, assets 39/39 e regional 42/42 aprovados.

## 2026-09-01 — amostras públicas para apresentação comercial

- **Tarefa:** disponibilizar as oito amostras locais no catálogo público para demonstração e venda de soluções web.
- **Alterações:** Marmitaria Dom Diego, Beto Pastéis, Woodhouse, D’Lara e os quatro brechós passaram de `draft`/`noindex` para `published`/indexáveis; cada ficha mantém o selo **Amostra demonstrativa**.
- **Transparência:** os projetos são conceitos demonstrativos, sem inventar contatos, preços, avaliações ou vínculo de contratação.
- **Validação:** catálogo, boundaries, assets e guia regional executados após a publicação.

## 2026-09-01 — prospecção Curitiba: pequenos negócios e prestadores

- **Tarefa:** mapear novas referências públicas para futuras amostras comerciais em Curitiba.
- **Alterações:** documentados oito perfis de oportunidade, distribuídos por bairros e categorias; cada perfil recebeu estrutura de página, regra de confirmação e conexão com o guia nacional.
- **Proteção:** a prospecção não transforma diretórios em clientes e não inventa dados operacionais.

## 2026-09-01 — expansão nacional: Guaratuba, Mirassol e Minas Gerais

- **Tarefa:** iniciar a dispersão do catálogo por novos estados e cidades brasileiras.
- **Alterações:** oito amostras públicas foram cadastradas com ramo, bairro, cidade e estado próprios; quatro em Guaratuba/PR, duas em Mirassol/SP e duas em Minas Gerais.
- **Proteção:** nomes e ofertas são conceitos demonstrativos; nenhum contato, preço, avaliação ou vínculo comercial foi inventado.

## 2026-09-01 — separação entre amostras e prospecção real

- **Tarefa:** corrigir a distinção entre projetos conceituais e empresas que podem ser contatadas.
- **Alterações:** criada lista de oito empresas reais de Guaratuba, Mirassol, Belo Horizonte e Uberlândia, com contatos publicados e fontes verificáveis.
- **Regra:** nenhuma marca, foto, depoimento ou dado de empresa real entra no portal sem autorização; as páginas conceituais permanecem explicitamente demonstrativas.
- **Adição:** Lolipa Arte em Festas Decor foi incluída como prospecto real de Curitiba, usando o Linktree oficial como fonte de contato inicial.

## 2026-09-01 — projeto Lolipa Arte em Festas Decor

- **Adição:** projeto público `/portfolio/lolipa-arte-em-festas` com galeria exclusiva, serviços de decoração completa, criação sob medida, pegue e monte e mimos informados pela marca.
- **Assets:** cinco imagens fornecidas pela cliente foram vinculadas exclusivamente ao slug; uma prévia social paisagem foi gerada por IA sem texto, contatos ou promessas inventadas.
- **Governança:** dados de contato operacional permanecem fora do bundle público; CTAs usam o funil parametrizado. O projeto é um negócio real; somente os mockups de papelaria são identificados como conceito até aprovação de impressão.

## 2026-09-01 — prospecção de novas categorias locais

- **Pesquisa:** confirmadas fontes públicas para Ateliê da Lyka (costura, Cajuru), Praça dos Bichos (pet shop, Curitiba) e Mercado Maxbier (mercado de bairro, Abranches).
- **Próxima leva:** as três empresas entram na fila de páginas oficiais com dados próprios, funil server-only e validação de assets antes da publicação.

## 2026-09-01 — kit de presença visual em todos os projetos

- **Tarefa:** garantir cartão de visita e panfleto digital visíveis em cada `/portfolio/<slug>`.
- **Alterações:** adicionada base bitmap gerada com `imagegen`, integrada ao mockup responsivo por slug; textos, segmento, cidade e serviços continuam derivados exclusivamente do catálogo canônico. O catálogo agora exibe o selo “Kit de Presença · cartão + panfleto”.
- **Transparência:** toda peça exibe “Conceito de presença e papelaria” e não inclui contatos operacionais, preços, depoimentos ou métricas inventados.
- **Gate:** criado `validate:portfolio-presence-kit`, incluído no `prebuild`, cobrindo os 50 projetos atuais e novos registros automaticamente.

## 2026-09-01 — logo própria como requisito global

- **Tarefa:** tornar a marca visual um requisito estrutural de todo `/portfolio/<slug>`.
- **Alterações:** `portfolio-assets.json.icon` passou a ser o ativo canônico da logo; cada arquivo precisa viver em `public/images/<slug>/`, sem reutilização entre clientes. Criado o gate `validate:portfolio-logos` e incluído no `prebuild`.
- **Identidades vinculadas:** as marcas fornecidas de Lolipa Arte em Festas Decor e Confeitaria Sabor da Realeza foram adicionadas aos diretórios corretos e exibidas nos cabeçalhos das respectivas páginas.
- **Regra futura:** quando não houver marca aprovada, gerar um conceito original relacionado ao projeto e identificá-lo como conceito até aprovação; nunca usar logo genérica ou de outro cliente.

## 2026-09-01 — Manu Pastéis

- **Adição:** projeto oficial `/portfolio/manu-pasteis` para pastéis recheados e quentinhos.
- **Operação:** cardápio real Brendi, horários e formas de pagamento informados pela loja.
- **Conversão:** logo própria, funil, CTA e divulgação exclusivos; contato operacional mantido somente no servidor.

## 2026-09-01 — inspeção da pilha de elementos flutuantes

- **Auditoria:** revisados os projetos `/portfolio/<slug>` e a montagem do catálogo para detectar botões duplicados, colisões entre prova social, contato e retorno ao topo.
- **Correções:** D.Y.Z Promo e Renata Beauty deixaram de montar CTAs flutuantes próprios em paralelo ao botão universal; todos os controles compartilhados agora usam slots únicos com `safe-area` e espaçamento vertical.
- **Proteção:** a prova social sobe para o slot 3 e desaparece junto ao rodapé; o retorno ao topo usa o slot secundário da coluna direita. Isso evita sobreposição em telas estreitas sem alterar o CTA, a mensagem ou a identidade de cada cliente.

## 2026-09-01 — sitemap dinâmico de portfólio e indexação automática

- **Tarefa:** eliminar a edição manual do sitemap para lotes aprovados/publicados e conectar a atualização ao GSC e ao IndexNow.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`, SEO técnico do projeto e gates de privacidade/rotas.
- **Implementação:** `sitemap-portfolio.xml` agora deriva os clientes do catálogo aprovado e dos overrides publicados de `portfolio_client_settings`, com deduplicação e remoção imediata de itens despublicados.
- **Automação:** publicação/despublicação no painel dispara sincronização; o hook protegido `/api/public/hooks/portfolio-sitemap-sync` e o workflow horário/deploy reenviam o sitemap ao Search Console e as URLs alteradas ao IndexNow.
- **Segurança:** hook exige `CRON_SECRET`, aceita apenas slugs validados e mantém contatos/segredos fora do bundle público.

## 2026-09-01 — Assistência Técnica Microondas Santos

- **Adição:** projeto público `/portfolio/assistencia-microondas-santos` para conserto a domicílio, restauração contra ferrugem e venda de micro-ondas revisados.
- **Identidade:** logo própria gerada com `imagegen`, imagem social horizontal exclusiva e flyer fornecido pela empresa vinculado somente ao slug correto.
- **Conversão:** funil de avaliação parametrizado para defeito, restauração, compra e atendimento; contatos operacionais ficam somente no ambiente server-side.
- **SEO/catálogo:** ramo, cidade (São José dos Pinhais/PR), serviços, narrativa de conversão e divulgação exclusiva adicionados às fontes canônicas.

## 2026-09-01 — Artesanatos Darléia Oliveira

- **Adição:** projeto público `/portfolio/artesanatos-darleia-oliveira` para coadores de café 100% algodão, reutilizáveis e feitos à mão.
- **Identidade:** logo e imagem social horizontal exclusivas geradas com `imagegen`, além do flyer real fornecido pela artesã, vinculados somente ao slug correto.
- **Conversão:** CTA e funil próprios para estampa, ocasião, quantidade e forma de recebimento; Instagram oficial em bloco dedicado e contato operacional mantido somente no ambiente server-side.
- **SEO/catálogo:** segmento, localização regional, serviços, narrativa de conversão e texto de divulgação exclusivos adicionados às fontes canônicas; o catálogo marca o projeto como publicado e real.

## 2026-09-01 — Thays Camilla Personalizados

- **Adição:** projeto público `/portfolio/thays-camilla` para canecas e azulejos personalizados, incluindo o kit promocional informado de caneca + azulejo 15x15 cm.
- **Identidade:** logo exclusiva gerada com `imagegen`, OG horizontal própria e material promocional real vinculado somente ao slug correto.
- **Conversão:** funil próprio para mensagem, imagem, ocasião, quantidade e entrega; valores e disponibilidade aparecem como informados e podem ser confirmados no atendimento.
- **SEO/catálogo:** segmento, localização regional, produtos, narrativa e texto de divulgação exclusivos adicionados às fontes canônicas; contato operacional permanece apenas no ambiente server-side.

## 2026-09-01 — Refrigeração Maresia (atualização de material real)

- **Atualização:** material promocional real recebido foi incorporado ao projeto público `/portfolio/refrigeracao-maresia`, sem criar duplicata ou variante.
- **Identidade:** logo exclusiva e imagem social OG horizontal geradas com `imagegen`; flyer original vinculado somente ao slug da Maresia.
- **Conversão:** hero, serviços e narrativa agora refletem resposta rápida no WhatsApp, peças originais, garantia de serviço e atendimento em toda a região; botão de orçamento usa o funil universal.
- **Privacidade:** telefone operacional permanece apenas no ambiente server-side; nenhum contato foi adicionado ao bundle público.

## 2026-09-01 — Catálogo público sem filtro por imagem

- **Correção:** o índice `/portfolio/` deixou de ocultar projetos publicados que ainda não tinham imagem editorial no registro canônico.
- **Fallback seguro:** cada slug usa seu ícone/imagem social própria quando disponível e `og-default.jpg` somente como último fallback visual; registros com `status: published` passam a ser tratados como públicos no catálogo.
- **Resultado:** os 61 itens canônicos passam a aparecer no catálogo e no contador de projetos/sites publicados, mantendo a separação por slug e sem duplicar clientes.

## 2026-09-01 — Fernanda & Amaral · Instalação de Drywall

- **Adição:** projeto público `/portfolio/fernanda-amaral-drywall`, com identidade própria e serviços informados: drywall, pinturas, reformas, móveis e madeira, corte de grama e pequenos fretes.
- **Assets:** logo, imagem social OG e imagens de serviços vinculadas exclusivamente ao slug; o material recebido foi otimizado sem inserir contatos no código público.
- **Conversão/SEO:** narrativa, divulgação, localização regional e funil server-only adicionados às fontes canônicas; a página usa o shell universal, botão de copiar divulgação e Kit de Presença.
- **Privacidade:** o telefone é referenciado somente pela chave de ambiente `FERNANDA_AMARAL_DRYWALL_WHATSAPP_NUMBER`; nenhum contato operacional é enviado ao bundle público.
- **Validação:** gates de boundaries, catálogo, conversão, meta, scaffold, regional, presença, logos, assets, ícones, performance, quiz e privacidade aprovados; build Vite/Nitro de produção concluído.

## 2026-09-01 — mockups reais no Kit de Presença (correção global)

- **Problema encontrado:** a seção compartilhada ainda aplicava uma imagem-base translúcida e deixava cartão e panfleto com aspecto de espaço reservado.
- **Correção:** `PortfolioPresenceKit` passou a montar um cartão visual completo com a logo própria do slug e um panfleto preenchido com a imagem social OG própria, nome, segmento, serviços e região de cada projeto.
- **Escopo:** a alteração é parametrizada para os 62 itens do catálogo e novos clientes que entrarem nas fontes canônicas; não copia identidade, imagem ou conteúdo entre negócios.
- **Transparência:** as peças continuam identificadas como “Conceito de presença e papelaria” até aprovação do cliente, sem inventar contatos operacionais.
- **Cobertura legada:** 12 itens do catálogo que não tinham assets próprios receberam logo conceitual e OG JPEG exclusivos por slug; o gerador `scripts/generate-portfolio-identity-assets.mjs` mantém a regra para novos registros.
- **Gates fortalecidos:** assets, logos, ícones e presença agora conferem o catálogo canônico inteiro, evitando que um projeto publicado volte a renderizar um cartão ou panfleto vazio.

# 2026-09-01 — Galeria parametrizada do portfólio

- **Tarefa:** reorganizar `/portfolio/` como galeria comercial nacional, inspirada na arquitetura de descoberta de catálogos visuais, sem copiar identidade ou componentes externos.
- **Skills aplicadas:** `sites-building`, `0web-skill-router`, `0web-skill-discovery`, `0web-design-system` e `0web-ui-quality-gates`.
- **Referência analisada:** Envato Elements — hierarquia editorial curta, chips de descoberta, busca, filtros, ordenação, grade visual densa e carregamento progressivo.
- **Implementação:** cabeçalho editorial compacto, filtros parametrizados por segmento/tipo/região, busca nacional, ordenação, barra persistente, sidebar desktop, painel móvel, estado vazio, cards uniformes com imagens próprias e Kit de Presença, grade responsiva e carregamento em lotes de 12.
- **Escopo global:** todos os registros atuais de `portfolio-catalog.json` recebem o padrão automaticamente; novos clientes entram na mesma galeria pelo cadastro canônico, sem edição manual do layout.
- **Segurança:** mantido o GitHub oficial como única origem de publicação; nenhum contato operacional foi exposto e nenhuma identidade de cliente foi misturada.

# 2026-09-01 — Ton & Cor · Pintura e Pequenas Reformas

- **Tarefa:** cadastrar e publicar o projeto real `ton-e-cor` no padrão completo de `/portfolio/<slug>`.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates` e `imagegen`.
- **Identidade:** marca original em azul-marinho e amarelo, sem reutilizar o personagem reconhecível do anúncio; imagem social própria e fotografia conceitual coerente com pintura e reparos.
- **Conteúdo real:** pintura em geral, pequenos serviços de alvenaria e hidráulica, limpeza de telhado e reparos em geral; nenhuma avaliação, preço, prazo ou garantia foi inventada.
- **Conversão e privacidade:** funil exclusivo, mensagem de divulgação própria e destinatário preparado pela env server-side `TON_E_COR_WHATSAPP_NUMBER`; o número não entra no bundle público.
- **Kit de Presença:** cartão e panfleto derivados automaticamente da marca, imagem social e dados exclusivos do slug, identificados como conceito de presença e papelaria.
## 2026-09-01 — Raphael Construções

- Publicado o projeto real `/portfolio/raphael-construcoes` com identidade exclusiva em verde profundo e dourado.
- Criados logo, capa social/OG e imagens próprias, sem reutilização de contatos no bundle público.
- Parametrizados catálogo, guia regional, mensagem de divulgação, Kit de Presença, funil e redirecionamento privado.

## 2026-09-04 — Paulo Mestre de Obras (parametrização)

- **Tarefa:** alinhar `/portfolio/paulo-mestre-de-obras` ao padrão dos demais projetos (logo, imagens, imagem social, conteúdo e SEO local).
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`, `imagegen`.
- **Identidade:** logo própria (`logo.webp`, capacete + prumo em azul-noite/âmbar) substituindo o uso da foto de capa como ícone; imagem social 1200x630 exclusiva (`social.jpg`) com nova `socialVersion` para cache-busting das prévias.
- **Conteúdo:** página reescrita em formato legível com hero, serviços por etapa, galeria de obras, bloco de qualidade, "como funciona" em 4 passos, FAQ e CTA final — sem depoimentos, notas, prazos ou métricas inventadas.
- **SEO local:** nó JSON-LD `HomeAndConstructionBusiness` + `FAQPage` no slug, descrição com Curitiba e região metropolitana.
- **Pop-up 0WEB:** verificado em Playwright (desktop 1280 e mobile 390) — já funcionava; a captação aparece após scroll/tempo, igual a Águia Sul.
- **Validação:** logos, assets, ícones, catálogo, boundaries, meta, kit de presença, privacidade de bundle, `bun test` (245/1109) e `bun run build`.

## Rodada 2/4 — Admin do portfólio sem código

- Tarefa: administrar os 68 projetos de `/portfolio/:slug` sem editar arquivos.
- Skills aplicadas: 0web-skill-router (roteamento), 0web-design-system (tokens
  semânticos nas telas administrativas), 0web-ui-quality-gates (alvos ≥44px,
  labels associados, estados de carregamento/erro).
- Decisão de fonte de verdade: camada híbrida versionada — registries para
  estrutura, `portfolio_client_settings` para conteúdo administrável,
  precedência banco > seed (`docs/PORTFOLIO_ADMIN_STANDARD.md`).
- Contrato de conformidade unificado em `scripts/portfolio-conformance.mjs`,
  consumido pelo gate, pelo seed e pelo runtime.
- Validação: 68/68 importados sem divergência, salvamento e histórico
  verificados em banco real, bloqueio de contato operacional confirmado,
  276 testes, build verde, scanner de privacidade limpo.

## Rodada 2 — Gate de originalidade do portfólio

- Tarefa: separar conformidade (presença) de originalidade (composição exclusiva).
- Skills: 0web-skill-router, 0web-design-system (identidade x infraestrutura), 0web-ui-quality-gates.
- Achados: 19 CLONE, 25 HIGH_SIMILARITY, 11 SHARED_FALLBACK, 5 clusters, 11 logos placeholder, 27 capas ausentes.
- Validação: typecheck limpo, 294 testes/1373 expectations, build verde, gate em REPORT_ONLY com baseline versionada.
- Contrato: scripts/portfolio-originality.mjs · docs/PORTFOLIO_ORIGINALITY_GATE.md.

## Rodada 3 — Dissolução do CLUSTER_01 (fallback compartilhado)
- Skills: 0web-skill-router, 0web-design-system, 0web-ui-quality-gates.
- 11 projetos que renderizavam `sites.$vertical.tsx` ganharam componente autoral próprio,
  registrados em `portfolio-clients.json` e na rota `portfolio.$slug.tsx`.
- Contratos individuais em `src/config/portfolio-identity-contracts.json` (logo/capa
  permanecem `LOGO_PENDING` enquanto não houver material oficial do cliente).
- Gate de originalidade: SHARED_FALLBACK 11 -> 0; nearest-match dos 11 entre 33 e 53.
- Validação: conformidade 68/68 COMPLETE, tsgo limpo, 294 testes, build verde,
  scanner de privacidade sem contatos no bundle público, QA 390px/1280px sem
  overflow e sem erros de console.

## 2026-09-04 — Rodada 3/4 (parte 1): admin → runtime público
- Skills: 0web-skill-router, 0web-design-system, 0web-ui-quality-gates.
- Resolver único `portfolio-runtime` + leitura pública sanitizada + contexto managed.
- SEO/OG/social image/canonical/robots do admin chegam ao SSR; draft/archived saem do índice e do sitemap.
- Gate `check:portfolio-runtime-overrides` no prebuild + matriz por componente.
- Validação: SSR real com override e rollback, 302 testes, build e privacidade verdes.
- Pendente: wizard de novo projeto e componente managed (Frentes K–Q).

## 2026-09-06 — Migração autêntica S&S Construções → `/portfolio/sscons` (issue #60)
- Gatilho: `NEW_PROJECT` com material real do cliente; lacre do `/portfolio` preservado
  (nenhuma das 68 páginas existentes alterada).
- Skills: 0web-skill-router → PORTFOLIO_NEW_CLIENT_PLAYBOOK → 0web-design-system
  (identidade carvão/dourado + Playfair/Inter do cliente) → 0web-ui-quality-gates.
- Achados: projeto de origem não compartilhado no workspace (referência publicada usada
  read-only); origem expunha telefone/`wa.me`, depoimentos sem fonte e “24 horas”.
- Mudanças: 8 assets originais preservados byte a byte (SHA-256 testados), página isolada
  com lightbox acessível, funil `funnel-sscons` idempotente, JSON-LD sem telefone,
  registros canônicos + gerados (69 projetos), 12 testes focados.
- Validação: boundaries/scaffold/catalog/meta/assets/logos/quiz/admin-seed OK (69);
  originality 0 clone (score 24); experience 69/69 STATIC 0; source-privacy OK;
  tsgo limpo; QA 1440/390/reduced-motion HTTP 200 sem overflow, sem erro de console,
  lightbox ESC/setas/foco e funil próprio abrindo.
- Rejeitado: importar telefone/WhatsApp público, depoimentos, alegação “24 horas” e
  atribuição de obras não comprovadas. WhatsApp permanece `NOT_CONFIGURED`.
- Relatório: `docs/reports/PORTFOLIO-SSCONS-MIGRATION-2026-09-06.md`.

## 2026-09-06 — Kitutes na Mesa (novo portfolio)

- Skills: 0web-skill-router → 0web-skill-discovery → 0web-design-system →
  0web-portfolio-art-direction → imagegen → 0web-ui-quality-gates.
- Entrega: página autoral `/portfolio/kitutes-na-mesa`, brief versionado,
  identidade editorial “mesa posta”, hero/logo/social gerados sem telefone
  incorporado, narrativa de orçamento sob encomenda e CTA seguro por funil.
- Contratos atualizados: catálogo, cliente, assets, motion, quiz, identidade,
  originalidade, experiência, capa, share copy e seed administrativo.
- Validação: 80 projetos conformes; narrativas 80/80 distintas; contexto de funil
  80/80 sem warnings; regional 80/80; seed 80/80; typecheck e gates restantes em execução.
- Decisão de publicação: somente GitHub (`zeroweb-2026`); nenhuma hospedagem externa
  ou domínio `chatgpt.site` foi usado.

## 2026-09-06 — Enoel Portas (novo portfolio)

- Skills: 0web-skill-router → 0web-skill-discovery → 0web-design-system →
  0web-portfolio-art-direction → imagegen → 0web-ui-quality-gates.
- Entrega: página autoral `/portfolio/enoel-portas`, brief versionado e direção
  “limiar arquitetônico” em preto, branco e amarelo, com seletor interativo de
  serviços, processo de atendimento e CTA de orçamento.
- Imagens: hero, logo e social image gerados a partir da arte fornecida; social OG
  derivada localmente para compartilhamento, sem telefone embutido no bundle público.
- Contratos atualizados: catálogo, cliente, assets, motion, quiz, identidade,
  originalidade, experiência, capa, share copy e seed administrativo.
- Funil: `funnel-enoel-portas` idempotente, com perguntas de serviço, contexto,
  local, detalhes e telefone; destinatário WhatsApp permanece como segredo de runtime.
- Validação: 81 projetos conformes nos gates de scaffold, boundaries, catálogo,
  meta, assets, logos, ícones, regional, presença, conversão, funil, seed,
  originalidade, typecheck e build.
- Decisão de publicação: somente GitHub (`zeroweb-2026`); nenhuma hospedagem externa
  ou domínio `chatgpt.site` foi usado.

## 2026-09-06 — Mania de Limpeza Higienização (novo portfolio)

- Skills: 0web-skill-router → 0web-skill-discovery → 0web-design-system →
  0web-portfolio-art-direction → imagegen → 0web-ui-quality-gates.
- Entrega: `/portfolio/mania-de-limpeza`, direção “renovação doméstica” em preto,
  amarelo e verde, combo família em destaque, quiz contextual e seção Instagram viva.
- Imagens: hero, logo e social OG gerados a partir da arte recebida, sem telefone no
  bundle público; o perfil do Instagram fica incorporado como fonte atualizável.
- Contratos atualizados: catálogo, cliente, assets, motion, quiz, identidade,
  originalidade, experiência, capa, share copy, seed administrativo e funil.
- Validação: 82 projetos; scaffold, boundaries, catálogo, assets, funil, meta,
  runtime, typecheck, build e SSR da rota passaram. SSR confirmou HTTP 200 sem telefone.
- Catálogo WhatsApp não foi exposto como link público por privacidade; produtos são
  apresentados durante o atendimento seguro.
- Decisão de publicação: somente GitHub (`zeroweb-2026`); nenhuma hospedagem externa
  ou domínio `chatgpt.site` foi usado.

## 2026-09-06 — Dona Lucy Salgados (novo portfolio)

- Skills: 0web-skill-router → 0web-skill-discovery → 0web-design-system →
  0web-portfolio-art-direction → imagegen → 0web-ui-quality-gates.
- Entrega: `/portfolio/dona-lucy-salgados`, experiência food-delivery autoral com
  hero gastronômico, combos a partir de R$ 11,99, processo de pedido, horários,
  endereço e link oficial do InstaDelivery.
- Imagens: hero, logo e social OG gerados a partir da embalagem enviada, sem telefone
  ou QR code no bundle público.
- Contratos atualizados: catálogo, cliente, assets, motion, quiz, identidade,
  originalidade, experiência, capa, share copy, seed administrativo e funil.
- Fonte externa: InstaDelivery consultado; como o catálogo depende de JavaScript,
  nenhum item não confirmado foi inventado.
- Validação: 83 projetos; scaffold, boundaries, catálogo, assets, funil e JSON válidos.
- Decisão de publicação: somente GitHub (`zeroweb-2026`); nenhuma hospedagem externa
  ou domínio `chatgpt.site` foi usado.
# 2026-09-06 — fechamento do backlog de identidade visual

- **Tarefa:** auditoria dos 83 portfolios para localizar contratos de identidade, logos e imagens sociais pendentes.
- **Stack aplicada:** `0web-skill-router` → `0web-skill-discovery` → `0web-portfolio-art-direction` → `0web-design-system` → `0web-ui-quality-gates`.
- **Achados:** 11 contratos estavam em `LOGO_PENDING` usando o fallback genérico; 4 estavam em `CONCEPT_PENDING_APPROVAL` apesar de já terem assets conceituais entregues.
- **Alterações:** marcas SVG art-directed e OGs JPEG refeitos para Almeida Torres, Marmitas do Barreiro, Casa Nativa, Clínica Integrada, Ateliê Encanto da Baía, Oficina Náutica Guaratuba, Reparos do Litoral, Sabores da Baía, Conserta Mirassol, Delícias Caseiras Mirassol e Elétrica Bairro Brasil; 15 contratos marcados como entregues; script reprodutível `scripts/complete-pending-identities.mjs` criado.
- **Validação:** `validate-portfolio-assets`, `validate-portfolio-logos`, `validate-portfolio-icons`, `validate-portfolio-catalog` e `validate-portfolio-scaffold` aprovados para 83 projetos.
- **Privacidade:** nenhum telefone, endereço ou `wa.me` entrou nas imagens sociais ou no novo SVG de marca.
- **Fechamento documental:** `scripts/document-all-portfolio-identities.mjs` registrou contratos individuais para os 68 projetos que já possuíam assets, totalizando identidade declarada em 83/83.
- **Rodada visual P0:** auditoria renderizada identificou 21 projetos que exibiam foto/capa/anúncio como logo; `scripts/complete-logo-backlog.mjs` criou marcas dedicadas e capas sociais OG legíveis para todos, sem alterar assets oficiais já reconhecidos.
## 2026-09-07 — proteção permanente de identidade visual

- Documentada a política de proteção de marca em `docs/BRAND_ASSET_POLICY.md`.
- A logo original da 0WEB e identidades dos portfólios não podem ser
  substituídas por fallbacks, aproximações ou redesenhos sem autorização
  explícita.
- Falhas de carregamento devem ser corrigidas na origem/pipeline, preservando
  integralmente a arte original.
## 2026-09-07 — contrato global de execução, SEO e publicação

- Criado `docs/0WEB_EXECUTION_CONTRACT.md`, obrigatório para qualquer ferramenta
  ou agente que altere o portal e seus portfólios.
- Formalizados leitura prévia do Git, uso máximo de skills relevantes, SEO/LLM,
  `/portfolio` como catálogo premium, identidade por projeto e evolução contínua.
- Tornada obrigatória a validação, documentação e publicação imediata no GitHub
  oficial por PR integrado em `main`.
## 2026-09-07 — Centro Mega em `/portfolio/centro-mega`

- Pesquisados Linktree, vhsys, Instagram, Facebook e publicação de inauguração;
  Instagram foi mantido como link oficial porque o feed não estava acessível de
  forma verificável para captura das seis últimas postagens.
- Criada identidade técnica própria em azul-marinho, ciano e dourado, com
  composição blueprint, logo e três assets fornecidos preservados no diretório
  exclusivo do slug.
- Adicionados catálogo, registry, funil, copy de compartilhamento, metadata,
  imagem social, motion override e perfil de conversão individual.
- CTA usa o funil seguro `centro-mega`; contatos operacionais não entram no
  bundle público.
- Skills aplicadas: router, discovery, art direction, design system, quality
  gates, SEO/LLM, performance, acessibilidade e browser-QA planejado.
- Validações atuais: boundaries 84, catálogo 84, scaffold 84, conversão 84,
  runtime administrável sem MISSING, privacidade OK e TypeScript OK.
## 2026-09-07 — feed social Centro Mega confirmado

- Adicionadas as seis URLs individuais fornecidas pelo responsável ao bloco
  social de `/portfolio/centro-mega` (3 Reels e 3 publicações).
- Cada card abre a publicação original em nova aba, com rótulo acessível e sem
  copiar conteúdo do Instagram para o bundle.
## 2026-09-07 — organização exclusiva da entrada `/portfolio`

- Escopo deliberadamente limitado a `src/routes/portfolio.index.tsx`; nenhuma
  rota `/portfolio/<slug>` ou outro endereço foi alterado.
- Compactado o cabeçalho do catálogo e adicionados indicadores rápidos de
  projetos, segmentos e presença/CTA.
- Melhorada a semântica dos chips de segmento (`aria-pressed`) e a leitura do
  estado de filtros, com limpar filtros em um único toque e chips ativos.
- TypeScript, build e `git diff --check` aprovados.
# 2026-09-07 — `/servicos` como loja virtual compacta

- **Escopo:** somente a rota raiz `/servicos/`; páginas `/servicos/<slug>` não foram alteradas.
- **Regra:** a vitrine publica apenas produtos com imagem própria e preço numérico maior que zero.
- **Interface:** cards compactos com imagem, nome, resumo curto, preço e ação; removidos blocos editoriais e complementares do índice.
- **Documentação:** criado `docs/SERVICOS_SHOP_STANDARD.md` como contrato de publicação da loja.
# 2026-09-07 — Pastelaria e Lanchonete Route 66

- **Tarefa:** criação da rota pública `/portfolio/pastelaria-route-66` com informações verificadas pelo operador, fotos locais recebidas e funil individual.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`, `0web-portfolio-art-direction`, `0web-design-system`, `0web-ui-quality-gates`; padrões Client Standard, New Client Playbook, Conversion Intelligence e Conversion Narrative.
- **Achados:** negócio real no Prado Velho, Curitiba; endereço, horário, modalidades de atendimento e fotos fornecidos. Não foram inventados preços, cardápio detalhado, avaliações ou cobertura de entrega.
- **Ativos:** logo Route 66, capa OG derivada da fachada real, versões WebP e fotos de referência vinculadas ao slug.
- **Produto:** documentado `docs/0WEB_AI_PROSPECTING_PLATFORM_STANDARD.md` como especificação/backlog de pesquisa, geração, leads, versões e pacotes de site.
- **Validação:** executar gates de catálogo, assets, boundaries, scaffold, SEO, privacy, performance, conversão, testes e build antes do commit/publicação.

## 2026-09-07 — correção do funil Route 66

- Corrigida a concorrência entre o pop-up externo da 0WEB e o funil do cliente:
  qualquer CTA de `/portfolio/<slug>` agora sinaliza a abertura do atendimento
  antes de renderizar o modal individual.
- Substituído o seed genérico de alimentação da Route 66 por perguntas próprias
  de pedido, modalidade de atendimento e prazo; nenhum contato operacional é
  exposto no bundle público.
- Aplicados `0web-skill-router`, `0web-skill-discovery` e
  `0web-ui-quality-gates`; validações de boundaries, scaffold, conversão, SEO,
  privacidade e build executadas antes da publicação.

## 2026-09-08 — auditoria do main e contrato cumulativo de discovery

- **Tarefa:** auditoria do `main` após rodadas no Lovable e documentação do
  processo “nome do negócio → pesquisa pública → página rica e funcional”.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`,
  `0web-design-system` e `0web-ui-quality-gates`; `weise25/LocalSite-ai` foi
  revisado como **REFERENCE_ONLY**, pois seu stack não substitui a arquitetura
  e os gates do 0WEB.
- **Achados:** 25 commits novos no remoto; 85 clientes, funis, logos e assets
  passaram nos contratos estruturais. A auditoria visual deixou fila explícita
  de 40 capas pendentes, 6 pares de alta similaridade e itens P1/P2.
- **Alterações:** ampliado o padrão de prospecção com proveniência,
  classificação de evidência, estados de publicação, pacotes de presença,
  capacidades condicionais, não-regressão e limpeza local obrigatória; o padrão
  foi roteado em `AGENTS.md` e no contrato de execução.
- **Validação:** boundaries, catálogo, conversão, scaffold, logos, assets,
  ícones, performance, privacidade, contato no dist, funil, originalidade,
  experiência e qualidade visual executados no `main` atual.

## 2026-09-08 — correção de publicação do Your Brutus Burguer

- **Tarefa:** corrigir a projeção que torna `/portfolio/your-brutus-burguer`
  visível na vitrine e na gestão pública.
- **Skills:** `0web-skill-router` → `0web-skill-discovery` →
  `0web-portfolio-art-direction` → `0web-design-system` →
  `0web-ui-quality-gates`.
- **Achado:** a rota e o catálogo canônico já estavam registrados, mas o seed
  determinístico do catálogo estava desatualizado e o projeto possuía um
  `clientKey` interno diferente do slug público.
- **Correção:** resolução e conformidade de assets agora reconhecem tanto o
  slug público quanto o `clientKey` interno, e o
  `portfolio-admin-seed.json` foi regenerado com o projeto publicado, logo,
  OG, Kit de Presença e status `COMPLETE`.
- **Funil:** perfil de conversão exclusivo para cardápio, burger e porções;
  sem herdar perguntas ou linguagem de outro negócio.
- **Vitrine:** a ordenação “Mais recentes” agora respeita a ordem append-only
  do catálogo canônico após a prioridade regional; novos projetos não ficam
  escondidos atrás do carregamento progressivo.
# 2026-09-08 — Brutus: funnel próprio e WhatsApp server-side

- Tarefa: corrigir o funil do Your Brutus Burguer e eliminar o CTA externo do cardápio.
- Skills: `0web-skill-router`, `0web-skill-discovery`, `0web-portfolio-art-direction`, `0web-design-system`, `0web-ui-quality-gates`.
- Achados: a página ainda apontava CTAs para `menu.brendi.com.br`; o handoff moderno só consultava env e ignorava o destinatário privado administrável.
- Alterações: todos os CTAs públicos do Brutus agora apontam para o funil próprio; o resolver server-only consulta a configuração privada de `portfolio_client_settings` (com env como precedência), sem expor telefone no bundle.
- Validação: diff check, TypeScript e gates de catálogo/funil executados antes da publicação.

# 2026-09-08 — proteção permanente da logo institucional 0WEB

- **Tarefa:** restaurar a logo original exibida no cabeçalho e impedir novas
  substituições acidentais na raiz do portal.
- **Skills:** `0web-skill-router`, `0web-design-system`, `0web-ui-quality-gates`.
- **Achado:** `BrandLogo` dependia de um asset remoto `/__l5e`, permitindo que a
  arte exibida divergisse da versão original versionada.
- **Alterações:** `BrandLogo` agora usa `public/0web-logo.png`; manifesto SHA-256
  e `validate:brand-integrity` tornam o asset institucional imutável durante o
  build. A política documenta isolamento entre raiz 0WEB e assets por slug.
- **Validação:** manifesto de integridade executado com sucesso; diff revisado
  antes da publicação.

# 2026-09-08 — auditoria de escopo do publish Your Brutus Burguer

- **Tarefa:** separar a publicação do Brutus de mudanças que não pertenciam ao
  projeto e restaurar os registros não relacionados.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`,
  `0web-ui-quality-gates`.
- **Correção:** restauradas as referências anteriores de Paraíso do Hot Dog,
  R Beauty e o perfil de motion do Brutus; removido o asset social criado fora
  do escopo. O catálogo, o componente, os assets e o funil próprios do Brutus
  permanecem preservados.

# 2026-09-08 — Pinturas Nunes: presença pública e funil individual

- **Tarefa:** criar `/portfolio/pinturas-nunes` a partir do material original
  fornecido pelo cliente, com identidade, SEO, presença visual e captação
  próprios.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`,
  `0web-portfolio-art-direction`, `0web-design-system` e
  `0web-ui-quality-gates`; aplicados também Client Standard, New Client
  Playbook, Presence Kit, Conversion Intelligence e Conversion Narrative.
- **Direção:** sistema autoral “superfícies em transformação”, em azul-marinho
  e dourado, com marca vetorial própria e o cartaz fornecido como material
  original/OG. Foram rejeitadas fotos ou obras geradas que pudessem sugerir
  execução não comprovada.
- **Fatos registrados:** responsável Gabriel Nunes; pintura residencial e
  predial, grafiato, texturas, pintura decorativa, telhados, calhas, grades,
  portões, cadeirinhas e balancinhos. Cidade, preços, métricas e depoimentos
  não foram inventados.
- **Funil:** migration publicada com perguntas específicas por serviço e
  ambiente; destinatário permanece server-side sob
  `PORTFOLIO_WHATSAPP_PINTURAS_NUNES`, sem telefone no bundle público.
- **Isolamento:** nenhuma peça de raiz, logo, fonte, header ou footer
  institucional da 0WEB foi alterada. Os assets pertencem somente a
  `public/images/pinturas-nunes/`.

# 2026-09-09 — EN — Estrutura Nacional: landing industrial exclusiva

- **Tarefa:** criar `/portfolio/estrutura-nacional` com landing de conversão própria, SEO local e funil de orçamento individual.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`, `0web-portfolio-art-direction`, `0web-design-system` e `0web-ui-quality-gates`; aplicados Client Standard, New Client Playbook, Conversion Intelligence, Conversion Narrative e Funis.
- **Direção:** composição industrial "malha estrutural", com azul aço, âmbar técnico, imagem pública fornecida da sede e arquitetura própria — sem reaproveitar o layout de outro cliente.
- **Fatos:** fabricação e montagem de estruturas metálicas, abrasivos e arames para solda, perfis estruturais e soluções em aço; foco em São José dos Pinhais e Região Metropolitana de Curitiba. Não foram adicionadas avaliações, métricas, certificações ou promessas não verificadas.
- **Funil e privacidade:** todos os CTAs apontam para a captação `estrutura-nacional`; o WhatsApp é resolvido apenas no servidor pelo secret `PORTFOLIO_WHATSAPP_ESTRUTURA_NACIONAL`, sem número no bundle público.
- **Isolamento:** nenhuma logo, tipografia, header, footer ou asset institucional da 0WEB foi alterado. Todos os arquivos visuais novos pertencem somente a `public/images/estrutura-nacional/`.

## 2026-09-09 — Capas autorais prioritárias e correção Route 66

- Tarefa: corrigir a capa vazia da Pastelaria Route 66 e iniciar a remediação das capas provisórias prioritárias.
- Skills/padrões: 0web-skill-router, 0web-portfolio-art-direction, PORTFOLIO_COVER_STANDARD e quality gates.
- Alterações: Route 66 recebeu pastel e café como foco visual; Route 66, Pinturas Nunes, BTB Construção, Easy Clean e Salão da Márcia foram registrados no plano curado e ganharam `capa-card.jpg` 16:10 com focal point.
- Autenticidade: todas são composições de marca sem texto, contato, depoimento, métrica ou falsa prova fotográfica.
- Zona congelada: nenhum ativo institucional 0WEB foi alterado.
- Validação: assets, logos, fronteiras, originalidade e qualidade visual passaram; testes/build executados na sequência.

## 2026-09-10 — Onda 1 de performance de imagem + inventário de capas
- Tarefa: otimizar imagens preservando aparência, criar acompanhamento de capas pendentes, medir funil e revisar security scan.
- Skills: 0web-ui-quality-gates, 0web-design-system, 0web-portfolio-art-direction (leitura), performance.
- Execução:
  - `scripts/optimize-images-wave.mjs`: recompressão in-place (mesmo caminho, mesmo formato, downscale só acima de 1800px),
    com gate de equivalência visual por MAE ≤ 2/255 em miniatura 256px. Onda 1: 40 arquivos, 90,7 MB → 27,8 MB (−69,3%),
    0 reprovações visuais. Relatório: `reports/image-optimization-wave.json`. Restam ~120 arquivos > 300 KB (IMAGE_PERFORMANCE segue ABERTO).
  - `/app/portfolio-capas`: página administrativa com status e motivo de cada capa (89 projetos, 47 publicadas, 42 pendentes).
  - `scripts/report-portfolio-cover-backlog.mjs` → `docs/PORTFOLIO_COVER_BACKLOG.md`: plano por cliente (foto? logo? variantes? o que falta).
- Validação: tsgo, brand-integrity (6 assets), portfolio-boundaries (89), visual-quality (34 PREMIUM / 54 STANDARD / 1 NEEDS_UPGRADE),
  `bun test` 395/0, `bun run build` OK, Playwright 393px e 1440px (reduced motion) sem imagem quebrada, sem overflow e sem erro novo de console.
- Security scan: 0 findings ativos em todos os scanners (agent, supabase, supply chain, MCP, connectors).

## 2026-09-10 — Ondas de imagem 2-4 + hubs regionais reversos
- Otimização aplicada em mais 200 imagens (public/images: 257 MB → ~102 MB), gate de equivalência visual MAE ≤ 2; 1 arquivo reprovado e mantido original (maximos-cabeleireiros/logo.png).
- `/app/portfolio-capas` passou a ordenar as capas pendentes pelo tráfego real dos últimos 30 dias (`portfolio_view`) e link adicionado em `/app/portfolio`.
- `portfolioPlaceHubsForProject()` + rodapé canônico: cada `/portfolio/<slug>` agora aponta para os hubs de cidade e bairro (`/portfolio-em/<local>`), fechando o ciclo de interlink regional.
- Auditoria: 89 projetos com title, description e og:image absolutos, únicos, sem duplicidade.
- Validação: tsgo 0, 395 testes, build 495 arquivos limpos, marca/boundaries OK, Playwright 393px e 1440px sem imagem quebrada nem overflow.
- Publicado; IndexNow 200 com 190 URLs (portfólio + regionais); sitemap regional enviado ao Search Console (portfólio: 151 URLs, 0 erros).

## 2026-09-13 — Blindagem ZERO_FUNNEL_DRIFT

- Tarefa: restaurar a equivalência entre a prévia aprovada no quiz de
  `/portfolio/:slug` e a mensagem entregue pelo redirect tokenizado.
- Skills/padrões: `0web-skill-router`, `0web-experience-design-max` para o
  fluxo de formulário, `PORTFOLIO_FUNNELS`, Supabase e verificação ponta a
  ponta Vercel. Revisão visual foi classificada como `NOT_APPLICABLE`: nenhuma
  composição, identidade ou layout foi alterado.
- Achado: o merge `229e27c9` separou os geradores, deixou de persistir a
  localização mostrada na prévia e removeu o teste de sincronismo.
- Alterações: gerador canônico único restaurado; localização da prévia
  persistida no lead; redirect final reutiliza o mesmo gerador; gate
  operacional agora exige o contrato e o teste `ZERO_FUNNEL_DRIFT`.
- Validação focada: 26 testes, 102 asserções, zero falhas; gate operacional
  aplicado aos 92 projetos do catálogo.

## 2026-09-15 — Fechamento de alinhamento seguro dos portfólios

- **Tarefa:** consolidar a versão remota atual dos 92 sites de cliente e
  confirmar o contrato global de catálogo, isolamento, metadados, scaffolding,
  camada padrão e funis sem expor destinos operacionais.
- **Skills:** `0web-skill-router`, `0web-skill-discovery`,
  `0web-ui-quality-gates`, `PORTFOLIO_CLIENT_STANDARD`,
  `PORTFOLIO_GLOBAL_STANDARDS` e `PORTFOLIO_FUNNELS`. Skills externas foram
  rejeitadas por não serem necessárias para uma reconciliação de configuração
  e por não ampliarem a superfície de segurança.
- **Achado:** 92/92 projetos passam nos contratos globais. Os destinatários
  comprovados seguem resolvidos exclusivamente no servidor; os casos sem fonte
  oficial permanecem em recuperação de lead, sem fallback ou reutilização de
  outro cliente.
- **Validação:** catálogo, boundaries, meta, scaffold, standards, privacidade
  de fonte, contrato operacional de funil, projetos completos e matriz
  runtime/admin passaram na cópia remota auditada. O relatório de
  reconciliação foi atualizado para distinguir publicação segura do portal de
  ativação de entrega direta por destinatário comprovado.

# 2026-09-20 — Auditoria premium: mídia real, identidade, motion e zero-template

- **Tarefa:** somente inspecionar, estudar referências e consolidar o entendimento de qualidade exigido para novos `/portfolio/:slug`; nenhum componente/página foi alterado.
- **Skills/lentes revisadas:** `0web-skill-router`, `0web-skill-discovery`, `0web-experience-design-max`, `0web-landing-experience`, `0web-portfolio-art-direction`, `frontend-design`, UI/UX Pro Max, Apple/interaction review, Web Motion/UX Motion/UI Animator, `web-design-guidelines`, `react-best-practices`, browser QA e `canvas-design` para criativos quando aplicável.
- **Referências externas auditadas:** UX Motion Design (Medium), Wix Animation, SVGator animated landing pages, Landingi, Nicepage, Awwwards, A1 Gallery e Exhibita.
- **Achado principal:** os padrões existentes já proibiam clone visual e já exigiam mídia/identidade/motion; a lacuna observada nos dois projetos recentes foi de **aceitação**. Assets e motion básicos estavam sendo tratados como suficientes.
- **Documentação criada:** `PORTFOLIO_PREMIUM_EXPERIENCE_ACCEPTANCE_STANDARD.md` e `reports/PORTFOLIO_PREMIUM_GAP_AUDIT_2026-09-20.md`.
- **Nova leitura normativa:** `logo exists`, `cover exists`, `motion exists` e `media searched` deixam de ser checks binários suficientes; precisam passar qualidade, provenance, originalidade perceptual e evidência de runtime.
- **Escopo preservado:** zero mudanças em TSX, assets de cliente, rotas, funis, WhatsApps, catálogo, SEO runtime ou layouts nesta rodada.

# 2026-09-20 — Pipeline autônomo R2 + skill canônica

- **Tarefa:** consolidar a criação autônoma de `/portfolio` por nome + localização
  e documentar o contrato R1 → R2 já integrado ao runtime.
- **Skills:** `0web-skill-router`, nova
  `0web-portfolio-autonomous-pipeline`; UI/motion classificados como
  `NOT_APPLICABLE` nesta rodada documental.
- **R1:** `portfolio-autonomous-research.server.ts` continua responsável por
  entity resolution, pesquisa pública, provenance, provider calls/errors,
  mídia/reviews candidatos e lacunas.
- **R2:** `portfolio-autonomous-content.ts` transforma somente evidências
  suficientes em briefing, hero, copy, CTA, SEO, discovery, schema draft, FAQ
  e etapas. Serviço/diferencial ausente permanece ausente.
- **Persistência:** `source_snapshot.autonomous_research` e
  `source_snapshot.autonomous_content` ficam separados; o estado geral usa
  `autonomous_pipeline.contract = 2`.
- **Estados:** `content_composed`, `content_partial`, `blocked_identity` e
  `blocked_provider`.
- **Governança:** skill registrada em `AGENTS.md`,
  `AGENT_SKILLS_GOVERNANCE.md`, `REGISTRY.md` e `ORCHESTRATION.md`.
- **Validação anterior da implementação:** preview Vercel e produção ficaram
  `READY` no commit `dbe0babd053b01e7499b27ada947d82aca09134a`.


# 2026-09-20 — R1 · promoção conservadora de serviços estruturados

- **Tarefa:** ampliar a pesquisa autônoma sem transformar inferência em oferta
  comercial.
- **Skill:** `0web-portfolio-autonomous-pipeline`.
- **Alteração:** novo `portfolio-autonomous-evidence.ts` promove para
  `facts[].field=service` apenas campos estruturados explícitos de
  serviço/especialidade vindos da entidade Google/KG resolvida com confiança
  `>= 70`.
- **Bloqueios preservados:** descrição, snippet, categoria, produtos, flags
  booleanas de atendimento e conhecimento genérico do segmento não viram
  serviço.
- **Testes:** cobertura adicionada para allowlist, deduplicação implícita,
  exclusão de texto livre/produto e rejeição de entidade com confiança 60.
- **Escopo:** sem UI, sem alteração de WhatsApp, sem promoção automática de
  review, preço, diferencial ou mídia.


# 2026-09-20 — JSON-LD Google Meu Negócio · provider sem @id duplicado

- **Tarefa:** fechar o gate SEO da rota `/servicos/google-meu-negocio`.
- **Causa:** o bloco `Service.provider` ainda referenciava
  `https://0web.com.br/#localbusiness`; o validador interno trata a segunda
  ocorrência do mesmo `@id` como duplicação, mesmo sendo uma referência.
- **Correção:** o provider do serviço voltou a ser `Organization` inline, sem
  `@id`; o nó institucional global permanece como fonte canônica separada.
- **Escopo:** sem alteração visual, preço, CTA, funil ou conteúdo público.


# 2026-09-20 — Workflow de sitemap · gatilho compatível

- **Tarefa:** remover a falha de startup do workflow
  `portfolio-sitemap-sync.yml`.
- **Diagnóstico:** o workflow falhava sem criar jobs inclusive em pushes de
  branches fora de `main`, sinal de falha na avaliação da configuração.
- **Correção:** o filtro de rota deixou de usar o glob
  `sitemap-portfolio[.]xml.ts` e passou a usar
  `src/routes/sitemap-portfolio*.ts`, cobrindo os nomes TanStack com
  `[.]xml` sem depender de classe de caracteres no filtro.
- **Autoverificação:** o próprio YAML entra em `paths`, para que esta correção
  gere uma execução real ao chegar em `main`.


# 2026-09-20 — CI de pop-up · mesma cobertura, sem espera artificial longa

- **Tarefa:** reduzir a duração do `portfolio-gates` sem remover asserções.
- **Causa:** o E2E aguardava timers reais de 10–25 s em cada slug; com todo o
  catálogo, a etapa de pop-up consumia grande parte dos ~40 min do workflow.
- **Correção:** somente no browser Playwright do teste, timers >= 5 s são
  comprimidos para 800 ms. O teste continua verificando popup único, não
  reaparecer na sessão, `?preview=1` e supressão de
  `?0web_preview=1`.
- **Auditoria temporal:** `POPUP_REAL_TIMING=1` restaura integralmente os
  tempos reais sem alterar o código público.
- **Runtime:** zero mudança no componente `PortfolioUpsellPopup` ou na
  experiência do visitante.

## 2026-09-21 — Autoescola APTOS
- **Tarefa:** novo `/portfolio/autoescola-aptos` pelo lifecycle v2.
- **Skills aplicadas:** roteamento 0WEB; discovery; research intelligence; autonomous pipeline; art direction; experience design max; landing premium/CRO; design system; layout engineering; motion; SEO; accessibility; performance; UI quality gates.
- **Recursos usados:** site oficial e assets versionados; Creative Composition Brief; composição autoral; media plan; motion primitives; funil por clientKey; catálogo e registries; schema local factual.
- **Rejeitados:** template/Blueprint compartilhado, parallax, 3D, vídeo, marquee, depoimentos e métricas adicionais — sem função decisória ou evidência. Projeto Lovable de referência ficou ATTEMPTED_BLOCKED por falta de acesso.
- **Validação:** gates e QA visual registrados no manifesto e quality matrix do cliente.

# 2026-09-25 — Paridade de criação e enforcement anti-template

- **Tarefa:** impedir que novos `/portfolio/:slug` sejam publicados como o
  mesmo esqueleto com alterações cosméticas.
- **Diagnóstico:** `PortfolioManagedView` usa ordem fixa de blocos e presets que
  alteram principalmente hero/grid/altura; o gate Managed não cobre composição.
  O lifecycle ainda continha referências antigas ao
  `PortfolioBlueprintRenderer`, conflitantes com a norma autoral.
- **Protocolo:** painel/Managed, pipeline autônomo, scaffold e código direto
  passam a obedecer ao mesmo contrato. Preset é somente workbench/preview;
  `READY/PUBLISH` requer composição autoral ou composition graph específico.
- **Enforcement:** CI passa a executar a regressão de originalidade do código
  com `--enforce`; o runner de `PROJECT_UNIQUENESS_GATE` agora respeita
  `compositionContract` V2 e seus campos de jornada/ritmo. Projetos Managed
  novos recebem `authorial_composition.required=true` e o gate de conformidade
  bloqueia `READY/PUBLISHED` enquanto o slug não possuir composição autoral
  registrada; projetos Managed legados sem essa marca permanecem intactos.
- **Escopo:** nenhuma landing publicada foi redesenhada nesta rodada; mudança
  forward-only de governança e gates.

# 2026-09-25 — Managed composition graph · geração autoral automática

- **Tarefa:** avançar a fábrica para que projeto novo Managed não dependa de JSX
  manual para sair do workbench genérico.
- **Implementação:** novo `portfolio-managed-composition.ts` gera três direções
  divergentes por projeto e persiste a selecionada em
  `source_snapshot.authorial_composition.plan`.
- **Anti-template:** não há mapeamento `segment -> template`. A composição usa
  a forma real do conteúdo e uma semente estável do projeto; assinaturas iguais
  ou com similaridade >= 0,68 contra Managed existentes são rejeitadas.
- **Runtime:** `PortfolioManagedAuthorialView` interpreta o graph e varia
  abertura, header, ordem dos capítulos, oferta, galeria, processo, FAQ, CTA,
  densidade, geometria e estratégia mobile. O `PortfolioManagedView` anterior
  fica como fallback de legado/workbench.
- **Lifecycle:** drafts Managed são recompostos quando a base factual muda;
  READY/PUBLISH continua bloqueado se não existir composição válida.
- **Escopo:** forward-only; nenhum portfolio legado é redesenhado nesta rodada.

# 2026-09-25 — SEO universal e grafo interno de portfólios

- **Escopo:** todos os `/portfolio/:slug` publicados, atuais e futuros.
- **Rede interna:** `PortfolioStandardShell` passa a renderizar
  `PortfolioSeoNetwork`, ligando cada projeto a até seis páginas publicadas
  por segmento, cidade, estado e afinidade de tags/serviços.
- **Dados estruturados:** a mesma rede é exposta como `ItemList` JSON-LD.
- **Metadados:** rota dinâmica usa title universal determinístico, fallback de
  description pelo catálogo, contexto editorial de keywords, `og:locale`,
  `twitter:image:alt` e hreflang `pt-BR/x-default`.
- **Managed:** contexto factual de nome, segmento, cidade, estado e serviços é
  repassado ao grafo sem depender do catálogo versionado.
- **Gate:** teste universal entrou em `test:portfolio-ops`/prebuild e garante
  cobertura integral, seis relações, ausência de self-link e titles únicos <=65.
- **Política:** escala não autoriza doorway pages, stuffing, conteúdo duplicado
  ou dados locais inventados.

# 2026-09-25 — Enriquecimento semântico individual · portfólios

- **Contexto factual:** cada página publicada passa a expor marca/segmento/localidade e até
  cinco temas derivados de tags ou serviços reais.
- **SEO local:** páginas com cidade/estado reconhecidos passam a devolver links para os hubs
  regionais já existentes em `/portfolio-em/*`, fechando o circuito hub ↔ projeto.
- **Anti-spam:** localidade duplicada é filtrada dos tópicos e não há criação automática de
  serviços, bairros, preços, avaliações ou fatos não comprovados.
- **Managed:** o mesmo resolvedor usa o contexto factual já salvo no projeto.
- **Gate:** testes universais cobrem contexto semântico e backlinks regionais.

# 2026-09-25 — Grafo universal de entidades · Schema.org

- **WebPage + entidade:** todos os portfolios publicados passam a emitir um
  grafo JSON-LD com WebPage, entidade principal, BreadcrumbList e imagem real
  quando disponível.
- **Localidade:** cidade/estado comprovados geram `Place` e
  `spatialCoverage`; localidades genéricas continuam excluídas.
- **Serviços:** projetos Managed fornecem nós `Service` apenas a partir de
  serviços explícitos já salvos. Tags do catálogo permanecem `DefinedTerm` e
  não são promovidas a oferta.
- **Classificação conservadora:** a entidade universal usa `Thing` para evitar
  classificar como Organization/Person sem prova. Schemas específicos de
  clientes continuam podendo complementar o grafo.
- **Gate:** teste universal verifica WebPage, entidade, breadcrumb, Place e a
  separação entre tags editoriais e serviços reais.

# 2026-09-25 — Onda 1A de originalidade · Bruna Diarista

- **Baseline:** Bruna score 66, HIGH_SIMILARITY com POPYS; SECTION_ORDER_SIMILARITY 100%.
- **Mudança:** hero split/card-grid substituídos por composição editorial de agenda, pôster fotográfico, tabela linear de diárias e serviços em notas de rotina.
- **Preservado:** preços, dias de atendimento, serviços, Curitiba/Região e funil.
- **Plano:** `docs/PORTFOLIO_EVOLUTION_MICRO_ROUNDS.md` passa a ser a fila canônica da onda de redução de similaridade e dívida visual.

# 2026-09-26 — Onda 1B de originalidade · POPYS

- **Baseline pós-1A:** POPYS ↔ Easy Clean score 62, HIGH_SIMILARITY.
- **Mudança:** composição B2B operacional com leitura rápida, matriz ambiente/escopo/modalidade, imagem em faixa e processo vertical.
- **Removido:** hero split padrão e grid de cards de serviços.
- **Preservado:** serviços confirmados, Curitiba/Região, modalidades pontual/periódica e funil individual.
- **Gate de saída:** POPYS deve cair abaixo de HIGH_SIMILARITY sem regressão nos demais projetos.

# 2026-09-26 — Onda 1D de originalidade · Embalar Embalagens

- **Baseline:** Embalar ↔ Maximos score 61, último par HIGH_SIMILARITY.
- **Mudança:** composição de varejo baseada em prateleiras e fotos reais da loja; manifesto amplo, mosaico documental, índice linear de categorias e consulta/retirada.
- **Removido:** hero split clássico, grid escuro de três cards e painel final arredondado compartilhado com Maximos.
- **Preservado:** categorias confirmadas, endereço, fotos reais, finalidade comercial e funil individual.
- **Contexto da onda:** Micro 1B reduziu HIGH_SIMILARITY de 4 para 2; Easy Clean foi reclassificada para ATTENTION sem alteração direta.

# 2026-09-26 — Onda 2A de originalidade · JS Elétrica

- **Onda 1 encerrada:** 96 projetos · 0 HIGH_SIMILARITY · 0 CLONE.
- **Baseline 2A:** JS Elétrica score 60, ATTENTION, nearest Maximos Cabeleireiros.
- **Mudança:** landing convencional substituída por composição de central técnica: painel de escopo, mapa de circuitos, registro de campo, ambientes codificados e barra operacional.
- **Preservado:** conteúdo oficial, foto documental, `heroImageUrl`, Curitiba/Região e funil individual.
- **Estratégia:** alterar um lado do par primeiro e medir o efeito sobre ambos antes de tocar Maximos.

# 2026-09-26 — Onda 2B de originalidade · Águia Sul Sinalização

- **Baseline:** score 59, ATTENTION, nearest Diego Montador de Móveis.
- **Direção autoral:** composição de planta de sinalização/mapa de piso, com grid técnico, legenda, mapa linear de escopo, setores de circulação e CTA operacional.
- **Anti-template:** removidos hero split escuro, grid de quatro cards e bloco genérico de diferenciais que aproximavam Águia Sul de Diego.
- **Mídia:** nenhuma foto de obra foi inventada; a marca oficial permanece, e a linguagem visual é construída com elementos gráficos próprios de sinalização.
- **Preservado:** serviços, Curitiba/região e funil individual.

# 2026-09-26 — Onda 2C de originalidade · MP Festas e Eventos

- **Baseline:** score 59, ATTENTION, nearest Studio de Cílios.
- **Direção autoral:** storyboard de celebração, hero fotográfico full-bleed com briefing lateral, pacotes em pauta linear e galeria como capítulo editorial.
- **Anti-template:** removidos hero split convencional, três cards de pacote e fechamento em cartão branco semelhantes ao Studio de Cílios.
- **Preservado:** preços a partir de R$ 160/R$ 250/R$ 350, Araucária/região, Instagram oficial já utilizado, montagem/taxa de deslocamento já presentes e funil.

# 2026-09-26 — Onda 2D de originalidade · Cris Presentes

- **Baseline:** score 57, ATTENTION, nearest Catharine Lima Studio.
- **Direção autoral:** gift finder de comércio local, com busca por pistas, corredor linear de categorias, ficha da filial e CTA de disponibilidade/retirada.
- **Anti-template:** removidos hero split de studio, grid de cinco cards, bloco imagem+texto e CTA central que coincidiam com Catharine.
- **Preservado:** Rua Pedro Trevisan 58, lojas 06/07, Colônia Rio Grande, São José dos Pinhais, categorias registradas e funil.

# 2026-09-26 — Onda 2E de originalidade · Confeitaria Chyrley

- **Baseline:** score 56, ATTENTION, nearest Studio de Cílios.
- **Direção autoral:** balcão de encomendas e cardápio de ocasião, com hero full-bleed, menu linear, faixa operacional e bloco tipográfico 6–100 pessoas.
- **Anti-template:** removidos hero split, quatro cards em grade e fechamento em card que aproximavam Chyrley do Studio de Cílios.
- **Preservado:** bolos personalizados, kit festa, salgados, Copo da Felicidade, faixa de kits 6–100 pessoas, crédito/débito, retirada no Rio Bonito, Uber a combinar e funil.
- **Operação:** a micro pode ser validada em PR, mas o merge fica condicionado à normalização do build-rate-limit do Vercel para evitar ampliar divergência entre main e produção.



# 2026-11-24 — 0WEB shared performance correction

- **Scope:** PR #552, initial route loading and 404-only module graph.
- **Skill:** `react-best-practices` (`APPROVED_GLOBAL`, Vercel Labs/agent-skills); applied `bundle-dynamic-imports`, `bundle-conditional`, and `rendering-hydration-no-flicker`.
- **Evidence:** existing Lighthouse artifacts showed only 6.7 kB mean script-transfer reduction from the first FunnelRunner split, while the global RouteLoader eagerly fetched the 149.7 kB institutional logo and root statically imported 404-only Header/Footer.
- **Change:** suppress initial full-screen loader/logo while preserving client-navigation progress/overlay; defer 404-only Header/Footer modules.
- **Safety:** no BrandLogo/header/footer source, logo pixels, CSS, client page, funnel persistence, CRM, database or production data changed; no dependency added.
- **QA:** focused unit/source-contract tests plus existing build, hydration, visual, funnel and Lighthouse gates on the updated PR HEAD.


# 2026-11-24 — 0WEB shared entry chunk follow-up

- **Evidence:** Lighthouse run 45447892645 found 213–224 kB unused JavaScript in the same 548 kB root entry asset; CSS/font blocking was left untouched.
- **Change:** defer contact dialog shell, cart drawer, auth guard, debug overlay, 404 UI and slow-navigation logo until their actual trigger.
- **Behavior preservation:** first cart-open event is replayed after lazy drawer listeners mount; contact wrapper remains mounted after first open; auth guard stays active on /app* and /painel*; 404 and debug behavior remain available.
- **Scope:** no CSS, fonts, image pixels, funnel persistence, CRM, catalog, database or production data changes; no new dependencies.


# 2026-11-27 — Painel Lighthouse (status) e central de leads Dona Garimpeira

- **Tarefa:** arquivo "CONTINUAR — 0WEB GROWTH ENGINE": PR de transferência, painel Lighthouse, agentes, central de leads.
- **Skills:** `0web-skill-router` (classes `dashboard`, `form`, `backend/RLS`, `docs`) → `0web-design-system` (densidade, estados) → `0web-ui-quality-gates` (rótulos, alvos de 44 px, vazio/carregando/erro).
- **Mudança:** cinco status e colunas por categoria no painel Lighthouse com filtro no servidor; central de leads administrativa em `lead_submissions` isolada pela origem do brechó, reutilizando a gravação conjunta do CRM.
- **Preservado:** página pública e funil da Dona Garimpeira, deduplicação, ledger, thresholds Lighthouse, zona institucional, demais portfólios. Sem migração e sem dependência nova.
- **Validação:** testes de regra em `tests/leads/dona-garimpeira-leads.test.ts`; fluxo real com conta administradora (cadastro, interação, status, WhatsApp, histórico) e limpeza do cadastro de verificação; painel Lighthouse lido com 11.534 medições reais; celular 390 px sem overflow.
- **Rejeitado:** ligar o formulário público ao banco sem autorização; corrigir os seis testes já tratados pela PR #561.


## 2026-12-01 — 0WEB Presença Web Essencial R1 performance remediation (branch-only)

- Reconciliação feita a partir da main pós-PR #581, sem rebase/force-push da branch paralela #580.
- Diagnóstico LHCI baseado nos relatórios LHR: CSS global 523 KB raw/74.5 KB transferidos; H1 com render delay de 1.9–2.1 s; main bundle 1.92 MB raw com 800 KB não utilizados no treemap; TBT 215–457 ms.
- Otimização isolada da campanha: folha Tailwind crítica gerada somente para a rota PWE e dependências visuais diretas; o restante do portal continua usando styles.css.
- Shell global (React Query, funnel institucional, cart e toaster) separado em chunk sob demanda; a rota PWE usa o próprio funil e não baixa esses módulos no primeiro carregamento.
- Lighthouse local recebe uma exceção explícita e restrita ao loopback para auditar os metadados indexáveis da campanha; hosts preview/staging continuam recebendo X-Robots-Tag noindex/nofollow. Nenhum threshold foi reduzido.
- Skills/políticas aplicadas: 0web-skill-router, 0WEB execution contract e Git-first release/SEO policy; sem dependências ou CLIs novas.


### Complemento — CI proporcional e responsividade PWE (01/12/2026)

- Portfolio gates PWE-only: pula testes de pop-up/funil de portfólios sem relação com a campanha; preserva acessibilidade e indexabilidade; compara apenas Home/índice do portfólio para verificar o shell compartilhado.
- E2E dedicado agora percorre 375×667, 390×844, 768×1024 e 1440×900.
- Lighthouse mantém 8 rotas mobile, um shard e thresholds inalterados; a allowlist falha fechado para qualquer arquivo fora do escopo.


## 2026-12-01 — 0WEB R5 performance das páginas de serviços

- **Skills aplicadas:** Vercel React Best Practices e Web Interface Guidelines, em escopo restrito a carregamento, imagens, contraste e labels.
- **Mudança:** stylesheet isolada para rotas de serviços sem alterar `src/styles.css`; preload/ativação não bloqueante de fontes; WebMCP, recomendações de IA, carrossel e simulador adiados; imagem hero responsiva; correções de contraste e associação de labels.
- **Preservado:** CSS/landing PWE, Home R1, identidade, preços, conteúdo, funil, SEO, Header/Footer e histórico da PR #585.
- **Validação:** teste de escopo CSS e módulos adiados adicionado; CI/Lighthouse e regressão visual pendentes antes de qualquer merge.

## 2026-12-01 — Home (/) motion + 3D

- Tarefa: levar as mecânicas de motion da /home3 para a Home e incluir 3D, mantendo as homes isoladas.
- Skills: 0web-experience-design-max, 0web-design-system, layout/motion standards. Three.js/R3F avaliado e REJEITADO (peso; CSS 3D resolve). Matriz: progress-line, parallax, stagger-up, fade-up REQUIRED; marquee em loop NOT_APPLICABLE (substituído por faixa ligada à rolagem); 1 loop (órbita).
- Validação: Playwright 390/768/1280 + reduced-motion; `bun test tests/seo/home-contact-intent.test.ts`.

## 2026-12-12 — Distribuição institucional GEO Intelligence 360° (R1)

- **Código:** `0WEB-CHAT-20261212-GEO-CAMPAIGN-DISTRIBUTION-R1`. Tornar a landing GEO encontrável pela Home, menu desktop, menu mobile, rodapé, páginas dedicadas de Google Meu Negócio e Presença Digital, serviços de SEO e Marketing Digital e mapa humano do site.
- **Implementação:** bloco destacado na Home com os quatro entregáveis documentados e ressalva sem garantia; cartões independentes do catálogo dinâmico nos menus; links contextuais e navegação direta para a landing.
- **Atribuição:** helper `geoCampaignHref` padroniza UTMs internas por superfície; âncoras HTML são usadas porque `/posicionamento-ia` responde como documento HTML independente. A landing mantém a passagem das UTMs ao funil dedicado.
- **Preservado:** PR #622/funil, landing R7, preços, CRM, persistência, consentimento, banco, logo, fontes, tokens e assets. Header/Footer alterados somente por links aditivos; manifesto SHA-256 atualizado.
- **Exceção institucional autorizada:** em 12/12/2026, o responsável aprovou explicitamente a distribuição GEO proposta (“sim.. faça isso”). A autorização cobre exclusivamente os links comerciais aditivos em `Header.tsx`/`Footer.tsx` e os pontos de descoberta descritos nesta rodada; não autoriza alterações à logo, `BrandLogo`, fontes, tokens, `styles.css` ou outros assets institucionais. A revisão visual da raiz em desktop/tablet/mobile permanece pendente de evidência antes do merge; a thread P1 continua aberta até essa conferência.
- **Skills:** `0web-skill-router`, política Git-first e evolução aditiva aplicados. Redesign/motion e `0web-experience-design-max` classificados como `NOT_APPLICABLE` para este escopo estrito de distribuição.
- **QA:** teste unitário focado adicionado; build, typecheck, testes integrais e gates responsivos/acessibilidade aguardam CI da PR. Sem alegação de merge ou publicação nesta etapa.
