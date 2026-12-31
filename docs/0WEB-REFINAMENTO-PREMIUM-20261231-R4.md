# 0WEB — Refinamento premium R4
Base 09afe779be10bf77cb1e8437c40a49b63102ff4b. Auditoria visual em produção, desktop 1363×936, 31/12; não é aprovação de release. O operador quer preservar a Proposta A, o backup _2 e as condições comerciais.

## R4.1 — correções objetivas
- Criação de Sites: constatados quatro títulos sem conteúdo (dores, benefícios, entrega e FAQ); renderizar as seções somente com conteúdo, sem excluir os dados ou guias. Área editorial final assume paleta coerente própria, sem alterar os componentes de outros serviços.
- SEO: conservar radar, funil e plano; harmonizar conteúdo complementar (token de cor distinto da Criação).
- Scroll-margin protege os títulos na entrada direta por âncora. O Header institucional é congelado pelo AGENTS.md e gate de integridade; restaurado exatamente ao original. Não modificar marca/cabeçalho por CSS indireto ou hash; contraste do header global fica fora do escopo até autorização específica.
- Anual: modal inicial mostrava “Abrindo diagnóstico…” ao clicar. Pré-aquecer lazy chunk somente por intenção do visitante, contextualizar o passo inicial à amostra. Não remover passos contratuais R1–R4, não registrar prévia como lead, não mudar orçamento, consentimento, UTM, preço, checkout, oferta ou destino.
- Homologar SSR e hidratação 390/768/1440, contraste, ausência de blocos vazios, navegação, CTA, lazy video/pixel consent, testes existentes, CI. Nenhum lead real.

## R4.2 — acabamento de assinatura (pendente)
Experiências específicas: gramado com volume e corte/recomposição, desmontagem com geometria técnica, hospedagem com fotografia ilustrativa e iluminação dia/noite; vitrine com detalhes de projetos e prévia sem perda de contexto. Campanella deve preservar identidade e Brendi, sem carrinho, com fatias em profundidade. Advocacia editorial autoral; Comércios: unificar tour e bloco genérico, validar claims de infraestrutura. SEO: aprofundar exemplos local/long-tail/IA em cenas e conteúdo verificável. Não inventar dados ou resultados; motion contextual progressivo, fallback e reduced motion. Trabalhar em rodadas isoladas; não marcar completo sem capturas e gestos reais.


## R4.1.1 — desempenho sem reduzir a experiência
O gate do shard 0 no HEAD 30aa9f7 registrou Criação 0,89/0,89, LCP 1,64s; Automação 0,89/0,86, LCP 1,55–1,75s e CLS até 0,13, com render delay dominante. Não baixar critérios nem modificar arquivos de marca. A candidata focal adia recomendações abaixo da dobra até aproximação da leitura (IntersectionObserver); duas rotas passam a usar cópias locais licenciadas Inter/Space Grotesk, pré-carregadas e sem troca tardia (opcional), estritamente no main, com licenças preservadas e arquivo histórico intacto; textura SVG por filtro substituída por pontilhado CSS leve. Medir novamente para confirmar efeito, não prometer score.

### Conciliação Muse #786
#785 e #787 já publicam Criação e SEO; #786 permanece como referência docs-only. Próximas: Loja Virtual e Automação com IA, depois demais serviços, uma personalidade por página, teia e funis dedicados; sem alteração de ofertas ou checkout real. Validar sitemap e slug existente do SaaS, sem indexar páginas rasas.

CI inicial R4.1.1: validador de navegação interpretou preload WOFF2 como rota inexistente. Ajuste do contrato para exigir arquivo público real e não vazio apenas no objeto explícito rel=preload/as=font/type=font/woff2. Href/to navegáveis continuam exigindo routeTree; regressão cobre arquivo ausente e link comum. Nenhum gate relaxado.

## R4.1.2 — evidência Lighthouse e correção focal
Em 18c388c, shard 0: Criação score 0,89/0,89, CLS 0, LCP ~1,71–1,73s; Automação 0,84/0,83, CLS 0,133. Report Lighthouse do job 164147272935 atribuiu CLS da Automação aos dois arquivos de fonte local. Mantemos as fontes locais somente na Criação e stack nativo estável exclusivamente no main da Automação; sem alterar marca. Vitrine da Criação baixa prioridade para imagens lazy e canvas inicia ao entrar viewport. Pousada em shard 1: score 0,89/0,89, LCP 1,84s, render delay 92%. Baseline 09afe779 obteve 0,90/0,90, LCP 1,85/1,81s e CSS bloqueante comparável. Não há regressão material do hero, mas o gate exige estabilidade: preservar preload high/async e postergar atividade decorativa/audio automático até a primeira oportunidade de pintura da foto; todas as cenas e gestos preservados. Sem reduzir limiar. Referências dos commits de revisão: 94182b5 e 847ea8d. CI e QA integral ainda necessários; nenhum ganho prometido.

### Isolamento da Pousada
O detector de portfólios 164161128071 revelou falta de registro de evidência obrigatório do cliente anterior. R4.1 volta a conservar integralmente os dois blobs da Pousada do baseline, sem exceção ao gate nem mudança de critérios. A otimização 94182b5 fica isolada para a pesquisa e QA próprios da Pousada; não marcar como integrada/publicada. R4.1 conserva somente as mudanças de Criação/SEO/Automação/anual e validadores focalmente associados.


## R4.1.3 — CI: impedir travamento silencioso do catálogo
No pós-merge 95bd7db, job 164198633812, 126/127 slugs concluíram OK; somente Tapera Velha não registrou resultado. Último resultado 20:02:22 UTC, cancelamento por limite 90 min às 21:21:14. O mesmo componente, CSS, popup e harness haviam passado inclusive Tapera nos jobs 164162549529 (a7d7d14, 127/127) e 164046462944 (09afe77, 127/127). Não há evidência de regressão de runtime. O harness tinha espera rAF dupla sem limite em páginas concorrentes, captura sem duração explícita e contexto sem cleanup em exceções. Correção: confirmação da rolagem real por polling limitado e espera curta, screenshot de evidência com timeout, limites de navegação/operação e watchdog do slug, encerramento de contextos no sucesso/falha, erro explícito com fase e falha em deadline/teardown. Mantidas todas as 14 verificações de comportamento e os 127 slugs; sem alteração de rota, layout, preço, funil ou gate. Teste puro do watchdog resolves/rejects aprovado; execução Chromium/CI pendentes. R4.1 segue não publicada até conclusão dos gates.
