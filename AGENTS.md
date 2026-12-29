# AGENTS.md — router do 0WEB

## Leitura obrigatória antes de toda tarefa — regras de ouro de 27/12/2026

Aplicar em todas as páginas e portais do repositório, inclusive nas rotas novas, nos botões flutuantes e no caminho sem JavaScript. Estas regras prevalecem sobre orientações anteriores incompatíveis. Citar a regra afetada ao encontrar violação.

- **R1 — Localização bloqueante.** Usar o motor GEO compartilhado. Preservar uma seleção confirmada. Para detecção nova, após explicação e ação do visitante, usar GPS autorizado com geocodificação reversa, depois IP/rede e por fim seleção pesquisável. Preencher município e UF juntos, permitir ajuste e validar o ID IBGE e o par no servidor. A busca só filtra opções. Proibidos texto livre para cidade, UF ou região, placeholder que peça digitação e cidade padrão inventada. Sem JS, aproveitar indícios de rede validados e oferecer seletores.
- **R2 — Funil obrigatório.** Uma pergunta por passo, escolhas clicáveis, progresso e volta. Todos os acessos à captação usam o mesmo funil. Só nome e WhatsApp com máscara admitem digitação como respostas, ao final. Não pedir descrição ou mensagem aberta.
- **R3 — Seleção.** Necessidade, segmento e prioridade são listas fechadas. “Outro” abre uma segunda lista. Validar também no servidor, inclusive opções condicionais.
- **R4 — Evidência.** Incluir no diff e no relatório os trechos de HTML/JS de R1–R3 e os resultados dos testes de detecção, correção, navegação e envio. Uma violação ou prova ausente impede declarar a entrega concluída. Na campanha, executar também `bun test src/lib/site-profissional/choices.test.ts`.

## Mandato consolidado do operador — 11/12/2026 (precedência)

Fonte: PR #619, checkpoints 7609397380, 7609636789 e 7609876129. As regras abaixo substituem instruções anteriores incompatíveis; evidências históricas não são normas vigentes.

- Todo portfólio público é um site funcional, inclusive Free por prazo indeterminado enquanto respeitar regras. Não rotular como demonstração/amostra por ausência de contratação. Não alegar aprovação, identidade ou fatos não confirmados; mídia fotorealista contextual pode ser gerada, sem atribuí-la falsamente a trabalhos reais. Privacidade, propriedade e direitos de terceiros permanecem protegidos.
- Camada 0WEB universal em todos os sites existentes e futuros: copiar divulgação, compartilhar, widget institucional distinto do atendimento do cliente e popup automático uma vez por entrada em cada portfólio, inclusive ao recarregar ou retornar pelo histórico. Persiste até fechamento manual. Após dispensar, só o widget reabre na mesma leitura. Suspensão temporária por diálogo do cliente deve restaurar o estado anterior; scroll/rodapé não fecham. Master e titular Ouro podem desativar widget/popup por permissão explícita server-side. Nenhum override criativo pode suprimi-los incidentalmente. Crédito e compartilhamento permanecem universais.
- Cinematic Motion 360° é padrão mínimo inclusive Free, adaptado à marca, com composição autoral, narrativa fotorealista, motion contextual, microinterações, profundidade, scroll e 3D quando pertinente, mobile-first e reduced motion. Skills devem produzir resultados observáveis, não somente declarações. Pilotos Poda & Lenha e JK Delícias, depois evolução progressiva. Preservar associação clientKey/contatos/serviços/produtos/imagens, URLs, funis e edições do cliente em qualquer redesign.
- Painel Master e painel do titular compartilhado: convite ou reivindicação com verificação de propriedade, isolamento por cliente, permissões server-side por plano, Free com edição limitada de cores/textos/imagens, Bronze ampliado, Ouro edição abrangente incluindo estrutura e controle institucional. Prévia, publicação explícita e restauração da versão anterior e composição original. Criação assistida autoral, domínio próprio como adicional em qualquer plano. Limites e preços específicos ainda não definidos; não alterar ofertas existentes por inferência.
- Preservar infraestrutura funcional e eliminar dependências obrigatórias gradualmente; nenhum banco dedicado por site, nenhum Lovable/Supabase/Vercel obrigatório. Autenticação e armazenamento compartilhados por interfaces independentes de provedor. Não confundir cadastro comercial público com credenciais reais. Sem WhatsApp, usar canal comercial verificado; sem canal, preservar site e informar indisponibilidade de encaminhamento sem simular envio.
- Git-first, uma conversa coordenadora, até duas frentes independentes quando necessário, um delta funcional por rodada. Extrair resultados essenciais e excluir imediatamente artefatos aprovados, duplicados e obsoletos; manter evidência de falha somente enquanto ativa. Não gerar relatórios completos sem necessidade. Não apagar código, baselines aprovadas, evidências ativas ou branches com trabalho exclusivo. Não reescrever histórico. QA proporcional ao risco, sem mascarar falhas.
- Implementação progressiva: consolidar normas existentes, sanear resíduos, infraestrutura universal, pilotos, ampliar painel existente e autonomia. Não declarar capacidades implementadas apenas por documentação.

**Diretriz de descoberta pública (03/12/2026 — operador):** toda página canônica de conteúdo público e todo portfólio publicamente acessível deve usar `index,follow`, canonical próprio e constar no sitemap correspondente. Sites públicos podem manter `status=draft` comercial interno com `live=true,indexable=true` explícitos; sem rótulo de demonstração por ausência de contratação, sem canais não verificados nem dados inventados. A aprovação comercial, o estado do funil e a indexação efetiva pelo Google continuam separados. Administração, autenticação, dados privados, tokens, checkout/pedido, páginas de erro, filtros/duplicatas e previews não canônicos permanecem protegidos/fora do sitemap; não indexar páginas vazias ou gerar URLs doorway artificiais.

**Diretriz de contato comercial público (10/12/2026 — operador, precedência):** ao receber foto de placa, panfleto, cartão, banner ou anúncio com número comercial legível e vinculado ao projeto, usar esse número no portfólio, normalizado com DDI/DDD em `src/config/portfolio-whatsapp.json`. O envio da referência pelo operador autoriza usar o canal comercial nela anunciado; não exigir confirmação adicional de titularidade, Google, cofre, secret/env ou banco para esse contato. Registrar proveniência e distinguir canal configurado de entrega comprovada. Bloquear apenas número ilegível, conflitante, não comercial ou pertencente a terceiro alheio ao anúncio; nunca inventar dígitos nem usar fallback institucional. Todo CTA preserva revisão e consentimento explícito antes de abrir WhatsApp. Preferir resolução versionada server-side sem segredo; encaminhamento assistido sem banco é permitido quando explicitamente solicitado, sem alegar lead salvo ou mensagem enviada.

## Norma visual eliminatória — atualização do operador (26/12/2026)

**Cinematic Motion 360° / PX360 é qualidade perceptível, não contagem de animações.** A reprovação visual explícita do operador é vinculante: nenhuma entrega ou redesign de portfólio pode ser declarado visualmente pronto ou publicado como versão final enquanto possuir estética genérica de IA/template, ausência de assinatura autoral, cenas estáticas sem justificativa ou motion imperceptível. Builds, manifesto, CSS, checklist automático e deployment READY não substituem aprovação visual. Aplicar o procedimento de evidência em `docs/PORTFOLIO_ZERO_GENERIC_STANDARD.md` (seção de homologação eliminatória): referência de excelência → direção de arte própria → prévia renderizada → capturas/gestos reais 390/768/1440 + reduced motion → revisão humana do agente e correções → release. Não transferir a obrigação de descobrir defeitos ao operador. Preservar versão anterior funcional até substituir por candidata homologada; não alterar DNS, dados, funil nem custo sem autorização. Para portfólios, esta atualização posterior prevalece sobre eventual interpretação de estética como recomendação na política enxuta abaixo; os demais gates continuam proporcionais ao risco.

## Política enxuta de entrega e publicação — precedência (02/12/2026)

Diretriz explícita do responsável 0WEB: **publicar o que funciona, sem impor etapas redundantes.** Esta seção substitui exigências conflitantes de AGENTS.md, skills, checklists, constituições e padrões de portfolio. Aplicar por escopo e por risco, não como burocracia universal.

- Bloqueios efetivos: build/compilação, erro funcional crítico da rota alterada, segurança e privacidade, identidade falsa ou dados/contatos não verificados, perda de dados, quebra de funil ativo e acessibilidade que impede usar a rota. Corrigir antes de publicar; preservar rollback.
- Antes do layout ou da revisão de um portfólio público, pesquisar a marca, os perfis oficiais, o Google Maps e as buscas por serviço e região. Registrar fontes, datas, identidade e ausências em `src/config/portfolio-evidence/<slug>.json`. Exibir o logo comprovado, as seis publicações recentes verificáveis, as avaliações atribuídas quando disponíveis e as respostas às buscas curtas e longas. Apenas mídia decorativa extra é opcional. Nunca inventar dados ou tratar um bloqueio de acesso como inexistência.
- Aplicar na estreia e nas alterações de conteúdo, inclusive com `live=true` e `indexable=true` em rascunho comercial. Conferir a saída HTML além do cadastro e manter o funil, widget e pop-up universais. Não reabrir clientes alheios à alteração. Ver [procedimento de verificação](docs/PORTFOLIO_SOCIAL_LATEST_SIX_STANDARD.md#verificacao).
- Métricas de Lighthouse, hashes de screenshots, estética, mídia decorativa adicional, quantidade de skills, matrizes, documentação repetida, evidência histórica, auditorias globais em rotas não alteradas e aprovações internas repetidas são **recomendações**, não impedimentos automáticos. Registrar problemas reais no backlog; não inventar PASS, não omitir falhas.
- Site autoral funcional pode ser publicado com autorização do operador, usando canais comerciais verificados e conteúdo factual. Contratação, cadastro/indexação e ativação de canais ficam separados; não exigir contratação para liberar o site Free autorizado.
- Merge normal a partir do Git atual, teste proporcional ao escopo e publicação no host efetivo. Só considerar publicada após verificação direta; FINALIZED da publicação não implica contratação nem aprovação pelo titular. Evitar reconstruções e deploys redundantes; Lovable sem Max mode e sem mensagens custosas por padrão.

## Padrão obrigatório de lançamento de portfólio: R1 funcional

A primeira e única rodada deve entregar URL pública testada e jornada de conversão utilizável; não encerrar na pesquisa, layout ou preview. Trabalhar Git-first, usando os dados e imagens disponíveis (sem esperar material complementar), preenchendo lacunas com comunicação honesta e alternativas reversíveis. Meta operacional: até 45 minutos; ciclos internos de validação fazem parte da mesma rodada. Rodadas seguintes reservadas exclusivamente a refinamento. Para comércio, cardápio/catálogo, seleção, quantidades, subtotal, dados mínimos, revisão e encaminhamento ao contato próprio do cliente; nunca inventar frete, estoque ou formas de cobrança. A entrega R1 termina somente após a URL canônica **no host efetivo** responder e o card aparecer na busca do catálogo público `/portfolio` (nome e slug), com funil funcional e consentimento. A URL isolada pode ser contingência imediata, nunca substitui a integração oficial; não declarar publicação concluída apenas por merge, preview, alias configurado ou deployment READY. Confirmar a versão servida no domínio e a descoberta no catálogo; registrar falhas de sincronização do host sem alterar DNS ou produção alheia. Não chamar pedido assistido de checkout transacional. Ver `docs/PORTFOLIO_FUNNELS.md`.

Este arquivo é um roteador. Consulte as skills estritamente relevantes conforme o escopo; a política enxuta acima tem precedência.

| Preciso de | Leia |
|---|---|
| Roteamento de skills | `.agents/skills/0web-skill-router/SKILL.md` · `docs/skills/ORCHESTRATION.md` |
| Publicação econômica Git-first, Codex/GitHub antes de Vercel, SEO técnico e evidência de indexação/ranking | `docs/0WEB_GIT_FIRST_RELEASE_AND_SEO_POLICY.md` · `docs/0WEB_EXECUTION_CONTRACT.md` |
| Constituição universal: evolução aditiva, mega diretório local, preservação + enriquecimento | `docs/0WEB_UNIVERSAL_ADDITIVE_GROWTH_CONSTITUTION.md` |
| Cada `/portfolio/:slug` como site individual completo + SEO autônomo/agressivo legítimo | `docs/PORTFOLIO_INDIVIDUAL_SITE_SEO_STANDARD.md` |
| Experience design global / máximo de skills relevantes | `.agents/skills/0web-experience-design-max/SKILL.md` · `docs/EXPERIENCE_DESIGN_MAX_STANDARD.md` |
| Discovery contínuo em LobeHub/AwesomeSkill/fontes originais | `.agents/skills/0web-skill-discovery/SKILL.md` · `.agents/skills/lobehub-skills-search-engine/SKILL.md` · `docs/SKILL_MARKETPLACE_DISCOVERY_STANDARD.md` |
| Flexbox / Grid / layout responsivo | `docs/LAYOUT_ENGINEERING_STANDARD.md` |
| Direção criativa anti-template | `.agents/skills/0web-portfolio-art-direction/SKILL.md` · `docs/PORTFOLIO_CREATIVE_DIRECTION_STANDARD.md` |
| Site de referência / extração em matrizes sem copiar layout | `.agents/skills/0web-portfolio-art-direction/SKILL.md` §11 · `docs/PORTFOLIO_CREATIVE_DIRECTION_STANDARD.md` §4.1–§4.3 · `docs/PORTFOLIO_CAPABILITY_PALETTE.md` §2.1–§2.2 |
| ECSPT (referência B2B/field service) — capabilities e motion opcionais, sem copiar template nem alterar legado | `docs/PORTFOLIO_ECSPT_ADDITIVE_REFERENCE_STANDARD.md` · `src/config/portfolio-ecspt-additive-reference.config.ts` |
| Corpus multi-source / seleção USE-ADAPT-REJECT / clusters de decisão / motion evidence | `docs/research/PORTFOLIO_REFERENCE_CORPUS_R1_2026-09-23.md` · `src/config/portfolio-reference-pattern-library.json` · `docs/PORTFOLIO_CREATIVE_DIRECTION_STANDARD.md` §4.5 |
| Governança canônica de referências, composição, anti-template, truth/freshness | `docs/PORTFOLIO_REFERENCE_COMPOSITION_GOVERNANCE_STANDARD.md` |
| Limites reais, disponibilidade, estoque, preço/prazo e dados que vencem | `docs/PORTFOLIO_LANDING_RESEARCH_INTELLIGENCE_STANDARD.md` §2.9.1–§2.9.2 · `docs/PORTFOLIO_CREATIVE_DIRECTION_STANDARD.md` §4.4 · `docs/PORTFOLIO_LANDING_QUALITY_MATRIX.md` §9.1 |
| Repertório de componentes, layout, motion, integrações e QA | `docs/PORTFOLIO_CAPABILITY_PALETTE.md` |
| Uso obrigatório de recursos relevantes / Resource Utilization Gate | `docs/PORTFOLIO_RESOURCE_UTILIZATION_STANDARD.md` |
| Estrutura, blueprint paramétrico e seções de uma nova landing `/portfolio/:slug` | `docs/PORTFOLIO_LANDING_BLUEPRINT_STANDARD.md` |
| Inteligência de decisão/CRO baseada em 34 LPs + sites oficiais revalidados | `docs/PORTFOLIO_LANDING_RESEARCH_INTELLIGENCE_STANDARD.md` |
| Pesquisa de entidade, fontes, provas, fotos, Google/redes e enriquecimento de conteúdo | `docs/PORTFOLIO_ENTITY_ENRICHMENT_STANDARD.md` · `docs/portfolio/enrichment/` |
| Pesquisa pública exaustiva e ingestão/versionamento de fotos, produtos, posts e reels | `docs/PORTFOLIO_PUBLIC_MEDIA_INGESTION_STANDARD.md` |
| Cliente com rede social / últimas 6 publicações reais com permalink e mídia | `docs/PORTFOLIO_SOCIAL_LATEST_SIX_STANDARD.md` |
| Encerramento de frente, validação final e limpeza de Git/Vercel | `docs/PORTFOLIO_FINALIZATION_CLEANUP_STANDARD.md` |
| Pipeline autônomo nome + localização (R1 pesquisa → R2 composição factual → mídia/QA) | `.agents/skills/0web-portfolio-autonomous-pipeline/SKILL.md` · `docs/PORTFOLIO_PROJECT_AUTONOMY_ADDENDUM.md` |
| Direção visual, tokens, componentes | `.agents/skills/0web-design-system/SKILL.md` · `docs/design/DESIGN_SYSTEM.md` |
| Matriz global de qualidade editorial/visual da landing | `docs/PORTFOLIO_LANDING_QUALITY_MATRIX.md` |
| Ritmo visual, signature moments, media narrative, capabilities, results e quality profile | `docs/PORTFOLIO_LANDING_EXPERIENCE_ADDENDUM.md` |
| Motion, microinterações, scroll, efeitos visuais e MOTION_QUALITY_GATE | `docs/PORTFOLIO_LANDING_MOTION_ADDENDUM.md` · `docs/EXPERIENCE_DESIGN_MAX_STANDARD.md` |
| Aceitação premium não negociável: mídia real, logo/brand system, hero, capa/OG, motion, skill evidence e NO-BRAND TEST | `docs/PORTFOLIO_PREMIUM_EXPERIENCE_ACCEPTANCE_STANDARD.md` |
| Camada institucional 0WEB obrigatória (host credit + popup) e `PLATFORM_0WEB_LAYER` | `docs/PORTFOLIO_0WEB_PLATFORM_LAYER_ADDENDUM.md` |
| Originalidade estrutural, famílias de layout/hero e `STRUCTURAL_ORIGINALITY_GATE` (projetos novos) | `docs/PORTFOLIO_STRUCTURAL_ORIGINALITY_ADDENDUM.md` |
| Composição autoral por projeto, Creative Composition Brief, fingerprint e `PROJECT_UNIQUENESS_GATE` (norma canônica: infraestrutura compartilhada, composição visual nunca) | `docs/PORTFOLIO_UNIQUE_COMPOSITION_STANDARD.md` |
| Pesquisa automática, identidade/logo, hero acima da dobra, CTA flutuante, motion real, originalidade estrutural e embed no catálogo | `docs/PORTFOLIO_PROJECT_AUTONOMY_ADDENDUM.md` |
| Contato sempre pelo funil (sem `tel:`/`wa.me`) e finalidade obrigatória de cada asset | `docs/PORTFOLIO_LANDING_BLUEPRINT_STANDARD.md` §21–§22 · `docs/PORTFOLIO_LANDING_QUALITY_MATRIX.md` §18–§20 |
| Checklist antes de concluir UI | `.agents/skills/0web-ui-quality-gates/SKILL.md` |
| Acessibilidade / responsivo / motion | `docs/design/ACCESSIBILITY.md` · `docs/design/RESPONSIVE.md` · `docs/design/MOTION.md` |
| Catálogo e segurança de skills | `docs/skills/REGISTRY.md` · `docs/skills/SECURITY.md` · `src/config/skill-marketplace-catalog.json` |
| TasteSkill, Transitions.dev, React Bits e RiseClub (critérios de adoção visual, licenças e limites) | `docs/skills/VISUAL_REFERENCE_ADOPTION_2026-11-17.md` |
| 17 referências GitHub de 20/11/2026: matriz para 0WEB, EUT, O Técnico e demais projetos, inclusive aplicação de skills nos portfólios sem instalação automática | `docs/skills/GITHUB_17_REFERENCES_CROSS_PROJECTS_2026-11-20.md` |
| Adoção seletiva de 20 ferramentas abertas, Vitor Menoli, REA e DeepSeek (sem instalação automática) | `docs/skills/OPEN_SOURCE_ECOSYSTEM_ADOPTION_2026-11-17.md` · `docs/skills/REA_RESEARCH_ADOPTION.md` |
| Novo cliente em `/portfolio` | `docs/PORTFOLIO_NEW_CLIENT_PLAYBOOK.md` · `docs/PORTFOLIO_CLIENT_STANDARD.md` · `docs/PORTFOLIO_PRESENCE_KIT_STANDARD.md` |
| Descoberta por nome, pesquisa pública, oferta e pacotes de presença | `docs/0WEB_AI_PROSPECTING_PLATFORM_STANDARD.md` |
| Conversão, SEO e leitura por IA em `/portfolio` | `docs/PORTFOLIO_CONVERSION_INTELLIGENCE_STANDARD.md` |
| Narrativa e originalidade de conversão em `/portfolio` | `docs/PORTFOLIO_CONVERSION_NARRATIVE_STANDARD.md` |
| Funis | `docs/PORTFOLIO_FUNNELS.md` |
| Contato WhatsApp, destino versionado e exceção `ASSISTED_CONTACT` sem persistência central | `docs/PORTFOLIO_WHATSAPP_POLICY.md` |
| Loja delivery transacional (criação, cardápio, pedidos, painel e homologação) | `docs/DELIVERY_PROJECT_ONBOARDING_PLAYBOOK.md` → `docs/DELIVERY_FUNCTIONAL_SYSTEM_STANDARD.md` → `docs/DELIVERY_OPERATIONAL_VALIDATION_STANDARD.md`; scaffold `--delivery-transactional` apenas cria manifesto `BLOCKED`, nunca checkout ou pedido real |
| RLS / isolamento Supabase / evidência de segurança no CI | `docs/RLS_CI_SECURITY_GATE.md` · `.github/workflows/rls-security.yml` |
| Baseline congelado, política de regressão e manutenção do `/portfolio` | `docs/reports/PORTFOLIO-EXPERIENCE-FINAL-2026-09-05.md` §11 MAINTENANCE MODE |
| Stack técnica, motion, performance e briefing de novos projetos | `docs/PORTFOLIO_TECH_STACK_PARAMETRIZATION.md` |
| Contrato obrigatório de execução, SEO/LLM e publicação Git | `docs/0WEB_EXECUTION_CONTRACT.md` · `docs/BRAND_ASSET_POLICY.md` |

Registre o uso de skills (tarefa, skills, achados, validação) no PR ou em
`docs/skills/CHANGELOG.md`.

Para toda tarefa, leia também `docs/0WEB_EXECUTION_CONTRACT.md`. Toda alteração
concluída deve ser publicada no repositório oficial e integrada em `main` por PR;
não deixar trabalho pendente em cópias locais ou hospedagens externas.

Para toda tarefa material de conteúdo, SEO, portfólio, diretório local, mídia, geração
autônoma ou evolução visual, leia também
`docs/0WEB_UNIVERSAL_ADDITIVE_GROWTH_CONSTITUTION.md`.
Para qualquer tarefa em `/portfolio/:slug`, leia também
`docs/PORTFOLIO_INDIVIDUAL_SITE_SEO_STANDARD.md`: cada portfolio publicado é tratado como site individual, entidade própria e superfície SEO autônoma. A regra padrão é
**preservar + enriquecer**: remover valor existente exige gatilho explícito e
rastreável; simplificação não é evolução.

# Regra oficial da zona de portfolios

## Zona institucional 0WEB — congelada

Logo, fontes, `Header`, `Footer`, `BrandLogo`, `src/styles.css` e os manifests
institucionais são imutáveis. Nunca os altere em tarefas de portfólio, catálogo,
funil, SEO ou manutenção de cliente. Consulte `docs/BRAND_ASSET_POLICY.md` e
execute `bun run validate:brand-integrity`; qualquer exceção exige autorização
explícita do responsável, changelog e revisão visual da raiz.

## Ciclo de vida obrigatório de projetos novos

Antes de criar ou publicar qualquer novo `/portfolio/:slug`, seguir
obrigatoriamente `docs/PORTFOLIO_PROJECT_LIFECYCLE.md` (documento mestre).
Um projeto novo não é considerado concluído enquanto o readiness gate
(`bun run check:portfolio-project-readiness`) não estiver aprovado.
Nenhuma frente de portfolio é considerada encerrada nem entra em limpeza de Git/Vercel antes de cumprir `docs/PORTFOLIO_FINALIZATION_CLEANUP_STANDARD.md`.
Dado ausente pode ser aceitável; pesquisa não realizada, não.

Antes de criar ou alterar qualquer rota em `src/routes/portfolio.*`, leia
`docs/PORTFOLIO_CLIENT_STANDARD.md`, `docs/PORTFOLIO_CREATIVE_DIRECTION_STANDARD.md`,
`docs/PORTFOLIO_CAPABILITY_PALETTE.md`,
`docs/PORTFOLIO_LANDING_BLUEPRINT_STANDARD.md`,
`docs/PORTFOLIO_LANDING_RESEARCH_INTELLIGENCE_STANDARD.md` e execute
`bun run validate:portfolio-boundaries`.

## Skills obrigatórias

Toda implementação nova ou revisão visual material em `/portfolio/` deve seguir
`docs/AGENT_SKILLS_GOVERNANCE.md`. No mínimo:

1. executar `0web-skill-discovery` para selecionar competências complementares;
2. em todo novo projeto e toda manutenção visual/UX material, revisar o catálogo local e pesquisar LobeHub, AwesomeSkill Search e fontes originais quando houver chance real de competência complementar;
3. aplicar obrigatoriamente `0web-experience-design-max` para estratégia, UX/UI, layout engineering, design system, motion, acessibilidade, performance, SEO/conteúdo e QA;
4. aplicar `0web-portfolio-art-direction` antes de escolher layout/seções;
5. selecionar do `PORTFOLIO_CAPABILITY_PALETTE` somente capacidades que resolvam problemas reais da marca/jornada — o arquivo é repertório, nunca template;
6. usar uma especialidade de landing/CRO adequada ao objetivo real, sem herdar estrutura fixa;
7. aplicar `0web-design-system` como engenharia visual com identidade local do cliente;
8. revisar Flexbox/Grid/sizing responsivo, acessibilidade/mobile, motion, performance e quality gates.

A política global é **máximo de competências relevantes, não máximo de efeitos ou pacotes**. Skills redundantes, inseguras ou incompatíveis devem ser rejeitadas e registradas. LobeHub, AwesomeSkill e outros marketplaces são fontes de discovery; código de terceiros só pode ser executado após `docs/skills/SECURITY.md`.

Não publique uma nova página sem creative brief v2, funil individual, SEO,
imagens classificadas corretamente, estados, `prefers-reduced-motion`, viewport
móvel, originality review e contato server-side quando houver número oficial.

Toda mudança visual material também deve avaliar a matriz canônica de motion de
`docs/EXPERIENCE_DESIGN_MAX_STANDARD.md`: `fade-up`, `fade-left/right`, `blur-in`,
`scale-in`, `stagger-up`, `image-reveal`, `clip-reveal`, `parallax`, `marquee`,
`float`, `header-scroll`, `menu-reveal`, `text-line-reveal`, `progress-line`.
Cada capability recebe `REQUIRED`, `OPTIONAL` ou `NOT_APPLICABLE`.

Toda mudança material de layout também deve avaliar `docs/LAYOUT_ENGINEERING_STANDARD.md`: Flexbox para problemas unidimensionais, Grid para macrocomposição bidimensional e sizing intrínseco/responsivo para evitar widths rígidos, overflow e cascatas de remendos por breakpoint.

## Empenho obrigatório no uso de recursos

Todo novo portfolio e toda revisão material devem seguir
`docs/PORTFOLIO_RESOURCE_UTILIZATION_STANDARD.md`. O agente é obrigado a
**descobrir, avaliar, tentar e registrar** os recursos relevantes disponíveis —
pesquisa, mídia, skills, decision aids, layout, motion, SEO, acessibilidade,
performance, funil, analytics e QA. `NOT_APPLICABLE`, `REJECTED` e
`ATTEMPTED_BLOCKED` precisam ter motivo quando o recurso for material para a
decisão.

A obrigação é maximizar **recursos relevantes e esforço de seleção**, não
quantidade de efeitos. Ignorar recurso útil por conveniência reprova o
`RESOURCE_UTILIZATION_GATE`; instalar/ativar recurso sem benefício também
reprova. Factualidade, segurança, privacidade, acessibilidade e isolamento de
cliente têm precedência.

## Princípio obrigatório

Composição visual NUNCA é compartilhada. Projeto novo nasce de um Creative
Composition Brief e de JSX autoral sobre `PortfolioCompositionRoot`; o
`PortfolioBlueprintRenderer` está congelado nos três pilotos. Ver
`docs/PORTFOLIO_UNIQUE_COMPOSITION_STANDARD.md`.

Cada `/portfolio/<slug>` é um site independente de um cliente. A 0WEB fornece
somente hospedagem, vitrine, infraestrutura e mecanismos compartilhados.

**Padronizar a engenharia, nunca a criatividade.**

**Paridade de criação:** painel/Managed, pipeline autônomo, scaffold, agente e código direto obedecem ao mesmo contrato de composição. Para projeto novo, `PortfolioManagedView`/`preset` é somente workbench/preview; não é superfície final publicável.

**SEO universal:** todo `/portfolio/:slug` publicado usa a camada definida em `docs/PORTFOLIO_UNIVERSAL_SEO_STANDARD.md`: canonical/indexação, metadados únicos, Schema.org, sitemap e rede interna contextual fazem parte da infraestrutura comum. Nunca criar páginas doorway, texto oculto, stuffing ou fatos locais não comprovados.

Nunca reutilize identidade, navegação, composição visual, conteúdo, contato,
SEO, CTA ou linguagem de outro cliente como padrão. Reutilizar primitives de
engenharia é permitido; reutilizar o mesmo hero/section-order/motion e apenas
recolorir não é.

## Recursos compartilhados

- CTA/funil: compartilhar mecanismo seguro; perguntas, destinatário, serviço,
  texto e visual pertencem ao cliente.
- Prova social: conteúdo deve ser verificável. Em demo/protótipo, conteúdo
  ilustrativo precisa estar claramente rotulado como exemplo/demonstração.
- Captação 0WEB: `PortfolioUpsellPopup` é camada externa obrigatória da plataforma.
- Contato: nunca inserir `wa.me`, telefone ou e-mail operacional diretamente no bundle. Resolver o destino por `clientKey` usando `src/config/portfolio-whatsapp.json` e o registry server-side versionado; número comercial anunciado é dado operacional público, não segredo, sem exigir cofre, secret/env ou banco. O fluxo padrão persiste o lead antes do handoff. A variante `assisted_contact` só pode ser usada com autorização explícita, dados enumerados, revisão do visitante e clique final no WhatsApp; não promete persistência nem envio. Ver `docs/PORTFOLIO_WHATSAPP_POLICY.md`.
- SEO: título, descrição, canonical, social image e ícone próprios.
- Assets: diretório próprio; mídia gerada pode apoiar a marca, mas não fingir
  equipe, sede, cliente, obra executada ou resultado real.
- Mídia pública real: seguir `PORTFOLIO_PUBLIC_MEDIA_INGESTION_STANDARD.md`; bloqueio de uma rede/provider não encerra a pesquisa. Site, Instagram, Facebook, marketplace/seller, busca pública, embeds e mirrors/indexadores devem ser percorridos conforme aplicável. Em loja/catálogo, foto real de produto tem precedência sobre ícone/placeholder quando houver mídia pública resolvível.
- Social recente obrigatório: se o cliente possuir Instagram público ativo, seguir `PORTFOLIO_SOCIAL_LATEST_SIX_STANDARD.md` e resolver as 6 publicações mais recentes com permalink real + mídia real + provenance. Perfil genérico, screenshot sem permalink ou post antigo escolhido por conveniência não satisfazem o gate.
- Tipografia/paleta: podem e devem ser escopadas ao cliente quando a identidade
  pedir; Space Grotesk/Inter e tokens 0WEB não são skin obrigatória do portfolio.

## Proibido

- `Header` ou `Footer` da 0WEB dentro da identidade visual de um cliente.
- Copiar design/layout de outro portfolio como padrão visual.
- Publicar um scaffold v2 com `CREATIVE_BRIEF_REQUIRED`.
- Usar apenas default de motion por segmento em novo portfolio v2 publicado.
- Inferir `clientKey` pelo nome visível da empresa.
- Expor contato direto ou dados sensíveis no código público.
- Apresentar avaliações, depoimentos, ratings, prêmios, números ou resultados
  fabricados como se fossem reais.

---

# Norma global de experiência (resumo)

Completo: `docs/GLOBAL_WEB_EXPERIENCE_STANDARD.md` ·
`docs/EXPERIENCE_DESIGN_MAX_STANDARD.md` ·
`docs/LAYOUT_ENGINEERING_STANDARD.md` ·
`docs/SKILL_MARKETPLACE_DISCOVERY_STANDARD.md` ·
`docs/PORTFOLIO_IMMERSIVE_EXPERIENCE_STANDARD.md` ·
máquina: `src/config/experience-capabilities.json`, `src/config/skill-marketplace-catalog.json` e
`src/config/portfolio-motion-profiles.json`.

- Toda página cumpre strategy, engineering, brand, motion, interaction, content,
  conversion, SEO, accessibility, performance, originality e privacy.
- Toda UI material aplica `0web-experience-design-max` e o máximo de skills relevantes e não redundantes.
- Novo projeto e manutenção material reavaliam o skill stack; marketplace é discovery, não autoridade.
- Layout usa Flexbox/Grid/intrinsic sizing conforme o problema, nunca como template visual.
- Motion usa primitives de `src/components/motion` / `motion/react` conforme o
  padrão local; conteúdo sempre existe sem JS.
- `prefers-reduced-motion` remove deslocamento, nunca conteúdo.
- Intensidade: `SUBTLE | BALANCED | EXPRESSIVE | IMMERSIVE`. Motion budget usual:
  máx. 3 signature moments, 1 parallax, 1 stagger por viewport, 1 loop.
- Novo portfolio v2 declara override próprio de motion e creative brief; defaults
  por segmento ficam como fallback legado.
- Hierarquia técnica: CSS → API nativa → motion system → lib leve → lib pesada
  só com justificativa. Skill não justifica dependência.
- Capas: `PHOTO_DERIVED | BRAND_COMPOSITION | ABSTRACT_BRAND_ART`; nunca inventar
  evidência factual.
- Gate: `bun run check:experience-standard`, `bun run check:experience-standard:enforce` e `bun run check:experience-skill-policy`.
- Rollout em ondas. Não redesenhar projetos autorais aprovados sem gatilho real.
- Projeto novo só nasce válido com direção criativa, identidade, motion, funil,
  SEO, imagens e assinatura próprias, além dos gates técnicos.

## Inteligência compartilhada de skills (2026-11-20)

Antes de adotar recursos externos de motion, React, QA mobile, acessibilidade ou SQL de auditoria, consultar `.agents/skills/shared-reference-intelligence/SKILL.md`. Aplicar somente competências pertinentes, sem instalar/executar código de terceiros; contratos e gates locais têm precedência. No 0WEB, aplicar a portfólios **novos**, sem retrabalhar os existentes por esta regra.

## Padrão anti-site genérico — R8/10
- Para qualquer trabalho visual autorizado, ler `docs/skills/ANTI_GENERIC_EXPERIENCE.md` antes do código. A diretriz operacional integra TasteSkill, Transitions.dev, React Bits e Emil Kowalski; não substitui as proteções existentes de marca/portfólio.

## Design engineering premium — Emil Kowalski (27/11/2026)

- Para qualquer trabalho visual autorizado, ler `docs/skills/EMIL_DESIGN_ENGINEERING.md` antes de editar runtime. Aplicar diagnóstico, direção de arte autoral, decisão de motion por frequência/propósito, performance, reduced motion e QA 390/768/1440; reaproveitar tokens e bibliotecas existentes.
- Referência oficial: https://github.com/emilkowalski/skills. As regras específicas deste repositório permanecem prioritárias. Esta documentação não autoriza execução automática de scripts, instalações, mudanças de código ou deploy.

## Padrão universal de contato e seleção contextual (27/11/2026)

- **Privacidade e identidade:** não publicar faixas decorativas de “Informações de contato” com e-mail operacional, cidade/endereço da operação, nome institucional antigo (Ping Soluções) ou cartões redundantes. Usar a marca própria do projeto e o canal/funil oficial existente. Não substituir a razão social por um nome inventado: aguardar a nova identidade confirmada. Distinguir informação promocional de identificação legal obrigatória, requisitos do comércio, privacidade/LGPD, endereço de cliente/loja autorizado e área geográfica de atendimento/SEO; preservar contratos e dados privados, sem alterar CNPJ, termos, integrações ou dados de terceiros por inferência.
- **Funil contextual em popup:** em CTAs de atendimento, orçamento, suporte, indicação ou cadastro, abrir o fluxo canônico sobre a página de origem (dialog/modal acessível, sheet no mobile quando adequado). Não navegar para uma página de contato como caminho comum. Preservar a rota e posição de scroll e capturar origem/posicionamento, especialidade, problema, objetivo, cidade/UF/bairro, modalidade/urgência apenas quando realmente conhecidos pela rota/ação ou selecionados pelo visitante. Reaproveitar contexto existente; não perguntar novamente nem obrigar a selecionar o que já foi confirmado. Permitir revisar/corrigir antes do envio. Manter link direto existente como fallback SSR/sem JS ou entrada deliberada, sem duplicar funil. Foco inicial e retorno ao gatilho, Escape, scroll interno, acessibilidade/teclado e reduced-motion; não perder rascunho por fechamento acidental.
- **Seleção inteligente universal:** para campos de escolha pesquisáveis (objetivo, especialidade, categoria, município, UF/bairro, serviço/produto, filtros e seletores administrativos compatíveis), permitir digitação + sugestões/autocomplete + seleção; não exigir percorrer catálogos extensos. Preferir componente combobox acessível já existente ou nativo comprovado; busca tolerante a caixa/acentos e sinônimos do catálogo, resultados priorizados e limitados, grupos quando úteis, estados vazio/loading/erro, navegação ↑/↓/Enter/Escape, toque e foco. Escolha automática somente quando correspondência inequívoca e confirmável, sem fingir decisão do visitante; guardar IDs canônicos, texto livre apenas onde permitido, e opção “Outro”/manual. Para escolhas pequenas, priorizar clareza e interação simples; quando compatível, permitir digitar. Preservar validação no servidor, catálogos, permissões, consentimento e contratos de checkout.
- **Contexto e dados:** prioridade = escolha explícita do visitante > contexto inequívoco da página/gatilho > defaults seguros; nunca sobrescrever edição ou inferir cidade/especialidade desconhecida. Origem imutável da abertura, UTM/atribuição sanitizadas; não incluir respostas, endereço, e-mail, telefone, dados privados, tokens ou texto livre em URL, analytics ou logs. Não armazenar ou enviar automaticamente; preservar as regras locais existentes de persistência autorizada, preços, revisão, consentimento e canal oficial.
- **QA/GO:** 390/768/1440 + teclado, reduced-motion, texto longo, lista de 100+ itens, pesquisa com/sem acento, vazio, seleção/auto-preenchimento explícito, edição/retorno, abrir/fechar na origem, contexto de serviço/cidade/problema e quatro intenções aplicáveis; nenhum envio real em QA. Preservar SSR, canonical, sitemap, SEO, LCP, acessibilidade, segurança, regras comerciais e isolamento por marca.
- **Execução:** norma permanente, não implementação estrutural automática. Inventariar os seletores/CTAs existentes, reutilizar a triagem/modal/combobox realmente compatível, integrar em micro-PR própria por projeto na futura rodada dedicada e publicar só com gates locais e confirmação. Não instalar dependências nem rodar agente/fila/Max do Lovable para esta documentação.

## Contrato de evolução do motor de atendimento e CRM (28/11/2026)

- Norma permanente e plano pós-ciclo visual: [docs/CONTRATO_MOTOR_ATENDIMENTO_E_CRM.md](docs/CONTRATO_MOTOR_ATENDIMENTO_E_CRM.md). Regras de cidade/bairro/UF contextual, classificação de modalidade, evidência necessária, persistência privada antes do WhatsApp, Google Sheets/CRM e CTA acessível. Respeitar o perfil local e os contratos vigentes. Registro documental; execução somente após concluir o ciclo visual atual.

## Contrato de SEO, descoberta por IA e inteligência comercial — Rodadas 21–30 (28/11/2026)

- Norma permanente: [docs/CONTRATO_SEO_CONHECIMENTO_IA.md](docs/CONTRATO_SEO_CONHECIMENTO_IA.md). Executar em micro-rodadas, começando por imagens sociais/metadata; depois Schema.org com auditoria, SEO técnico, conhecimento, preços reais, recomendações, simulador, analytics, autoridade temática e consolidação. Respeitar a aderência local, privacidade, dados reais, gates atuais e autorização específica de custos. Documentação não equivale a alteração funcional, merge, deploy, indexação ou recomendação por IA.

## Continuidade operacional — feito, em andamento e pendente (29/11/2026)

- Regra permanente: antes de cada intervenção, conferir AGENTS.md, documentação/roadmap local, HEAD da branch oficial, PRs/commits/checks e estado de publicação, conciliando as frentes paralelas. Respeitar escopo reservado, particularidades e infraestrutura deste projeto; não misturar dados, código ou credenciais de outros projetos.
- Atualizar o registro de evolução existente ao iniciar, durante mudanças de estado, ao pausar e ao finalizar cada micro-rodada: **feito** (evidências), **em andamento** (frente/responsável quando identificado, base/branch/PR, escopo/arquivos e próxima validação), **pendente** (prioridade e próxima ação), **bloqueado** (causa e pré-requisito). Se não houver registro equivalente, adotar `docs/STATUS_EXECUCAO.md`. Preservar histórico e decisões; não duplicar roadmaps ou criar painéis paralelos.
- Separar planejado, implementado, validado, integrado à branch oficial, sincronizado quando aplicável, publicado e homologado. Registrar SHA/PR, gates e resultados, evidência de produção, rollback seguro, pendências e contagem real de rodadas; não presumir sucesso nem inventar evidência. Ao retomar, usar esse checkpoint e atualizar somente o delta.
- Não repetir auditorias/implementações homologadas, não interromper trabalho alheio nem sobrescrever arquivos de outra frente; reconciliar diffs e contratos antes de merge. Micro-rodadas e QA proporcional; publication gate vigente e host autorizado de cada projeto. Documentação não equivale a release; sem credenciais/PII e sem fila/Max Mode Lovable ou gasto adicional presumido.


## Regra comercial — criação de artes e gestão de redes sociais (04/12/2026)

- Fonte canônica: `src/lib/social-media-offers.ts`. R$ 150/mês = exclusivamente 4 artes estáticas; R$ 300/mês = exclusivamente 8 artes estáticas. Cliente fornece temas, textos e materiais autorizados, recebe arquivos e publica. Não inclui legendas, pesquisa, planejamento, stories, vídeos, carrosséis, publicação, gestão, reestruturação ou tráfego pago.
- Reestruturação do Instagram: a partir de R$ 300, pagamento único; gestão profissional: a partir de R$ 450/mês. Escopo, quantidade, canais e preço final em proposta; adicionais não presumidos. Não transformar orçamento do cliente em desconto/escopo grátis.
- Manter página, catálogo, busca, simulador, FAQ, SEO/Schema, funis e carrinho coerentes. Somente os pacotes de artes têm preço fechado; serviços consultivos devem preservar o serviço selecionado no funil contextual. Não alterar pedidos e contratos anteriores nem outras ofertas.

## Catálogo completo e escopo comercial — 04/12/2026

- Preservar os preços, os pacotes vigentes e os contratos dos demais serviços. A vitrine com compra assistida mantém somente produtos precificados com capa legítima; o diretório complementar dá acesso aos demais serviços ativos, sem inventar preço ou imagem, e mantém /solucoes. Não promover um serviço consultivo a compra fechada por inferência.
- Toda proposta discrimina entregáveis, limites, revisão, implantação, custos recorrentes, verba de mídia/terceiros e adicionais aplicáveis. Ofertas combinadas não incluem automaticamente outras categorias. As faixas da calculadora são estimativas, sem comparativos fictícios ou garantias de performance; transportar o contexto ao funil.
- Redes sociais: além das quatro ofertas anteriores, produção de conteúdo a partir de R$ 300/mês sob proposta, referência de quatro artes estáticas com temas/textos/legendas, sem publicação. Gestão a partir de R$ 450/mês sob proposta para escopo inicial de uma rede e até quatro conteúdos estáticos; adicionais precificados à parte. R$ 150 continua exclusivamente quatro artes.

## Norma constitucional — localização automática do visitante (14/12/2026)

- Aplicação obrigatória em páginas, portais, cadastros, formulários, funis, assistentes, buscas e checkouts do ecossistema. Contrato canônico: [Contrato Universal de Localização Automática](https://github.com/hrq16000-a11y/encontreumtecnico/blob/main/docs/CONTRATO_UNIVERSAL_LOCALIZACAO_AUTOMATICA.md). Inventário e rollout: [STATUS_LOCALIZACAO_UNIVERSAL_20261214.md](https://github.com/hrq16000/zeroweb-2026/blob/main/docs/STATUS_LOCALIZACAO_UNIVERSAL_20261214.md).
- Resolver **município + UF como um único par geográfico**, preferencialmente com ID oficial IBGE. É proibido manter cidade e UF como campos livres independentes sem validação de correspondência. A seleção manual também deve escolher o par no mesmo catálogo pesquisável.
- Precedência: escolha explícita/correção do visitante > contexto inequívoco da página ou fluxo > localidade previamente confirmada > GPS autorizado > sugestão GeoIP/rede. GeoIP é aproximado: só auto-selecionar quando país, município e UF forem coerentes e validados; VPN, rede móvel/NAT, IP corporativo ou resultado ambíguo não autorizam inventar uma cidade.
- A detecção IP/rede deve acontecer em segundo plano, sem bloquear SSR/renderização e sem acrescentar etapa, modal ou pergunta. Preencher automaticamente quando houver confiança; manter correção simples e discreta. Se não houver confiança, oferecer um único seletor pesquisável como fallback. Nunca usar cidade aleatória, DDD ou prefixo telefônico para inferir município.
- GPS é a primeira tentativa de nova detecção após ação explicada: não solicitar permissão no carregamento, ao rolar a página ou por componente invisível. Reutilizar permissão já concedida somente quando permitido pelo contrato; pedir nova autorização apenas após ação explícita e explicação breve. Se negado ou indisponível, usar a sugestão de rede validada e depois a seleção manual sem bloquear o fluxo.
- Distinguir a região do visitante do território da empresa, área real de atendimento e endereço de entrega. Em formulários empresariais (incluindo GEO Intelligence 360°), a região do visitante pode ser o preenchimento inicial sugerido, mas deve ser corrigível e não pode ser gravada como sede/área da empresa sem confirmação. Em checkout, pode sugerir município/UF; nunca inferir rua, número, bairro ou endereço de entrega.
- Reaproveitar a mesma resolução durante a sessão/fluxo; nunca repetir a pergunta se a localidade já foi confirmada. Uma alteração manual explícita não pode ser sobrescrita por uma resposta GeoIP tardia.
- Minimização: não persistir nem enviar IP bruto, coordenadas GPS, identificadores da operadora ou endereço preciso em lead, URL, analytics ou logs. Quando necessário, manter somente município, UF, ID IBGE e procedência mínima; coordenadas usadas para reverse geocoding devem ser descartadas imediatamente. Município/UF não é dado sensível por si só; associado a pessoa identificável pode ser dado pessoal comum e continua sujeito à finalidade e minimização da LGPD.
- Validar o par também no servidor. Falha/indisponibilidade do provedor não pode bloquear o funil, alterar a cobertura comercial ou gerar uma localidade fictícia. Não introduzir provedor pago, banco novo ou custo recorrente sem autorização.
- QA obrigatório: Curitiba/PR e Palmas/TO; pares incompatíveis rejeitados; cidade homônima; VPN/rede móvel; GeoIP indisponível; país diferente; correção manual antes/depois da resposta assíncrona; permissão GPS negada; navegação por teclado; 390/768/1440; SSR/sem JS. Não realizar submissão real em QA.
