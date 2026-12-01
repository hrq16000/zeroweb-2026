# 0WEB — LP Presença Web Essencial
## Registro de execução e continuidade

**Código:** `0WEB-LP-PRESENCA-ESSENCIAL-FINAL-R2-20261201`  
**Data:** 2026-11-30  
**Repositório:** `hrq16000/zeroweb-2026`  
**Branch:** `feat/presenca-web-essencial-r1`  
**Rota:** `/presenca-web-essencial`  
**Status:** implementação em branch isolada; PR/CI pendentes; produção bloqueada até ativação do backup obrigatório, confirmação do WhatsApp institucional e definição do host permitido.

## 1. Fonte de verdade e preservação

- Base de trabalho: `main` no commit `76981496`.
- Commits da branch: `b516b26`, `36e1ebbd`, `91c6d440`, `4ba964be`, `7acda293`, `bd69a64d` e `89712cb8` (implementação, refinamentos e documentação).
- A rota legada `/presenca-digital` continua preservada e redireciona para `/servicos/presenca-digital`.
- A nova LP tem rota própria, canonical próprio e entrada no `sitemap-pages.xml`.
- A página de Presença Digital existente recebe link cruzado discreto para o pacote de entrada.
- Nenhuma rota de cliente ou portfólio foi modificada.

## 2. Escopo implementado na branch

- Landing page institucional autoral com identidade 0WEB navy/ciano/cobre.
- Logo oficial `public/0web-logo.png`, em superfície clara para manter legibilidade do wordmark.
- Hero com preço visível acima da dobra e mockup explicitamente ilustrativo.
- Seções de público, benefícios, preview interativo por segmento, processo, preços, FAQ, CTA e footer.
- Valores comerciais centralizados em `src/config/presenca-web-essencial.json`, com cálculos e labels derivados em `src/lib/presenca-web-essencial.ts`.
- Funil próprio de três etapas: momento atual, plano de interesse e contato.
- Resumo contextual antes do envio.
- CTA secundário para o site institucional.
- Exit-intent desktop e timer mobile, com cooldown de 24 horas.
- UTM first-touch reaproveitando `0web_attr_v1`.
- Mensuração client-side apenas via dataLayer/gtag e somente quando `analytics_storage=granted`.
- Open Graph/JPEG 1200×630 gerado no build a partir da logo oficial e arte vetorial da campanha.
- FAQPage, Service, Offer, WebPage e BreadcrumbList.
- Testes unitários para cálculo de preços, opções e mensagem contextualizada.

## 3. Isolamento total de Supabase na campanha

A rota e o handoff não usam Supabase.

Para impedir que os middlewares globais façam consultas/telemetria Supabase nestes caminhos, foram adicionadas exceções estritas em:

- `src/start.ts`: canonical redirect, bloqueio global e visitor tracking ignoram apenas `/presenca-web-essencial` e `/r/presenca-web-essencial`.
- `src/components/site/TelemetryPageView.tsx`: não emite page_view Supabase para a LP.
- A página não importa `Header`, `Footer`, `ProductActionGate`, `trackEvent`, `persistLead` ou o funil institucional que grava no Supabase.
- O `WaFunnelProvider` global permanece inerte nesta rota; os CTAs da campanha usam o funil local de três etapas.
- `CartDrawerGate` não carrega o drawer sem evento e não consulta Supabase no mount.
- `AnalyticsBootstrap` limita-se a atribuição local e scripts configurados com consentimento.

O endpoint de handoff usa somente validação Zod, rate limit em memória, o resolvedor server-only de contato institucional e redirecionamento HTTP 303.

## 4. Backup de leads — estado e plano B

Integração opcional preparada por Google Apps Script:

- `PRESENCA_WEB_APPS_SCRIPT_ENABLED=true`
- `PRESENCA_WEB_APPS_SCRIPT_URL`
- `PRESENCA_WEB_APPS_SCRIPT_TOKEN`

Sem ambas as variáveis, o endpoint não tenta persistir e continua o handoff direto ao WhatsApp.

O endpoint não grava PII em console, arquivo local, JSON público ou armazenamento temporário. O fallback é conversão direta via WhatsApp, não um falso backup.

Antes de ativar Google Sheets em produção:
1. criar a planilha;
2. configurar `PRESENCA_WEB_SPREADSHEET_ID` e `PRESENCA_WEB_TOKEN` nas Script Properties;
3. publicar o Apps Script como Web App;
4. configurar URL/token no ambiente do host;
5. confirmar que a Política de Privacidade descreve a planilha como destino operacional/operador de dados e informa finalidade e retenção;
6. validar uma submissão de teste autorizada.

A ausência da planilha não bloqueia o código nem a publicação da LP.

## 5. WhatsApp institucional

O handoff usa `getOperationalContact()` de `src/lib/contact.server.ts`, importado dinamicamente apenas no servidor.

O resolvedor atual consulta `SUPPORT_WHATSAPP_NUMBER` e, como fallback já existente no projeto, `UAZAPI_ALERT_NUMBER`.

Não há telefone nem URL `wa.me` no bundle client. O servidor constrói a mensagem contextualizada e responde com 303.

**Pendência de homologação:** confirmar no ambiente oficial que o resolvedor retorna o número público correto da 0WEB. Não usar número de teste nem inferir contato a partir de peças de terceiros.

## 6. Creative DNA e Landing Decision Profile

**businessTruth:** pacote com criação ou otimização de site, hospedagem, uma manutenção mensal, quatro postagens mensais no Instagram e R$ 50/mês em impulsionamento.

**audience:** pequenos empreendedores que divulgam diariamente em WhatsApp/grupos e ainda não têm presença web própria ou precisam atualizar o site.

**singleGoal:** iniciar uma conversa qualificada no WhatsApp da 0WEB.

**brandPersonality:** tecnológica, premium, clara e acessível.

**visualMetaphor:** sair da divulgação efêmera de grupos e construir um endereço digital próprio e persistente.

**layoutTopology:** composição editorial assimétrica, hero dividido entre narrativa e mockup de dispositivos; capítulos alternados claros/escuros; preço em bloco comparativo.

**heroArchetype:** dor explícita com preço de entrada visível acima da dobra.

**navigationArchetype:** header sticky com âncoras e menu mobile próprio.

**sectionRhythm:** hero escuro → contexto claro → benefícios escuros → preview imersivo → processo claro → investimento escuro → FAQ claro → CTA final.

**typePairing:** Space Grotesk + Inter, fontes já disponíveis no sistema institucional.

**colorRoles:** navy como base, ciano para ação/tecnologia, cobre para valor e brinde, branco para leitura.

**imageStrategy:** logo oficial + mockup de dispositivos explicitamente ilustrativo + OG próprio. Sem cases/depoimentos fictícios.

**iconStrategy:** Lucide React.

**motionGrammar:** entrada de hero, reveals de seção/lista, menu mobile, crossfade de preview e dialogs; reduzido com prefers-reduced-motion.

**interactionSignature:** preview visual interativo por tipo de negócio + funil de três etapas com contexto preservado.

**conversionNarrative:** WhatsApp/grupos como único canal → necessidade de endereço digital próprio → pacote e entregas → processo → comparação de investimento → contato.

**proofStrategy:** demonstração ilustrativa identificada; nenhuma métrica, review ou depoimento inventado.

**nearestPortfolioRisks:** evitar estrutura repetida de portfólio de cliente e não confundir com a rota avançada `/servicos/presenca-digital`.

**antiTemplateDecisions:** não usar depoimentos placeholder, contadores, urgência falsa, mapas ou cards genéricos como estrutura dominante; usar device mockup, preview contextual e narrativa própria.

**LandingIntentProfile:** tráfego esperado por grupos de WhatsApp, redes sociais e links de campanha; oferta de serviço empacotado; complexidade moderada; dúvidas principais são escopo, domínio, manutenção, prazo, impulsionamento, pagamento e cancelamento.

**LandingDecisionProfileV2:** decisão apoiada por preço explícito, comparação de pagamento, preview, processo, FAQ e formulário curto; sem geografia presumida; UTMs preservadas; handoff contextualizado; pós-conversão depende do atendimento humano; backup Sheets opcional; medição sem Supabase.

## 7. Skills e repertório revisados

Skills locais aplicadas:
- `0web-skill-discovery`
- `0web-skill-router`
- `0web-experience-design-max`
- `0web-portfolio-art-direction`
- `0web-landing-page-premium`
- `0web-landing-experience`
- `0web-design-system`
- `0web-ui-quality-gates`

Catálogo consultado: `src/config/skill-marketplace-catalog.json` e `docs/SKILL_MARKETPLACE_DISCOVERY_STANDARD.md`.

Candidatas consideradas: frontend-design, UI/UX Pro Max, web-design-guidelines, react-best-practices e agent-browser. Nenhuma nova skill/CLI/dependência foi instalada; o stack local existente cobre as competências necessárias para esta primeira implementação.

## 8. Hospedagem e publicação

- Não foi executado deploy Vercel.
- Não foi alterado DNS.
- Não foi criado projeto Lovable novo.
- O repositório e o domínio indicam um pipeline de hospedagem existente, mas o mecanismo alternativo ao Vercel precisa ser comprovado.
- A sincronização Lovable e a publicação live ainda não estão confirmadas.
- Se não houver caminho sem Vercel após a investigação timeboxed, manter o código funcional em branch/PR e documentar opções; não improvisar host.

## 9. Pendências antes de produção

1. Build e checks da PR.
2. Homologar a rota em 375/390/768/1440 px.
3. Confirmar WhatsApp institucional no ambiente de produção.
4. Confirmar se Google Sheets será ativado; se sim, configurar Apps Script e revisar Política de Privacidade.
5. Confirmar escopo operacional de manutenção, hospedagem, domínio e impulsionamento na proposta comercial.
6. Confirmar mecanismo de sincronização Lovable.
7. Comprovar hospedagem/publicação sem Vercel.

## 10. Próximo passo

Abrir PR a partir de `feat/presenca-web-essencial-r1`, aguardar os gates relevantes e corrigir somente falhas reais. Não misturar as falhas preexistentes de RLS/GSC da main com esta entrega e não contornar gates de segurança.

**Status de produção:** ainda não publicado. Este documento registra implementação em branch, não afirma deploy concluído.


## 11. Atualização executiva — pós-aprovação

Esta atualização substitui qualquer trecho anterior que descreva o backup como opcional ou a publicação como autorizada por Vercel/Lovable.

- **Git:** branch `feat/presenca-web-essencial-r1`, base `main` sem divergência; HEAD anterior a esta rodada `270cf7e6c943a5c8721065f9d413557961226ad8`.
- **Backup obrigatório:** planilha Google Sheets privada criada com aba `Leads`, cabeçalhos canônicos, filtro e linha de cabeçalho congelada. O Apps Script ainda precisa ser publicado e configurado.
- **Fail-closed:** a rota só encaminha ao WhatsApp depois de receber confirmação de gravação `ok: true`; sem backup válido retorna 503 e não inicia o handoff.
- **Atribuição:** `utm_source`, `utm_medium`, `utm_campaign` e `utm_content` passam a ser incluídos no evento de conversão, no registro Sheets e na mensagem WhatsApp.
- **WhatsApp:** destino continua exclusivamente server-side. É necessário validar no host oficial o número institucional autorizado; não hardcodar nem inferir número histórico.
- **SEO:** imagem OG gerada em WebP 1200×630 pelo script existente; nenhuma dependência nova.
- **Hospedagem:** sem Supabase; evitar Vercel; Lovable permanece congelado; sem DNS ou projeto novo. O host alternativo oficial ainda não foi confirmado.
- **Produção:** não publicada. PR/CI e QA ainda pendentes; publicação só após Apps Script, número e host homologados.

A planilha foi criada vazia e permanece privada; nenhum lead real ou dado pessoal foi inserido nesta preparação.