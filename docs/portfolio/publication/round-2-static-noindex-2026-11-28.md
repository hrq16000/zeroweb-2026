# 0WEB — Rodada 2: páginas estáticas em revisão comercial
Data: 2026-11-28
Repositório: hrq16000/zeroweb-2026

## Regra aplicada
As seis páginas permanecem como apresentações estáticas, acessíveis tecnicamente, com `noindex` e sem submissão de formulário, pedido ou reserva. Os registros comerciais continuam em Draft. Nenhuma informação não confirmada foi promovida a contato, preço, cardápio ou disponibilidade.

| Projeto | Correção pública | Evidência / dependência remanescente |
|---|---|---|
| Infinito Spa | Formulário em espanhol removido; apresentação estática | Migration/código de `lead_submissions` existem; persistência Production não confirmada. Handoff WhatsApp respondeu HTTP 503. Revisão de Roze pendente. |
| Espaço Marli Nails | Jotform demonstrativo removido; manicure/pedicure em cartões informativos | Jotform `263257363729062`: 1 submissão sintética, sem entrega à profissional. Sem WhatsApp validado ou fotos reais autorizadas. |
| BPL Locações | Quiz removido; apresentação estática baseada no panfleto | Pesquisa pública não encontrou fonte independente verificável para a empresa. Canais, vínculo, fotos e condições aguardam confirmação. |
| Toop Assados | Simulador/formulário e preços/cardápio removidos | Jotform `263260727590056`: 1 submissão sintética. Repositório contém apenas ilustração editorial, sem fotografias reais do estabelecimento. |
| Panificadora Doce Coração | Jotform removido; CTA direciona à localização | Jotform `263264367955065`: 1 submissão sintética; recebe na 0WEB, não encaminha à padaria. |
| Salgados da Fran | Quiz removido; CTAs passam a navegação estática | Sem cardápio, preço ou canal oficial de pedidos confirmado; sem WhatsApp público. QA visual anterior preservado como referência, sujeito a reexecução após esta alteração. |

## Publicação e indexação
- Os seis slugs permanecem `status=draft` e `indexable=false` no catálogo.
- `live=true` representa apenas rota técnica acessível, não aprovação comercial.
- As seis páginas não devem aparecer no sitemap enquanto Draft/noindex.
- Os formulários externos e seus registros históricos foram preservados; apenas a apresentação pública foi removida.
- QA 390/768/1440 deve ser concluído nos workflows automáticos antes do merge e do deploy consolidado.

## Continuidade F2 — 03/12/2026 (0WEB-GROWTH-F2-PORTFOLIOS-20261202)
- #569 permanece a PR única; #557 já integrada (00acdd6d), persistência e destino não homologados; preservar código do formulário e histórico, com entrada pública estática em espanhol. #573 não incorporada.
- Corrigir os três erros de tipos (CalendarDays, composição Doce Coração, API de modo Toop) e o acesso ao quiz pela narrativa compartilhada. Opt-in staticPresentation somente nos seis overrides: CTA de contato flutuante e narrativa de conversão ficam desativados; popup institucional, compartilhamento, crédito e retorno ao topo permanecem independentes.
- Atualizar gates de funil para verificar explicitamente demonstração sem captação e draft/noindex, em vez de exigir presença de formulário inoperante. Teste 390/768/1440 de navegação, imagens, overflow, ausência de captura/redirect. Os testes dos funis ativos não são relaxados. Sem env, banco ou envio de dados nas rotas estáticas.
- Sem catálogo, sitemap, política canonical, Home, PWE, Relopar, DNS nem alterações do motor #573. Configurações e testes compartilhados somente no delta indispensável à supressão de captação dos seis. CI/publicação ainda precisam de evidência do novo SHA.

- CI do SHA 1e51c133: 200 jornadas dry-run ativas e 15/18 demonstrações passaram. Doce Coração falhou exclusivamente na decodificação de uma imagem em 390/768/1440; SVGs versionados foram conferidos e os três usos repetidos da pequena marca deixaram de adiar o carregamento. QA específico agora exige carregamento e decode das quatro imagens depois de navegar pelos CTAs, sem substituir baselines.
- Reconciliação com main f554a713 (F3/JK): preservar os novos registros e caminhos de QA de outros projetos, aplicar somente as seis entradas e manter bloqueios de persistência legados de Infinito; teste atualizado para o fallback público vigente. Nenhuma alteração em JK, Relopar ou catálogo.
- O gate de LCP proíbe marcar logotipos repetidos como eager. Mantido carregamento lazy da composição; ambos os QA aguardam `complete && naturalWidth > 0` (timeout 10s) e decode real após scroll, sem sucesso sintético. Imagem hero mantém prioridade única.


## Atualização editorial F1 — 03/12/2026
A decisão posterior do operador autoriza descoberta pública de todos os portfólios canônicos, inclusive estas seis apresentações. A política de noindex e exclusão do sitemap registrada neste histórico foi substituída por `live:true`, `indexable:true`, robots `index,follow` e sitemap. O status comercial Draft e a implementação estática sem captação, pedidos ou reservas permanecem íntegros. Esta autorização não implica aprovação comercial nem indexação efetiva pelo Google.
