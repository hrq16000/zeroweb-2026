# Admin dos projetos do portfólio (`/app/portfolio`)

Administração dos 68 projetos de `/portfolio/:slug` sem editar arquivos à mão.

## Fonte de verdade (decisão explícita)

Estratégia adotada: **camada híbrida versionada, com precedência documentada**.
Não existe segunda fonte de verdade por campo.

| Domínio | Fonte canônica | Onde muda |
|---|---|---|
| Slug, rota, componente, diretório de assets, modo de CTA | registries versionados (`src/config/portfolio-*.json`) | código/PR |
| Identidade, SEO, imagens, galeria, CTA (texto), divulgação, publicação, ciclo de vida e visibilidade pública nas referências | `public.portfolio_client_settings` | `/app/portfolio` |

Precedência em leitura: **banco > seed**. Campo vazio no banco herda o valor do
registry. Isso permite rollback (basta limpar o campo) e mantém o comportamento
atual enquanto nada é editado.

`src/config/portfolio-admin-seed.json` é a **projeção determinística** dos
registries + do contrato de conformidade. Ele é gerado por
`bun run build:portfolio-admin-seed` e verificado no prebuild
(`--check`), então nunca diverge silenciosamente do repositório.

## Contrato único de conformidade

`scripts/portfolio-conformance.mjs` é o único lugar onde as regras vivem.
Consumidores:

- `scripts/check-portfolio-projects.mjs` (gate de prebuild/CI)
- `scripts/build-portfolio-admin-seed.mjs` (seed do admin)
- `src/lib/portfolio-admin.ts` (reavaliação em runtime, mesmos códigos)

Códigos: `PORTFOLIO_BRAND_MISSING`, `PORTFOLIO_LOGO_MISSING`,
`PORTFOLIO_HERO_MISSING`, `PORTFOLIO_SOCIAL_IMAGE_MISSING`,
`PORTFOLIO_CTA_MISSING`, `PORTFOLIO_SEO_MISSING`, `PORTFOLIO_POPUP_MISSING`,
`PORTFOLIO_SHARE_COPY_MISSING`, `PORTFOLIO_COMPONENT_MISSING`.
Estados: `COMPLETE`, `PARTIAL`, `LEGACY`.

## Telas

| Rota | Função |
|---|---|
| `/app/portfolio` | Lista dos 68 projetos, busca, filtro por conformidade, resumo, importação idempotente dos registries |
| `/app/portfolio/:slug` | Identidade, SEO, imagens/galeria com upload, divulgação, prévia desktop/mobile e histórico |

Regras da tela de detalhe:

- **Salvar** grava rascunho; **Publicar** é ação separada e bloqueada quando
  houver falha bloqueante de conformidade.
- **Ocultar das referências** é independente de publicar/arquivar: `reference_visible=false`
  remove o projeto do catálogo público, busca, filtros, contagens, hubs regionais,
  JSON-LD de listagem e sitemap. A rota direta continua preservada, respondendo
  com `noindex,nofollow`; o conteúdo e o estado `published` não são alterados.
  O controle reversível do painel permite reexibir o projeto sem reconstrução.
- **Arquivar** nunca apaga: muda `lifecycle_status` para `archived`, despublica
  e remove do sitemap. Restaurar volta para `draft`.
- Slug, rota e componente são exibidos, mas não editáveis — projetos com
  componente próprio preservam sua arte.
- Concorrência otimista por `content_version`: salvar com versão defasada
  retorna erro pedindo recarregar.
- Todo campo alterado entra em `portfolio_client_settings_history`.
- A visibilidade pública é auditada no mesmo histórico (`field=reference_visible`);
  o resumo administrativo mantém a contagem separada de projetos ocultos, sem
  removê-los da gestão.

## Segurança e privacidade

- Todas as funções exigem sessão autenticada e papel `admin`/`super_admin`
  (`has_role` / `is_super_admin`), verificados no servidor.
- Campos administráveis rejeitam contatos operacionais (`wa.me`,
  `api.whatsapp.com`, `tel:`, `mailto:`). Contato de cliente continua exclusivo
  do funil, resolvido no servidor por `clientKey`.
- Assets aceitam apenas caminhos internos (`/images/...` ou
  `/api/public/portfolio-asset/...`). URL externa e `javascript:` são recusados.
- Uploads vão para o bucket **privado** `portfolio-admin` (máx. 4 MB, apenas
  JPEG/PNG/WebP/AVIF) e são servidos pela rota controlada
  `/api/public/portfolio-asset/*`, que valida o caminho e nunca lista o bucket.
- Leads do pop-up da 0WEB (`/app/leads/portfolio`) permanecem separados dos
  dados de contato dos clientes.

## Operação

```bash
bun run build:portfolio-admin-seed        # regenera o seed após mexer nos registries
bun run check:portfolio-projects          # gate de conformidade
bun test tests/portfolio/admin-registry.test.ts
```

## Limite conhecido desta versão

As edições feitas no admin ficam gravadas, auditadas e disponíveis para o
runtime (`mergeProject`), mas as páginas `/portfolio/:slug` com componente
próprio continuam renderizando o conteúdo definido em código. O consumo dessas
edições nas páginas públicas (SEO/OG primeiro, depois herói e galeria) é a
próxima etapa e deve ser feita rota a rota, com validação de SSR e prévia
social — não por atalho global.

## Runtime público (Rodada 3/4)

Fluxo comprovado: **ADMIN → `portfolio_client_settings` → resolver único → `/portfolio/:slug` (SSR)**.

- Resolver único: `src/lib/portfolio-runtime.ts`
  - `sanitizePortfolioRuntimeRow(slug, row)` — descarta contato operacional, HTML,
    URL externa e canonical arbitrária.
  - `applyPortfolioRuntime(base, overrides)` — política central
    `override_válido ?? registry`. Campo vazio no banco = rollback automático.
- Leitura pública sem sessão: `src/lib/portfolio-runtime.functions.ts`
  (`getPortfolioRuntimeOverrides`), tolerante a falha (`null` → página intacta).
- Consumo na rota `src/routes/portfolio.$slug.tsx`: `title`, `description`,
  `robots`, `keywords`, `og:*`, `twitter:*`, `canonical` e ícone.
- Componentes próprios: contexto `PortfolioRuntimeProvider` +
  `useManagedValue(campo, fallback)` — **custom component + managed data**.
  Nenhum componente perde imagem quando o banco está vazio.
- Social image administrada é servida pela rota pública controlada
  `/api/public/portfolio-asset/*` (bucket privado, MIME verificado, sem listagem);
  `social_version` entra como `?v=` para invalidar cache de crawler.
- Estados: `imported`/`published` = indexável; `draft`/`archived` =
  `noindex,nofollow` e fora do `sitemap-portfolio.xml`.
- Gate: `bun run check:portfolio-runtime-overrides` (também no prebuild) valida
  o contrato da rota e gera `reports/portfolio-runtime-matrix.md`.

### Evidência de SSR real (2026-09-04, preview)

| Passo | Resultado |
| --- | --- |
| baseline | `<title>Paulo Mestre de Obras</title>`, `robots index,follow` |
| override `seo_title` no banco | `<title>TESTE RUNTIME 0WEB — Paulo Mestre de Obras</title>` e `og:title` idêntico |
| `lifecycle_status = draft` | `robots noindex,nofollow` e URL fora do `sitemap-portfolio.xml` |
| limpar override + `published` | volta ao registry e ao sitemap |

## Histórico de solicitações de destino no painel de leads

A tela `/app/leads/marcas` reúne a operação comercial da marca sem criar uma
segunda fonte de verdade: os leads continuam vindo do pipeline de funil e o
histórico de solicitação de WhatsApp vem de
`portfolio_destination_requests`.

Cada marca exibe envios, canal, status, data da resposta e observações já
mascaradas no servidor. O painel nunca expõe telefone ou e-mail completos e
não altera o destino operacional. A fonte canônica do destino continua sendo
`src/config/portfolio-whatsapp.json`.

## Novo portfolio: funil obrigatório

O wizard `/app/portfolio/novo` trata o funil como parte do próprio projeto.
Antes de READY o administrador precisa escolher a intenção comercial e o modo
de entrega.

- `lead_only`: estado explícito e válido; o pedido é persistido sem fallback
  para o WhatsApp institucional da 0WEB.
- `whatsapp`: exige um número oficial válido do próprio cliente.
- Cada projeto Managed mantém seu próprio `dynamic_forms.slug` no formato
  `portfolio-<clientKey>`; ele só fica `published` quando a landing também
  fica publicada.
- O destino do Managed fica server-only em
  `portfolio_client_settings.funnel_recipient`. Projetos legados continuam
  usando exclusivamente `src/config/portfolio-whatsapp.json`.
- Não existe fallback de destino entre clientes.

## Upload autônomo de assets em projetos Managed

O wizard `/app/portfolio/novo` não depende mais de caminhos de imagem
pré-existentes para montar um projeto novo. Logo, hero, capa do catálogo,
imagem social e galeria podem ser enviados diretamente no próprio fluxo.

- se o projeto ainda não existe, o wizard salva um rascunho Managed antes do upload;
- o upload aceita JPEG/PNG/WebP/AVIF, no máximo 4 MB;
- o bucket `portfolio-admin` permanece privado;
- o banco guarda apenas a URL controlada `/api/public/portfolio-asset/*`;
- o vínculo do asset é salvo imediatamente no mesmo projeto;
- cada upload é registrado no histórico do `client_key`;
- projetos legados continuam usando o fluxo administrativo existente, sem alteração.

## Criação autônoma por nome + localização

O wizard Managed possui uma entrada mínima de nome + localização. Ela cria um
rascunho isolado, executa a pesquisa pública e persiste o ledger em
`source_snapshot.autonomous_research`. A página nunca é promovida para READY
apenas porque a pesquisa terminou; conteúdo, mídia, funil e QA continuam
submetidos aos gates do projeto.

A pesquisa usa a infraestrutura server-side existente. Quando não há ficha
Google, amplia para web e redes sociais; quando não há presença digital, registra
`footprint=NONE` e segue sem inventar fatos.

## Mandato vigente — 11/12/2026
Complementa e substitui regras conflitantes deste documento: reutilizar painel/runtime existentes; Master e painel individual com isolamento por cliente, convite ou reivindicação verificada, edição limitada Free e ampliada Bronze/Ouro, prévia, publicar e restaurar versão/composição original. Ouro e Master podem desativar widget/popup institucional; domínio próprio adicional em qualquer plano. Criação assistida autoral com Cinematic Motion 360° inclusive Free, sem preset genérico como entrega final. Free sem expiração enquanto conforme. Infraestrutura compartilhada e independente de provedor, preservando legado funcional; não exigir banco por site. Separar publicação pública, contratação e autorização do titular. Cadastro de contato comercial versionado sem segredo, com mudança autorizada e validada por cliente. Estas são metas normativas, não comprovação de runtime concluído. Ver precedência em AGENTS.md.
