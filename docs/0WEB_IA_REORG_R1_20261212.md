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

**Estado inicial:** implementação em branch; publicação ainda não confirmada.