# 0WEB — Oferta anual: primeira pintura e aquisição — R4

**Protocolo:** `0WEB-SITE-90-ANO-CINEMATIC-360-R4-FAST-PAINT-20261230`  
**Base:** `dca63e2797e4dd8cb03fa1a7151de1f645e465f7` (produção anterior: `3ff0463`).  
**Referência:** [diagnóstico Muse na PR #767](https://github.com/hrq16000/zeroweb-2026/pull/767#issuecomment-8229956702).

## Problema comercial confirmado

Placar informado pelo operador às 12h de 30/12: 93 impressões, 20 cliques no link, 1 visualização de página Meta e 0 cadastros. Uma visualização Meta não equivale necessariamente a todas as chegadas: o navegador e a escolha de consentimento também influem. Entre 27/12 e 30/12, Lovable registrou 196 visualizações da oferta anual e 115 da mensal (contagens do portal, não exclusivamente do anúncio atual). Banco da campanha: não se confirmou lead comercial originado de anúncio; cadastro anual identificado como teste. Nenhum anúncio, orçamento, preço ou registro foi alterado.

Medições de produção read-only desta rodada: 3 GETs mobile com compressão, HTTP 200, TTFB observado 3,768 s / 2,357 s / 2,713 s; TLS observado 2,675 s / 2,089 s / 2,171 s. Isso inclui a conexão do ambiente de medição; a diferença não é atribuível toda ao SSR. HTML ~10,8 KB transferidos gzip. O HTML anterior referencia folhas globais de 554 KB e 133 KB, fontes externas bloqueantes, script principal na casa de 2,2 MB e fontes de vídeo desde o HTML. A campanha tem formulário nativo com atribuição e precisa continuar funcionando antes da hidratação.

## Correção da primeira pintura (candidata)

- Folha autoral da campanha permanece integral, mas passa ao head SSR, carregada apenas quando essa rota é solicitada. CSS global é adiado seguindo o mecanismo da rota mensal, sem remover estilos ou animações. Fonte final é a mesma; carregamento da folha remota não bloqueia a primeira pintura.
- Rota anual usa o próprio quiz e não renderiza a shell global de carrinho/autenticação/modal institucional. Mantém GEO, AnalyticsBootstrap, TelemetryPageView e fallback POST nativo. Não altera a mensal.
- Vídeo recebe URL apenas em gesto explícito de play. Poster, galeria, pausa, recuperação WebM/MP4 e links reais permanecem. No scroll inicial não há fonte multimídia apta a iniciar download.
- Logo original redimensionada em WebP responsivo, 16.572 B/26.718 B em vez de 87.136 B, com a mesma proporção, sem alterar marca, mantendo caminhos anteriores intactos.
- PageView Meta antecipado no SSR **apenas** quando escolha anterior de armazenamento publicitário existe e foi explicitamente concedida. Marca o mesmo dataset como inicializado, para que o bootstrap não faça init/PageView novamente; novos visitantes seguem o banner. Nenhum Lead é simulado. Abertura intencional do quiz é registrada uma única vez se analytics autorizado.

## Restrições de segurança, desempenho e próximos gates

- Não tornar todo HTML público/cacheável sem isolamento: a rota contém UTM/GCLID/FBCLID na action e estado SSR, e a camada global pode retornar Set-Cookie ou aplicar bloqueios. Cache por pathname ignorando query/cookie arriscaria atribuição e privacidade. Pré-renderização de shell neutra requer contrato e QA separados; cache HTML permanece no-store, e cache edge real precisa de medição e validação do host antes de alteração. Nenhuma modificação de DNS/infra.
- Build local de produção Cloudflare completado. O bundle principal ainda contém ~2,20 MB brutos (628,6 KB gzip); o primeiro frame já não depende de importar toda a shell, mas **não afirmar** que o JS global foi dividido com êxito. Próxima micro-rodada: medir importações estáticas de catálogos/blog/admin e extrair módulos sob demanda sem afetar rotas, usando evidências de bundle e CI integral; evitar alterar toda estratégia de loaders de uma vez.
- Testes sintéticos de consentimento/dedup via Node: 7 casos aprovados, script de QA parseado; navegador local não disponível (binário Chromium incompleto; runtime local do Wrangler com limitações de interface). Incluir QA anual focal no workflow E2E existente: SSR sem JS, POST só para primeiro passo (sem dados pessoais, sem submissão final), sete parâmetros UTM/identificadores preservados, CTA na dobra, mídia sob demanda e reprodução, 390/768/1440, Meta opt-in com script simulado e zero chamadas Meta reais. Não afirmar execução visual antes de CI.
- Ordem: PR verde, rotina de comparação main/produção, verificar preview Lovable do SHA exato, publicar uma vez, repetir teste na URL e comparar indicador Meta e contagem de leads. Não prometer conversões ou equivalência clique/visualização, nem aumentar orçamento.

## Gate de integração — 30/12, 16h07 BRT

- E2E completo do HEAD `6829a628` passou, incluindo o novo teste anual: primeira pintura SSR, quiz com sete parâmetros, vídeo por intenção, opt-in simulado sem duplicação e três larguras reais. Build e publicação-gate também aprovados. O teste anterior falhava exclusivamente por seletor CSS inválido do ID numérico; corrigido sem reduzir asserções.
- Lighthouse [shard 1](https://github.com/hrq16000/zeroweb-2026/actions/runs/52813492391/job/163487487012) e [shard 0](https://github.com/hrq16000/zeroweb-2026/actions/runs/52813492391/job/163487487102) reprovaram dois portfólios antigos: Pousada 88/89, LCP 1.877/1.893 ms, render delay 1.653/1.669 ms (88%); ADHONEP 88/89, LCP 2.000/1.870 ms, sem detalhe do elemento LCP. Ambos registraram folha de fontes compartilhada bloqueante (235–276 ms). Não há prova de regressão específica da oferta anual; não houve alteração nesses componentes, e o #779 mede redução independente da entrada global.
- Ajuste focal desta rodada: estender a ambos os slugs o mecanismo já existente de adiar exclusivamente a folha Google Fonts compartilhada até load, preservando a tipografia final e a folha de layout bloqueante. Sem alterar conteúdo, mídia, funil, motion ou baselines dos clientes nem thresholds. A PR #725 (trabalho isolado anterior da Pousada com fontes próprias e derivados responsivos) permanece preservada; esta alteração de shell não a substitui. Candidata exige novo CI integral, sem presumir aprovação.

- R4.1 #779: cinco workflows aprovados no SHA `ac1f3f8`, revisão sem achados, integração normal na main `c8231a4710cedbd36be2cc78c6feacc5801d8ef7`. A árvore desta rodada inclui exatamente seus cinco arquivos; não há interseção com a R4. O bundle comparável da entrada teve redução de 199.526 bytes brutos e 48.877 bytes gzip. CI pós-merge e homologação Lovable continuam obrigatórios.
