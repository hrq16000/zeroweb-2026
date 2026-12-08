# 0WEB — Reference Corpus R1 · assistência local + landing systems

Status: **research ledger oficial / aditivo**  
Data: **2026-09-23**  
Escopo: referências fornecidas pelo responsável para elevar a qualidade de novas `/portfolio/:slug`.

Este documento não cria template visual. Ele amplia o repertório de gramáticas de
composição, decisão, prova, mídia e interação disponíveis para direção criativa.

Princípio canônico:

> **ABSORB GRAMMAR — NEVER COPY SILHOUETTE.**

## 1. Método desta rodada

Fontes auditadas nesta R1:

1. https://ffix.com.br/
2. https://assistenciatecnicasantos.com.br/
3. https://www.especell.com.br/
4. https://tecnicahouse.my.canva.site/
5. https://serviceonesjp.com.br/
6. https://gruposmarttv.com.br/
7. https://www.linkinformaticasjp.com.br/
8. https://speedcellsjp.com/
9. https://profitize.com.br/
10. https://henriquefigueiroa.com.br/
11. https://henriquefigueiroa.com.br/dentistas
12. https://ffjuris.com.br/
13. https://soumoratta.com.br/

Também foram lidas rotas internas relevantes da FFIX, Especell e Service One.

### Limite da evidência

Esta rodada usa crawl público de HTML/texto e estrutura navegável. Interações
declaradas no DOM, formulários, seletores, carrosséis e fluxos são evidência
válida de **interação**.

Animação visual, easing, duração, parallax, clip-path, sticky choreography e
microtransições **não são afirmados como observados** sem render/browser visual.
Quando uma ideia de motion é proposta abaixo, ela recebe
`DERIVED_MOTION_CANDIDATE`, nunca `OBSERVED_MOTION`.

Isso evita inventar comportamento da referência.

## 2. Nova classificação: USE / ADAPT / REJECT

Toda descoberta de referência recebe uma das classes:

- `USE` — princípio diretamente transferível para a 0WEB;
- `ADAPT` — princípio útil, mas precisa de tradução por contexto, factualidade,
  acessibilidade, stack ou privacidade;
- `REJECT` — não copiar; usar apenas como anti-padrão ou alerta.

Uma mesma referência pode conter itens nas três classes.

## 3. REFERENCE_SIGNAL_MATRIX

Campos oficiais desta biblioteca:

`source | route | sourceClass | businessMode | visitorJob | compositionSignal |
mediaSignal | interactionSignal | proofSignal | localitySignal | motionEvidence |
useClass | transferablePrinciple | antiPattern | confidence`

### 3.1 Assistência técnica / serviço local

| Fonte | Sinal estrutural | Sinal de mídia/prova | Interação/decisão | Classe | Tradução 0WEB |
|---|---|---|---|---|---|
| FFIX · home | home multioferta com orçamento cedo, serviços, oficina, usados, processo, marcas, cobertura, diagnóstico e status | oficina/loja/produto cumprem papéis diferentes | configurador de orçamento, diagnóstico rápido, consulta de status | USE | landing pode misturar utilidade + prova física + oferta sem virar sequência de cards |
| FFIX · TV | problema específico domina; “consertar ou trocar?” entra no meio da decisão | bancada + taxonomia de defeitos | decision aid contextual | USE | objeção material pode virar módulo decisório, não só FAQ |
| FFIX · notebook | oferta é qualificada por limites explícitos do que NÃO é feito | prova técnica perto do escopo | upgrade vs comprar novo | USE | limites reais podem mudar a arquitetura e aumentar confiança |
| Especell | rede física de 5 unidades; métricas, serviços, processo e bloco de lojas | unidade física + localização + avaliações Google | escolha da loja/rota mais próxima | USE | multi-location deve ser location-led, com cards/rotas por unidade e não uma única seção “contato” |
| Service One · home | três negócios convivem: assistência, loja, curso + B2B lojistas | fachada, microscópio, laboratório, bancadas | múltiplos CTAs por intenção | USE | quando há ofertas realmente distintas, a arquitetura pode separar “mundos” com mídia própria |
| Service One · campanha tela/bateria | campanha reduz drasticamente o escopo: sintoma → marca → prazo/garantia → loja → CTA | prova de localidade e marca | fast path de orçamento | USE | página de campanha não deve herdar a home; intenção específica pede caminho curto |
| Grupo Smart TV | especialização única: problema → processo → diferenciais → busca/entrega → laboratório → B2B | laboratório e logística são prova operacional | retirada/entrega como parte da jornada | USE | conveniência operacional pode ser capítulo narrativo, não bullet secundário |
| Link Informática | categoria ampla, serviços, credenciais técnicas, resultados, depoimentos, FAQ de prazos | muitas imagens e sinais técnicos | navegação por tipo de aparelho | ADAPT | usar amplitude/categoria e linguagem de performance; não importar métricas/reviews sem fonte |
| Speed Cell | voz de técnico individual + serviços + planos recorrentes + processo + parceiros | marca pessoal/técnico + oferta de assinatura | seletor CPF/PJ e planos | ADAPT | assinatura/planos podem transformar uma assistência em experiência de produto recorrente |
| Técnica House | fundador explica motivo de existir; manutenção + venda + empresas + busca/entrega + região | história pessoal e loja local | CTAs de venda/manutenção/entrega | ADAPT | founder-story pode ser prova quando o negócio depende da pessoa; escopo/região precisam ficar explícitos |
| Assistência Técnica Santos | site atualmente apresenta consultoria de marketing/desenvolvimento, apesar do domínio sugerir assistência | mídia genérica | CTA telefone/WhatsApp | REJECT para assistência | checar sempre coerência domínio↔entidade↔conteúdo; não usar nome do domínio como evidência de segmento |

### 3.2 Landing systems / direção autoral / produto

| Fonte | Sinal estrutural | Interação | Classe | Tradução 0WEB |
|---|---|---|---|---|
| Profitize | editorial enxuto: manifesto → visibility problem → projetos → processo → preço/configuração → FAQ fundador | alternância Google/ChatGPT; planos com adicionais; processo 01/04 | USE | preço, processo e escopo podem ser componentes de decisão interativos em vez de texto estático |
| Henrique Figueirôa · home | fundador como accountability; nichos, portfólio em slides, pacotes, processo, pessoa, FAQ, briefing | portfólio 01/04; briefing 9 passos; bônus flip; QR de continuidade | USE | formulário/funil pode ser uma experiência progressiva e memorável, não um modal genérico |
| Henrique Figueirôa · dentistas | a arquitetura muda com o nicho: urgência → localização → contato; compliance entra no FAQ | barra de ação persistente descrita; caminho de 3 toques | USE | páginas por segmento precisam mudar jornada e prioridade, não apenas copy/cores |
| FFJuris | credencial/OAB no hero; áreas jurídicas detalhadas; perfis das advogadas; perguntas de risco; contato por profissional | seleção por área e contato contextual | USE | em serviços de alta confiança, pessoa/credencial pode substituir “depoimentos” como prova principal |
| Moratta | demonstra produto antes de explicar tudo; dor real encenada → solução → UI real → recursos por job | tabs, app mockups, countdown/leilão, estados de produto | USE | mostrar “como funciona na prática” pode substituir seções abstratas de benefícios |

## 4. CLUSTER_MATRIX — famílias de experiência

A biblioteca não deve selecionar referência por segmento apenas. Deve selecionar
por **modo de decisão**.

| Cluster | Quando usar | Exemplos do corpus | Risco a evitar |
|---|---|---|---|
| `DIAGNOSTIC_LED` | visitante chega com sintoma/problema incerto | FFIX, Grupo Smart TV | virar FAQ gigante sem interação |
| `PHYSICAL_PROOF_LED` | oficina, laboratório, loja, equipe e equipamento são vantagem | Service One, FFIX, Especell | usar stock no lugar da prova real |
| `MULTI_LOCATION_LED` | unidades diferentes afetam decisão | Especell | esconder lojas num rodapé |
| `SPECIALIST_SINGLE_JOB` | serviço muito específico | Grupo Smart TV, campanhas Service One | carregar home inteira para campanha |
| `FOUNDER_LED` | confiança depende diretamente do profissional | Técnica House, Speed Cell, Henrique Figueirôa | autobiografia longa sem efeito na decisão |
| `PRODUCTIZED_SERVICE` | planos/pacotes/preço/escopo são centrais | Profitize, Speed Cell | cards de preço sem seleção/contexto |
| `PROFESSION_RISK_LED` | confiança, credencial e regra profissional dominam | FFJuris, dentistas | prova social fabricada ou claims agressivos |
| `PRODUCT_DEMO_LED` | valor só fica claro vendo o produto/fluxo | Moratta | explicar recurso sem demonstrar estado real |
| `MULTI_OFFER_ECOSYSTEM` | negócio tem ofertas realmente diferentes | Service One, FFIX | seção “serviços” genérica com oito cards iguais |

## 5. INTERACTION_SIGNATURE_MATRIX

Interação só entra se resolver uma decisão real.

| Job | Padrão observado no corpus | Candidato 0WEB | Skills/capacidades |
|---|---|---|---|
| descobrir provável serviço | diagnóstico/sintoma | symptom triage com carryover para funil | art-direction + CRO + funnel + analytics + a11y |
| escolher unidade | rede de lojas | location selector/nearest-unit path | local SEO + entity enrichment + location UX |
| configurar proposta | orçamento/planos/adicionais | configurador de escopo/preço quando factual | CRO + form state + freshness + commerce |
| escolher caminho | CPF/PJ, marca, tipo de aparelho | self-segmentation curta | UX + conversion + accessible controls |
| entender produto | UI demonstrada | interactive product demo / before-state→after-state | product storytelling + frontend + performance |
| reduzir risco | repair-vs-replace, upgrade-vs-new | decision aid/comparison | research intelligence + truth + content |
| continuar conversa | briefing multi-step/QR | funnel progressivo com resumo/carryover | funnel + privacy + analytics |

## 6. MOTION_EVIDENCE_MATRIX

Campos obrigatórios para referências futuras:

`source | observationMode | interactionObserved | motionObserved |
derivedMotionCandidate | narrativeJob | implementationPrimitive |
reducedMotionFallback | confidence`

### Regra

- crawl/HTML pode confirmar interação e estado;
- não pode confirmar easing, duração, parallax ou coreografia visual;
- `motionObserved` fica `NOT_VERIFIED` até browser/render;
- `derivedMotionCandidate` é inspiração 0WEB, não alegação sobre a referência.

### Candidatos derivados desta R1

- diagnóstico técnico → `scan-line / staged reveal / progress-state`;
- laboratório/microscopia → `focus reveal / macro crop transition`;
- rede de lojas → `route/map focus / location handoff`;
- processo 01/04 → `progress-line / chapter snap`;
- product demo → `state transition / device frame reveal`;
- portfólio horizontal → `horizontal rail / masked slide`;
- founder-led → `portrait-to-proof reveal`;
- plano/configurador → `selection emphasis / price recalculation transition`.

Implementar com primitives locais e `motion/react` quando necessário; não
instalar GSAP/AOS/Three.js só porque uma referência usa ou parece usar.

## 7. MEDIA_ROLE_MATRIX ampliada

A R1 adiciona papéis mais específicos:

- `CRAFT_MACRO` — microscópio, bancada, detalhe técnico;
- `PLACE_CONFIRMATION` — fachada/loja/endereço como prova de presença;
- `NETWORK_LOCATION` — unidade específica com horário/rota;
- `PRODUCT_UI` — tela real do produto/sistema;
- `FOUNDER_ACCOUNTABILITY` — pessoa que executa/assina o serviço;
- `LOGISTICS_PROOF` — veículo, retirada, entrega, rota;
- `OFFER_CONFIGURATION` — visual de plano, pacote, opções;
- `RISK_EXPLANATION` — mídia/diagrama que esclarece decisão;
- `SOCIAL_SOURCE_PROOF` — avaliação somente quando fonte/proveniência existe.

## 8. Anti-padrões encontrados e oficialmente rejeitados

A biblioteca também aprende com o que **não** deve ser copiado.

- contadores que aparecem como `0` no conteúdo público/crawler;
- “centenas de clientes”, ratings ou depoimentos sem provenance verificável;
- depoimentos com nomes genéricos usados como decoração;
- prazo/preço/estoque muito específico sem freshness;
- longa sequência `service cards → benefits cards → testimonials → FAQ` sem
  mudança perceptiva;
- domínio/brand naming que não coincide com o conteúdo real sem resolução de
  entidade;
- CTA direto como única interação quando o visitante precisa de diagnóstico;
- motion ornamental repetido em toda seção;
- slider/carrossel usado só para esconder excesso de cards.

Esses sinais entram como `REJECT`, mesmo quando o site visualmente parece bom.

## 9. REFERENCE_SELECTION_MATRIX — como escolher referências para um cliente

Antes do creative brief, pontuar qualitativamente:

`offerMode | decisionVelocity | decisionRisk | physicalProofStrength |
mediaSupply | locationComplexity | catalogComplexity | humanTrustNeed |
diagnosticNeed | priceTransparency | recurringOffer | b2bNeed |
productDemoNeed`

Selecionar **2 a 4 referências complementares**, nunca uma única referência para
copiar.

Exemplo:

- assistência pequena com técnico conhecido + busca/entrega + sem estoque:
  `FOUNDER_LED + DIAGNOSTIC_LED + LOGISTICS_PROOF`;
- rede de assistência com várias unidades:
  `MULTI_LOCATION_LED + PHYSICAL_PROOF_LED + DIAGNOSTIC_LED`;
- oficina com plano de manutenção:
  `SPECIALIST_SINGLE_JOB + PRODUCTIZED_SERVICE + PHYSICAL_PROOF_LED`.

## 10. Skill translation

Ao selecionar padrões deste corpus, o agente deve montar skill stack específico:

- composição/silhueta → `0web-portfolio-art-direction` + layout engineering;
- prova física → entity enrichment + public media ingestion + provenance;
- diagnóstico/comparison → research intelligence + CRO + funnel carryover;
- planos/preço → truth/freshness + commerce/form state;
- multi-location → local SEO + entity/location research;
- product demo → interaction/frontend + performance;
- motion → experience-design-max + motion + reduced-motion;
- founder/credencial → content/proof strategy sem inventar social proof;
- QA → UI quality gates + browser + mobile + a11y + performance.

## 11. Resultado desta micro-rodada

Esta R1 amplia o repertório sem criar novo skeleton.

Nova regra operacional:

> **A landing começa escolhendo um modo de decisão e uma combinação de
> gramáticas; nunca escolhendo “qual template de assistência / advogado /
> dentista usar”.**

As próximas rodadas devem ampliar este corpus com:

- assistência/refrigeração/eletrônica restantes;
- oficinas/automotivo;
- plataformas de landing pages e galerias editoriais;
- diretórios/local marketplaces;
- artigos de referência (RD Station, HubSpot, Wix, Unbounce, Hotmart etc.) como
  fonte de princípios, não como prova visual de um cliente.

---

## Anexo aditivo — 2026-12-08 | JM Reformas · orçamento multissserviço

**Referência de pesquisa:** https://jm-reformas.ziim.com.br/  
**ID de continuidade:** `0WEB-PORTFOLIO-INTELIGENTE-360-JM-20261208`  
**Classificação:** `COMPOSITION_REFERENCE` · ADAPT · serviço local multioferta / decisão assistida.  
**Estado:** inspeção pública realizada; evolução proposta, nenhuma implementação ou publicação funcional autorizada por este registro.

### A. Evidências observadas

Inspeção em 08/12/2026: foto de referência fornecida pelo operador + abertura pública da página em navegador + leitura da árvore acessível e teste local do simulador. Trata-se de uma landing com âncoras, não de um sistema de checkout. A navegação apresenta serviços, diferenciais, processo, simulador, dúvidas e contato.

- Hero com título local, proposta de valor, CTA de orçamento e CTA de descoberta; a foto fornecida evidencia superfície amarela arredondada e tipografia azul escura, mas não permite medir o layout integral.
- Seis categorias de serviço, filtros por categoria e exemplos de escopo por categoria; o catálogo anuncia reparos, alvenaria, revestimento, pintura, elétrica e hidráulica.
- Processo de contratação em três passos, cobertura declarada em Curitiba e municípios metropolitanos, diferenciais, oito perguntas frequentes e orçamento expresso (categoria, bairro/cidade, descrição).
- Simulador com 23 opções selecionáveis, contador, limpeza de seleção, bairro/cidade e observações. **Teste observado:** selecionar instalação de itens de parede → contador 1 e item no link de orçamento; selecionar rejuntamento → contador 2 e os dois itens no link; limpar → contador 0 e texto geral. A mensagem é organizada para WhatsApp; não houve clique de envio, transmissão de dados nem contato com o estabelecimento.
- O simulador **não calcula preço**; não comprova quantidade por serviço, materiais, persistência de lead, confirmação de horário, checkout, pagamentos ou CRM. Não confundir narrativa comercial com capacidade comprovada.
- Imagens foram anunciadas no DOM, mas autenticidade/proveniência não foi verificada. Garantia, prazos e cobertura são afirmações da referência, não fatos independentes corroborados.
- `motionObserved=NOT_VERIFIED`; responsividade, tempos, SEO técnico completo, acessibilidade integral e backend não foram auditados. Teste realizado em desktop, não em 390/768/1440.

### B. ROLE_MATRIX — intenção e decisão

| Papel | Pergunta do visitante | Trabalho de decisão | Prioridade | Evidência | Efeito pretendido (não medido) |
|---|---|---|---|---|---|
| Orientação | O que resolve e onde? | Reconhecer escopo/localidade | Alta | H1 + proposta local | Reduzir incerteza |
| Descoberta | Faz o meu serviço? | Filtrar e reconhecer itens | Alta | Seis categorias e respectivas listas | Descobrir ofertas |
| Redução de risco | Como trabalham? | Entender critérios, proteção e processo | Alta | Diferenciais + etapas declaradas | Confiança sem comprovação de resultados |
| Suporte à decisão | Posso contratar vários reparos? | Combinar itens e revisar pedido | Alta | Simulador, contador e link dinâmico testados | Qualificar demanda |
| Viabilidade | Atende meu endereço? | Confirmar região, modalidade e restrições | Alta | Área regional e bairro opcional | Evitar solicitação fora de escopo |
| Educação | O que preciso saber? | Esclarecer materiais, prazo e contratação | Média | FAQ expansível | Remover dúvidas |
| Conversão | Como iniciar? | Descrever e preparar solicitação | Alta | Form expresso e CTA flutuante | Menos atrito |
| Continuidade pós-ação | O que acontece depois? | Orientar sobre avaliação e agendamento | Média | Texto de processo | Não comprovada persistência/entrega |

### C. COMPOSITION_MATRIX — evidência e tradução autoral

| Papel | Tratamento espacial/mídia observado | Densidade, interação e limites da evidência | Tradução candidata (não template) |
|---|---|---|---|
| Orientação | Hero contido contrastante; texto e botões na foto, imagem declarada no DOM | Texto dominante no recorte; proporção integral/overlap não medidos | Hierarquia original por marca; indicar serviço e local antes de persuadir |
| Escopo | Taxonomia em blocos, exemplos textuais, tabs | Densidade alta; navegação por categorias anunciada; efetividade do filtro não testada | Busca tolerante a acento/sinônimos + categorias compatíveis; mobile em lista ou sheet |
| Confiança | Diferenciais com imagens declaradas | Mistura texto/mídia; ordem e proporção não verificadas em toda a página | Fotografias reais com papel de evidência, identificadas e licenciadas |
| Orçamento | Lista selecionável + resumo, inputs e CTA | Interativo, denso; seleção, contador e link testados | Compositor contextual, quantidade e requisitos quando úteis; resumo acessível no mobile |
| FAQ / fechamento | Questões expansíveis + formulário | Contido e textual pelo DOM; detalhe visual não verificado | Respostas e CTA próprios da marca, sem duplicar funil |

### D. RHYTHM_MEDIA_MATRIX — ordem observada, não ordem prescrita

Orientação (CONTRASTED/CONTAINED/TEXT_DOMINANT na foto) → diferenciais (texto e mídia anunciada) → descoberta (DENSE/INTERACTIVE/taxonomia) → processo e localidade (TEXT_DOMINANT/STATIC) → compositor (DENSE/INTERACTIVE) → FAQ (TEXT_DOMINANT/INTERACTIVE) → fechamento (FORM/INTERACTIVE). Níveis de prova: declarações autodeclaradas, interação local comprovada, autenticidade fotográfica e geometria integral NÃO VERIFICADAS. Derivar outra cadência por cliente; não reproduzir a sequência. `derivedMotionCandidate`: feedback de seleção opcional, sem deslocamento em reduced-motion.

### E. ANTI_COPY_MATRIX — USE / ADAPT / REJECT

| Classe | Princípio | Tradução 0WEB | Não copiar / não inferir |
|---|---|---|---|
| USE | Catálogo orientado a intenção e seleção múltipla | Serviços canônicos pesquisáveis, preservar itens selecionados ao abrir funil | Texto, taxonomia específica ou assets da JM |
| ADAPT | Lista converte em solicitação organizada | Reusar contrato terminal e modal do próprio projeto, com revisão explícita e contexto | Link WhatsApp público direto como mecanismo primário, destino da JM, contato cruzado |
| ADAPT | Assistência à formação do orçamento | Quando houver parâmetros reais aprovados, distinguir estimativa, faixa, serviço sob avaliação; incluir quantidade/unidade/complexidade e condições | Não reproduzir UI nem chamar checklist de calculadora financeira |
| USE | Processo e localidade reduzem dúvidas | Etapas e regiões reais de cada cliente; FAQ no momento apropriado | Promessas, garantias, prazos ou dados comerciais alheios |
| REJECT | Aparência/copy/identidade alheia e promessas sem evidência | Cada cliente tem creative brief próprio | Logo, amarelo/azul característico, hero, ordem, medidas, fotos, tipografia, textos ou interações distintivas idênticos |
| REJECT | Inferir CRM, preço ou checkout de um link | Persistência, disponibilidade e transação só quando realmente comprovadas | Enviar lead sem consentimento, inventar preço, prometer reserva/pagamento |

### F. SCOPE_TRUTH_MATRIX / FRESHNESS_MATRIX

| Campo / escopo | Estado observado na referência | Condição para adoção 0WEB | Fallback e atualização |
|---|---|---|---|
| Categorias e serviços | Listados na landing; obras complexas requerem análise | Usar somente escopo real do cliente, limites e diagnóstico quando necessário | Outro/descrever necessidade; revalidar catálogo por responsável |
| Localidade | Municípios declarados, sem validação independente | Cidade/UF/bairro confirmados; não inferir GPS nem cobertura automática | Consultar disponibilidade; revalidar cobertura antes de prometer |
| Preço e custos | Sem cálculo monetário observado | Regra comercial versionada/aprovada; material/deslocamento/urgência só se aplicáveis | Sob orçamento, sem valor artificial; revalidar tarifa na origem |
| Disponibilidade/prazos | Declarados como sujeitos a agendamento | Sem reserva ou promessa sem evidência operacional | ASK_FOR_CURRENT_AVAILABILITY; revalidar antes de confirmação |
| Contato/garantia/provas | Contato e claims anunciados pela JM | Resolver canal oficial pelo contrato local; evidências atribuíveis ao próprio cliente; demos sem captação | Atualizar quando a fonte mudar; HIDE_UNTIL_REFRESHED para claim duvidoso |

Data de observação: 08/12/2026. Precisão de prazo de expiração não verificada; não inventar TTL. Owner de cada informação no futuro: responsável pelo respectivo projeto, nunca o estabelecimento da referência. Factualidade e privacidade precedem aproveitamento visual.

### G. Evolução proposta: Portfólio Inteligente 360° — 0WEB

**Objetivo:** cada site individual funcionar como ferramenta comercial real, não somente vitrine. O catálogo público em https://0web.com.br/portfolio exibia 112 projetos e 9 segmentos na consulta de 08/12/2026 (contagem observada, não inventário Git validado). Não redesenhar todos automaticamente.

- Engenharia compartilhada: dados/catálogo, busca/filtro, composição de solicitação, quantidades quando pertinentes, estimativa com regras reais, triagem contextual, revisão, consentimento, encaminhamento/registro conforme contrato existente, estados de erro e SEO individual. Cada negócio preserva composição, marca, narrativa, serviço e contato próprios.
- Entrada pela origem, captura de contexto da página/categoria, cidade/UF/bairro e escolhas explícitas; não perguntar novamente dados confirmados. Sem duplicar motor ou manter soluções concorrentes.
- Controle de canal conforme `docs/PORTFOLIO_FUNNELS.md`: resolução canônica por cliente, persistência pré-redirecionamento em fluxo ativo, protocolo lead-only quando previsto, revisão e consentimento. Sem envio/lead real em demonstração comercial não autorizada. Nunca usar WhatsApp institucional ou outro cliente como fallback, nem introduzir cofre/infraestrutura nova apenas por esta referência.
- Integração futura com OTI/EUT é hipótese arquitetural, dependente da inspeção dos contratos, autorização de escopo e isolamento; não presumir base compartilhada, credenciais, dados replicados ou implantação.
- Candidatos: [Mestre dos Serviços](https://0web.com.br/portfolio/marido-de-aluguel) (piloto proposto: múltiplos reparos, quantidade, contexto e triagem); [LK Alvenaria](https://0web.com.br/portfolio/lk-alvenaria) (etapas e medidas); [Raphael Construções](https://0web.com.br/portfolio/raphael-construcoes) (qualificação de obra). A consulta pública confirma que já há conteúdo/funis e narrativa próprios; preservar e enriquecer, sem impor o padrão visual da JM.
- Extensões por intenção, não por skin: prestadores (serviço/quantidade/complexidade); restaurantes (cardápio/quantidades/pedido assistido); beleza (procedimento/agendamento solicitado); comércios (catálogo/consulta); construção (etapas/medidas/condições); assistência técnica (sintoma/diagnóstico). Não rotular pedido assistido como checkout.

### H. Roadmap proposto — cinco micro-rodadas, sem autorização implícita de implementação

| Rodada | Entregável | Critério de aceite |
|---|---|---|
| R1 | Inventário Git do catálogo, componentes/presets, funil, regras e evidências; lacunas por intenção | Matriz reutilizar/adaptar/não alterar, baseline e responsáveis; não duplicar auditoria |
| R2 | Primitives compartilhadas somente onde falta capacidade comprovada | Seleção múltipla, ids, quantidades pertinentes, resumo/aprovação, integração canônica, acessibilidade e isolamento testados; sem nova infra |
| R3 | Piloto incremental Mestre dos Serviços | Preservar marca, conteúdo e rota; serviço contextual, quantidades/custos quando aprovados, revisão, fluxo terminal correto, 390/768/1440 e SSR |
| R4 | Adaptar capacidades por intenção, primeiro em candidatos com lacuna demonstrada | Provas por projeto/route; identidade autoral; preservar estado comercial e jamais ativar demos por inferência |
| R5 | Homologação, integração e publicação incremental autorizada | SHA/PR/gates, host efetivo HTTP 200, H1 sem JS, canonical/index/sitemap, descoberta no catálogo, funil/isolamento sem envios reais; indexação Google separada |

Meta de QA para a futura implementação: navegação por teclado, foco/retorno/Escape, texto longo, seleção/remoção/limpeza, combinação de itens, quantidade/unidade e limites, cálculo determinístico somente com tarifa válida, orçamento sob consulta, contexto/UTMs sanitizados, cancelamento sem perder rascunho indevidamente, falha terminal sem destino incorreto, 390/768/1440, reduced-motion, regressão por rota, SEO/SSR e build. Nenhum preço, promessa, avaliação, foto documental ou disponibilidade inventados.

### I. Continuidade e governança

Feito: inspeção da JM, teste de seleção/limpeza e pesquisa comparativa pública da 0WEB; documentação aditiva conforme `0web-portfolio-art-direction` §11–12, `PORTFOLIO_REFERENCE_COMPOSITION_GOVERNANCE_STANDARD` e políticas existentes. Pendente: R1 de implementação (inventário real do runtime Git), autorização de execução e definição do piloto; R2–R5 só após validar necessidade. Não houve alteração funcional, build, deploy, indexação, banco, credencial, uso de Lovable ou captação. As seis matrizes são pesquisa inicial; medidas de composição não observadas permanecem explicitamente não verificadas. Não há autorização para copiar o design, mudar a zona institucional nem substituir capacidades existentes.

