# 0WEB · PX360 — incorporação aditiva de Mabiê e Andrade

Protocolo: `0WEB-CHAT-20261217-PX360-REFERENCES-R1`.
Base inspecionada: `4809696a416d8233cddda2c74f616f1c06f8aa5c`.
Estado: **referências e reconciliação estática registradas; runtime dos portfólios não homologado nesta rodada**.

PX360 denomina este repertório comercial complementar ao padrão vigente [Cinematic Interaction 360°](../GLOBAL_WEB_EXPERIENCE_STANDARD.md), não um layout, uma nova engine concorrente ou uma substituição da constituição. Incorporação aditiva, sem redesign em massa. Preservar URLs, conteúdos factuais, identidade, clientKey, funis, GEO, dados gerenciados e regras de publicação.

## Evidências e limites

Inspeção histórica de 09/12/2026: [Mabiê](https://mabieds.com.br/), [Andrade](https://siteandrade.com.br/index.html), [JKL Decor](https://0web.com.br/portfolio/jkl-decor) como referência interna. O operador enviou dois HTMLs, dois MHTMLs, dois ZIPs (CSS, JS e fotos) e quatro WebM, inspecionados sem executar scripts de terceiros; seis quadros por gravação. Mabiê desktop ~20,5 s/mobile ~21,4 s; Andrade desktop ~33,8 s/mobile ~30,3 s. Resoluções dos vídeos não equivalem a viewport CSS. Não incluir arquivos de terceiros neste repositório. Documentação original permanece na Library: `0WEB-PX360-padrao-portfolios.md` e `0WEB-PX360-adendo-evidencias.md`.

Mabiê: CSS ~38 KB, JS ~23 KB; hero com profundidade reativa, partículas temáticas, trilho de produtos, reveal, progress, drawer de sacola, quantidades, persistência e resumo codificado para WhatsApp. Catálogo portátil anexado separadamente: 217.113 bytes, dez itens, quatro categorias, quatro WebP incorporadas, sem scripts; exibição offline dos ativos incorporados, encaminhamento requer internet. Andrade: CSS ~79 KB, JS ~37 KB; vídeo com abertura por sessão, opção de pular/rever, HUD, canvas, parallax, texto digitado, contadores, lightbox, flutuantes recolhidos junto ao fechamento, diagnóstico em três perguntas com recomendação determinística (não IA conversacional). Gravações mostram composição distinta desktop e mobile e estados visuais. Não equivalem a testes E2E, medição Lighthouse, FPS, áudio, persistência real ou validação de todas as rotas. `motionObserved=NOT_VERIFIED` no catálogo canônico significa ausência de homologação runtime padronizada, não ausência de efeito visível no vídeo.

## Decomposição de referência (USE / ADAPT / REJECT)
As matrizes abaixo são repertório, não uma sequência de módulos nem dimensões para copiar. A tradução específica final precisa de briefing individual.

### ROLE_MATRIX
| Origem / papel | Pergunta do visitante | Trabalho / prioridade | Evidência | Efeito comercial |
|---|---|---|---|---|
| Mabiê / descoberta | O que posso encomendar? | Dar acesso imediato a categorias e itens; alta | HTML + vídeo | reduz busca |
| Mabiê / escolha | Quanto custa, o que entra? | Preço/unidade, consulta, variantes e quantidade; alta | DOM + JS | decisão informada |
| Mabiê / revisão | O que estou pedindo? | Sacola e subtotal dos valores conhecidos; alta | JS, não E2E | reduz erro de pedido |
| Mabiê / continuidade | Como encontrar e compartilhar? | Catálogo leve, URL e produto contextual; média | HTML portátil | retorno e divulgação |
| Andrade / orientação | Quem são e o que resolvem? | Identidade, mídia e oferta; alta | HTML + vídeo | compreensão |
| Andrade / decisão | Qual serviço preciso? | Triagem breve por intenção/perfil/ritmo; alta quando complexa | JS | recomendação contextual |
| Andrade / exploração | Como é o trabalho? | Fotos, vídeo e ampliação; média | DOM + vídeo | prova e entendimento |
| Andrade / navegação | Como agir sem perder a leitura? | Flutuantes contextuais e retorno ao topo; média | JS | acesso sem sobreposição |

### COMPOSITION_MATRIX
| Papel | Tratamento espacial/mídia | Densidade/relação | Interação e tradução mobile |
|---|---|---|---|
| Descoberta de alimentos | Produtos com profundidade e mídia protagonista, sem replicar órbita | texto curto, contraste e respiro | toque em categoria/item, mídia priorizada sem esconder CTA |
| Vitrine | Prateleira ou trilho de navegação | densidade varia por item; preço junto à unidade | swipe/teclado, sem esconder itens no hover |
| Revisão | superfície dedicada | dados compactos e total claro | sheet/drawer acessível, foco e fechamento |
| Institucional | cenas de trabalho e explicação específica | contrapor mídia e narrativa | vídeo responsivo com poster e controle |
| Decisão complexa | auxílio junto à dúvida | uma pergunta por vez, compacta | seleção explícita, voltar/rever/reiniciar |
| Continuidade | utilitários em camada isolada | sem competição com conteúdo | safe area, prioridade do diálogo, restaurar estado |

### RHYTHM_MEDIA_MATRIX
Mabiê: observam-se estados de orientação visual, navegação de oferta, escolha mais densa, prova humana e fechamento comercial. Andrade: alternância de apresentação audiovisual, narrativa/prova e decisão concentrada, depois continuidade. Cada projeto 0WEB deve decidir seu próprio ritmo de mídia (dominante/balanceada/textual), densidade (arejada/densa), interação (estática/reativa), transparência e contraste. Não reproduzir ordem de capítulos nem proporções.

### ANTI_COPY_MATRIX
| Princípio transferível | Tradução proposta na 0WEB | Não copiar / rejeitar |
|---|---|---|
| Movimento responde a intenção | cenas autorais de produto/material/serviço; usar primitives existentes; controlar visibilidade e reduced motion | medalhão, partículas de confeitaria, HUD, coreografia, código, fontes sem licença e assets de terceiros |
| Conteúdo e descoberta de produtos | explorar categorias, foto, preço verdadeiro, seleção e revisão | card, cor, composição, nomes/preços/mídia e sacola visual da Mabiê; iFood genérico, telefone divergente |
| Diagnóstico comercial | encaixar perguntas úteis no funil do clientKey, mesma revisão e mensagem canônica | texto/regras específicas Andrade, envio direto que contorna funil e dizer que regras são IA |
| Superfícies em coordenação | implementar em tokens e controles já existentes | remover popup/widget institucional por scroll ou copiar posições/identidade |
| Abertura audiovisual | autoria e contexto próprios; início prioritário sem bloquear CTA, pular/rever; áudio ambiente suave quando permitido pelo navegador, pausa e fallback sem som | abrir mídia bloqueante/artificial; garantir autoplay audível em todo navegador; clonar vídeo e composição |
| Catálogo portátil | derivar versão leve de dados canônicos; CTA HTTPS para rota/funil correto e URL alternativa | HTML de referência, dados alheios, promessa de compra offline ou link direto que burla fluxo |

## Inspeção estática do repositório (R1)
| Capacidade | Evidência em main | Próxima ação |
|---|---|---|
| Motion global | `src/components/motion/index.tsx`: MotionScope, FirstPaint, Reveal, Stagger, TextReveal, ImageReveal, reduced motion | reutilizar; testar assinatura real por projeto, não adicionar engine |
| Superfícies | `PortfolioStandardShell.tsx`, `PortfolioContactFloating.tsx`, `PortfolioBackToTop.tsx`, `src/lib/floating-stack.ts`: slots/safe area, IO para CTA/rodapé | validar exclusão mútua/foco; manter widget/popup institucional persistentes até fechamento manual, conforme AGENTS e exceção por domínio |
| Orçamento | `JklDecorPage.tsx`: BlueprintRenderer e PortfolioCTAQuiz; `PodaArvoresCuritibaPage.tsx`: seleção e fluxo próprio | preservar JKL e validar piloto de serviço Poda em revisão autorizada |
| Comércio | `JkDeliciasGourmetPage.tsx`, `DeliciasDaCamiPage.tsx`: modelo de order, carrinho persistido, quantidade, revisão; Cami usa GeoIntelligenceLocationField e handoff próprio | validar piloto JK já mandatado; Cami evidência complementar. Não substituir por sacola nova |
| Restaurante | `TaperaVelhaPage.tsx`: catálogo, seção/CTA, MotionFirstPaint/Reveal e loja externa | preservar loja oficial e funil; não confundir com checkout próprio |
| GEO | `GeoIntelligenceLocationField.tsx`, `GeoLocationProvider.tsx`: campo preenche par cidade/UF do provider, edição, alternativa GPS | reutilizar resolução universal; não inferir endereço exato por IP nem solicitar GPS sem permissão |
| Catálogo portátil | `PortfolioPresenceKit.tsx`: cartão/panfleto e imagem social; existência de exportador HTML com produtos não comprovada | inventariar antes de implementar exportação derivada e opcional |
| QA | `scripts/audit-motion-observed.mjs`, `playwright-portfolio-funnels.mjs`, `playwright-portfolio-popup.mjs`, gates de experiência | executar escopo afetado; não marcar PASS por existência de arquivo |
| Catálogo de referências | `src/config/portfolio-reference-pattern-library.json` | acrescentar Mabiê/Andrade no acervo canônico |

Status da tabela: **PRESENTE NO CÓDIGO** não significa funcional em produção. Não há cobertura global observada. O inventário histórico de 09/12/2026 em `docs/portfolio/PREMIUM_360_R1_INVENTORY_2026-12-09.md` permanece histórico, e não é contagem atual.

## Invariantes e gates
- Composição/identidade exclusivos; não trocar estrutura ou funil em lote. Pesquisa multi-referência inclui Awwwards, Lando Norris, Igloo e Astro Themes quando pertinente; esta dupla amplia o repertório.
- Camada 0WEB da vitrine: popup automático persistente até fechamento manual e widget permanente/reabertura, crédito e compartilhamento conforme norma. Suspender uma camada durante diálogo do cliente e restaurar estado anterior; recolhimento por scroll apenas para CTA comercial redundante, nunca para institucional obrigatório. Respeitar exceções autorizadas.
- CTA de venda não leva a página de contato; preservar funil contextual, clientKey, UTMs, revisão/consentimento, mensagem de WhatsApp vigente e destino verificado. Sem lead fictício na homologação, sem banco dedicado, cofre ou nova dependência necessária. Dados opacos dentro de armazenamento local devem ser validados; preços sob consulta não viram zero.
- 390/768/1440 e 320 para overflow adicional; teclado/zoom/contraste/escape/retorno de foco, navegação, reduced motion, mídia, loading, views vazia/preenchida, quantidade/variante, subtotal, reload, GEO e CTA correto. Preservar SEO indexável canônico, metadados/sitemap. Sem afirmar score Lighthouse ou Web Vitals sem medida. Gates proporcionais conforme AGENTS; não inventar PASS.
- Portabilidade: data/versão, fonte canônica, preços/estoque confirmáveis, mídia autorizada, visualização leve sem JS obrigatório, URL HTTPS e CTA para funil; compartilhamento HTML pode ser limitado pelo mensageiro. Arquivo avulso não implica checkout nem envio offline.

## Continuação
R1: registro aditivo de referências / auditoria estática / integração na biblioteca. R2: QA restrito dos pilotos Poda e JK, sem reconstrução; verificar primeiro alterações/PRs concorrentes, atualizar apenas lacunas funcionais e visuais comprovadas. R3: adoção incremental nos projetos autorizados, por lotes, com verificação de produção. Não tocar Home nem alterar portfólios fora de escopo. Nenhuma alteração de runtime, DNS, Vercel, Lovable ou banco nesta rodada de referência.
