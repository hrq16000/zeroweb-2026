# 0WEB SEO Local — Experiência 360 R1 · nota curta

Protótipo independente (não publicado). A proposta A aprovada de Criação de Sites e as arquivadas B/C do R4 não foram alteradas. Ponto integra posteriormente.

## Correção v2 (feedback do Rike: "todos parecem exatamente igual")
Ele estava certo: a v1 reutilizava o mesmo esqueleto nas três cidades (faixa, menu, kicker, H1 branco/amarelo sobre fundo claro quase ilegível, chips, card). A v2 refez a direção visual de cada piloto como página realmente distinta — composição, tipografia, estrutura, ordem de seções, navegação e microinteração próprias, não só cor:
- **Curitiba — jornal/mapa de bairros**: papel claro, verde profundo, serifada display (Georgia) + sans, cabeçalho de jornal com dateline e filetes, hero assimétrica com **índice de bairros** clicável como elemento principal, texto em colunas com capitular, serviços como classificados numerados, portfólio como ensaio fotográfico, diretório como "gazeta de cidades" em duas colunas, FAQ como cartas dos leitores, briefing como cupom tracejado.
- **São José dos Pinhais — blueprint/ficha técnica**: fundo azul-aço com grade técnica, trilho lateral fixo com coordenadas e carimbo "base 0WEB", rótulos mono espaçados, hero como folha de desenho com linha de cota e **painel de especificações** (contexto/busca/títulos/atendimento), serviços como ficha com códigos SJP-S01…, diretório como índice de coordenadas, portfólio como inspeção, briefing como ordem de serviço.
- **São Paulo — metrópole noturna**: fundo preto, tipografia condensada gigante, **marquee** de zonas (desliga em reduced-motion), hero com grade de zonas luminosa clicável, serviços em faixas horizontais densas numeradas, portfólio em tira horizontal com arrastar, diretório como mapa de linhas em grade de cartões, comparativo com bordas neon.
- Contraste corrigido: nenhum texto branco/amarelo sobre fundo claro; pares principais conferidos ≥ 4,5:1 (AA). Conteúdo visível por padrão, sem `opacity:0`.
- Evidências: `evidencias/v2-{cidade}-1440.png` e `v2-{cidade}-390.png` (topos comparáveis).

## SEO
- Rota proposta: `/criar-site/{cidade}` sob hub `/criar-site/` (diretório), interligada ao hub `/servicos/criacao-de-sites` da proposta A. Canonical, title/meta únicos por cidade já demonstrados no `<head>`; `noindex` no protótipo para não indexar arquivo solto — remover na integração.
- Schema proposto embutido: `Service` (areaServed cidade, provider 0WEB, sem endereço/rating inventados), `FAQPage`, `BreadcrumbList`.
- Anti-duplicação cidade×serviço: cada piloto tem contexto, intenções, perguntas e serviços próprios; escalar só com conteúdo local real por cidade (bairros/zonas, segmentos, FAQ próprias), nunca trocar só o nome. Cidades futuras entram no sitemap apenas quando publicadas com conteúdo mínimo.
- Interlinking: diretório ↔ pilotos ↔ hub de modalidades; âncoras descritivas ("Criação de sites em Curitiba").

## Acessibilidade
- Landmarks (`header/nav/main/footer`), `aria-label` em navegação e filtros, `role=status` nos retornos de filtro/intenção/briefing, foco visível, contraste de texto sobre fundos escuros, alvos de toque ≥ 44px nos controles principais, FAQ com `<details>` nativo (teclado/leitor de tela), alt descritivo no portfólio e na logo.

## Logo e assets
- Logo **original colorida no topo** (mesmo arquivo `0web-logo.webp` da 0WEB atual, embutido como referência) e **branca no rodapé** pelo tratamento sobre o mesmo arquivo (`filter: brightness(0) invert(1)`), sem recriar a marca. Na integração, conectar aos assets oficiais do runtime (topo colorida / rodapé branca) em vez do data URI.
- Imagens de portfólio são capturas reais já usadas no R4, embutidas como referência; conectar ao catálogo real de portfólio na integração.

## Conectar ao runtime (Ponto)
1. Cadastro/briefing contextual: receber cidade, modalidade e necessidade do formulário (hoje resumo simulado rotulado).
2. Catálogo real de portfólio (hoje 4 projetos fixos) e links individuais confirmados.
3. Rotas reais `/criar-site/` + `/criar-site/{cidade}`, sitemap, remoção do `noindex`, canonical definitivo.
4. Assets oficiais de logo (topo/rodapé) e imagens definitivas otimizadas.
5. Preço/escopo do avulso confirmados na fonte vigente antes de publicar qualquer valor (protótipo mantém "condições no briefing", prazo 15 dias conforme escopo).
6. Sem WhatsApp público; CTA sempre briefing/cadastro. Nenhuma promessa de posição ou vendas.

## Alternativas documentadas — nenhuma descartada
Feedback do Rike em 30/12/2026: as três pilotos v2 ficaram boas e 100% diferentes; ele não gosta de descartar possibilidades. **Nenhuma das três é descartada** — Curitiba jornal, São José dos Pinhais blueprint e São Paulo metrópole noturna ficam como acervo reutilizável para outras páginas ou campanhas. A escolha futura é por página/campanha, não exclusão. Registro completo (composição, tipografia, estrutura, interações, onde reaproveitar, mais as direções A aprovada/B/C arquivadas do R4 e a lição da v1 idêntica) em [alternativas-documentadas.md](alternativas-documentadas.md), nesta pasta.

## Plano de reformulação e expansão
Estratégia aprovada pelo Rike em 30/12/2026 — qualidade/relevância/utilidade acima de volume (20/dia ótimo, 2/dia ótimo), capitais + polos do interior em todos os estados, hierarquia estado → capital/polos → cidades → bairros estratégicos, cada página diferente de verdade. Plano completo (priorização, ondas Paraná → Sudeste/Sul → demais estados → cidades médias/bairros, anatomia de qualidade, diversidade criativa, cadência/checklist/papéis, medição e riscos) em [plano-reformulacao-expansao.md](plano-reformulacao-expansao.md), nesta pasta. É plano: não cria páginas nem publica; integração do Ponto.
