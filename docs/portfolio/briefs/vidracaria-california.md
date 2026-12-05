# Vidraçaria Califórnia · estudo 0WEB · R1

Escopo autorizado na R2: **demonstração editorial da 0WEB** para apresentação à loja. O catálogo independente e o sitemap editorial entram apenas após validação e publicação. Não é site oficial, não recebe pedidos e não tem autorização presumida da loja.

## Evidências e limites

- Identidade e localização: placa nas fotos recebidas e duas listagens públicas concordam com Rua Alberico Flores Bueno, 691, loja 4, Bairro Alto, Curitiba/PR. [Mapa/listagem](https://avaliacoesbrasil.com/vidracaria/curitiba/vidracaria-california/) · [cadastro empresarial](https://cnpj.biz/09422022000114). Omitir CEP divergente.
- [Diretório setorial](https://ondefica.com.br/box-vidros-e-espelhos/curitiba-pr) sustenta as categorias amplas box, vidros e espelhos. São exemplos de intenção no simulador, não promessa de oferta, instalação, prazo, preço ou garantia.
- Não foi identificado site ou perfil social oficial que confirme catálogo e WhatsApp de orçamento. Fotos recebidas serviram à identificação; não entram no Git, pois enquadram a rua e veículos. Não usar avaliações como prova de serviço nem copiar mídia de terceiros.

## Direções consideradas

| Direção | Hierarquia | Como a pessoa decide | Decisão |
| --- | --- | --- | --- |
| Fachada primeiro | Foto larga, endereço e mapa abrem a visita | Resolve localização antes de escopo | Adiada: falta imagem limpa e aprovada para liderar |
| Galeria de instalação | Trabalhos por ambiente com transições de antes/depois | Decide por prova de trabalho e acabamento | Rejeitada no rascunho: não há acervo autorizado |
| Prancheta de vidro | Lista vertical de aplicações ao lado do desenho técnico | Escolhe a aplicação na origem, informa medidas se souber e revisa | Selecionada: demonstra valor sem fabricar trabalhos |

## Composição e assinatura

Personalidade técnica, calma e de bairro. Conceito: da medida ao briefing. Planos sobrepostos e paralelas de cota em SVG original, explicitamente editorial. Verde mineral, texto claro, título serifado e controles sans. Sem animação autônoma; transição de foco/hover curta e desativável. No celular a ordem prioriza contexto, aplicações e o simulador. A navegação contextual é local; a prova factual é o endereço. O desenho substitui imagem de obra, não evidência.

ROLE_MATRIX: identificação → escolha de aplicação → medidas opcionais → revisão → endereço.
COMPOSITION_MATRIX: hero assimétrico; lista vertical de aplicações; painel único de revisão; sem mosaico de fotos.
RHYTHM_MEDIA_MATRIX: desenho técnico no topo, contraste calmo no simulador, encerramento factual.
ANTI_COPY_MATRIX: sem reutilização de layout/hero de Garagem & Girassol nem de Arildo Madeiras; a escolha direta por aplicação substitui galeria e CTA genérico.

Stack consultado: 0web-skill-router, 0web-portfolio-art-direction, 0web-experience-design-max, lifecycle, SEO individual, Git-first e composição por referências. SVG/CSS locais mantêm o rascunho sem dependências novas. Galeria social, previews hospedados, mapas incorporados e bibliotecas de motion foram descartados nesta etapa por falta de fonte oficial ou benefício proporcional.

## Travas para ativar atendimento comercial real

1. Aval da loja, serviços atuais, canal comercial de destino e direitos de mídia.
2. Cadastro gerenciado, manifesto, card/capas/editoria/SEO e funil real por cliente. Na etapa real, preservar contexto da página, atribuição autorizada e serviço já selecionado; salvar lead com consentimento, revisar e encaminhar apenas ao destino validado.
3. Teste ponta a ponta sintético, QA de teclado e 390/768/1440, gates de publicação e smoke no host efetivo. Sem mexer em DNS, Home ou outras PRs.
4. A demonstração usa o catálogo editorial separado, seguindo o precedente São Francisco Pet Center. Não se configura cliente comercial, schema de oferta, publicidade de disponibilidade, número de telefone ou captação. O visitante pode concluir o fluxo local; medidas opcionais não saem da página.

## Conversão em site operacional · R1/R2

A demonstração que já está no ar não é a entrega do site. A R1 prepara a mesma URL
para renderizar o projeto gerenciado pela 0WEB; o formulário e o painel continuam
sendo os canônicos. A prévia editorial, intacta, não dispara gravação nem WhatsApp.
A R1 não cria cadastro em produção e não autoriza captação.

- A ativação usa `slug` e `clientKey` iguais a `vidracaria-california`, intenção
  `orcamento`, serviços confirmados e composição autoral do editor gerenciado.
  A entrada pública muda somente com a publicação do registro gerenciado.
- Para este piloto, prefira lançar com o **WhatsApp comercial confirmado da loja**.
  Após revisar e registrar o pedido, o visitante precisa abrir a conversa e enviar
  a mensagem; abrir o WhatsApp não é confirmação de entrega. Nunca usar o número
  da agência ou de outro portfólio.
- Sem WhatsApp comercial confirmado, mantenha `lead_only` em homologação até
  comprovar como a loja devolve o orçamento. O protocolo e a caixa de leitura
  não oferecem retorno por si sós, ainda que o backend persista um número. Não
  exponha o telefone do visitante no painel nem conceda papel global para contornar
  essa limitação. Uma alternativa precisa de finalidade informada no funil,
  permissão por loja e teste de revogação antes da ativação.
- Com o aval da loja, crie/reconcilie a ficha por **Painel → Portfólios**, como
  rascunho primeiro. Verifique a apresentação dos serviços e o acesso da conta
  responsável aos pedidos, sem conceder acesso a outros portfólios.
- Em ambiente isolado de homologação, enviar somente pedido sintético identificado
  como TESTE. Validar revisão anterior ao envio, persistência, correspondente no
  painel, protocolo no modo sem número e isolamento por cliente. No modo WhatsApp,
  conferir destino e mensagem sem enviar mensagem de teste à loja.
- Na publicação, conferir HTTP 200, canonical, card único sem selo de demonstração,
  sitemap, reação a falha do envio e layout nos três tamanhos usuais. Reverter o
  gerenciado a rascunho pelo ciclo de vida oficial se necessário, desativando seu
  funil e restaurando a prévia. Não excluir pedidos nem trocar o endereço público.

### Caixa de solicitações isolada para o lojista

A URL autenticada de homologação é `/app/leads/por-portfolio?vista=vidracaria`.
Ela é somente leitura. Não usa a API do painel administrativo. Retorna protocolo,
data, serviço e observação, não telefone, nome, outros clientes ou destinos.
A migration não atribui nenhum acesso. O responsável precisa ter conta verificada;
o operador autoriza só essa conta para a Vidraçaria, sem papel global de admin.
O menu global não muda. Revogar o acesso de leitura não apaga pedidos.

Antes do go-live, aplicar a migration apenas em homologação isolada; validar a
conta real com pedido sintético, negar uma segunda conta e retirar a concessão
de teste. Validar com a loja como o pedido por protocolo será atendido; sem
canal de retorno autorizado não prometer retorno ativo. Não aplicar migration
ou conceder produção enquanto não houver aval para o atendimento.

Testes locais PostgreSQL isolado (sem dependências novas na aplicação, sem WhatsApp):

```sh
sandbox="$(mktemp -d)"
npm install --prefix "$sandbox" --ignore-scripts --save-exact @electric-sql/pglite@0.3.14 zod@3.24.2
NODE_PATH="$sandbox/node_modules" node tests/rls/vidracaria-inbox.pglite.mjs
NODE_PATH="$sandbox/node_modules" node tests/rls/vidracaria-submit.pglite.mjs
```

O primeiro teste verifica permissões de chamada, acesso por cliente/formulário e
revogação. O segundo chama o handler canônico com adaptadores locais de transporte
e registra pedidos em PostgreSQL. Compara o protocolo com o da caixa; confirma
que o número sintético fica no banco e não aparece na caixa; exercita a resposta
com token e a falha de geração usando adaptadores locais, sem navegar a URLs de
WhatsApp ou enviar mensagens. O teste não comprova o destino final, a entrega
da mensagem nem a capacidade de retorno em `lead_only`. Isso não substitui
a homologação pelo navegador com autenticação e ambiente reais.
