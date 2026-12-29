# PORTFOLIO SOCIAL LATEST SIX STANDARD

Status: **normativo, obrigatório e global** para todos os portfolios e landing pages de clientes da 0WEB que possuam rede social pública ativa.

## 1. Regra principal

Se o cliente possui Instagram público ativo, a página deve exibir uma seção social rica com as **6 publicações públicas mais recentes verificáveis** do perfil oficial.

A seção não é decorativa. Ela deve usar conteúdo real do cliente, com:

- permalink real da publicação;
- imagem, carrossel ou vídeo real da publicação;
- data de publicação quando verificável;
- tipo do conteúdo (`POST`, `REEL`, `CAROUSEL`);
- identificação do perfil oficial;
- link clicável para a publicação original;
- provenance registrada;
- coleta/refresh recente.

Para Facebook, TikTok, YouTube e outras redes públicas relevantes, aplicar o mesmo princípio de conteúdo social recente conforme a plataforma permitir.

## 2. O que conta como “últimas 6”

“Últimas 6” significa as seis publicações mais recentes por data entre as publicações públicas verificadas do perfil oficial.

Não conta como uma das seis:

- link do perfil;
- link genérico para a rede;
- screenshot sem permalink;
- post de outro perfil;
- mídia stock;
- mídia gerada;
- item antigo escolhido apenas por conveniência;
- mirror sem resolução para a publicação original, quando o permalink oficial deveria existir.

Se a conta oficial possuir menos de seis publicações públicas, usar todas as disponíveis e registrar `SOCIAL_ACCOUNT_HAS_FEWER_THAN_6_POSTS`.

## 3. Ordem de resolução

Para descobrir e renderizar as seis publicações, usar nesta ordem, conforme disponível:

1. conector/API autorizada da rede;
2. permalink e embed/oEmbed público oficial;
3. site/hub oficial que liste os posts;
4. mecanismo de busca e índice público para descoberta;
5. mirror/indexador público para localizar shortcode/permalink;
6. material fornecido pelo responsável.

Um provider bloqueado não encerra a pesquisa. Deve-se trocar de fonte sem contornar autenticação, login, paywall ou conteúdo privado.

## 4. Regra de imagem e vídeo

Cada item social precisa renderizar a própria mídia da publicação, preferencialmente por:

- embed oficial;
- asset público versionado com provenance;
- poster real do reel/vídeo;
- CDN controlado pela 0WEB quando a ingestão for tecnicamente permitida.

Não usar ícone, gradiente ou imagem genérica no lugar da mídia real quando o post estiver resolvido.

### 4.1 Renderização resiliente

Embed/iframe oficial pode ser usado como fonte complementar, mas **não pode ser a única renderização visual** quando a plataforma costuma bloquear terceiros, cookies ou carregamento cross-origin.

Para evitar lacunas visuais:

- preferir mídia real do post versionada em CDN com permalink preservado;
- reel deve ter poster real;
- imagem/carrossel deve ter thumbnail real;
- se o embed falhar, o card deve continuar visualmente completo;
- nunca exibir retângulo cinza, broken-image icon ou área vazia como estado final;
- falha visual de embed gera `SOCIAL_EMBED_BROKEN` e exige fallback estável.

## 5. Factualidade e freshness

A camada social deve guardar no mínimo:

```text
platform
officialProfileUrl
permalink
shortcode/id
mediaType
publishedAt
mediaUrl/embedUrl
captionSummary
collectedAt
provenance
```

Posts devem ser ordenados por `publishedAt DESC`.

A seção deve permitir refresh sem reescrever a landing.

## 6. Gate de publicação

Quando o cliente possui Instagram oficial ativo, uma nova landing ou uma revisão material não pode ser considerada 100% pronta se não houver seis publicações recentes resolvidas, salvo conta com menos de seis posts.

Falhas bloqueantes:

- `SOCIAL_LATEST_6_NOT_RESEARCHED`
- `SOCIAL_LATEST_6_INCOMPLETE`
- `SOCIAL_POST_PERMALINK_MISSING`
- `SOCIAL_POST_REAL_MEDIA_MISSING`
- `SOCIAL_POST_ORIGIN_UNVERIFIED`
- `SOCIAL_FEED_STALE`
- `SOCIAL_EMBED_BROKEN`

Se a página já estiver online, ela pode continuar publicada durante a remediação, mas o estado interno permanece incompleto até o gate ser satisfeito.

## 7. Riqueza mínima da página

A presença social deve enriquecer a experiência, não ficar escondida no rodapé.

A página deve integrar conteúdo social de forma coerente com o negócio, podendo usar:

- grid dos seis posts;
- reels em destaque;
- produtos derivados de posts verificáveis;
- galeria;
- prova de atividade recente;
- chamadas para a publicação original.

A composição visual é específica de cada cliente; o requisito de seis posts é de conteúdo e provenance, não um template visual compartilhado.

## 8. Projetos atuais e futuros

Esta norma é retroativa.

Todo portfolio existente com rede social pública entra na fila de remediação quando for revisado, republicado ou alterado materialmente.

Todo novo projeto deve aplicar esta regra desde a pesquisa inicial.

## 9. Relação com outros padrões

Ler em conjunto com:

- `PORTFOLIO_PUBLIC_MEDIA_INGESTION_STANDARD.md`;
- `PORTFOLIO_ENTITY_ENRICHMENT_STANDARD.md`;
- `PORTFOLIO_PREMIUM_EXPERIENCE_ACCEPTANCE_STANDARD.md`;
- `PORTFOLIO_NEW_CLIENT_PLAYBOOK.md`;
- `PORTFOLIO_RESOURCE_UTILIZATION_STANDARD.md`.

A regra é objetiva: **cliente com Instagram ativo → seis publicações recentes reais, com links reais, mídia real e origem verificável.**

<a id="verificacao"></a>

## Verificação antes do layout e na revisão

1. Buscar nome, variantes, cidade, site, Maps e redes. Comparar os canais comerciais e sinais de identidade antes de associar fontes. Procurar marca nas publicações da própria empresa quando o site estiver indisponível. Registrar a origem do recorte, sem redesenhar ou fabricar marca. Verificar a permissão de uso da mídia.
2. Usar o formato de `src/config/portfolio-evidence/alarmam.json`. Guardar somente evidência pública. Conferir perfil, ordem cronológica, fixados, links individuais, autoria, tipo, resumo e mídia local de cada publicação. Para Reels usar a capa real e o link do vídeo. Conferir o Maps manualmente ou com API autorizada, com data, total, nota, autoria e link da ficha. Não raspar o Google. Indicar se são trechos selecionados.
3. Perfil ou ficha ausente exige `NOT_FOUND`, justificativa em `reason` e duas fontes consultadas em `attempts`. Marca ausente exige motivo. Uma rede bloqueada continua pendente. Não usar ausência para perfil conhecido. Com menos de seis posts comprovar o total com `countSource` e a exceção prevista. Se não houver comentários reproduzíveis, justificar a ausência e apontar para a ficha.
4. Aplicar o [padrão de buscas](PORTFOLIO_INDIVIDUAL_SITE_SEO_STANDARD.md) e revisar a pertinência das respostas. Conferir as imagens, os links, os trechos e a conversão em celular e desktop.

Na revisão, o limite de idade da coleta social é de sete dias. Para pesquisa geral e Google, o limite é de 30 dias. Esses prazos tratam da conferência da fonte, independentemente da data de publicação do post. Revalidar mesmo dentro do prazo se houver novidade conhecida. A página usa um retrato datado. Os testes não atualizam o feed sozinhos nem comprovam a licença.

```sh
curl -fsSL --compressed https://www.instagram.com/alarmam24horas/embed/ | node scripts/check-portfolio-instagram.mjs alarmam
node scripts/new-portfolio-publish-gate.mjs --base=origin/main
bun test tests/portfolio/portfolio-evidence.test.mjs
node scripts/ci-with-prod-preview.mjs -- node scripts/qa-portfolio-evidence.mjs alarmam
```

Substituir o perfil e o slug pelo cliente em revisão. Usar o último comando após o build de produção. Se o embed público mudar ou estiver inacessível, conferir a origem manualmente e registrar as limitações. A comparação do embed não usa login e não substitui a revisão de fixados. A checagem local das evidências cobre publicações, rotas, componentes conhecidos, mídia e dados editoriais alterados. Para outros caminhos, executar a validação explícita do slug. O teste de navegador sem JavaScript lê o HTML, abre as perguntas e decodifica as imagens. Nenhum teste envia leads.

### Conferência do Facebook

Quando houver página pública, conferir também a linha do tempo e as fotos do perfil. O componente incorporado pode mostrar menos itens que a página original. Registrar o perfil, a data de coleta e os seis links individuais com fotos, datas e resumos em `facebook` no arquivo de evidências. Se a fonte oferecer menos itens verificáveis, documentar a limitação em `reason`. Preservar os destinos de cada rede mesmo quando uma campanha aparece em ambas. Conferir o carrossel, as imagens e os links no HTML sem JavaScript.
