# 0WEB — Mikaela Diarista | checkpoint de retomada R3

Código: **0WEB-MIKAELA-R3-RELEASE-20261212**

Atualizado em 09/12/2026. Repositório: `hrq16000/zeroweb-2026`.
Branch de continuidade: `feat/mikaela-diarista-r1`.
Main observada: `161517c345407a472f892f7ef1a6c02b8726256d`.
Base funcional R1: `8ffc34a078c69ce82db8e92f312a7ac7c0de7a33`.
Checkpoint técnico R2: `4913f5e94b14ea5b2eacc70447de22d93a1fdeb2`.
O commit que contém este documento é um delta exclusivamente documental.

## Missão e restrições

Concluir a entrega profissional e a homologação da R1/R2, sem reconstruir o projeto, em uma frente R3.
Não liberar a contratação nem publicar a página antes de 12/12/2026, 00:00, America/Sao_Paulo.
GitHub como fonte de verdade; nenhuma intervenção em Lovable, Supabase ou cofres.
Não alterar outros portfólios nem iniciar novo motor de funil global.
Oferta informada: R$ 175,00 por até 8 horas, São José dos Pinhais e região.
Disponibilidade, materiais e deslocamento sujeitos a confirmação. Sem avaliações inventadas, garantias indevidas ou dados pessoais desnecessários.
Não versionar telefone ou retrato antes da liberação; após a data, confirmar autorização da titular para eventual publicação do retrato e usar somente o canal comercial fornecido no briefing original.

## Estado verificado em 09/12

- R1 e R2 estão na branch remota, não na main.
- A rota dedicada, composição, shell 0WEB, formulário, guarda server-side, SEO e SVG social existem no código.
- A rota chama `getMikaelaPublicState`; data e contato configurado são condições cumulativas. Sem contato, não disponibiliza a página.
- `prepareMikaelaWhatsApp` valida dados, consentimento e data, resolve o clientKey exato e devolve o link do WhatsApp. Não persiste leads. Não afirmar existência de CRM ou reserva confirmada.
- O formulário tem dois passos, edição, revisão e consentimento; a casca desabilita o CTA comercial duplicado e a narrativa compartilhada, mas mantém a camada institucional.
- O catálogo, discovery, clientes, registry, manifesto e registro WhatsApp ainda não contêm o slug. O draft JSON é apenas proposta de ativação, não registro operacional.
- Existem cinco casos de teste focal no arquivo de testes. Não foram executados; build, CI e QA visual não foram comprovados.
- A imagem JPEG depende da geração no pipeline; SVG e logotipo são os ativos versionados. Foto original ainda ausente.
- A consulta à automação previamente relatada retornou 404; não considerar publicação agendada como comprovada. Retomar pelo GitHub.

## Ordem de execução

### A. Preparação antes da data de lançamento

1. Ler AGENTS.md, este checkpoint, o brief e o draft de lançamento.
2. Conferir HEAD real da main e da branch; preservar os commits já existentes, conciliar somente conflitos do próprio escopo, sem force push.
3. Revisar o formulário e os testes. Quando houver ambiente com dependências oficiais, executar `bun test tests/portfolio/mikaela-diarista.test.ts`. Fazer build e validar o bloqueio pré-data/sem canal, sem cadastrar contato de teste real nem enviar mensagens.
4. Se não houver ambiente de execução, registrar impedimento real e manter branch sem merge.

### B. Ativação somente após a data autorizada

5. Confirmar data local antes de qualquer escrita de ativação. Verificar canal comercial indicado pela operadora/titular no briefing original. Registrar somente em `src/config/portfolio-whatsapp.json` pelo clientKey `mikaela-diarista`; não copiar número para JSX, documentação, logs ou metadados.
6. Aplicar o draft `docs/portfolio/drafts/mikaela-diarista-launch.json` aos registros canônicos: catálogo, clientes, discovery, client keys e registry; conciliar manifesto e demais índices exigidos pela versão corrente do portal. Somente declarar published/live/indexable quando a rota e o canal estiverem prontos. Não duplicar registros.
7. Gerar JPEG OG com `node scripts/generate-social-jpg.mjs` (verificar comando no checkout); validar geração de sitemap e registros derivados pelos mecanismos existentes, sem alterar scripts globais para contornar gates. Conferir que o shell mantém popup da 0WEB e não abre outro funil comercial.
8. Foto: adicionar somente se houver arquivo original acessível e autorização para uso público. Caso contrário, preservar a identidade gráfica original e registrar ausência da foto; não criar retrato fictício.
9. Executar testes focais, build oficial e gates aplicáveis. Confirmar SSR, canonical, robots, schema, OG JPEG, busca pelo nome/slug e sitemap.
10. QA de navegação/teclado, contraste, reflow e funil em 390/768/1440 px. Validar mensagens/links com interceptação ou dados fictícios e sem envio ao número real. Confirmar revisão, edição, consentimento e rejeição de datas inválidas. Verificar que não há armazenamento de dados do cliente no novo funil e que falhas não redirecionam a outro destinatário.
11. Criar/reutilizar PR exclusiva; exigir checks aplicáveis e base atual. Merge autorizado somente quando elegível e após a data. Confirmar deploy oficial e HTTP 200 da URL, presença real no catálogo e sitemap. Não declarar indexação do Google sem evidência.

## Critério de encerramento e relatório

Registrar PR, SHA de merge, SHA/identificador de deployment quando disponível, resultados reais de checks, data de QA, evidências da rota pública, catálogo, sitemap, funil e popup, além de bloqueios e riscos remanescentes.
Se houver falha, manter o estado honesto: preparado / validado / integrado / publicado são estados diferentes.
Rollback por revert do delta próprio se necessário; não restaurar main inteira nem reescrever histórico.

URL prevista: https://0web.com.br/portfolio/mikaela-diarista

## Responsabilidade de continuidade

R3 é uma rodada de liberação, não de redesign. A ausência de CI não equivale a aprovação. Não criar outra automação duplicada sem verificar a existente.

## Evidência R3-A — pré-homologação em 09/12/2026

- Fonte isolada `src/lib/mikaela-diarista.ts` conferida byte a byte pelo Git blob SHA `0f436b013c0164b0b6e82bbfbff79a36c6ed16e4`.
- TypeScript isolado: `tsc --noEmit --strict --target es2022` PASS.
- Node.js 22.16.0, testes equivalentes aos cinco casos focais do Bun e um caso adicional de campos em branco/ausência de confirmação falsa: **6/6 PASS**, 0 falhas. Foram testados corte temporal no fuso brasileiro, oferta/resumo, consentimento, exigência de canal e data, calendário válido e confirmação externa.
- Limitação: não é execução do Bun oficial, não valida componente React, server function, SSR, build, dependências nem interface visual. Nenhum contato cadastrado ou mensagem real enviada.
- Workflows existentes inspecionados: build-validate, E2E · Hidratação, portfolio-gates e New Portfolio Publication Gate disparam em pull_request. Solicitar CI através de PR em draft, sem merge ou lançamento antecipado.
- Main observada permanece `161517c345407a472f892f7ef1a6c02b8726256d`.
