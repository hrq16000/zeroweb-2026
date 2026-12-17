# Padrão mínimo de entrega — Portfólios 0WEB

Aplicável a todos os novos portfólios, novas páginas públicas e reformulações materiais (homes, serviços, campanhas, landing pages, hubs e páginas de conteúdo). A intensidade é calibrada à função da página; uma rota ou layout genérico não caracteriza entrega.

## Apresentação
- Identidade visual própria, alinhada à marca e ao segmento.
- Hero editorial/cinematográfico com hierarquia tipográfica e CTA contextual.
- Narrativa completa por seções; não entregar apenas uma landing curta ou cards genéricos.
- Fotografias reais e autorizadas como prioridade, otimizadas e com alt text.
- Movimento intencional, profundidade ou transições, respeitando \`prefers-reduced-motion\`.
- Acabamento validado em mobile (390 px), tablet (768 px) e desktop (1440 px).

## Conteúdo e confiança
- Apresentação institucional, oferta, diferenciais, contexto local, galeria, FAQ e fechamento comercial quando pertinentes.
- Não inventar depoimentos, avaliações, notas, métricas, certificações, preços, prazos, garantias ou promessas.
- Distinguir fatos confirmados, referências históricas e informações que dependem de confirmação.
- CTA deve encaminhar para uma página útil ou para o funil contextual; nunca para uma página de contato vazia.

## Conversão
- Um fluxo principal coerente por projeto, reaproveitado por todos os CTAs.
- Coletar somente os dados necessários à intenção do cliente.
- Usar o motor central existente e preferir redirecionamento tokenizado server-side quando o destino exigir proteção operacional.
- Telefones e WhatsApp comerciais públicos, ou fornecidos pelo cliente para divulgação, podem aparecer normalmente na página e em imagens; oferecer links clicáveis (wa.me/tel) sempre que possível. Não esconder esses contatos em “cofres”, não exigir cópia/transcrição de números em imagens e não bloquear sua descoberta pública.
- Proteger apenas dados realmente privados, credenciais, tokens, segredos e informações pessoais não autorizadas para divulgação. A proteção não pode impedir o contato comercial que o cliente deseja tornar público.
- Implementar validação, estados de erro e confirmação e fallback compreensível.
- Exibir no próprio funil, antes do handoff, uma assinatura clara da 0WEB e um link secundário para criação de sites. A contratação da agência abre em outra aba: não substitui o CTA do comércio, não usa os dados do pedido e não interrompe a ficha em andamento.

## SEO e descoberta
- Title, description, canonical, Open Graph, Twitter Card e imagem social próprios.
- JSON-LD coerente com a entidade; sem AggregateRating inventado.
- Breadcrumbs, links internos contextuais, catálogo indexável e sitemap atualizado.
- Cobertura local e long-tail natural, sem keyword stuffing.
- SSR funcional e conteúdo essencial disponível sem interação do cliente.

## Acessibilidade, performance e QA
- Foco visível, semântica, labels, teclado e contraste adequado.
- Sem overflow horizontal em 390/768/1440 px.
- Hero prioritário; imagens secundárias lazy e otimizadas.
- Testar CTAs, modal/funil, validação, Escape, fechamento e retorno de foco.
- Build/CI verdes, sem erros de console, SSR ou hidratação.

## Gate de publicação
A entrega só termina quando a PR contém implementação, conteúdo, SEO, ativos e documentação; checks passam; PR é integrada à \`main\`; URL de produção responde com a nova versão; canonical/sitemap/metadados são confirmados; e o funil é testado até o destino final ou o bloqueio externo fica explicitamente registrado.

**PR aberta, branch atualizada ou build local não equivalem a publicação.**


## Experiência cinemática e interativa — requisito transversal

O padrão mínimo de apresentação também segue o **Cinematic Interaction 360°** definido em [GLOBAL_WEB_EXPERIENCE_STANDARD.md](../GLOBAL_WEB_EXPERIENCE_STANDARD.md) §20.

Toda nova página pública e todo portfólio deve ter identidade de movimento, narrativa visual e pelo menos um momento intencional de profundidade/cinematografia: scroll-scrubbed 3D, perspectiva em camadas, movimento de câmera, transição espacial ou técnica equivalente adequada ao projeto. Pointer, scroll, toque, textura, transições, camadas e resposta de elementos são decisões centrais do briefing. 3D/WebGL é ferramenta expressiva preferencial quando serve à narrativa; se prejudicar compreensão, acessibilidade ou performance, documentar o motivo e adotar uma alternativa autoral — nunca retornar a um layout estático genérico.

A referência 3D enviada em 15/12/2026 e os sites Lando Norris e Igloo Inc são referências de experiências específicas. **Awwwards é diferente: deve ser usado como biblioteca internacional de centenas de projetos premiados, em um acervo continuamente ampliado, com coleções navegáveis**, pesquisando múltiplos sites por categoria, segmento, award, tag, tecnologia e padrão de interação — não como um único site de referência. A pesquisa multi-referência é permanente para portfólios e também aplicável a homes, serviços, campanhas e páginas. Absorver princípios comparando diferentes projetos; nunca copiar composição, identidade, texto, código ou assets. Não transformar esta regra em efeito genérico, showreel, espera artificial ou obstáculo à leitura, ao SEO e à conversão.

**Não existe template 0WEB.** Nenhum site pesquisado — nem mesmo um projeto premiado — pode ser usado como esqueleto, layout-base, design-base ou sequência pronta. Cada portfólio precisa ter composição, hierarquia, navegação, mídia, tipografia, cores, movimento e comportamento próprios. Reutilizar infraestrutura técnica é permitido; repetir a aparência, a estrutura ou a jornada visual entre clientes não é. Cinematic Interaction 360° é uma meta de excelência, não um estilo visual obrigatório.

A norma vale para novas entregas e revisões materiais; não dispara redesign em massa de páginas existentes.
