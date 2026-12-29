# Adendo — Camada Institucional 0WEB obrigatória em `/portfolio/:slug`

Este adendo SOMA ao padrão existente. Não substitui Blueprint, Visual
Enrichment, Motion Addendum, Quality Matrix, Lifecycle ou Boundaries.

## 1. Princípio

Toda página pública em `/portfolio/:slug` é simultaneamente:

a) uma experiência digital exclusiva do cliente; e
b) uma página hospedada e apresentada dentro da plataforma 0WEB.

Identidade, conteúdo, motion, funil e composição pertencem ao cliente.
A presença institucional da 0WEB é **camada da plataforma**, não parte do
projeto do cliente.

## 2. Popup institucional obrigatório

Toda landing pública e publicada em `/portfolio/:slug` DEVE apresentar por padrão (salvo desativação autorizada Master/Ouro) o
componente institucional oficial (`PortfolioUpsellPopup`, experiência
"Gostou desta página?"), independentemente de: legado ou Blueprint, segmento,
identidade visual, tipo de funil, número de seções, motion profile, footer
próprio ou estrutura autoral.

## 3. Proibição de montagem manual por projeto

O popup NÃO pode depender de `afterContent` nem de import em
`MoreiraAutoMecanicaPage.tsx`, `JklDecorPage.tsx`, `CarecasInfotecPage.tsx`
ou qualquer landing individual.

Implementação canônica única: `src/components/portfolio/PortfolioStandardShell.tsx`.

```text
landing do cliente → camada da plataforma 0WEB → popup institucional
```

`validate-portfolio-boundaries` rejeita montagem manual em landings.

## 4. Separação de responsabilidades

`PortfolioHostCredit` e `PortfolioUpsellPopup` pertencem à
`PLATFORM_LAYER_0WEB`. A identidade do cliente não pode removê-los, o
Blueprint não os declara, projeto autoral não os importa e mudança de
estrutura da landing não pode fazê-los desaparecer. Exceção exige decisão
explícita e documentada — nunca ausência de import.

## 5. Comportamento visual

O popup permanece visualmente da 0WEB, não do cliente, preservando autoria
institucional. Não pode encobrir: CTA principal do cliente, funil aberto,
conteúdo legal, referência da cidade, `PortfolioHostCredit`, navegação
crítica ou outro elemento fixo.

## 6. Frequência e QA determinístico — decisão de 11/12/2026

- Widget institucional fixo, independente do atendimento do cliente, permite reabrir popup a qualquer momento.
- Popup abre automaticamente e permanece até fechamento manual; não fecha por timer, scroll ou rodapé. Cada entrada, recarga ou retorno pelo histórico inicia nova leitura e permite exatamente uma abertura automática. Fechar impede novas aberturas automáticas só nessa leitura. Mudar de aba, rolar ou atualizar a configuração não inicia outra leitura. A trava de sessão de outros canais não se aplica aos portfólios. Ao suspender por diálogo/funil, restaurar o estado anterior ao fechar.
- Master e titular Ouro podem desativar widget/popup por configuração explícita, autorizada no servidor e isolada por cliente. Default ligado em todos os planos. Copiar, compartilhar e crédito continuam universais.
- Preview privado pode ter controle específico; URL pública canônica não deve perder recursos por query arbitrária.
- QA deve observar comportamento normal, não apenas gatilho acelerado; validar fechamento manual, reabertura, scroll e suspensão/restauração. Cota de sessão não pode impedir reabertura. Implementação ajustada na PR #759 (protocolo `0WEB-ALARMAM-FACEBOOK-POPUP-UNIVERSAL-20261228-R4`, mergeada em 29/12/2026). Verificação em produção desktop (1438px, 29/12/2026): pop-up aparece após alguns segundos, fechar e recarregar reabre uma vez por leitura, não some no rodapé, widget lateral reabre e portfólio de controle também exibe. Verificação mobile (~360px) pendente; merge na `main` não é publicação — a publicação final é feita no Lovable e só depois dela a verificação final em produção vale.

## 7. Gate obrigatório — `PLATFORM_0WEB_LAYER`

Estados mínimos: `HOST_CREDIT_MOUNTED`, `UPSELL_POPUP_MOUNTED`,
`UPSELL_POPUP_TRIGGERABLE`, `UPSELL_POPUP_VISIBLE_IN_RUNTIME_QA`,
`UPSELL_POPUP_DISMISSIBLE`, `NO_CLIENT_FUNNEL_COLLISION`,
`NO_FOOTER_COLLISION`, `NO_MOBILE_OVERFLOW`.

Projeto publicado não recebe PASS com qualquer item obrigatório ausente.

## 8. Runtime, não somente código

Import ou JSX não constitui PASS. O gate observa em navegador, em mobile
(390px) e desktop (1440px):

```text
MOUNTED → TRIGGERED → VISIBLE → DISMISSIBLE
```

Componente no DOM que nunca pode aparecer = FAIL.

Comando: `bun run check:portfolio-platform-layer [rota...] [--enforce]`
(`scripts/check-portfolio-platform-layer.mjs`).

## 9. Escopo

Aplica-se a todos os `/portfolio/:slug`, inclusive existentes. O catálogo
`/portfolio` é página da própria 0WEB: exibe o popup institucional, mas o
host credit não é exigido. Não se aplica a `/servicos`, páginas
institucionais ou `/lab/*`. `/lab/motion-pilot` permanece fora do catálogo e
não serve como evidência de presença do popup comercial.

### Exceção editorial explícita (canonical fora de /portfolio/:slug)

A apresentação Letícia Reiche mantém a URL já autorizada
`/portfolio-preview/leticia-reiche`: ver
`docs/portfolio/drafts/leticia-reiche-manifest.json`, publicação editorial
indexável de 03/12 sem contato, formulário, coleta ou associação oficial.
Seu gate verifica HTTP 200 e canonical, ausência de pop-up e canais de
captação inclusive nas variantes de preview; não cria duplicata em
`/portfolio/leticia-reiche`. Não é exceção geral para outros portfólios.

Vidraçaria Califórnia é uma rota pública `/portfolio/vidracaria-california`;
a camada padrão da 0WEB se aplica, mas o simulador segue local, sem
contato comercial do cliente nem envio de dados à loja. A casca universal
não ativa botão de contato, narrativa de conversão ou malha SEO da loja.

## 10. Migração

Correção primeiro na infraestrutura compartilhada; depois remoção dos
imports manuais redundantes. Sem alteração visual, estrutural, de funil, de
conteúdo, de identidade ou de URL durante a migração.

**Resultado esperado:** 100% das páginas publicadas em `/portfolio/:slug`
recebem automaticamente a camada institucional 0WEB, sem depender da
implementação individual de cada landing.
