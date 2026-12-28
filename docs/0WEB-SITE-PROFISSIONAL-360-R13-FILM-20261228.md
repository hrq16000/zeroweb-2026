# 0WEB Site Profissional R13 — filme interativo e direção cinematográfica

Protocolo 0WEB-SITE-PROFISSIONAL-360-R13-20261228 · pedido do proprietário 28/12/2026 04h06 BRT. Base b878184e959ff461b8bda48a28d0208c91135216. Escopo: galeria da landing, sem alterar copy, preço, termos, GEO/funil, dados, tracking, campanhas, SEO ou portfólios individuais. Não substituir a experiência R12.

## Repertório analisado

Gravações fornecidas pelo proprietário: IA Infinita Lovable (41 s), Vortex Zone (25 s), Strivium Tech (32 s). Foram analisados quadros distribuídos pelas gravações. IA Infinita: iluminação ciano/violeta contextual, mudanças atmosféricas e contraste. Vortex: cortes cromáticos, vitrine de casos e faixas de alto contraste (o domínio atualmente retorna página padrão; gravação é a referência visual). Strivium: conceito de vitrine/loja, direção cromática editorial e narrativa de uso. Não copiar composição, textos, marcas, arquivos, áudio ou oferta. O recurso aplicado é projeção de luz contextual e filme próprio com cenas selecionáveis: a interação demonstra qualidade real do site em vez de animação decorativa. Continuidade de direção artística autoral: ritmo, profundidade, legibilidade, movimento condicionado à ação e preferência reduzida.

## Queixa e diagnóstico

Usuário relatou que o vídeo não tocava. Na versão pública, ambos os formatos próprios retornaram HTTP 200, MIME video/webm e video/mp4 e Range 206 com bytes corretos. ffprobe: WebM VP9 profile 0, 800x500, 9 s, 529 KB; MP4 H264 800x500, 9 s, 1,14 MB. Chromium headless 390/1440 confirmou o relógio real avançar cerca de 2 s (0,95→2,96), não apenas readyState. Não reproduzimos a falha no mesmo browser/dispositivo do proprietário; Firefox/WebKit indisponíveis no ambiente, não alegar causa certa. Antes, montagem condicional dependia de autoplay; política do browser ou erro de mídia não tinha recuperação clara.

## Implementação

- Clique/teclado monta o vídeo próprio de forma síncrona e dispara play() dentro da ativação do usuário; sem autoplay nem mídia de vídeo antes da escolha. Fallback explícito para promessa rejeitada, pausa, demora, erro/repetição e final; controles nativos e link para abrir MP4 e projeto real permanecem. Nenhum evento de conversão novo.
- Três capítulos de captura real, não simulação: 0 s entrada, 3 s acomodações, 6 s galeria. Thumbnails WebP próprios derivados dessa filmagem, aproximadamente 27 KB somados, lazy, sem mídia nova externa ou música. No clique, seek após metadata ou instantâneo quando pronto; progresso, estado acessível e iluminação contextual distinta por capítulo.
- Motion progressivo, animação finita de projeção apenas ao reproduzir, transitions/animations desligadas com prefers-reduced-motion. Sem novos pacotes, JS global ou vídeo automático; sem alteração de layout do hero, UTMs, CTA ou FAQ.
- Acessibilidade: botões reais, foco visível, nomes de capítulos, estado aria-pressed e mensagem de status, controles nativos, links de fallback; mobile compacto e 11 casos/4 cenas de processo mantidos.

## Aceite

Provar currentTime avançando 0,3 s ou mais após escolha sem POST, início de capítulo, pausa/retry, recusa de play simulada recuperável, erro de mídia recuperável e link MP4, zero requisição de vídeo antes de clique, galeria 11, UTM7, 390/768/1440 e 320/reduced motion, sem overflow/axe grave/pageerror. Regressão da landing principal e rotas do portal. Build e testes existentes, CI exato e publicação apenas após homologação, sem sobrescrever outra frente. Custo extra zero.

## Repertório complementar recebido às 04h17 BRT — fila de auditoria

Preservar a lista para comparação visual/UX futura, não tratar conteúdo, preço, alegações ou disponibilidade como aprovados. Já estudadas nesta rodada: IA Infinita, Strivium, Vortex (gravações fornecidas); demais endereços ainda requerem inspeção. Escopo pedido para a rodada seguinte, após fechar R13: revisar as duas rotas clássicas da OTI, manutenção de notebook e manutenção de computador, sem substituir páginas de limpeza/Gamer ou reabrir entregas existentes sem auditing. Comparar mobile/desktop, SEO e funis, direção artística única, escopo técnico, fontes/proveniência, performance; páginas não devem compartilhar esqueleto visual.

- https://mapovia.com.br/
- https://vortexzone.com.br/template/
- https://superlovable-lp.vercel.app/2027
- https://iainfinitalovable.online
- https://msiinformatica.com.br/seu-pc-sem-misterio/
- https://portal.atheratecnologia.com.br/site-com-ia
- https://site94.com/
- https://striviumtech.com.br/
- https://digitalmaisfacil.com.br/editor/
- https://konecty.com/agentes/gio/
- https://giobrain.com/pt
- https://www.priory.com.br/
- https://promo.buzzmonitor.com/monitoramento-com-ia
- https://tmrw.com.br/
- https://grupoimperioonline.com/

A inspiração é exclusivamente visual/funcional, nunca copiar conteúdo, oferta, ativos, nem credenciais. Rotas OTI na fila: https://otecnicodeinformatica.com.br/servicos/manutencao-de-notebook e https://otecnicodeinformatica.com.br/servicos/manutencao-de-computador. Primeiro inventariar main, produção, PRs relacionadas e os gates que impediram a conclusão; depois evolução aditiva, una por vez.
