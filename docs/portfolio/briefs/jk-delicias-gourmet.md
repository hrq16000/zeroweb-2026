# JK Delícias Gourmet — direção autoral R1
- Verdade: cardápio diário com 23 variações e preços fornecidos; marca e fotos fornecidas pelo operador; endereço na Colônia Rio Grande.
- Público: moradores de São José dos Pinhais que recebem o link pelo WhatsApp e querem pedir sem ficar trocando mensagens.
- Objetivo único: montar, revisar e encaminhar uma solicitação de pedido detalhada à JK.
- Personalidade: artesanal, calorosa, direta e apetitosa. Metáfora: balcão de fornadas com comanda de papel.
- Topologia: vitrine editorial compacta com logo e fotografia de pão; índice rolável de categorias; prateleiras horizontais de sabores com controles de quantidade; comanda lateral e diálogo de fechamento.
- Tipografia: serifada editorial nos títulos; sans-serif legível no cardápio. Paleta creme, chocolate, terracota e verde discreto.
- Mídia: somente as fotos e logotipo fornecidos; sem imagem inventada de hambúrguer ou mini pizza nem pressuposição de sabor fotografado. Capa/OG derivados da foto e marca.
- Navegação: busca com acentos tolerados, categorias, cesta persistente e link de localização; nenhum WhatsApp genérico.
- Ritmo: fotografia de abertura → escolha rápida → comanda → endereço. Em mobile, barra compacta de cesta; revisão em diálogo próprio.
- Interação/motion: alteração de quantidade com feedback imediato, transição curta de botão e abertura do diálogo; reduced-motion desativa transições. Sem 3D/parallax/marquee/loop/blur/reveal que atrase o pedido.
- Conversão: escolha → modalidade solicitada → dados indispensáveis → revisão → persistência de lead e handoff tokenizado. Não promete estoque, frete, entrega, horário, pagamento ou confirmação automática.
- Evidência: cardápio, imagem comercial e logo do briefing. Sem avaliações inventadas.
- Diferencial estrutural: comanda visível com prateleiras por categoria, distinto de cartaz de encomendas da Fran e landing de Toop Assados; engenharia de funil reutilizada, composição não.
- Recursos: catálogo, busca, Grid/Flex, CSS local, HTML semântico, server function, media WebP/OG, URL canonical e QA. Rejeitados biblioteca adicional, geração de imagens não necessárias, cobrança online, análise de estoque e integração de entregadores não contratadas. Referências internas de UX/arte/Emil aplicadas sem instalação externa; pesquisa adicional não deve bloquear o material fornecido.

## Entrega R1 — 02/12/2026

- URL pública de produção assistida: https://jk-delicias-gourmet-0web.vercel.app/ (Vercel, projeto isolado; não muda DNS ou outros portfolios).
- HTTP 200 público confirmado; página e revisão verificadas em navegador ao vivo; POST /api/order retornou 200, subtotal R$ 32,50 para 2 pães tradicionais + 3 mini pizzas de carne + 1 chinéque de amendoim e WhatsApp da JK. Nenhuma mensagem comercial de teste enviada.
- Playwright local: 23 itens, busca sem acento, quantidades, subtotal, persistência da cesta, entrega, revisão, consentimento, destino interceptado; sem overflow horizontal 390/768/1440. Quatro testes unitários (18 asserções) incluindo preços e API.
- Rota nativa /portfolio/jk-delicias-gourmet ainda em design/noindex até build e QA integrado com persistência central. A publicação assistida isolada recalcula preços no servidor e não armazena dados de pedido; a mensagem revisada deve ser enviada pelo comprador no WhatsApp. A JK confirma disponibilidade, frete, prazo e pagamento. Não é checkout transacional.
- Número do perfil comercial fornecido preservado exatamente; verificação da titularidade/recepção da conta WhatsApp não executada. Sem inventar nono dígito, horários ou taxas.

### Evidência técnica final nesta rodada

- Versão pública final: deployment Vercel dpl_HZqbzHZ6PKETcvmRo9t63tsBoeXG, READY; HTTP 200 no HTML e OG JPG; endpoint 200 / subtotal 3250; 400 sem consentimento e 400 para endereço incompleto.
- Suite integral Bun: 1355 pass, 6 skip de testes operacionais/RLS sem ambiente, 0 fail; 9548 assertions. TypeScript remoto aprovado. Validadores de catálogo, fronteiras, identidade, privacidade, funil, imagens e scaffold aprovados. QA nativa com persistência real não foi homologada.
- Fonte reproduzível: executar `bun deploy/jk-delicias-gourmet/build.ts` na raiz; artefatos no caminho JK_OUT (padrão /tmp/jk-static). A API server-side valida a comanda e gera o handoff, sem armazenar dados. O código nativo mantém o transporte de lead compartilhado isolado do transporte standalone.

## Refinamento R2 — 02/12/2026 (R1 permanece funcional)

- Cabeçalho aderente ao topo em desktop, tablet e celular; âncoras e comanda desktop ajustadas à altura do cabeçalho.
- Botão "Copiar divulgação" junto do CTA inicial: mensagem pronta para WhatsApp/redes, URL pública efetiva sem UTM, hashtags e retorno acessível de confirmação; fallback de cópia manual. Nenhum disparo externo.
- Retorno ao topo independente da cesta, com respeito à preferência de movimento reduzido.
- FAQ de seis dúvidas reais do funil: como pedir, entrega, retirada, pagamento, confirmação e ingredientes/alergênicos. Não presume frete, estoque, pagamento ou horários.
- "Explore também": Cris Presentes (mesmo bairro), Mimo Salgados e Doces (afinidade) e Catharine Lima Studio (mesma cidade), todos status published/live no catálogo; HTTP 200, títulos e canonicals correspondentes confirmados no host 0web.com.br. Links externos abrem outra aba para preservar a cesta.
- Publicação standalone mantém seus próprios utilitários; rota nativa mantém compartilhamento, retorno ao topo e malha do PortfolioStandardShell, sem duplicação. Mantidos os preços, 23 variações, 7 categorias, destinatário e backend de pedido assistido.
- QA local com versões do lockfile: build standalone; 4 testes unitários / 18 asserções; Playwright em 390/768/1440 px (cópia real, FAQ expansível, links, cabeçalho aderente, retorno ao topo, 23 itens, busca, quantidade, subtotal R$ 32,50, reload, entrega, consentimento e handoff interceptado). Sem overflow horizontal ou erros de página. Nenhuma mensagem fictícia enviada.
- Rollback: preservar deployment de produção anterior dpl_HZqbzHZ6PKETcvmRo9t63tsBoeXG. Publicação somente no projeto JK; não alterar DNS ou host central.
- Correção de acessibilidade descoberta pela regressão integrada desktop: rótulos de acréscimo/remoção na cesta agora indicam o contexto "na cesta"; os controles da prateleira permanecem identificáveis de forma única. QA local estendido para selecionar duas unidades na prateleira desktop e removê-las pela comanda, sem tocar no subtotal final.


## Direção autoral R2 — Da fornada à sua mesa (16/12/2026)

**Estado:** em implementação autorizada pelo responsável. A composição preserva o cardápio e a jornada de pedido existentes.

### Conceito próprio
A experiência começa dentro da luz quente de um forno: close documental de pão, textura de farinha e papel de comanda. O pão surge em um díptico 3D com máscara reversível ao scroll; a cena desemboca em prateleiras por categoria e em uma comanda sempre acessível. A composição é editorial e tátil, sem adotar o halo floral, os cartazes suspensos ou a geometria de capítulos da Garagem.

### Três hipóteses criativas avaliadas
1. **Fornada em perspectiva (escolhida):** abertura de forno em full bleed, díptico 3D do pão, prateleiras e comanda persistente.
2. **Caderno de receitas:** sequência vertical de fichas editoriais e fotografias documentais, com busca como índice.
3. **Balcão de encomendas:** cena frontal de balcão com comanda lateral e cartões de categoria em camadas.
A opção escolhida conecta a fotografia real de pão ao fluxo de pedido sem alterar a lógica comercial.

### Referências Astro Themes — princípios isolados, sem adoção de template
- https://astro.build/themes/ é biblioteca de projetos variados; não é um design único a copiar.
- Zutra Cinematic (https://astro.build/themes/details/zutra-cinematic-astro-6-portfolio-template-for-visual-creators/): granulação e tratamento de câmera como técnica.
- Nova Quinn (https://astro.build/themes/details/nova-quinn-creative-portfolio-template/): profundidade e scroll como linguagem de movimento, sem copiar sua geometria.
- Mio Kain (https://astro.build/themes/details/mio-kain-playful-creative-portfolio-theme/): ritmo entre mídia e tipografia, sem replicar a composição.

### Experiência e movimento
- Abertura com foto real fornecida, luz de forno, vinheta quente e camada de textura CSS.
- Díptico do pão com perspectiva 3D, translateZ e máscara reversível vinculada ao scroll.
- Prateleiras de produtos mantêm busca, categorias, quantidades, preços e cesta; a profundidade é subordinada à seleção.
- Microinterações nos controles e feedback da comanda; sem animação que bloqueie acesso ao cardápio.
- Mobile reduz tilt e remove sticky prolongado; cesta e revisão permanecem acessíveis.
- Reduced-motion desliga timelines e transforms, mantendo catálogo e pedido totalmente funcionais.

### Guardrails factuais e comerciais
Preservar 23 variações e preços recebidos, busca tolerante a acentos, filtros, quantidades, subtotal, persistência local da cesta, revisão, consentimento e handoff assistido à JK. Não inventar ingredientes, estoque, frete, prazo, pagamento ou confirmação automática. Não converter o fluxo em checkout transacional.

### Fingerprint autoral
oven-light-opening | bread-diptych-3d-reveal | flour-grain-texture | category-shelves | persistent-order-receipt | review-dialog | assisted-handoff.
