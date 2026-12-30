# 01 · Estratégia da malha nacional — cidade × bairro × segmento × oferta

Protocolo `0WEB-SEO-LOCAL-EXPERIENCIA-360-20261230-R1.1-MUSE`. Documento autocontido para o Ponto: quem lê só este pacote entende a decisão, o porquê e o que integrar, sem depender de conversa anterior.

## 1. O que foi decidido (contexto mínimo)

- A 0WEB vai construir uma **malha nacional de páginas** (uma grande teia interligada: portfólios, serviços, soluções e páginas locais) para aparecer em buscadores e em respostas de IA quando alguém pesquisar coisas como “criação de sites em Campinas”, “site profissional para empresas em Campinas”, “site para pizzaria em Campinas” ou buscas de bairro (“site no Cambuí”, “criação de site na Zona Sul”).
- Hierarquia de expansão: **estado → capital e polos do interior → cidades → bairros estratégicos → segmento dentro da cidade/bairro**, sucessivamente, cada nível só quando houver intenção real de busca.
- Três pilotos foram aprovados como **direções distintas** (Curitiba jornal/mapa de bairros; São José dos Pinhais blueprint/ficha técnica; São Paulo metrópole noturna) e a aprovação **não limita a biblioteca a três layouts** — são as primeiras famílias de uma biblioteca autoral aberta (ver `02-matriz-familias-visuais-e-intencao.md`).
- Qualidade manda no ritmo: lotes de 2 a 20 páginas/dia conforme a qualidade do dia. Página rasa não publica para fechar número.
- Nada nesta frente mexe em Git/produção por conta própria: Muse entrega documentação e protótipos independentes; **o Ponto integra, concilia com o motor EncontreUm e publica**.

## 2. Princípio central: cada URL resolve uma intenção real

Uma página só existe se responder, melhor que uma página genérica responderia, a uma busca real de alguém naquela cidade/bairro/segmento. Consequências práticas:

- **Conteúdo útil e contexto local verificável**: o que move a cidade (comércio, indústria, turismo, saúde, educação, logística, agro), zonas/bairros onde a busca acontece, segmentos fortes ali, perguntas reais de quem procura. Dado numérico só com fonte (ex.: IBGE) registrada no registro da página.
- **FAQ próprio** por página, nascido das perguntas daquela intenção — nunca o FAQ de outra cidade com o nome trocado.
- **Casos reais quando disponíveis** (portfólio real da 0WEB, com link); nunca atribuir projeto, cliente, avaliação ou resultado a uma cidade sem prova. Exemplo/simulação sempre rotulado como exemplo.
- **CTA de briefing** contextual (cidade, bairro, segmento e modalidade pré-preenchidos no cadastro), sem WhatsApp público.
- **Identidade 0WEB preservada** em todas: logo original, ofertas e regras vigentes, tom direto.
- **Proibido**: inventar escritório/endereço local, cliente, depoimento, avaliação ou resultado; prometer posição ou indexação; gerar páginas quase idênticas trocando só o nome da cidade (doorway). Atendimento online em todo o Brasil é declarado explicitamente — a página é sobre atender aquela cidade, não sobre fingir presença física nela.

## 3. Arquitetura de URLs — padrão decidido: cidade primeiro

**Decisão do Rike em 30/12/2026:** o padrão oficial da malha é **cidade primeiro** — `https://0web.com.br/recife/criacao-de-sites`. Conferência no ar na mesma data: esse padrão já responde para as cidades dos cartões de `/servicos/criacao-de-sites` (Curitiba, São José dos Pinhais, Araucária, Pinhais, Guaratuba, São Paulo, Rio de Janeiro, Belo Horizonte, Porto Alegre, Fortaleza, Salvador, Brasília, Florianópolis e Recife), e a página institucional da cidade também está no ar, hoje em `/criacao-de-site-institucional/{cidade}`. **São páginas diferentes e as duas ficam** (confirmação do Rike em 30/12/2026): a geral resolve “criação de sites em {cidade}” e a institucional resolve “criação de site institucional em {cidade}”, com H1, conteúdo, FAQ e CTA próprios. **Espectro existente não se apaga (Rike, 30/12/2026).** Os dois padrões que já existem ficam como estão, porque são sentidos diferentes: `/{cidade}/criacao-de-sites` (geral da cidade) e `/criacao-de-site-institucional/{cidade}` (institucional). Não migrar, não redirecionar um para o outro, não apagar nenhum. O que se unifica é a **fonte**: um cadastro único da cidade no motor EncontreUm alimenta os dois lados — o que alimenta a cidade X em `/{cidade}/criacao-de-sites` alimenta a mesma cidade X em `/criacao-de-site-institucional/{cidade}` (nome, UF, região, DDD, população com fonte, bairros/zonas, segmentos, links relacionados). Cada página renderiza esse cadastro com intenção, conteúdo, FAQ e família visual próprios — mesma cidade, páginas diferentes, não espelho. Na medida do possível, expandir é **só alimentar com cidades novas** nesse cadastro: cidade nova entra uma vez e nasce nos dois espectros, cada um com sua página homologada pelo checklist. Serviço novo no futuro segue o mesmo princípio: entra no espectro com sentido próprio, sem apagar os existentes. **Limite do espectro institucional (Rike, 30/12/2026):** `/criacao-de-site-institucional/{cidade}` **não recebe cidades novas do interior** — só capitais e cidades próximas às capitais (região metropolitana e entorno imediato). Polo do interior (Londrina, Maringá, Cascavel, Foz do Iguaçu etc.) entra somente em `/{cidade}/criacao-de-sites`. O cadastro único da cidade alimenta os dois lados apenas onde a cidade é elegível aos dois; para cidade do interior, alimenta só o espectro geral. **Regra final de alimentação (Rike, 30/12/2026): o único espectro alimentado para sempre é `/{cidade}/criacao-de-sites`** — é nele que entram cidades, bairros e segmentos novos, continuamente. O institucional existente fica preservado como está (no máximo capitais e cidades próximas às capitais), sem expansão contínua e sem cidades novas do interior. Cidade ainda sem página responde 404 (ex.: Londrina em 30/12/2026), como deve ser até a página homologada existir.

| Nível | Rota proposta | Exemplo | Intenção que resolve |
|---|---|---|---|
| Diretório nacional | `/servicos/criacao-de-sites` (existente, com cartões por cidade) | `/servicos/criacao-de-sites` | “criação de sites” genérica; porta de entrada da malha |
| Estado | `/{uf}/criacao-de-sites` (opcional, só se tiver conteúdo próprio e sem colidir com cidade) | `/pr/criacao-de-sites` | busca estadual; lista capital + polos com contexto |
| Cidade (geral) | `/{cidade}/criacao-de-sites` | `/campinas/criacao-de-sites` | “criação de sites em Campinas”, “site profissional em Campinas” |
| Cidade × serviço (espectro existente) | `/criacao-de-site-institucional/{cidade}` | `/criacao-de-site-institucional/recife` | “criação de site institucional em Recife” — padrão existente preservado, alimentado pelo mesmo cadastro da cidade |
| Cidade × segmento | `/{cidade}/criacao-de-sites/{segmento}` | `/campinas/criacao-de-sites/pizzarias` | “site para pizzaria em Campinas” |
| Cidade × bairro | `/{cidade}/{bairro}/criacao-de-sites` | `/campinas/cambui/criacao-de-sites` | “site no Cambuí”, busca hiperlocal |
| Bairro × segmento | `/{cidade}/{bairro}/criacao-de-sites/{segmento}` | só com prova forte de busca | cauda longa hiperlocal — exceção, não padrão |
| Oferta (já existentes) | `/site-profissional`, `/site-90-por-ano`, `/servicos/criacao-de-sites` (proposta A aprovada) | — | páginas de oferta/serviço às quais a malha se interliga; não duplicar |

Regras de URL: slug sem acento, minúsculo, hífen; uma intenção primária por URL; variações da mesma intenção (“criação de site em Campinas” × “criar site em Campinas” × “site profissional para empresas em Campinas”) são **seções e FAQ da mesma página**, não URLs separadas, salvo se a intenção for de fato outra (segmento, bairro ou oferta distinta). Cidade homônima em estados diferentes desambigua com UF no slug (ex.: `/santa-cruz-rn/criacao-de-sites` × `/santa-cruz-pe/criacao-de-sites`) e o nome completo com UF no conteúdo. Como a cidade ocupa o primeiro segmento da URL, o registro no motor mantém uma **lista de slugs reservados** (ex.: `servicos`, `portfolio`, `catalogo`, `solucoes`, `sobre`, `app`, `blog` e demais rotas existentes) que nenhuma cidade pode ocupar. A raiz `/{cidade}/` fica reservada para um eventual hub local da cidade — não criar página vazia nela. As páginas de cidade já no ar no padrão cidade primeiro são fila de **enriquecimento** (família visual + conteúdo próprio pelo checklist), não de recriação.

### Regra anti-espelho e frases curtas × longas (Rike, 30/12/2026)

**O importante é cada página ser diferente — não espelho.** A intenção da malha é funcionar com SEO de **frases curtas e frases longas** ao mesmo tempo:

- **Frase curta** é a intenção primária da URL, no H1 e no title: “criação de sites em Recife”, “site institucional em Recife”, “criação de sites em Londrina”. É a busca direta, de quem já sabe o que quer.
- **Frases longas** (cauda longa) são as buscas completas, do jeito que a pessoa pergunta: “quanto custa um site profissional para uma clínica em Campinas”, “empresa que faz site para pizzaria no Cambuí”, “site para pousada em Guaratuba com reserva direta”. Cada página responde às frases longas da **sua** intenção em seções e FAQ próprios — é aí que a página ganha de concorrente genérico e é citada por IA.
- **Anti-espelho vale dentro da mesma cidade também:** geral × institucional × segmento × bairro da mesma cidade não são espelho uma da outra — intenção, H1, conteúdo, FAQ, família visual e ordem de seções diferentes. Se duas páginas só mudam a frase curta e repetem o resto, uma delas está errada: ou ganha conteúdo próprio de verdade, ou vira seção da outra.
- Frase longa nova que aparece na medição (Search Console) vira seção/FAQ da página dona da intenção; se crescer e tiver intenção própria, vira página nova na teia — nunca cópia da página-mãe.

## 4. Famílias de intenção (o que cada tipo de página responde)

| Família | Buscas típicas | Pergunta central da página | Conteúdo que a diferencia |
|---|---|---|---|
| **Cidade — transacional** | “criação de sites em {cidade}”, “empresa de criação de sites {cidade}” | Quem faz meu site aqui, quanto custa, em quanto tempo? | Contexto da cidade, zonas, segmentos fortes, ofertas, FAQ local |
| **Cidade — profissional/empresas** | “site profissional para empresas em {cidade}”, “site institucional {cidade}” | Minha empresa parece profissional e é encontrada? | Credibilidade, serviços, portfólio real, processo, briefing |
| **Cidade — preço** | “quanto custa um site em {cidade}”, “site barato {cidade}” | Quanto vou pagar de verdade e o que está incluso? | Comparativo transparente das modalidades vigentes, o que muda o preço, sem promessa |
| **Segmento na cidade** | “site para {segmento} em {cidade}” | Vocês entendem meu ramo? | Dor e estrutura do segmento (cardápio, agendamento, catálogo, orçamento), exemplos rotulados, FAQ do ramo |
| **Bairro** | “criação de site no {bairro}”, “site para empresas no {bairro}” | Atendem meu bairro e entendem o comércio daqui? | Contexto comercial do bairro, segmentos concentrados, relação com a cidade |
| **Oferta** | “site por R$ 90 por ano”, “site R$ 99,99 por mês” | Como funciona essa oferta exatamente? | Regras completas da modalidade, sem atalho — páginas já existentes, a malha linka para elas |

Uma página pode cobrir a intenção primária e responder às secundárias em seções próprias (ex.: a página de cidade responde preço no comparativo e no FAQ), mas **não** pode ser duas páginas com a mesma intenção primária competindo entre si (canibalização): se duas URLs miram a mesma busca, uma vira seção da outra.

## 5. Anatomia mínima de conteúdo (toda página da malha)

Ordem das seções varia por família visual — o que não varia é a presença e a verdade de cada bloco:

1. **Abertura com a intenção no H1** e resposta curta e direta no primeiro bloco (o que é, para quem naquela cidade, como começa) — texto claro que buscador e IA consigam citar.
2. **Contexto local verificável** da cidade/bairro/segmento, com fontes registradas quando houver número.
3. **Zonas/bairros ou segmentos** como elemento navegável e útil (índice, grade, mapa esquemático), não lista decorativa.
4. **O que o site resolve ali** — dores concretas daquele contexto e como a estrutura do site responde (sem promessa de resultado).
5. **Portfólio real** (link para os portfólios 0WEB) e/ou exemplos de segmento rotulados.
6. **Modalidades vigentes** com regras completas e comparativo honesto (ver invariantes no README).
7. **Como funciona** em passos curtos: briefing → prévia → aprovação → publicação, prazos conforme modalidade.
8. **FAQ próprio** da intenção (preço, prazo, domínio, atualização, atendimento online, o que precisa enviar).
9. **Links para páginas relacionadas** (seção 7) e **CTA de briefing** contextual.
10. **Rodapé** com logo branca original, identificação verdadeira da 0WEB e atendimento online nacional.

## 6. SEO técnico (requisitos de publicação)

- **HTML rastreável**: conteúdo principal no HTML entregue (renderização no servidor ou estática), sem depender de JavaScript para existir. Interações são aprimoramento progressivo; com JS desligado, a página continua completa e legível.
- **H1 único e próprio**, hierarquia de títulos coerente (H2 por seção, sem pular nível por estética).
- **Title e meta description próprios** por página, escritos para a intenção — não gerados por fórmula com troca de nome.
- **Canonical coerente**: autorreferente na URL final; sem canonical apontando para outra cidade; parâmetros de campanha não criam duplicata indexável.
- **`index,follow`** apenas em página completa e elegível (checklist aprovado). Protótipo, rascunho e página incompleta: `noindex` e fora do sitemap.
- **Sitemap** só com páginas completas, elegíveis e vivas (200, canonical autorreferente); segmentado por tipo quando o volume pedir (cidades, segmentos, bairros), com `lastmod` verdadeiro (data da última mudança real de conteúdo).
- **Dados estruturados verdadeiros**: `Service` (provider 0WEB, `areaServed` cidade/bairro, sem endereço/rating inventados), `FAQPage` espelhando o FAQ visível, `BreadcrumbList` espelhando a hierarquia real. `Offer` só com preço/condição vigentes e visíveis na página. Nada de `LocalBusiness` com endereço que não existe, `aggregateRating` sem avaliações reais ou qualquer schema que afirme o que a página não mostra.
- **Open Graph/Twitter** próprios por página (título, descrição, imagem real da família visual).
- **Performance e acessibilidade** conforme checklist (Core Web Vitals saudáveis, contraste AA, foco visível, reduced-motion, mobile sem overflow, conteúdo visível por padrão — nada preso em `opacity:0` esperando animação).
- **Conteúdo claro para IA**: respostas diretas e citáveis no topo das seções, listas e tabelas quando ajudam, termos consistentes (cidade, segmento, modalidade), sem texto escondido, sem keyword stuffing.
- **Sem promessa** de posição ou indexação em nenhum texto, título ou material derivado.

## 7. Links internos — a teia

A malha só funciona interligada; página órfã não publica.

- **Vertical**: diretório → estado (se existir) → cidade → bairro/segmento, com breadcrumb visível e schema correspondente; cada página linka de volta ao nível acima.
- **Horizontal**: cidade ↔ cidades vizinhas e polos da mesma região; bairro ↔ bairros vizinhos relevantes; segmento na cidade ↔ mesmo segmento em cidades próximas e ↔ página da cidade.
- **Transversal**: toda página da malha linka para a proposta A (`/servicos/criacao-de-sites`), para as páginas de oferta vigentes e para portfólios reais relacionados; portfólios e serviços existentes linkam de volta para a malha quando fizer sentido (conciliação do Ponto com o que já está no ar).
- **Âncoras descritivas e variadas** (“criação de sites em Campinas”, “site para clínicas em Campinas”), nunca “clique aqui” em massa nem a mesma âncora exata repetida em dezenas de páginas.
- Quantidade com critério: links relacionados de verdade, não rodapé com centenas de cidades em toda página (isso dilui e parece doorway).

## 8. Elegibilidade: quando uma página pode existir e indexar

Publica e entra no sitemap somente se **todas** forem verdadeiras (detalhe no checklist):

1. Intenção real identificável (busca, campanha, cliente, segmento forte ou polo regional) — não volume por volume.
2. Conteúdo próprio completo (seção 5) que não seria igual trocando o nome da cidade.
3. Família visual atribuída e diferente das páginas vizinhas na malha (ver matriz e regra anti-repetição).
4. FAQ próprio, metadados próprios, schema verdadeiro, links internos ligados nos dois sentidos.
5. Ofertas/regras vigentes conferidas na fonte; logo original; CTA de briefing funcionando com contexto.
6. Checklist de homologação aprovado e registro da página preenchido (`registro-pagina.schema.json`).

Bairro ou segmento que ainda não passa nisso **vive como seção** dentro da página da cidade e vira página quando o sinal e o conteúdo justificarem. Consolidar/redirecionar página publicada só com diagnóstico (duplicada ou inútil de verdade) e decisão registrada — nunca apagar por impulso.

## 9. Priorização e ondas (resumo; detalhe no plano R1)

Capital + polos do interior em todos os estados (não só capitais), começando pelo Paraná (base), depois Sudeste/Sul, demais capitais e polos, então cidades médias e bairros estratégicos. Critérios combinados: população/densidade comercial, polo regional, distância da capital, intenção comercial dos segmentos, concorrência local, portfólio real e proximidade estratégica. Ordem e números validados com IBGE na integração, antes de publicar qualquer dado.

## 10. Medição e enriquecimento contínuo

- Search Console e Bing Webmaster: impressões, cliques, posição média e consultas por página; briefings/cadastros por página de origem; sinais de citação em IA quando observáveis.
- Página com impressão e pouco clique → melhorar título/resposta inicial. Clique sem briefing → prova, comparativo ou CTA mais contextual. Consulta nova recorrente → seção/FAQ nova; bairro/segmento com intenção própria → candidata a página.
- Revisão periódica de ofertas, portfólio, contexto e links. O que funciona numa cidade vira repertório no acervo — adaptado, nunca copiado.
- A malha é medida por **briefings e fechamentos**, não por quantidade de páginas no ar.

## 11. Riscos e limites

Doorway/duplicação (mitigado por elegibilidade + checklist + auditoria de similaridade antes de lote), páginas órfãs (interlinking obrigatório), presença fingida (proibida), dado sem fonte (só com fonte registrada), volume sem qualidade (cadência flexível), oferta desatualizada (fonte vigente única; mudança de oferta atualiza a malha inteira via motor, não página a página na mão).
