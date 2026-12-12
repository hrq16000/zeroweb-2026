# GEO Intelligence 360° — R8
**Código:** 0WEB-GEO-INTELLIGENCE-360-R8-CINEMATIC-FUNNEL-20261212  
**Repositório:** hrq16000/zeroweb-2026  
**Base:** 1f45ec61aadef5d1def811246d4bd27150c08d6d  
**Landing pública:** https://0web.com.br/posicionamento-ia  
**Funil dedicado:** /funnel-geo-intelligence-360

## 1. Registro de feedback e aceite

O responsável aprovou explicitamente as três primeiras telas da landing R7. A partir da quarta tela, apontou perda de qualidade narrativa e visual; posteriormente qualificou a quarta tela como “tosca” e descreveu o restante como seco, sem graça e sem vida.

Este registro converte o feedback em critério verificável:

- Preservar a composição, a identidade e a mensagem das três primeiras telas.
- Reconstruir a quarta tela (jornada/filme interativo) e enriquecer a experiência subsequente.
- Não resolver a crítica com uma sequência uniforme de fade-up, novos cards genéricos ou brilho sem função.
- Adicionar uma camada sonora original, opcional e controlada pelo visitante.
- Encaminhar todos os CTAs comerciais da campanha para um funil exclusivo GEO, não para o formulário genérico de contato.

A ressalva da etapa posterior à quarta tela já constava no registro de publicação da PR #621; este documento formaliza a avaliação qualitativa e o escopo R8.

## 2. Direção criativa e decisão

- **Objetivo:** gerar briefings qualificados para o serviço GEO Intelligence 360°.
- **Público:** empresas, prestadores, comércios, fornecedores e negócios que desejam melhorar a clareza e a presença de suas informações públicas nas buscas por IA.
- **Conversão primária:** briefing dedicado salvo, seguido de handoff opcional ao WhatsApp oficial.
- **Personalidade:** cinematográfica, precisa, tecnológica, editorial e comercialmente transparente.
- **Metáfora visual:** um sinal de descoberta que percorre quatro frentes — contexto, intenção, conteúdo e referências.
- **Topologia:** narrativa imersiva com capítulos sincronizados à rolagem, visualização de rede, processo editorial e encerramento de oferta.
- **Assinatura interativa:** jornada de quatro capítulos + mapa de distribuição + trilha sonora ambiente opt-in.
- **Anti-template:** não substituir a página por uma estrutura SaaS genérica; manter a identidade atual e a marca original da 0WEB.

## 3. Escopo comercial preservado

O pacote é apresentado por **R$ 997,99** e contém exatamente:

1. Descoberta de 5 perguntas estratégicas.
2. Publicação de 20 matérias com otimização GEO.
3. Publicação em 20 diretórios locais brasileiros.
4. Publicação em 1 fórum Premium de perguntas e respostas.

Não prometer recomendação, posição, ranking ou classificação garantida por ChatGPT ou qualquer outra IA. A página comunica trabalho de estruturação de contexto e referências públicas, não controle sobre respostas de terceiros.

## 4. Experiência visual e motion

- Quarta tela: composição imersiva refeita, mantendo IDs e contratos da jornada interativa existente.
- Telas seguintes: nova linha de processo com quatro etapas, reforço de profundidade, hierarquia e transições.
- Mapa, conteúdo e rede continuam como visualizações explicativas; não representam resultados ou métricas reais.
- Motion usa gradientes de luz, profundidade, órbitas lentas, variação de estado e reveal de etapas.
- Conteúdo permanece legível sem interação; prefers-reduced-motion remove loops e transições decorativas.
- Primeiras três telas: preservadas; o controle de som fica dentro da quarta tela, sem alterar o hero ou a composição inicial.

## 5. Som

- Paisagem sonora ambiente original sintetizada com Web Audio API; não depende de arquivo musical externo ou biblioteca adicional.
- Estado inicial: **desligado**.
- A criação/resume do AudioContext ocorre somente após clique explícito no botão “Som desligado”.
- Botão alterna ligado/desligado, com estado acessível aria-pressed.
- Sons curtos e discretos podem acompanhar a entrada inicial de cada etapa e a navegação entre capítulos, somente quando o som estiver ativo.
- A aba em segundo plano suspende o contexto; o encerramento da página fecha o contexto.
- A política de autoplay dos navegadores é respeitada; não há som automático. Ver: MDN Web Audio API Best Practices e Autoplay Guide.

## 6. Funil dedicado

**URL:** /funnel-geo-intelligence-360  
**Slug de experiência:** funnel-geo-intelligence-360

Etapas:
1. Empresa e presença digital.
2. Segmento, abrangência e localidade.
3. Oferta prioritária, público, perguntas recorrentes e diferenciais.
4. Contato, revisão do briefing, consentimento e investimento.

Contrato de dados:
- Usa o intake público existente submitPublicLead, com rate limit e tabela lead_submissions.
- Origem: geo-intelligence-360.
- Oferta: posicionamento-ia.
- Preserva UTMs, gclid/fbclid, referrer e payload do briefing.
- Não cria schema, migration ou projeto Supabase novo.
- O handoff consulta o lead salvo e resolve o WhatsApp operacional no servidor; o número não é incluído no bundle.
- O visitante revisa e envia a mensagem pelo WhatsApp; abrir o link não é registrado como mensagem enviada.
- O clique no handoff atualiza last_interaction e payload_json.whatsapp_handoff_opened_at.
- A rota de briefing é noindex,nofollow e não entra no sitemap.

## 7. Perfis de decisão

**LandingIntentProfile**
- Oferta: pacote de serviço GEO com escopo fechado e preço explícito.
- Tráfego: social, indicação, campanhas e navegação orgânica.
- Decisão: média; o visitante precisa compreender o que é GEO, o escopo, a limitação de promessa e o próximo passo.
- Dúvidas: o que será produzido, como as perguntas são escolhidas, onde as referências serão publicadas, quanto custa e se há garantia de recomendação.
- Resposta: visualização do processo, escopo detalhado, preço, FAQ, aviso de não garantia e briefing dedicado.

**LandingDecisionProfileV2**
- Form: multi-etapas; campos obrigatórios limitados a empresa, segmento, abrangência (localidade quando aplicável), oferta prioritária, nome, WhatsApp e consentimento.
- Campos opcionais: site, Instagram, público, perguntas recorrentes e diferenciais.
- Continuidade: CTAs preservam origem/UTM e seguem para a rota exclusiva.
- Pós-conversão: protocolo, confirmação de lead salvo e handoff WhatsApp revisável.
- Medição: source, offer_slug, UTMs, payload do briefing e timestamp de abertura do handoff.

## 8. Referências estudadas — princípios, não clonagem

- https://siteandrade.com.br/ — controle de som explícito, opção de pular abertura e narrativa audiovisual.
- https://mabieds.com.br/ — ritmo editorial, sequência de abertura e apresentação de produto.
- https://clicksdesigner.com/ — visualização de processo, hierarquia e módulos de apresentação.

Skills/repertório:
- Stack local: 0web-experience-design-max, 0web-portfolio-art-direction, 0web-landing-experience, 0web-landing-page-premium, 0web-skill-discovery, 0web-ui-quality-gates.
- design-taste-frontend (BECKY-BAY/taste-skill, MIT) e web-animation-design (vercel-labs/open-agents) avaliadas como referência; não instaladas nem executadas. Princípios úteis: direção contextual, motion motivado, redução de movimento e revisão anti-template.
- Nenhuma dependência runtime nova.

## 9. Segurança, marca e recursos

- Logo original public/0web-logo.png preservada; nenhum arquivo institucional de marca foi alterado.
- Sem credenciais no cliente, sem número operacional no bundle, sem secrets, sem alteração de schema.
- Sem instalação de pacote, sem Lovable Max, sem Work e sem agentes paralelos.
- Som opt-in e baixo volume; sem reprodução automática.

## 10. Validação exigida antes de integrar/publicar

- bun test
- bun run build
- bun run validate:ssr-payload
- E2E da jornada dedicada: validação, erro, rate limit, lead salvo, protocolo, handoff e abertura WhatsApp.
- Browser QA em 390, 768 e 1440 px; verificar primeira tela e quarta tela; mobile sem overflow.
- Reduced motion em 390 px.
- Verificar áudio desligado por padrão, ativação por clique, desligamento, suspensão em aba oculta e ausência de autoplay.
- Confirmar que os três primeiros blocos aprovados não sofreram alteração estrutural.
- Não declarar publicado até CI, visual QA, merge e deployment do SHA final.

**Estado desta documentação:** candidata R8 em branch isolada; aguardando CI e homologação visual.
