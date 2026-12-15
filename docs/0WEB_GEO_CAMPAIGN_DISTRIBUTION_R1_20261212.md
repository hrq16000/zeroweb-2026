# 0WEB — GEO Intelligence 360° — Distribuição institucional R1

**Código:** `0WEB-CHAT-20261212-GEO-CAMPAIGN-DISTRIBUTION-R1`  
**Repositório:** `hrq16000/zeroweb-2026`  
**Campanha:** `/posicionamento-ia`  
**Funil dedicado:** `/funil-geo-intelligence-360`  
**Dependência funcional:** PR #622, integrada à `main`.  
**Frente visual do funil:** PR #626, mantida separada.

## Objetivo

Tornar a campanha GEO encontrável pela navegação institucional e por páginas relacionadas, sem depender de acesso direto ao endereço. A landing e o funil permanecem como destinos canônicos existentes.

## Pontos de descoberta adicionados

1. **Home:** bloco editorial destacado logo após o hero e o destaque Presença Web Essencial, com quatro entregáveis reais e ressalva explícita de que não há garantia de ranking, citação ou recomendação.
2. **Menu desktop:** cartão GEO no dropdown Catálogo, separado dos itens dinâmicos do catálogo.
3. **Menu mobile:** cartão GEO dedicado, também independente do carregamento do catálogo.
4. **Rodapé:** link direto GEO na coluna Serviços.
5. **Páginas relacionadas:** SEO e Marketing Digital recebem chamada pela rota dinâmica de serviços; Google Meu Negócio e Presença Digital recebem chamadas nas suas páginas dedicadas.
6. **Mapa humano do site:** seção de campanha em destaque com link para a landing.

## Atribuição e navegação

- Os links institucionais apontam para `/posicionamento-ia`, nunca diretamente para o formulário.
- Foi criado `geoCampaignHref(placement)` para padronizar `utm_source=0web`, `utm_medium=internal`, `utm_campaign=geo-intelligence-360` e um `utm_content` específico por superfície.
- A landing GEO é servida como HTML independente por handler HTTP; os pontos de entrada usam âncoras de navegação completa, evitando navegação SPA para uma rota sem componente React.
- O script já existente na landing preserva as UTMs para os CTAs do funil dedicado.
- A campanha continua independente; nenhum vínculo, endosso ou garantia por plataformas de IA é sugerido.

## Escopo preservado

- Sem alteração da landing R7, seus conteúdos, preço ou motion.
- Sem alteração dos quatro passos, validações, consentimento, persistência do lead, atribuição ou despacho CRM do funil.
- Sem alteração de catálogo, banco, Supabase, credenciais, DNS, Vercel, Lovable ou dados comerciais.
- Header/Footer recebem apenas links aditivos. Logo, fontes, tokens e assets institucionais permanecem intactos; os hashes autorizados foram atualizados em `src/config/brand-integrity.json`.

## Validação

- Teste unitário criado para normalização e atribuição de links internos: `src/lib/geo-campaign-links.test.ts`.
- Verificações estáticas de pontos de inserção e preservação de destinos concluídas durante a preparação do diff.
- Build, typecheck, testes integrais, gates responsivos/acessibilidade e CI do HEAD ficam a cargo dos workflows desta PR; nenhum resultado é presumido.
- Não declarar publicação no domínio oficial até integração e verificação do host efetivo.

## Skills e governança

- Aplicado `0web-skill-router`, contrato Git-first, política de execução e padrão aditivo.
- `0web-experience-design-max` e skills de redesign foram classificados como `NOT_APPLICABLE`: esta rodada é de descoberta, navegação e cross-links; não altera a direção visual da landing nem redesenha a Home.
- Rollback: revert normal da PR, preservando a campanha e o funil originais.

## Autorização institucional e exceção controlada

- Em 12/12/2026, o responsável aprovou explicitamente a proposta de distribuição GEO (“sim.. faça isso”). A autorização abrange os links comerciais aditivos no Header/Footer e os demais pontos de descoberta desta rodada.
- A exceção não permite substituir ou redesenhar logo, `BrandLogo`, fontes, tokens, `src/styles.css` ou outros assets institucionais. O manifesto SHA-256 registra somente os dois arquivos protegidos que receberam os links aditivos.
- A revisão visual da raiz institucional em desktop/tablet/mobile permanece pendente de evidência antes do merge. A thread P1 fica aberta até a conferência.

## Escopo de validação proporcional

- A allowlist de `institutionalNavigationScope` inclui os arquivos desta distribuição GEO. Como o Header/Footer institucionais não compõem o `PortfolioStandardShell`, o CI limita o escopo visual a `home,portfolio-index` e pula apenas os E2E de pop-up/funil dos portfólios não alterados.
- Permanecem ativos build, typecheck, testes estáticos, hidratação, validação de links/ícones, indexabilidade, acessibilidade e regressão visual da Home/índice. Lighthouse usa o modo institucional em um shard, com os mesmos budgets e thresholds; nenhum critério é afrouxado.

## Correção P1 de acessibilidade já autorizada

- O CI identificou três violações `color-contrast` preexistentes na faixa decorativa da Home (`.ha-rail-track > span:nth-child(1,3,5)`), também registradas na issue #618. A correção mínima substitui a mistura de 13% do foreground por `var(--foreground)`, preservando a tipografia, movimento, layout e cores de destaque.
- A allowlist institucional inclui somente `src/components/site/home-agency-motion.css` para manter o escopo visual em Home/índice; o teste de acessibilidade continua obrigatório. A regressão tablet de Panificadora Doce Coração permanece fora desta PR.

## Evidência visual direcionada da campanha

- A comparação histórica da Home aponta drift anterior ao GEO: a baseline armazenada ainda mostra o hero antigo, enquanto o HEAD de `main` já contém o hero institucional atual. Nenhuma baseline ou threshold foi alterado nesta PR.
- O runner visual agora captura separadamente a seção `home-geo-campaign-title` em desktop (1280×900), tablet (834×1112) e mobile (393×852), além da comparação histórica padrão. As imagens `home-geo-campaign-*.png` permitem revisão direta da peça nova sem mascarar o drift existente.
- A revisão visual manual da seção GEO permanece pendente até inspeção desses três artefatos do CI.
