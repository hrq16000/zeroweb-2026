# Rede de conhecimento editorial — 0WEB

**Data:** 12/12/2026  
**Repositório:** `hrq16000/zeroweb-2026`  
**Protocolo:** `0WEB-CHAT-20261212-IA-REORG-R3-EDITORIAL-KNOWLEDGE`

## Arquitetura canônica

O catálogo mantém 32 registros versionados: 22 guias canônicos e 10 aliases históricos. Os 22 guias pertencem a sete páginas proprietárias:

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

Cada guia canônico é incorporado à página proprietária com âncora estável `#guia-<slug>`. Os 10 slugs redundantes ou antigos mantêm registros de alias com `canonicalSlug`, sem corpo editorial público. As rotas `/blog/:slug` preservam o endereço histórico por 301 e encaminham diretamente à âncora do guia canônico, preservando query string e UTMs. Aliases não aparecem no índice, na vitrine nem no sitemap.

## Saneamento editorial e consolidação — 14/12/2026

- Conteúdo público reescrito para remover depoimentos sem autorização, cases sem documentação, percentuais atribuídos sem fonte verificável, preços antigos e promessas de ranking, leads ou prazo.
- A matéria de cases foi substituída por um guia de metodologia de evidências: contexto, escopo, período, fonte, atribuição, limitações e autorização.
- Guias equivalentes de preço, site institucional versus landing page, sites robustos e checklists SEO foram consolidados em páginas canônicas; os endereços antigos continuam redirecionando.
- Os conteúdos de ROI usam fórmulas e dados do próprio negócio, sem apresentar exemplos inventados como resultados reais.
- Preços e condições comerciais só podem ser divulgados quando constarem na oferta aprovada e vigente. Fee, mídia, produção e terceiros devem permanecer discriminados.
- A regra editorial proíbe publicar depoimentos, métricas, clientes, certificações ou resultados sem evidência identificável e autorização adequada.

## Renderização e interligação

- O corpo editorial é Markdown versionado, renderizado como HTML semântico: headings, parágrafos, listas ordenadas e não ordenadas, tabelas, citações e links.
- HTML arbitrário e protocolos inseguros não são executados.
- Links internos antigos para `/blog/:slug` são normalizados para o serviço canônico e sua âncora, evitando saltos 301 internos.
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
