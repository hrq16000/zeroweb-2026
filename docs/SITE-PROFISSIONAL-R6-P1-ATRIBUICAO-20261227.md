# Site Profissional R6 — continuidade P1 e atribuição de anúncio

Base preservada: PR #741, commit e0e7db8c14480c3e0f275f191f8d0efcd067d9ef. Novo commit filho, sem reescrever ou modificar a branch original. Este patch funcional mantém o layout, textos, oferta e preço da R6; a evolução visual R7 é uma frente isolada.

## Motivo e aceitação

- Revisão Code Review de #741, P1 (comentário 5065189594): seleção GEO já confirmada manualmente ou via GPS era descartada quando o catálogo nacional dinâmico falhava. Reproduzido no artefato real em ambos os modos: Bom Jesus/RS (IBGE 4302303), catálogo bloqueado, seleção perdida, rede requisitada inesperadamente.
- Corrigido: a tripla canônica fornecida pelo motor compartilhado é mantida imediatamente, sem exigir catálogo, novo GPS ou IP. O catálogo é opcional nessa situação e continua disponível para ajuste. Uma mera sugestão IP segue GPS-first quando necessário; o servidor mantém verificação integral do município, não aceita cidade inventada.
- Corrigida perda de utm_term e utm_content. Os sete parâmetros de atribuição (utm_source, utm_medium, utm_campaign, utm_term, utm_content, gclid, fbclid) percorrem CTA nativo, quiz, retorno nativo e API, persistem nas colunas versionadas existentes e são verificados no retorno do insert. Apenas parâmetros permitidos e limitados, sem dados de contato na URL. Sem migrações, alteração de preço, autenticação, banco hospedado ou configuração de anúncios.
- Testes do candidato ampliado em ambiente isolado: 51 unitários aprovados, 204 expectativas; endpoint real com insert e notificação mockados e rede bloqueada, 2 testes/53 expectativas; navegador real 2/2 P1 corrigidos, 5/5 jornadas GPS/edge/IP/homônimo/desktop, caminho nativo cinco passos, todos POST finais interceptados, sem lead/alerta real.
- A validação de produção depende dos gates oficiais no commit desta continuação, sincronização Lovable e verificação do domínio. A presença dos campos no tipo versionado não comprova configuração ou envio real de alertas. Nenhuma alteração em outras páginas, dados ou infraestrutura. 
