# GLOBAL WEB EXPERIENCE STANDARD

Norma permanente de produto. Independente da arquitetura da 0WEB: qualquer
domínio ou repositório do ecossistema adota este contrato **antes** de começar
a construir páginas.

Máquina: `src/config/experience-capabilities.json`.

## 1. Princípio

Uma página fantástica não é a que tem mais animação. É aquela em que
identidade, conteúdo, movimento e conversão parecem parte da mesma ideia.

Nunca aceitar como pronto:

- página estática genérica (hero + cards + CTA) só porque o build passou;
- página saturada de efeitos sem propósito.

## 2. Camadas obrigatórias

Toda página cumpre, simultaneamente:

```text
ENGINEERING · BRAND · MOTION · INTERACTION · CONTENT · CONVERSION
SEO · ACCESSIBILITY · PERFORMANCE · ORIGINALITY · PRIVACY
```

O padrão universal é a **capacidade**. A execução visual permanece individual:
mesmas primitives, composições diferentes.

## 3. Hierarquia tecnológica

```text
CSS → APIs nativas do navegador → motion system do projeto →
biblioteca leve especializada → biblioteca pesada só com justificativa
```

Uma skill nunca justifica sozinha uma dependência nova.

## 4. Motion system

Primitives oficiais, não animação avulsa espalhada por componentes:

`MotionScope · MotionReveal · MotionStagger · MotionTextReveal ·
MotionImageReveal · MotionCounter` (+ `useInViewOnce`,
`usePrefersReducedMotion`).

Regras invioláveis:

1. conteúdo existe no DOM e é visível sem JS (SSR/SEO intactos);
2. anima apenas `transform`, `opacity`, `clip-path`;
3. `prefers-reduced-motion: reduce` remove deslocamento, parallax e zoom, e
   **nunca** esconde conteúdo;
4. entrada em viewport ocorre uma única vez;
5. animação nunca torna botão, foco ou leitura inacessível.

## 5. Intensidade

```text
SUBTLE · BALANCED · EXPRESSIVE · IMMERSIVE
```

Não existe `MAXIMUM_EVERYTHING`. Jurídico não se move como hamburgueria.

## 6. Motion profile por projeto

Campos em `motionProfileSchema` (intensity, preset, heroMotion, sectionReveal,
imageReveal, textReveal, iconMotion, hoverBehavior, depthBehavior,
scrollBehavior, staggerPattern, reducedMotionFallback e comportamento explícito
para desktop, tablet e mobile).

Presets (`EDITORIAL · CINEMATIC · TECHNICAL · PLAYFUL · LUXURY · ORGANIC ·
BOLD · MINIMAL`) são famílias combináveis, não templates fechados.

## 7. Motion budget

Por página: no máximo 3 signature moments, 1 camada de parallax, 1 grupo em
stagger por viewport, 1 animação em loop. Tudo mexendo = nada em foco.

## 8. Signature moments

Cada projeto tem no mínimo 1 momento de hero, 1 de seção e 1 de interação.
Podem ser extremamente sutis — mas precisam existir e ser próprios.

## 9. Interação e microinterações

Botões: hover, focus visível, pressed, loading, success quando aplicável.
Cards: resposta contextual (imagem, profundidade, elevação).
Links: revelação de sublinhado + foco explícito. Ícones interativos com
feedback. Sem gimmick.

## 10. Acessibilidade

Além de reduced motion: foco nunca se perde, leitura não é interrompida,
leitor de tela não recebe conteúdo duplicado, elemento animado não vira
armadilha de foco. Base: `docs/design/ACCESSIBILITY.md`.

## 11. Performance

Budgets em `src/config/portfolio-performance.json` +
`performanceBudget` das capabilities. Nunca fixar número sem medir baseline.
Proibido animar `width`, `height`, `top`, `left`, `margin`.

## 12. Mobile explícito

Cada capability declara `desktopBehavior`, `tabletBehavior`, `mobileBehavior` e
`reducedMotionBehavior`. Mobile não é desktop reduzido.

## 13. Capas autênticas

```text
PHOTO_DERIVED · BRAND_COMPOSITION · ABSTRACT_BRAND_ART
```

Nunca inventar fachada, funcionário, produto ou serviço executado. Nenhuma capa
pode ser "logo ao centro + gradiente + nome embaixo" repetido.

## 14. Originalidade inclui motion

A auditoria considera `motionProfile`, `heroMotion`, `sectionRhythm`,
`transitionStyle` e `interactionPattern`. Dois projetos não podem ser clones
animados.

## 15. Skill profile

`branding · motion · interaction · storytelling · conversion · seo ·
accessibility · performance · originality · privacy`, cada um
`REQUIRED | OPTIONAL | NOT_APPLICABLE`.

## 16. Gate

`bun run check:experience-standard` (report-only) e
`check:experience-standard:enforce`. Bloqueiam apenas falhas objetivas:

```text
MOTION_CONTENT_INACCESSIBLE · REDUCED_MOTION_BROKEN ·
MOTION_CAUSES_LAYOUT_SHIFT · INTERACTION_UNUSABLE ·
MOBILE_OVERFLOW · PERFORMANCE_REGRESSION
```

Nunca bloquear por gosto. Qualidade autoral continua em review humano.

## 17. Documentação de decisão

Cada projeto registra `whyThisMotion`, `signatureMoments`, `motionIntensity`,
`performanceNotes`, `accessibilityNotes`, `originalityNotes` em
`portfolio-motion-profiles.json → decisions`.

## 18. Identidade não é portável

A norma é global. A identidade não. Cada domínio tem público, marca, objetivo,
intensidade, funil e linguagem próprios.

## 19. Contrato de novos projetos (vigente desde a Onda 6)

Nenhum projeto novo entra em `/portfolio/<slug>` sem, já no nascimento:

1. perfil de motion resolvível (`overrides[slug]` ou `defaultsBySegment`,
   com fallback `default`);
2. pelo menos um sinal real de experiência no componente do cliente
   (primitives de `src/components/motion`, `motion/react`, `animate-*`,
   `transition*` ou `hover:`);
3. nenhuma animação infinita sem guarda de `prefers-reduced-motion`;
4. assinatura perceptível própria — não reaproveitar a combinação de outro
   cliente (reutilizar primitives é infraestrutura, não clone);
5. funil próprio, capa/logo próprios, SEO próprio e contato só no servidor.

Itens 1–3 são verificados por `bun run validate:portfolio-scaffold`
(bloqueante). Item 4 é medido por `bun run check:experience-standard`
(`MOTION_CLONES`, `MOTION_GROUPS`). Item 5 pelos gates já existentes de
originalidade, capas, boundaries e privacidade.

O nível de experiência publicado no admin vem exclusivamente de
`src/config/portfolio-experience-levels.json`, gerado pelo gate. Ninguém
classifica projeto à mão.


## 20. Cinematic Interaction 360° — referência ampliada (2026-12-15)

**Escopo:** toda nova página pública, home, serviço, campanha, landing page, hub e todo redesign material; inclui todos os portfólios. Páginas existentes não recebem redesign em massa por esta norma: a regra passa a valer em novas entregas e revisões materiais, preservando o que já está aprovado.

### 20.1 Princípio de aceite

Cinematic Motion 360° evolui para uma experiência em que o visitante não apenas assiste ao movimento: ele consegue influenciar, explorar ou compreender algo por meio da interação.

O mínimo esperado é:
- identidade visual e direção de arte próprias;
- narrativa com ritmo e transições intencionais;
- profundidade visual coerente com o assunto;
- os signature moments já exigidos nesta norma, com pelo menos um momento de interação que tenha relação clara com a marca, o conteúdo, o produto ou a decisão do visitante;
- feedback perceptível para pointer, toque, scroll, seleção ou estado, conforme a natureza da página;
- navegação, conteúdo e conversão utilizáveis imediatamente, sem depender da conclusão de uma animação.

Uma página pode ser sofisticada e discreta. O requisito é intenção, originalidade e resposta real — não quantidade de efeitos.

### 20.2 Cena interativa e resposta do ambiente

Quando compatível com o projeto, avaliar e registrar:
- camadas de primeiro plano, plano intermediário e fundo;
- câmera, perspectiva e profundidade que respondem ao movimento do ponteiro;
- elementos que reagem à aproximação, seleção, toque ou passagem do visitante;
- partículas e fenômenos ambientais (neve, poeira, névoa, água, luz, vento) quando sustentarem a narrativa;
- objetos que abrem, revelam, deslocam, conectam ou transformam outros elementos;
- animação contínua ou em loop quando fizer sentido para o ambiente, com controle e estratégia de pausa/redução;
- scroll que conduz câmera, cenário, mídia e capítulos sem sequestrar a rolagem.

A referência de cena enviada pelo operador em 15/12/2026 descreve um ambiente nevado em 3D, personagem em movimento, câmera acompanhando o mouse, partículas no chão, pedras reagindo à aproximação e uma abertura/revelação do cenário. Ela passa a ser um exemplo de **interação encadeada**: movimento do visitante → resposta da câmera → ação do personagem → reação do ambiente → revelação → continuidade/loop.

A simulação deve ser tecnicamente honesta: só chamar de física/simulação física quando houver comportamento físico implementado. Uma reação visual coreografada pode ser excelente, mas não deve ser descrita como física real sem fundamento.

### 20.3 3D, WebGL e alternativas

3D/WebGL/Canvas, modelos espaciais, partículas, shaders, câmera reativa e simulação são capacidades avançadas a avaliar — não dependências obrigatórias em todas as páginas.

- Usar 3D quando ele explicar, demonstrar ou expressar melhor a entidade, o produto, o espaço ou a narrativa.
- Quando 3D não agregar valor, entregar a mesma qualidade de intenção com vídeo otimizado, SVG, camadas 2D, fotografia, tipografia cinética, scroll storytelling, transições e microinterações.
- Classificar cada capacidade como `REQUIRED`, `OPTIONAL` ou `NOT_APPLICABLE`; justificar decisões materiais.
- Não copiar cena, personagem, geometria, assets, coreografia, identidade ou layout de qualquer referência.
- Não introduzir engine ou biblioteca pesada quando primitives locais, CSS ou APIs nativas resolverem o problema.

### 20.4 Pointer, toque e navegação

- Desktop: mouse/trackpad podem controlar câmera, profundidade, foco, elementos ou estados quando isso fizer sentido.
- Mobile/tablet: definir uma interação equivalente por toque, arraste, scroll ou controles explícitos; nunca exigir mouse, hover ou cursor customizado.
- Não ocultar informação, CTA ou navegação atrás de hover.
- Não usar scroll hijacking; sticky/pinning deve ser curto, reversível e não bloquear a rolagem natural.
- Toda ação deve ter feedback, estado previsível e saída clara.

### 20.5 Abertura, carregamento e continuidade

- O primeiro paint deve apresentar marca, conteúdo essencial e uma composição estável; não exibir página sem CSS enquanto a experiência é montada.
- Preloader só existe quando há trabalho real de carregamento; não inventar espera nem segurar o visitante para reproduzir uma animação.
- A cena avançada não pode atrasar o H1, a proposta de valor, a navegação ou o CTA principal.
- Reservar dimensões de mídia e usar poster/fallback para evitar layout shift.
- Inicializar recursos pesados sob demanda, preferencialmente após o conteúdo prioritário; pausar cenas fora da viewport e limitar resolução/partículas conforme capacidade do dispositivo.
- O site continua completo sem WebGL, sem JavaScript e com rede limitada.

### 20.6 Mobile, acessibilidade e performance

- Projetar composições próprias para 390 px, 768 px e 1440 px; mobile não é apenas redução da versão desktop.
- Respeitar `prefers-reduced-motion`: remover deslocamentos, parallax, loops e efeitos cinéticos desnecessários sem retirar conteúdo ou funcionalidade.
- Garantir teclado, foco visível, semântica, contraste e controles acessíveis.
- Conteúdo essencial permanece no DOM/SSR, indexável e legível sem animação; movimento nunca substitui texto, H1, links ou dados estruturados.
- Oferecer fallback 2D/estático para WebGL e dispositivos incompatíveis.
- Medir LCP, CLS, INP, peso de mídia, JavaScript, fluidez, memória e consumo de bateria contra a baseline real; não declarar desempenho aprovado sem medição.

### 20.7 Referências incorporadas — uso por princípio

| Referência | Princípio absorvido | Limite de adoção |
|---|---|---|
| [Awwwards](https://www.awwwards.com/) | **biblioteca internacional de projetos e referências premiadas**: navegar por centenas de sites de diferentes autores, estúdios, marcas e segmentos; awards, nominees, collections, categorias, tags, tecnologias, países, fontes e tendências | plataforma de descoberta e pesquisa contínua; nunca reduzir a um único site-modelo, copiar uma página, nem presumir que todo projeto listado seja premiado da mesma forma |
| [Awwwards — Mobile Excellence Guidelines](https://www.awwwards.com/mobile-excellence-guidelines.pdf) | mobile-friendliness, velocidade/performance, boas práticas e usabilidade como dimensões de qualidade | aplicar critérios compatíveis com o produto e medir no projeto real |
| [Lando Norris](https://landonorris.com/) | navegação como jornada, apresentação vertical, controles, narrativa editorial, capítulos e galerias com identidade própria | não copiar estrutura, texto, assets, cores ou coreografia |
| [Igloo Inc.](https://www.igloo.inc/) | referência visual para experiência espacial 3D/WebGL e navegação/transições imersivas | reavaliar diretamente no navegador; não inferir detalhes técnicos não verificados |
| Cena 3D enviada pelo operador em 15/12/2026 | câmera reativa ao mouse, personagem, partículas ambientais, reação de objetos, revelação de cenário e loop | usar como gramática de interação; criar cenário e comportamento autorais para cada projeto |

Mabiê e Andrade também integram o acervo canônico: [evidências PX360 e tradução autoral](research/PORTFOLIO_REFERENCE_MABIE_ANDRADE_PX360_2026-12-17.md). Catálogo, sacola, diagnóstico e composição audiovisual são repertórios selecionáveis, não templates; preservar funis, GEO e camada institucional da 0WEB.

Toda referência deve passar por: **princípio transferível → tradução específica para o projeto → elementos que não serão copiados**. A decisão final considera marca, conteúdo real, objetivo, público, mídia disponível, funil e capacidade dos dispositivos.

#### Awwwards como biblioteca de pesquisa — não como referência unitária

Awwwards deve ser tratado como um **acervo vivo e navegável de múltiplos projetos**, não como um exemplo visual isolado. A pesquisa deve explorar a galeria e suas dimensões de descoberta:
- **Awards:** Sites of the Day, Month e Year, Honorable Mentions, Nominees e distinções por área.
- **Categorias/segmentos:** por exemplo, E-commerce, Architecture, Business & Corporate, Culture & Education, Design Agencies, Food & Drink, Hotel/Restaurant, Photography, Sports, Technology, Web & Interactive e outras pertinentes ao cliente.
- **Tags/experiências:** 3D, Animation, Gestures/Interaction, Microinteractions, Parallax, Photo & Video, Storytelling, Transitions, Unusual Navigation, Scrolling, Sound/Audio, Responsive e demais padrões relevantes.
- **Tecnologias:** WebGL, Three.js, GSAP, React, CSS animations, Canvas, Lottie e outras identificadas nos projetos.
- **Collections/Elements:** repertório temático de componentes e padrões como Hero, Gallery, Menu, Footer, CTA, Loading, Mouse Interaction, Transition, Interaction, Layout, Scroll e UI.
- **Tendências e diversidade:** comparar projetos de segmentos, épocas, linguagens e tecnologias diferentes; não transformar uma tendência isolada em regra universal.

**Procedimento de pesquisa para cada entrega material:**
1. Partir do segmento, objetivo, público e jornada reais do cliente.
2. Explorar mais de uma categoria/coleção e múltiplos projetos relevantes na galeria; não encerrar a pesquisa após abrir um único site.
3. Selecionar referências por função (ex.: hero, narrativa, produto, menu, galeria, interação, transição, conversão), e não apenas pela aparência geral.
4. Abrir os sites originais e observar o comportamento real quando acessíveis; distinguir o que foi observado do que é inferido por screenshot, descrição ou tag.
5. Registrar links e princípios transferíveis, comparar convergências e soluções distintas, e traduzir apenas o que serve à marca e ao negócio em questão.
6. Não copiar layout, identidade, texto, código, assets, personagem, animação proprietária ou composição final; verificar licenças antes de reutilizar qualquer material.

**Nenhuma referência é um esqueleto.** Não existe layout, design, template, ordem de seções ou identidade visual padrão derivada do Awwwards ou de outro site. Cada projeto precisa de uma composição integralmente concebida a partir da marca, do negócio, do público, da mídia real e da jornada daquele cliente. O padrão Cinematic Interaction 360° estabelece nível de qualidade e repertório de capacidades, nunca uma estética uniforme.

A quantidade de sites pesquisados deve ser proporcional à complexidade da entrega. O princípio obrigatório é **pesquisa multi-referência**, com variedade suficiente para evitar dependência de um único exemplo e produzir uma direção autoral fundamentada. Awwwards é fonte recorrente de descoberta para portfólios e também para homes, serviços, campanhas, páginas de produto, e-commerce e experiências editoriais.


### 20.8 Gate de experiência

Antes de concluir uma nova página ou redesign material, verificar:
- [ ] assinatura de movimento e interação definida para a página;
- [ ] causa e efeito da interação são perceptíveis e úteis;
- [ ] pointer e alternativa touch testados quando aplicáveis;
- [ ] scroll natural, retorno de estados e navegação preservados;
- [ ] experiência completa em reduced motion e fallback sem WebGL;
- [ ] conteúdo/SEO/CTA disponíveis antes e independentemente da cena;
- [ ] 390/768/1440, contraste, teclado, foco e overflow verificados;
- [ ] mídia, bundle e fluidez comparados com a baseline;
- [ ] originalidade avaliada contra as referências e páginas próximas.

Esta seção amplia o padrão global; não autoriza redesign automático, cópia de referências, alteração de identidade, remoção de conteúdo ou mudança de funil já aprovado.
