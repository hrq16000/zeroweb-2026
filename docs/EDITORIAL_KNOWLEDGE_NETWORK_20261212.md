# Rede de conhecimento editorial — 0WEB

**Data:** 12/12/2026  
**Repositório:** `hrq16000/zeroweb-2026`  
**Protocolo:** `0WEB-CHAT-20261212-IA-REORG-R3-EDITORIAL-KNOWLEDGE`

## Arquitetura canônica

O catálogo mantém **32 registros editoriais**: **22 guias canônicos** e **10 aliases históricos**. Todos os 32 registros e seus conteúdos permanecem preservados em `src/lib/blog-data.ts`. Os 22 guias canônicos pertencem a sete páginas proprietárias:

| Página canônica | Artigos |
|---|---:|
| `/servicos/criacao-de-sites` | 6 |
| `/servicos/marketing-digital` | 8 |
| `/servicos/landing-pages` | 2 |
| `/servicos/automacao-com-ia` | 2 |
| `/servicos/sistemas-web` | 2 |
| `/servicos/chatbot-whatsapp` | 1 |
| `/servicos/portfolio-empresarial` | 1 |
| **Total canônico** | **22** |

Cada guia canônico é incorporado à página proprietária com âncora estável `#guia-<slug>`. Os 10 aliases preservam os slugs e corpos históricos; seus textos e FAQs são anexados ao guia de destino sob a seção `Conteúdo histórico preservado`. A rota `/blog` permanece como hub editorial indexável e lista os guias canônicos, com cards que apontam diretamente às páginas proprietárias. As rotas legadas `/blog/:slug` redirecionam por 301 para a página proprietária e âncora correspondentes, preservando query string e UTMs. Os 10 aliases não são publicados como páginas independentes nem incluídos no sitemap.

## Limite editorial desta rodada — preservação integral

Esta rodada altera somente a arquitetura de descoberta, consolidação e interligação. **Não autoriza saneamento, exclusão, reescrita ou validação comercial do conteúdo público.**

Permanecem preservados, sem alteração nesta rodada:
- avaliações, depoimentos e prova social;
- métricas, percentuais, números e resultados publicados;
- cases, exemplos e narrativas de projetos;
- preços antigos, preços atuais e condições comerciais;
- promessas, ofertas e afirmações comerciais existentes.

Esses elementos podem ser inventariados e documentados como pendências de revisão. Nenhum deles deve ser removido, substituído, ocultado ou bloqueado por testes sem autorização específica posterior. A existência de um registro nesta documentação não representa validação factual ou comercial; significa apenas que o conteúdo foi mantido conforme o escopo aprovado.

Os testes desta rodada protegem a integridade estrutural do catálogo: quantidade de registros, relação entre aliases e destinos canônicos, associação aos serviços, presença dos corpos editoriais e FAQs, uso de registros canônicos nas superfícies de descoberta e preservação dos redirecionamentos. Não há gate que proíba métricas, depoimentos, preços ou alegações já existentes.

## Inventário de conteúdo preservado para revisão futura

Os itens abaixo permanecem publicados e sem alteração nesta rodada. O inventário não classifica a veracidade de cada afirmação; registra apenas onde a revisão documental poderá ocorrer depois, se autorizada.

| Fonte | Conteúdo a inventariar | Tratamento nesta rodada |
|---|---|---|
| `src/lib/blog-data.ts` | Títulos, preços, métricas, depoimentos, exemplos, cases e FAQs dos 30 artigos históricos | Corpos e metadados originais preservados; 10 URLs funcionam como aliases canônicos |
| `src/components/site/Hero.tsx` | Métricas, diferenciais e ofertas da Home | Sem alteração |
| `src/routes/sobre.tsx` | Histórico, números e afirmações institucionais | Sem alteração |
| `src/lib/thank-you-content.ts` | Preços, pacotes, condições e mensagens pós-conversão | Sem alteração |
| `src/lib/services-data.ts` | Preços, entregáveis, prazos, especificações e afirmações de serviço | Sem alteração |
| `src/config/portfolio-catalog.json` e `src/routes/portfolio.index.tsx` | Ratings, badges, métricas e narrativas de portfólio | Sem alteração |
| `src/routes/cases.index.tsx` | Cases, exemplos e resultados apresentados | Sem alteração |
| `src/lib/local-page-enrichment.ts`, `src/routes/bairros-cwb.$slug.tsx` e `src/routes/bairros-bh.$slug.tsx` | Conteúdo local, exemplos e indicadores por bairro | Sem alteração |

Nenhum item recebe selo de verificado ou de falso por esta documentação. A revisão futura deverá registrar fonte, período, autorização e responsável, sem alterar a publicação até existir decisão específica.

**Verificação de preservação:** comparação automatizada dos 30 slugs existentes na `main` confirmou igualdade integral dos campos `title`, `excerpt`, `content` e `faq` nos registros históricos da branch. Os 10 aliases mantêm esses campos e são incorporados aos guias de destino; os outros dois registros são guias adicionais.

## Renderização e interligação

- O corpo editorial é Markdown versionado, renderizado como HTML semântico: headings, parágrafos, listas ordenadas e não ordenadas, tabelas, citações e links.
- HTML arbitrário e protocolos inseguros não são executados.
- Links internos antigos para `/blog/:slug` são normalizados para o serviço canônico e sua âncora, evitando saltos 301 internos.
- `/blog` é um hub editorial indexável de descoberta; seus cards usam diretamente `/servicos/<serviço>#guia-<slug>`. As rotas individuais `/blog/:slug` ficam como compatibilidade por redirecionamento 301 para acessos históricos externos.
- Cada página de serviço expõe um índice de seus guias.
- Cada guia liga a outros artigos relevantes, dentro da mesma página ou em páginas proprietárias relacionadas.
- CTAs e links de diagnóstico permanecem no funil canônico da página de serviço.
- O JSON-LD de serviço já declara os artigos incorporados como partes do grafo da página.

## Pautas Skyscraper

O calendário `SKYSCRAPER_CALENDAR` contém 24 pautas/blueprints, não 24 artigos finalizados. O renderizador ainda produz tabelas-placeholder e texto-modelo que explicitamente exige edição com dados reais. Essas pautas não são incorporadas como artigos nem submetidas a sitemap. As rotas antigas são 301 para o serviço do respectivo pilar; quando esse serviço já possui conhecimento integrado, o destino aponta para `#conhecimento-integrado`.

## Sitemap

- `sitemap.xml` continua sendo o índice único.
- `sitemap-services.xml` inclui os serviços proprietários de conteúdo que não estejam já cobertos por `sitemap-solutions.xml`.
- As páginas canônicas são enviadas ao sitemap; os antigos artigos 301, hubs editoriais e RSS 410 não são enviados.
- A política não inventa `lastmod`; datas só devem ser declaradas quando houver evidência real de atualização.

## Evidência Search Console — 12/12/2026

Propriedade consultada: `https://0web.com.br/` (siteOwner).

Últimos 90 dias: **1.266 impressões, 14 cliques, CTR 1,11% e posição média 10,7**. A propriedade ainda tem baixa cobertura orgânica não relacionada à marca.

A inspeção de dez URLs encontrou cinco destinos de serviço em estados de descoberta/rastreamento sem indexação confirmada:
- Marketing digital: descoberta, ainda não indexada.
- Criação de sites: rastreada, ainda não indexada.
- Automação com IA: rastreada, ainda não indexada.
- Landing pages: descoberta, ainda não indexada.
- Chatbot WhatsApp: URL ainda desconhecida pelo Google.

O GSC ainda lista submissões antigas de `sitemap-blog.xml`, `sitemap-skyscraper.xml` e `sitemap-editorial.xml`. A `main` atual já remove esses arquivos do índice e responde 410 nos endpoints legados; o estado externo precisa ser atualizado após o release, com reenvio do índice canônico e remoção das submissões obsoletas.

## Limite operacional de Search Console

A leitura foi realizada pela conexão Advanced GSC (plano Free, somente leitura). A conexão GSC Wizard está sem assinatura ativa; portanto, a submissão/remoção de sitemaps não foi executada pelo conector. Após a publicação, executar essa etapa no Search Console ou reativar a integração de escrita.

**Regra:** sitemap é descoberta, não garantia de indexação. Priorizar conteúdo útil, links internos rastreáveis, canonical, HTTP 200, index,follow e inspeção posterior das páginas proprietárias.


## R4 — Interligação GEO e navegação contextual (14/12/2026)

- A página independente `/posicionamento-ia` recebe breadcrumb visual, BreadcrumbList JSON-LD e navegação contextual para Home, Soluções, SEO e Conteúdo, Inteligência Artificial, catálogo e briefing.
- O funil `/funil-geo-intelligence-360` recebe breadcrumb visual e estruturado, com retorno explícito à apresentação e caminhos para serviços, categorias e soluções. Continua `noindex,nofollow` por ser etapa de conversão.
- Home, catálogo de serviços, categorias SEO/IA, hub de soluções e páginas de serviços relacionados passam a apontar para a campanha e/ou briefing com UTMs internos consistentes.
- As categorias SEO/IA reutilizam o breadcrumb visual já centralizado pelo layout `/servicos`; não duplicar o componente.
- Os links de campanha mantêm a apresentação como destino indexável; o briefing permanece fora do sitemap.
- Não há promessa de ranking/citação em IA. O texto mantém GEO como estratégia complementar ao SEO.
