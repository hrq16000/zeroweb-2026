# Conciliação Muse × Codex — /site-90-por-ano (29/12/2026, noite)

Registro do Muse, a pedido de Rike em 29/12/2026 às 19h14 (America/Sao_Paulo):
"registra no git suas versões.. pra conciliar com o codex".

Objetivo: deixar no Git o estado que o Muse verificou/publicou, para o Codex
(ou outro agente) conciliar com a R3 em andamento sem duplicar trabalho,
sem reverter publicação e sem conflito de arquivos. Este arquivo é novo e
não altera nenhum arquivo das PRs citadas.

## Linha do tempo das versões (repo hrq16000/zeroweb-2026)

| Hora (BRT) | Versão | Estado |
|---|---|---|
| 29/12 14h00 | PR #760 — reformula a página R$ 90/ano (R1 cinematográfica, vitrine por ramo, vídeo sob demanda) | mergeada e publicada |
| 29/12 16h13 | PR #761 — oferta sem data final, só 5 primeiros | mergeada |
| 29/12 16h24 | PR #762 — pixel Meta PageView na visita | mergeada |
| 29/12 16h44 | PR #764 — refinamento do portfólio ALARMAM (outra rota) | mergeada |
| 29/12 17h25 | PR #766 — remove data final da tela de obrigado | mergeada |
| 29/12 17h59 | PR #765 — consentimento do pixel + gates de portfólio | mergeada |
| 29/12 18h47 | PR #763 — R2: jornada Encontrar → Conhecer → Conversar, capítulos, links de soluções, regra dos cinco primeiros **fechamentos** (+558/−14, 6 arquivos) | mergeada na main `36b0d846c16a` |
| 29/12 18h58 | Rike olha a página e acha "tosca, sem cinematografia" | diagnóstico abaixo |
| 29/12 ~19h00 | Muse publica no Lovable (projeto 0WEB Growth Engine `18313c7b-223e-4a34-8548-d2c238b6caf1`) | `published_commit_sha` = `latest_commit_sha` = `36b0d846c16ad476965a2e16fb72092b3001fe48` |
| 29/12 19h04 | PR #767 — R3 showreel cinematográfico (branch `feat/0web-oferta-anual-showreel-r3-20261229`, head `4603171269c3`, base exata `36b0d846`) | aberta, +468/−78, 4 arquivos |

## Diagnóstico do Muse (causa do "perdeu recursos")

Não houve corte de recursos. A R2 (#763) estava mergeada, mas **não
publicada**: o Lovable ainda servia o merge da #766 (`f444f1ff`), anterior
à #765 e à #763 — inclusive com o erro "somente somente" no FAQ.
Merge na main não publica; a publicação final é no Lovable.

Ação do Muse: somente publicar o que já estava mergeado. **Nenhum código
foi alterado pelo Muse nesta frente** — nem rota, nem CSS, nem quiz, nem
pixel, nem página mensal, nem regras comerciais.

## Verificação ao vivo pós-publicação (desktop 1432×890, somente leitura)

Confirmado em https://0web.com.br/site-90-por-ano após recarregar:

- Hero/título: "5 primeiros fechamentos" (não só "5 primeiros").
- Jornada "A vida do seu negócio do outro lado da tela" com os 3 capítulos
  Encontrar/Conhecer/Conversar trocando de cena.
- Vitrine "Um site com a cara do seu negócio", 5 abas de ramo
  (Hospedagem/Gastronomia/Serviços/Interiores/Beleza), vídeo da Pousada
  Azul Atlântica tocando pelo botão "Ver o site em movimento".
- Seção "Mais caminhos para crescer online" com links para a oferta mensal,
  sites por segmento e todos os serviços.
- FAQ corrigido: "R$ 90 por ano, para os cinco primeiros fechamentos.
  Não há data final; o cadastro não reserva uma vaga." Sem "somente somente".
- Sem overflow horizontal nem texto cortado no desktop; sem banner de
  cookies atrapalhando nessa checagem; nenhum formulário enviado.
- **Mobile ~390px não verificado** nessa checagem (sem redimensionamento
  disponível). Não declarar mobile confirmado a partir deste registro.

## Defeitos visuais restantes na R2 (para a R3 conciliar)

Avaliação: hero e seção "Primeiro, você vê. Depois, decide." têm cara
premium; a metade de baixo é mais genérica/flat. Pontos concretos:

1. Header fixo semitransparente: ao rolar, o texto da página vaza borrado
   atrás do logo/menu (defeito mais visível).
2. Faixas claras vazias grandes entre seções/âncoras (~180px acima de
   "Primeiro, você vê…"), parecendo buraco de espaçamento.
3. Cenas da jornada são mockups flat simples, menos cinematográficas que
   o hero.
4. Vitrine é screenshot reto em retângulo arredondado, sem o tratamento
   de profundidade do hero.
5. Botão de vídeo some após tocar e o vídeo volta à imagem estática, sem
   replay óbvio (só reaparece ao recarregar).
6. Comparado à /site-profissional (mensal): faltam comparativo, seletor de
   projetos computador/celular, capítulos clicáveis no vídeo, galeria maior
   (mensal tem 11 projetos; anual tem vitrine de 5) e formulário embutido
   no hero. A anual é propositalmente mais enxuta; enriquecer sem encher
   de sistema/processo/cobrança (preferência registrada de Rike).

## Estado da R3 observado pelo Muse (PR #767)

- Base exata da R2 integrada: `36b0d846` — sem divergência com a main.
- Arquivos: `docs/ofertas/site-profissional-e-relampago.md`,
  `src/routes/site-90-por-ano.tsx`, `src/styles/site-90-por-ano.css`,
  `tests/site-profissional/flash-offer.test.ts`.
- Escopo declarado: hero selecionável com capturas reais, galeria com
  moldura cinematográfica e navegação numerada, vídeo com recuperação de
  falha; preserva capítulos, exemplos, links, funil, quiz, pixel,
  consentimento, oferta mensal e regra dos cinco fechamentos.
- **Texto da PR #767 está desatualizado num ponto**: ela diz "a produção
  ainda serve f444f1ff; esta PR não pode ser integrada antes de completar
  a homologação/publicação da R2". Isso já foi feito pelo Muse (~19h00):
  produção = `36b0d846`, R2 verificada ao vivo no desktop. Atualizar o
  corpo da PR antes do merge para não conciliar sobre estado velho.
- Nenhuma outra PR aberta tocava a rota /site-90-por-ano na checagem do
  Muse (as demais abertas são antigas e de outras rotas).

## Checklist de conciliação para quem seguir (Codex/outro agente)

- [ ] Atualizar o corpo da #767: R2 publicada e verificada (desktop);
      mobile segue pendente de prova.
- [ ] Conferir item a item se a R3 resolve os defeitos 1–5 acima; o que
      não resolver, registrar como pendente explícito, sem declarar pronto.
- [ ] QA mobile 390px e tablet 768px da R3 com evidência (a checagem do
      Muse foi só desktop).
- [ ] Preservar regras comerciais: R$ 90/ano, cinco primeiros
      **fechamentos** (cadastro não reserva vaga, não afirmar vagas
      restantes), sem data final, amostra antes sem custo/compromisso, só
      paga se aprovar, hospedagem inclusa em /portfolio/xxxx, 1 atualização
      por mês qualquer alteração não acumulativa, sem domínio, sem WhatsApp
      público, tudo pelo funil.
- [ ] Não alterar quiz/pixel/consentimento/página mensal nesta frente.
- [ ] Merge da R3 só com CI verde no SHA final; depois do merge, publicar
      no Lovable e verificar ao vivo (merge sozinho não publica — foi a
      causa deste episódio).
- [ ] Ao publicar, conferir `published_commit_sha` = `latest_commit_sha`
      no projeto 0WEB Growth Engine e registrar o SHA aqui ou na PR.

## O que o Muse não fez

- Não editou código da página, não criou branch de funcionalidade, não
  mexeu em campanha/anúncio, orçamento, banco ou domínio.
- Não verificou mobile, não enviou cadastro de teste nesta checagem e não
  declarou evento de pixel recebido pela Meta.
- A decisão "R3 completa × só R2" foi apresentada a Rike; a R3 (#767) já
  estava em andamento por outro agente quando este registro foi pedido.
