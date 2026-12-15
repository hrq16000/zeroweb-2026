# Padrão mínimo de entrega — Portfólios 0WEB

Aplicável a todos os novos portfólios e reformulações. Uma rota ou layout genérico não caracteriza entrega.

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
