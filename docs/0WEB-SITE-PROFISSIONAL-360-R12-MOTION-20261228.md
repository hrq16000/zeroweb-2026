# 0WEB Site Profissional — R12 Movimento Editorial

**Protocolo:** 0WEB-SITE-PROFISSIONAL-360-R12-MOTION-20261228

Henrique solicitou em 28/12 às 00h20 mais vida, animações e efeitos mesmo simples na página da campanha. Este refinamento é incremental, sem substituir estrutura, oferta, galeria, SEO, funil, UTMs e portal R10. Base: candidato R10 c44724cf58c891b9a2690a2ce9caa112a2fc9713; não publicar antes de R10 homologada.

## Direção

- Abertura: reflexo de vidro finito, órbita luminosa e indicador de projeto em atividade; imagens sempre visíveis.
- Scroll: perspectiva independente de celular e desktop, luz de profundidade e linha discreta de leitura, vinculadas expressamente à rolagem da raiz.
- Galeria e processo: entrada sutil da tela, profundidade de janelas e do estúdio, sem alterar posição do texto ou a interação dos cards.
- CTAs: microfeedback apenas por interação, foco e toque. Sem animação involuntária no formulário, sem autoplay, sem bibliotecas ou novas imagens/vídeos.
- Prefers-reduced-motion: desativar os efeitos R12. Fallback estático onde scroll-driven animations não são suportadas.

## Gates

Renderização 320/390/768/1440, movimento normal e reduzido, matriz real antes/depois rolagem, galeria 11 projetos e vídeo somente sob clique, CTA na primeira dobra, sem overflow, violações graves, erros JS, lead POST ou alteração da oferta. Lighthouse móvel em três medições comparado à base; CI e pós-main, Lovable SHA correto e dominio oficial antes de concluir.

## Evidência local (28/12, 00h32 BRT)

- 43 testes / 363 asserções; build + postbuild (694 arquivos) e auditoria de privacidade aprovados.
- 8/8 jornadas em 320/390/768/1440 px, com e sem movimento reduzido. Matrizes de transformação do celular, desktop e órbita mudam ao rolar 320 px; no modo reduzido permanecem iguais. Linha de progresso acompanha a rolagem, reflexo finito. CTA primeira dobra (564/578/661/821 px), 11 cards, quatro cenas, vídeo carregado só após play, funil sintético até CTA final, nenhum POST de lead, zero overflow, erros JS ou violações axe graves/críticas.
- Lighthouse móvel DevTools, 3 amostras cada na mesma infraestrutura: base R10 perf 81/79/86 (mediana 81), LCP 1948/1950/1954 ms (mediana 1950), TBT 617/752/414 ms; candidato R12 perf 87/81/87 (mediana 87), LCP 1898/1967/2033 ms (mediana 1967), TBT 420/600/383 ms. SEO/acessibilidade 100 em todas, CLS 0,040. Comparação local mostra LCP abaixo de 2,5 s sem deterioração material; pontuação móvel ainda abaixo do alvo 90. A variação de TBT não constitui atribuição causal de ganho ao CSS.
- Branch isolada do R10; abrir PR somente após R10 publicada. Não declarar esta revisão publicada até CI, pós-main e domínio verificados.
