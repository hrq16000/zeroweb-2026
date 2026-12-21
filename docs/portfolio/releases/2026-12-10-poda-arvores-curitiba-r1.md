# Poda & Lenha — registro de release R1

**Data:** 10/12/2026  
**Slug:** `poda-arvores-curitiba`  
**Tipo:** demonstração editorial independente, pública e indexável  
**Estado comercial:** `draft`  
**Estado de catálogo:** `live=true`, `indexable=true`

## Resultado publicado

- URL: https://0web.com.br/portfolio/poda-arvores-curitiba
- Catálogo: https://0web.com.br/portfolio
- PR: [#612](https://github.com/hrq16000/zeroweb-2026/pull/612)
- Merge commit: `449ddb4d2cfa7a90ac2910e267a0e0d21e4ac672`
- Deployment: `dpl_2kStuwZtjp3R9zWQfqT5FaRJY38R`
- Vercel: `READY`, target `production`; aliases `0web.com.br` e `www.0web.com.br`.

A página e sua entrada na vitrine foram abertas diretamente no domínio. O card identifica o projeto como demonstração 0WEB e informa que o local apresentado é o local do anúncio, não endereço comercial confirmado. A demonstração não deve ser apresentada como site oficial do prestador.

## Funcionalidade entregue

- Duas jornadas distintas: poda de árvores e lenha de eucalipto.
- Catálogo ilustrativo das três finalidades anunciadas para a lenha: lareira, fogão e churrasqueira.
- Pop-up/modal de consulta com campos enumerados e condicionais.
- Revisão da seleção, edição e retorno antes do handoff.
- Widget lateral e CTA flutuante contextual, sem duplicar o modal.
- Progresso de leitura, revelação/hover e movimento reduzido conforme `prefers-reduced-motion`.
- Avisos visíveis de demonstração independente e de mídia gerada por IA.
- FAQ de segurança e orientação para consultar as regras municipais antes de intervenções em árvores.

## Contato e privacidade

- Destino versionado: `5541998145163`, número comercial das placas confirmado pelo operador.
- Variante: `funnelVariant=assisted_contact`.
- Endpoint: `/r/whatsapp/portfolio-poda-arvores-curitiba`.
- O servidor aceita somente opções enumeradas, monta a mensagem e responde com redirecionamento para `wa.me`.
- A pessoa revisa a seleção e clica em “Abrir WhatsApp”; o aplicativo exige confirmação do próprio usuário.
- Não há persistência central de lead/consulta, banco, secret, vault ou envio automático.
- QA não enviou mensagem real. Não afirmar lead salvo, mensagem entregue, agendamento ou atendimento concluído.

## Evidências de validação

| Controle | Evidência | Resultado |
|---|---|---|
| QA focal Poda & Lenha | [Run 48624546286](https://github.com/hrq16000/zeroweb-2026/actions/runs/48624546286), artifact 16444172298 | PASS — desktop, mobile e tablet |
| Build | [Run 48624546318](https://github.com/hrq16000/zeroweb-2026/actions/runs/48624546318) | PASS |
| E2E hidratação | [Run 48624546173](https://github.com/hrq16000/zeroweb-2026/actions/runs/48624546173) | PASS |
| New Portfolio Publication Gate | [Run 48624546253](https://github.com/hrq16000/zeroweb-2026/actions/runs/48624546253) | PASS |
| Lighthouse CI | [Run 48624546203](https://github.com/hrq16000/zeroweb-2026/actions/runs/48624546203) | PASS — 4/4 shards |

### Lighthouse individual

[Relatório Poda & Lenha](https://storage.googleapis.com/lighthouse-infrastructure.appspot.com/reports/1796931023619-50770.report.html)

- Performance: **0.92**
- Accessibility: **1.00**
- Best Practices: **1.00**
- SEO: **1.00**
- LCP: aproximadamente **1.53 s**
- CLS: **0**
- TBT: **0**
- Oportunidade não bloqueante: `uses-responsive-images` em cinco imagens ilustrativas (`poda.webp`, `lenha.webp`, `churrasqueira.webp`, `fogao.webp`, `lareira.webp`).

## O que não está concluído

### Readiness específico do projeto

O [workflow portfolio-gates, run 48624546107](https://github.com/hrq16000/zeroweb-2026/actions/runs/48624546107), terminou FAIL. Isso não contradiz os testes focais acima; são controles diferentes.

1. **Quality matrix ausente:** criar `docs/portfolio/quality-matrix/poda-arvores-curitiba.json` e avaliar dimensões com base em evidência. Não preencher lacunas com PASS presumido.
2. **Falso-negativo do gate de contato:** `scripts/check-portfolio-landing-quality.mjs` ainda não reconhece `assisted_contact` em `evaluatePolicyGates`. O readiness evaluator já reconhece a variante; a política de qualidade ainda reprova `CONTACT_FUNNEL_GATE`. Alinhar os dois avaliadores sem enfraquecer o gate.
3. **Pesquisa de entidade:** `publicContactSearch` e `officialWebsite` estão sem pesquisa comprovada; `lastResearchAt` ausente; resolução formal da entidade e registry de evidências incompletos.
4. **QA de busca:** `searchQa` ainda não contém as consultas mínimas e resultados verificáveis.
5. **Gates de site individual:** entidade, SEO local, riqueza de mídia e grafo de descoberta permanecem `in_progress`; indexabilidade permanece `not_started`. A rota tem canonical/robots e está na vitrine, mas o gate formal de sitemap/indexabilidade ainda precisa de evidência.
6. **Informações dependentes do prestador:** nome formal, cobertura, preços, horários, condições de retirada/entrega e fotos reais de serviços continuam pendentes. Não inventar.
7. **Capa:** permanece editorial/demo; não foi apresentada como logo oficial ou prova de trabalho.

O manifesto mantém `stage=design` e `lifecycle.publish=not_started` para o ciclo comercial completo. A demonstração pública é uma exceção editorial autorizada; não equivale a aprovação comercial ou ao estado READY/PUBLISH do site oficial.

### Pendências globais independentes

- **Acessibilidade da Home:** `audit:a11y` detectou três ocorrências serious de contraste em `.ha-rail-track > span:nth-child(1)`, `nth-child(3)` e `nth-child(5)`. O audit global falhou.
- **Panificadora Doce Coração:** [QA run 48624546240](https://github.com/hrq16000/zeroweb-2026/actions/runs/48624546240) reprovou a baseline tablet com **21.38%** de pixels alterados, acima do limite de **2%**. Não substituir a baseline sem analisar e aprovar a diferença.

## Próxima execução

Issue de acompanhamento: [#618 — gates residuais da Poda & Lenha e regressões globais](https://github.com/hrq16000/zeroweb-2026/issues/618).

Critérios:
- corrigir o reconhecimento de `ASSISTED_CONTACT` no quality gate;
- criar a quality matrix com avaliações honestas;
- concluir pesquisa/ledger/QA de busca e os gates individuais com evidência;
- corrigir o contraste da Home;
- investigar a diferença tablet de Doce Coração sem alterar baseline antecipadamente;
- opcionalmente otimizar as cinco imagens responsivas;
- reexecutar os gates com os thresholds atuais.

**Conclusão:** R1 está publicada como demonstração pública, o fluxo de consulta foi testado e o Lighthouse individual passou. O ciclo comercial/readiness integral e duas pendências globais independentes continuam abertos.


## R2 — reconciliação e readiness (11/12/2026)

Código `0WEB-CHAT-20261211-PODA-READINESS-R2`. MAIN `bea240b6` incorporada por merge `c5c3a780`; dois commits anteriores preservados. Gate `ASSISTED_CONTACT` restrito à Poda no commit `211305e3`: oito cenários executados diretamente contra a função (válido + sete negativos), 8/8 aprovados. Testes Bun versionados, execução oficial ainda não confirmada. Handler e testes históricos intactos; sem WhatsApp real.

Matriz v4 criada, technicalPass/editorialPass não presumidos. Pesquisa pública feita: nenhuma identidade formal/site oficial verificável encontrado; placas continuam como fonte do canal. Guia oficial municipal: https://servicos.curitiba.pr.gov.br/titulo/577. Catálogo público reconfirmado. Sete consultas de busca executadas via algoritmo versionado em 64 entradas estáticas live, todas rank 1; resultados e escopo no manifesto. URLs públicas filtradas, landing direta, sitemap e robots não acessíveis pela ferramenta web; não afirmar ranking completo ou indexação Google. Gate de indexabilidade avançou para in_progress, não complete. Motion/floating nativos não correspondem aos matchers genéricos de autonomia; registrar para validação focal sem relaxar padrão global. Mantidos stage=design, publish=not_started, draft comercial, live/indexable editoriais. Sem alteração de UI, Home ou Doce Coração; sem merge/publicação. Srcset segue melhoria não bloqueante.
