# 03 · Checklist de homologação

Protocolo `0WEB-SEO-LOCAL-EXPERIENCIA-360-20261230-R1.1-MUSE`. Checklist **bloqueante**: item reprovado = página não publica e não entra no sitemap. Vale por página; a seção final vale por lote. Registrar o resultado no registro da página (`registro-pagina.schema.json`).

## A. Intenção e conteúdo

- [ ] Intenção primária única e nomeada (cidade / bairro / segmento / oferta) e busca real que a justifica.
- [ ] H1 próprio com a intenção; primeiro bloco responde direto o que é, para quem ali e como começa.
- [ ] Contexto local verificável; todo número com fonte registrada (ex.: IBGE) ou removido.
- [ ] Zonas/bairros ou segmentos como elemento útil e navegável, não lista decorativa.
- [ ] FAQ próprio da intenção, diferente do FAQ das páginas vizinhas.
- [ ] Teste do nome trocado aprovado: o texto não continua específico trocando a cidade.
- [ ] **Anti-espelho aprovado:** a página não é espelho de nenhuma outra da malha — inclusive das páginas da mesma cidade (geral × institucional × segmento × bairro). Intenção, H1, conteúdo, FAQ, família visual e ordem de seções próprios.
- [ ] **Frase curta + frases longas:** a frase curta da intenção está no H1/title e as frases longas reais daquela intenção estão respondidas em seções/FAQ próprios.
- [ ] Nenhum escritório/endereço local, cliente, avaliação, depoimento ou resultado inventado; atendimento online nacional declarado.
- [ ] Casos reais com link e prova; exemplo/simulação rotulado como exemplo.
- [ ] Nenhuma promessa de posição, indexação ou venda; palavra “funil” ausente do texto ao cliente.

## B. Oferta, marca e conversão

- [ ] Modalidades e regras exatamente as vigentes (mensal R$ 99,99/mês; anual R$ 90/ano com todas as condições; avulso conforme briefing, preço só confirmado na fonte).
- [ ] Nunca afirmar vagas restantes da oferta anual; cadastro não reserva vaga — texto confere.
- [ ] Logo original 0WEB colorida no topo e branca no rodapé, sem redesenho.
- [ ] CTA de briefing/cadastro funcionando, recebendo cidade, bairro, segmento e modalidade como contexto.
- [ ] Sem WhatsApp público na página.

## C. Direção de arte e diversidade

- [ ] Família visual registrada (matriz `02-...`) e coerente com o caráter do lugar/segmento.
- [ ] Composição, narrativa, tipografia, paleta contextual, textura, imagens, ordem de seções e interação próprios — não é o esqueleto de outra página com cor/texto trocados.
- [ ] Teste dos 3 segundos aprovado contra as páginas vizinhas na malha.
- [ ] Storyboard arquivado (o que é único aqui e onde pode ser reaproveitado adaptado).
- [ ] Imagens com direito de uso e alt descritivo; nenhuma imagem copiada de referência (Avow, Site94, StriviumTech, Awwwards, Lando Norris são repertório de princípios, não fonte de asset).

## D. SEO técnico

- [ ] Conteúdo principal no HTML rastreável; página completa e legível com JavaScript desligado.
- [ ] Title e meta description próprios, escritos para a intenção (sem fórmula de troca de nome).
- [ ] Canonical autorreferente na URL final; sem duplicata indexável por parâmetro.
- [ ] `index,follow` só com checklist completo; caso contrário `noindex` e fora do sitemap.
- [ ] Sitemap contém apenas páginas completas, elegíveis e vivas, com `lastmod` verdadeiro.
- [ ] Schema verdadeiro e espelhando o visível: `Service` com `areaServed`, `FAQPage`, `BreadcrumbList`; `Offer` só com preço/condição vigentes e visíveis. Sem `LocalBusiness` com endereço inexistente e sem `aggregateRating` sem avaliações reais.
- [ ] Open Graph/Twitter próprios.
- [ ] Hierarquia de títulos coerente (um H1, H2 por seção).

## E. Links internos (teia)

- [ ] Ligada ao nível acima (diretório/estado/cidade) com breadcrumb visível.
- [ ] Links horizontais para vizinhas relacionadas (cidades, bairros ou mesmo segmento próximo).
- [ ] Links transversais para proposta A, ofertas vigentes e portfólios reais relacionados.
- [ ] Âncoras descritivas e variadas; sem rodapé-massivo de cidades.
- [ ] Nenhuma página órfã: quem linka para ela está registrado.

## F. Acessibilidade, performance e comportamento

- [ ] Contraste AA nos pares principais de texto (conferido, não estimado).
- [ ] Landmarks, foco visível, navegação por teclado, alvos de toque ≥ 44px nos controles principais.
- [ ] `prefers-reduced-motion` respeitado; nenhuma animação prende conteúdo (nada de `opacity:0` aguardando script).
- [ ] Mobile sem overflow horizontal (conferir em ~390px) e desktop conferido (~1440px).
- [ ] Imagens otimizadas e dimensionadas; fontes com carregamento que não bloqueia o conteúdo.
- [ ] Console limpo, reload estável, sem erro de hidratação visível.
- [ ] Core Web Vitals em faixa saudável na medição disponível; regressão registrada se houver.

## G. Registro e medição

- [ ] Registro da página preenchido conforme `registro-pagina.schema.json` (intenção, família, fontes, links, estado).
- [ ] Origem do briefing identificável por página (para medir briefing/fechamento por URL).
- [ ] Data de revisão programada (ofertas, portfólio, contexto, links).

## H. Por lote (antes de publicar um conjunto)

- [ ] Auditoria de similaridade entre as páginas do lote e contra as já publicadas (texto e esqueleto).
- [ ] Famílias visuais alternadas entre vizinhas; nenhuma repetição de esqueleto no lote.
- [ ] Sitemap e diretório atualizados só com as aprovadas; reprovadas ficam `noindex`/fora.
- [ ] Amostra conferida no ar após publicação (status, canonical, schema, CTA com contexto).
- [ ] Resumo do lote registrado: publicadas, reprovadas e motivo, próximas da fila.
