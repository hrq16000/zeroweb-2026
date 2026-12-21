# Escopo e validade dos dados na matriz de qualidade

O gerador inclui `truthFreshnessContract: 1` no manifesto e na matriz de novos projetos. O avaliador de qualidade verifica a declaração. A prontidão usa as mesmas falhas. Projetos antigos sem esse contrato seguem as regras anteriores.

## Escopo da oferta

Em `scopeTruth`, registre em listas os serviços confirmados (`supported`), indisponíveis (`notSupported`), condicionais (`conditional`) e sujeitos a diagnóstico (`requiresDiagnosis`). Em `claims`, repita apenas os nomes anunciados sem condições. Registre a evidência em `evidence` e o efeito para o consumidor em `customerImpact`. Use textos para `geography` e `availabilityDependency` ou valor nulo quando não se aplicarem. Se houver limitações, informe onde aparecem por meio de `placement`, com valor `AT_CLAIM` ou `BEFORE_DECISION`.

## Informações que podem mudar

Use uma linha de `freshness` por valor variável publicado. Para cada linha registre `field`, `volatility`, `source`, `owner`, `refreshStrategy`, `verifiedAt`, `staleAfter`, `state` e `fallbackWhenStale`. Datas seguem o formato ISO em UTC ou com fuso explícito. A expiração é exclusiva. Estados válidos para exibição são `STATIC_VERIFIED` e `DYNAMIC_VERIFIED`. Marque `advertisedAsLive` quando a página afirmar atualização em tempo real. Essa afirmação exige estado dinâmico e fonte atual.

Quando faltar confirmação, retire o valor da oferta nova e use o mesmo código em `state` e `fallbackWhenStale`. As opções são `HIDE_UNTIL_REFRESHED`, `ASK_FOR_CURRENT_AVAILABILITY` e `STALE_BLOCKED`. Informe `field` e deixe `displaysValue` e `advertisedAsLive` falsos. Se não houver informações voláteis, a lista pode ficar vazia.

A verificação cobre os registros declarados. A revisão da apresentação e das fontes continua com o responsável. O verificador não consulta sistemas de estoque nem modifica páginas publicadas.
