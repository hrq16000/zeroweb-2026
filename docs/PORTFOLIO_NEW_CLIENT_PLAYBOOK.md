# Playbook oficial — novo site em `/portfolio/<slug>`

Status: **obrigatório**. Complementa `docs/PORTFOLIO_CLIENT_STANDARD.md`,
`docs/PORTFOLIO_CREATIVE_DIRECTION_STANDARD.md`,
`docs/PORTFOLIO_LANDING_BLUEPRINT_STANDARD.md`,
`docs/PORTFOLIO_LANDING_RESEARCH_INTELLIGENCE_STANDARD.md`,
`docs/PORTFOLIO_RESOURCE_UTILIZATION_STANDARD.md`,
`docs/PORTFOLIO_ENTITY_ENRICHMENT_STANDARD.md`,
`docs/PORTFOLIO_ZERO_GENERIC_STANDARD.md`,
`docs/PORTFOLIO_UNIQUE_COMPOSITION_STANDARD.md`,
`docs/EXPERIENCE_DESIGN_MAX_STANDARD.md`, `docs/LAYOUT_ENGINEERING_STANDARD.md`
e `docs/SKILL_MARKETPLACE_DISCOVERY_STANDARD.md`.

Objetivo: todo projeto novo nasce tecnicamente completo **sem virar um template visual da 0WEB**, sem depender de uma lista estática de skills que envelhece e sem deixar card/capa/preview/OG como derivados genéricos.

A política `ZERO_GENERIC_TOLERANCE` vale para a família inteira do projeto: landing, card/capa do catálogo, preview/modal/viewer, editor/PR preview, hero, social/OG, thumbnail/share, funil visual, 390/768/1440, reduced-motion, futuras variantes/campanhas e promoção para domínio próprio.

## 0. Regra de ouro

**Padronizar a engenharia, nunca a criatividade.**

Antes de criar JSX visual, executar:

```text
0web-skill-router
→ 0web-skill-discovery
→ revisar skill-marketplace-catalog
→ pesquisar fontes originais + LobeHub + AwesomeSkill Search quando aplicável
→ 0web-experience-design-max
→ 0web-portfolio-art-direction
→ especialista landing/CRO adequado à intenção
→ 0web-design-system
→ layout engineering (Flexbox/Grid/intrinsic sizing)
→ especialistas não redundantes de motion/a11y/React/perf/SEO/conteúdo/browser QA
→ 0web-ui-quality-gates
```

Criar e preencher `docs/portfolio/briefs/<slug>.md` conforme `PORTFOLIO_CREATIVE_DIRECTION_STANDARD.md`.

O resultado do discovery precisa ser registrado: skills usadas, rejeitadas, `NOT_APPLICABLE`, fonte original quando resolvida e motivo. **Instalar todas as skills encontradas não é objetivo; cobrir todas as competências relevantes é.**

## 1. Camadas — quem garante o quê

### Contrato de catálogo

Todo cliente deve possuir metadados de descoberta: `segment`, `subsegments`, `projectType`, `city`, `state`, `services`, `technologies`, `tags`, `status`, `publishedAt`, `featured`, resumo curto e imagem do card.

Todo projeto criado pelo scaffold v2 também registra `creativeContractVersion: 2` e `creativeBriefFile` em `portfolio-clients.json`.

O contrato de consistência exige rota resolvível, componente e assets próprios, slug único, canonical próprio, sitemap, funil próprio e identidade própria.

| Camada | Quem garante | Onde |
|---|---|---|
| Pop-up de captação 0WEB | Plataforma | rota compartilhada |
| Compartilhamento | Plataforma | rota compartilhada |
| SEO base/canonical/JSON-LD/breadcrumb | Plataforma + dados do cliente | `head()`/registry |
| Roteamento privado WhatsApp | Plataforma | `/r/whatsapp/$token` + destino server-side |
| Skill discovery / quality stack | Plataforma + tarefa | registry/catalog + PR/changelog |
| Direção criativa | **Cliente/projeto** | creative brief + componente exclusivo |
| Layout | **Cliente/projeto** | Flexbox/Grid/intrinsic strategy + componente |
| Paleta/tipografia/motion | **Cliente/projeto** | tokens locais + componente + motion override |
| Funil | **Cliente** | `dynamic_forms` publicado |
| Prova social | Cliente | somente conteúdo verificável |
| Crédito de hospedagem | Plataforma com estilo compatível | `PortfolioHostCredit` |

## 2. Scaffold é infraestrutura, não template

`scaffold:portfolio` não deve produzir uma landing genérica pronta para publicação. Ele cria:

- registros técnicos;
- componente workbench com marcador de direção criativa pendente;
- diretório de assets;
- migration do funil;
- creative brief v2.

O marcador de scaffold deve ser removido quando a composição real do cliente for implementada. Projeto `published` com marcador pendente falha no gate.

Nunca partir do componente de outro cliente para “ganhar tempo”. Consulte outros projetos apenas para **evitar** semelhança.

## 2.1 Regra obrigatória de empenho em recursos

Antes do checklist de lançamento, abrir o repertório de recursos aplicáveis e
montar um **Resource Effort Ledger** proporcional ao projeto. O agente deve
procurar recursos relevantes em pesquisa, mídia, skills, identidade, decisão,
interação, SEO, acessibilidade, performance, funil, analytics e QA.

Recursos centrais não utilizados precisam de estado e motivo. Ausência de esforço
é bloqueio; ausência real de dado/recurso após tentativa honesta não é falha.

## 3. Checklist de lançamento

1. Rodar o scaffold ou registrar manualmente os mesmos contratos.
2. Executar discovery de skills conforme `SKILL_MARKETPLACE_DISCOVERY_STANDARD` e registrar o stack.
3. Pesquisar/resolver a entidade e evidências; pesquisa não realizada é bloqueio, dado honestamente ausente não.
4. Declarar `LandingIntentProfile` + `LandingDecisionProfileV2` e avaliar a extensão aditiva `LandingDecisionProfileV3` (decision velocity, information scent, self-segmentation, context carryover, claim/evidence, freshness, mobile decision budget e pós-conversão) antes de qualquer direção visual.
5. Gerar pelo menos **três** direções criativas substancialmente divergentes e selecionar a que melhor equilibra identidade, conversão, evidência e originalidade.
6. Preencher o creative brief v2 antes do layout final.
7. Registrar catálogo e `portfolio-site-registry.ts`.
8. Criar diretório exclusivo `public/images/<slug>/` e identidade própria.
9. Criar componente exclusivo em `src/components/site/<Cliente>Page.tsx`.
10. Definir macro-layout próprio e documentar Flexbox/Grid/híbrido, wrapping, sizing e comportamento 390/768/1440.
11. Usar tokens/tipografia escopados ao cliente quando a identidade exigir.
12. Declarar **override próprio** em `src/config/portfolio-motion-profiles.json`; default por segmento é fallback legado, não direção final de novo cliente.
13. Avaliar as 14 capacidades de motion como `REQUIRED`, `OPTIONAL` ou `NOT_APPLICABLE`; motion não pode ser a mesma coreografia reaplicada a todos.
14. Ligar rota/lazy loader e completar metadata/OG/Twitter/JSON-LD próprios do projeto, sem herdar descrição de outro vertical.
15. Criar/preencher o funil `funnel-<slug>`.
16. Usar `FunnelCTAButton` com `clientKey`, `companySlug` e `formSlug` próprios.
17. Cadastrar destino real somente no mecanismo server-side canônico quando houver evidência confiável; número não confirmado permanece `UNRESOLVED` e o lead deve continuar sendo salvo com recuperação/callback.
18. Criar `hero`, `catalogCover`, `social/OG` e `preview` próprios/resolvidos; um hero novo não deixa a capa velha válida automaticamente.
19. Validar logo/ícone exclusivos e assets sem compartilhamento indevido.
20. Comparar originalidade contra os portfolios mais próximos e registrar `antiTemplateDecisions`/fingerprint.
21. Fazer browser/runtime QA antes de publicar.
22. Verificar explicitamente `PORTFOLIO_ZERO_GENERIC_STANDARD.md`: nenhum hard blocker pode permanecer como `DONE`.

Nenhum telefone, `wa.me` ou e-mail operacional pode existir no bundle público.

## 4. Conteúdo e prova

Não fabricar avaliações, depoimentos, estrelas, números de clientes, prêmios, logos de clientes, urgência ou resultados apresentados como reais.

Para protótipo, conteúdo ilustrativo só pode aparecer visivelmente marcado como `Exemplo`, `Demonstração` ou equivalente. Em produção, preferir evidência real: processo, materiais, garantia real, escopo, metodologia, fotos oficiais, FAQ e outras provas verificáveis.

Pesquisa/conteúdo pode usar skills especializadas selecionadas no discovery, mas toda afirmação comercial/local continua `evidence-first`.

## 5. Imagens

Seguir obrigatoriamente `docs/PORTFOLIO_PUBLIC_MEDIA_INGESTION_STANDARD.md`.

Prioridade:

1. logo/marca oficial;
2. fotos/produtos/trabalhos oficiais;
3. posts/reels públicos do próprio negócio, mídia pública de seller/marketplace e outros assets reais ligados à entidade;
4. mídia licenciada ou gerada que funcione como **arte de marca**, sem fingir ser equipe, sede, cliente ou serviço executado;
5. composição abstrata/typographic brand art.

A pesquisa deve percorrer site, Instagram, Facebook, Google/Business quando disponível, Linktree/hubs, marketplaces/seller, busca pública e mirrors/indexadores reputáveis. `PROVIDER_BLOCKED`, `CACHE_MISS`, login obrigatório ou anti-bot em uma fonte não encerram a pesquisa; muda-se de provider/fonte sem contornar controles de acesso.

Para loja, catálogo ou social-commerce, cards de produto devem usar foto real quando houver mídia pública resolvível. Ícone/placeholder não é substituto aceitável para produto real disponível publicamente. `COMMERCE_PRODUCT_MEDIA_MISSING` é bloqueante.

Usar `PortfolioImage`, dimensões explícitas, LCP controlado e lazy loading nas imagens abaixo da dobra. Gerar derivados WebP/AVIF quando útil sem apagar originais importantes do cliente.

Cada projeto precisa distinguir finalidade dos assets. `hero`, `catalogCover`, `social/OG` e `preview` podem compartilhar uma matriz criativa, mas são entregas com proporção/crop/função próprias e precisam ser verificadas separadamente.

`MEDIA_STARVATION` é falha: falta de foto real não autoriza publicar uma página vazia de mídia. Deve-se usar composição de marca, ilustração/editorial/contextual ou outro tratamento seguro sem fabricar evidência.

### 5.0.1 Padrão universal de imagens realistas (diretriz do operador, 09/12/2026)

Todo portfólio novo ou em refinamento deve ter mídia visual realista e pertinente ao segmento, além da marca. Priorizar fotografias autênticas verificadas e autorizadas; quando insuficientes, produzir imagens fotorealistas contextuais próprias, com origem registrada como GENERATED_CONTEXTUAL_MEDIA e identificação visível de que foram geradas por IA. Não representar imagens sintéticas como equipe, estoque, sede, clientes, obras ou serviços reais. Evitar reaproveitamento genérico entre projetos. Otimizar em WebP/AVIF, dimensões explícitas, prioridade apenas no LCP, lazy loading abaixo da dobra. Em catálogos de produtos reais, a mídia autêntica continua obrigatória quando disponível. Projetos legados: inventariar e corrigir em lotes, sem apagar fotos autênticas ou declarar aprovação sem evidência. Não usar avaliações fictícias como depoimentos reais.

## 5.1 Social recente obrigatório

Se o cliente possuir Instagram público ativo, aplicar `docs/PORTFOLIO_SOCIAL_LATEST_SIX_STANDARD.md`.

Antes de publicar ou declarar a landing pronta:

- resolver as 6 publicações públicas mais recentes verificáveis do perfil oficial;
- usar permalink real de cada post/reel;
- renderizar imagem/vídeo real por embed oficial ou asset versionado com provenance;
- ordenar por data real quando verificável;
- preservar link para a publicação original;
- não substituir post por link de perfil, screenshot solto, mídia stock ou arte gerada;
- se a conta tiver menos de 6 posts públicos, usar todos e registrar esse estado;
- se não for possível resolver 6 por bloqueio de provider, continuar por API/conector autorizado, embed, busca, índices e mirrors públicos sem contornar controles de acesso.

`SOCIAL_LATEST_6_INCOMPLETE` impede marcar o projeto como 100% pronto em revisão material.

## 6. Layout engineering

Seguir `docs/LAYOUT_ENGINEERING_STANDARD.md`.

- **Flexbox:** alinhamento/distribuição/wrap unidimensional; verificar main axis, cross axis, `flex-direction`, `justify-content`, `align-items`, `flex-wrap`, `gap`, grow/shrink/basis e `min-width: 0` quando necessário.
- **Grid:** macrocomposição bidimensional, mosaicos e topologias editoriais.
- **Intrinsic sizing:** preferir `minmax`, `clamp`, `max-width`, `aspect-ratio` e comportamento orientado ao conteúdo a larguras rígidas.
- A ordem do DOM/foco deve continuar semântica; não usar `order`/reverse para esconder uma estrutura ruim.
- Nenhuma decisão de Flexbox/Grid torna duas composições visualmente iguais aceitáveis.

## 7. Portões automáticos

```bash
bun run check:experience-skill-policy
bun run validate:portfolio-scaffold
bun run validate:portfolio-boundaries
bun run validate:portfolio-meta
bun run validate:portfolio-logos
bun run audit:portfolio-skills
bun run check:portfolio-originality
bun run check:portfolio-uniqueness
bun run check:experience-standard
bun run validate:client-privacy
bun test
bun run build
node scripts/playwright-portfolio-funnels.mjs
```

Critério funcional: CTA → funil → lead → token → `/r/whatsapp/...` → redirect correto quando o canal estiver `CONFIGURED`; quando `UNRESOLVED`, o lead continua salvo e recebe fluxo de recuperação sem ser enviado ao WhatsApp institucional.

## 8. Revisão visual obrigatória

Validar pelo menos:

- mobile 390/393px;
- tablet ~768px;
- desktop 1440px;
- teclado/foco;
- reduced motion;
- console;
- navegação;
- modal/lightbox/embed do catálogo quando houver;
- CTA/funil;
- contraste;
- crop de `hero`, `catalogCover`, `social/OG` e `preview`;
- estados `BEFORE → DURING → AFTER` de signature moments quando aplicável.

A revisão precisa responder: hero, section graph/order, tipografia, tratamento de imagem, grid topology, media distribution, CTA, fechamento, motion e assinatura interativa são realmente diferentes dos portfolios mais próximos?

Também deve confirmar que card/capa, preview/modal/viewer, OG/social e qualquer domínio derivado representam **o mesmo projeto autoral**, sem asset velho ou direção genérica paralela.

## 9. Automação

```bash
bun run scaffold:portfolio -- --slug <slug> --name "Nome do Cliente"
bun run scaffold:portfolio -- --slug <slug> --name "Nome" --dry-run
```

Após o scaffold, o próximo passo **não** é publicar: é pesquisa + discovery + creative direction + composição autoral + mídia + funil + QA.

### 9.1 LEGACY GROWTH GATE

O legado existente foi congelado em
`src/config/portfolio-legacy-baseline.json` em 2026-09-22.

Regra para qualquer slug criado depois desse baseline:

- precisa existir em `portfolio-project-manifests.json`;
- precisa nascer pelo lifecycle gerenciado;
- não pode ser adicionado ao baseline legado como atalho;
- `validate:portfolio-scaffold` reprova cliente novo que não esteja nem no
  manifesto nem no baseline congelado.

O baseline é dívida histórica explicitamente identificada, não uma segunda via
de criação. A quantidade de projetos legados só pode **diminuir**, nunca crescer.


## 10. Governança

Issue → branch → PR → checks → revisão → merge. Nunca publicar direto em `main`.

Herdados da plataforma: segurança do redirect, pop-up de captação, share, breadcrumbs, observabilidade e infraestrutura SEO. O visual do cliente não é herdado.

## 11. Contato e mídia (obrigatório)

**Diretriz de contato comercial público (10/12/2026 — operador, precedência):** ao receber foto de placa, panfleto, cartão, banner ou anúncio com número comercial legível e vinculado ao projeto, usar esse número no portfólio, normalizado com DDI/DDD em `src/config/portfolio-whatsapp.json`. O envio da referência pelo operador autoriza usar o canal comercial nela anunciado; não exigir confirmação adicional de titularidade, Google, cofre, secret/env ou banco para esse contato. Registrar proveniência e distinguir canal configurado de entrega comprovada. Bloquear apenas número ilegível, conflitante, não comercial ou pertencente a terceiro alheio ao anúncio; nunca inventar dígitos nem usar fallback institucional. Todo CTA preserva revisão e consentimento explícito antes de abrir WhatsApp. Preferir resolução versionada server-side sem segredo; encaminhamento assistido sem banco é permitido quando explicitamente solicitado, sem alegar lead salvo ou mensagem enviada.

Antes de considerar um cliente novo pronto:

**Contato** — todo CTA aponta para o funil individual, com rótulo contextual ao negócio (Solicitar avaliação, Solicitar orçamento, Fazer pedido, Agendar atendimento…). O destino real permanece server-side por `clientKey`; não expor `tel:`, botão “Ligar”, `wa.me`, e-mail operacional ou número comercial no bundle. Sem destino verificado, salvar lead e coletar contato de retorno — nunca usar o WhatsApp institucional da 0WEB como fallback do cliente.

**Mídia** — todo asset declara finalidade (`EVIDENCE_ONLY`, `BRAND_REFERENCE`, `REAL_BUSINESS_MEDIA`, `EDITORIAL_MEDIA`, `COVER_MEDIA`, `OG_MEDIA`, `GENERATED_CONTEXTUAL_MEDIA`). Foto de placa/banner/panfleto enviada pelo proprietário pode ser referência ou mídia real conforme contexto; não deve ser promovida automaticamente a hero sem direção editorial. Seguir a prioridade visual de `PORTFOLIO_LANDING_BLUEPRINT_STANDARD.md` §22.2.

Gates: `CONTACT_FUNNEL_GATE` (§21.4) e `MEDIA_PURPOSE_GATE` (§22.5) do Blueprint Standard, mais a avaliação editorial de encantamento (§22.4).

## 12. Manutenção de projetos existentes

A mesma política vale para todo projeto legado sempre que houver manutenção material, redesign, troca de hero/capa, correção estrutural, alteração de navegação, nova campanha/variante ou republicação visual relevante.

Projeto antigo pode permanecer online enquanto entra na fila de remediação, mas **legado não é sinônimo de aprovado**. `HIGH_SIMILARITY`, `ATTENTION`, capa fraca, mídia insuficiente, hero genérico e ausência de assinatura devem ser priorizados até o catálogo inteiro convergir para `ZERO_GENERIC_TOLERANCE`.

Loja/catálogo legado com ícones, placeholders ou composições abstratas no lugar de fotos reais disponíveis entra em remediação imediata. A manutenção deve reexecutar a escada de mídia pública e versionar/atribuir os assets encontrados.


### Inteligência de decisão R3

Novo projeto não escolhe estrutura por segmento nem por referência visual. Antes
da composição, aplicar o padrão de pesquisa de landing pages e registrar as
decisões R1/R2/R3. Em especial: preservar origem e escolhas até o handoff,
evitar pedir dado já conhecido, usar auto-segmentação somente quando ela altera
a jornada, associar claims materiais a evidência/freshness e garantir que o
mobile contenha o orçamento mínimo de decisão. A R3 é aditiva; nada substitui
factualidade, identidade, originalidade, funnel isolation ou quality gates.
