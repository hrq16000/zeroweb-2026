# 0WEB — Reformulação da Home | Agência Digital Integrada

**Código:** 0WEB-HOME-AGENCIA-INTEGRADA-R1-20261201  
**Repositório:** hrq16000/zeroweb-2026  
**Branch:** feat/home-agencia-integrada-r1-20261201  
**Base atual:** main após merge da PR #581, SHA 32df6148290c0acf1d7d69ae46833f386eaaf585  
**PR:** #582, retargetada para main  
**Estado:** implementação em branch reconciliada; CI/QA do novo HEAD pendentes.

## 1. Brief estratégico aprovado

- **Posicionamento:** agência digital integrada.
- **Público prioritário:** pequenas empresas, MEIs e negócios locais.
- **Conceito editorial:** “Do Zero ao Digital”.
- **Objetivo principal:** iniciar uma conversa comercial contextual pelo funil canônico.
- **Promessa comunicada:** integrar presença web, redes sociais, descoberta no Google, campanhas e automações para fortalecer a presença digital e facilitar contatos. Não prometer vendas, ranking, leads ou resultados específicos.
- **Princípio comercial:** o cliente pode começar por uma necessidade e ampliar depois; não é obrigado a contratar um pacote completo.

## 2. Creative brief

| Campo | Decisão |
|---|---|
| Business truth | A 0WEB oferece um ecossistema de serviços digitais e tecnologia; a Home precisa explicar a integração sem parecer um catálogo técnico. |
| Audience | Pequenos empresários, MEIs e negócios locais com diferentes níveis de maturidade digital. |
| Single goal | Abrir o funil comercial com contexto e intenção comercial. |
| Personality | Clara, prática, profissional, acessível e conectada. |
| Visual metaphor | Um ecossistema de frentes digitais que convergem para o próximo contato. |
| Layout topology | Hero editorial em duas áreas; painel de integração; lista de necessidades em linhas editoriais; prateleira dinâmica de serviços; vitrine de projetos; processo em três etapas; fechamento com CTA e FAQ. |
| Hero archetype | Headline de posicionamento + explicação direta + CTA primário + visual explicativo de integração. |
| Image strategy | Preservar as capas reais/dinâmicas existentes em Projetos no Ar; sem criar fotos ou provas artificiais e sem mídia pesada nova acima da dobra. |
| Type/color | Reutilizar tipografia, tokens e paleta institucionais existentes. |
| Motion grammar | MotionScope/MotionChoreo existentes; microfeedback CSS de links e ícones; conteúdo visível sem depender de motion. |
| Conversion narrative | Necessidade → caminho adequado → serviços contratáveis/projetos → processo → conversa comercial. |
| Proof strategy | Projetos publicados com capas e links reais, sem inventar depoimentos, números, avaliações ou resultados. |
| Anti-template decisions | Evitar métricas fictícias, testimonials fabricados, grade repetitiva de cards, claims de crescimento garantido e catálogo técnico como primeira mensagem. |

## 3. Arquitetura da Home

1. **Hero:** “Seu negócio merece mais do que estar na internet.” Explica agência integrada e apresenta CTA para fortalecer o negócio.
2. **Descoberta por necessidade:** site profissional, redes sociais, Google/presença local e atração/organização de contatos, cada um ligado à rota existente correspondente.
3. **Oferta contratável:** produtos digitais dinâmicos do catálogo, com preços/escopos vindos da fonte atual; nenhum preço hardcoded.
4. **Projetos no ar:** manter a vitrine existente e os links para sites reais.
5. **Processo:** entender o negócio, definir um caminho possível e publicar/evoluir.
6. **CTA final:** conversa pelo FunnelCTAButton, com as duas perguntas já refletidas no FAQ JSON-LD da Home.

## 4. SEO e integridade

- Atualizar title, description, keywords e textos OG/Twitter para o novo posicionamento.
- Preservar canonical, URLs, Organization, WebSite, WebPage, FAQPage, BreadcrumbList, SearchAction e dados institucionais existentes.
- Acrescentar /solucoes ao ItemList da Home, pois é rota pública existente e recebe links da nova seção.
- Manter as respostas visíveis do FAQ consistentes com o JSON-LD existente.
- Nenhuma garantia de indexação, ranking ou resultado comercial.

## 5. Layout, acessibilidade e motion

- Grid para macrocomposição do hero e das áreas editoriais; Flexbox para grupos unidimensionais e CTAs.
- Mobile-first; sizing intrínseco e quebra natural; sem larguras rígidas além do mínimo necessário para a coluna visual no desktop.
- Um H1; hierarquia semântica; foco visível; links acionáveis por teclado; alvos de toque confortáveis.
- Reutilizar MotionScope/MotionChoreo e motion já aprovado; sem loops, autoplay, parallax ou novas bibliotecas.
- prefers-reduced-motion e SSR continuam preservados; nenhum conteúdo crítico é escondido.

## 6. Escopo e preservação

**Dentro:** Home e metadados da rota /.

**Fora:** Header/Footer globais, marca/logotipo, páginas internas, portfólios individuais, catálogo/dados/preços, banco, CRM, funis, consentimento, WhatsApp flutuante, infraestrutura, DNS, Vercel e publicação no host oficial.

Nenhuma dependência ou CLI foi instalada. Nenhum Max Mode ou operação paga do Lovable foi executada.

## 7. Conciliação de branches concorrentes

- **PR #581:** integrada à main em 01/12/2026 (merge 32df6148290c0acf1d7d69ae46833f386eaaf585). O card de Presença Web Essencial está preservado na Home. PR #582 foi retargetada para main e reconciliada por merge commit, sem reescrever histórico.
- **PR #561:** branch feat/premium-home-showcase-r3-20261127, HEAD b9591af8224b55258900cd7a34483009aa0b9b0b; 17 commits à frente e 44 atrás da main consultada. Lighthouse CI e portfolio-gates falharam no último conjunto conhecido. Não integrar esse HEAD cegamente; a nova rodada parte do estado atual e deixa a PR antiga intacta para reconciliação independente.

## 8. Escopo de CI proporcional

- O resolvedor visual reconhece a combinação exata de rota Home + componente exclusivo da Home e documentação desta rodada como `home,portfolio-index`.
- Mantém build, typecheck, hidratação, sitemap/indexabilidade, prévias/ícones, axe-core, regressão visual e Lighthouse institucional com os thresholds existentes.
- Evita apenas E2E de pop-up/funil de portfólios individuais não alterados. A allowlist é fail-closed: qualquer componente/rota/asset compartilhado adicional retorna ao escopo global.

## 9. Revisão visual e aprovação exata

- O primeiro visual gate apontou diferenças esperadas do novo hero: Home desktop 17,03%, tablet 81,71%, mobile 72,75%. O índice do portfólio permaneceu dentro do baseline desktop/tablet e com mobile já aprovado.
- Capturas do artifact 15461850006 (run 46594686714) foram abertas e inspecionadas em 1280x900, 834x1112 e 393x852. Headline, CTAs, hierarquia, painel e quebras responsivas estão legíveis; sem overflow horizontal, corte ou sobreposição visível.
- Os hashes exatos foram registrados para Home em tests/visual/approved-hashes.json. A aprovação é específica dos pixels revisados; não altera baselines binárias nem o threshold global de 2%.
- O primeiro rerun apontou uma asserção unitária que ainda esperava a evidência anterior da Home (PR #581); o teste foi atualizado para os hashes R1. A falha era de expectativa de teste, sem alteração de runtime.
- A execução CI seguinte deve confirmar os hashes aprovados antes de qualquer merge.

## 10. Validação e estado de release

- **Implementado:** branch isolada; confirmar SHA e arquivos no PR.
- **Já aprovados no HEAD anterior:** build/typecheck, SSR/hidratação, Lighthouse institucional, axe-core, indexabilidade, prévias e ícones. **Pendente:** reexecução do visual gate para confirmar as aprovações exatas e revalidar o HEAD final.
- **Não declarado:** PASS visual, merge, deployment, publicação em 0web.com.br ou sincronização Lovable.
- **Release:** somente após gates verdes, revalidação da main e fluxo de publicação autorizado. Não fazer merge automático apenas porque a PR #581 foi integrada. A política Git-first registra git.deploymentEnabled: false e que o host público ainda pode resolver para Lovable; Vercel READY isolado não prova publicação no domínio oficial.

## 11. Definition of done

- [ ] Copy e hierarquia alinhadas ao posicionamento aprovado.
- [ ] Rotas e links de serviço válidos.
- [ ] Catálogo e projetos continuam dinâmicos e factuais.
- [ ] Funil comercial e analytics preservados.
- [ ] Metadata/JSON-LD/canonical validados.
- [ ] Build/typecheck/tests do SHA candidato verdes.
- [ ] Visual 390/768/1440, teclado e reduced-motion verificados.
- [ ] PR revisada e reconciliada com a main atual.
- [ ] Produção e host oficial verificados separadamente, quando a release for autorizada.
