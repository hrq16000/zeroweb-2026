# 0WEB Growth Engine F4 — distribuição orgânica

Código: `0WEB-GROWTH-F4-DISTRIBUTION-20261203`
Branch: `feat/growth-f4-distribution`
Base inicial inspecionada: `f554a713ac158a24186c5680ee9b507124761170`
Base reconciliada: `cf6d3a81770ec9f20409726dd24d8327d43a4b4f` (F6, sem interseção de arquivos com F4).
PR: #596.
Data: 03/12/2026 · Uma rodada de implementação (validação e publicação são gates da mesma rodada).

## Feito

- O catálogo na base contém 108 registros. A casca universal já monta a camada de compartilhamento; Catharine Lima Studio tem copy individualizada e serve como canário, sem copiar seu layout.
- Motor existente ampliado: copy editorial aprovada, override gerenciado válido do mesmo slug, fallback factual neutro (nome, subtítulo, cidade/UF e tags); demonstrações explícitas não herdam override comercial. Estado publicado/indexável não equivale a autorização comercial.
- URL oficial de cada projeto e alias de clientKey resolvidos no utilitário; preservação de UTM de campanha explicitamente presentes, limitadas a tokens seguros de source/medium/campaign/content. Não propaga identificadores de clique, preview, termos livres, telefone, e-mail ou parâmetros de terceiros. Canonical e Open Graph originais preservados.
- Botão existente mantém cópia completa com um clique; nova ação aciona Web Share com URL separada e texto sem URL duplicada. Cancelar não copia; indisponibilidade cai para cópia de link. Clipboard recusado tenta cópia legada e finalmente diálogo de seleção manual acessível. Feedback por aria-live e estado visual; evento somente após sucesso, sem texto/PII.
- Explore também mantém rede semântica, cards e schema; acrescenta descoberta explícita do catálogo e apresentação discreta da agência. Crédito existente, CTA contextual e formulário canônico da 0WEB preservados.
- Pop-up existente mantém frequência/configuração, guard de instância, supressão de preview e prioridade do funil. Agora é aviso não modal (sem captura automática de foco/Tab), fecha com Escape, evita disparo durante edição/diálogo, fica acima da pilha de controles e não cobre rodapé visível; reduz movimento conforme preferência.
- Nenhuma alteração individual em F2, Relopar, Letícia, Home R1, catálogo, sitemap, canonical, contato central, estado comercial ou mensagem enviada em rede social. Nenhuma dependência nova e nenhum uso de Lovable Max.

## Validação

- `bun test src/lib/portfolio-share.test.ts`: 9 PASS / 565 asserções, incluindo estrutura original de todas as copies, URL por slug, Catharine, demonstrações, privacidade, UTMs, copy inválida e fallback.
- `tsc --noEmit`: PASS local.
- `validate:portfolio-catalog`: PASS (108 registros / 107 clientes).
- `validate:brand-integrity`: PASS (7 assets protegidos).
- `scan:source-privacy`: PASS, sem novos contatos.
- `git diff --check`: PASS.
- Gate de boundaries local incompleto por checkout parcial (assets de outros projetos não materializados); CI deve executar com árvore completa. Dev Vite integral foi encerrado pelo ambiente local (137); não confundir resultado unitário com build/SSR homologado.
- Chromium local em fixture isolada (componentes reais, analytics/lead/config remotos stubados, CSS Tailwind dos componentes): PASS 390/768/1440 para cópia, compartilhamento, cancelamento, fallback legado/manual, aviso não modal e overflow. Não comprova hidratação SSR nem publicação.
- `scripts/playwright-portfolio-distribution.mjs`: gate real com preview compilado, 390/768/1440, copy/nativa/cancelamento/fallback/seleção manual, aviso não modal/fechamento, overflow e observação de hidratação. Nenhuma solicitação comercial é enviada.

## Em andamento / pendente

PR própria, CI de build + gates da PR, conciliação do head com main e verificação do host efetivo após integração. Produção só pode ser marcada publicada após confirmar SHA e comportamento real; READY isolado não é homologação.

## Decisões de engenharia / skills

Aplicados: 0web-skill-router, política Git-first, execução/constituição aditiva, site individual, padrão share-copy, camada institucional, acessibilidade e princípios Emil/anti-genérico. Priorizado refatorar infraestrutura compartilhada, não redesenhar marcas; motion ornamental, novas bibliotecas, geração de mídias/copies por IA externa e mudanças nas regras comerciais não se aplicam a esta frente. Popup não modal é intencional: mantém a navegação e o CTA do cliente utilizáveis. Nenhum canal de atendimento foi alterado.

Rollback: revert normal da PR F4; preserva conteúdo/configurações dos portfólios e o deployment anterior. Sem force-push, DNS ou deploy redundante.
