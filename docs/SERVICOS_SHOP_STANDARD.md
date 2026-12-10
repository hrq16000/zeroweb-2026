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
