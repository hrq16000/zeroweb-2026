# Site Profissional — R7 Estúdio de projetos e conversão

Protocolo: `0WEB-SITE-PROFISSIONAL-360-R7-STUDIO-ADS`.
Escopo: somente `/site-profissional`, preservando a entrega R6 do Codex e seu backend.
Referência de origem: PR #741 (R6); não incorporar esta intervenção antes da integração e homologação da R6.

## Decisão comercial e visual

A R5 já entrega uma primeira dobra com a arte da campanha, a marca, preço R$ 99,99/mês e CTA. Preservar esses elementos: a promessa do anúncio precisa ser reconhecida sem outra leitura. A evolução R7 substitui a vitrine de **um único exemplo** por um estúdio de projetos navegável, com quatro casos públicos de setores e direções artísticas distintas. Não altera o preço, condições, funil, banco, domínio, rastreamento ou aviso de lead.

A publicidade não depende de contadores fictícios, dados de conversão sem fonte, urgência inventada ou contatos públicos. O CTA do estúdio chama a mesma função e usa a mesma URL nativa (incluindo a atribuição) da R6; a seleção de projeto não registra um lead. A navegação nativa para os quatro projetos está disponível mesmo sem JavaScript.

## Benchmark observado em 27/12/2026

Inspeção HTTP e Chromium em 390/1440 px (sem envio de formulários, sem cookies de marketing aceitos; requests de terceiros bloqueados nas capturas). As condições abaixo são **o que os concorrentes anunciam**, não verificação de resultados ou recomendação de copiá-las.

| Fonte | Acerto observado | Aplicar à 0WEB | Não copiar |
|---|---|---|---|
| [48 Web](https://www.48web.com.br/criacao-de-sites-curitiba/) | Hero regional, comparação explícita de escopos/preços e CTA de diagnóstico | Oferta clara, condições próximas do CTA, navegação para exemplos | Valores e prazos alheios; contato direto antes do nosso funil |
| [Aria](https://www.ariaserv.com/criacao-de-sites-em/curitiba/) | R$ 89/mês, SEO contextual, CTA de cadastro, bloco de prova | Explicar o que é incluído e os limites; exemplos por setor | Número de clientes, prazo e e-mail incluso sem validação própria |
| [Web Folk](https://webfolk.com.br/) | Tipografia autoral, paleta de alto contraste, projetos como prova | Criar linguagem editorial própria, valorizar visuais reais, não repetir cards | Identidade, texturas, copy, avaliações e ativos de outra agência |
| [RAFR](https://rafr.com.br/criacao-de-sites-curitiba/) | Storytelling centrado em contatos qualificados e problema comercial | Mostrar o caminho do clique até o diagnóstico e alinhar CTA/necessidade | Dashboard e números de ROAS/conversão não comprovados; overflow constatado em 1440 |
| [Impressionart](https://impressionart.com.br/criacao-de-sites-em-curitiba/) | Preço na primeira dobra, apresentação da oferta e FAQ | Manter mensagem financeira imediata e FAQ claro | Prazo, avaliações e condições comerciais alheias |

R5 pública verificada HTTP200 nas larguras 320/390/768/1440, sem overflow. H1 e preço presentes. A versão auditada ainda exibia formulário com texto livre e uma única amostra de portfólio, razão para aguardar a R6 e convergir na R7. As capturas da R5 não são utilizadas como prova da R6.

## Direção artística: Estúdio de projetos

- Mesa digital em perspectiva, faixa de navegação por projeto, captura em notebook e smartphone. Mudança de destaque do dispositivo, alternância de projeto por seleção/anterior/próximo e scroll-linked perspectiva quando suportada. Não é slideshow automático.
- JKL Decor (editorial de arquitetura), Gosto de Verão (vitrine de produtos), Old School Bakecheri (narrativa editorial) e Barbearia do Guizão (atmosfera e tipografia próprias). O visitante enxerga diferenças de composição; não inventar resultados de venda ou aprovação comercial.
- Capturas reais do DOM renderizado nas rotas públicas da 0WEB, 1060×679 e 390×844; variantes 640×410 derivadas para responsividade. Gosto reutiliza capturas já versionadas da R5. As demais imagens somam aproximadamente 300 KiB no repositório e são carregadas duas por seleção, abaixo da dobra, com prioridade baixa. Origem: links apresentados no próprio componente; 27/12/2026, sem contato enviado.
- No mobile a navegação vira duas colunas compactas, sem esconder a informação; no desktop é trilho editorial. Teclado, redução de movimento e versão sem JS preservadas.
- Não adicionar áudio, vídeo pesado ou WebGL neste destino de mídia paga. O movimento conta uma história, sem atrasar o clique.

## Procedimento de aceite

1. Confirmar R6 integrada e publicação real. Revisar diff vigente do Codex; nenhum arquivo de funil compartilhado será sobrescrito.
2. R7 muda somente a seção de prova visual (mais texto coerente sobre o novo diagnóstico) e seus arquivos próprios. Confirmar H1, preço, CTA, links, sitemap, mesma função de abertura e parâmetros UTM, gclid e fbclid.
3. Testar 320/390/768/1440 e reduced motion, imagem/alternância/teclado e progressão real do scroll. Medir LCP mobile no mesmo artefato, máximo 2,5 s; se a intervenção prejudicar o caminho crítico, ajustar antes de publicar.
4. Exercitar GPS sintético, IP aproximado, falta de detecção e seleção de município homônimo, retorno de etapas, UTM e POST interceptado. Confirmar que a única digitação de dados comerciais obrigatórios é nome e telefone, que cidade/UF é selecionado do catálogo, e que o modo nativo continua utilizável.
5. Validar build, gates de CI, merge normal e publicação efetiva no Lovable; checar o domínio público e a qualidade visual. Nunca simular alerta de cliente ou gravar lead real em teste isolado. Alertas e analytics reais continuam sujeitos a configuração e teste autorizado.

## Evidência independente do GEO R6 (pré-publicação)

Em 27/12, os endpoints públicos das malhas IBGE usados por `detect.ts` responderam: Brasil/UF = 27 features, 98.502 bytes; Paraná/município = 399 features, 208.309 bytes. A função de R6 `areaAt` foi exercitada com pontos sintéticos centrais, sem coordenadas de visitantes: Curitiba → UF 41/IBGE 4106902; São José dos Pinhais → UF 41/IBGE 4125506. O fallback de rede público ipwho.is, com campos restritos e Origin 0web.com.br, retornou HTTP200, autorização CORS e os campos esperados; a localidade da infraestrutura de teste foi descartada. Isso valida compatibilidade dos fornecedores naquele momento, não autoriza coleta irrestrita nem garante precisão geográfica do visitante. A seleção de município permanece canônica.

## Evidências da candidata local (não publicação)

- Testes puros: 40/40 (5 contratos R7, 5 contratos R6 e 30 GEO universal), 149 expectativas. A primeira compilação Lovable completa e os validadores de canonical, privacidade e dist foram aprovados. A compilação final foi repetida após correção de movimento e enriquecimento dos metadados.
- Browser no artefato SSR real, isolado de serviços hospedados: 5/5 jornadas com GPS simulado (par oficial Curitiba), cabeçalho de rede, fallback IP (SJP), falha total com seleção de município homônimo (Bom Jesus/RS) e desktop; cada POST final foi interceptado pelo navegador, com UTM/gclid/fbclid confirmados. Sem insert, guarda de telefone real ou envio de aviso. Caminho nativo sem JavaScript: cinco passos e redirecionamento 303 sintético interceptado.
- Validação visual: 8/8 variantes 320/390/768/1440 × normal/reduced no componente isolado, sem overflow, sem erro e com alternância real de todos os quatro projetos/dispositivos. A primeira tentativa de scroll-linked falhou porque a timeline do filho ficava dentro de uma região com overflow oculto; corrigida com view timeline nomeada na cena e overflow clip. Teste de gestos no harness: matrizes 3D distintas em todas as quatro larguras. A animação não é declarada apenas porque o CSS existe.
- SEO social: meta robots explícita, imagem compartilhável 1200×630 existente, dimensões/alt, Twitter card completo, FAQPage derivada das sete perguntas/respostas visíveis (sem inventar texto ou prometer rich results) e canonical preservado. O sitemap é responsabilidade da R6, não duplicar.

## Caminho crítico da campanha: causa reproduzida (rodada de performance)

Medição local Lighthouse mobile com Chromium, 390×844, RTT 150 ms, throughput 1638,4 Kbps e CPU 4×, sem serviços externos:

| Variante | LCP simulado | FCP simulado | Performance |
|---|---:|---:|---:|
| Candidata R7 sem ajuste de prioridade, mediana 3 execuções | 5.404 ms | 4.650 ms | 67–68 |
| Experimento somente modulepreload com prioridade baixa | 5.430 ms | 1.237 ms | 59 |
| Experimento modulepreload + script módulo com prioridade baixa | 1.696 ms | 1.246 ms | 94 |

O documento HTML já traz o hero, o preço e o CTA; a imagem de 16 KB não era a causa. O relatório mostrou a entrada compartilhada de aproximadamente 637 KB transferidos disputando a rede em prioridade alta. As duas pistas precisam reduzir a prioridade de transferência: baixar somente a prioridade do preload não bastou. O experimento reescreveu **apenas em memória o HTML do artefato local**, sem publicar, sem mudar o código de hidratação ou o carregamento/execução dos scripts.

Implementação candidata: `CampaignPriorityAssets.tsx` usa os compositores de tags e scripts do TanStack fixados no lockfile, preserva ordem, nonce, scripts inline, boundary SSR e hoisting. Somente a rota exata `/site-profissional` utiliza essa variante; todas as outras continuam no HeadContent/Scripts originais. Declaração direta do router-core na versão que já estava no lockfile, sem upgrade nem novo pacote transitivo. Três testes adicionais provam que imagens, CSS, canonical, metadados e scripts de hidratação não são alterados. Ainda requer compilação final, teste em renderização real e três medidas finais; resultado experimental não equivale a release.

QA final sem prioridade: oito combinações 320/390/768/1440 × normal/reduced em artefato SSR, após aguardar o modo de renderização efetivo, todas com movimento 3D medido quando permitido, teclado, quatro links, duas imagens por seleção, zero overflow/erro/violações axe no estúdio. R6: cinco jornadas, reabertura pelo CTA flutuante preservando as escolhas, caminho nativo de cinco passos e POST final interceptado, sem envio real.

### Repetição da compilação final com prioridade (05h30 BRT)

O build e postbuild do código-fonte passaram; 687 arquivos validados, sem segredos/contatos operacionais, duas advertências preexistentes de painel. HTML SSR confirmou 10 preloads e script módulo com `fetchpriority=low` exclusivamente nesta página; `/solucoes` manteve as tags normais. Cinco jornadas do funil + cinco passos nativos e oito combinações de movimento/responsividade passaram novamente. No entanto, a tentativa de prioridade reproduziu apenas a melhora de FCP (1.220–1.244 ms), **não** a medição LCP isolada de 1.696 ms: três medições simuladas 5.404 / 5.391 / 5.414 ms (mediana 5.404), CLS .009, SEO/acessibilidade 100. O resultado anterior único não é evidência suficiente. LCP observado durante as execuções é muito menor que a previsão simulada. Prosseguir com medição sob limitação real de rede/CPU e buscar redução efetiva de JS/contenda antes de aceitar. Sem publicação.

### R7 — isolamento do shell e atribuição completa (05h50 BRT)

O shell da campanha foi separado dos componentes globais exclusivos de carrinho e modal genérico, preservando GEO, AnalyticsBootstrap, TelemetryPageView, SSR e navegação. Build/postbuild e cinco jornadas+nativo, oito combinações visuais e SEO/a11y passaram. Três execuções reais DevTools limitação mobile: LCP 2.155 / 2.182 / 2.723 ms; mediana 2.182 ms, mas TBT 901 / 772 / 1.577 ms e simulado 5.434 / 5.401 / 5.411 ms. A variação e a carga global de JS permanecem pendência de desempenho; não confundir com aprovação integral. Diagnóstico de grafo revela 2,19 MB bruto / ~628 KB gzip inicial, dependências React/Supabase e dados de portfólio/blog. Tentativa experimental de diferir três imports de blog não reduziu o bundle (628.471 vs 627.596 bytes gzip); restaurados integralmente os três arquivos e plugin. Nenhuma mudança global de autenticação, rotas blog, portfólio ou banco no release.

Identifiquei perda de dois parâmetros importantes para campanhas: `utm_term` e `utm_content` já existiam no parser e no tipo versionado da tabela, mas não passavam da campanha para o quiz/API. R7 candidata preserva todos sete parâmetros (`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`, `fbclid`) no CTA nativo, POST JSON, retorno nativo, registro e confirmação de atribuição. Sem novo campo de formulário, sem alteração de preço, schema/migration/credenciais nem inclusão de contatos na URL. Testes puros 47/47; endpoint sintético isolado com insert/alerta **mockados** e fetch externo proibido: 2/2, 53 expectativas, confirma ambos caminhos e nega cidade/origem inválidas, nenhum envio real. A validação com artefato recompilado e a reconciliação com #741 precedem qualquer publicação. Campos do banco verificados somente no tipo versionado; configuração hospedada/alerta real ainda não homologada.

### P1 de continuidade GEO (05h56 BRT)

A revisão concluída pelo Codex em #741 encontrou perda da cidade confirmada quando o catálogo preguiçoso não carrega (comentário P1 5065189594). A falha foi reproduzida no artefato real com Bom Jesus/RS, IBGE 4302303, persistido no provider (manual e GPS): catálogo bloqueado, cidade descartada, rede acionada apesar da seleção prévia, 2/2 reproduções. Corrigida localmente com `confirmedSharedMunicipality`: tuplo existente validado estruturalmente e apresentado sem aguardar o catálogo, não solicitar GPS/rede outra vez. Catálogo continua opcional para ajuste e, quando disponível, o fallback usa o ID oficial; a API continua validando integralmente o município antes de aceitar. 51/51 testes unitários; navegador corrigido e build ainda em verificação. Não publicar #741 original com finding P1 aberto, ainda que os demais gates passem. A continuação preserva o commit exato do Codex, sem escrita concorrente na branch dele; nenhuma alteração de autenticação, dados, preço ou infraestrutura.

### Resultado final local R7 e integração funcional (06h07 BRT)

Build/postbuild passou com 687 arquivos inspecionados. P1 corrigido em 2/2 navegadores reais com catálogo bloqueado (manual/GPS, zero solicitações GPS/rede, cidade confirmada mantida e POST final interceptado). Funil 5/5 + nativo, sete tags, movimento 8/8 normal/reduced, sem overflow/violação axe no estúdio. Lighthouse desktop duas execuções: Performance 87/96, LCP 1.222/1.251 ms, TBT 245/3 ms, CLS .00018, SEO/A11y 100, offscreen zero. Mobile simulado LCP 5.383/5.288/5.349 ms. Mobile real DevTools LCP 2.019/2.593/3.460 ms (mediana 2.593), TBT 1.220/1.440/1.475 ms. Não atende consistentemente o orçamento; não publicar R7 por enquanto. O problema remanescente é a carga de JS comum, não apenas as imagens da galeria.

Para priorizar o funil usado pelos anúncios, a #742 é uma continuação funcional de #741 com layout R6 preservado, P1 e sete tags corrigidos, HEAD 8fdd529413599de6916fff18a8a2e1e10b2639bf pai e0e7db8, nove arquivos adicionais verificados por SHA. A branch original Codex não foi modificada. Seus gates próprios e publicação ainda pendentes; a R7 visual permanece isolada.

### Candidata definitiva visual-only (06h41 BRT) — substitui variante de prioridade

O comparativo do artefato funcional exato #742 mostrou desktop 96/96 (LCP 1.050/1.156 ms, TBT 112/54 ms), mobile DevTools real 1.996/1.979/2.030 ms (mediana 1.996), TBT mediana 987 ms, e LCP simulado mediana 5.249 ms. A maior carga é comum à aplicação; não faz sentido manter um renderizador alternativo global por causa desta página.

Por isso, removi **toda** intervenção nos arquivos globais de root, package e lock (restaurados ao SHA da base funcional) e o componente/teste de prioridade experimental. A candidata que avança é apenas o estúdio visual, metadados, imagens responsivas e testes. Build/postbuild aprovado; 49/49 testes puros, P1 2/2, quiz 5/5 + nativo, motion 8/8, zero overflow/axe, sem envio real. Desktop **97/97**, LCP 1.104/1.069 ms, TBT 10/37 ms, SEO/acessibilidade 100, CLS <0,001, offscreen zero; ambos atendem os critérios atuais. Mobile DevTools real **2.239/2.166/2.181 ms**, mediana **2.181 ms** (185 ms / 9,3% acima da base funcional, todos abaixo de 2,5 s); TBT mediana 1.040 ms (+53 ms / 5,4%; uma execução de 2.103 ms). A experiência visual acrescenta prova comercial por diferença pequena de tempo de renderização, sem nova dependência ou alteração global. **LCP simulado ainda não aprovado**: mediana 5.312 ms vs 5.249 ms funcional (+63 ms); a redução de JS compartilhado continua pendência, não mascarada nesta entrega.

Acrescentei a URL exata `/site-profissional` ao escopo desktop global de Lighthouse, com os mesmos budgets existentes (performance >=90, SEO/a11y >=95, LCP <=2.500 ms, TBT <=200 ms, CLS <=0,1); nenhuma exceção/limiar alterado. O gate deverá comprovar o novo HEAD. Escopo de entrega: 15 caminhos relativos à continuação funcional #742, **sem** root/auth/package/lock. A publicação R7 exige antes a integração, sincronização e verificação pública de #742, depois os próprios gates e revisão de concorrência.
