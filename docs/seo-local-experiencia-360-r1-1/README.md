# 0WEB SEO Local — Experiência 360 · R1.1

**Protocolo:** `0WEB-SEO-LOCAL-EXPERIENCIA-360-20261230-R1.1-MUSE`  
**Data:** 30/12/2026  
**Estado:** documentação e protótipo independente, registrados **direto no Git** (`hrq16000/zeroweb-2026`, pasta `docs/seo-local-experiencia-360-r1-1/`) por autorização do Rike em 30/12/2026 — é lá que o Ponto acompanha. Nenhum código de produção, preço, regra comercial ou funil foi alterado. Integração e conciliação com o motor EncontreUm são do Ponto. **Padrão de URL decidido pelo Rike (30/12/2026): cidade primeiro — `/{cidade}/criacao-de-sites`** (ex.: `https://0web.com.br/recife/criacao-de-sites`, já no ar). São **duas páginas diferentes por cidade, e as duas ficam nos padrões que já existem** — `/{cidade}/criacao-de-sites` (geral) e `/criacao-de-site-institucional/{cidade}` (institucional): não apagar, não migrar, não redirecionar um para o outro. Um cadastro único da cidade no motor alimenta os dois lados; expandir é, na medida do possível, só alimentar com cidades novas (ver `01-...` seção 3 e `04-handoff-ponto-encontreum.md`). **Limite do espectro institucional (Rike, 30/12/2026):** `/criacao-de-site-institucional/{cidade}` **não recebe cidades novas do interior** — só capitais e cidades próximas às capitais (região metropolitana e entorno imediato). Polo do interior (Londrina, Maringá, Cascavel, Foz do Iguaçu etc.) entra somente em `/{cidade}/criacao-de-sites`. O cadastro único da cidade alimenta os dois lados apenas onde a cidade é elegível aos dois; para cidade do interior, alimenta só o espectro geral. **Regra final de alimentação (Rike, 30/12/2026): o único espectro alimentado para sempre é `/{cidade}/criacao-de-sites`** — é nele que entram cidades, bairros e segmentos novos, continuamente. O institucional existente fica preservado como está (no máximo capitais e cidades próximas às capitais), sem expansão contínua e sem cidades novas do interior.

## Decisão que origina esta revisão

Os três pilotos estão **aprovados** — Curitiba (jornal/mapa de bairros), São José dos Pinhais (blueprint/ficha técnica) e São Paulo (metrópole noturna) — e essa aprovação **não limita a biblioteca a três layouts**. Eles são as três primeiras famílias de uma biblioteca autoral aberta: cada cidade, bairro e segmento ganha personalidade própria, e famílias novas entram sempre que o contexto pedir.

## Entregáveis desta pasta

| Arquivo | O que é |
|---|---|
| `01-estrategia-malha-nacional.md` | Estratégia da malha nacional cidade × bairro × segmento × oferta: arquitetura de URLs, intenções, conteúdo, SEO técnico, dados estruturados, links internos, elegibilidade e medição. |
| `02-matriz-familias-visuais-e-intencao.md` | Matriz escalável: 12 famílias visuais iniciais (3 aprovadas + 9 novas), famílias de intenção, critérios de escolha, exemplos de composições diferentes (Campinas e outros) e regra anti-repetição. |
| `03-checklist-homologacao.md` | Checklist de homologação por página e por lote — bloqueante, não decorativo. |
| `04-handoff-ponto-encontreum.md` | Handoff para o Ponto: o que integrar, contratos de dados sugeridos com o motor EncontreUm, ordem de conciliação e limites. |
| `matriz-familias.csv` | A matriz em formato tabular, para o Ponto importar/registrar no motor. |
| `registro-pagina.schema.json` | Schema do registro de cada página (metadados que o motor deve guardar para garantir diversidade e elegibilidade). |
| `prototipo-biblioteca.html` | Protótipo navegável e independente da biblioteca de famílias (quadro visual com exemplos de composições distintas). `noindex`, sem ligação com produção. |
| `05-primeira-onda-parana.md` | Primeira onda desenhada página a página para o Ponto executar: polos dos extremos, litoral e RM de Curitiba (13 páginas novas + migração dos pilotos), com família, H1, contexto a verificar, bairros, segmentos, FAQ e links de cada uma. Registra as famílias novas F13 (Porto) e F14 (Vai-e-vem metropolitano). |
| `registros-primeira-onda.csv` | Fila da primeira onda em formato de registro (slug, intenção, família, lote, estado `rascunho`, `indexavel: false`). |
| `06-pedido-avaliacao-ponto.md` | Pedido registrado ao Ponto para avaliar o próximo passo de integração — **aguardando avaliação** (30/12/2026). |

Como nada desta frente tinha sido passado ao Ponto, o pacote inclui também a base R1 em `pilotos-r1/`: `plano-reformulacao-expansao.md` (priorização e ondas), `alternativas-documentadas.md` (acervo dos pilotos e das direções A/B/C), `nota-experiencia-seo-acessibilidade.md` e os três pilotos aprovados navegáveis (`curitiba.html`, `sao-jose-dos-pinhais.html`, `sao-paulo.html` — protótipos `noindex`, não publicados). Esses documentos continuam valendo e não são substituídos pela R1.1.

## Invariantes (valem para toda página da malha)

1. **Logo original 0WEB** preservada (colorida no topo, branca no rodapé), nunca redesenhada por IA.
2. **Preços e regras comerciais vigentes** sem alteração: mensal R$ 99,99/mês (prévia antes, só paga se gostar; domínio após o 4º mês por conta da 0WEB; transfere após 12 meses em dia; atrasar/parar antes perde o domínio); anual relâmpago R$ 90/ano (5 primeiros fechamentos, cadastro não reserva vaga, nunca afirmar vagas restantes, sem data final, só paga após aprovado, endereço `/portfolio/xxxx`, 1 atualização/mês não acumulativa, sem domínio, hospedagem inclusa); avulso conforme briefing/escopo, preço só confirmado na fonte vigente.
3. **CTA sempre briefing/cadastro no site.** Sem WhatsApp público; palavra “funil” nunca voltada ao cliente.
4. **Nada inventado:** sem escritório local fictício, cliente, avaliação, depoimento ou resultado sem prova. Atendimento online em todo o Brasil declarado. Casos reais só quando existirem e forem verificáveis; simulação sempre rotulada.
5. **Sem promessa** de posição, indexação ou venda.
6. **Acessibilidade e performance** são requisito de publicação, não acabamento opcional (ver checklist).
7. **Mesmo esqueleto proibido:** reutilizar layout/tipografia/estrutura trocando só cor, texto ou nome da cidade é a falha da v1 rejeitada e não volta em nenhum nível da malha.
8. **Anti-espelho, frase curta + frases longas (Rike, 30/12/2026):** cada página é diferente, não espelho — inclusive dentro da mesma cidade. A malha funciona com SEO de frases curtas (intenção primária no H1/title) e frases longas (cauda longa respondida em seções e FAQ próprios de cada página).
