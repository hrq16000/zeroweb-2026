# Moreira Auto Mecânica — ajuste de entrega do hero / LCP

Data: 30/11/2026  
Escopo: somente a imagem de abertura do portfólio. O original da ficha pública do Google permanece preservado.

## Evidência do CI

Workflow Lighthouse do PR #568, shard 1, SHA de merge `eba5409cb88a7fdf135fdf45a178c075917d1ab8`; artefatos LHR `lhr-1796019070995.json` e `lhr-1796019090734.json`:

- Performance: 0,85 e 0,88 (gate mínimo: 0,90).
- LCP: 2.326 ms e 1.839 ms.
- Render delay: 1.572 ms e 1.537 ms.
- Imagem LCP: `hero-1200.webp`, 1200×900, 332.294 bytes.
- Dimensão efetivamente exibida no trace desktop: aproximadamente 953×714.
- Lighthouse estimou 218.883 bytes de desperdício para o hero; a auditoria separa 196.916 bytes atribuídos à compressão e 53.919 bytes ao tamanho acima do slot. As estimativas se sobrepõem e não devem ser somadas.

O request já tinha `loading=eager`, `fetchpriority=high` e era descoberto no HTML inicial. Portanto, não foi alterada a prioridade de carregamento nem a lógica de descoberta.

## Mudança proposta

- Gerar `hero-960.webp` a partir do mesmo original, com 960 px de largura, WebP quality 84.
- Servir 960×720, mantendo a proporção 4:3 e o slot desktop observado.
- Preservar `priority`, alt, composição, crop CSS, conteúdo, motion, CTA/funil e atribuição.
- Manter o original e as demais fotos sem alteração.
- Permitir qualidade por alvo no gerador, mantendo o padrão quality 92 para os demais assets.

## Critério de aceite

O ganho ainda não está confirmado. A PR precisa demonstrar no CI:

1. Lighthouse performance ≥ 0,90 no portfólio Moreira.
2. LCP menor que a medição anterior, sem deslocar o problema para outra fase.
3. Integridade do asset gerado, dimensões 960×720 e tamanho inferior ao original.
4. QA visual preservando a foto, composição, crop e contraste.

Não alterar baselines visuais nem afrouxar budgets. Não publicar separadamente; a mudança só segue com os gates oficiais.