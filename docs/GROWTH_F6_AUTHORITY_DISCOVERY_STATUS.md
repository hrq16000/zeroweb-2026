# Growth F6 — Autoridade digital, SEO semântico e descoberta

Código: `0WEB-GROWTH-F6-AUTHORITY-DISCOVERY-20261203`  
Data: 03/12/2026 · Branch: `feat/growth-f6-authority-discovery`

## Feito — implementação

Base inspecionada `e268876c110f17f1630f52738af45f3c34cd662d`; delta reconciliado com `f554a713ac158a24186c5680ee9b507124761170` (F3/Relopar, sem sobreposição). Nenhum force push, DNS, dependência nova, alteração à Home, PWE, catálogo, sitemap, robots global, canonical global, portfólios individuais ou painel.

- `/cases`: substitui quatro cards que apontavam para slugs ausentes da base de cases e anunciavam métricas sem fonte vinculada por um hub editorial com cinco aplicações documentadas, SSR, trilha de navegação, CollectionPage, ItemList e BreadcrumbList. A fonte dos nomes, atividades, segmento e localidades é o catálogo; as modalidades vêm dos briefs individuais e dos componentes existentes. Nenhum resultado comercial, avaliação ou contratação é presumido.
- Exemplos: Autoescola APTOS (presença), Cris Presentes (catálogo e intenção de pedido), Catharine Lima Studio (solicitação de agendamento), Your Brutus Burguer (cardápio e pedido assistido), Careca's Infotec (atendimento contextual/orçamento). Evidências: `docs/portfolio/briefs/{autoescola-aptos,cris-presentes-colonia-rio-grande,catharine-lima-studio,your-brutus-burguer,carecas-infotec}.md`. Rotas individuais preservadas.
- Usa `isPublicPortfolioCatalogItem`, registro de protótipos, e overrides runtime dos cinco registros quando disponíveis: não promove Draft, live:false, indexable:false, protótipo noindex, arquivado ou despublicado; indisponibilidade do banco segue fallback versionado existente. A camada não decide nem altera indexabilidade.
- Seis respostas editoriais visíveis sobre diferenças entre demonstração, vitrine, transação, agendamento, atendimento e evidência. Sem promessa de rich results/FAQ: CollectionPage é o propósito primário.
- `/cases/:slug`: preserva URLs legadas e referência editorial; retira números, avaliações, depoimentos e resultados sem fonte pública associada **da apresentação e do metadata dessas rotas**. Mantém possíveis aplicações explicitamente como hipóteses e o funil existente, sem encaminhamento comercial genérico à Home. Não conclui que as métricas antigas sejam falsas; apenas não as utiliza como prova. Dados históricos compartilhados preservados (Home/fora de escopo).
- `/sites`, `/portfolio-em` e `/portfolio-em/:local`: links semânticos entre descoberta por segmento, localidade e aplicação; breadcrumb visual e schema sem duplicar Início; clareza de que localidade é do negócio e totais são páginas, não contratos. Não altera estado de publicação dos hubs.
- `/llms.txt`: índice editorial revisado, URLs absolutas do host canônico, descoberta por modalidade/segmento/localidade e limite explícito. Recurso experimental complementar, não garantia de indexação/recomendação.

## Validação realizada localmente

- 3 testes da F6 PASS (Node 24, adaptador restrito das asserções Bun + esbuild; Bun nativo ainda pendente no CI).
- Transpilação TS/TSX dos 7 módulos afetados PASS; `git diff --check` PASS.
- Validadores existentes: breadcrumbs PASS, 279 rotas PASS, 107 clientes isolados PASS, 7 assets institucionais intactos PASS, scanner de privacidade PASS (avisos históricos fora do delta).
- SSR **isolado** dos componentes e heads reais de /cases, /portfolio-em, Jardim Itália e /sites: renderToStaticMarkup, JSON-LD parseável, um H1, um breadcrumb corrente; cinco referências do ItemList em links HTML. Harness substituiu apenas router/navegação, casca compartilhada, serviços remotos e amostra da lista de segmentos; não equivale ao SSR do portal completo.
- Chromium headless real com CSS Tailwind do projeto, 12 combinações (4 superfícies × 390/768/1440), sem overflow horizontal, foco inicial de teclado no link, reduced-motion. QA isolado, sem afirmar hidratação/deployment.
- Typecheck integral local abortado por limite de memória (exit 137) antes de emitir diagnóstico. Build, teste Bun nativo, SSR integral, Lighthouse e produção dependem dos gates do HEAD exato.

## Em andamento — integração

Abrir PR exclusiva e acompanhar CI; reconciliar MAIN novamente antes de integrar. Publicar apenas depois dos gates críticos, confirmar SHA servido e URLs no host efetivo (canonical apex). Nenhuma nova rota programática, doorway, captura, contato externo, garantia de ranking ou solicitação de indexação.

## Pendente / rollback

- CI e release ainda não certificados neste checkpoint. Verificar /cases, /sites, /portfolio-em, /portfolio-em/jardim-italia-sao-jose-dos-pinhais-pr, /llms.txt e os cinco links no host final, incluindo HTML sem JS e JSON-LD.
- Alegações históricas em componentes utilizados pela Home e conteúdo externo a /cases não são reavaliadas nesta frente; requerem fontes de evidência e coordenação sem tocar Home R1.
- Reverter apenas commit/PR F6, preservando as outras frentes; nenhuma migração de dados.

Competências locais consultadas: AGENTS, contrato de execução/Git-first, constituição aditiva, SEO individual, contrato SEO/conhecimento IA, conversão/inteligência, router de skills, padrões de SSR e descoberta. Escopo editorial e navegação, sem redesign autoral ou biblioteca/motion nova; marketplace e mídia adicional não aplicáveis.
