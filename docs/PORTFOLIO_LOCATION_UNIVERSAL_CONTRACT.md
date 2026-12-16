# Contrato universal de localidade — portfólios 0WEB

- **Protocolo:** `0WEB-PORTFOLIO-GEO-UNIVERSAL-20261216-R1`
- **Escopo:** todos os portfólios atuais, em desenvolvimento e futuros, além de formulários, funis, pedidos, reservas, orçamentos e cadastros 0WEB.
- **Fonte de contexto no 0WEB:** `GeoLocationProvider` montado no root.
- **Componente canônico:** `GeoIntelligenceLocationField`.
- **Fonte de validação:** IBGE por `geo-intelligence-location.server.ts`; conector central em homologação na PR #665.

## 1. Regra obrigatória

Cidade e UF são uma única localidade canônica, identificada pelo código IBGE. O sistema deve detectar, validar, pré-preencher e selecionar esse par antes de solicitar dados regionais ao visitante.

**É proibido como fluxo padrão:**
- campo livre independente para cidade e UF;
- cidade pré-preenchida com a localidade do estabelecimento quando o campo representa o endereço do visitante;
- pedir novamente a mesma localidade em cada etapa ou funil;
- aceitar texto não validado como localidade confirmada;
- combinar cidade e UF incompatíveis ou escolher homônimos sem UF.

A correção manual continua disponível, mas é opcional e deve ocorrer pelo autocomplete/seleção oficial do IBGE. Digitar texto durante a busca não confirma a localidade; o envio só aceita uma opção canônica selecionada.

## 2. Sequência universal

1. Reaproveitar uma localidade já confirmada pelo visitante, perfil ou contexto inequívoco da página.
2. Na ausência de escolha explícita, detectar cidade e UF por GeoIP/operadora no servidor do portal.
3. Validar o par pelo IBGE e pré-selecionar `{ id, city, state }`.
4. Se o visitante corrigir a localidade, preservar a escolha e sincronizar cidade/UF como uma unidade.
5. Se nenhuma localidade utilizável for detectada, oferecer GPS por ação explícita, como último recurso.
6. Se GeoIP, Core ou IBGE estiver indisponível, usar catálogo/cache local validado sem bloquear a página.
7. Reutilizar o contexto entre páginas, catálogo, funis, solicitações e CRM do mesmo portal, sem repetir perguntas.

A resposta GeoIP tardia nunca pode sobrescrever uma escolha manual/GPS mais recente.

## 3. Bairro e endereço

IP/GeoIP normalmente identifica apenas uma região aproximada, não o bairro exato nem um endereço.

- Não inferir ou inventar bairro a partir de cidade/UF.
- Bairro pode ser reaproveitado quando já conhecido ou vir de fonte de bairros homologada.
- GPS só pode preencher bairro quando houver permissão explícita e precisão suficiente na reversão geográfica.
- Se bairro for necessário e não houver fonte confiável, pedir somente o bairro; não voltar a perguntar cidade/UF.
- Rua, número, complemento e CEP são coletados somente quando a operação exige endereço. Permanecem no portal dono do pedido e nunca são enviados ao Core de localização.

## 4. Integração com o motor EncontreUm

A divisão de responsabilidade é:

- **EncontreUm Platform:** registro universal de portais, ambientes, identidade técnica, permissões e descoberta de capacidades.
- **Ecosistema Serviços Core:** endpoint versionado de validação e pesquisa de municípios IBGE em `GET /api/v1/location`.
- **0WEB:** detecção GeoIP no próprio request, contexto global e formulários consumidores.
- **Demais portais:** conectores próprios por stack, usando o mesmo contrato; sem recriar o motor nem compartilhar bancos de domínio.

O conector 0WEB server-only foi integrado à MAIN pela PR #665. A flag `CORE_LOCATION_ENABLED` continua desligada até cadastro do portal, provisionamento da credencial própria no ambiente server-side e smoke autenticado. Até essa ativação, o 0WEB mantém o resolvedor IBGE local validado como fallback operacional.

O portal envia ao Core somente município e UF. Nunca envia IP, coordenadas, bairro, rua, número, CEP, nome, telefone, lead, pedido ou descrição de atendimento. A credencial do Core não é a credencial do Gateway da EncontreUm Platform.

## 5. Implementação 0WEB

- Root: `src/routes/__root.tsx` monta `GeoLocationProvider` em todas as rotas.
- Contexto: `src/components/site/GeoLocationProvider.tsx`.
- Campo: `src/components/site/GeoIntelligenceLocationField.tsx`.
- Contrato/IBGE: `src/lib/geo-intelligence-location.ts` e `src/lib/geo-intelligence-location.server.ts`.
- Testes globais: `tests/funnel/geo-location-universal-contract.test.ts`.

Todo formulário personalizado de portfólio deve consumir o contexto e o campo canônico ou implementar adaptador equivalente que respeite o mesmo contrato. Não criar um segundo `useState("cidade/UF")` com input de texto livre.

## 6. Primeiro caso corrigido — Delícias da Cami

O formulário de tele-entrega usava cidade fixa e um input livre, ignorando o provider global. A correção passa a:
- consumir `GeoIntelligenceLocationField` com escopo de visitante;
- pré-preencher a localidade detectada;
- exigir seleção IBGE válida antes da revisão do pedido;
- revalidar município/UF/ID no servidor antes do handoff para WhatsApp;
- manter bairro, rua e número apenas como campos operacionais do endereço de entrega.

A cidade/UF do estabelecimento continua sendo conteúdo institucional do negócio; não substitui a localidade do visitante.

## 7. Critérios de aceite para qualquer portfólio

- Cidade/UF aparecem pré-preenchidas e selecionadas quando GeoIP está disponível.
- O visitante não precisa digitar ou escolher a localidade como primeiro passo.
- Correção manual usa catálogo IBGE e nunca aceita texto livre como confirmado.
- Cidade, UF e ID IBGE permanecem coerentes.
- Escolha manual/GPS vence resposta GeoIP tardia.
- GPS não é solicitado automaticamente.
- Bairro não é inventado por IP.
- Endereço e PII não são enviados ao Core.
- Fallback local mantém o formulário funcional.
- QA em 390, 768 e 1440 px, teclado, leitor de tela e reduced-motion.

## 8. Estado de rollout

Este contrato é global e obrigatório para novos trabalhos. A correção Delícias da Cami é o primeiro consumidor de formulário personalizado nesta rodada. Os demais formulários/portfólios precisam ser auditados e migrados em ondas pequenas, com evidência por portal; não declarar todos integrados apenas porque o provider existe no root.
