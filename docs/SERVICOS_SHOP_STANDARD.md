# Padrão do catálogo de serviços `/servicos`

`/servicos` é o catálogo de serviços da 0WEB. Cada serviço pode ser apresentado
como um item comercializável, com imagem, descrição, preço, condições e contratação.
A rota raiz deve ser curta, comparável e orientada à decisão. Não deve ser chamada
de loja nem misturar a navegação do catálogo com páginas institucionais.

## Contrato de publicação

Um serviço só pode aparecer entre as opções de contratação direta quando tiver, no mínimo:

- imagem própria cadastrada no serviço, na primeira imagem válida da galeria ou no OG image da página;
- preço numérico maior que zero;
- nome e categoria;
- descrição curta, adequada ao card;
- link para `/servicos/<slug>`.

Serviços sem imagem ou sem preço não devem ocupar a área de contratação direta.
Devem permanecer disponíveis no fluxo consultivo apropriado, quando elegíveis, até
que o cadastro esteja completo. A página de detalhe continua responsável pelo
escopo, condições e conteúdo completo do serviço.

## Composição do card

Cada card deve apresentar somente o necessário para comparar serviços:

1. imagem;
2. categoria;
3. nome;
4. descrição limitada visualmente a duas linhas;
5. preço e período, quando houver;
6. ação para ver detalhes ou iniciar a compra.

O índice deve priorizar comparação e contratação. FAQs, processo, prova social,
especialidades e conteúdo editorial aprofundado pertencem à página de cada serviço
ou às rotas institucionais específicas. `/servicos/xxx` não faz parte deste contrato de compactação.


## Modalidades e contratação

- **Contratação direta assistida** usa os itens com preço positivo, capa publicada e condições definidas. Em serviços com opções reais, o visitante escolhe o plano na página do serviço. O carrinho persiste no navegador, aceita uma contratação por serviço, substitui a variante anterior e permite remoção antes da revisão.
- **Valor inicial ou sob consulta** abre o funil contextual de proposta quando o escopo precisa ser definido. O diretório também mantém acesso aos demais serviços ativos que não atendem aos critérios da área de compra direta.
- **Projetos personalizados** ficam em `/solucoes`, com retorno ao catálogo. O Presença Web Essencial mantém sua página e seu fluxo dedicado.
- O checkout oferece atendimento assistido. O pagamento online aparece quando o Stripe está habilitado e o carrinho é elegível. O servidor confere os preços avulsos vigentes antes de iniciar a cobrança. Divergências ou valores indisponíveis seguem para revisão assistida. O fluxo disponível não processa mensalidades como pagamento único.

## Campanha e rastreabilidade

- Tráfego Pago Local parte de **R$ 499/mês pela gestão**, com verba de mídia à parte. A proposta define canal, criativos, relatórios e escopo. O serviço abre o funil canônico de proposta a partir da página da campanha.
- O catálogo preserva as tags de campanha ao filtrar, paginar e abrir um serviço. A campanha preserva `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term`, `gclid` e `fbclid` no redirecionamento legado e no link de contato sem JavaScript. O funil reaproveita as UTMs capturadas pelo mecanismo de atribuição já existente.
- Preço fechado, valor inicial, mensalidade e escopo sob proposta devem corresponder ao que o visitante pode contratar. No Tráfego Pago Local, a página da oferta é a fonte pública do valor inicial e suas condições.

## Verificação da PR #614

O Lighthouse de pull request usa o worker de loopback em modo de auditoria de SEO para reproduzir os cabeçalhos de produção. As regras de indexação de cada página, as proteções do staging público e os critérios do Lighthouse continuam aplicáveis.

No checkout inicial `84232c28`, passaram os workflows de build, hidratação e publicação de portfólios. O Portfolio Gates apontou contraste em três textos da faixa da Home. A Home está fora desta rodada, e o resultado desse gate deve ser acompanhado separadamente dos testes comerciais.
