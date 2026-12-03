---
name: 0web-skill-router
description: Route any 0WEB task (UI, landing page, portfolio client site, dashboard, form, funnel, refactor, SEO) to the right combination of creative direction, design, accessibility, performance and quality skills before writing code.
---

# 0WEB Skill Router

Canonical entry point for agent work in this repository. Run this before implementing anything that touches UI, content, routes or the funnel.

For anything under the `/portfolio` ecosystem, also read `docs/PORTFOLIO_ZERO_GENERIC_STANDARD.md`. Its mode is `ZERO_GENERIC_TOLERANCE` and applies to all current/future client pages plus card/capa, preview/modal/viewer, OG/social, mobile/tablet/desktop, reduced-motion, variants/campaigns and own-domain derivatives.

For any new `/portfolio/:slug`, material redesign, or task with an external reference URL, also read `docs/PORTFOLIO_REFERENCE_COMPOSITION_GOVERNANCE_STANDARD.md`. It is the formal consolidation of reference decomposition, composition/rhythm matrices, anti-copy rules, scope truth and freshness requirements.

## Step 1 — Classify the task

Pick every label that applies:

`landing-page` · `portfolio-client-site` · `portfolio-derivative` · `institutional-page` · `dashboard`
`form` · `checkout/cart` · `funnel` · `component-refactor` · `design-system`
`content/SEO` · `motion` · `layout-engineering` · `accessibility-fix` · `performance` · `bugfix`
`backend/RLS` · `docs` · `transactional-delivery` · `restaurant-operations`

## Step 1.5 — Discover skills dynamically

The installed catalog is a starting point, not a ceiling. For substantial work, run `0web-skill-discovery`: FIND SKILLS → RANK → SECURITY REVIEW → SELECT STACK. Prefer official/original sources. Use breadth of expertise, not a pile of redundant skills or incompatible dependencies.

For every new project/new `/portfolio/:slug`, every derivative/variant and every material UI/UX maintenance, read `src/config/skill-marketplace-catalog.json`, `src/config/portfolio-zero-generic-policy.json` and `docs/SKILL_MARKETPLACE_DISCOVERY_STANDARD.md`. Search LobeHub and `https://awesomeskill.ai/search` when fresh complementary expertise may exist.

For adoption of GitHub tools, new coding-agent skills, design detectors, security-audit agents, media engines, or memory/automation hooks, read `.agents/skills/0web-curated-github-adoption/SKILL.md` and `docs/skills/GITHUB_TOOL_TRIAGE_2026-11-09.md`. This adds an evidence-first selection/security pass; no third-party CLI, browser hook or production dependency is approved merely by being listed. The existing local QA and design stacks remain canonical.

For evidence-first investigation of an authorized website/app behavior, consider the optional REA protocol in `docs/skills/REA_RESEARCH_ADOPTION.md`. REA is not a default dependency or an approved executable skill; do not install, attach to browsers, or execute third-party scripts before scoped authorization and `docs/skills/SECURITY.md` review.

For any material UI task, `0web-experience-design-max` is mandatory after discovery. It forces coverage of strategy, UX/UI, layout engineering, design system, web engineering, content/SEO, motion and QA before visual implementation.

## Step 2 — Compose the skill stack

| Task class | Stack (in order) |
|---|---|
| New commercial page / landing | `0web-skill-discovery` → marketplace/original-source discovery → `0web-experience-design-max` → `0web-portfolio-art-direction` → `0web-landing-page-premium` → `0web-landing-experience` → one appropriate landing/CRO specialist → `0web-design-system` → layout engineering → Apple HIG / UX review → motion/a11y/performance specialists as needed → `0web-ui-quality-gates` → browser QA with runtime visual evidence |
| Portfolio client site (`/portfolio/<slug>`) | `docs/PORTFOLIO_ZERO_GENERIC_STANDARD.md` → `docs/PORTFOLIO_NEW_CLIENT_PLAYBOOK.md` → `0web-skill-discovery` → marketplace/original-source discovery → `0web-experience-design-max` → `0web-portfolio-art-direction` → `0web-landing-page-premium` → `0web-landing-experience` → one appropriate landing/CRO specialist → `0web-design-system` (client-scoped identity) → Flexbox/Grid/intrinsic layout review → motion/a11y/performance specialists as needed → `0web-ui-quality-gates` → originality + funnel + browser QA |
| Portfolio derivative (cover/modal/OG/preview/variant/domain) | `PORTFOLIO_ZERO_GENERIC_STANDARD` → `0web-skill-discovery` → `0web-experience-design-max` → reuse **identity**, never generic skeleton → media-purpose + crop/aspect review → responsive/browser QA → drift check against canonical client composition |
| Material redesign / material maintenance | `PORTFOLIO_ZERO_GENERIC_STANDARD` when portfolio → `0web-skill-discovery` → marketplace/original-source discovery → `0web-experience-design-max` → `0web-portfolio-art-direction` → `0web-landing-page-premium` → `0web-landing-experience` → `0web-design-system` → layout engineering → Apple HIG review → `0web-ui-quality-gates` |
| Transactional delivery (restaurant storefront + backoffice) | `docs/DELIVERY_PROJECT_ONBOARDING_PLAYBOOK.md` → `docs/DELIVERY_FUNCTIONAL_SYSTEM_STANDARD.md` → `docs/DELIVERY_MENU_PRICING_STANDARD.md` → `docs/DELIVERY_CHECKOUT_ORDER_STANDARD.md` → `docs/DELIVERY_RESTAURANT_OPERATIONS_STANDARD.md` → `docs/DELIVERY_DATA_SECURITY_STANDARD.md` → `docs/DELIVERY_OPERATIONAL_VALIDATION_STANDARD.md` → UX/mobile/a11y + server-side tenant isolation + real E2E; **NOT** a lead-only landing; no `DELIVERY_READY=PASS` without trusted CI evidence |
| Dashboard / admin panel | `0web-skill-discovery` → `0web-experience-design-max` → `0web-design-system` (density, tables, states) → layout engineering → `0web-ui-quality-gates` (keyboard, empty/loading/error) |
| Form / funnel step | `0web-experience-design-max` → `0web-ui-quality-gates` (labels, errors, touch targets) → funnel rules in `docs/PORTFOLIO_FUNNELS.md` |
| React refactor | `react-best-practices` when relevant → composition first (see `0web-design-system` → Component API), then `bun test` + typecheck |
| Motion / animation | `0web-experience-design-max` → `docs/design/MOTION.md` → `docs/EXPERIENCE_DESIGN_MAX_STANDARD.md` → `docs/LANDING_PAGE_MOTION_EVIDENCE_STANDARD.md` when landing/home → per-client motion grammar when portfolio → `prefers-reduced-motion` check |
| Layout engineering | `docs/LAYOUT_ENGINEERING_STANDARD.md` → Flexbox/Grid/intrinsic sizing choice → 390/768/1440 QA → overflow/focus/semantic-order review |
| Accessibility review | `.design-rules/SKILL.md` + `.design-rules/references/hig/accessibility.md` + `web-design-guidelines` when useful |
| SEO / content | route `head()` rules in `AGENTS.md`, JSON-LD validators in `package.json`, research/SEO skill only when it adds non-redundant value |

Apple HIG is a review layer, never a visual skin. A landing/CRO skill is an expert, never a section template. The 0WEB or client identity always wins.

## Step 2.4 — Maximum relevant skills

For visual/commercial work, maximize **coverage of expertise**, not the raw number of loaded skills. The selected stack should cover every relevant concern: strategy, art direction, UI/UX, layout engineering, CRO, design system, motion, accessibility, performance/React, SEO/content, browser QA, privacy/security and QA.

A skill may be omitted only when it is genuinely `NOT_APPLICABLE`, redundant or fails security/compatibility review. Record the reason in the PR/changelog. External marketplaces (LobeHub, AwesomeSkill and similar) are discovery sources, not permission to execute unreviewed scripts.

## Step 2.5 — Anti-template / zero-generic requirement

For every current or future portfolio client, derivative, landing page and material redesign, record the creative DNA from `docs/PORTFOLIO_CREATIVE_DIRECTION_STANDARD.md` **before** JSX layout work and obey `docs/PORTFOLIO_ZERO_GENERIC_STANDARD.md`.

At minimum compare against the nearest pages/sites on:

- hero composition;
- section order/narrative;
- typography;
- image treatment;
- grid topology;
- motion grammar;
- signature interaction;
- navigation/header behavior;
- CTA persistence;
- closing/footer composition.

If the design differs mostly by color/logo/copy, do not implement it yet. `GENERIC_COMPOSITION`, `SHARED_VISUAL_SKELETON`, `SKIN_SWAP`, `NO_SIGNATURE_MOMENT`, `MEDIA_STARVATION` and `HIGH_SIMILARITY_UNRESOLVED` are blockers, not warnings cosmeticamente ignoráveis.

## Step 2.55 — Premium completeness

Antes de fechar a arquitetura, aplicar `0web-landing-page-premium` para verificar se a página funciona como **mini-site completo da marca**: identidade própria, módulos pertinentes, conteúdo suficiente, navegação, prova, mídia, SEO, mobile e conversão. Esta camada não prescreve ordem fixa de seções; ela impede páginas visualmente bonitas porém rasas ou incompletas.

O teste obrigatório permanece: se nome e cor puderem ser trocados e a página continuar servindo para outro cliente, não concluir.

## Step 2.6 — Landing experience requirement

Toda landing/home comercial deve aplicar `.agents/skills/0web-landing-page-premium/SKILL.md`, `.agents/skills/0web-landing-experience/SKILL.md`, `.agents/skills/0web-experience-design-max/SKILL.md`, `docs/EXPERIENCE_DESIGN_MAX_STANDARD.md`, `docs/LAYOUT_ENGINEERING_STANDARD.md` e `docs/LANDING_PAGE_MOTION_EVIDENCE_STANDARD.md`.

Isso inclui:

- avaliar a motion matrix global (`fade-up`, `fade-left/right`, `blur-in`, `scale-in`, `stagger-up`, `image-reveal`, `clip-reveal`, `parallax`, `marquee`, `float`, `header-scroll`, `menu-reveal`, `text-line-reveal`, `progress-line`), classificando cada item como `REQUIRED`, `OPTIONAL` ou `NOT_APPLICABLE`;
- avaliar Flexbox, Grid, intrinsic sizing e responsive flow como capabilities explícitas;
- aplicar o máximo pertinente sem transformar motion em decoração obrigatória;
- evitar uma única animação repetida em todas as seções;
- tratar motion como fail-open;
- usar mídia real quando existir e criar brand/context art segura quando faltar mídia, sem fabricar evidência;
- exigir evidência visual em runtime e estados `BEFORE → DURING → AFTER` para signature moments;
- validar 390, 768, 1440 e reduced-motion;
- reutilizar CTA/funil canônico do domínio em vez de duplicar mecanismo de contato.

Referências externas e visuais são repertório, não template. Dexa Experience Design, UI/UX Pro Max, LobeHub/AwesomeSkill, WCRIA, Doğukan Tavlacı, Suprema Mídia, Apple HIG e skills de frontend/UI podem orientar estratégia, ritmo, craft e interação, mas nunca autorizam copiar marca, assets, números, depoimentos ou claims.

## Step 3 — Implement

Preserve the canonical stack. Do not swap router, framework, package manager or security architecture to satisfy an external skill.

For portfolio clients, platform primitives may be shared while visual tokens, composition and art direction remain client-scoped. Derivatives must inherit the **client direction**, not a platform template.

## Step 4 — Verify with evidence

Never claim "works" without output. Minimum for UI changes:

```bash
bun run validate:portfolio-boundaries   # when /portfolio was touched
bun run check:portfolio-uniqueness      # when portfolio composition was touched
bun test
bun run build
```

For new portfolio clients also verify `validate:portfolio-scaffold`, `check:portfolio-originality`, primary funnel/WhatsApp routing, mobile viewport, keyboard, console and reduced motion.

Para landing/home comercial, além dos gates técnicos, registre evidência visual do hero, bloco narrativo principal, serviços, prova/experiência, projetos/cases com imagens visíveis, conteúdo/editorial com mídia real quando disponível, CTA persistente e footer/encerramento.

Para portfolio, validar também coerência entre landing, `catalogCover`, preview/modal/viewer e social/OG. Qualquer drift genérico é reprovação.

## Step 5 — Log

Record in the PR/commit or in `docs/skills/CHANGELOG.md`: task, discovery sources, skills considered/used/rejected, creative direction, layout strategy, findings, changes and validation.

## Conflict precedence

project requirements → security → accessibility → data integrity → business rules → client identity/creative direction → design system engineering → existing architecture → framework constraints → performance → UX → specialized skills → aesthetic references.

## Hard rules

- Commercial portfolio phone/WhatsApp is ordinary project data, not a secret. Use the versioned registry per clientKey; show the full effective number to authorized admins. Confirmed public business phone may appear as non-clickable text/structured data. No direct `tel:`/`wa.me` bypass of the short contextual funnel. Public business address/map and official social links/recent Instagram/Facebook galleries are encouraged. Credentials and visitor PII remain protected. See `docs/PORTFOLIO_FUNNELS.md` (owner clarification 2026-11-30).
- No fabricated testimonials, ratings, awards, metrics, logos or commercial results presented as real. Demo content must be visibly labeled as demo/example.
- No portfolio or derivative may be accepted as visually complete while a zero-generic blocker remains unresolved.
- Legacy projects may remain online during remediation, but are not grandfathered as visually complete.
- Bun 1.4.0 + `bun.lock`; never generate `package-lock.json`.
- Never publish directly to `main`.
