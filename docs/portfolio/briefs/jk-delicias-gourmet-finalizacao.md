# JK Delícias Gourmet — refinamento de conclusão R1

Data: 03/12/2026 · Escopo: exclusivamente JK, Git-first. Referência de paridade funcional: [Catharine Lima Studio](https://0web.com.br/portfolio/catharine-lima-studio). URL oficial: [JK Delícias Gourmet](https://0web.com.br/portfolio/jk-delicias-gourmet).

## Contexto e diagnóstico

O operador informou que já publicou no Lovable e pediu somente alterações no Git. Não criar projeto, publicação ou implantação paralela. Preservar a composição gastronômica autoral, os materiais e os 23 itens/7 categorias com preços fornecidos. A Catharine é referência dos contratos compartilhados (não de identidade visual, preços, promoções ou agendamento).

A inspeção pública inicial desta rodada encontrou resposta HTTP 200 nas duas páginas. Catharine servia meta indexável, o bloco "Explore também", divulgação e "Sobre o projeto". A JK servia FAQ e controle de divulgação, porém ainda com noindex, sem a rede e sem resultado na busca pública por JK Delícias Gourmet. Isso divergia do código já integrado na main (PR #589: rota indexável, catálogo publicado e funil assistido; PR #590: regra R1 na AGENTS.md). Não inferir falha de publicação do operador: são versões públicas observadas em momentos distintos. Não confundir Git integrado ou deploy READY com conteúdo efetivamente servido pelo host canônico.

## Matriz de alinhamento

| Contrato | Referência / necessidade | Resultado no Git |
| --- | --- | --- |
| Navegação e cesta | Topo sempre visível | Header fixo em todo o documento, altura reservada/adaptativa; âncoras não ficam ocultas. |
| Copiar divulgação | Texto pronto, URL oficial isolada em linha própria, hashtags | Botão explícito e único na abertura; cópia com fallback selecionável, confirmação e evento analítico original. A versão isolada preserva seu endereço próprio. |
| Voltar ao topo | Controle independente em página longa | Componente universal na oficial; controle local na isolada. Cesta não encobre rodapé. |
| Perguntas frequentes | Na JK são úteis para entrega, retirada, pagamento e confirmação | Seis perguntas reais, incluindo alergênicos; FAQPage associado ao conteúdo existente. Não inventar área de atendimento, disponibilidade ou prazos. |
| Explore também | Descoberta de negócios publicados por bairro/cidade/afinidade | Rede universal de SEO na rota oficial; catálogo JK publicado na configuração. Isolada mantém três links reais e catálogo. |
| Sobre o projeto | CTA coerente com a conversão principal | "Montar pedido" retorna ao cardápio, nunca abre formulário genérico de orçamento. |
| Captação 0WEB | Respeitar prioridade do cliente | Eventos de abertura/fechamento do checkout suspendem/rearmam pop-up compartilhado. |
| Comanda | Seleção, quantidades, subtotal, dados, revisão, consentimento e destino | Subtotal em centavos recalculado no servidor; WhatsApp configurado exatamente como informado. Origem canônica e apenas UTMs/CTA sanitizados; URL/credenciais e parâmetros alheios descartados. |
| SEO e identidade | Rota oficial, metadados locais, fotos e crédito 0WEB | Mantidos FoodEstablishment/Menu, breadcrumb, OG, indexabilidade, footer e catálogo; FAQ estruturado acrescentado. |
| Prova e condições | Apenas fatos disponíveis | Não transportar promoções, depoimentos, métricas ou valores do estúdio para a JK. |

## Evidência de QA

- 31 testes Bun passaram (order, public catalog, busca/ordenação, universal SEO network), 0 falhas.
- Build isolado local e Playwright: cópia de divulgação, FAQ expansível, três links reais, retorno ao topo, header fixo no final, 23 itens, busca sem acentos, quantidades, cálculo R$ 32,50 para 6 unidades, persistência após reload, entrega, revisão, consentimento, redirecionamento interceptado para o destinatário configurado, origem canônica, controles desktop sem duplicação e ausência de overflow horizontal a 390, 768 e 1440 px.
- Handoff real **não enviado**: não há confirmação de entrega ao número ou de resposta da loja; nenhum pedido transmitido. Retirada/entrega, frete, pagamento, prazo e disponibilidade permanecem sujeitos à confirmação no WhatsApp. Não é checkout de pagamento transacional.
- O teste visual automatizado usa o build isolado do mesmo componente e endpoint de comanda; as alterações de integração oficial (shell, CTA, schema) foram revisadas no código. Não foi executado build completo da aplicação central nem nova publicação nesta rodada, por foco explícito no Git.
- A inspeção do host canônico inicial não homologa a revisão deste commit. Confirmar URL oficial indexável e busca pública após sincronização do host, sem iniciar deployment adicional nesta rodada.

## Padrão de próximas entregas

Aplicar o R1 documentado na AGENTS.md: uma única rodada funcional, meta de até 45 minutos, sem esperar novas imagens se o material disponível é suficiente; validar endereço público canônico + card pesquisável + conversão do início à comanda. Topo, divulgação copiável, retorno ao topo, rede local, FAQ quando útil, crédito e CTA único contextual integram a definição de pronto. Rodadas posteriores servem só a refinamentos. Nunca declarar sucesso público apenas com merge ou preview. Em pedido limitado a Git, registrar explicitamente a etapa externa que não foi homologada.
