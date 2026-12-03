# 0WEB — Presença Web Essencial: navegação e links internos R1

- Data: 01/12/2026
- Repositório: `hrq16000/zeroweb-2026`
- Branch: `feat/pwe-navigation-crosslinks-r1`
- Base: `3e789f185bb8c97c4a09c877ad0a9a68d5ec2483`
- Campanha: `/presenca-web-essencial`
- PR funcional paralela: #580 — mantida intacta

## Objetivo

Tornar a campanha encontrável a partir da navegação institucional e do conteúdo principal, sem alterar o funil, os dados, o preço, o tracking, a rota da campanha ou a PR #580.

## Alterações desta micro-rodada

1. Menu desktop: link direto "Presença Web Essencial" no dropdown Serviços, mesmo quando o catálogo dinâmico estiver indisponível.
2. Menu mobile: link direto equivalente, separado dos itens carregados do catálogo.
3. Home: bloco de descoberta do pacote após o hero, com descrição fiel ao escopo publicado e sem duplicar preço.
4. Rodapé: link direto na coluna Serviços.
5. Mapa do site humano: entrada explícita na seção Principal.
6. Malha contextual já existente: `/servicos/presenca-digital` já aponta para a campanha; a campanha também aponta de volta para Presença Digital. Esses links foram preservados, sem duplicação.

## Exceção institucional autorizada

O responsável aprovou nesta conversa a inclusão de links de navegação no menu e no rodapé. A exceção aos arquivos protegidos `Header.tsx` e `Footer.tsx` é estritamente aditiva e limitada a links da campanha: nenhuma logo, fonte, cor institucional, token, estrutura de marca ou asset foi alterado.

Os hashes de `Header.tsx` e `Footer.tsx` foram atualizados no manifesto `src/config/brand-integrity.json` para refletir exatamente o conteúdo autorizado. O gate `validate:brand-integrity` deve confirmar os novos hashes no CI.

## Isolamento e não interferência

- Não altera `src/routes/presenca-web-essencial.tsx`, `src/routes/r.presenca-web-essencial.ts` nem qualquer arquivo da PR #580.
- Não altera `docs/LP_PRESENCA_WEB_ESSENCIAL_STATUS.md` nem `docs/skills/CHANGELOG.md`, ambos já modificados pela PR #580.
- Não altera DNS, Vercel, Lovable, Supabase, Sheets, Apps Script, WhatsApp, funil ou a fila congelada de 52 mensagens.
- Não cria deployment nem publica diretamente em `main`.

## Validação

- Verificação estática das inserções: concluída por correspondência única dos pontos de edição.
- Cálculo SHA-256 do manifesto conferido contra os hashes originais de `Header.tsx` e `Footer.tsx` antes da alteração; o método de cálculo foi validado com vetor conhecido.
- TypeScript/build, validação de rotas, brand integrity e regressão visual desktop/mobile: aguardam CI da PR.
- Nenhuma alegação de publicação desta micro-rodada: depende de merge aprovado e do fluxo de release autorizado.

## Skill stack aplicado

- `0web-skill-router`: classificação como navegação institucional + SEO interno.
- `0WEB_EXECUTION_CONTRACT` e `0WEB_GIT_FIRST_RELEASE_AND_SEO_POLICY`: branch isolada, PR, sem deploy experimental.
- `0WEB_UNIVERSAL_ADDITIVE_GROWTH_CONSTITUTION`: adição de caminhos internos, preservando páginas e conteúdo existentes.
- Skills visuais adicionais: `NOT_APPLICABLE` — sem redesign ou alteração de composição visual; apenas links aditivos.


## CI — escopo proporcional ao diff

A navegação institucional compartilha Header/Footer apenas nas superfícies institucionais; páginas individuais de portfólio usam `PortfolioStandardShell`. Para este diff estritamente allowlisted:

- Lighthouse mede `/`, `/servicos`, `/portfolio` e `/mapa-do-site` em um shard e uma execução por rota.
- Os thresholds originais permanecem inalterados: Performance ≥ 0,90, SEO/Acessibilidade ≥ 0,95 e os limites Core Web Vitals existentes.
- Regressão visual compara somente Home e índice do portfólio, que usam o Header/Footer institucional.
- E2E de pop-up e funis individuais de portfólio são pulados porque nenhuma rota/funil de portfólio foi alterada.
- Typecheck, unit tests, privacidade, brand integrity, link previews, ícones, indexabilidade e acessibilidade continuam ativos.

O classificador falha fechado: qualquer arquivo fora da allowlist ou mudança adicional em shell/rota de portfólio restaura o escopo global.


## Regressão visual — aprovação responsiva rastreável

No run `46589908526`, a Home desktop passou (0,14%) e o índice do portfólio passou/permaneceu aprovado nos três viewports. As capturas Home tablet/mobile foram revisadas; o hero responsivo já existia no branch base e não foi alterado por esta PR. Somente os hashes exatos destas duas capturas foram adicionados a `tests/visual/approved-hashes.json`, com artefato `15459595808` e digest registrado. As imagens de baseline e o limite global de 2% não foram alterados.
