# Padrões globais dos projetos `/portfolio/:slug`

Status: **obrigatório** · Escopo: todas as rotas `/portfolio/<slug>`
Complementa `docs/PORTFOLIO_CLIENT_STANDARD.md` (isolamento e identidade do cliente).
Obedece também a `docs/0WEB_UNIVERSAL_ADDITIVE_GROWTH_CONSTITUTION.md`:
infraestrutura é global, mas a evolução de cada cliente deve ser **aditiva**, localmente
contextualizada e preservadora de conteúdo útil existente.

## 1. O que é padrão global

Todo projeto — atual ou futuro — recebe automaticamente, pela casca
`src/components/portfolio/PortfolioStandardShell.tsx`:

| Elemento | Componente | Padrão |
|---|---|---|
| Botão de compartilhar | `PortfolioShareButton` | ativo, `top-right`, variante `light` |
| Botão flutuante de contato | `PortfolioContactFloating` | ativo, `bottom-right`, abre o **modal do funil do próprio cliente** |
| Rodapé da hospedagem | `PortfolioStandardFooter` (canônico) | uma única faixa, sempre depois do conteúdo do cliente e do Kit de Presença; rodapés legados são ocultados pela casca |
| Voltar ao topo | `PortfolioBackToTop` | aparece após scroll, 44px+, respeita scroll suave e fica acima do CTA flutuante |
| Pop-up de captação 0WEB | `PortfolioUpsellPopup` | ativo, instância única, silenciado só com `?0web_preview=1` |
| SEO | contrato de `head()` da rota | canonical + imagem social obrigatórios |
| Tracking | `page_type: portfolio_client` | eventos sempre identificados por `clientKey` |

O contato flutuante **nunca** expõe telefone, e-mail ou link de mensageiro no
bundle. Ele abre o funil (`PortfolioCTAQuiz`) e o destinatário é resolvido no
servidor por `clientKey`.

O rodapé canônico pertence à casca e é renderizado uma única vez ao final da
página. Componentes legados podem continuar contendo um `<footer>` interno,
mas a fronteira `data-portfolio-client-content` o oculta para impedir que o
rodapé apareça antes do bloco “Sobre o projeto” ou seja duplicado. A prop
`includePlatformFooter` é mantida apenas por compatibilidade de rotas antigas.

## 2. Configuração central

Arquivo: `src/config/portfolio-global-config.json`

```jsonc
{
  "defaults": { "shareButton": {...}, "contactFloating": {...}, "footer": {...},
                "hostCapturePopup": {...}, "seo": {...}, "tracking": {...} },
  "overrides": { "<clientKey>": { "contactFloating": { "label": "..." } } }
}
```

Resolução tipada: `resolvePortfolioStandards(slugOrKey)` em
`src/lib/portfolio-global-config.ts` (aceita `slug` ou `clientKey`).

## 2.1 Mensagem global do CTA/funil

Todo CTA de cliente deve usar `PortfolioCTAQuiz`/`FunnelCTAButton` com
`clientKey` explícito. A mensagem gerada pelo mecanismo compartilhado começa
com a identificação da página e preserva a URL completa:

```text
Olá, [cliente]! Vim pela página da *[nome do cliente]* e quero conversar sobre um atendimento.
🔗 URL completa: [URL inteira do /portfolio/<slug>]
✨ A página é linda e encontrei exatamente o que procurava!
```

Quando disponível, o servidor acrescenta cidade, região e bairro estimados por
IP. O bairro só é incluído se o provedor retornar `district`, `suburb` ou
`neighborhood`; nenhum valor é inventado. IP, user-agent e identificadores
internos nunca aparecem na mensagem. Se a consulta falhar, o atendimento segue
sem localização.

O destinatário é resolvido no servidor por `clientKey`; números de telefone,
e-mails operacionais e links diretos de mensageiro não podem entrar no bundle.

## 2.2 Contrato de conteúdo e descoberta

Cada cliente deve ter nome, categoria, cidade/estado, resumo, tags, imagem de
capa, ícone, imagem social, prova social e SEO próprios. A raiz `/portfolio`
funciona como catálogo escalável: filtros persistidos na URL, busca textual,
ordenação, carregamento incremental e priorização silenciosa por cidade estimada
quando houver correspondência confiável. A ausência de geo mantém a ordem
neutra.

Além do catálogo raiz, a rede deve evoluir como guia comercial local: bairro e cidade
funcionam como sinais fortes para ordenar negócios próximos quando houver dado confiável;
em seguida entram região e afinidade de categoria/serviço. Nenhuma página deve declarar
“perto” sem base geográfica suficiente.

O sitemap e o `ItemList` são derivados do catálogo canônico, portanto cada novo
slug publicado deve ser registrado em `portfolio-catalog.json` e
`portfolio-site-registry.ts` antes do deploy.

## 2.3 Performance e mídia

Imagens devem usar o diretório exclusivo do cliente e formatos compactados
(WebP/AVIF quando disponíveis), com `loading="lazy"`, `decoding="async"` e
`sizes` responsivo para conteúdo abaixo da dobra. O primeiro conteúdo visual
recebe prioridade limitada; não se deve bloquear a página inteira aguardando
geo, redes sociais ou popups. Animações devem respeitar `prefers-reduced-motion`.

## 3. Overrides controlados

- Overrides são **parciais**: qualquer campo não informado cai no padrão global.
- Permitido sobrescrever: rótulo, posição, tema, variante, nome do destinatário,
  modo do funil.
- **Proibido desativar**: `footer` e `hostCapturePopup`. A casca força
  `hostCapturePopup.enabled = true` e a auditoria falha se um override tentar
  desligar rodapé ou captação.
- Um projeto sem entrada em `overrides` continua 100% conforme.

## 4. Como adicionar um novo projeto

1. `bun run scaffold:portfolio` e registre o cliente em
   `src/config/portfolio-clients.json` (`clientKey` imutável).
2. Renderize a página do cliente dentro de `PortfolioStandardShell` — a rota
   compartilhada `/portfolio/$slug` já faz isso; rotas dedicadas devem envolver
   o componente do cliente.
3. Adicione overrides visuais em `portfolio-global-config.json` se necessário.
4. Rode as validações da seção 5.

## 5. Como testar e validar

```bash
bun test src/lib/portfolio-global-config.test.ts
bun run audit:portfolio-standards      # auditoria + relatório JSON
bun run validate:portfolio-scaffold
bun run validate:portfolio-boundaries
bun run test:e2e:portfolio-popup       # pop-up único por projeto
bun run audit:a11y                     # acessibilidade (axe-core)
bun run test:visual                    # regressão visual mobile/desktop
```

`audit:portfolio-standards` grava `seo-reports/portfolio-standards-report.json`
com o status por projeto — use esse relatório na descrição do PR de migração.

## 6. Migração de projetos fora do padrão

O script de auditoria aponta rotas sem `PortfolioStandardShell`. A correção é
sempre a mesma e não remove funcionalidade existente: envolver o componente do
cliente na casca e mover ajustes visuais para `overrides`. O conteúdo do cliente
fica depois do bloco “Sobre o projeto”; o Kit de Presença vem em seguida e o
rodapé canônico encerra a página sem colisões.

O contato flutuante observa o rodapé e é ocultado quando a área de crédito
entra na viewport, preservando a leitura do “Site desenvolvido por 0WEB”; o
botão de retorno ao topo permanece acessível acima dessa área. No catálogo raiz,
os cards carregam em blocos e avançam automaticamente ao aproximar-se do fim.

## Prévia de link e ícones (gate automático)

`bun run validate:link-previews` (CI: workflow `portfolio-gates`, job
`runtime-gates`) busca o HTML servido de `/`, `/portfolio` e de cada
`/portfolio/<slug>` e valida por HTTP:

- `og:image` e `twitter:image` presentes, com status 200, `Content-Type`
  `image/*` e no mínimo 600×315;
- `apple-touch-icon` e favicons declarados no `<head>` com status 200,
  `Content-Type` correto e dimensões legíveis.

O relatório é gravado em `seo-reports/link-preview-report.json` e é a fonte de
evidência do painel interno `/painel-metadados`. Rota nova sem prévia social
quebra o build — gere o JPEG com `bun run assets:social` antes de publicar.

## Indexabilidade e regressão de SEO

`bun run audit:seo-indexability` encadeia canonicals, sitemaps, schemas e o
diff de SEO (`scripts/run-seo-diff.mjs`), gerando o comparativo antes/depois em
`seo-reports/`. Lighthouse por rota de portfólio (Performance, SEO, A11y,
Best Practices) roda em `.github/workflows/lighthouse.yml` com os budgets de
`.lighthouserc.cjs`; qualquer queda abaixo do alvo bloqueia o PR.

## Home — regras de conteúdo

- Cards de serviço nunca exibem "capa pendente": sem imagem cadastrada no
  painel, entra a ilustração abstrata de `src/lib/service-cover-fallback.ts`
  (sem texto, sem foto de cliente, sem promessa comercial).
- A home não publica preço fixo fora do quadro de planos; o quadro de planos
  carrega a nota sobre domínio e escopo.
- Nenhuma métrica de resultado sem fonte auditável.

## 7. Referência funcional JKL Decor — Premium 360° (09/12/2026)

Diretriz do operador: o [JKL Decor](https://0web.com.br/portfolio/jkl-decor) é referência
de maturidade funcional para todo o catálogo atual e futuro, **não um template visual**.
Complementa os contratos de experiência premium, motion, funil e originalidade existentes;
a política enxuta de entrega de AGENTS.md mantém precedência. Não criar novo gate burocrático.

### Contrato de experiência por projeto

| Capacidade | Comportamento esperado |
|---|---|
| Captação 0WEB | Um único popup institucional, fechável, sem reaparecer indevidamente na sessão; não interrompe o funil nem captura foco concorrente. |
| Divulgação do cliente | Popup editorial quando houver conteúdo comprovado e configuração aplicável; não inventar avaliações ou alegações. |
| Distribuição | Copiar texto contextual e compartilhar URL canônica do próprio projeto. |
| CTAs | Header, conteúdo, fechamento e flutuantes apontam à jornada individual; seleção de serviço/produto preservada. |
| Rolagem | CTA central persistente quando aplicável, oculto na primeira dobra e próximo ao rodapé; contato lateral respeita rodapé; retorno ao topo surge após rolagem. |
| Coordenação | Sem sobreposição entre popup, CTA, navegação, retorno ao topo e modais; controles ocultos sem foco ou clique; respeitar safe-area. |
| Motion | Revelações, transições, microinterações, navegação dinâmica e profundidade selecionadas pela narrativa do negócio; não impor parallax, animação intensa ou layout idêntico. |
| Funil | Abrir, navegar, revisar, editar, fechar e reiniciar sem erro; preservar origem, contexto, clientKey e destino autorizado; dry-run sem lead real. |
| Rede e rodapé | Interlinks relevantes, conteúdo próprio primeiro, rodapé canônico único com crédito da 0WEB; preservar SEO, catálogo e sitemap. |
| Responsividade | 390/768/1440 px, teclado, foco, reduced-motion, sem overflow e sem degradação funcional. |

Para páginas editoriais estáticas, lojas externas e formulários hospedados, respeitar a variante
operacional e validar a jornada aplicável, sem ativar captação não autorizada. N/A exige justificativa.
O fato de existir um perfil de motion ou um componente compartilhado não comprova sua execução.
Não alterar o JKL Decor, baselines homologadas, identidade, conteúdo, preço ou destinatários para
forçar equivalência. Melhorias aditivas; reutilizar primitivas e scripts de teste.

### Plano de execução em três rodadas

- R1: inventário de cobertura e lacunas por slug; validar runtime por lotes usando scripts existentes,
  começando por JKL (controle) e Bruna Oliveira (piloto). Inventário inicial:
  [PREMIUM_360_R1_INVENTORY_2026-12-09.md](portfolio/PREMIUM_360_R1_INVENTORY_2026-12-09.md).
- R2: corrigir lacunas comprovadas em pequenos lotes, separando cinco frentes: (F1) coordenação de
  CTAs/rolagem; (F2) popups e divulgação; (F3) motion individual; (F4) jornadas e destinos;
  (F5) responsividade, SEO e release. Um integrador concilia os deltas; não abrir implementações concorrentes do mesmo componente.
- R3: homologar rotas alteradas e publicar incrementalmente no host efetivo; comprovar URL pública,
  descoberta no catálogo, sitemap e comportamento em navegador. Manter o backlog de casos residuais.

Evidência por recurso: PASS, FAIL, NOT_APPLICABLE (motivo) ou NOT_TESTED; registrar SHA, URL, viewport
e observação reproduzível. Aprovação editorial, aprovação técnica, ativação comercial e indexação
efetiva são estados distintos. Não declarar conformidade global por amostragem. Git-first,
sem Max mode, sem banco, sem lead real, sem reconstrução global ou publicação redundante.
