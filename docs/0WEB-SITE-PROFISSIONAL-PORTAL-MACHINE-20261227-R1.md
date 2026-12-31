# 0WEB Site Profissional — Máquina Digital 360 (R1)

Protocolo: 0WEB-SITE-PROFISSIONAL-PORTAL-MACHINE-20261227-R1

## Decisões do proprietário, 27/12/2026

- /site-profissional deve ser uma unidade de negócio autônoma dentro da 0WEB, massivamente focada em aquisição, criação, manutenção e conversão de sites próprios; não só uma landing.
- Benchmark funcional: [Site94](https://site94.com/), [diretório](https://site94.com/criar-site-para), [pizzaria](https://site94.com/criar-site-para/pizzaria), [assistência técnica](https://site94.com/criar-site-para/assistencia-tecnica-de-celular-notebook), [briefing](https://site94.com/criar). Diretório observado 66 nichos, páginas nacionais por nicho ligadas a cidades, casos de uso, comparação, FAQ e CTA. Briefing em seis passos com prévia lateral. O usuário quer cobertura maior e experiência bem parecida funcionalmente, sem copiar conteúdo, layout, identidade, marcas, assets ou código.
- Strivium é inspiração de direção artística coerente para home 0WEB, não copiar rua/portas. Cada nicho precisa de personalidade, movimento contextual, textura, imagens reais/autorizadas e acessibilidade. A página de anúncio tem prioridade de velocidade; complexidade pesada por opção/aba, nunca bloquear o CTA.
- Expandir SEO com muitas páginas úteis interligadas, termos de cabeça e cauda longa, sitemap e index on somente onde o conteúdo foi homologado; não limitar a pizzaria/assistência. A autoridade depende de relevância e rastreabilidade, não apenas contagem.
- Separação constitucional: A = portfólios e criação assistida pela 0WEB; B = site próprio criado pelo cliente sem IA obrigatória (motor determinístico, visual, personalizável e 100% funcional). Ver R4 20261225. C = ecommerce/delivery e outros módulos compartilhados, não confundir nem prometer inclusão no plano.
- Política comercial da R9: plano de site profissional a partir de R$ 99,99/mês, prévia gratuita, primeira mensalidade só após aprovar, sem taxa de instalação/fidelidade/multa no mensal. Domínio próprio do cliente preservado; benefício custeado após quarto mês, transferência gratuita após 12 meses de assinatura ativa, sem transferência automática antes. Direitos legais preservados. Módulos, prazo, registro e condições conforme oferta; não publicar geração em minutos, atualizações ilimitadas, garantia de vendas ou posicionamento enquanto não comprovados.

## Auditoria do estado inicial (main R8 6bd74f0 + R9 em curso)

- /sites tem nove categorias amplas (restaurantes, advocacia, imobiliárias, clínicas, oficinas, lojas, comércios, beleza, prestadores). Algumas rotas mostram protótipos com nomes comerciais exemplificativos em vez de página de captação; aparecem promessas de posição Google/prazo que precisam ser revistas. Não apagar nem redirecionar sem validar canonical e intenção existentes.
- /criacao-de-site-institucional/$cidade tem malha de capitais e diagnóstico; não duplicar intenção. Corrigir futuramente schema que sugere endereço físico em uma cidade sem comprovação.
- /site-profissional tem funil nativo e modal, UTM (cinco UTMs + GCLID + FBCLID), GEO e oferta. R8/R9 já em PR #745/#747; não alterar essa frente até QA concluir; evolução R10 empilhada sobre R9, merge somente depois da R9, sem prejudicar publicação.
- Self-service possui documentação R1–R4, não evidência de motor funcional completo no repositório examinado. Não confundir exemplo visual com editor, publicação ou transação implementados.

## Mapa de produto e execução

1. **R10 — Portal de aquisição.** Subárvore /site-profissional/segmentos, /site-profissional/segmentos/$ramo, /site-profissional/segmentos/$ramo/$cidade. Navegação própria com retorno à oferta, diretório pesquisável de 90+ ramos, três níveis de conteúdo. Conservar links da oferta e os sete parâmetros de campanha. Oferta e formulário nativo existentes, sem nova base ou envio de leads durante teste. Os ramos sem página dedicada são chamados para diagnóstico, sem URL vazia/404 em links do catálogo. O piloto valida dois ramos (pizzaria e assistência de celular/notebook) e dois municípios específicos por ramo, com casos reais Tapera Velha e OTI, conteúdo/FAQ exclusivos, demo interativa explicitamente não publicada, tabela honesta e caminhos relacionados. Sitemap gerado somente do registro aprovado.
2. **R11 — Catálogo editorial nacional.** Expandir por ondas: alimentação (padaria, sorveteria, hamburgueria, cafeteria, marmitaria, açaí), beleza (barbearia, cílios, manicure etc.), serviços (vidraçaria, manutenção, pintura, elétrica, construção), varejo, educação, turismo, saúde e profissões. Não criar páginas apenas com substituição de palavra; cada ramo terá serviços, casos de uso, contexto, perguntas, design e links. Conteúdo regulado (saúde, advocacia, etc.) revisado. Aumentar cobertura acima dos 66 segmentos da referência. Publicar individualmente/quando gates verdes.
3. **R12 — Malha cidade × ramo.** Catálogo oficial IBGE, IDs estáveis, slugs estado/cidade sem ambiguidade, localização automática compartilhada pelo Core/corrigível. Separar intenção cidade geral × ramo nacional × ramo local. Curadoria de demanda, evidências locais e conteúdo próprio. Adicionar conjuntos em lotes segundo Search Console, sem fake endereço, sem doorways, sem product claims falsos. Canonical próprio, breadcrumbs, Service/areaServed, FAQ visível/schema, OG, sitemap e bidirectional links. Páginas não homologadas permanecem ausentes/404 (sem sitemap), não meras páginas de busca.
4. **R13 — Prévia determinística.** Formulário por etapas, segmento escolhido antes do briefing, nome e mídia do cliente quando pertinente, GEO automática, campos condicionais, seleção de identidade/layout e módulos. Preview responsivo interativo com dados autorizados, isolado (não indexável até publish), teste dos CTAs em sandbox. Não prometer geração na hora até homologação ponta a ponta. Sem IA obrigatória; não consumir créditos do usuário. Não criar outro motor paralelo se há infraestrutura compartilhada.
5. **R14 — Editor e ativação.** Modelo versionado de configuração/tema/componentes, edição visual, histórico, autosave, persistência/backup/rollback, publicação em endereço hospedado HTTPS com domínio opcional, domínio próprio separado do benefício, ciclo mensal só após aprovação, cancelamento sem multa, acesso a arquivos conforme oferta. Multi-tenant por identificador, RLS/access control, reserva de slugs, DNS/SSL e migração seguros, uploads autenticados, não publicar contatos sem aprovação. Integração pagamento somente em ambiente isolado e após validação comercial; nunca efetuar cobrança real em QA. Admin Master com recursos e políticas canônicas; EncontreUm Core para recursos compartilhados. Pagamentos, DNS e banco exigem governança.
6. **R15 — Máquina de crescimento.** Medição evento→qualificação→prévia aprovada→ativação real (não pageviews como venda), origem/UTM e consentimento; painel por nicho/cidade, conteúdos/SEO, Search Console, tarefas por fluxo, base de dados sem duplicidade, suporte e satisfação. Páginas novas via catálogo governado, deploy seguro em lotes. Campanhas somente quando alinhadas às regras das plataformas.

## Homologação e prioridades

- R9 em andamento; manter MAIN e publicação estáveis. R10 branch separada, base R9, não merge antes da R9.
- Cada página: HTTP 200, 1 H1, title/description/canonical únicos e úteis, index/follow, sitemap, FAQ/schema visível, imagem própria, sem contato público da 0WEB, sete UTMs, funil único, sem lead real. Rotas inexistentes 404 sem sitemap. No piloto 2 nichos × 2 cidades + diretório = 7 novas URLs elegíveis apenas após confirmação e publicação.
- QA 320/390/768/1440, CTA visível na primeira dobra mobile, sem overflow/erro, keyboard/foco, contraste, reduced motion, comparação/demo funcional sem chamadas externas. Lighthouse sem afrouxar gates (LCP alvo <=2,5 s), CI e pós-main, Lovable sync e URL pública verificada. Os 90+ ramos no diretório são opções de aquisição, não total de páginas dedicadas publicadas. Expor somente o que está funcional.

## Reconciliação com R9 e R11 publicadas
- Main de referência a081f8c78b5d062999de62cae4da3abe4090ca3a; R9 oferta Brasil e R11 Galeria Viva preservadas.
- Plano R$ 99,99/mês, sem instalação/fidelidade; prévia gratuita, site pronto para aprovação até 2 dias corridos após briefing completo; publicação após aprovação. Páginas de ramo/cidade e FAQ refletem a mesma oferta.
- Navegação adicional Ramos no header e link de descoberta ao portal, preservando UTM e fluxo principal.
- Nenhuma mudança no registro de leads, consentimento, dados, campanhas ou contato.

### Homologação local da reconciliação (27/12, 23h50 BRT)

- 48 testes / 392 asserções aprovados, build + postbuild (687 arquivos), auditoria de bundle público sem segredos/contatos operacionais.
- 16 combinações de rota/largura aprovadas, 7 URLs em sitemap, 2 inválidas HTTP 404, 91 ramos pesquisáveis. SEO, canonicals, 7/8 FAQs, sete identificadores de campanha, CTA acima da dobra, sem overflow ou violações axe graves/críticas.
- Regressão da Galeria Viva: 4 larguras, 11 projetos, filtros, trilhos e vídeo somente após play. Landing e obrigado em 390/1440, navegação Ramos → Pizzaria com campanha preservada, funil sintético até CTA final sem POST de lead.
- Aguardar CI no SHA reconciliado, performance móvel, merge, CI pós-main, sincronização Lovable e comprovação no domínio oficial. Até lá, as sete rotas não são declaradas publicadas.

---

# Auditoria R4 — Malha comercial da 0WEB (30/12/2026)

Protocolo: `0WEB-EXPERIENCIA-COMERCIAL-360-20261229-R4-QWEN`
Referência: issue [#769](https://github.com/hrq16000/zeroweb-2026/issues/769) (Benchmark Avow, 29/12/2026).

- Base auditada: `main` `36b0d846c16ad476965a2e16fb72092b3001fe48` (merge PR #763, 29/12 18h47 BRT) — confirmada por `git log` no clone antes de iniciar.
- Branch exclusiva: `audit/0web-commercial-navigation-r4-qwen-20261229`.
- Frentes preservadas sem toque: PR #767 (R3 cinematográfica, aberta) e PR #768 (conciliação Muse, aberta, docs). Nenhum arquivo delas foi alterado. Home, landings, CSS, Quiz, Pixel, consentimento, preços, dados, DNS, infraestrutura e workflows globais permanecem intactos.
- Escopo de escrita desta rodada: este documento + `tests/commerce/commercial-navigation-mesh.test.mjs` (validador puro). Correções de runtime ficam registradas como proposta de patch, sem aplicação.
- Leituras obrigatórias cumpridas: `AGENTS.md` (regras R1–R4, mandato 11/12, política enxuta 02/12, diretriz de descoberta 03/12, contato comercial 10/12, localização 14/12), `docs/PORTAL_ARCHITECTURE.md` (canônico, §§1–33), este documento R1, `docs/0WEB_EXECUTION_CONTRACT.md` (roteador AGENTS). Auditoria sem alteração visual: skills de portfólio/experience não se aplicam; nenhum gate de portfólio foi executado por não haver mudança em `/portfolio`.

## 1. Fontes de verdade identificadas (antes de qualquer refatoração)

A malha comercial **não tem um catálogo único**. Existem camadas com responsabilidades distintas; qualquer refatoração deve partir delas, não criar paralelo:

| Camada | Arquivo | Papel | Estado |
|---|---|---|---|
| Rotas reais | `src/routeTree.gen.ts` | 494 chaves de path (304 arquivos de rota verificados pelo gate) | gerado pelo router; fonte canônica de existência de rota |
| Catálogo vivo (loja) | tabela `services` (Supabase) via `src/lib/services-nav.functions.ts` e `services-public.functions.ts` | menu, footer, destaques da home, sitemap, vitrine, produto; flags `show_in_menu/footer/home_featured/sitemap`, `is_solution`, `price`, `is_active` | **não verificável localmente** (sem credenciais); fallback editorial explícito |
| Catálogo editorial estático | `src/lib/services-data.ts` | 19 slugs com título/H1/FAQ/processo/benefícios; dirige malha geo `/{cidade}/{serviço}`, redirects `/$service`, relacionados e fallback do sitemap | versionado; `GEO_SERVICE_SLUGS` = 8 |
| Famílias comerciais | `src/lib/service-commercial-scope.ts` → `COMMERCIAL_FAMILIES` | 6 famílias canônicas com slug de destino e pontos a confirmar | contrato institucional existente; reutilizado, não duplicado |
| Hubs de categoria | `src/lib/service-categories.ts` | 5 hubs `/servicos/categoria/{seo,ia,automacao,trafego-pago,criacao-de-sites}` | versionado; entra no sitemap-pages |
| Diretório de ramos | `src/lib/site-profissional/segment-portal.ts` | 91 ramos em 5 grupos; 2 editoriais publicados (pizzaria, assistência celular/notebook); 4 cidades; 7 URLs elegíveis | piloto R10; `portalSegmentPaths` deriva só dos editoriais |
| Verticais `/sites` | `src/routes/sites.$vertical.tsx` → `VERTICALS` | 9 verticais; 3 renderizam protótipo de cliente fictício | ver F02 |
| Capitais institucionais | `src/lib/capitais.ts` (27) + `local_pages` (DB) | malha `/criacao-de-site-institucional/$cidade`; publicação governada por `sitemap-publication-policy.ts` | DB não verificável localmente |
| Cidades geo | `src/lib/geo-data.ts` (14) × 8 serviços = 112 combinações | 12 com evidência editorial (`geo-service-indexability.ts`) → index+sitemap; 100 noindex,follow acessíveis | conservador por desenho |
| Cluster editorial | `src/lib/sites-robustos.ts` | 1 pilar + 5 satélites `/sites-robustos/*` | interligação ida/volta presente |
| Sitemaps | `src/routes/sitemap[.]xml.ts` (índice, 11 filhos) + especializados | pages, services, solutions, institucional, cities, city-services, cases, marketplace, bairros, portfolio | blog/editorial/skyscraper aposentados com 410 |
| Gates existentes | `scripts/validate-portal-architecture.mjs`, `validate-canonicals.mjs`, `validate-breadcrumbs.mjs`, `validate-route-files.mjs`, `validate-navigation.mjs` (produção), `validate-sitemaps.mjs` (produção) | fronteiras, canonicals, breadcrumbs, rotas, navegação/SEO | reutilizados nesta auditoria (§8) |

**Regra de ouro confirmada:** o catálogo vivo é o banco; o arquivo editorial é fallback e conteúdo. `listServicesNav` exclui soluções de menu/footer/featured/sitemap de serviços (elas vivem em `/solucoes`); `getServicePublic` cai para `SERVICES[slug]` quando o banco falha; `RETIRED_SERVICE_SLUGS = {"site-24h"}` na vitrine. Não criar outro motor nem duplicar catálogo (cumprido: o validador novo apenas lê estas fontes).

## 2. Inventário da malha comercial por família

Separação constitucional do R1 preservada na leitura: **A** = portfólios/criação assistida; **B** = criação autônoma (motor determinístico); **C** = ecommerce/delivery e módulos compartilhados; motor EncontreUm = infraestrutura compartilhada em repositório próprio (contrato de localização universal referenciado no AGENTS; não auditado aqui).

### A1. Criação assistida institucional (agência)

| Rota | Tipo | CTA/funil | Canonical | Indexação | Sitemap |
|---|---|---|---|---|---|
| `/` | literal | funil institucional (modal `FunnelCTAButton` → `funnel-common`/`funnel-service`; fallback `/contato`) | próprio | index | pages |
| `/servicos` | literal (layout+index) | vitrine: `AddToCartButton` por card; multi-variante → "Escolher plano"; busca enxuta | próprio; paginação `?page=N` com prev/next; filtros `q/cat/sort` noindex,follow | index (filtros não) | pages |
| `/servicos/$slug` | dinâmico (DB + fallback editorial) | `price>0` → `ProductActionGate`/compra; senão `ServiceCTA` consultivo; relacionados editoriais + IA; guias editoriais embutidos (§33) | próprio por slug | index,follow | services (DB `show_in_sitemap`; fallback `ALL_SERVICE_SLUGS`) |
| `/servicos/site-express` | literal transacional | `ServicePurchasePanel`/`ProductActionGate`, R$ 499 (`SITE_EXPRESS_PRICE`) | próprio | index | services (DB) |
| `/servicos/site-pro` | literal consultivo (`IntentLanding`) | funil `site-pro`, "a partir de R$ 7.900" | próprio | index | services (DB; **fora do fallback editorial**) |
| `/servicos/presenca-digital` | literal transacional | `ServicePurchasePanel`/`ProductActionGate` | próprio | index | services (DB) |
| `/servicos/google-meu-negocio` | literal transacional | variantes `plano-unico`/`plano-pro` via `AddToCartButton` | próprio | index | services (DB) |
| `/servicos/gestao-redes-sociais` | literal misto | planos fixos R$ 150/300 via carrinho; consultivo via `FunnelCTAButton`; `SOCIAL_MEDIA_CATALOG` sobrescreve a linha DB | próprio | index | services (DB) |
| `/servicos/consultoria`, `/servicos/trafego-pago` | literais consultivos (`IntentLanding`) | `funnel-service`, ofertas `planejamento-digital`/`diagnostico-gratuito` | próprio | index | services (DB) |
| `/servicos/trafego-pago-local` | literal consultivo | funil; `LOCAL_TRAFFIC_OFFER` mínimo R$ 499/mês | próprio | index | services (DB) |
| `/servicos/marketplace`, `/servicos/parceiros` | literais | `FunnelCTAButton` (cadastro/parceria) | próprio | index | services (DB) |
| `/servicos/categoria/$slug` | dinâmico (5 hubs) | cards → produto; GEO briefing; categoria complementar | próprio | index; hub inexistente → 404 noindex | pages (spread `SERVICE_CATEGORY_HUBS`) |
| `/solucoes` | literal (DB `isSolution`) | `ServiceCTA`/funil; passagem para compra termina em `/servicos/<slug>` | próprio | index | solutions |
| `/checkout`, `/obrigado`, `/pedido/$id` | literais operacionais | checkout assistido anônimo ou Stripe; protocolo server-side | próprio | **noindex,nofollow** | fora (correto) |
| `/categoria/$slug`, `/profissional/$slug`, `/empresa/$slug`, `/marketplace` | dinâmicos/literal (marketplace de profissionais) | cadastro/perfil; `/marketplace` 301 → `/servicos/marketplace` | próprio | index condicional (categoria vazia noindex) | marketplace |
| `/planos`, `/planos-comparativo`, `/calculadora-orcamento` | literais | funil com contexto de plano; comparativo START/PRO/ENTERPRISE | próprio | index | pages |
| `/presenca-web-essencial` | literal (pacote de entrada) | funil próprio do pacote; chrome próprio | próprio | index | pages |
| `/posicionamento-ia`, `/funil-geo-intelligence-360` | literal/raw HTML + funil | briefing GEO; breadcrumb institucional injetado | próprio | index (landing) / funil noindex | pages (landing) |
| `/solicitar-diagnostico`, `/solicitar-orcamento`, `/contato`, `/captacao` | literais | funil institucional (`FunnelRunner`/intent allowlist) | próprio | index | pages/marketplace |
| Redirects 301 | `/$service` (só slugs editoriais), `/criacao-sites`, `/marketplace`, `/presenca-digital`, `/automacao`, `/consultoria`, `/desenvolvimento`, `/google-meu-negocio`, `/ia`, `/landing-pages`, `/parceiros`, `/redes-sociais`, `/seo`, `/trafego-pago`, `/trafego-pago-local`, `/portifolio`, `/blog*` | 301 → canônico | — | — | — |

### A2. Site Profissional — assinatura R$ 99,99/mês (unidade autônoma)

| Rota | Tipo | CTA/funil | Canonical | Indexação | Sitemap |
|---|---|---|---|---|---|
| `/site-profissional` | literal | funil nativo `/api/public/site-profissional` (GET `nativeStep` HTML sem JS; POST form) + `SiteQuiz` modal; 7 UTMs preservados | próprio | index,follow | pages (0.95) |
| `/site-profissional/segmentos` | literal (diretório) | 91 ramos pesquisáveis; publicado → página; não publicado → diagnóstico nativo com `utm_content=segmento_<slug>` | próprio | index,follow | pages (via `portalSegmentPaths`) |
| `/site-profissional/segmentos/$ramo` | dinâmico restrito | só 2 editoriais; desconhecido → `notFound()` 404 | próprio | index,follow; 404 noindex | pages (2 URLs) |
| `/site-profissional/segmentos/$ramo/$cidade` | dinâmico restrito | 4 cidades com par IBGE validado; desconhecido → 404 | próprio | index,follow | pages (4 URLs) |
| `/site-profissional/obrigado` | literal | confirmação do funil nativo | próprio | operacional | fora |
| Casos reais | `/portfolio/tapera-velha` (projeto público) e `otecnicodeinformatica.com.br` (ecossistema, externo) | link no editorial com caption honesta | — | — | — |

Navegação própria do portal (`PortalNav`/`PortalFooter`): Ramos, Plano (`#pedido`), Projetos (`#projetos`), retorno à oferta e ao portal 0WEB; breadcrumb visível + `BreadcrumbList`; relacionados (outro ramo publicado + hub + oferta); cidades irmãs; tabela comparativa honesta; demo interativa rotulada como não publicada. **Oferta R9 intacta** (prévia grátis, paga só após aprovar, até 2 dias corridos após briefing completo, sem instalação/fidelidade, domínio após 4º mês/transferência após 12 meses).

### A3. Oferta relâmpago R$ 90/ano (frente R2/R3 — não tocar)

`/site-90-por-ano`: literal, **noindex,follow**, canonical próprio, **fora do sitemap** (correto para campanha com 5 fechamentos). Quiz/Pixel/consentimento próprios. PR #767 (R3) e #768 (docs) abertas; esta auditoria não altera nenhum arquivo dessa frente.

### B. Criação autônoma (self-service)

Documentação R1–R4 (`docs/0WEB-SELF-SERVICE-WEBSITE-BUILDER-20261225-R*.md`) existe; **nenhuma rota ou motor funcional de criação autônoma foi encontrado em `src/routes`** (busca por `self-service|criar-site|builder` não retornou rota pública). Confirmado o alerta do R1: não confundir exemplo visual com editor/publicação/transação implementados. A família B não deve aparecer na navegação como serviço disponível enquanto o motor não existir.

### C. Ecommerce/delivery e módulos compartilhados

- Produtos 0WEB: `/servicos/loja-virtual`, `/servicos/catalogo-digital` (catálogo editorial; resolução via DB/fallback).
- Delivery transacional é **capacidade de cliente separada** (`docs/DELIVERY_*`, `clientKey`/`storeId` isolados, `DELIVERY_READY=BLOCKED` até prova real); não transforma `/portfolio` em loja nem reusa `/servicos`. Rotas de pedido de cliente existem em zona própria; fora do escopo desta malha institucional.
- "Loja virtual" também é ramo do diretório de segmentos (não publicado → diagnóstico) e categoria de hub (`automacao` match `e-commerce`). Três sentidos distintos do mesmo termo — ver F10.

### D. Crescimento (SEO, tráfego, social, GMB, IA, sistemas, marca, conteúdo, mídia)

19 slugs editoriais + landings literais da tabela A1; 6 famílias canônicas (`COMMERCIAL_FAMILIES`): web→`criacao-de-sites`, search→`seo`, ads→`trafego-pago`, social→`gestao-redes-sociais`, automation→`automacao-com-ia`, brand→`identidade-visual`. Malha geo: 14 cidades × 8 serviços, 12 combinações com evidência (Curitiba/RMC + SP/BH para criação; landing pages só onde há projeto real). Artigos editoriais vivem dentro de `/servicos/:slug#guia-<slug>` (§33); `/blog*` responde 301.

## 3. Rota existente × serviço comercial disponível

Distinção exigida pelo protocolo, com evidência:

1. **Rota ≠ produto comprável.** `/servicos/site-pro`, `/servicos/consultoria`, `/servicos/trafego-pago` existem como rotas literais consultivas (preço "a partir de" no copy, sem carrinho). A disponibilidade comercial efetiva (menu, vitrine, sitemap, preço publicado) depende da linha `services` no banco — **não verificada nesta rodada** (sem credenciais; nenhuma consulta paga realizada).
2. **Slugs só-DB.** `RECOVERED_COVERS` referencia `site-profissional-197` (`services-public.functions.ts:347`) — evidência de serviço cadastrado no banco sem entrada editorial estática. `landing-page` (singular) é alias legado de capa. Menu/footer/featured da home são 100% DB (`listServicesNav`); com banco indisponível retornam vazios (menu degrada, não quebra).
3. **Slugs editoriais sem rota literal** (ex.: `cartao-digital`, `catalogo-digital`, `identidade-visual`, `portfolio-empresarial`, `ebook-profissional`, `videos-empresariais`, `comunicacao-visual`, `outdoor-digital`, `sistemas-web`, `desenvolvimento-saas`, `chatbot-whatsapp`, `marketing-digital`, `loja-virtual`, `landing-pages`, `automacao-com-ia`, `seo`, `criacao-de-sites`): resolvem por `/servicos/$slug` com fallback de arquivo (`getServicePublic` → `SERVICES[slug]`), mas **não têm página dedicada garantida quando o banco está ativo e a linha não existe** (`service=null` → 404). O sitemap fallback (`ALL_SERVICE_SLUGS`) pode listar slug que o banco ativo não publica — risco de 404 em sitemap no modo degradado (ver F06 para o caso concreto do 301).
4. **Aposentado com redirect.** `site-24h` ("Site Express Legado") está em `RETIRED_SERVICE_SLUGS` (vitrine) e recebe 301 → `/servicos/site-express` no `beforeLoad` de `/servicos/$slug`. Correto na navegação; incorreto no fallback do sitemap (F06).
5. **Ramos do diretório ≠ páginas publicadas.** 91 ramos são opções de aquisição; só 2 têm página dedicada. Os demais chamam diagnóstico nativo — sem URL vazia/404 (confirmado pelo validador).
6. **Família B (autônoma) não é serviço disponível** — apenas roadmap (§2.B).

## 4. Matriz de evidências — achados priorizados

Cada achado cita arquivo:linha da base `36b0d846`. "Patch" é proposta registrada, **não aplicada** nesta rodada.

| ID | Pri | Achado | Evidência | Patch proposto (próxima fase) |
|---|---|---|---|---|
| F01 | P0 | Chrome institucional não expõe o portal Site Profissional nem as famílias `/sites`, `/sites-robustos`, `/criacao-de-site-institucional`. Home, Header, Footer e mapa-do-site não têm nenhum link para eles; o portal só é descoberto por sitemap, campanha ou link de mão única | `src/routes/index.tsx` (sem `/site-profissional`); `Header.tsx:21-33` (nav só Início/Soluções/Portfólio/Sobre + dropdown DB); `Footer.tsx:16-41`; `mapa-do-site.tsx:53-100` | Adicionar entrada "Site Profissional" (família de criação) no dropdown do Header e no Footer; bloco de famílias na home apontando `/site-profissional`, `/sites`, `/servicos`; seção "Criação de sites" no mapa-do-site. Micro-PR própria, sem tocar Quiz/Pixel/oferta |
| F02 | P0 | `/sites/restaurantes`, `/sites/advocacia`, `/sites/clinicas` renderizam `PrototypeSite`: clientes fictícios ("casa nativa", "Almeida & Torres", "integra"), fotos Unsplash hotlinkadas, CTA "Reservar uma mesa"/"Agendar avaliação" → `/contato` institucional sem contexto, sem Header/Footer 0WEB, sem retorno. Estão indexáveis e no sitemap. Copy promete "Apareça em 1º lugar" e "Landing pronta em 24h" | `sites.$vertical.tsx:26,34,259-260,330,349-400`; `sitemap-pages[.]xml.ts` (3 URLs) | Substituir protótipo por página de captação institucional do segmento (reaproveitar `SegmentAcquisition`/editorial quando existir, ou hub com diagnóstico + casos reais do `/portfolio`); remover promessa de posição e prazo de 24h; manter canonical/sitemap. Decidir antes: despublicar do sitemap até homologar (R1 já proíbe página vazia/doorway) |
| F03 | P1 | `/sites/beleza` está fora do `sitemap-pages` (8 de 9 verticais listadas); página indexável e linkada pelo hub, órfã de sitemap | `sites.$vertical.tsx:154` (beleza); `sitemap-pages[.]xml.ts` (sem beleza) | Incluir `path: "/sites/beleza"` no sitemap-pages (1 linha) ou derivar a lista de `VERTICAL_LIST` para nunca divergir |
| F04 | P1 | `VerticalHub` (`/sites/$vertical` não-protótipo) não tem breadcrumb visível, retorno ao hub `/sites` nem verticais relacionadas — só `BreadcrumbList` JSON-LD. Header/Footer não incluem `/sites`, então a página é beco sem saída de navegação | `sites.$vertical.tsx:257-346` (sem `<Breadcrumbs>`/`to="/sites"`; o único `to="/sites"` está no `notFoundComponent:240`) | Adicionar `<Breadcrumbs items={[{name:"Sites por segmento",path:"/sites"},{name:v.name}]}/>` + grade "Outros segmentos" + link para o plano Site Profissional quando houver ramo dedicado |
| F05 | P1 | Interligação de mão única: `/site-profissional` → `/sites/comercios`, `/sites/prestadores-de-servicos`, `/sites/restaurantes` (este último é protótipo, F02). Nenhuma vertical aponta de volta ao plano R$ 99,99/mês; verticais recomendam só Site Express R$ 499 avulso, sem comparar os modelos | `site-profissional.tsx:755,766,777`; `sites.$vertical.tsx` (services só `/servicos/*`) | Via de mão dupla: card "Site Profissional mensal" nas verticais + link do portal para o hub `/sites`; comparativo honesto avulso × assinatura (reaproveitar tabela do `SegmentAcquisition`) |
| F06 | P1 | Fallback do `sitemap-services` usa `ALL_SERVICE_SLUGS` sem filtrar aposentados: com banco indisponível, `/servicos/site-24h` (301) entra no sitemap | `sitemap-services[.]xml.ts:26`; `services-data.ts` (site-24h); `servicos.$slug.tsx:84-87`; `services-public.functions.ts:341` | Filtrar `RETIRED_SERVICE_SLUGS` no fallback (reutilizar o Set existente) ou excluir `site-24h` de `ALL_SERVICE_SLUGS` mantendo o redirect |
| F07 | P1 | Drift do gate: `validate-portal-architecture.mjs` valida a home em `HomeExperienceV2.tsx`, componente **órfão** (nenhum import em `src/`). A home viva (`index.tsx` + `HomeAgencyExperienceR1` + `FeaturedServices`) não é protegida pelo gate; o rótulo canônico "Loja de Serviços" não existe mais na home viva | `validate-portal-architecture.mjs:32,115-118`; grep de imports vazio; `FeaturedServices.tsx:48` (`to="/servicos"`); `index.tsx:295` ("Soluções para começar") | Apontar `homePath` para os arquivos vivos (ou checar `index.tsx` + `FeaturedServices` + `HomeAgencyExperienceR1`); atualizar rótulo esperado para "Catálogo de Serviços". Não remover o componente órfão sem decisão de preservação |
| F08 | P1 | Validador de navegação desatualizado pós-§33: `KEY_PAGES` e `seoSamples` esperam `/blog` 200, mas `/blog` é 301 → `/servicos`. Mapa-do-site linka `/blog`, 6 hubs `/blog/*`, `/marketplace`, `/parceiros` — todos 301 | `validate-navigation.mjs:48,138`; `blog.index.tsx:17-19`; `mapa-do-site.tsx:61-75` | Atualizar `KEY_PAGES`/`seoSamples` (trocar `/blog` por `/servicos` ou aceitar 301 com destino); no mapa-do-site, trocar destinos 301 pelos canônicos e listar as famílias de criação (F01) |
| F09 | P1 | Páginas de capital declaram `ProfessionalService` com `PostalAddress` (addressLocality = capital) sem endereço comprovado — sugere presença física em 27 cidades. Já alertado no R1, permanece | `criacao-de-site-institucional.$cidade.tsx:106-119` | Trocar para `Service` + `areaServed` (como no `segment-portal-seo.ts`), ou `Organization` com `areaServed`; manter breadcrumb/FAQ. Patch de schema, sem tocar conteúdo |
| F10 | P2 | Conflitos de nomes: "Site START" (comparativo) = "Site Express" = legado `site-24h`; "Site PRO" (R$ 7.900 avulso) × "Site Profissional" (R$ 99,99/mês); "Essencial" (`/planos` R$ 1.490) × "Presença Web Essencial"; "marketplace" diretório de profissionais × produto `/servicos/marketplace`; "Loja virtual" produto × ramo × módulo delivery | `planos-comparativo.tsx:27-33`; `servicos.site-pro.tsx`; `planos.tsx:17-18`; `categoria.$slug.tsx`; `segment-portal.ts` (ramo Loja virtual) | Glossário canônico de nomes comerciais (doc) + alinhamento de rótulos nas páginas; não renomear slugs/URLs sem plano de 301. Decisão comercial do proprietário antes de qualquer mudança de preço/escopo |
| F11 | P2 | Duplicação de intenção SEO "criação de sites" entre `/servicos/criacao-de-sites`, `/servicos/site-express`, `/servicos/site-pro`, `/site-profissional`, `/criacao-de-site-institucional` (+27 capitais), `/sites-robustos` (+5), `/sites/*` (9), `/presenca-web-essencial`, geo `/{cidade}/{serviço}` (12 indexáveis). Cada um tem canonical próprio (correto), mas falta hub comparativo que organize a intenção; `/planos-comparativo` cobre só START/PRO/ENTERPRISE | rotas da tabela A1/A2; `planos-comparativo.tsx:25-52` | Hub "Criar meu site" (página única comparando assistido avulso × assinatura × pacote × autônomo futuro) com links bidirecionais; consolidar sobreposições por canonical/301 apenas com evidência de intenção, sem apagar conteúdo aprovado |
| F12 | P2 | Detalhes de consistência: FAQ nacional repetido no schema `FAQPage` das páginas de cidade (mesmo ramo); breadcrumb do portal com `aria-label="Caminho da página"` vs convenção `"Breadcrumb"` do resto do site; `/privacidade` (noindex) × `/politica-privacidade` (indexável) com intenção sobreposta | `segment-portal-seo.ts` (FAQPage usa `segment.faq`); `SegmentPortal.tsx:179`; `privacidade.tsx:18`; `Footer.tsx:37` | FAQ local próprio por cidade (ou remover FAQPage da cidade e manter no ramo); padronizar aria-label; decidir canonical único de privacidade (301 do noindex para o indexável) |
| F13 | P2 | `trafego-pago` é slug de família canônica sem entrada no catálogo editorial estático (sem problems/benefits/FAQ/geo/related estáticos); existe só como rota literal + DB | `service-commercial-scope.ts` (ads→trafego-pago); `services-data.ts` (ausente); teste bun existente aceita catálogo OU routeTree | Adicionar entrada editorial `trafego-pago` ao `services-data.ts` (conteúdo próprio) ou documentar a exceção no contrato de famílias |
| F14 | P2 | Claims a revisar em blocos de interlinkagem: "SEO e primeiras posições no Google", "Diagnóstico gratuito em até 24h", "Presença Digital … a partir de R$399/mês" (preço não confirmado contra o banco nesta rodada) | `RelatedLinksGrid.tsx` (ALL: seo, contato, presenca-digital) | Revisar redação para promessa honesta (indexação/posição decididas pelo buscador) e confirmar preço no painel; não alterar preço por inferência |
| F15 | info | `sitemap-institucional` usa `lastmod=today` sintético no pilar, enquanto o índice declara não usar frescor sintético | `sitemap-institucional[.]xml.ts:13,49` | Usar data real de atualização do conteúdo ou omitir lastmod do pilar |
| F16 | info | Gate de canonicals acusa 5 declarações de canonical em `portfolio.$slug.tsx` (aviso pré-existente, branches condicionais) | saída de `validate-canonicals.mjs` nesta rodada | Revisar se as branches são mutuamente exclusivas; sem erro, apenas aviso |

**Confirmações positivas (contratos que valem hoje, verificados pelo validador novo + gates):** 7 URLs do portal derivadas só do registro aprovado; 404 real para ramo/cidade inexistente; pares IBGE oficiais (4107652, 4106902, 4125506) conferidos contra `municipios.json`; 91 ramos com slugs únicos; 7 parâmetros de campanha preservados sem dados pessoais; funil nativo sem `wa.me`/`tel:` no bundle; casos reais resolvem (`/portfolio/tapera-velha` via rota dinâmica; OTI externo) e imagens existem; loja separada do institucional (`isLojaArea` em Header/Footer; `ProductActionGate` × `ServiceCTA`; carrinho unitário); transacionais noindex,nofollow; oferta relâmpago noindex e fora do sitemap; home2/home3 noindex; sitemaps aposentados 410; 14 redirects legados com 301 e destino real; `/$service` só redireciona slug editorial; capitais com retorno ao índice e irmãs; cluster robustos ida/volta; produto com relacionados + malha geo; canonicals no host canônico sem www/http; rotas dinâmicas sem canonical estático.

## 5. Arquitetura mínima de navegação proposta (não aplicada)

Objetivo: `home → família → serviço → ramo → caso real → funil`, com **retorno e caminhos relacionados em todos os níveis**, sem misturar A (assistido), B (autônomo), C (ecommerce/delivery) e motor EncontreUm.

```
/ (home institucional)
├─ Famílias (COMMERCIAL_FAMILIES + portal de criação)
│  ├─ "Criar meu site" → hub comparativo (F11)
│  │  ├─ Assistido avulso: /servicos/criacao-de-sites, /servicos/site-express, /servicos/site-pro
│  │  ├─ Assinatura: /site-profissional ── /site-profissional/segmentos (91 ramos)
│  │  │     └─ ramo dedicado → /segmentos/$ramo → cidade → caso real → funil nativo
│  │  ├─ Pacote: /presenca-web-essencial
│  │  ├─ Por segmento: /sites → /sites/$vertical (captação, não protótipo)
│  │  ├─ Editorial: /sites-robustos, /criacao-de-site-institucional (+capitais)
│  │  └─ Autônomo (B): somente quando o motor existir — hoje, roadmap
│  ├─ "Ser encontrado" → /servicos/categoria/seo → /servicos/seo, /servicos/google-meu-negocio
│  ├─ "Anunciar" → /servicos/categoria/trafego-pago → /servicos/trafego-pago(-local)
│  ├─ "Redes e conteúdo" → /servicos/gestao-redes-sociais (+ ofertas de artes)
│  ├─ "IA e sistemas" → /servicos/categoria/ia → automacao-com-ia, chatbot, saas, sistemas
│  └─ "Marca e mídia" → identidade-visual, comunicação visual, vídeos, outdoor
├─ /servicos (Catálogo de Serviços — loja, compra direta)
├─ /solucoes (editorial consultivo → termina em /servicos/<slug>)
├─ /portfolio (galeria) → /portfolio/:slug (caso real, funil do cliente)
└─ Funil institucional (modal canônico; fallback /contato)
```

Regras da arquitetura mínima:

1. **Uma decisão por nível.** Família organiza a intenção; serviço/produto fecha escopo; ramo contextualiza; caso prova; funil captura. Não duplicar a loja na home nem a galeria na loja (PORTAL_ARCHITECTURE §§1–7).
2. **Retorno obrigatório.** Toda página folha tem breadcrumb visível + link ao hub da família + caminho ao nível superior. Hoje cumprem: portal de segmentos, capitais, cluster robustos, loja (layout centralizado), GEO. Não cumprem: `/sites/$vertical` (F04) e protótipos (F02).
3. **Relacionados bidirecionais.** Serviço ↔ ramo ↔ caso ↔ família. Oportunidades: vertical → plano mensal (F05); ramo dedicado → vertical correspondente; produto → hub de família; home → portal (F01).
4. **Funil único por contexto.** Institucional: modal canônico com allowlist de intents (`contact-intent.ts`), fallback `/contato` sem JS. Loja: carrinho → checkout (assistido ou Stripe), sem CTA institucional competindo. Portal: funil nativo `/api/public/site-profissional` com 7 UTMs. Portfólio: funil do `clientKey`, zero fallback institucional. GEO: briefing próprio. Não criar motor novo.
5. **Indexação por homologação.** Só entra no sitemap o que tem conteúdo próprio aprovado; ramo sem página → diagnóstico (nunca URL vazia); protótipo não é página de aquisição (F02); campanha relâmpago permanece noindex.
6. **Separação A/B/C/EncontreUm.** Criação autônoma (B) não se anuncia como disponível; delivery (C) não se promete incluso no plano de site; recursos compartilhados do EncontreUm não se duplicam.

## 6. Benchmark estrutural — Avow × Site94 (observado 30/12/2026)

Inspeção direta por fetch público nesta data, complementando a issue #769 (29/12) e o R1 (27/12). **Sem copiar conteúdo, layout, identidade, marcas, assets, código ou preços.** Resultados e promessas dos concorrentes são alegações deles, não verificação independente.

| Dimensão | Site94 (`site94.com/criar-site-para`) | Avow (`avow.com.br`) | 0WEB hoje | Lacuna/oportunidade |
|---|---|---|---|---|
| Diretório por nicho | 66 nichos linkados `/criar-site-para/<slug>`; CTA único `/criar`; "Voltar ao início" | Sem diretório de nichos; serviços por necessidade | 91 ramos pesquisáveis, 2 páginas dedicadas + 4 cidades; diagnóstico para os demais | Cobertura de diretório já maior; profundidade publicada menor (R11/R12 do roadmap atacam isso) |
| Organização da home | Foco no diretório + prévia antes de pagar | 8 cards de serviço com destino próprio (CRM/WhatsApp, criar-site, redes, tráfego, cardápio, ecommerce, escolas, veterinárias) + vitrine de 6 sites reais navegáveis (nome, ramo, região, link) | Home institucional com hero editorial, PWE, GEO, destaques DB e projetos; **não organiza por família nem linka o portal** (F01) | Adotar organização por necessidade/família (diretriz 1 da #769), sem copiar o layout |
| Aprovação antes de pagar | "Veja pronto antes de pagar. Você só paga para ativar" | `/criar-site`: prévia antes de pagar, prazo anunciado 2 dias após informação completa; `/site` (outra modalidade) cobra criação antecipada | R$ 99,99/mês, prévia grátis, paga só após aprovar, até 2 dias corridos após briefing completo | Paridade comercial já superior em clareza de recorrência; comparar com `/criar-site`, não com `/site` (como registra a #769) |
| Comparação e planos | — | Comparativo sozinho × freelancers × Avow; montador de plano com total calculado | `/planos-comparativo` (START/PRO/ENTERPRISE) e tabela honesta no portal de segmentos | Hub comparativo da família de criação (F11) + incluir assinatura no comparativo |
| Prova real | Prévia por nicho | 6 sites reais navegáveis + case com números alegados | `/portfolio` com projetos reais, Galeria Viva, casos Tapera Velha/OTI no portal | Expor vitrine real navegável na home por família (diretriz 1 da #769), com nome/ramo/região/link |
| Retorno/navegação | "Voltar ao início" no diretório | Jornada coerente home → serviço → signup | Portal de segmentos exemplar; verticais `/sites` sem retorno (F04) | Padronizar retorno em toda folha (regra 2 da §5) |

Direção artística (Strivium/Awwwards/Lando Norris) permanece referência do R1, sem copiar; a cinematografia 0WEB não deve encolher para imitar landing simples (diretriz 3 da #769).

## 7. Proposta da próxima fase (R5 — correções registradas, não aplicadas)

Micro-rodadas Git-first, uma frente por vez, QA proporcional, sem tocar PR #767/#768, Quiz, Pixel, consentimento, preços, dados, DNS, infra, workflows globais. Ordem sugerida:

1. **R5.1 (P0, baixo risco):** F03 (beleza no sitemap, 1 linha) + F06 (filtrar aposentados no fallback do sitemap) + F08 (atualizar `validate-navigation.mjs` e destinos 301 do mapa-do-site). Gates: validador novo (ativar contratos pendentes correspondentes) + `validate-sitemaps`/`validate-canonicals` locais.
2. **R5.2 (P0, descoberta):** F01 — entrada do portal e das famílias no Header/Footer/mapa-do-site + bloco de famílias na home. Micro-PR própria; preservar chrome congelado (zona institucional: qualquer mudança em Header/Footer exige autorização explícita do responsável — **pedir antes**). Ativar contrato pendente de descoberta.
3. **R5.3 (P0, conteúdo):** F02 — substituir os 3 protótipos por captação institucional com casos reais e diagnóstico; remover promessas de posição/24h (F14 junto). Decidir sitemap: manter URLs com conteúdo novo homologado ou despublicar até homologar. QA 320/390/768/1440 + sem JS.
4. **R5.4 (P1, navegação):** F04 + F05 — breadcrumb/retorno/relacionados nas verticais e via de mão dupla com o plano mensal. Ativar contratos pendentes.
5. **R5.5 (P1, integridade):** F07 (gate aponta para home viva) + F09 (schema de capital sem endereço fictício).
6. **R5.6 (P2, comercial):** F10/F11/F13 — glossário de nomes, hub comparativo da família de criação, entrada editorial de `trafego-pago`. Exige decisão do proprietário sobre nomes/ofertas; não alterar preços por inferência.
7. **R5.7 (P2, consistência):** F12/F15/F16 — FAQ local, aria-label, privacidade canônica, lastmod, aviso de canonical.

Cada micro-rodada: branch própria a partir da main atual, diff restrito, testes isolados econômicos, evidência no PR, publicação somente após gates + autorização. O validador desta rodada deve ter seus 11 contratos pendentes ativados progressivamente (nenhum skip permanente).

## 8. Validação executada nesta rodada (evidência verificável)

Executado localmente no clone, base `36b0d846`, Node v20.20.2, **sem instalar dependências** (`node_modules` ausente; `bun` não disponível no ambiente):

| Comando | Resultado |
|---|---|
| `node --test tests/commerce/commercial-navigation-mesh.test.mjs` | **38 testes: 27 aprovados, 0 falhas, 11 skip** (contratos pendentes nomeados, §4/§7), ~1,2 s, sem rede |
| `node scripts/validate-portal-architecture.mjs` | OK — "Home, loja e portfólio permanecem separados" (nota F07: protege componente órfão) |
| `node scripts/validate-canonicals.mjs` | OK — 311 arquivos, 0 erros, 1 aviso pré-existente (`portfolio.$slug.tsx`, F16) |
| `node scripts/validate-breadcrumbs.mjs` | OK — layout centralizado + 13 rotas filhas |
| `node scripts/validate-route-files.mjs` | OK — 304 rotas verificadas |

**Não rodou (declarado exatamente):** suíte `bun test` completa e testes isolados que dependem de bun/TS (`choices.test.ts`, `segment-portal.test.ts`, `commerce-funnel`, `checkout-reliability`, `storefront-performance`, `servicos-seo`, testes vitest de sitemap) — `bun` ausente e dependências não instaladas; `build`/`prebuild`/`postbuild` completos; E2E Chromium (`test:e2e:commerce`, hydration, funnel); Lighthouse; validadores contra produção (`validate-navigation.mjs`, `validate-sitemaps.mjs`, `smoke:servicos`, `seo:validate`) — nenhuma requisição a 0web.com.br foi feita nesta rodada; consultas ao banco Supabase (sem credenciais) — catálogo vivo, `local_pages`, funis publicados e preços **não confirmados**; CI remoto no SHA (depende do push). Nenhum lead real enviado, nenhum serviço pago consumido, nenhuma publicação/merge realizado.

O validador novo é puro (somente `node:test`, `node:assert`, `node:fs`), reutiliza as fontes de verdade da §1 (inclusive o mapa `LEGACY_REDIRECTS` de `scripts/validate-navigation.mjs` e o catálogo IBGE `municipios.json`) e não cria motor nem catálogo paralelo. Não foi ligado ao `prebuild` nesta rodada (escopo exclusivo). Os 11 skips são contratos pendentes com motivo explícito — não são PASS fabricados.

## 9. Entrega

- Branch: `audit/0web-commercial-navigation-r4-qwen-20261229` (base `36b0d846`).
- Diff restrito a 2 arquivos: este documento + `tests/commerce/commercial-navigation-mesh.test.mjs`.
- Commit SHA e PR draft: registrados no relatório final da rodada (ver resultado do push/PR; se o ambiente não tiver credenciais de escrita no GitHub, o bloqueio é reportado sem simular entrega).
- Conciliação: Ponto. Esta auditoria para na entrega; nenhuma correção de runtime foi aplicada.


## R16 — Profundidade editorial da malha /sites (31/12/2026)

Solicitação de Henrique em [Artes Meta Ads 0WEB](https://chatgpt.com/c/6b335d46-8990-83ad-8933-996fb7ad6149?messageId=1cb241c9-bd76-4ea2-9e88-0cb429151b0d): preservar a vitrine cinematográfica aprovada (#780) e enriquecer após “Explore as soluções por segmento”. Não reconstruir portfólios de clientes. Referências anteriores Avow/Site94, Vortexzone, Lando Norris e PX360 seguem vigentes; não copiar ativos ou promessas. A leitura da main 931934d3 confirma nove verticais, seis cenas interativas já implantadas e três páginas institucionais (advocacia, restaurantes, clínicas). O conteúdo após a cena de comércio ainda repete a composição genérica; advocacia tem estrutura editorial e seletor textual, mas falta profundidade visual. /cases e /portfolio-em possuem navegação de retorno já existente. A visão precisa preservar o catálogo, estados de publicação, canonical próprio, sitemap e atribuição.

**R16.1 — candidata inicial:** advocacia: fichário editorial em camadas com três capítulos reais de arquitetura de informação, identidade, privacidade, roteiro do visitante e projeto Almeida Torres já publicado; comércio: sequência navegável encontrar/escolher/consultar, mini interface responsiva com perspectiva, vitrine pública Cris Presentes e PapeLemi e FAQ de intenção; preservar o hero interativo dia/noite, conteúdo, oferta e funil existentes. A teia transversal liga todas as nove verticais aos quatro destinos canônicos (/sites, /cases, /portfolio-em, /portfolio), preservando os sete parâmetros de atribuição pelo helper existente. As três saídas do hub /sites também preservam campanha. Nada é enviado pelas demonstrações. Sem novo serviço, banco, preço, contato, dependência, header/footer ou alteração em portfólio, home, campanhas e página Muse #781. CSS escopado, sem animação ociosa, reduced-motion. Imagens locais existentes e catálogo confirmados. 

**R16.2 em diante:** após homologar e publicar R16.1, avaliar as outras sete páginas de segmento individualmente; trabalhar em micro-rodadas de no máximo duas, com cena/contexto próprios e conteúdo de busca curta e longa; depois enriquecer /cases como biblioteca de aplicações verificáveis, /portfolio-em como exploração de localidades oficiais e /portfolio como vitrine pesquisável (sem tocar portfólios individuais, apenas catálogo). Não inventar sedes, avaliações, resultados ou ofertas. Cada onda preserva projetos e estados de visibilidade, links mútuos, filtros e UTM, modal institucional, GOV/IBGE conforme motor central, canonical e sitemap. Teste 390/768/1440, teclado, reduced motion, links e funil sintético sem submissão, CI e Lighthouse conforme gates. QA e publicação ainda pendentes nesta candidata; não apresentar como entregue em produção.
