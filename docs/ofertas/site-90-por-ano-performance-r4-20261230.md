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
