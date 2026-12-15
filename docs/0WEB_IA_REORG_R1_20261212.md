# 0WEB — Reorganização da Arquitetura de Informação R1

**Código de continuidade:** 0WEB-CHAT-20261212-IA-REORG-R1
**Repositório:** hrq16000/zeroweb-2026
**Base inicial:** 7d14f408be34bd15c4c7e0d155a6ccf86b12e968
**Branch:** feat/0web-ia-reorg-r1-20261212
**Destino:** main
**Objetivo:** eliminar o Blog como seção pública independente e integrar o conhecimento editorial às páginas de serviço, com navegação mais simples e menos URLs concorrentes.

## Decisões de arquitetura

1. Menu principal desktop: Início, Catálogo, Soluções, Portfólio e Sobre.
2. Menu mobile: somente destinos primários; catálogo de serviços continua acessível no próprio menu.
3. Rodapé: remover Blog; manter Portfólio e Aplicações (a rota /cases contém aplicações de autoridade distintas dos projetos do portfólio), Planos, suporte e links institucionais.
4. Cada artigo da base editorial recebe um relatedServiceSlug válido.
5. A página de serviço apresenta guias e orientações expansíveis, preservando conteúdo, FAQs e CTAs.
6. Os CTAs dos guias usam o contexto da página de serviço e o serviceSlug correspondente.
7. O JSON-LD das páginas de serviço inclui Article para os guias exibidos.

## Migração de URLs

- /blog → /servicos (301).
- /blog/:slug → /servicos/:serviceSlug#guia-:slug (301), preservando query parameters.
- Hubs temáticos e mapa editorial → serviço canônico correspondente (301).
- /blog/cluster/:cluster → serviço principal do cluster (301).
- /blog-skyscraper/:slug → serviço correspondente ao pilar do blueprint (301).
- Sitemaps Blog/Editorial/Skyscraper e RSS antigos → 410 Gone e removidos do sitemap index.

## Preservação e qualidade

- Nenhum registro de artigo é apagado da fonte versionada.
- Conteúdo antigo fica acessível dentro da página de serviço proprietária.
- As URLs antigas não permanecem como páginas independentes concorrentes.
- Os textos não são reescritos automaticamente nesta rodada; conteúdos relacionados são agrupados sob a página proprietária. Duplicidades textuais serão refinadas em revisão editorial posterior, sem apagar conteúdo.
- Não criar banco, painel paralelo, credenciais ou novas dependências pagas.

## Exceção institucional delimitada — 12/12/2026

A reorganização dos menus desktop/mobile e dos links do rodapé foi autorizada pelo responsável como parte desta frente. A alteração limita-se a rótulos e destinos de navegação: não redesenha nem substitui logo, BrandLogo, fontes, tokens, CSS, dimensões ou identidade visual. Como Header.tsx e Footer.tsx pertencem à zona institucional protegida, seus hashes SHA-256 são atualizados no manifesto somente para registrar esta alteração de navegação autorizada; o gate de integridade permanece ativo.

## Tratamento dos blueprints Skyscraper

O calendário Skyscraper contém 24 blueprints editoriais, não 24 artigos finais. O renderer gera prosa genérica por template, linhas de tabela de placeholder e instruções explícitas para inserir dados reais antes de publicar. Por isso, esses blueprints não são incorporados como conteúdo público concluído nesta R1: as URLs antigas redirecionam para o serviço canônico do pilar, enquanto os registros versionados permanecem disponíveis para produção editorial futura. Isso evita expor conteúdo incompleto ou estatísticas sem validação.

## Validação exigida

- Testar todos os 30 artigos com associação válida a serviço.
- Testar redirects 301 e preservação de query parameters.
- Testar âncoras de artigos incorporados.
- Validar Header, Footer, menu mobile e desktop.
- Validar sitemap index e respostas 410 dos mapas/feed descontinuados.
- Executar build, testes, SEO diff, SSR/hidratação, acessibilidade e gates existentes.
- Publicar somente após gates aprovados e confirmar SHA do deployment e resposta pública no domínio.

## Continuidade

Usar sempre o código 0WEB-CHAT-20261212-IA-REORG-R1 em novos chats, PR, comentários de execução e atualizações documentais. Antes de continuar, consultar este documento, STATUS_EXECUCAO.md, a branch e a PR proprietária. Não repetir diagnóstico já concluído.

## Conciliação com a GEO e validação — 12/12/2026

- A PR #627 foi integrada à `main` em `a884e8de7178fa471a0fcfab26a0884095e2dce2` durante esta frente. A branch R1 foi conciliada por merge normal, sem rebase/force push, no HEAD `c74c8b48ff2a3d58332103dfe98529d080783f1c`.
- Foram preservados os pontos de entrada GEO no menu desktop/mobile, rodapé e serviços SEO/Marketing Digital. A reorganização R1 remove Blog dos menus sem remover os links GEO aprovados.
- Revisão funcional corrigiu redirects SPA e cartões `landingLink`; os parâmetros de campanha e anchors são preservados.
- CI do HEAD reconciliado: TypeScript passou; os testes apontaram sete expectativas antigas incompatíveis com a retirada do Blog dos sitemaps e com os redirects 301. O gate de marca apontou os hashes finais de Header/Footer, agora registrados no manifesto.
- O smoke HTTP dos sitemaps foi atualizado para validar o índice ativo e respostas 410 dos quatro endpoints aposentados. Testes de redirects genéricos usam uma rota ativa para continuar verificando 308 sem conflitar com o 301 editorial.
## Encerramento — 12/12/2026

- PR #628 integrada à `main` por merge normal: `6d0c12b8ac07fce1352031e9718a82a491578ad6`.
- A `main` foi verificada no SHA do merge. A PR passou TypeScript, testes unitários, integridade institucional, build dev/prod, SSR/hidratação, sitemap HTTP, responsividade e gates de privacidade/catálogo/originalidade.
- SEO Diff e validação JSON-LD pós-merge passaram. No checkpoint, permaneciam em execução os workflows de build/hidratação pós-merge, regressão ampla de portfólios e Lighthouse; estes últimos não foram declarados aprovados.
- Os 24 registros Skyscraper são blueprints editoriais com placeholders e não foram expostos como artigos finais. Os 30 artigos finalizados estão integrados às páginas de serviço.
- **Publicação:** código integrado na `main`; sincronização e publicação no Lovable continuam como etapa manual. Não afirmar deployment público até confirmação no domínio.

**Estado inicial:** implementação em branch; resultado final registrado nesta seção.