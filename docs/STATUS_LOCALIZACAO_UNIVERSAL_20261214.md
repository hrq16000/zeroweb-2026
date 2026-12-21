# Status de adoção — Localização automática universal

**Protocolo:** `ECOSSISTEMA-GEO-INTELLIGENCE-UNIVERSAL-20261214-R1`  
**Data da inspeção:** 14/12/2026  
**Escopo:** 0WEB, OTI, Encontre um Técnico e PapeLemi  
**Contrato canônico:** [Encontre um Técnico — CONTRATO_UNIVERSAL_LOCALIZACAO_AUTOMATICA.md](https://github.com/hrq16000-a11y/encontreumtecnico/blob/main/docs/CONTRATO_UNIVERSAL_LOCALIZACAO_AUTOMATICA.md)

## Decisão

A política já existe no repositório do Encontre um Técnico e também há regras parciais nos AGENTS de 0WEB e OTI. O problema não é ausência total de decisão: é a falta de adoção uniforme e a divergência entre os contratos e o runtime.

A regra passa a ser obrigatória em todo portal, página, cadastro, formulário, busca, assistente, funil e checkout, respeitando o significado do campo. A região do visitante é detectada silenciosamente por IP/rede quando confiável; cidade e UF são resolvidas como um par canônico; GPS só é solicitado como último recurso e nunca por carregamento ou rolagem automática.

## Inventário confirmado em `main`

### 0WEB

**Base inspecionada:** `18befad2b846c9814236267a11a3a50b8674c7b1`

- O formulário da imagem é a etapa 2 de `/funil-geo-intelligence-360`, em `src/routes/funil-geo-intelligence-360.tsx`.
- A cidade e a UF são dois inputs livres e independentes. A validação aceita uma UF brasileira, mas não verifica se ela corresponde ao município.
- A rota não chama o helper de localização automática.
- `src/lib/geo-location.ts` já possui consulta IP (ipwho.is), mas a resposta atual não fornece/valida um código UF canônico para esse formulário e o objeto de sessão inclui latitude/longitude.
- A implementação GEO deve usar a região IP somente como sugestão inicial para o território da empresa, porque o visitante pode estar em local diferente da sede ou da área real de atendimento. O par deve ser corrigível e validado.

**Correção focal:** trocar cidade/UF independentes por uma seleção atômica de município/UF; inicializar em segundo plano com GeoIP confiável; validar novamente no servidor; não alterar as quatro etapas, a oferta, UTMs, consentimento ou CRM.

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


## 0WEB — localização universal (protocolo 0WEB-CHAT-20261214-GEO-UNIVERSAL-IMPLEMENTATION-R1)

**PR:** #650  
**Branch:** `feat/0web-geo-location-universal-r3-20261214`  
**Estado:** implementação em homologação; ainda não integrada à `main` e não publicada.

- O `GeoLocationProvider` é montado no shell raiz e compartilha a localidade durante a navegação.
- Origem brasileira: cabeçalhos GeoIP da Vercel (`x-vercel-ip-city`, `x-vercel-ip-country-region`, `x-vercel-ip-country`), com validação do par município/UF no catálogo oficial do IBGE.
- GPS não é solicitado automaticamente; permanece como fallback explícito.
- Seleção manual de visitante persiste na sessão e prevalece sobre respostas assíncronas de IP/GPS.
- Campos de território empresarial recebem a localidade como valor inicial editável, sem substituir o contexto do visitante.
- Consumidores integrados/auditados: funis dinâmicos, ContactFormWhatsApp, formulário de lead de portfólio, GEO Intelligence 360°, LeadWidget, diagnóstico institucional, HomeChatbot, catálogo regional de portfólios e quizzes de portfólio.
- Formulários internacionais preservam o fluxo local; fallback legado por IP só é usado sob demanda e quando o país detectado não é Brasil.
- Homologação inclui testes de município/UF, precedência manual, GPS, opções de radio/select, sessão de funil e regressão dos portfólios.
- Não reduzir gates de performance, SEO, hidratação, acessibilidade ou regressão visual para aprovar a PR.


## Checkpoint de integração GEO Universal R3 — 15/12/2026

- PR de implementação: #650.
- HEAD funcional antes da atualização concorrente: `5ff6f0a5def777f0c68fd28954adcf8a10e651b4`.
- MAIN atual confirmado: `2a4f47eb705064bc05d6ba0ab35494ecd8ef9736` (merge da PR #652, Pousada Azul Atlântica R2).
- A MAIN avançou 29 commits após `8ee35f97ff2d15fff0a05c7b21e4284ede6cab8a`; a branch precisa incorporar essa atualização por merge, sem rebase/force-push.
- Comparação dos arquivos alterados desde a base comum `8ee35f97`: nenhum caminho sobreposto entre a atualização recente da MAIN e as alterações GEO R3.
- Correção de LCP Renata Beauty: desativar somente a animação scroll-driven da seção `#promocao`; preservar movimento das demais seções e todos os thresholds Lighthouse.
- O teste GEO específico aprovou 18/18 contratos; build e testes estáticos aprovados. Hidratação passou em nova execução após uma falha transitória.
- Não considerar a PR concluída até sincronizar com a MAIN atual, aprovar os quatro shards Lighthouse e os gates obrigatórios, integrar e confirmar a versão de produção.
