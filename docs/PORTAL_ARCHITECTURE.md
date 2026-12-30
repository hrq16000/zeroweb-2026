# Arquitetura global do portal 0WEB

Estado: **canônico**  
Definido em: 18/09/2026

Este documento fixa a responsabilidade de cada grande área pública do portal.
A regra principal é simples: cada rota deve ter uma função comercial clara e
não deve herdar CTAs, contatos ou comportamentos de outra área.

## 1. Home `/`

A Home é institucional e de direcionamento.

Responsabilidades:
- posicionar a 0WEB;
- explicar a jornada digital;
- destacar poucos serviços, sem virar catálogo;
- mostrar uma amostra de projetos;
- encaminhar para o funil comercial institucional, `/servicos` ou `/portfolio`.

A Home não deve duplicar a loja nem a galeria inteira.

## 2. Catálogo de Serviços `/servicos`

`/servicos` é o Catálogo de Serviços da 0WEB, com jornada de contratação direta. Tecnicamente, exerce a função de loja virtual de serviços, preservando carrinho, checkout e pedidos; a nomenclatura pública permanece Catálogo de Serviços.

Responsabilidades:
- exibir somente produtos prontos para venda;
- mostrar preço, escopo e ação de compra/contratação;
- receber tráfego de campanhas para ofertas específicas;
- preservar carrinho, checkout, pedido e suporte do pedido no mesmo contexto.

Rotas de loja incluem, no mínimo:
- `/servicos/*`;
- `/checkout`;
- `/pedido/*`;
- `/suporte-pedido/*`;
- `/categoria/*`;
- `/marketplace/*`.

O CTA institucional genérico "Solicitar Diagnóstico" não deve competir com a
compra dentro dessas rotas. A ação principal vem do produto/carrinho.

O botão flutuante institucional de atendimento também fica fora da loja. Em
páginas de produto, qualquer ajuda deve manter o contexto do produto por
`serviceSlug`, `ProductActionGate` ou fluxo equivalente.

## 3. Portfólio `/portfolio`

`/portfolio` é galeria e catálogo de projetos publicados.

Responsabilidades:
- descoberta e busca de projetos;
- filtros por segmento/local;
- apresentação visual dos trabalhos;
- entrada para cada landing independente.

A página de catálogo pode usar captação institucional da 0WEB porque ela pertence
à plataforma. Já `/portfolio/:slug` pertence à experiência isolada do projeto.

## 4. Landing `/portfolio/:slug`

Cada projeto é uma landing independente.

Regras obrigatórias:
- identidade visual própria;
- conteúdo próprio;
- assets próprios;
- funil próprio;
- `clientKey` próprio;
- destino WhatsApp próprio quando houver;
- outro canal comercial verificado quando WhatsApp estiver ausente; sem canal, informar indisponibilidade de encaminhamento sem rotular o site como amostra;
- zero fallback para outro cliente ou para contato institucional da 0WEB;
- nenhum CTA institucional deve substituir o funil do projeto.

O contato de um projeto nunca pode resolver para outro projeto.

## 5. `/solucoes`

`/solucoes` é uma camada editorial/institucional para explicar problemas,
estratégias e frentes de atuação. Não é a loja.

Quando existir um produto comprável relacionado, a passagem para contratação
deve terminar em `/servicos/<slug>`.

## 6. Matriz de CTA

| Contexto | CTA principal |
|---|---|
| Home e institucional | funil comercial/diagnóstico 0WEB |
| `/servicos` e produto | ação do produto, carrinho ou checkout |
| `/portfolio` catálogo | descoberta de projeto / captação 0WEB |
| `/portfolio/:slug` | funil exclusivo do cliente |
| Projeto sem WhatsApp | outro canal verificado; sem canal, conclusão honesta sem prometer envio |

## Loja operacional de cliente delivery (capacidade independente)

Uma loja transacional própria do cliente, quando contratada, não transforma `/portfolio` em loja nem reutiliza `/servicos` (produtos da 0WEB). `/portfolio/:slug` continua o site/landing autoral; storefront, checkout e backoffice de restaurante são capacidades de cliente separadas, com `clientKey` e isolamento de `storeId`/`tenantId`. Não chamar `funnelType=pedido`, `external_store` ou CTA WhatsApp de pedido confirmado. Regras e onboarding: `docs/DELIVERY_PROJECT_ONBOARDING_PLAYBOOK.md`; aprovação: `docs/DELIVERY_OPERATIONAL_VALIDATION_STANDARD.md` com `DELIVERY_READY=BLOCKED` até prova de transação real. Nenhuma mudança em rotas existentes é autorizada por este adendo.

## 7. Regra anti-drift

Mudanças futuras devem preservar estas fronteiras:

1. Não transformar a Home em catálogo completo.
2. Não colocar funil ou botão flutuante institucional concorrendo com compra na loja.
3. Não colocar contato/funil 0WEB dentro de uma landing de cliente.
4. Não compartilhar destinos entre `clientKey`.
5. Não converter `/portfolio` em loja.
6. Não converter `/servicos` em galeria de projetos.

Qualquer alteração que atravesse essas fronteiras deve ser tratada como mudança
de arquitetura, não como ajuste visual isolado.


## 8. Gate automatizado

`scripts/validate-portal-architecture.mjs` roda no `prebuild` e protege as
fronteiras principais do portal. Ele deve reprovar regressões como:

- CTA institucional reaparecendo na loja;
- botão flutuante institucional reaparecendo em rotas de compra;
- Home perdendo os caminhos explícitos para Loja e Portfólio;
- canonical de uma rota pública apontando para URL que redireciona;
- breadcrumb de serviço voltando a apontar para âncora antiga da Home.

A documentação explica a intenção; o gate impede que a intenção se perca no código.


## 9. Carrinho da loja

Serviços são unitários no carrinho: clicar novamente no mesmo serviço atualiza
o snapshot, mas não multiplica quantidade nem preço. O cliente pode combinar
serviços diferentes no mesmo pedido.

O checkout preserva o pedido e decide entre pagamento online, quando habilitado,
ou atendimento assistido. Ele não expõe link direto de WhatsApp, telefone ou
e-mail.


## 10. Variantes comerciais e recorrência

Quando uma página de serviço oferece planos reais, o carrinho usa o slug
canônico do serviço mais um `variantId`. Trocar de plano substitui a variante
anterior do mesmo serviço; não cria dois planos concorrentes no mesmo pedido.

Produtos com `pricePeriod` (mensal/recorrente) são registrados no checkout,
mas não são enviados ao Stripe one-time. Até existir cobrança recorrente
nativa, esses pedidos seguem para ativação assistida. Produtos de pagamento
único continuam elegíveis ao pagamento online quando o Stripe estiver ativo.


## 11. Página dinâmica de produto

Em `/servicos/:slug`, quando `price > 0`, a página é transacional: compra e
ajuda contextual do próprio produto. CTAs institucionais genéricos não aparecem
no fim da página nem depois das recomendações.

Quando não há preço transacional, o serviço pode continuar no fluxo consultivo
e usar `ServiceCTA`.


## 12. Atalho de compra na vitrine

A vitrine de `/servicos` oferece "Adicionar ao carrinho" diretamente no card
de cada produto com preço publicado, sem obrigar o visitante a abrir a página
de detalhes. A página de detalhes continua disponível para comparação e leitura.

Troca de variante do mesmo serviço deve ser registrada na telemetria como nova
seleção comercial, mesmo que o slug canônico permaneça igual.


## 13. Checkout assistido sem conta

O visitante pode finalizar pelo atendimento assistido sem criar conta Google.
Nome + WhatsApp válido são obrigatórios; o servidor aplica rate limit e grava
o snapshot na própria jornada do carrinho (`cart_funnel_progress`), que já
alimenta o painel unificado. O retorno usa a sessão opaca como protocolo e não
expõe contato interno.

Login continua necessário para pagamento online e para acompanhar pedidos
autenticados no painel.

Produtos com múltiplos planos não usam "Adicionar ao carrinho" genérico na
vitrine: o card direciona para "Escolher plano" e só então grava a variante.

## 14. Credibilidade da página de obrigado

Métricas, avaliações e depoimentos só podem aparecer em `/obrigado` quando
houver fonte auditável e consentimento documentados. Na ausência dessa prova,
o bloco inteiro fica oculto em vez de publicar números ou histórias exemplificativas.


## 15. Login não é etapa do carrinho

Adicionar um segundo serviço não deve disparar convite de login. O carrinho
continua local e utilizável anonimamente. Login é uma escolha funcional do
checkout: necessário para pagamento online e para histórico autenticado, mas
não para pedir atendimento assistido.

A página de obrigado também não deve prometer canal, SLA, resultado ou
confirmação de pagamento que ainda dependa de evento externo. Para checkout
assistido anônimo, o protocolo substitui a falsa promessa de "ver meu pedido"
no painel.


## 16. Schema da vitrine

A página `/servicos` não publica uma lista estruturada baseada em catálogo
estático. A fonte real da vitrine é o loader conectado ao catálogo público;
por isso o índice declara `CollectionPage` e deixa o schema detalhado para
cada rota de produto. Isso evita anunciar no Google produtos, FAQs ou contagens
que não estejam realmente publicados na loja.


## 17. Semântica de pedido e conversão

Atendimento assistido autenticado usa `payment_method=manual`; o valor
`whatsapp` fica apenas como legado histórico. A interface não presume canal
de contato.

O evento GA4 `purchase` só pode disparar quando `orders.status = paid`.
Criar pedido, abrir a página de obrigado ou entrar em `awaiting_payment`
não contam como venda. Variante comercial é enviada em `item_variant` e
a quantidade permanece 1 para serviços.


## 18. Pipeline unificado do checkout anônimo

O atendimento assistido sem login termina na mesma linha de
`cart_funnel_progress` que começou em `cart_open/cart_update`. A conclusão
usa `step=handoff_assisted`, `payment_channel=assisted` e mantém nome,
WhatsApp e contexto comercial em metadata protegida no servidor.

A sessão do carrinho é o protocolo técnico da jornada. Depois de uma conclusão
válida ela é rotacionada, impedindo que um novo carrinho sobrescreva o lead já
entregue. O endpoint aplica rate limit antes do handoff.

Não criar tabela ou fonte paralela para checkout anônimo: o painel unificado já
consome `cart_funnel_progress` como origem `carrinho`.


## 19. Uma decisão por etapa

O drawer do carrinho não apresenta dois botões que levam para a mesma rota.
Ele tem uma única progressão: `Continuar para checkout`. A escolha entre
pagamento online e atendimento assistido pertence ao checkout, onde há contexto
suficiente para explicar autenticação, recorrência e disponibilidade.

A view administrativa `vw_unified_leads` não concede acesso direto ao papel
`anon`. A migration de hardening mantém leitura autenticada sujeita a RLS e
o fluxo administrativo server-side continua usando service role após validar
a função de administrador.


## 20. Contato operacional institucional

`dynamic_forms.whatsapp_config` controla templates/provider e pode habilitar
alerta, mas números gravados dentro do formulário não são fonte operacional.
Redirect e alerta institucional resolvem o contato pelo módulo server-only
canônico da 0WEB. Isso impede que números de seed, demo ou configuração antiga
voltem a receber leads.

O painel de Leads Unificados traduz `handoff_assisted` para "Atendimento
solicitado" e destaca WhatsApp, valor estimado, recorrência e itens do carrinho
para o operador, mantendo o JSON completo apenas como detalhe técnico.


## 21. Protocolo de atendimento assistido

Checkout assistido anônimo recebe um protocolo curto emitido no servidor a partir
da sessão do carrinho. O protocolo é persistido no metadata do lead, exibido na
página de obrigado e também no painel de Leads Unificados.

A URL pública não expõe a chave interna da sessão do carrinho. O protocolo é um
identificador operacional para conversa com o cliente, não uma credencial.


## 22. Entrada no checkout

Ao abrir `/checkout` com itens, o portal registra uma única etapa
`checkout_started` para a sessão atual, com snapshot dos itens, variantes,
total estimado e indicação de recorrência. Isso permite medir a conversão real
entre carrinho, checkout e atendimento/pagamento sem depender apenas de pageview.

## 23. Telemetria canônica do carrinho

Os componentes de compra registram `add_to_cart` somente por `trackEvent()`.
A função de analytics já persiste o evento de forma best-effort; componentes não
devem chamar `persistEvent("add_to_cart")` em paralelo, evitando contagem
duplicada no funil.

Adicionar um serviço ao carrinho não sugere nem exige login. Autenticação fica
restrita ao pagamento online e ao acompanhamento de pedidos, dentro do checkout.

## 24. Busca enxuta da loja

A barra compartilhada de `/servicos/*` usa um índice textual próprio com apenas
slug, nome, categoria, descrição e palavras-chave. Ela não deve carregar o
catálogo completo nem assinar imagens, galeria ou OG image só para oferecer
sugestões de busca.

A página de vitrine e a página de produto continuam usando suas fontes completas
quando precisam de preço, mídia, conteúdo ou schema. Isso reduz trabalho de
servidor e payload repetido nas rotas da loja sem alterar o catálogo publicado.

## 25. Noindex das rotas transacionais

`/checkout`, `/obrigado` e `/pedido/:id` são páginas operacionais, não
páginas de aquisição. Elas permanecem acessíveis ao crawler apenas para que a
meta `robots=noindex,nofollow` possa ser lida; por isso não devem ser
bloqueadas pelo `robots.txt`.

Áreas administrativas e endpoints continuam bloqueados no `robots.txt`.
As rotas transacionais não entram em sitemap e não devem competir com páginas
de produto nos resultados de busca.


## 26. Confiabilidade do checkout

A sessão canônica do carrinho passa a ser a chave de idempotência da jornada.
Pedidos autenticados usam UUID determinístico por usuário + sessão; tentativas
concorrentes convergem no mesmo pedido. O handoff anônimo verifica replay da
sessão antes do rate limit.

A Checkout Session do Stripe usa `Idempotency-Key` estável por pedido. O
carrinho não é apagado antes do redirecionamento: cancelamento ou falha preservam
a seleção, e a limpeza/rotação acontece somente no retorno de sucesso. Uma trava
local reduz duplo clique; a proteção server-side cobre retries e timeouts.

## 27. Funil comercial da loja

Eventos comerciais usam uma única persistência por ação: `trackEvent` ou
`trackConversion` já encaminham para `persistEvent`, portanto componentes
não podem gravar o mesmo evento uma segunda vez.

A chave `cart_session` acompanha `add_to_cart`, entrada no checkout,
atendimento assistido e início de pagamento. O webhook do Stripe preserva a
metadata do pedido, marca `cart_funnel_progress=payment_paid` e grava
`payment_paid` com o UUID do pedido como chave idempotente.

O painel administrativo calcula o funil a partir do histórico append-only de
`analytics_events`, deduplicado por jornada. A antiga visualização de leads é
explicitamente uma distribuição do estado atual, não uma taxa de conversão.
Atendimento assistido e pagamento online são saídas alternativas do checkout.

## 28. Loader enxuto da vitrine

A rota `/servicos` não usa mais o catálogo editorial completo. A vitrine lê
somente slug, nome, categoria, descrição, palavras-chave, ordem, preço,
periodicidade e a capa principal.

FAQ, benefícios, processo, sections, rich HTML, schema, galeria e OG image ficam
restritos à página individual do produto. A listagem assina apenas uma capa por
serviço e preserva os fallbacks visuais já existentes. Isso reduz consultas,
assinaturas de Storage e payload sem alterar o conteúdo de `/servicos/:slug`.

## 29. SEO da paginação e filtros da loja

Paginação limpa de `/servicos` é indexável e recebe canonical próprio:
`/servicos?page=N`, com relações `prev` e `next` quando aplicáveis.

Busca, categoria e ordenação são estados de navegação, não novas páginas de
aquisição. Combinações com `q`, `cat` ou `sort` usam
`noindex,follow` e canonical da coleção principal. Página solicitada fora do
intervalo real é canonicalizada para a página válida correspondente.

## 30. Saídas e falhas observáveis do checkout

O portal não inventa abandono por timeout. `abandoned` só é gravado quando o
visitante usa explicitamente "Voltar à loja" a partir do checkout. O histórico
append-only registra `checkout_exit_store` para essa decisão.

O retorno do `cancel_url` do Stripe grava `payment_cancelled`, preservando o
carrinho e a referência/metadata já existentes da jornada. O usuário pode tentar
novamente sem gerar um novo pedido.

Falhas confirmadas pelo Stripe usam `payment_intent.payment_failed`. O
`order_id` também é enviado no metadata do PaymentIntent, a jornada passa para
`payment_failed` e o evento analítico recebe UUID determinístico para que
reenvios do webhook não dupliquem a falha. O status comercial do pedido não é
encerrado automaticamente: uma nova tentativa ainda pode resultar em pagamento.

## 31. Conversão por produto e aquisição

O funil comercial administrativo também cruza a jornada do carrinho com o
produto/variante efetivamente selecionado. Como uma nova variante substitui a
anterior no mesmo serviço, somente a seleção mais recente da jornada entra na
leitura por produto.

Para cada produto o painel mostra entrada no carrinho, avanço ao checkout,
resultado comercial (atendimento solicitado ou pagamento confirmado) e venda
paga. A atribuição por origem usa o first touch da própria telemetria V2 e
mantém campanha quando disponível.

Receita é atribuída à origem da jornada usando o `cart_session` do pagamento
confirmado. Essas métricas são operacionais: não misturam tráfego interno,
automação ou bots e não transformam atendimento assistido em venda paga.

## 32. E2E de navegador da loja

`bun run test:e2e:commerce` percorre a loja em Chromium real: adiciona um
produto, abre o drawer, entra no checkout, confirma que o carrinho continua
preservado, testa a validação obrigatória e comprova que plano recorrente não
oferece Stripe one-time.

O modo padrão é deliberadamente não destrutivo e usa
`http://localhost:8080`. Ele não conclui atendimento, não cria pedido e não
chama Stripe. `E2E_BASE_URL` pode apontar para outro ambiente.

Os sinais que persistem telemetria (saída explícita e retorno de cancelamento)
só rodam com `E2E_COMMERCE_WRITE=1`, preferencialmente em QA/local. Mesmo
nesse modo o teste não conclui lead nem pagamento. O contrato do harness roda
no prebuild para impedir que essa proteção seja removida silenciosamente.

## 33. Conhecimento editorial integrado às páginas de serviço

A 0WEB não mantém o Blog como uma seção pública independente. O conteúdo
editorial versionado é associado ao serviço que resolve a intenção do visitante
e renderizado dentro da página canônica desse serviço.

Regras permanentes:

- Cada artigo publicado deve possuir relatedServiceSlug válido.
- A página /servicos/:slug é a proprietária do conteúdo e do contexto comercial.
- Guias e orientações aparecem em blocos expansíveis dentro da página de serviço,
  preservando texto, FAQs, marcadores de CTA e contexto de origem.
- URLs antigas /blog/:slug respondem com 301 para /servicos/:slug#guia-:slug.
- O índice /blog, hubs temáticos e mapas editoriais redirecionam para os
  serviços correspondentes; hubs sem correspondência vão para /servicos.
- As antigas páginas de blueprint /blog-skyscraper/:slug são encaminhadas
  para o serviço correspondente ao pilar editorial.
- Sitemaps de Blog/Editorial/Skyscraper deixam de ser publicados; o sitemap
  principal mantém apenas os mapas canônicos ativos.
- O conteúdo fonte não é apagado. Alterações editoriais futuras devem consolidar
  duplicidades dentro da página proprietária, sem recriar páginas paralelas.
- CTAs incorporados devem manter pagePath e serviceSlug da página de serviço.

Esta camada complementa as fronteiras de Home, Catálogo, Soluções e Portfólio
definidas acima. Não transformar /servicos em blog nem /solucoes em loja.

## 34. Acervo histórico congelado — backups públicos sob pedido (30/12/2026)

Decisão do operador: preservar versões anteriores antes de mudanças materiais, quando solicitado; a cópia histórica permanece acessível por URL própria e não participa das evoluções automáticas do produto. Não reconstruir uma velha página com o mesmo loader, catálogo vivo, preços atuais, componentes globais, funil ou analytics. A versão canônica vigente continua em sua URL original.

- `/servicos/criacao-de-sites_2`: snapshot do conteúdo público observado em 30/12/2026 antes da reestruturação; base Git oficial observada `c8592865fb29f5ca311e0a1755d207e667944c65`. Preservados 63.245 caracteres do texto público do `main`, estilos, logo, imagem de capa e fontes latinas em assets estáticos versionados. Backup privado HTML autossuficiente verificado SHA256 `007d12a9ed85af8964e65070359829fce1056e93a24941e26471d0ef4881e505`. Não publicar HTML SSR bruto com estado de hidratação, URLs assinadas ou scripts.
- Snapshot somente leitura, banner/data e link para versão vigente. Valores/prazos históricos não constituem oferta atual; desativar checkout, submissões, rastreadores, cookies e execução de JS. Não emitir Product/Offer/FAQ schema comercial histórico, nunca permitir mutação de cadastro/carrinho. Links de navegação não são novo funil.
- Arquivo estático independente da árvore de componentes e do loader de `/servicos/$slug`, endpoint literal fora do layout de catálogo, sem chamadas ao banco. Assets versionados sob `public/archives/criacao-de-sites-20261230/`, HTML congelado em `src/lib/archives/`. Proteção CSP restrita; navegação normal para página vigente. Não atualizar automaticamente a cópia nem a lista de snapshots em tarefas de SEO, redesign ou nova publicação. Mudança do arquivo histórico só mediante pedido direto do operador; uma falha técnica crítica deve ser relatada e corrigida com escopo mínimo sem reescrever o conteúdo histórico.
- O operador permite indexação pública e inclusão no sitemap; a cópia é identificada como arquivo histórico com canonical próprio e `index,follow`, sem prometer ranking. O caminho histórico faz parte de `public/sitemap-archives.xml`, sitemap próprio referenciado pelo índice `/sitemap.xml`, com frequência anual, prioridade baixa e data fixa. O sitemap separado preserva a regra de não colocar `/servicos/{slug}` em `sitemap-pages.xml` nem tratar arquivo histórico como serviço comercial no validador JSON-LD de `sitemap-services.xml`. O diff remoto da PR #771 foi conferido e não toca o sitemap. Não incluí-lo como produto à venda nem em catálogos/cases ativos; não criar duplicatas por lote. Preservar histórico em Git e entrega privada do arquivo, com QA e verificação de publicação no Lovable oficial antes de declarar a URL disponível.

A versão futura pode reaproveitar conteúdo, ideias e elementos do acervo por revisão deliberada, nunca importá-lo como dependência viva nem alterá-lo como efeito colateral.
