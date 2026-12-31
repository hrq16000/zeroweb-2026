# 0WEB Criação de Sites — Evolução R3 (protótipo Muse)

Preserva a Proposta A aprovada (#783): conceito "negócio aceso na cidade", recomendador por necessidade, 4 famílias, vitrine real, comparador honesto, guias e cadastro em etapas. Sem preço/compra avulsa, sem carrinho, sem blocos legados.

## Referências estudadas (inspiração, sem cópia)
- Envato WordPress / Web Templates: catálogo editorial, ficha de item com galeria + relacionados + prévia ao vivo → nossa ficha modal de projeto.
- Sasly: alternância de composição e ritmo entre seções, hero tipográfico grande → ritmo diferente por seção.
- Pubzi/MYKD: energia de cena, camadas e profundidade → parallax contextual e cards reativos (sem estética gamer).
- Dyat: acesso negado (403) na leitura — registrado, não contornado.
- Avow/Vortexzone/Awwwards: régua de acabamento, máscaras e texto cinético.

## Storyboard de motion por seção
| Seção | Gatilho | Entrada | Estado | Saída/retorno | Mobile/reduced |
|---|---|---|---|---|---|
| Hero | load | título e capturas em camadas, parallax leve | badge flutuante | parallax acompanha scroll | sem parallax; tudo visível |
| Marquee | contínuo | faixa em movimento | — | — | estático em reduced |
| Recomendador | scroll 18% | título sobe, painel entra da direita | troca de dor anima seleção | reaparição ao voltar | empilhado, sem deslocamento lateral |
| Famílias | scroll | stagger 90ms por card | hover eleva e gira -.6° | reaparição | 2 colunas, toque sem hover |
| Vitrine | scroll/filtro | grade assimétrica 7/5/4 | imagem escala no hover; filtro troca lista | modal preserva posição/filtro | 1 coluna |
| Comparador | scroll | máscara clip-path revela | slider arrastável/teclado | — | proporção 4/5 |
| Guias | scroll | capas entram de lados opostos | — | reaparição | empilhado |
| Funil | clique/scroll | máscara revela painel | etapas com barra de progresso | voltar preserva respostas | opções em grade fluida |

Regras: conteúdo visível por padrão (JS só arma animação), transform/opacity/clip-path, nada essencial escondido, `prefers-reduced-motion` desliga tudo.

## Entregas no protótipo
Vitrine 6 projetos reais com filtros e computador/celular; ficha modal com galeria, informações, relacionados e prévia ao vivo em nova aba (fechar preserva posição/filtro/foco); comparador antes simulado rotulado × depois real; 3 capas editoriais distintas; funil necessidade→segmento→município/UF→prioridade→nome/WhatsApp, sem envio real.

Ponto implementa motor real, integração, QA, merge e publicação.

## Teia de serviços (correção de escopo 31/12 — supersede cidade/bairro)
Sentido do protocolo: enriquecimento da teia entre as PÁGINAS NORMAIS DE SERVIÇOS, hoje secas e sem vida. "Como queremos vender algo interativo se as páginas não são interativas!" Esta página é a mãe interativa e o padrão vivo das outras. Cidade/bairro fora deste protocolo.

### Inventário (repo, src/lib/services-data.ts + rota servicos.$slug)
Criação de Sites (mãe, já viva com a A), Landing Pages, Loja Virtual, SEO, Marketing Digital, Tráfego Pago, Google Meu Negócio, Automação com IA, Chatbot WhatsApp, Desenvolvimento de SaaS, Sistemas Web, Gestão de Redes Sociais, Site Express, Cartão Digital, Catálogo Digital, Identidade Visual, Portfólio Empresarial, E-Book Profissional, Vídeos Empresariais, Comunicação Visual, Outdoor Digital.
Secas (template genérico escopo/preço/FAQ sem interação própria): todas exceto Criação de Sites; Tráfego Pago tem variação parcial na rota.

### Reaproveitamento sem espelho (interação → serviço)
- Recomendador por necessidade → SEO/Marketing/Tráfego (dor: ninguém me encontra), Automação/Chatbot (perco contato), Identidade/Redes (pareço menor).
- Vitrine + ficha modal → Landing Pages, Loja Virtual, Portfólio Empresarial, Vídeos, Comunicação Visual/Outdoor (galeria de peças).
- Comparador antes/depois rotulado → SEO, Google Meu Negócio, Identidade Visual, Loja Virtual.
- Capas editoriais de guias → todos, cada um com família visual própria.
- Funil em etapas sem texto livre → todos os CTAs de serviço, com perguntas do segmento.
- Motion máscara/stagger/parallax + reduced-motion → padrão global, ritmo por página.

### Mapa de links serviço ↔ serviço
Ser encontrado: SEO ↔ Marketing Digital ↔ Tráfego Pago ↔ Google Meu Negócio → Criação de Sites.
Vender online: Landing Pages ↔ Loja Virtual ↔ Catálogo Digital → portfólios.
Atender: Automação com IA ↔ Chatbot WhatsApp ↔ Sistemas Web/SaaS.
Imagem: Identidade Visual ↔ Gestão de Redes ↔ Vídeos ↔ Portfólio Empresarial ↔ Cartão Digital.
Modalidades (mensal/anual) e guias ligam todos os nós ao mesmo cadastro.
Ficha modal, comparador e funil são prova viva: o visitante experimenta na 0WEB a interação que compraria.
