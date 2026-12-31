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

## Teia interativa (complemento 31/12)
Sentido do protocolo: enriquecimento da teia de links. "Como queremos vender algo interativo se as páginas não são interativas!"
- Padrões reutilizáveis por nó: recomendador por necessidade, vitrine com filtros + ficha modal, comparador antes/depois rotulado, capas editoriais de guias, funil em etapas sem texto livre, motion por máscara/stagger/parallax com reduced-motion.
- Cada página de cidade/bairro (/{cidade}/criacao-de-sites) reaproveita os padrões com personalidade própria (família visual, contexto local, FAQ e interações do segmento) — reutilizar interação nunca significa espelhar página.
- Ligações demonstradas no protótipo: seção Teia linka cidades (Curitiba/SJP/Recife), vitrine/catálogo de portfólios, guias e modalidades (mensal/anual/cadastro); modal linka prévia ao vivo e relacionados; recomendador alimenta o funil; guias e famílias apontam ao cadastro.
- Ficha modal, comparador e funil são prova viva do produto: o visitante experimenta na página da 0WEB exatamente o tipo de interação que compraria para o negócio dele.
