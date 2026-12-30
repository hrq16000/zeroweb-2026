# Shared performance correction — 24/11/2026

Doce Coração run 45433982064: three shards failed real Lighthouse assertions, not receipt transport. 210 reports delivered, zero failed across all four shards. Diagnostics repeatedly show approximately 219–231 kB unused JS in the shared index bundle, render-blocking CSS and oversized imagery (including institutional logo). See jobs 138586789452, 138586789583, 138586789769. Shard 3 PASS. No budget changed. First bounded correction: defer the heavy shared FunnelRunner implementation from the modal shell until a funnel definition is available. Maintain dialog, client key, prefill, context, completion, and server logic. Existing funnel E2E, hydration, visual and Lighthouse gates must validate the candidate. Static test verifies source wiring only; bundle/score benefit not yet proven. Protected brand assets unchanged. No changes to production or remote data. Do not repeat previous measurements to investigate authentication.


## Evidence review — first deferred runner attempt

Artifacts from the existing Lighthouse runs were compared on 25 matching routes (50 samples per run):
- Main entry raw bytes: 1,940,176 → 1,901,114 (-39,062 bytes).
- Main entry transfer: 562,260 → 553,089 (-9,171 bytes).
- Mean script transfer: 650,099 → 643,387 (-6,712 bytes).
- Mean unused JavaScript: 228,899 → 221,739 (-7,160 bytes).
- Mean LCP: 1,517 → 1,570 ms (+52 ms); mean TBT: 0.8 → 12 ms; mean CLS remained approximately 0.001.

Conclusion: deferring FunnelRunner created a real but small split; it did not resolve the shared Lighthouse failures. Do not merge on this evidence.

## Additional shared causes verified from the same artifacts

1. `RouteLoader` always rendered `BrandLogo priority` inside an opacity-hidden fixed overlay. Lighthouse still fetched `/0web-logo.png` on every page: 149,726 resource bytes, 149,925 transfer bytes, and 139,607 bytes flagged as responsive-image savings. The logo was not the LCP element in the sampled routes, but this eager non-critical request competes with page resources. The asset itself is protected and unchanged.
2. `src/routes/__root.tsx` statically imported `Header` and `Footer` only for the 404 component. Their module graphs were therefore reachable from the shared entry on successful routes.
3. The shared CSS remained 69,294 bytes with an observed 415 ms blocking interval; Google Fonts CSS was 1,363 bytes with a 290 ms blocking interval. No font or global CSS changes were made because they risk brand/FOIT/CLS regressions and the existing audit did not establish safe unused rules.

## Bounded correction added to this candidate

- Keep the 3 px progress indicator and branded overlay for slow client-side navigation only; do not mount the full-screen overlay or request its eager logo during the initial SSR page load.
- Defer the 404-only Header/Footer modules with React.lazy + Suspense. Their component files, brand assets, typography and rendered 404 content are unchanged.
- Add focused tests for initial-load state and 404-only code splitting.
- No image conversion, threshold changes, production data, new dependency or production deployment.

## Skill review

Used the locally approved `react-best-practices` skill (`APPROVED_GLOBAL`) and its bundle-dynamic-imports, bundle-conditional and hydration-no-flicker rules. No external code or dependency was installed. Brand assets and client-specific compositions remain untouched.

Pending: rerun only the affected PR gates on this new HEAD, then compare actual Lighthouse and bundle artifacts before considering merge.


## Shared entry-chunk correction — Lighthouse run 45447892645

The four-shard run confirmed the same shared entry script across failures: `/assets/index-DO7-iF0R.js` was about 548 kB, with roughly 213–224 kB flagged as unused JavaScript on failed routes. The diagnostic also found 69.3 kB of blocking CSS and a 1.36 kB Google Fonts stylesheet; those global styles/fonts were left unchanged to avoid brand, FOIT and CLS regressions.

The root entry had statically imported several components that are not needed for an initial public route:
- contact funnel dialog shell;
- cart drawer and its checkout/visitor dependencies;
- authenticated-session error guard (only relevant under `/app` and `/painel`);
- spacing debug overlay (only relevant with `?debug=spacing`);
- 404 UI and its icons/header/footer;
- brand logo used only by the slow-navigation overlay.

A bounded split now defers those modules at their actual trigger. The cart gate listens for the first `0web:cart-open`, loads the drawer, then replays the event only after the drawer has installed its listeners. The funnel wrapper stays mounted after the first open to preserve its loaded definition/state across close/reopen. Header/footer and the 404 logger move to a 404-only module. Auth guard behavior is preserved on `/app*` and `/painel*`; debug overlay remains available only for its explicit query flag. BrandLogo is requested only when the slow-navigation overlay actually appears.

Route-specific image diagnostics remain separate: the same run identified 201–650 kB of responsive-image savings on some individual portfolio routes. No global CSS/font changes, image recompression, brand asset changes, funnel persistence/CRM behavior or database operations were included in this shared JS split. Reassess image candidates only after this JS change is measured.

## 30/12/2026 — R4.1: catálogo apenas na rota que o utiliza

Protocolo `0WEB-SITE-90-ANO-R4-1-ROUTE-BUNDLE-20261230`. Em paralelo à correção focal da oferta anual (PR #778), a análise dos bytes emitidos identificou `portfolio-project-manifests.json` (128.402 B) e outros dados de catálogo no entry estático, embora sejam usados no diretório de portfólios. Isso obriga uma visita de anúncio a baixar dados de uma página que ainda não abriu.

Correção restrita: transportar sem alteração a montagem de catálogo, fallback, capa, identidade, `live` e visibilidade de `src/routes/portfolio.index.tsx` para `src/lib/portfolio-directory-items.ts`. A função puro-catálogo é importada sob demanda pelo head SSR do diretório; o componente usa a mesma função, sem duplicar dados e sem mudar saída ou navegação. Não alterar manifests, slugs, fotos, SEO, contatos, preços, funis, Vite global ou outros portfólios. O teste existente de descoberta de Letícia passa a conferir a implementação no módulo movido (a regra continua idêntica).

Evidência de dois builds locais de produção Cloudflare idênticos em configuração, ambos concluídos, com e sem a extração (base de comparação local R4, ainda não publicada):

| Entry | Bruto | gzip |
|---|---:|---:|
| R4 antes da extração | 2.199.733 B | 628.633 B |
| R4.1 após a extração | 2.000.207 B | 579.756 B |
| Redução | 199.526 B (9,07%) | 48.877 B (7,78%) |

O manifesto de projetos desaparece da lista de módulos estáticos do entry. A vitrine mantém o catálogo íntegro: validação regional 113 projetos OK, teste de Vidraçaria 4/4 OK. A métrica é do bundle local real, não medição de tempo de carregamento em rede nem produção; os gates SSR/SEO, diretório, Web Vitals e publicação continuam obrigatórios. Próximo candidato de extração: blog-data estático (133.008 B) e dependências realmente não usadas pela landing. Não habilitar globalmente divisão de loaders sem medição/QA, para não aumentar latência das demais rotas. Não confundir separação de chunks com remoção de conteúdo.
