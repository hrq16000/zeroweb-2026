# Status de adoção — Localização automática universal

**Protocolo:** `ECOSSISTEMA-GEO-INTELLIGENCE-UNIVERSAL-20261214-R1`  
**Data da inspeção:** 14/12/2026  
**Escopo:** 0WEB, OTI, Encontre um Técnico e PapeLemi  
**Contrato canônico:** [Encontre um Técnico — CONTRATO_UNIVERSAL_LOCALIZACAO_AUTOMATICA.md](https://github.com/hrq16000-a11y/encontreumtecnico/blob/main/docs/CONTRATO_UNIVERSAL_LOCALIZACAO_AUTOMATICA.md)

## Decisão

A política já existe no repositório do Encontre um Técnico e também há regras parciais nos AGENTS de 0WEB e OTI. O problema não é ausência total de decisão: é a falta de adoção uniforme e a divergência entre os contratos e o runtime.

A regra é obrigatória em todo portal, página, cadastro, formulário, busca, assistente, funil e checkout, respeitando o significado do campo. A região do visitante deve ser detectada silenciosamente por IP/rede quando confiável; cidade e UF são resolvidas como um par canônico e devem ficar **preenchidas e previamente selecionadas** desde a entrada, quando o campo tiver relação com a localidade do visitante. GPS só é solicitado como último recurso e nunca por carregamento ou rolagem automática.


### Regra operacional confirmada em R2 pelo responsável

- A cidade e a UF detectadas devem aparecer preenchidas e selecionadas automaticamente; não basta oferecer uma sugestão para o visitante clicar.
- Quando o campo perguntar onde a empresa atende, iniciar com a cidade/UF do visitante já selecionada, mantendo edição para outra cidade/UF.
- A localidade do visitante não deve ser confundida com sede ou cobertura real da empresa.
- Preservar a seleção manual e não sobrescrevê-la por atualização IP posterior.
- Validar o par completo com o catálogo IBGE no cliente e no servidor.
- GPS permanece como fallback explícito, nunca como solicitação automática.

## Inventário confirmado em `main`

### 0WEB

**Base atual inspecionada:** `fcc80774b4e502e64cf83c5764d16de8b7587916` (main, 14/12/2026).

- `src/components/site/GeoIntelligenceLocationField.tsx` já resolve GeoIP e valida município/UF pelo catálogo IBGE no fluxo GEO dedicado.
- `src/routes/funil-geo-intelligence-360.tsx` monta esse campo somente na etapa 2 de `/funil-geo-intelligence-360`; a detecção não começa de forma universal na entrada do portal.
- `src/components/funnel/FunnelRunner.tsx` possui captura de localidade/metadados de sessão, mas não fornece um contexto único que preencha e selecione a cidade/UF em todos os campos visíveis dos demais funis.
- `src/lib/geo-location.ts` mantém um helper legado separado. Ele não substitui o campo GEO validado nem constitui, sozinho, um contrato universal.
- A main não possui ainda um resolvedor compartilhado no shell que propague município/UF para todas as páginas, formulários, buscas e funis.

**Implementação necessária em R2:** criar/reutilizar um único contexto de localidade no shell, inicializado silenciosamente por GeoIP; resolver cidade/UF como par IBGE; preencher e selecionar automaticamente os campos pertinentes desde o primeiro momento útil; preservar correção manual; distinguir localidade do visitante de sede/cobertura da empresa; validar novamente no servidor. No campo de área atendida pela empresa, a localidade do visitante é o valor inicial selecionado, mas permanece editável.

A Home `/` e a página `/solucoes` não fazem parte dessa implementação e permanecem protegidas contra alterações nesta campanha.

### OTI

**Base inspecionada:** `64508c7d4e951f3c0f6f43544c0207c541db0461`

- `src/lib/geoContext.ts` possui `detectByIp()` e mantém contexto em memória, mas a busca no código atual encontrou apenas a definição; não foi localizado um consumidor ativo desse helper. A resposta usa cidade/região textual e não garante o par município/UF IBGE.
- `src/components/GeoAutoDetect.tsx` está montado no shell, mas retorna `null`; portanto não executa detecção IP no runtime atual.
- `src/hooks/useGeolocation.ts` inicializa uma cidade aleatória da RMC. O hook é consumido por `CoverageMapSection` para escolher regiões do mapa; isso não é detecção do visitante e não pode ser apresentado como tal.
- `src/components/GeolocationTrigger.tsx` contém código legado que solicita GPS ao entrar na viewport, mas não foi localizado callsite ativo na busca da main. Não reativar esse padrão; GPS somente por último recurso e ação autorizada/permissão já concedida.
- `LocalidadeInput` mantém seleção manual/CEP e o contexto do funil. A PR #754 está aberta e altera essa superfície; a integração GeoIP deve ser sequenciada sobre a base reconciliada para não conflitar.

**Correção:** reaproveitar o contexto existente, substituir qualquer fallback aleatório, remover prompts automáticos de GPS e resolver cidade/UF de forma coerente com o catálogo territorial. Não inferir cobertura operacional a partir da localização.

### Encontre um Técnico

**Base inspecionada:** `09f30012458f21db1c30225e46e3eea05e3e28ec`

- O contrato universal já existe em `docs/CONTRATO_UNIVERSAL_LOCALIZACAO_AUTOMATICA.md` e está referenciado em `AGENTS.md`.
- A detecção GeoIP já funciona em parte do produto: `src/lib/regional-hint.functions.ts` lê os cabeçalhos Vercel de país, UF e cidade; `parseVercelRegion()` rejeita país diferente de BR e UF inválida. Não lê IP bruto nem coordenadas.
- `src/hooks/use-regional-suggestion.ts` reutiliza o sinal por seis horas em sessão. `use-service-locality.ts` prioriza localidade escolhida e depois a sugestão IP. Home e LP3 reaproveitam a cidade/UF e permitem correção; o fluxo de área do técnico também consome a sugestão. A Home/seletores usam catálogo municipal IBGE para escolha canônica.
- A cobertura ainda não é uniforme em todos os formulários. `src/lib/customer-location.ts` e `CustomerLocationButton` são o complemento GPS, com clique ou permissão já concedida; não substituem a detecção IP. O componente não deve disparar nova permissão automaticamente.
- A PR #442 (`feat/location-field-ibge-phase2-20261121`) está aberta e não integrada. Ela contém `LocationField`, sugestão IP e validação IBGE para outras superfícies; precisa ser reconciliada com a main atual, não reconstruída do zero.

**Correção:** preservar o GeoIP Vercel e a sessão já existentes, completar a associação da sugestão ao município IBGE e estender o mesmo contexto às superfícies ainda manuais. Não duplicar provedores nem exigir GPS quando GeoIP/contexto já resolvem município/UF.

### PapeLemi

**Base inspecionada:** `74798fa131360e6ed388f538359e150a1e619578`

- `src/routes/checkout.tsx` solicita CEP, rua, número, bairro, cidade e UF por preenchimento manual.
- Não foi encontrada integração GeoIP no checkout.
- Como o campo é endereço para entrega, a região IP pode sugerir apenas município/UF. Não pode preencher ou presumir endereço, bairro, rua ou número. A confirmação do endereço de entrega permanece explícita.

**Correção:** sugestão discreta de cidade/UF no checkout, com correção e confirmação do cliente, preservando o endereço de entrega e o fluxo atual de pedido.

## Sequência de execução

### R1 — Documentação e inventário

- [x] Identificar o contrato canônico existente no EUT.
- [x] Inspecionar os quatro repositórios e localizar os pontos divergentes.
- [x] Consolidar a referência universal nos AGENTS de 0WEB, OTI e PapeLemi, em branches dedicadas.
- [ ] Integrar os PRs documentais e manter este status como checkpoint.

PRs documentais abertas: [0WEB #646](https://github.com/hrq16000/zeroweb-2026/pull/646), [OTI #755](https://github.com/hrq16000/otecnicodeinformatica_2026/pull/755) e [PapeLemi #38](https://github.com/hrq16000-a11y/papelemi-2026/pull/38). Elas não alteram runtime.

### R2 — Implementação funcional

Frentes independentes, sem editar os mesmos arquivos em paralelo:

1. **0WEB:** GEO Intelligence 360° — seleção atômica município/UF, GeoIP silencioso e validação cliente/servidor.
2. **OTI:** reconciliar #754 primeiro; depois unificar GeoContext, remover fallback aleatório e eliminar solicitação automática de GPS.
3. **EUT:** revisar/reconciliar #442, reutilizar LocationField/IBGE e completar GeoIP como primeira opção.
4. **PapeLemi:** sugestão GeoIP somente para município/UF do endereço de entrega, sem inferir endereço físico.

### R3 — Homologação e publicação

- Testar cenários de acerto, erro, VPN, rede móvel, ausência de IP, cidade homônima, UF incompatível, GPS negado e correção manual.
- Verificar 390/768/1440, teclado, SSR e ausência de regressões nos funis.
- Validar que nenhuma localização manual confirmada seja sobrescrita.
- Fazer merge por repositório, sincronizar/publicar pelo host autorizado e conferir cada URL real. Documentação ou merge não equivalem a publicação.

## Critério de conclusão

A frente só estará concluída quando os quatro portais resolverem município + UF de forma coerente, automática quando confiável, corrigível e sem prompt de GPS desnecessário; quando os servidores rejeitarem pares incompatíveis; e quando os fluxos preservarem seus objetivos específicos (território empresarial, atendimento técnico ou entrega).

**Estimativa:** 3 rodadas de trabalho, sendo R2 paralelizável em até quatro frentes após as dependências de PR. A R3 é uma rodada própria de integração e homologação; não deve ser misturada à implementação.


## Limite de validade do inventário interportais

As seções OTI, Encontre um Técnico e PapeLemi acima preservam o inventário R1 e suas evidências históricas. Elas não foram revalidadas nesta rodada 0WEB; antes de implementar nesses repositórios, confirmar novamente suas respectivas `main`, PRs e contratos. Não tratar os SHAs/estados R1 como estado atual.
