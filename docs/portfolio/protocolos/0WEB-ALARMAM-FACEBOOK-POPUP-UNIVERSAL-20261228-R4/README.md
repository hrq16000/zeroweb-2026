# 0WEB-ALARMAM-FACEBOOK-POPUP-UNIVERSAL-20261228-R4

## Retomada de 28/12/2026

Repositório hrq16000/zeroweb-2026. Base da inspeção `32d4593f3b55ec7c5715e4b48a98df9913c0296c`. Branch `fix/alarmam-facebook-e-popup-20261228`. Conferir a main atual antes de integrar. Página [ALARMAM](https://0web.com.br/portfolio/alarmam). As PRs #754, #756 e #757 já foram incorporadas. Preservar escudo, animações, régua, funil, GEO, widget, seis posts do Instagram, Google Maps, SEO, catálogo e sitemap. Nenhum número clicável ou envio de lead em teste.

**Registro da retomada.** A implementação e os resultados de validação são acompanhados no [PR #759](https://github.com/hrq16000/zeroweb-2026/pull/759).

## Decisão explícita do operador

Em TODOS os portfólios, o pop-up institucional da 0WEB deve abrir uma vez em cada entrada ou recarga, inclusive após fechamento na visita anterior. Fechado na leitura atual, só reabre por pedido no widget. Preservar os tempos configurados, as desativações autorizadas, o preview interno silencioso e a prioridade dos funis. Rolar ou chegar ao rodapé não fecha o pop-up. Não criar exceção da ALARMAM.

Reproduzido em produção em 390 e 1440 px. Apareceu após cerca de dez segundos, não reapareceu após fechar e recarregar no celular. O widget reabriu. No desktop, rolar até o rodapé ocultou a janela e voltar ao topo não a restaurou. O link com `?force_0web_popup_qa=1` funcionou nos dois tamanhos, mas não serve como teste da frequência real.

Corrigir em `src/components/site/PortfolioUpsellPopup.tsx`. A chave de sessão 0web:portfolio-upsell-shown:v3 e oncePerSession impedem a nova entrada. O callback de scroll usa setVisible(false) no rodapé. O funil suspende a janela sem restaurar quando firedRef já estava marcado. Distinguir suspensão de dispensa e rearmar a visita no retorno pelo histórico, inclusive BFCache. Manter uma única instância e não reiniciar por foco, rolagem ou renderização. Revisar configurações em src/config/portfolio-upsell.json, src/lib/portfolio-upsell-config.ts e src/lib/popup-config-remote.ts. Evitar que opção antiga do painel restaure a trava por sessão nos portfólios. Preservar outros canais. Atualizar AGENTS.md, docs/PORTFOLIO_0WEB_PLATFORM_LAYER_ADDENDUM.md e scripts/playwright-portfolio-popup.mjs, que hoje exige o comportamento inverso na recarga.

## Facebook da ALARMAM

[Perfil fornecido](https://www.facebook.com/alarmam24horas/). Conferência na página e nas fotos originais. O plugin público retornou cinco imagens. Os cinco nomes de arquivo coincidiram com as fotos da página. A sexta foi conferida individualmente. As duas de março são artes distintas. Usar os links reais abaixo nas seis fotos, sem trocar pelas do Instagram. Não confundir esta seleção datada com sincronização automática.

| Data local | Tema | Foto pública |
|---|---|---|
| 02/03/2026 14h16 | Serviços, fundo escuro | https://www.facebook.com/photo/?fbid=1213645034248795 |
| 02/03/2026 14h10 | Serviços, fundo claro | https://www.facebook.com/photo/?fbid=1213641500915815 |
| 23/02/2026 | Coberturas de estacionamentos | https://www.facebook.com/photo/?fbid=1207836004829698 |
| 12/02/2026 | Cercas e proteção perimetral | https://www.facebook.com/photo/?fbid=1198849982394967 |
| 09/02/2026 | CFTV pelo celular | https://www.facebook.com/photo/?fbid=1196305752649390 |
| 22/01/2026 | Toldos e coberturas | https://www.facebook.com/photo/?fbid=1181783930768239 |

Fotos originais preservadas na pasta deste protocolo em ordem de 1 a 6. Confirmar atualidade e direitos de uso antes da publicação. Não usar endereços temporários de CDN. Incluir perfil visível, links individuais, datas, procedência e imagens otimizadas no HTML. Usar src/config/portfolio-evidence/alarmam.json, src/components/alarmam/References.tsx, page.css e sameAs em src/routes/portfolio.alarmam.tsx. Incluir conferência no teste de evidências e documentar a verificação de outras redes públicas além do Instagram.

## Aceite e entrega

1. Inventário privado inicial de 131 registros gerado fora do Git. Repetir antes e depois na base atual. Não mudar contatos, mensagens, preços ou destinos. Única alteração universal autorizada nesta rodada é o comportamento do pop-up.
2. Testar sem parâmetro de QA em primeira entrada, fechar, aguardar e rolar, recarregar, sair e voltar, alternar clientes, aba oculta e retorno, widget e suspensão pelo funil. Validar uma única instância e ausência no preview interno. Cobrir ALARMAM e outros portfólios nativos e dinâmicos.
3. Verificar seis fotos e seis links do Facebook, seis do Instagram, avaliações e funil sem envio. Revisar 360, 390, 768 e 1440 px. Verificar typecheck, lint, testes, build, SSR, catálogo e sitemap. Registrar falhas com evidência.
4. GitHub primeiro. Continuar na branch, atualizar o PR, merge normal após validação e verificar o domínio efetivo após publicação. Sem banco, SQL, force push, alteração de DNS, Lovable Max ou mensagens pagas. Registrar SHA, links, testes e pendências. Não declarar publicado por merge ou prévia.
