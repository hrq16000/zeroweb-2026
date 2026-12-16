# Experiência imersiva em `/portfolio/:slug`

Aplicação da norma global (`docs/GLOBAL_WEB_EXPERIENCE_STANDARD.md`) à zona de
portfólio. Config: `src/config/portfolio-motion-profiles.json`.

## 1. O que é compartilhado e o que não é

Compartilhado: primitives de motion, `PortfolioStandardShell`, funil, popups,
rodapé com crédito de hospedagem, analytics, acessibilidade, gates.

Exclusivo de cada cliente: identidade, composição, ritmo, perfil de motion,
iconografia, capa, copy, SEO e funil.

Design system ≠ mesmo site. As mesmas peças precisam se combinar de forma
diferente em cada projeto.

## 2. Resolução do perfil

```text
overrides[clientKey]  >  defaultsBySegment[segment]  >  SUBTLE/MINIMAL
```

Segmento vem de `src/config/portfolio-catalog.json`. Projetos Managed herdam o
perfil do wizard; projetos custom continuam autorais, mas obedecem ao standard.

## 3. Experiência mínima obrigatória

Um projeto só é considerado premium quando demonstra:

1. transição de entrada da página;
2. tratamento próprio de hero;
3. reveal de seções coerente com o ritmo do negócio;
4. microinterações em cards ou links;
5. feedback explícito no CTA;
6. identidade de movimento reconhecível.

## 4. Signature moments

Registrar por projeto em `decisions[clientKey]`:

```json
{
  "whyThisMotion": "...",
  "signatureMoments": ["hero: ...", "section: ...", "interaction: ..."],
  "motionIntensity": "BALANCED",
  "performanceNotes": "...",
  "accessibilityNotes": "...",
  "originalityNotes": "..."
}
```

## 5. Profundidade e scroll storytelling

Planos sobrepostos, imagem atravessando limite de seção, sticky storytelling e
revelação progressiva são **capacidades opcionais**. Só entram quando o negócio
pede e nunca prejudicam leitura, teclado, mobile ou performance.

## 6. Capas pendentes

As 10 capas bloqueadas deixam de ficar eternamente travadas: podem ser
resolvidas como `BRAND_COMPOSITION` ou `ABSTRACT_BRAND_ART`, usando marca,
tipografia, formas, texturas e tokens reais — sem simular fotografia,
fachada, equipe ou serviço executado que não existam.

Cada nova capa é comparada com os nearest matches do gate de originalidade.

## 7. Rollout em ondas

1. **Onda 0 (esta rodada):** system, config, docs, gate, auditoria. Sem
   redesign.
2. **Onda 1:** projetos `STATIC` com maior tráfego, um lote pequeno por vez.
3. **Onda 2:** demais `STATIC`.
4. **Onda 3:** projetos `BASELINE` que ganham com refinamento.

Projetos autorais já aprovados nas rodadas anteriores **não** são
redesenhados. Motion só entra quando melhora, combina e preserva a identidade.
Nada de codemod cego nas 68 páginas.

## 8. QA de motion por projeto

Relatório com estados `PASS | WARNING | FAIL` para: `heroMotion`,
`sectionMotion`, `interactionMotion`, `pageTransition`, `mobileMotion`,
`reducedMotion`, `performance`. Viewports mínimos: 390px e 1440px.

## 9. Gates

```bash
bun run check:experience-standard
bun run check:portfolio-originality
bun run check:portfolio-projects
bun run validate:portfolio-boundaries
```

## 10. Cinematic Motion 360° — diretriz do operador (10/12/2026)

Aprovado como direção de evolução para todos os portfólios e páginas públicas, com intensidade calibrada à finalidade e à identidade de cada projeto.
O creative brief deve avaliar explicitamente cinematografia, textura, profundidade, scroll 3D/motion 3D, animação e microinterações; selecionar efeitos autorais com propósito narrativo e justificar qualquer contenção. Não significa aplicar WebGL, vídeo ou a mesma coreografia a todos.
Não redefine os bloqueios de publicação da política enxuta de AGENTS.md.

### 10.1 Objetivo e referências

Inspirar-se na galeria de experiências independentes do Astro Themes (https://astro.build/themes/), na galeria Awwwards (https://www.awwwards.com/) e na referência de experiências de produto e scroll storytelling apresentada pelo operador (vídeo Facebook enviado na conversa de 10/12/2026;
https://www.facebook.com/share/r/19yivttjqf/ e
https://sites.construtoresdeia.com.br/). Extrair princípios de movimento e
ritmo, não copiar código, mídia, composição, marca ou layout. O acesso direto
ao reel não foi confirmado; usar o vídeo fornecido como referência visual.
O objetivo é transformar o conteúdo e o produto em protagonistas, mantendo
conversão, SEO, autoria visual e navegação imediata.

### 10.2 Repertório autoral e engenharia compartilhada

Avaliar no brief: hero cinematográfico; revelação de produto por scroll
reversível; sticky/pinning curto e opcional; parallax de camadas; máscaras,
tipografia animada, transições de profundidade; sequências de frames, vídeo com
poster e 3D quando justificável; microinterações de cards, menus e CTA.
Cada efeito tem propósito narrativo, fallback e evidência. Usar 1–3 momentos
assinatura por projeto e orçamento previsto no motion addendum; não confundir
quantidade de efeitos com qualidade. Compartilhar apenas primitives, hooks,
controle de mídia, fallback e medição; nunca composição, coreografia ou assets
entre clientes. Priorizar CSS, APIs nativas, primitives locais e motion/react;
GSAP/ScrollTrigger, Canvas ou WebGL somente se a solução existente não atender
e após avaliação de licença, peso, manutenção e necessidade. Carregar módulos
avançados apenas nas rotas que os utilizem. Não criar motor paralelo se as
primitives existentes forem suficientes.

### 10.3 Requisitos de entrega

- Mobile-first; navegação e acesso ao cardápio/serviços sem esperar animações.
- Scroll natural, sem scroll hijacking; movimento sincronizado e reversível
  quando aplicável; sem pinning invasivo, flashes ou áudio automático.
- Poster otimizado, dimensões reservadas, mídia responsiva, carregamento sob
  demanda, fallback estático e conteúdo SSR no DOM. Sem preload massivo.
- Redução de movimento respeitada desde o início; teclado, foco, toque e
  leitor de tela; interação nunca depende de hover, cursor ou conclusão de vídeo.
- Preservar canonical, H1, conteúdo, dados estruturados, sitemap, identidade,
  catálogo, funil, destino verificado, CTA flutuante, widget lateral e popup
  institucional aplicáveis; nenhum bloqueio visual ao atendimento.
- Mídia real prioritária; arte gerada realista como ilustração de conceito,
  sem fingir produto fotografado, ambiente, avaliação ou resultado comprovado.
  Preservar proveniência, direitos e identificação quando necessária.
- Verificar 390/768/1440px, toque/teclado, reduced motion, fallback sem JS,
  scroll para frente e para trás, CTA e jornada real de conversão. Comparar
  performance com baseline (LCP, CLS, INP quando mensurável, JS, mídia,
  fluidez em dispositivo móvel); usar gates existentes, sem inventar PASS
  nem transformar métricas recomendações em bloqueios automáticos.
- Git/Codex primeiro; Lovable somente preview/ajuste pontual autorizado,
  sem Max mode. Rodadas pequenas, sem alteração global ou rollout em massa.

### 10.4 Piloto escolhido — JK Delícias Gourmet

Status: **R2 EM IMPLEMENTAÇÃO AUTORIZADA em 16/12/2026; publicação depende dos gates e da verificação no host canônico**.
Rota canônica existente: https://0web.com.br/portfolio/jk-delicias-gourmet.
Catálogo público observado em 10/12/2026: pães caseiros, salgados grandes,
hambúrguer artesanal, mini pizzas, mini salgadinhos, chinéque e gostinho bom;
há fotos fornecidas pela JK, busca, filtros, quantidades, cesta, subtotal e
fluxo assistido de pedido com revisão e WhatsApp. O HTML consultado exibe
ícones para hambúrguer e mini pizzas; confirmar assets reais antes de substituí-los.
Escolha: produto visualmente expressivo, variedade e fluxo comercial já
existente permitem provar narrativa e conversão juntas.

**Conceito: Da fornada à sua mesa.** Direção proposta (não afirmar como
conteúdo já implementado):
1. Hero com fotografia real de pão da JK, luz quente, profundidade e reveal
   progressivo; CTA imediato para cardápio.
2. Momento assinatura de ingredientes/camadas de hambúrguer ou pão acompanhando
   a rolagem, com composição conceitual identificável e estática em mobile
   limitado/reduced motion. Não inventar ingredientes ou representar uma
   fotografia do produto real sem fonte; confirmar características do item.
3. Transição de narrativa ao cardápio com fotografias específicas, máscaras
   discretas e feedback de adicionar/remover itens; cesta sempre alcançável.

Preservar todas as categorias, sabores, preços existentes (revalidar dados
voláteis), busca, filtros, contagem, subtotal, revisão, consentimento,
destinatário canônico, condições de retirada/entrega e FAQ. Não converter
solicitação assistida em pedido confirmado ou checkout transacional; não
inventar disponibilidade, frete, prazo ou forma de pagamento. Preservar a
camada institucional aplicável e descoberta no catálogo.

**Execução:** registrar baseline da rota e ativos → desenvolver apenas o piloto
em branch isolada e reaproveitar infraestrutura → validar visual, mobile,
fallback e cesta/funil → PR com evidências e aprovação antes de merge/release.
Manter produção atual intacta até homologação. Nenhum outro portfólio será
redesenhado automaticamente. A adoção de primitives reutilizáveis em novos
projetos depende da evidência real do piloto, sem impor seu visual aos demais.



### 10.5 Recuperação autoral — Garagem & Girassol e JK Delícias Gourmet (16/12/2026)

O responsável autorizou evolução autônoma e publicação dos dois projetos, preservando fatos, ativos e jornadas comerciais.

- **Garagem & Girassol — Solar Bloom:** halo radial de girassol, fotografia de fachada em palco 3D, cartazes reais em planos separados, capítulos editoriais assimétricos, wayfinding fotográfico e quiz próprio.
- **JK Delícias Gourmet — Da fornada à sua mesa:** abertura em luz de forno, textura de farinha, díptico 3D do pão com máscara reversível, prateleiras por categoria e comanda persistente.

Astro Themes é biblioteca de repertório. Nova Quinn, Mio Kain e Zutra Cinematic fornecem ideias isoladas de profundidade, ritmo de mídia e textura/câmera; nenhum tema é copiado, instalado como base ou transformado em template. As duas páginas devem passar pelo No-Brand Test e manter composições, topologias e jornadas diferentes.

**Preservação:** conteúdo factual, fotografias/logos fornecidos, endereço, funil/recipient, menu, preços existentes, cesta, revisão, consentimento, handoff, canonical, indexabilidade e host oficial. Não inventar disponibilidade, horário, frete, preço, ingredientes ou prova social. Reduced-motion e composição mobile são obrigatórios.

**Publicação:** somente após build, checks, QA visual e funcional em 390/768/1440, confirmação de versão no domínio canônico e ausência de regressões de SEO/conversão. Sem redesign em massa de outros clientes.
