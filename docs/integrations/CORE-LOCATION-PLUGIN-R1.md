# Integração do 0WEB com o Núcleo de Serviços

Protocolo: `ECOSSISTEMA-CORE-PLUGIN-20261215-R1`.

O conector server-side foi integrado à MAIN pela PR #665 e é inicialmente limitado à validação/pesquisa de municípios IBGE. O código está disponível, mas a ativação operacional permanece bloqueada até o cadastro do portal, provisionamento da credencial própria e smoke autenticado.

Variáveis exclusivamente server-side:
- `CORE_LOCATION_ENABLED` — permanece `false` até a homologação.
- `CORE_API_ORIGIN` — `https://ecosistema-servicos-core.vercel.app`.
- `CORE_PORTAL_TOKEN` — credencial individual do portal `0web`.
- `CORE_API_BYPASS` — bypass de Deployment Protection da Vercel; separado do token do portal.

O portal continua detectando GeoIP pelos cabeçalhos da própria requisição. Envia ao núcleo somente município e UF, nunca IP, coordenadas ou endereço. Se a API central falhar, a resolução e a pesquisa locais atuais continuam funcionando.

Ativação só depois de:
1. API central publicada e smoke autenticado.
2. Portal `0web` registrado e token provisionado.
3. Variáveis server-side configuradas no projeto Vercel correto.
4. Preview validado com fallback.
5. Flag habilitada somente em produção e smoke confirmado.
