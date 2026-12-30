# 0WEB SEO Local — Plano de reformulação e expansão

Registro de 30/12/2026. Estratégia aprovada pelo Rike: diretório de criação de sites por cidade em `/criar-site/{cidade}`, cada estado/cidade/bairro com página **diferente de verdade** — conteúdo, contexto, design e intenção de busca próprios — para aparecer em buscador e em IA quando pesquisarem "site em {cidade}". **Qualidade, relevância, referência e utilidade acima de volume**: 20 páginas/dia ótimo, 2/dia ótimo também. Nenhuma alternativa é descartada; acervo em [alternativas-documentadas.md](alternativas-documentadas.md).

Estado atual: pilotos Curitiba (jornal/mapa de bairros), São José dos Pinhais (blueprint/ficha técnica) e São Paulo (metrópole noturna) aprovadas como direções distintas; proposta A aprovada em `/servicos/criacao-de-sites`; B (portal por segmento) e C (hub comparativo) arquivadas fantasma no R4. Este documento é **plano** — não cria páginas, não altera HTML, Git ou produção. Integração e publicação posteriores são do Ponto.

## 1. Princípio e objetivo

- **Objetivo:** ser a referência útil que buscador e IA encontram e citam para buscas locais de criação de site — "criação de site em {cidade}", "site para {segmento} em {cidade}", "quanto custa um site em {cidade}" e variações de cauda longa — convertendo pelo briefing/cadastro no site.
- **Utilidade real primeiro:** cada página responde à busca daquela cidade melhor do que uma página genérica responderia: contexto local verificável, bairros/zonas, segmentos fortes, perguntas reais de quem procura ali, comparativo honesto de ofertas e caminho claro para o briefing. Se a página não ajuda quem mora/empreende naquela cidade, ela não entra.
- **Anti-página-repetida (anti-doorway):** proibido clonar trocando só o nome da cidade. Página que só muda o topônimo é conteúdo duplicado, buscador ignora e IA não cita — e viola a regra do Rike de nunca reutilizar o mesmo esqueleto trocando só cor/texto. Cada página nasce do contexto da cidade; o que se repete é só o padrão de qualidade (ofertas, logo, CTA, acessibilidade), nunca o conteúdo nem a cara.
- **Sem promessa:** nenhuma página promete posição no Google, vendas ou resultado. Atendimento online em todo o Brasil declarado; sem endereço físico fictício, cliente inventado, depoimento ou avaliação sem prova.
- **Reformulação:** as pilotos v2 são a régua de qualidade. Páginas futuras — e eventuais revisões das existentes — seguem a anatomia da seção 4 e a diversidade da seção 5; a v1 idêntica rejeitada fica só como lição registrada no acervo.

## 2. Critério de priorização de cidades

Não são só capitais. Em todo estado entram **capital + polos regionais do interior** — cidades populosas e economicamente fortes longe da capital, que têm busca própria e não são atendidas por página da capital. Exemplo do Rike no Paraná: Curitiba fica a ~100 km do litoral, mas Londrina, Maringá, Ponta Grossa, Cascavel e Foz do Iguaçu estão em outros extremos, são extremamente populosas e precisam de cobertura própria. O mesmo raciocínio vale para todos os estados.

Critérios, combinados (não é ranking por um número só):

1. **População e densidade comercial** — faixa populacional e quantidade de negócios locais que buscam site. Usar faixas/ordem qualitativa neste plano; **validar com IBGE na integração** antes de publicar qualquer número.
2. **Polo econômico/regional** — cidade que concentra comércio, indústria, saúde, educação ou turismo da região ao redor; quem busca nela representa também as cidades vizinhas menores.
3. **Distância da capital / extremo geográfico** — polo longe da capital tem intenção de busca própria e concorrência local diferente; não é "bairro da capital".
4. **Intenção comercial da busca** — segmentos que pedem site com urgência e pagam: alimentação, beleza, clínicas, prestadores, comércio, hospedagem, indústria B2B. Cidade com muitos negócios desses segmentos sobe na fila.
5. **Concorrência local** — onde já há agências fortes disputando a busca, a página precisa ser ainda mais útil/específica; onde a concorrência é fraca ou genérica, página boa ganha referência mais rápido.
6. **Presença de portfólio/segmentos** — projetos reais da 0WEB e segmentos já atendidos fortalecem a página; sem prova local, usa-se portfólio real sem atribuir cidade sem prova.
7. **Proximidade estratégica** — base e região de atuação primeiro (Paraná), depois onde a campanha e o atendimento online já têm tração.

Regra prática: capital entra sempre; polo do interior entra quando é referência da sua região, mesmo sem ser capital. Cidade média entra na onda seguinte; cidade pequena, só com intenção real comprovada (busca, campanha ou cliente), nunca por volume.

## 3. Ondas de expansão

Ordem qualitativa, sem dado populacional preciso — **validar população e ordem com IBGE na integração**. Cada onda só avança com a anterior publicada com qualidade e medida (seção 7); onda não é meta de volume, é sequência de prioridade.

### Onda 1 — Paraná nos polos (base primeiro)

- Já piloto: **Curitiba**, **São José dos Pinhais**.
- Polos do interior: **Londrina**, **Maringá**, **Ponta Grossa**, **Cascavel**, **Foz do Iguaçu**.
- Litoral: **Paranaguá**, **Guaratuba**, **Matinhos** (intenção própria: turismo, hospedagem, comércio sazonal — página diferente da capital, não cópia).
- Região metropolitana de Curitiba: **Colombo**, **Pinhais**, **Araucária**, **Fazenda Rio Grande**, **Campo Largo** e demais conforme intenção real.
- Completar o estado com polos secundários conforme critério da seção 2 (ex.: Guarapuava, Toledo, Apucarana, Umuarama, Francisco Beltrão, Pato Branco) — validar na integração.

### Onda 2 — Capitais e maiores polos do Sudeste/Sul

- Capitais: **São Paulo** (já piloto), **Rio de Janeiro**, **Belo Horizonte**, **Vitória**, **Porto Alegre**, **Florianópolis**.
- Polos do interior, exemplos por estado:
  - SP: Campinas, Guarulhos, São Bernardo do Campo, Santo André, Osasco, Ribeirão Preto, São José dos Campos, Sorocaba, Santos, São José do Rio Preto, Bauru, Presidente Prudente.
  - RJ: Niterói, São Gonçalo, Duque de Caxias, Nova Iguaçu, Campos dos Goytacazes, Volta Redonda, Petrópolis, Macaé.
  - MG: Uberlândia, Contagem, Juiz de Fora, Betim, Montes Claros, Uberaba, Governador Valadares, Ipatinga, Poços de Caldas.
  - ES: Vila Velha, Serra, Cariacica, Linhares, Cachoeiro de Itapemirim.
  - RS: Caxias do Sul, Pelotas, Canoas, Santa Maria, Gravataí, Viamão, Novo Hamburgo, Passo Fundo, Rio Grande.
  - SC: Joinville, Blumenau, São José, Chapecó, Itajaí, Criciúma, Jaraguá do Sul, Lages, Balneário Camboriú.

### Onda 3 — Demais capitais e polos regionais por estado

- Capitais: Salvador, Recife, Fortaleza, Brasília, Goiânia, Manaus, Belém, São Luís, Natal, João Pessoa, Maceió, Aracaju, Teresina, Cuiabá, Campo Grande, Porto Velho, Rio Branco, Macapá, Boa Vista, Palmas.
- Polos do interior, exemplos por estado (validar com IBGE e intenção real):
  - BA: Feira de Santana, Vitória da Conquista, Camaçari, Juazeiro, Itabuna, Lauro de Freitas, Ilhéus, Barreiras.
  - PE: Jaboatão dos Guararapes, Olinda, Caruaru, Petrolina, Paulista, Cabo de Santo Agostinho, Garanhuns.
  - CE: Caucaia, Juazeiro do Norte, Maracanaú, Sobral, Crato, Itapipoca.
  - GO: Aparecida de Goiânia, Anápolis, Rio Verde, Luziânia, Águas Lindas de Goiás, Valparaíso de Goiás, Trindade, Formosa.
  - DF/entorno: Ceilândia, Taguatinga, Samambaia, Águas Claras como regiões administrativas com intenção própria (tratadas como bairros estratégicos, seção 4.1).
  - AM: Parintins, Itacoatiara, Manacapuru, Coari.
  - PA: Ananindeua, Santarém, Marabá, Parauapebas, Castanhal, Abaetetuba.
  - MA: Imperatriz, São José de Ribamar, Timon, Caxias, Codó, Açailândia.
  - RN: Mossoró, Parnamirim, São Gonçalo do Amarante, Macaíba.
  - PB: Campina Grande, Santa Rita, Patos, Bayeux, Sousa.
  - AL: Arapiraca, Rio Largo, Palmeira dos Índios, União dos Palmares.
  - SE: Nossa Senhora do Socorro, Lagarto, Itabaiana, São Cristóvão.
  - PI: Parnaíba, Picos, Piripiri, Floriano.
  - MT: Várzea Grande, Rondonópolis, Sinop, Tangará da Serra, Cáceres, Sorriso.
  - MS: Dourados, Três Lagoas, Corumbá, Ponta Porã, Naviraí.
  - RO: Ji-Paraná, Ariquemes, Vilhena, Cacoal.
  - AC: Cruzeiro do Sul, Sena Madureira.
  - AP: Santana, Laranjal do Jari.
  - RR: Boa Vista é a capital e o polo; demais só com intenção comprovada.
  - TO: Araguaína, Gurupi, Porto Nacional, Paraíso do Tocantins.

### Onda 4 — Cidades médias e bairros estratégicos

- Cidades médias dos estados já cobertos, por intenção real (busca, campanha, cliente, segmento forte).
- **Bairros estratégicos** das grandes cidades (seção 4.1): desce sucessivamente estado → capital/polos → cidades → bairros, cada nível com página diferente e útil quando houver intenção própria.

## 4. Anatomia de qualidade por página

Toda página `/criar-site/{cidade}` carrega, com conteúdo próprio daquela cidade:

1. **Contexto local verificável** — o que move a cidade (comércio, indústria, turismo, saúde, educação, logística), região que ela atende, particularidade real. Sem inventar dado, endereço ou cliente; número só com fonte (IBGE na integração).
2. **Intenções de busca** — título curto ("Criação de sites em {cidade}") e cauda longa ("site para {segmento} em {bairro/cidade}", "quanto custa um site em {cidade}"), refletidas em title, H1/H2 e texto, sem keyword stuffing.
3. **Bairros/zonas** — onde a busca local acontece naquela cidade, como elemento navegável (índice, grade, mapa) e não lista decorativa.
4. **Segmentos fortes da cidade** — os ramos que mais pedem site ali, com a dor e a resposta de cada um (cardápio, agendamento, catálogo, orçamento, vitrine).
5. **Perguntas locais** — exemplos de busca real da cidade e respostas úteis, virando FAQ próprio.
6. **FAQ** — perguntas e respostas específicas (prazo, preço/condições, atendimento online, domínio, atualização), sem copiar FAQ de outra cidade trocando o nome.
7. **Comparativo de ofertas vigente** — avulso 15 dias conforme briefing/escopo com condições no briefing; mensal R$ 99,99/mês com regras completas; anual relâmpago R$ 90/ano com regras completas. Ofertas distintas, transparentes, sem preço inventado e sem promessa de resultado.
8. **Portfólio real** — projetos reais da 0WEB com link; nunca atribuir projeto à cidade sem prova; exemplo de segmento rotulado quando for simulação.
9. **CTA de briefing contextual** — briefing/cadastro no site recebendo cidade, modalidade e necessidade; sem WhatsApp público; palavra "funil" nunca para cliente.
10. **Schema proposto** — `Service` com `areaServed` da cidade e provider 0WEB (sem endereço/rating inventados), `FAQPage`, `BreadcrumbList`; canonical e meta únicos por cidade.
11. **Interlinking** — diretório `/criar-site/` ↔ página da cidade ↔ cidades vizinhas/polos da região ↔ proposta A `/servicos/criacao-de-sites` ↔ páginas de segmento quando existirem; âncoras descritivas ("Criação de sites em Londrina"), nunca "clique aqui" em massa.
12. **Atualização periódica** — revisão de conteúdo, ofertas, portfólio e perguntas conforme medição (seção 7); página publicada não é página esquecida.

### 4.1 Hierarquia e bairros — descer sucessivamente

A expansão desce em níveis, cada um só quando houver intenção real:

**Estado → capital/polos → cidades → bairros estratégicos (→ segmento no bairro, só com prova de busca).**

Exemplo: `/criar-site/curitiba` primeiro; depois, se a busca por bairro justificar, página de bairro/segmento própria (rota a definir na integração, ex.: `/criar-site/curitiba/{bairro}`), interligada à página da cidade.

**Bairro merece página própria quando** (combinar, não um critério só):

- Há busca/intenção própria identificável ("site no Batel", "criação de site na Zona Sul", segmento forte concentrado ali).
- O bairro/região tem contexto comercial distinto do resto da cidade (polo gastronômico, centro médico, distrito industrial, zona de hospedagem) que rende conteúdo útil diferente.
- Dá para escrever página completa e diferente — contexto, segmentos, perguntas, FAQ próprios — sem repetir a página da cidade.
- Há campanha, cliente ou portfólio que sustente a página, ou concorrência local disputando aquela busca.

**Bairro fica como seção dentro da cidade quando:**

- A intenção é só geográfica genérica, sem segmento/contexto próprio.
- O conteúdo seria a página da cidade com o nome trocado.
- Ainda não há sinal de busca/campanha — entra como índice/seção clicável na página da cidade e vira página depois, se o sinal aparecer.

**Interlinking cidade ↔ bairro:** página da cidade linka os bairros com página própria a partir do índice de bairros/zonas; página do bairro linka de volta a cidade (breadcrumb Estado → Cidade → Bairro), bairros vizinhos relevantes e a proposta A. Nenhuma página de bairro órfã: se não está ligada à cidade e ao diretório, não publica.

**Anti-duplicação no nível bairro:** página de bairro que repete a da cidade é doorway em miniatura — proibido. Cada bairro publicado tem contexto, segmentos, perguntas e direção visual próprios ou não publica; na dúvida, seção dentro da cidade.

## 5. Diversidade criativa

- **Cada página, direção visual própria:** composição, tipografia, estrutura, ordem de seções, navegação e microinteração pensadas para o contexto daquela cidade — jornal para capital editorial, blueprint para polo industrial, metrópole noturna para escala urbana, e direções novas conforme a cidade pedir (litoral, fronteira, agro, universitária, histórica, turística…).
- **Regra mesmo-esqueleto proibido:** nunca reutilizar o mesmo layout/tipografia/estrutura mudando só cor, texto ou nome da cidade. Foi a lição da v1 rejeitada; vale para cidade, bairro e campanha.
- **Acervo sem descartar:** direções existentes (Curitiba jornal, SJP blueprint, São Paulo metrópole noturna, A aprovada, B portal fantasma, C hub fantasma) ficam guardadas em [alternativas-documentadas.md](alternativas-documentadas.md) para reaproveitar em outras páginas/campanhas adaptando ao contexto — reaproveitar direção não é clonar página.
- **Registrar cada direção nova:** ao criar página, registrar no acervo/storyboard composição, tipografia, estrutura, interações, onde reaproveitar, arquivo, rota, estado e limites — para a próxima cidade partir de repertório, não de template.
- **Padrão que se repete é só qualidade:** logo original colorida no topo e branca no rodapé, ofertas intactas, CTA briefing, contraste AA, mobile, reduced-motion, conteúdo visível por padrão.

## 6. Cadência, qualidade e papéis

- **Cadência flexível:** lote de 2 a 20 páginas/dia conforme a qualidade do dia — 20 ótimo, 2 ótimo também. Volume nunca atropela o checklist; página que não passa não publica para fechar número.
- **Checklist de publicação (todas, sem exceção):**
  - Conteúdo único e útil da cidade (contexto, bairros/zonas, segmentos, perguntas, FAQ próprios; nada de nome trocado).
  - Direção visual própria registrada no acervo; mesmo-esqueleto proibido.
  - Contraste AA, mobile 390 sem overflow, performance leve, acessibilidade (landmarks, foco visível, alvos ≥ 44px, alt descritivo, reduced-motion).
  - Conteúdo visível por padrão, reload estável, console limpo.
  - Logo original colorida no topo e branca no rodapé, sem recriar a marca.
  - Ofertas intactas e completas; preço do avulso só confirmado na fonte vigente.
  - Sem WhatsApp público; CTA briefing/cadastro contextual; sem "funil" para cliente.
  - Sem inventar cliente, endereço físico, depoimento, avaliação, posição no Google ou promessa de resultado; atendimento online declarado.
  - Schema/canonical/meta únicos; interlinking diretório ↔ cidade ↔ vizinhas ↔ proposta A; sem página órfã.
  - Sitemap atualizado só com página publicada com conteúdo mínimo.
- **Papéis:**
  - **Muse:** direção artística, protótipo navegável isolado, conteúdo/SEO da página, storyboard e registro no acervo. Não toca Git, main, produção, ofertas, cadastro ou pixel sem protocolo próprio.
  - **Ponto:** integração e publicação — rotas reais, cadastro/briefing contextual, catálogo real de portfólio, assets oficiais, sitemap, remoção de `noindex`, validação IBGE de dados populacionais.
  - **Qwen:** auditoria técnica do catálogo/conteúdo quando aplicável (diagnóstico, duplicação, consistência), sem virar gargalo da cadência.
  - **Rike:** aprova direção e prioridade; alternativas apresentadas com diferenças específicas, uma decisão de cada vez, sem descartar possibilidades.

## 7. Medição e enriquecimento contínuo

- **Fontes:** Google Search Console e Bing Webmaster Tools (impressões, cliques, posição média e consultas por página/cidade), cadastros/briefings por página de origem, e sinais de citação em IA quando observáveis.
- **Por cidade:** acompanhar impressão e clique da busca local, consultas de cauda longa que a página começa a responder, taxa de briefing e qualidade do cadastro vindo daquela página.
- **Enriquecer antes de expandir:** página com impressão mas pouco clique ganha título/resposta melhor; página com clique mas pouco briefing ganha prova, comparativo mais claro ou CTA mais contextual; consulta nova recorrente vira seção/FAQ — e, se for bairro/segmento com intenção própria, candidata a página nova (seção 4.1).
- **Revisão periódica:** ondas publicadas revisadas em ciclo (ofertas, portfólio, contexto local, links); página desatualizada perde referência em buscador e IA.
- **Quando pausar vs melhorar:** cidade sem tração após período razoável de indexação e enriquecimento não é apagada por impulso — primeiro diagnostica (intenção fraca? conteúdo raso? concorrência? página órfã?); melhora o que for corrigível, reduz prioridade de expansão vizinha e só considera consolidar/redirecionar se a página for duplicada ou inútil de verdade, com decisão registrada. Pausar expansão numa região é diferente de descartar página ou alternativa.
- **Aprendizado entre ondas:** o que funcionou numa cidade (direção, seção, pergunta) entra no acervo como repertório para a próxima — adaptado, nunca copiado.

## 8. Riscos e limites

- **Conteúdo duplicado/doorway:** maior risco da estratégia. Mitigação: anatomia da seção 4, mesmo-esqueleto proibido, checklist e auditoria de duplicação antes de publicar lote.
- **Páginas órfãs:** página sem interlinking não é encontrada nem citada. Mitigação: diretório, vizinhas, cidade↔bairro e proposta A ligados desde a publicação; sitemap só com página viva.
- **Promessa de posição/resultado:** proibida em qualquer página, título ou campanha derivada. A página promete utilidade e oferta clara, não ranking nem venda.
- **Endereço físico fictício / presença fingida:** proibido. Atendimento online em todo o Brasil declarado; base local só onde for verdade e sem endereço inventado.
- **Volume sem qualidade:** lote grande com página rasa destrói a referência que a estratégia quer construir. Cadência flexível e checklist mandam no ritmo, não o calendário.
- **Dado sem fonte:** população, ranking e estatística só com fonte validada (IBGE na integração); neste plano, faixas e ordem qualitativa.
- **Oferta e marca:** preços/condições só os vigentes; logo original sem recriar; sem WhatsApp público. Mudança de oferta é decisão do Rike e atualiza todas as páginas, não uma só.
- **Limite deste plano:** planejamento e protótipo não são publicação. Rota real, cadastro contextual, catálogo, assets e sitemap dependem da integração do Ponto; nenhuma página nova entra no ar por este documento.
