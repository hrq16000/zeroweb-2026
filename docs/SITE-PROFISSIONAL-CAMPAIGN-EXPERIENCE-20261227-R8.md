# Site Profissional — R8 (candidata, não publicada)

Base de produção R7: `2c1e58eb13433e3b3a05681c2840fb59d7c3a816` (#743). Preservar a R7 até a homologação integral.

## Escopo
- Abertura cinematográfica autoral com o projeto público JKL Decor, no computador e celular. Capturas reais já presentes na R7, sem simular clientes, avaliações ou resultados. Versão mobile com imagem de 260 px e composição própria; CSS scroll-driven, sem canvas ou biblioteca adicional.
- Comparação nativa por teclado e toque: presença básica **ilustrativa**, versus a experiência real Old School Bakecheri. Não representa o antes de uma situação real nem promete resultados econômicos.
- O mesmo diagnóstico e os mesmos sete parâmetros de atribuição; o botão secundário indica corretamente diagnóstico gratuito. CTA/ícone flutuante mantém regra WhatsApp → diagnóstico, tooltip explícito; sem contato público direto ou segundo funil.
- Oferta, preço, FAQ, condições, SEO, sitemap e conexões permanecem. Sem mudanças de root, autenticação, banco, dependências ou campanhas.

## Provas e orçamento
R8 V1: build/postbuild 687 inspecionados, 17 testes focais verdes, QA 320/390/768/1440: CTA na primeira tela, scroll real, comparação, teclado, consentimento rejeitado, zero axe crítico/sério, nenhum POST enviado. O teste móvel em três execuções DevTools: LCP 2946/2490/2484 ms; TBT 1902/2465/1527 ms. Mediana LCP 2490 ms, pior que R7 contemporânea 2194/2191 ms, TBT R7 1878/2279 ms. Não publicar V1 apenas por ter melhor aparência.
- V2: preservar ConsentBanner existente, reduzir logo e área do hero no mobile, reduzir custo dos ornamentos e adiar layout/paint da comparação fora da primeira tela. Validar novamente a acessibilidade, comparação, movimento, funil, preço e performance antes de decidir.
- A medição desktop R7 em CI foi 97/100, SEO e acessibilidade 100. Manter gate integral sem alterar limiares ou baselines. Mobile simulado R7 não estava aprovado (LCP 5,312 s); a carga JS comum deve ser tratada em frente própria se uma otimização focal não resolver.
- Nenhuma conversão real ou alerta foi enviado; todos os testes de funil usam dados e respostas sintéticos, sem contato ou banco hospedado.

## Diagnóstico da divergência de GEO no teste isolado V2
A primeira prova de edge não reutilizou a fixture de IBGE que estava compilada no artefato de referência R7. A V2 é compilada como produção, e no ambiente isolado o servidor não conseguiu consultar o catálogo hospedado; ofereceu seleção manual, sem inventar localização. Os seis arquivos de GEO/quiz/root/native comparados por SHA são idênticos à main R7. Comparado o JS compilado, R7 usa E2E_IBGE_FIXTURE e V2 usa a consulta IBGE. A prova equivalente foi refeita com adaptador local somente de QA que oferece os mesmos registros oficiais sintéticos, bloqueando todas as demais saídas externas, sem alterar o build. Resultado: 5/5 jornadas (GPS, edge, rede, homônimo, desktop), wizard nativo 5 etapas e P1 2/2 catálogo bloqueado. Todos os POST finais interceptados, todos os parâmetros preservados, nenhum dado ou lead real enviado.
V2 QA visual novamente 4/4, consentimento original, navegação teclado, CTA primeira tela, comparação e scroll, sem overflow/erros/axe crítico ou sério. Build V2 e postbuild 687 arquivos passaram.

## Mobile DevTools, comparação equivalente
V2 no adaptador isolado com os mesmos registros sintéticos do R7: LCP 1956/2252/2322 ms (mediana 2252; todos abaixo de 2500 ms); TBT 2207/1839/1688 ms (mediana 1839); CLS 0,00902455 e SEO/acessibilidade 100/100 em todas as três medições. R7 contemporânea: LCP 2194/2191 ms (mediana 2192,5; V2 +59,5 ms, 2,7%); TBT 1878/2279 ms (mediana 2078,5; V2 -239,5 ms, 11,5%). V2 melhora o LCP da V1 em 238 ms (9,6%) e mantém a faixa da referência publicada. O desempenho mobile absoluto ainda depende de JS global e não equivale a Lighthouse 90; não prometer conversão ou rapidez de rede real. As medições V2 com catálogo de produção bloqueado (duas completas e uma sem CPU idle) não são a comparativa equivalente.

## Gate final local
- Desktop (dois Lighthouse, mesmo preset R7): performance 97/95, SEO/acessibilidade 100, LCP 1035/1217 ms, TBT 0/0, CLS 0,00012/0,000183, sem imagens fora da tela. Best Practices 93 na máquina isolada devido CSP bloqueando a URL sintética loopback analytics/rest e sourcemap não distribuído; não afrouxar CSP nem declarar 100 nessa medição.
- Mobile Lighthouse simulado 5263/5286 ms (mediana 5274,5 vs R7 5312), performance 65/49, SEO/acessibilidade 100 e CLS 0,00902455. **Continua acima da meta simulada**, carga JS compartilhada ainda demanda frente separada. R8 não reduz orçamento do gate existente.
- R8 experiência 4/4, hero reduced-motion 2/2, estúdio R7 scroll/dispositivo/teclado/reduced-motion 8/8, 17/17 testes focais (126 assertions). Build V2/postbuild 687.
- Candidata pronta para revisão e CI completos; só publicar depois de passar todos os critérios existentes, verificações pós-main e confirmação real do domínio. Oferta, SEO, GEO, atribuição, dados e campanhas preservados.

## Adendo R8 Brasil — instrução do operador às 14h11 BRT

A campanha de tráfego Meta Brasil exige cobertura nacional. Este adendo substitui o escopo regional e o rótulo/ícone WhatsApp da candidata V2 anterior; as medições V2 acima são históricas, não resultados da candidata nacional.

- Título, H1, chamada, descrição, OpenGraph/Twitter e Service/areaServed (Country Brasil) alinhados ao atendimento online nacional; Curitiba e São José dos Pinhais ficam como base/origem, não limite comercial.
- Nova seção editorial SSR com quatro intenções/setores, conteúdo de cauda curta e longa, links para páginas existentes (HTTP 200), cinco novas perguntas/FAQPage com respostas visíveis; sem páginas artificiais por município, keyword stuffing ou promessa de posição/indexação. Canonical e index/follow mantidos; URL já incluída em sitemap-pages.xml. A indexação efetiva depende do buscador.
- Nova imagem social 1200x630 com composição gráfica própria e capturas de JKL Decor; novo nome de arquivo evita o cache da arte regional. Sem alterar preço a partir de R$99,99/mês, taxa de instalação, condições, suporte, backup, domínio ou prévia.
- Único funil de diagnóstico: ícone flutuante agora de formulário, azul, e rótulo "Iniciar diagnóstico gratuito", sem WhatsApp público. O WhatsApp que o cliente informa no último passo permanece campo privado do pedido, sem canal direto exposto.
- Sugestões iniciais comuns a JS/nativo abrangem as regiões brasileiras, não há município pré-selecionado; catálogo integral de mais de 5.500 municípios com todas as 27 UFs. GEO/validação canônica, seleção confirmada, endpoint, UTM e outras seis tags preservados.
- 25 testes focais, 187 assertions, aprovados localmente. Incluem oferta/metadados/sitemap, ausência de link público, catálogo nacional, pares IBGE de sugestões e fluxo HTML nativo Recife/PE com campanha Meta sintética. Conferir SSR, visual, funil e CI exatos antes do merge. Nenhum lead real, anúncio, orçamento, dado hospedado ou segredo modificado.
- Primeira compilação nacional: build/postbuild 687 inspecionados; 4/4 viewports (320/390/768/1440), CTA na primeira tela, comparação teclado, scroll, sem overflow/axe crítico ou sério e sem link wa.me/telefone. Funil 5/5: Curitiba/PR GPS, São Paulo/SP rede/edge, Recife/PE rede, Bom Jesus/RS escolha entre homônimos e Manaus/AM rede; nativo sem JS Brasília/DF em cinco passos. Todos os sete parâmetros presentes no POST sintético; todos os envios finais interceptados. A nova arte foi concluída durante a primeira compilação; a recompilação final deve confirmar o novo URL OpenGraph/Twitter no HTML e no JS, além dos gates da PR. Nenhum novo fluxo de captação criado.
- R8 V2 pré-Brasil, CI shard 0: a landing em si 97/97 performance, SEO/acessibilidade 100/100, LCP 1103/1056 ms; job global interrompido por PROTOCOL_TIMEOUT em DOMSnapshot.disable em /portfolio, não por métrica de /site-profissional. O novo HEAD executará todos os gates novamente, sem reaproveitar o status do anterior.
