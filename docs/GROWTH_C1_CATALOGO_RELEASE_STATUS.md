# 0WEB C1 — Catálogo, indexação e release

Código: `0WEB-C1-CATALOGO-RELEASE-20261203` · 03/12/2026.

## Feito
- PR #592 integrada na MAIN: `547276a601ff6275b0bf278bc832966035c0fb72` (HEAD validado `f6beac335f427285f5e72d4ce7a2f03dcd58e5cf`). Autoridade editorial explícita, sem mudança comercial. 108 registros (100 published, 8 draft/live/indexable), 110 páginas canônicas incluindo duas editoriais externas.
- CI: build-validate, hidratação, sitemap, Publication Gate, testes/tipos/validadores estáticos PASS; 1368 pass, 6 skip, 0 fail no candidato. QA Doce Coração funcional PASS 390/768/1440, incluindo ausência de captação. Divergência de baseline tablet 21,38% (limite 2%; desktop 0,18%, mobile 0,48%) preexistente da #569, gate não alterado. Merge autorizado pela política enxuta (estética não bloqueante); QA amplo complementar ainda em execução.

## Reconciliação #586 (em validação)
- Reutilizada branch `feat/portfolio-vidracaria-california-draft` (HEAD anterior `76fdeb66f13e383536bccda09ab1d81883bb45ad`), reconciliada com MAIN `547276a601ff6275b0bf278bc832966035c0fb72`, preservando história e alterações paralelas.
- Mantidos componente, rota dedicada, cobertura autoral, aviso não oficial, simulador local sem dados pessoais, formulário, persistência, rede ou contato. Catálogo standalone, sitemap e árvore de rotas aditivos. Letícia Reiche passa a ter card público ligado à URL editorial EXISTENTE, sem cadastro comercial nem rota duplicada. ItemList inclui editoriais. Testes de proteção vinculam os cards à canonical e ao sitemap.

| Portfólio | Caminho canônico | Estado comercial/editorial |
|---|---|---|
| Dona Garimpeira | /portfolio/dona-garimpeira-brecho | draft / descoberta autorizada; sem ativação comercial |
| Infinito Spa | /portfolio/infinito-spa | draft / estático |
| Espaço Marli Nails | /portfolio/espaco-marli-nails-guaratuba | draft / estático |
| BPL Locações | /portfolio/bpl-locacoes-de-brinquedos | draft / estático |
| Toop Assados | /portfolio/toop-assados | draft / estático |
| Doce Coração | /portfolio/panificadora-doce-coracao-santo-antonio | draft / estático |
| Salgados da Fran | /portfolio/salgados-da-fran | draft / estático |
| Relopar Curitiba | /portfolio/relopar | draft / simulação local |
| Letícia Reiche | /portfolio-preview/leticia-reiche | draft / demonstração não oficial |
| JK Delícias Gourmet | /portfolio/jk-delicias-gourmet | published / pedido assistido, não checkout transacional |
| Vidraçaria Califórnia | /portfolio/vidracaria-california | não contratado / demonstração editorial com simulador local |

## Publicação e homologação pendentes
- Confirmar CI do HEAD reconciliado #586, merge e Deployment Production atual. Confirmar host efetivo apex e www separadamente. Último Vercel READY observado em `395b32d9cd93d6553095f6f61b8886a93ff5099b`; isso não prova sincronização do domínio oficial. Não criar versão redundante, alterar DNS, usar Max, enviar leads reais nem afirmar indexação Google apenas por metadados.
