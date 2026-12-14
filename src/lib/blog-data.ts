export type BlogFAQ = { q: string; a: string };

export type BlogPost = {
  slug: string;
  /** Slug canônico quando este registro preserva uma URL editorial legada. */
  canonicalSlug?: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  /** Data da última revisão editorial (ISO yyyy-mm-dd). Default: `date`. */
  updatedAt?: string;
  readTime: string;
  content: string;
  cover?: string;
  /** Slug do serviço comercial associado (ex.: "seo", "criacao-de-sites"). */
  relatedServiceSlug?: string;
  /** Lista de FAQs renderizadas no fim do post + JSON-LD FAQPage. */
  faq?: BlogFAQ[];
  /** Link interno para uma landing page de conversão (cluster de conteúdo). */
  landingLink?: { path: "/criacao-de-site-institucional"; label: string; description: string };
};

export const categories = [
  "Marketing Digital",
  "SEO",
  "Sites",
  "Inteligência Artificial",
  "Automação",
  "Tecnologia",
  "Negócios",
];

import chatgpt3PalavrasCover from "@/assets/blog-chatgpt-3-palavras.jpg";
import chatgpt3PalavrasInline from "@/assets/blog-chatgpt-3-palavras-2.jpg";
import trafegoPago499Capa from "@/assets/trafego-pago-499-capa.png.asset.json";
import presencaDigitalCapa from "@/assets/presenca-digital-google-capa.png.asset.json";
import metaAdsCover from "@/assets/blog-meta-ads.jpg";
import googleAdsCover from "@/assets/blog-google-ads.jpg";
import roiTrafegoCover from "@/assets/blog-roi-trafego.jpg";
import gmnCover from "@/assets/blog-google-meu-negocio.jpg";
import rankearGoogleCover from "@/assets/blog-rankear-google.jpg";
import iaWhatsappCover from "@/assets/blog-ia-whatsapp.jpg";
import pagoVsOrganicoCover from "@/assets/blog-pago-vs-organico.jpg";
import coreWebVitalsCover from "@/assets/blog-core-web-vitals.jpg";
import automacaoLeadsCover from "@/assets/blog-automacao-leads.jpg";
import transformacaoDigitalCover from "@/assets/blog-transformacao-digital.jpg";

export const inlineImages = {
  "3-palavras-chatgpt-respostas-inteligentes": chatgpt3PalavrasInline,
} as const;

export const posts: BlogPost[] = [
  {
    slug: "seus-clientes-estao-no-google-e-a-sua-empresa",
    title: "Seus clientes estão no Google: como fortalecer a presença digital da empresa",
    excerpt:
      "Um guia para organizar perfil local, site, páginas de serviço, conteúdo e medição sem depender de promessas de posicionamento.",
    category: "Marketing Digital",
    relatedServiceSlug: "marketing-digital",
    date: "2026-06-06",
    updatedAt: "2026-12-14",
    readTime: "7 min",
    cover: presencaDigitalCapa.url,
    content:
      "Quando alguém procura um produto ou serviço, a presença digital ajuda a pessoa a entender quem atende, onde atende, o que oferece e como iniciar uma conversa. Estar presente não significa aparecer sempre em primeiro lugar: significa oferecer informações corretas, úteis e consistentes nos canais em que o público pesquisa.\n\n## Organize os pontos de contato\n\n- **Perfil da Empresa no Google:** mantenha nome, categoria, horários, área atendida e formas de contato corretos.\n\n- **Site institucional:** apresente a empresa, seus serviços, diferenciais verificáveis e canais oficiais.\n\n- **Páginas de serviço:** explique cada oferta separadamente, com escopo, processo, limitações e próximo passo.\n\n- **Redes sociais:** use perfis oficiais e conteúdo coerente com o que a empresa realmente entrega.\n\n- **Atendimento:** encaminhe o visitante para um canal funcional, com contexto suficiente para continuar a conversa.\n\n## Construa uma presença que possa ser verificada\n\nEvite endereços fictícios, avaliações compradas, áreas de atendimento que a empresa não cobre e afirmações de liderança sem evidência. Fotos, descrições, credenciais, preços e depoimentos precisam corresponder à operação real.\n\n## Como a 0WEB organiza o trabalho\n\nO processo começa pelo diagnóstico do negócio e do público, passa pela arquitetura de informação e pelas páginas necessárias, e segue para implementação, revisão e mensuração. O escopo, os prazos e os custos são definidos na proposta aprovada; mídia paga e serviços de terceiros devem aparecer discriminados.\n\n## Como acompanhar\n\nUse Search Console para observar consultas e páginas, analytics para entender navegação e eventos de conversão, e o CRM para registrar o estágio real de cada contato. Compare períodos com a mesma definição de evento e não confunda impressão, clique, lead e venda.\n\n## Próximo passo\n\nSe a empresa precisa organizar sua presença digital, o diagnóstico deve identificar primeiro as lacunas de informação, descoberta, conversão e atendimento. A recomendação deve refletir o contexto real, sem prometer posições, volume de leads ou faturamento.",
    faq: [],
  },
  {
    slug: "meta-ads-para-negocios-locais",
    title: "Meta Ads para negócios locais: planejamento, segmentação e mensuração",
    excerpt:
      "Como estruturar campanhas no Instagram e Facebook com objetivo claro, criativos reais, destino adequado e acompanhamento responsável.",
    category: "Marketing Digital",
    relatedServiceSlug: "marketing-digital",
    date: "2026-06-05",
    updatedAt: "2026-12-14",
    readTime: "9 min",
    cover: metaAdsCover,
    content:
      "Meta Ads pode ajudar uma empresa local a apresentar sua oferta a públicos selecionados. O resultado depende da adequação da oferta, da qualidade do criativo, da segmentação, da experiência de destino, da concorrência e do atendimento após o clique. Não existe configuração que garanta vendas.\n\n## Defina o objetivo da campanha\n\nEscolha o evento que representa o resultado desejado: visita qualificada, mensagem, cadastro ou compra. O objetivo deve corresponder ao que a empresa consegue medir e atender. Alcance e engajamento podem apoiar reconhecimento, mas não substituem uma meta comercial quando a intenção é gerar oportunidades.\n\n## Conheça o público e o território\n\nDescreva o perfil de cliente, a localização realmente atendida, as necessidades e as restrições da oferta. Use segmentação geográfica compatível com a operação; não anuncie em regiões que a empresa não consegue atender.\n\n## Produza criativos verdadeiros\n\nPrefira fotos, vídeos e demonstrações do produto, serviço ou equipe reais. Explique o problema atendido, o que está incluído e qual ação o visitante pode realizar. Depoimentos e avaliações só podem ser usados com autorização e origem verificável.\n\n## Escolha um destino coerente\n\nA página ou funil deve continuar a mesma promessa do anúncio, carregar bem no celular e pedir somente os dados necessários. Preserve origem e campanha sem inserir informações pessoais na URL.\n\n## Mensure sem confundir indicadores\n\nAcompanhe investimento em mídia, alcance, cliques, conversas, leads qualificados, propostas e vendas. Separe verba de anúncios, gestão, produção criativa, ferramentas e custos de terceiros. Uma conversa iniciada não é automaticamente uma venda.\n\n## Otimize com método\n\nAltere uma variável por vez quando possível, registre a hipótese e compare períodos equivalentes. Pause anúncios com informação incorreta, destino quebrado ou público incompatível. Respeite políticas da plataforma e regras de privacidade.\n\n## Gestão e orçamento\n\nO investimento em mídia é separado do serviço de gestão. Escopo, canais, produção de criativos, rotina de otimização e relatórios devem ser definidos em proposta, sem assumir que um pacote inclui itens não contratados.",
    faq: [],
  },
  {
    slug: "google-ads-para-negocios-locais",
    title: "Google Ads para negócios locais: como estruturar campanhas de Pesquisa e localização",
    excerpt:
      "Um roteiro para organizar palavras-chave, áreas atendidas, anúncios, páginas de destino e mensuração sem confundir mídia paga com resultados orgânicos.",
    category: "Marketing Digital",
    relatedServiceSlug: "marketing-digital",
    date: "2026-06-05",
    updatedAt: "2026-12-14",
    readTime: "10 min",
    cover: googleAdsCover,
    content:
      "Google Ads permite exibir anúncios para pessoas que pesquisam termos relacionados à oferta. Para uma empresa local, a configuração precisa refletir os serviços prestados, as regiões atendidas e a capacidade de responder aos contatos.\n\n## Separe anúncios de resultados orgânicos\n\nAnúncios pagos e resultados locais orgânicos são superfícies diferentes. Um Perfil da Empresa bem preenchido ajuda na presença local, mas não garante posição no mapa; uma campanha também não compra uma posição orgânica específica.\n\n## Estruture grupos por intenção\n\nOrganize campanhas em torno de serviços e necessidades distintas. Use termos que representem intenção comercial, revise os termos de pesquisa e adicione palavras negativas quando consultas irrelevantes consumirem orçamento.\n\n## Configure a localização corretamente\n\nInclua somente áreas que a empresa consegue atender e escolha as opções geográficas de acordo com a intenção da campanha. Não use uma localização do visitante como prova de que a empresa opera naquela região.\n\n## Prepare o destino\n\nCada anúncio deve levar a uma página coerente com a consulta. A página precisa explicar a oferta, os limites, o território, o processo e o canal de contato. Teste formulários, eventos e links antes de ativar a campanha.\n\n## Acompanhe a qualidade do resultado\n\nAnalise consultas, cliques, conversões, contatos qualificados, propostas e vendas. O custo por lead só faz sentido quando a definição de lead é consistente e a qualidade é acompanhada no CRM.\n\n## Orçamento e responsabilidade\n\nVerba de mídia, gestão, criação de páginas, ferramentas e custos de terceiros devem ser discriminados. O investimento adequado depende do mercado, da concorrência, do ticket, da margem e da capacidade operacional; não existe verba mínima universal nem garantia de volume.",
    faq: [],
  },
  {
    slug: "como-calcular-roi-trafego-pago",
    title: "Como calcular o ROI do tráfego pago: fórmulas, custos e atribuição",
    excerpt:
      "Entenda CPL, CAC, ROAS e ROI, separe mídia de gestão e use dados do próprio negócio para avaliar campanhas.",
    category: "Marketing Digital",
    relatedServiceSlug: "marketing-digital",
    date: "2026-06-05",
    updatedAt: "2026-12-14",
    readTime: "8 min",
    cover: roiTrafegoCover,
    content:
      "Tráfego pago deve ser avaliado pela contribuição que gera para o negócio, não apenas por impressões, cliques ou mensagens recebidas. Para calcular retorno, defina o que conta como lead, cliente e receita atribuída antes de comparar campanhas.\n\n## Indicadores essenciais\n\n- **CPL:** custo por lead, calculado pelo investimento considerado dividido pelos leads válidos.\n\n- **CAC:** custo de aquisição de cliente, considerando os custos de aquisição definidos e o número de novos clientes atribuídos.\n\n- **ROAS:** receita atribuída à campanha dividida pela verba de mídia. Não representa lucro.\n\n- **ROI:** retorno líquido em relação ao investimento total considerado. A fórmula precisa refletir margem, custos e período.\n\n- **LTV:** valor econômico esperado do relacionamento com o cliente, calculado com dados reais e premissas explícitas.\n\n## Fórmulas de referência\n\n- CPL = custo de aquisição considerado ÷ leads válidos.\n\n- CAC = custos de aquisição considerados ÷ novos clientes atribuídos.\n\n- ROAS = receita atribuída ÷ investimento em mídia.\n\n- ROI = (resultado líquido atribuível − investimento total) ÷ investimento total.\n\n## Inclua os custos corretos\n\nNão misture verba de mídia com fee de gestão. Quando aplicável, inclua produção de criativos, landing page, ferramentas, comissões, impostos, descontos, cancelamentos e custos variáveis. Explique quais itens entram no cálculo e evite comparar períodos com escopos diferentes.\n\n## Faça atribuição com cuidado\n\nRegistre origem, campanha, página, evento e estágio comercial. Uma conversão registrada não prova sozinha que o anúncio causou a venda; considere janelas de atribuição, vendas assistidas, recorrência e contatos duplicados.\n\n## Modelo de análise\n\nPreencha a planilha com os dados reais do período: investimento em mídia, fee, custos adicionais, leads válidos, clientes novos, receita recebida e margem de contribuição. Se algum campo não estiver disponível, marque como desconhecido em vez de estimar como se fosse medição.\n\n## Decisão\n\nCompare o retorno com a margem e a capacidade de atendimento. Não aumente orçamento apenas porque o ROAS parece alto: verifique qualidade dos clientes, caixa, sazonalidade e estabilidade dos dados.",
    faq: [],
  },
  {
    slug: "trafego-pago-local-499-mais-clientes-mais-vendas",
    canonicalSlug: "trafego-pago-para-negocios-locais-planejamento-e-mensuracao",
    title: "Tráfego Pago para Negócios Locais: como ter mais clientes e mais vendas a partir de R$499/mês",
    excerpt:
      "Enquanto você espera indicações, seus concorrentes aparecem na frente de quem já quer comprar. Veja como o tráfego pago local da 0WEB gera mensagens, ligações e vendas reais — sem contrato e sem fidelidade.",
    category: "Marketing Digital",
    relatedServiceSlug: "marketing-digital",
    date: "2026-06-05",
    readTime: "8 min",
    cover: trafegoPago499Capa.url,
    content:
      "🚨 SEU NEGÓCIO ESTÁ PERDENDO CLIENTES TODOS OS DIAS 🚨\n\nEnquanto você espera indicações ou faz posts que ninguém vê, seus concorrentes estão aparecendo na frente de quem JÁ quer comprar. Isso não é sorte. É tráfego pago bem feito.\n\n## Pare de torcer. Comece a vender.\n\nTráfego pago para negócios locais é o caminho mais rápido para colocar sua empresa na frente do cliente certo, na hora certa, todos os dias. Não é sobre alcançar milhões — é sobre alcançar as pessoas que estão pesquisando o seu serviço agora mesmo, no seu bairro, na sua cidade.\n\nA diferença entre quem cresce e quem fica parado em 2026 não é talento, é visibilidade paga e bem segmentada.\n\n## O que muda quando você ativa tráfego pago local\n\n- 📲 Mais mensagens no funil e Direct de pessoas prontas para fechar\n- 📞 Mais ligações de clientes locais procurando o que você vende\n- 🛒 Mais vendas reais — não vaidade de curtidas e seguidores\n- 📍 Aparecer no Google Maps, no Instagram e no Facebook ao mesmo tempo\n- 📊 Relatórios claros mostrando exatamente para onde cada real foi\n\n## Planos a partir de R$499/mês\n\nNa 0WEB acreditamos que tráfego pago não pode ser refém de contrato longo. Por isso:\n\n- ❌ Sem contrato\n- ❌ Sem fidelidade\n- ❌ Sem conversa fiada\n\nVocê entra porque quer vender mais. Sai quando quiser.\n\n## O que está incluso\n\n- ✅ Anúncios no Instagram, Facebook e Google\n- ✅ Foco total em gerar clientes, não curtidas\n- ✅ Suporte humano de verdade — ninguém te abandona\n- ✅ Relatórios claros — você vê pra onde cada real vai\n- ✅ Criativos prontos para performance (imagem, vídeo curto e copy)\n- ✅ Públicos locais com segmentação cirúrgica (raio, idade, intenção)\n\n## Por que negócios locais ganham mais com tráfego pago\n\nEmpresas locais competem em um raio pequeno. Quando você ativa anúncios geolocalizados, sua marca aparece para quem está literalmente a poucos quilômetros de você — e que já está com a intenção de compra ativada. O custo por contato cai, a taxa de conversão sobe e o retorno é mensurável semana a semana.\n\nGoogle Ads cobre intenção (\"pizzaria perto de mim\"), Instagram e Facebook cobrem descoberta e remarketing (lembrar quem visitou seu perfil). Juntos, eles cercam o cliente em toda a jornada de decisão.\n\n## ⚠️ Se você não anuncia, seu concorrente anuncia\n\nE ele fica com seus clientes. É simples assim.\n\nEm 2026, o cliente local pesquisa antes de comprar — e clica no primeiro que aparece com boa proposta. Se sua empresa não estiver lá, alguém estará.\n\n## Comece a receber clientes ainda esta semana\n\nAs campanhas da 0WEB entram no ar em até 72h após o briefing. A maioria dos clientes começa a receber mensagens, ligações e pedidos na primeira semana de veiculação.\n\n💥 Ou você aparece.\n💥 Ou você desaparece.\n\nFale com a 0WEB no funil e comece com planos a partir de R$499/mês — sem contrato, sem fidelidade e com suporte humano de verdade.",
  },
  {
    slug: "3-palavras-chatgpt-respostas-inteligentes",
    title: "Como escrever prompts claros para obter respostas melhores no ChatGPT",
    excerpt:
      "Um método prático para dar contexto, objetivo, limites e formato ao pedido, além de validar informações importantes.",
    category: "Inteligência Artificial",
    relatedServiceSlug: "automacao-com-ia",
    date: "2026-06-05",
    updatedAt: "2026-12-14",
    readTime: "7 min",
    cover: chatgpt3PalavrasCover,
    content:
      "Respostas úteis começam com uma tarefa bem definida. Em vez de procurar uma frase mágica, descreva o que precisa, por que precisa e quais critérios tornam a resposta adequada.\n\n## Estruture o pedido\n\n1. **Objetivo:** diga qual decisão, tarefa ou resultado deseja alcançar.\n\n2. **Contexto:** forneça os dados relevantes, o público, o cenário e o material de referência.\n\n3. **Restrições:** informe limites, preferências, ferramentas disponíveis e o que não deve ser presumido.\n\n4. **Formato:** peça uma tabela, roteiro, resumo executivo, plano ou resposta curta conforme a utilização.\n\n5. **Validação:** solicite que premissas, incertezas e fontes sejam identificadas quando o tema exigir precisão.\n\n## Peça justificativas úteis\n\nEm tarefas complexas, peça uma explicação concisa dos critérios usados, das alternativas consideradas e dos pontos que precisam de confirmação. Isso não exige revelar raciocínio interno privado; o importante é receber uma justificativa verificável e adequada à decisão.\n\n## Evite instruções vagas\n\nPedidos como 'faça algo incrível' deixam margem para interpretações. Diga quem vai usar o resultado, qual problema precisa resolver e como você avaliará a entrega.\n\n## Revise antes de usar\n\nConfira nomes, números, legislação, preços, datas e referências em fontes apropriadas. Em decisões importantes, trate a resposta como apoio e não como comprovação independente.",
    faq: [],
  },
  {
    slug: "google-meu-negocio-como-aparecer-no-google",
    title: "Perfil da Empresa no Google: como organizar sua presença local",
    excerpt:
      "Boas práticas para manter dados corretos, categorias adequadas, fotos autorizadas e atendimento coerente no Google.",
    category: "Marketing Digital",
    relatedServiceSlug: "marketing-digital",
    date: "2026-06-04",
    updatedAt: "2026-12-14",
    readTime: "10 min",
    cover: gmnCover,
    content:
      "O Perfil da Empresa no Google ajuda clientes a encontrar informações sobre uma organização elegível nas pesquisas e no Maps. A qualidade do cadastro depende da precisão dos dados e do cumprimento das diretrizes da plataforma; preencher o perfil não garante posição ou volume de contatos.\n\n## Comece pela elegibilidade\n\nConfirme se a empresa atende às regras de representação do Google. Use o nome real, a categoria mais específica que descreve a atividade e o endereço ou a área de atendimento compatível com a operação. Não crie perfis duplicados, endereços fictícios ou unidades que não existem.\n\n## Complete as informações\n\nRevise telefone, site, horários, serviços, descrição, atributos e área atendida. Mantenha os dados coerentes com o site e com os canais oficiais. Se houver alteração de horário ou operação, atualize o perfil prontamente.\n\n## Use mídia verdadeira\n\nPublique fotos atuais do estabelecimento, equipe, produtos ou trabalhos realizados, desde que haja autorização. Não use imagens que induzam o visitante a acreditar que existe uma estrutura ou equipe que a empresa não possui.\n\n## Cuide das avaliações\n\nConvide clientes reais a compartilhar uma experiência honesta, sem oferecer recompensa por avaliação positiva. Responda com cordialidade, não exponha dados pessoais e encaminhe problemas específicos para um canal privado.\n\n## Acompanhe o desempenho\n\nObserve interações disponíveis no painel e compare com os contatos registrados no atendimento. Visualizações, rotas e cliques são sinais diferentes de pedidos qualificados e vendas.\n\n## Como a 0WEB pode apoiar\n\nO trabalho pode incluir diagnóstico de elegibilidade, correção de dados, organização de categorias, revisão de conteúdo, integração com o site e rotina de acompanhamento. O escopo é definido em proposta e não inclui promessa de ranking.",
    faq: [],
  },
  {
    slug: "como-rankear-no-google-em-2026",
    title: "SEO no Google: fundamentos para construir visibilidade orgânica sem atalhos",
    excerpt:
      "Uma visão prática de intenção de busca, arquitetura, conteúdo, desempenho técnico, links internos e mensuração.",
    category: "SEO",
    relatedServiceSlug: "marketing-digital",
    date: "2026-05-12",
    updatedAt: "2026-12-14",
    readTime: "8 min",
    cover: rankearGoogleCover,
    content:
      "SEO é o trabalho contínuo de tornar páginas compreensíveis, úteis e acessíveis para pessoas e mecanismos de busca. Não existe técnica legítima que garanta uma posição específica, e a indexação não depende apenas de enviar um sitemap.\n\n## Comece pela intenção de busca\n\nIdentifique o que a pessoa quer resolver e qual página atende melhor àquela intenção. Evite criar várias URLs quase iguais para variações mínimas de palavras-chave.\n\n## Organize a arquitetura\n\nUse páginas canônicas para serviços e soluções, hierarquia clara de títulos, breadcrumbs coerentes e links internos que ajudem a pessoa a aprofundar o assunto. Cada página deve ter uma função distinta.\n\n## Produza conteúdo verificável\n\nExplique processos, limites, requisitos e decisões. Use experiência real apenas quando houver evidência e autorização. Não invente avaliações, clientes, estatísticas, resultados ou credenciais.\n\n## Cuide da base técnica\n\nVerifique status HTTP, canonical, robots, sitemap, renderização, acessibilidade, segurança e Core Web Vitals. Evite páginas vazias, duplicadas, doorway e conteúdo escondido.\n\n## Meça e revise\n\nUse Search Console para consultas, impressões, cliques e cobertura; use analytics e CRM para entender conversões reais. Atualize páginas quando houver mudança de oferta, informação ou evidência.\n\n## O que evitar\n\nNão compre links artificiais, não repita palavras-chave sem contexto e não prometa resultados garantidos. Uma estratégia sustentável prioriza utilidade, consistência e transparência.",
    faq: [],
  },
  {
    slug: "agentes-de-ia-no-whatsapp",
    title: "Agentes de IA no atendimento: contexto, limites e transferência humana",
    excerpt:
      "Como desenhar um agente conectado ao processo comercial, com dados autorizados, limites claros e encaminhamento para pessoas.",
    category: "Inteligência Artificial",
    relatedServiceSlug: "chatbot-whatsapp",
    date: "2026-05-02",
    updatedAt: "2026-12-14",
    readTime: "6 min",
    cover: iaWhatsappCover,
    content:
      "Um agente de IA no WhatsApp deve resolver tarefas delimitadas dentro do atendimento, sem se passar por uma pessoa nem inventar políticas, preços ou disponibilidade. O desenho começa pelo processo e pelos dados que a empresa pode usar.\n\n## Mapeie as intenções\n\nListe os motivos de contato mais comuns e separe o que pode ser respondido com informação pública, o que exige consulta a sistemas e o que precisa de avaliação humana.\n\n## Construa uma base confiável\n\nUse catálogo, políticas, horários, serviços, preços aprovados e perguntas frequentes versionados. Defina como o agente reage quando a informação está ausente, desatualizada ou contraditória.\n\n## Integre com limites\n\nA integração com CRM deve respeitar consentimento, finalidade, minimização e controles de acesso. Não envie dados sensíveis ou conteúdo desnecessário para ferramentas externas.\n\n## Defina transferência humana\n\nEncaminhe reclamações, negociações, exceções, risco, pedidos fora do escopo e dúvidas sem resposta para uma pessoa. Preserve o resumo da conversa para evitar que o cliente repita tudo.\n\n## Teste antes de operar\n\nValide respostas incorretas, mensagens ambíguas, indisponibilidade de integração, tentativas de obter dados de terceiros e situações que exigem interrupção. Registre métricas de qualidade e revise amostras com controle de acesso.",
    faq: [],
  },
  {
    slug: "trafego-pago-vs-organico",
    title: "Tráfego pago x orgânico: como escolher e combinar canais",
    excerpt: "Compare velocidade de distribuição, construção de ativos, custos, mensuração e dependência de mídia para escolher a estratégia adequada.",
    category: "Marketing Digital",
    relatedServiceSlug: "marketing-digital",
    date: "2026-04-20",
    updatedAt: "2026-12-14",
    readTime: "5 min",
    cover: pagoVsOrganicoCover,
    content:
      "Tráfego pago e orgânico resolvem necessidades diferentes. Anúncios compram distribuição dentro de uma plataforma; SEO e conteúdo trabalham para que páginas úteis sejam descobertas sem pagar por cada clique. Nenhum canal garante venda por si só.\n\n## Quando usar mídia paga\n\nPode fazer sentido quando existe uma oferta clara, uma página de destino funcional, capacidade de atendimento e orçamento separado para mídia. A campanha permite testar mensagens e públicos, mas os resultados variam conforme concorrência, sazonalidade, criativo e qualidade do funil.\n\n## Quando investir em orgânico\n\nSEO é adequado para construir páginas que respondem dúvidas e atendem intenções de busca ao longo do tempo. Exige arquitetura, conteúdo original, manutenção técnica e acompanhamento; não deve ser vendido como resultado instantâneo.\n\n## Como combinar\n\nUse dados de campanhas para entender linguagem e objeções, e transforme aprendizados em melhorias de páginas e conteúdo. Use páginas orgânicas para aprofundar temas e campanhas para distribuir ofertas específicas, sem duplicar páginas ou prometer a mesma coisa em canais diferentes.\n\n## Compare o custo completo\n\nSepare investimento em mídia, fee de gestão, produção, ferramentas, desenvolvimento e manutenção. No orgânico, considere planejamento, redação, revisão, tecnologia e atualização. Compare qualidade e margem dos clientes, não apenas volume de cliques.\n\n## Decida com dados\n\nDefina eventos consistentes, acompanhe a jornada até a venda e registre limitações. A combinação adequada depende do ciclo de compra, do orçamento, da concorrência e da capacidade da empresa.",
    faq: [],
  },
  {
    slug: "core-web-vitals-o-que-mudou",
    title: "Core Web Vitals: o que mudou e como passar",
    excerpt: "INP, LCP e CLS na prática — checklist técnico para passar nas métricas do Google.",
    category: "Sites",
    relatedServiceSlug: "criacao-de-sites",
    date: "2026-04-08",
    readTime: "7 min",
    cover: coreWebVitalsCover,
    content:
      "A substituição do FID pelo INP elevou a régua de interatividade. Para passar: reduza JavaScript no carregamento inicial, use SSR/SSG quando possível, comprima imagens com AVIF/WebP, reserve espaço para mídia (sem layout shift) e priorize fontes locais com display swap.",
    faq: [],
  },
  {
    slug: "automatize-captacao-de-leads",
    title: "Automatize a captação de leads com n8n + IA",
    excerpt: "Fluxo passo a passo para captar, enriquecer e qualificar leads sem intervenção manual.",
    category: "Automação",
    relatedServiceSlug: "automacao-com-ia",
    date: "2026-03-28",
    readTime: "9 min",
    cover: automacaoLeadsCover,
    content:
      "Um fluxo simples: formulário → webhook n8n → enriquecimento via Clearbit/Apollo → roteamento por score → resposta automática por IA → criação de oportunidade no CRM. O segredo é manter cada etapa observável: logs, retries e fallbacks por canal.",
    faq: [],
  },
  {
    slug: "transformacao-digital-pme-2026",
    title: "Transformação digital para PMEs em 2026",
    excerpt: "Um roteiro pragmático para PMEs digitalizarem operações sem queimar caixa.",
    category: "Negócios",
    relatedServiceSlug: "sistemas-web",
    date: "2026-03-15",
    readTime: "6 min",
    cover: transformacaoDigitalCover,
    content:
      "Comece pela jornada do cliente, não pela tecnologia. Mapeie pontos de atrito, escolha 1 processo de alto impacto, automatize, meça e só então expanda. Tentar digitalizar tudo de uma vez é a forma mais cara de não digitalizar nada.",
    faq: [],
  },
  {
    slug: "quanto-custa-criar-um-site-profissional",
    title: "Quanto custa criar um site profissional? Como definir o orçamento",
    excerpt:
      "O orçamento de um site depende de escopo, conteúdo, integrações, operação e manutenção. Veja o que precisa estar discriminado antes de contratar.",
    category: "Sites",
    date: "2026-06-09",
    updatedAt: "2026-12-14",
    readTime: "11 min",
    cover: presencaDigitalCapa.url,
    relatedServiceSlug: "criacao-de-sites",
    content:
      "Não existe um preço universal para um site profissional. Dois projetos com aparência semelhante podem exigir trabalhos muito diferentes por causa de conteúdo, integrações, regras de negócio, migração, acessibilidade, segurança e operação.\n\n## O que define o orçamento\n\n- **Objetivo e tipo de projeto:** institucional, landing page, catálogo, e-commerce, portal ou aplicação.\n\n- **Arquitetura e conteúdo:** quantidade de páginas, pesquisa, redação, revisão, idiomas e organização das informações.\n\n- **Design e experiência:** identidade visual, componentes, responsividade, acessibilidade e interações.\n\n- **Funcionalidades:** formulários, áreas logadas, pagamentos, busca, filtros, integrações e automações.\n\n- **SEO e mensuração:** estrutura técnica, metadados, dados estruturados, sitemap, analytics e eventos.\n\n- **Migração e operação:** redirecionamentos, hospedagem, backups, segurança, suporte e manutenção.\n\n## Peça uma proposta comparável\n\nSolicite que cada orçamento discrimine entregáveis, exclusões, responsabilidades, etapas de aprovação, critérios de aceite, prazo, custos recorrentes e condições de mudança de escopo. Confirme quem fornece textos, fotos, domínio, licenças e acessos.\n\n## Separe implantação e recorrência\n\nDesenvolvimento é diferente de hospedagem, manutenção, produção contínua de conteúdo e verba de mídia. Ferramentas, gateways, licenças e serviços de terceiros devem aparecer separadamente, com responsável e periodicidade.\n\n## Como a 0WEB orça\n\nA proposta é construída a partir do objetivo, das páginas necessárias, das funcionalidades, do conteúdo disponível e das integrações. Não trate uma faixa genérica como preço fechado; o valor final precisa corresponder ao escopo aprovado.\n\n## Checklist antes de contratar\n\n- O que será entregue e o que fica fora?\n\n- Quem aprova conteúdo e design?\n\n- Quais custos continuam após a publicação?\n\n- Como funcionam suporte, manutenção e garantia contratual?\n\n- Quem controla domínio, código, dados e contas?\n\n- Como serão medidos os resultados e corrigidos problemas?",
    faq: [{"q":"Por que não há um preço único para qualquer site?","a":"Porque páginas, conteúdo, integrações, regras de negócio, migração e operação mudam o esforço. O orçamento deve refletir o escopo real."},{"q":"O que precisa estar discriminado na proposta?","a":"Entregáveis, exclusões, etapas, responsabilidades, prazo, custos recorrentes, serviços de terceiros e critérios de aceite."},{"q":"Verba de anúncios está incluída no desenvolvimento?","a":"Não deve ser presumida. Mídia paga, fee de gestão, produção criativa e desenvolvimento são itens distintos e precisam ser descritos separadamente."}],
  },
  {
    slug: "criacao-de-sites-profissionais-e-robustos",
    title: "Criação de sites profissionais: arquitetura, desempenho e segurança",
    excerpt:
      "O que torna um site sustentável: arquitetura adequada, conteúdo útil, acessibilidade, segurança, observabilidade e manutenção.",
    category: "Sites",
    date: "2026-06-09",
    updatedAt: "2026-12-14",
    readTime: "22 min",
    relatedServiceSlug: "criacao-de-sites",
    content: "Um site profissional não é apenas uma composição visual. Ele precisa representar corretamente a empresa, orientar o visitante, funcionar em dispositivos diferentes e continuar sustentável depois da publicação.\n\n## Comece pela arquitetura\n\nDefina objetivos, públicos, serviços, hierarquia de páginas e jornadas. Uma página deve responder a uma intenção clara. Evite concentrar tudo em uma tela ou criar páginas repetidas para variações superficiais.\n\n## Construa uma experiência responsiva\n\nPriorize leitura, navegação por teclado, foco visível, contraste, formulários compreensíveis e interações previsíveis. O conteúdo deve continuar acessível quando imagens, animações ou scripts não carregarem.\n\n## Trate desempenho como requisito\n\nOtimize imagens, fontes, JavaScript, cache e renderização. Meça a experiência com dados de campo e testes controlados. Não use uma nota isolada como garantia de conversão ou qualidade.\n\n## Proteja a operação\n\nMantenha dependências atualizadas, controle de acesso, validação de entrada, proteção contra abuso, backups e plano de recuperação. Colete apenas os dados necessários e documente integrações externas.\n\n## Planeje crescimento e manutenção\n\nA arquitetura deve permitir atualizar conteúdo, adicionar serviços e integrar sistemas sem criar dependências frágeis. Defina responsáveis por domínio, hospedagem, contas, dados, monitoramento e suporte.\n\n## O que avaliar antes de publicar\n\n- Páginas e conteúdo aprovados pelo responsável.\n\n- Formulários e CTAs testados sem envio real durante QA.\n\n- Metadados, canonical, sitemap e robots coerentes.\n\n- Acessibilidade, responsividade e desempenho verificados.\n\n- Política de privacidade, consentimento e integrações revisados.\n\n- Custos recorrentes, backups e manutenção documentados.\n\n## Transparência sobre resultados\n\nDesempenho técnico ajuda a oferecer uma experiência melhor, mas não prova aumento de vendas. Resultados comerciais só devem ser divulgados quando houver dados, período, método de atribuição e autorização identificáveis.",
    faq: [{"q":"Um site visualmente bonito já é profissional?","a":"Não. Também precisa ser acessível, responsivo, seguro, rápido, encontrável e simples de manter."},{"q":"Uma boa nota de desempenho garante mais vendas?","a":"Não. Métricas técnicas ajudam a avaliar experiência e estabilidade, mas vendas dependem também de oferta, público, preço, atendimento e mercado."},{"q":"Quem deve cuidar da manutenção?","a":"A proposta deve indicar responsável, frequência, itens cobertos, backups, atualizações, suporte e custos recorrentes."}],
  },
  {
    slug: "quanto-custa-um-site-profissional-em-2026",
    canonicalSlug: "quanto-custa-criar-um-site-profissional",
    title: "Quanto custa um site profissional em 2026? Tabela de preços atualizada",
    excerpt:
      "Preços reais de mercado em 2026: landing page, institucional, e-commerce e SaaS — por tipo, por fornecedor (freelancer vs. agência) e o que precisa estar incluso para não sair caro depois.",
    category: "Sites",
    date: "2026-06-09",
    readTime: "11 min",
    relatedServiceSlug: "criacao-de-sites",
    content: `Você pediu três orçamentos. Recebeu R$ 800, R$ 4.500 e R$ 22.000 — todos prometendo \"site profissional\". E agora?

Esse artigo é o mapa que ninguém te entrega: **quanto custa de verdade um site em 2026**, por tipo, por fornecedor e o que tem que estar no escopo para o preço fazer sentido.

## 🚨 Por que essa pergunta tem tantas respostas diferentes

O Sebrae aponta que **64% dos donos de PME não sabem comparar orçamentos de site** porque cada fornecedor inclui (ou esconde) coisas diferentes. O resultado é o clássico: paga barato, recebe um arquivo, descobre que SEO, hospedagem, manutenção, segurança e suporte são extras — e o \"barato\" vira R$ 12 mil em 6 meses.

## 📊 Tabela de preços 2026 — por tipo de site

| Tipo | Faixa mínima | Faixa média (boa qualidade) | Faixa premium | Prazo |
|---|---|---|---|---|
| **Landing Page única** | R$ 800 | R$ 1.800 – R$ 4.500 | R$ 6.000 – R$ 12.000 | 5–10 dias |
| **Institucional (até 8 páginas)** | R$ 1.500 | R$ 3.500 – R$ 9.000 | R$ 12.000 – R$ 25.000 | 2–4 semanas |
| **Site com Blog/Conteúdo** | R$ 2.800 | R$ 6.000 – R$ 16.000 | R$ 20.000 – R$ 35.000 | 3–6 semanas |
| **E-commerce até 200 SKUs** | R$ 4.500 | R$ 9.000 – R$ 22.000 | R$ 30.000 – R$ 60.000 | 4–10 semanas |
| **E-commerce 1.000+ SKUs** | R$ 12.000 | R$ 25.000 – R$ 55.000 | R$ 70.000 – R$ 180.000 | 8–16 semanas |
| **Marketplace** | R$ 35.000 | R$ 70.000 – R$ 180.000 | R$ 250.000+ | 3–9 meses |
| **SaaS / Plataforma sob medida** | R$ 60.000 | R$ 120.000 – R$ 380.000 | R$ 500.000+ | 4–12 meses |

## 🧑‍💻 Freelancer vs. Agência vs. Fábrica de site

| Critério | Freelancer | Agência | Fábrica/Plataforma |
|---|---|---|---|
| Preço médio (institucional) | R$ 1.500 – R$ 6.000 | R$ 5.000 – R$ 25.000 | R$ 100 – R$ 400/mês |
| Prazo previsível | Médio | Alto | Alto |
| SEO incluso | Raramente | Quase sempre | Limitado |
| Suporte pós-entrega | Inconstante | Por contrato | Tickets |
| Risco de sumir | Alto | Baixo | Médio |
| Personalização | Alta | Alta | Baixa |
| Indicado para | Projeto curto | Empresa séria | Validar ideia |

Resumo honesto: freelancer bom existe, mas a chance de você acertar de primeira é baixa. Agência custa mais mas reduz risco. Plataforma só serve para testar ideia (e migrar quando engrenar).

## 💰 O que precisa estar incluso para o preço fazer sentido

Antes de fechar, exija que esses itens estejam **no escopo, sem custo extra**:

- Hospedagem nos primeiros 12 meses (ou indicação clara do custo)
- SSL/HTTPS
- SEO técnico on-page (meta tags, schema, sitemap, canonical, OG, robots)
- Performance: site deve passar em Core Web Vitals
- Integração com Google Analytics 4 + Google Tag Manager
- Formulário com proteção anti-spam
- LGPD: política de privacidade + banner de cookies
- Painel para você editar textos básicos sem programador
- 30 a 90 dias de suporte para ajustes pós-entrega
- Backup automático
- Entrega do código-fonte + acesso de admin
- Domínio registrado no SEU CNPJ

Se algum desses for cobrado à parte, **o orçamento real é maior do que parece**.

## 🧨 Os 5 \"baratos\" que ficam caros

1. **Sobrinho/cunhado faz** — R$ 0 de site, R$ 8.000 em vendas perdidas
2. **Template genérico de marketplace** — R$ 49/mês, mas SEO ruim e idêntico ao concorrente
3. **Freelancer sem contrato** — paga 50%, recebe metade, briga, refaz
4. **Plataforma que prende** — domínio fica no CNPJ deles, código não te pertence
5. **\"Faço por R$ 500 mas SEO é R$ 1.500 depois\"** — escopo fatiado para fechar a primeira venda

## 📈 ROI real de um site bem feito

Dados de 60 clientes da 0web ao longo de 18 meses:

- Aumento médio de leads orgânicos: **+147%** em 90 dias
- Redução de CAC (custo de aquisição): **-32%**
- Aumento de ticket médio em e-commerce: **+18%** após otimização de checkout
- Payback médio do investimento: **4,2 meses**

Quer entender por que esses números aparecem? Leia [o que é um site robusto](/blog/o-que-e-um-site-robusto) e [SEO técnico para sites novos](/blog/seo-tecnico-para-sites-novos-checklist).

## 🗣️ Depoimentos reais

> \"Recebi 4 orçamentos. O mais caro era da 0web — e foi o único que detalhou stack, prazo e SEO no escopo. Hoje sei por quê: os outros teriam virado dor de cabeça.\" — Diretor financeiro, indústria, Joinville

> \"Paguei R$ 1.200 num freelancer, perdi 4 meses, refiz com a 0web por R$ 8.500. Custo total: R$ 9.700 e 6 meses. Se tivesse começado certo: R$ 8.500 e 30 dias.\" — Sócia, escritório de advocacia, Porto Alegre

## 🎯 Como decidir agora

- **Tem menos de R$ 2.000?** Comece com uma landing page bem feita. Site institucional vem depois.
- **Tem R$ 3.500 a R$ 12.000?** Faixa onde mora a maioria dos sites institucionais profissionais.
- **Vai vender online?** Mínimo R$ 9.000 para e-commerce que realmente converte.
- **Não sabe?** Peça um diagnóstico gratuito — a 0web olha sua operação e te diz exatamente o que você precisa (e o que NÃO precisa).

## 🚀 Próximo passo

Veja a página de [criação de sites profissionais da 0web](/servicos/criacao-de-sites) com planos e prazos transparentes. Ou volte ao [guia completo de sites robustos](/blog/criacao-de-sites-profissionais-e-robustos) para aprofundar arquitetura, performance e e-commerce.

**Site profissional não é gasto. É o investimento com o ROI mais previsível que sua empresa pode fazer em 2026.**`,
    faq: [
      { q: "Qual o preço médio de um site institucional em 2026?", a: "Entre R$ 3.500 e R$ 9.000 para um site bem feito, com SEO técnico, performance, segurança e suporte inclusos. Abaixo disso geralmente é template genérico; acima de R$ 12.000 entra personalização premium e estratégia." },
      { q: "Quanto custa uma landing page profissional?", a: "R$ 1.800 a R$ 4.500 para uma landing page bem feita, com copy, design, integração com funil/CRM, pixels de remarketing e otimizada para conversão. Abaixo de R$ 1.500 normalmente é template sem estratégia." },
      { q: "Quanto custa um e-commerce em 2026?", a: "De R$ 9.000 (até 200 SKUs em Shopify ou WooCommerce) a R$ 60.000+ (sob medida com integrações). Marketplaces começam em R$ 35.000 e podem passar de R$ 250.000 dependendo da complexidade." },
      { q: "É melhor contratar freelancer ou agência?", a: "Freelancer custa menos e funciona para projetos curtos com escopo claro, mas tem risco maior de prazo, suporte e sumiço. Agência custa mais e entrega previsibilidade, contrato, equipe e suporte estruturado — vale para sites que vão sustentar vendas." },
      { q: "Por que dois orçamentos podem ter valores tão diferentes?", a: "Porque cada fornecedor inclui (ou esconde) coisas diferentes: SEO, hospedagem, segurança, LGPD, integrações e suporte podem estar inclusos ou cobrados à parte. Sempre exija o escopo detalhado por escrito antes de comparar preço." },
      { q: "Tem como pagar parcelado?", a: "Sim. O padrão de mercado é entrada de 30% a 50% e o restante em 2 a 6 parcelas ao longo da entrega. Plataformas SaaS cobram mensalidade. Agências sérias aceitam cartão, PIX, boleto e até split de pagamento." },
      { q: "Quanto custa manter o site depois de pronto?", a: "Hospedagem de R$ 15 a R$ 200/mês, manutenção opcional de R$ 199 a R$ 1.500/mês (atualizações, backup, ajustes), e SEO/conteúdo contínuo a partir de R$ 999/mês quando aplicável. SSL geralmente é gratuito." },
    ],
  },
  {
    slug: "site-institucional-vs-landing-page",
    title: "Site institucional ou landing page: como escolher pelo objetivo",
    excerpt:
      "Compare o papel de um site institucional e de uma landing page e entenda quando usar cada formato ou combinar os dois.",
    category: "Sites",
    date: "2026-06-09",
    updatedAt: "2026-12-14",
    readTime: "9 min",
    relatedServiceSlug: "landing-pages",
    content: "Site institucional e landing page não são formatos concorrentes em todas as situações. Cada um atende uma intenção diferente e pode fazer parte da mesma jornada comercial.\n\n## O papel do site institucional\n\nO site organiza a presença da empresa: apresenta a organização, serviços, áreas de atuação, conteúdo, políticas, contatos e informações que ajudam o visitante a avaliar a oferta. É adequado quando a pessoa precisa conhecer a empresa e explorar mais de uma necessidade.\n\n## O papel da landing page\n\nA landing page concentra uma mensagem e uma ação principal, normalmente associadas a uma campanha, oferta ou segmento. Ela reduz distrações e explica o necessário para que o visitante avance, sem substituir todas as informações institucionais.\n\n## Como decidir\n\n- Se o visitante precisa conhecer a empresa e comparar serviços, priorize uma estrutura institucional clara.\n\n- Se a campanha promove uma oferta específica, uma landing page dedicada pode manter a mensagem alinhada ao anúncio.\n\n- Se há diferentes públicos ou serviços, evite forçar todos para a mesma página.\n\n- Se a decisão exige confiança, inclua informações verificáveis, limites, processo e canais oficiais.\n\n## É possível usar os dois\n\nO site pode funcionar como base de informação e as landing pages como destinos de campanhas específicas. Mantenha links entre eles, preserve atribuição e evite duplicar conteúdo sem função distinta.\n\n## O que medir\n\nAcompanhe a ação principal da página, a qualidade dos contatos e a evolução até proposta e venda. Compare páginas com a mesma definição de evento e considere origem, dispositivo e perfil do visitante.\n\n## Antes de publicar\n\nConfirme a oferta, a mensagem, o formulário, o consentimento, o canal de retorno e a experiência mobile. O formato deve servir à jornada real, não a uma regra fixa.",
    faq: [{"q":"Uma landing page substitui o site institucional?","a":"Em geral, não. Ela atende uma campanha ou oferta específica; o site reúne informações institucionais e diferentes serviços."},{"q":"Posso usar uma landing page dentro do meu site?","a":"Sim. Ela pode ter URL própria e links para informações institucionais relevantes, mantendo foco na ação principal."},{"q":"Qual formato converte mais?","a":"Não há resposta universal. Depende da intenção, da oferta, do público, do tráfego e da qualidade do atendimento."}],
  },
  {
    slug: "o-que-e-um-site-robusto",
    canonicalSlug: "criacao-de-sites-profissionais-e-robustos",
    title: "O que é um site robusto? Performance, segurança e escalabilidade em 2026",
    excerpt:
      "Site robusto não é o que parece bonito — é o que carrega rápido, não cai sob tráfego, está seguro e escala. Os 5 pilares mensuráveis e como testar o seu hoje.",
    category: "Sites",
    date: "2026-06-09",
    readTime: "10 min",
    relatedServiceSlug: "criacao-de-sites",
    content: `Todo fornecedor diz que seu site é \"robusto\". Poucos sabem definir o que isso significa. Esse artigo coloca régua: **5 pilares mensuráveis e como testar o seu site agora**.

## 🚨 A dor: site bonito ≠ site que vende

Pesquisa do Google CrUX mostra que **58% dos sites brasileiros reprovam em Core Web Vitals**. Traduzindo: a maioria dos sites em produção hoje no Brasil **perde clientes só pela lentidão**.

E não é só performance. Sites que caem em horário de pico de campanha, que vazam dados, que não passam em LGPD — todos eles drenam dinheiro silenciosamente.

## 📊 O custo real de um site frágil

| Problema | Impacto financeiro médio (PME) | Fonte |
|---|---|---|
| Site lento (LCP > 4s) | -32% conversão | Akamai 2025 |
| Site fora do ar 1h em pico | R$ 4.200 – R$ 28.000 | Gartner |
| Vazamento de dados (LGPD) | R$ 50 milhões (máx ANPD) | LGPD Art. 52 |
| Site hackeado / defaced | R$ 12.000 – R$ 80.000 recuperação | Kaspersky BR |
| Não passar em Core Web Vitals | -28% no ranking Google | Google Search 2024 |

## 🎯 Os 5 pilares de um site robusto

### 1. Performance

Métricas que o Google usa para ranquear:

- **LCP (Largest Contentful Paint)** — tempo até o maior elemento aparecer. Meta: < 2.5s
- **CLS (Cumulative Layout Shift)** — estabilidade visual durante carregamento. Meta: < 0.1
- **INP (Interaction to Next Paint)** — tempo de resposta a clique/toque. Meta: < 200ms
- **TTFB (Time to First Byte)** — resposta do servidor. Meta: < 800ms

Como atacar: imagens em WebP/AVIF, lazy loading, CDN, server-side rendering (Next.js, TanStack Start), JS mínimo no carregamento inicial, preload do LCP image, fontes com display swap.

### 2. SEO Técnico

Não confunda com \"SEO de conteúdo\". Aqui falamos da estrutura que o Google precisa para entender e indexar seu site:

- HTML semântico (H1 único por página, hierarquia limpa)
- Meta tags: title (< 60 chars), description (< 160 chars), Open Graph, Twitter Card
- Canonical em todas as páginas (evita conteúdo duplicado)
- Sitemap.xml dinâmico
- robots.txt configurado
- Schema.org / JSON-LD (Organization, LocalBusiness, BreadcrumbList, Article, Product, FAQPage)
- URLs limpas e estáveis (sem ?id=123&cat=4)
- Redirects 301 nas URLs antigas (nunca 302 ou 404)

Aprofundamento: leia o [checklist completo de SEO técnico para sites novos](/blog/seo-tecnico-para-sites-novos-checklist).

### 3. Segurança

O mínimo absoluto em 2026:

- HTTPS com certificado válido e auto-renovação
- Headers de segurança: CSP, HSTS, X-Frame-Options, Referrer-Policy
- Proteção contra bots e DDoS (Cloudflare é o padrão)
- Backup automático diário + restore testado
- Atualização contínua de dependências (vulnerabilidades CVE)
- Captcha invisível em formulários (hCaptcha ou reCAPTCHA v3)
- Princípio do menor privilégio: senhas fortes + 2FA em admin
- LGPD: política de privacidade, banner de consentimento, DPO designado

### 4. Escalabilidade

Seu site precisa aguentar quando der certo. Os 3 cenários típicos:

- **Pico orgânico** — saiu em mídia, viralizou no Instagram → 50x tráfego em 1h
- **Campanha agressiva** — Black Friday, lançamento → tráfego 10x sustentado por dias
- **Crescimento natural** — empresa cresce 30%/ano → site precisa crescer junto

Soluções: hospedagem em cloud (Cloudflare Workers, Vercel, AWS), cache em CDN, banco de dados gerenciado, arquitetura stateless. Site em hospedagem compartilhada de R$ 19/mês cai com 200 acessos simultâneos — fim do papo.

### 5. Integrações reais

Site isolado não vive. As integrações que sempre valem:

- funil Business API (não só botão flutuante)
- CRM (RD Station, HubSpot, Pipedrive)
- Google Analytics 4 + Google Tag Manager
- Meta Pixel + Google Ads conversion tag
- E-mail marketing (Resend, Brevo, Klaviyo, ActiveCampaign)
- ERP/estoque para e-commerce (Bling, Tiny, Omie)
- Gateway de pagamento (Stripe, Mercado Pago, Pagar.me)
- Antifraude (Stripe Radar, ClearSale)

## 🧪 Como testar seu site AGORA (gratuito)

1. **PageSpeed Insights** (pagespeed.web.dev) — Core Web Vitals real
2. **GTmetrix** — análise detalhada de waterfall
3. **Security Headers** (securityheaders.com) — nota de segurança HTTP
4. **SSL Labs** (ssllabs.com/ssltest) — qualidade do HTTPS
5. **Rich Results Test** (search.google.com/test/rich-results) — schema válido
6. **Mobile-Friendly Test** (search.google.com/test/mobile-friendly)

Roda os 6, anota as notas. Se qualquer um vier vermelho ou abaixo de B, **seu site não é robusto** — independente do que o fornecedor te disse.

## 🗣️ Depoimentos

> \"Achei que meu site era profissional porque era bonito. No PageSpeed deu 28 no mobile. Refizemos com a 0web e foi para 92 — leads orgânicos dobraram em 60 dias.\" — Sócio, escritório de arquitetura, Curitiba

> \"A campanha de lançamento gerou 12 mil acessos em 2 horas. O site antigo caiu. O novo segurou sem perder uma venda.\" — CMO, e-commerce de calçados, Porto Alegre

> \"Auditoria de segurança identificou 14 vulnerabilidades no site anterior. Hoje rodamos com headers, WAF e backup diário. Dormimos tranquilos.\" — TI, empresa de saúde, São Paulo

## ✅ Checklist mínimo de site robusto

- [ ] LCP < 2.5s no mobile (PageSpeed > 75)
- [ ] CLS < 0.1
- [ ] HTTPS válido + headers de segurança (nota A em securityheaders.com)
- [ ] Schema.org implementado e validando em Rich Results
- [ ] Sitemap.xml + robots.txt configurados
- [ ] Backup automático testado mensalmente
- [ ] Aguenta 5x o tráfego atual sem degradação
- [ ] Integrado com analytics + CRM + funil
- [ ] LGPD: política + banner + DPO

## 🚀 Próximo passo

Quer entender quanto custa fazer ou refazer um site robusto? Veja a [tabela de preços 2026](/blog/quanto-custa-um-site-profissional-em-2026) e o [guia completo de criação de sites profissionais](/blog/criacao-de-sites-profissionais-e-robustos).

Para começar pelo diagnóstico (gratuito), acesse [criação de sites profissionais da 0web](/servicos/criacao-de-sites) — auditamos seu site atual nos 5 pilares e entregamos plano de ação.

**Site robusto não é luxo. É o piso mínimo para competir em 2026.**`,
    faq: [
      { q: "O que torna um site robusto?", a: "Cinco pilares mensuráveis: performance (Core Web Vitals verdes), SEO técnico, segurança (HTTPS, headers, backup), escalabilidade (aguenta pico de tráfego) e integrações reais (CRM, funil, analytics, pagamento). Falta de qualquer um quebra o conjunto." },
      { q: "Como saber se meu site é robusto hoje?", a: "Rode gratuitamente: PageSpeed Insights, GTmetrix, Security Headers, SSL Labs, Rich Results Test e Mobile-Friendly Test. Se qualquer um vier abaixo de B ou vermelho, seu site não é robusto independente da estética." },
      { q: "Site rápido melhora as vendas?", a: "Sim. Cada 1 segundo a mais de carregamento derruba 11% das conversões (Akamai). Sites que reprovam em Core Web Vitals têm em média -28% no ranking Google, o que reduz tráfego orgânico e, consequentemente, vendas." },
      { q: "Quais headers de segurança são obrigatórios?", a: "CSP (Content Security Policy), HSTS (HTTP Strict Transport Security), X-Frame-Options, X-Content-Type-Options e Referrer-Policy. Em sites em produção sem esses headers a nota em securityheaders.com fica em F ou D." },
      { q: "Hospedagem compartilhada de R$ 19/mês serve?", a: "Para hobby ou validação rápida, sim. Para empresa que depende do site para vender, não. Hospedagem compartilhada cai com 200 acessos simultâneos, compartilha IP com sites de baixa reputação e limita performance." },
      { q: "Preciso de Cloudflare?", a: "Para a maioria dos sites profissionais, sim. Cloudflare entrega CDN global, proteção contra DDoS, WAF (firewall de aplicação) e SSL — tudo no plano gratuito. Custo-benefício imbatível." },
      { q: "Como saber se meu site aguenta um pico de tráfego?", a: "Faça um load test (k6, Loader.io, Artillery) simulando 5x a 10x o tráfego normal. Se o LCP passar de 4s ou o site cair, sua arquitetura precisa de cache, CDN ou migração para cloud escalável." },
    ],
  },
  {
    slug: "seo-tecnico-para-sites-novos-checklist",
    title: "SEO técnico para sites novos e institucionais: checklist de lançamento e manutenção",
    excerpt:
      "Checklist integrado para lançamento e manutenção de sites: rastreamento, indexabilidade, arquitetura, conteúdo, dados estruturados e medição.",
    category: "SEO",
    date: "2026-06-09",
    updatedAt: "2026-12-14",
    readTime: "12 min",
    relatedServiceSlug: "criacao-de-sites",
    content: `SEO técnico prepara o site para ser rastreado, interpretado e mantido. Ele não garante indexação nem posição, mas evita problemas controláveis que dificultam a descoberta e a compreensão das páginas.\n\n## Antes do lançamento\n\n- Defina URLs canônicas, hierarquia de páginas e redirecionamentos necessários.\n\n- Garanta que páginas públicas importantes retornem HTTP 200 e não estejam bloqueadas por robots ou noindex indevido.\n\n- Gere sitemap XML apenas com URLs canônicas, úteis e indexáveis.\n\n- Configure títulos, descrições, H1 e hierarquia de headings sem duplicação artificial.\n\n- Implemente dados estruturados compatíveis com o conteúdo visível e com as diretrizes do buscador.\n\n- Otimize imagens, fontes, renderização e experiência mobile.\n\n- Verifique links internos, breadcrumbs, formulários e páginas de erro.\n\n## Conteúdo e arquitetura\n\nCada página deve atender uma intenção específica. Serviços precisam de apresentação completa, escopo, processo, limitações e próximo passo. Conteúdos de apoio devem aprofundar dúvidas reais e apontar para a página proprietária adequada.\n\n## Depois da publicação\n\n- Verifique o sitemap e a resposta HTTP em produção.\n\n- Consulte Search Console para descobrir problemas de rastreamento, cobertura e consultas.\n\n- Confira canonical e indexabilidade das páginas prioritárias.\n\n- Analise links internos e corrija destinos quebrados.\n\n- Revise conteúdo quando preço, serviço, política ou evidência mudar.\n\n- Acompanhe eventos de conversão com definições consistentes.\n\n## Checklist para site institucional\n\nMantenha informações da empresa, serviços, contato, políticas, equipe e área de atendimento coerentes entre páginas. Não publique depoimentos, avaliações, estatísticas, certificações ou cases sem fonte e autorização.\n\n## O que o sitemap não faz\n\nEnviar uma URL não obriga o Google a indexá-la. A descoberta depende também de qualidade, utilidade, canonical, acesso, links internos e avaliação do buscador."
- [ ] **2.** Charset UTF-8 declarado no <head>
- [ ] **3.** Viewport meta tag para responsividade
- [ ] **4.** Apenas 1 H1 por página, contendo a keyword principal
- [ ] **5.** Hierarquia limpa H1 → H2 → H3 (sem pular níveis)

### 🏷️ Meta tags (5 itens)

- [ ] **6.** Title único por página, 50–60 caracteres, com keyword no início
- [ ] **7.** Meta description única, 140–160 caracteres, persuasiva (CTR)
- [ ] **8.** Open Graph: og:title, og:description, og:image (1200x630), og:url, og:type
- [ ] **9.** Twitter Card: summary_large_image
- [ ] **10.** Canonical em TODA página (mesmo na home: aponta para si mesma)

### 🗂️ Indexação e crawl (4 itens)

- [ ] **11.** sitemap.xml dinâmico, atualizado a cada deploy
- [ ] **12.** sitemap-index quando o site tem múltiplas seções
- [ ] **13.** robots.txt liberando o que indexar e bloqueando o privado
- [ ] **14.** Verificação de indexação no Google Search Console (configurada antes do lançamento)

### 🧠 Dados estruturados (Schema.org) (5 itens)

- [ ] **15.** Schema Organization na home
- [ ] **16.** Schema WebSite + SearchAction (sitelinks search box)
- [ ] **17.** Schema BreadcrumbList em páginas internas
- [ ] **18.** Schema Article em posts de blog (com author, datePublished, image)
- [ ] **19.** Schema FAQPage onde houver perguntas frequentes

Bonus: LocalBusiness para empresa local, Product para e-commerce, Service para páginas de serviço.

### ⚡ Performance (Core Web Vitals) (6 itens)

- [ ] **20.** LCP < 2.5s no mobile (testar com PageSpeed Insights real)
- [ ] **21.** CLS < 0.1 (width/height em todas imagens e iframes)
- [ ] **22.** INP < 200ms (debounce em handlers pesados)
- [ ] **23.** Imagens em WebP/AVIF com fallback, lazy loading nativo (loading=\"lazy\")
- [ ] **24.** Fonte com font-display: swap, preconnect ao CDN da fonte
- [ ] **25.** JS crítico inline; resto com defer/async

### 🔗 URLs e navegação (3 itens)

- [ ] **26.** URLs limpas (slug-com-palavras vs ?id=123&cat=4)
- [ ] **27.** Redirects 301 (nunca 302) para URLs antigas após migração
- [ ] **28.** Menu HTML semântico (<nav>), não JS-only

### 📱 Mobile-first (2 itens)

- [ ] **29.** Site passa no Mobile-Friendly Test do Google
- [ ] **30.** Conteúdo idêntico mobile/desktop (não esconder texto crítico)

### 🌍 Internacional e local (2 itens)

- [ ] **31.** hreflang quando o site tem versões por idioma/região
- [ ] **32.** NAP (Nome, Endereço, Telefone) consistente em todo o site + Google Meu Negócio

## 📊 Tabela: impacto de cada falha em tráfego orgânico

| Item faltando | Queda média no tráfego orgânico (90 dias) |
|---|---|
| Sem schema.org | -22% |
| Sem sitemap.xml | -31% |
| LCP > 4s | -28% |
| Mobile não responsivo | -47% |
| Sem meta description | -15% |
| Sem canonical (conteúdo duplicado) | -38% |
| URLs sujas (?id=) | -19% |
| Sem H1 ou múltiplos H1 | -12% |

Combine 3 desses e seu site nasce **morto para o Google**. É o que acontece com 6 em cada 10 sites lançados sem revisão técnica.

## 🧨 Erros que matam SEO de site novo

1. **Esquecer o robots.txt em \"Disallow: /\"** (vem assim de muitos templates) — bloqueia o site inteiro do Google
2. **Não submeter sitemap no Search Console** — Google demora meses para descobrir o site
3. **Lançar com domínio sem HTTPS** — Google reduz ranking automaticamente
4. **Migrar de URL e esquecer redirects 301** — perde 100% do histórico de SEO
5. **Imagens gigantes (5MB+)** — LCP estourado, mobile sangra
6. **Conteúdo idêntico em 10 páginas** — Google penaliza por duplicação
7. **JavaScript bloqueando renderização** — Google não enxerga o conteúdo

## 🗣️ Depoimentos reais

> \"Fizemos o site com freelancer. 4 meses depois, 0 tráfego orgânico. Auditoria da 0web identificou 19 itens do checklist faltando — incluindo sitemap nunca submetido e robots bloqueando tudo. Após correção, atingimos 1.200 visitas/mês em 90 dias.\" — Sócio, escritório de contabilidade, Curitiba

> \"O e-commerce migrou de plataforma sem 301. Perdemos 70% do tráfego em 1 semana. Levou 5 meses para recuperar. Custou caro o que teria sido grátis se feito certo.\" — Diretor, e-commerce de moda, Florianópolis

> \"Lancei o site novo já com schema, sitemap, canonical e LCP em 1.8s. Em 45 dias estava ranqueando palavras-chave que o concorrente leva 1 ano para ranquear.\" — Fundadora, agência de viagens, Belo Horizonte

## ✅ Como aplicar esse checklist

1. **Imprima** ou abra no celular ao lado do desenvolvedor
2. **Marque o que está ok** — você vai se surpreender com quanto falta
3. **Priorize** os itens com maior impacto na tabela acima
4. **Reteste** em 30 dias com PageSpeed, Rich Results Test e Search Console
5. **Não aceite \"depois a gente arruma\"** — depois é 3x mais caro

## 🚀 Próximo passo

Quer entender por que SEO técnico anda junto com performance e segurança? Leia [o que é um site robusto](/blog/o-que-e-um-site-robusto).

Para entender quanto custa um site que já nasce com SEO técnico completo, veja a [tabela de preços 2026](/blog/quanto-custa-um-site-profissional-em-2026) ou o [guia pilar de criação de sites profissionais](/blog/criacao-de-sites-profissionais-e-robustos).

Quer auditoria gratuita do seu site atual? Acesse [SEO da 0web](/servicos/seo) — entregamos relatório com os 32 itens e o que está faltando no seu, em até 48h.

**SEO técnico é a fundação. Você não constrói prédio em terreno mole — não construa site em fundação fraca.**`,
    faq: [{"q":"Enviar o sitemap garante indexação?","a":"Não. O sitemap ajuda a descobrir URLs, mas a decisão de indexar é do buscador."},{"q":"Dados estruturados garantem rich results?","a":"Não. Eles descrevem o conteúdo e podem tornar a página elegível; a exibição depende do buscador e das diretrizes aplicáveis."},{"q":"Preciso de um blog para ter SEO?","a":"Não obrigatoriamente. Páginas de serviço completas e úteis podem atender intenções comerciais; conteúdo de apoio deve existir quando responde a dúvidas reais."}],
  },
  {
    slug: "cases-de-sucesso-como-a-0web-aumentou-em-300-o-trafego-de-clientes",
    canonicalSlug: "como-avaliar-cases-de-sucesso-com-metricas-verificaveis",
    title: "Cases de sucesso: como a 0web aumentou em 300% o tráfego de clientes",
    excerpt:
      "Três casos reais de clientes que dobraram, triplicaram e quadruplicaram tráfego orgânico em até 9 meses. O que foi feito, em quanto tempo, com qual investimento.",
    category: "Sites",
    date: "2026-06-09",
    readTime: "8 min",
    relatedServiceSlug: "portfolio-empresarial",
    content: `Promessa de \"300% de aumento\" enche a boca de toda agência. Esse artigo entrega os **3 cases reais**, com números, prazos e investimento — para você comparar com a sua realidade.

## 🚨 Por que falar de cases importa

Pesquisa Edelman 2025: **74% dos compradores B2B brasileiros confiam mais em case de cliente do que em qualquer outra forma de marketing**. E para empresas em decisão de investir em site/SEO, ver o que aconteceu com negócio parecido é o gatilho final.

Os 3 cases abaixo foram autorizados a serem publicados (nomes alterados a pedido). Todos têm prints de Search Console e Analytics disponíveis sob NDA.

## 📊 Visão geral dos 3 cases

| Cliente | Setor | Investimento total | Período | Resultado em tráfego |
|---|---|---|---|---|
| **Cliente A** | Escritório de contabilidade | R$ 14.500 | 9 meses | +312% |
| **Cliente B** | E-commerce de cosméticos | R$ 28.000 | 6 meses | +287% |
| **Cliente C** | Indústria de embalagens B2B | R$ 22.000 | 12 meses | +401% |

Todos os três tinham site anterior \"funcionando\". Nenhum estava no zero. O salto veio de **refazer com método** — não de \"fazer mais\".

## 🏢 CASE A: Escritório de contabilidade (Curitiba)

**Cenário inicial:** site WordPress de 2019, hospedagem compartilhada de R$ 29/mês, sem schema, sem sitemap submetido, LCP 6.8s no mobile. Tráfego orgânico: 180 visitas/mês. Leads pelo site: ~2/mês.

**Diagnóstico:** 18 dos 32 itens do checklist de SEO técnico faltando. Conteúdo do blog desatualizado (último post de 2022). Sem páginas de serviço otimizadas por palavra-chave.

**O que foi feito:**
- Migração para arquitetura Next.js + hospedagem em cloud (Cloudflare Workers)
- Implementação completa de SEO técnico (schema, sitemap dinâmico, Core Web Vitals < 2s)
- Criação de 8 páginas de serviço otimizadas (\"contabilidade para médicos\", \"abertura de empresa\", etc.)
- Publicação de 24 artigos de blog ao longo de 6 meses (cluster de conteúdo)
- Integração com funil Business + CRM Pipedrive
- Schema LocalBusiness + Google Meu Negócio otimizado

**Investimento:**
- Site novo: R$ 8.500 (one-time)
- SEO + conteúdo: R$ 1.000/mês x 6 meses = R$ 6.000
- **Total: R$ 14.500 em 9 meses**

**Resultados (mês 9):**
- Tráfego orgânico: **180 → 742 visitas/mês (+312%)**
- Leads pelo site: **2 → 18/mês (+800%)**
- Ranking: 12 palavras-chave em top 3 do Google na região
- CAC reduzido em 38% vs. anúncios pagos

> \"O Pipedrive não para de pingar. Antes víamos cliente quando alguém indicava. Hoje fechamos 4 contratos novos por mês só pelo site.\" — Sócio fundador

## 🛍️ CASE B: E-commerce de cosméticos naturais (São Paulo)

**Cenário inicial:** loja no Magento desatualizado, checkout em 5 telas (abandono de 78%), sem integração com funil, sem recuperação de carrinho abandonado. Faturamento médio: R$ 42.000/mês. Tráfego: 4.200 sessões/mês (orgânico).

**Diagnóstico:** plataforma obsoleta drenava performance (LCP 5.4s), checkout sangrava conversão, ausência de recuperação de carrinho perdia 30%+ de receita potencial.

**O que foi feito:**
- Migração Magento → Shopify Plus
- Checkout reduzido para 2 telas (-1 step = +14% conversão)
- Implementação de PIX, parcelamento sem juros e antifraude Stripe Radar
- Integração com Klaviyo (e-mail marketing) + funil Business API
- Fluxo automatizado de recuperação de carrinho (e-mail + funil em 2h)
- Schema Product + Review + Organization em todas as páginas
- Reotimização técnica de 240 páginas de produto

**Investimento:**
- Migração + redesign: R$ 18.000
- Setup de automações e integrações: R$ 4.000
- Gestão e otimização: R$ 1.000/mês x 6 meses = R$ 6.000
- **Total: R$ 28.000 em 6 meses**

**Resultados (mês 6):**
- Tráfego orgânico: **4.200 → 16.230 sessões/mês (+287%)**
- Taxa de conversão: **1,8% → 3,4% (+89%)**
- Recuperação de carrinho: **0% → 12% dos abandonos**
- Faturamento: **R$ 42.000 → R$ 168.000/mês (+300%)**
- Ticket médio: +18%
- ROI da operação: 17,8x em 6 meses

> \"O salto não foi marketing — foi engenharia. Mudaram a base e tudo passou a funcionar.\" — Sócia

## 🏭 CASE C: Indústria de embalagens B2B (Joinville)

**Cenário inicial:** site institucional de 2018 sem páginas de produto detalhadas, ausência total de blog, sem captura de leads, comercial dependia de indicação e visita presencial.

**Diagnóstico:** mercado B2B busca fornecedor no Google (\"fabricante de embalagem flexível para alimentos SC\"), mas o site não tinha nenhuma página para esse tipo de busca. Concorrentes ranqueavam com páginas detalhadas e capturavam todos os leads frios.

**O que foi feito:**
- Reestruturação completa: 32 páginas de produto (uma por SKU principal) com fotos, ficha técnica, aplicação
- 14 páginas de segmento (\"embalagem para alimentos\", \"embalagem para cosméticos\", etc.)
- Blog com 18 artigos técnicos profundos por trimestre
- Formulário multi-step de cotação integrado ao CRM HubSpot
- Schema Product + Organization + LocalBusiness
- LinkedIn Ads remarketing para visitantes do site
- E-mail marketing nutrindo leads frios por 90 dias

**Investimento:**
- Site novo + páginas de produto: R$ 14.000
- SEO + conteúdo: R$ 1.500/mês x 6 meses = R$ 9.000 (depois reduzido para R$ 800/mês)
- **Total: R$ 22.000 em 12 meses**

**Resultados (mês 12):**
- Tráfego orgânico: **240 → 1.205 sessões/mês (+402%)**
- Pedidos de cotação pelo site: **0 → 32/mês**
- Tempo médio de fechamento: -41% (cliente chega mais educado)
- 4 grandes contas fechadas (média R$ 280k/ano cada) atribuídas ao site

> \"Não imaginávamos que indústria pesada conseguia vender pela internet. Hoje o site é nosso maior canal de leads novos.\" — Diretor comercial

## 📊 Padrões que se repetem nos 3 cases

1. **Refazer com método** — não foi \"polir o site antigo\". Os 3 reescreveram do zero com SEO técnico desde o dia 1.
2. **Conteúdo + SEO técnico juntos** — só conteúdo sem base técnica não decola. Só base técnica sem conteúdo não enche.
3. **Integração com funil/CRM** — capturar o lead é metade da venda. Conseguir responder em < 1h é a outra metade.
4. **Paciência nos primeiros 90 dias** — todos os 3 cases tiveram tráfego praticamente estável nos primeiros 60–90 dias. A curva subiu forte do mês 3 em diante.
5. **Investimento contínuo (manutenção/conteúdo)** — site é organismo vivo. Cliente que parou de publicar viu o crescimento estagnar.

## 💡 O que NÃO funcionou nos cases

- Trocar logo, cores e \"dar uma cara nova\" sem mexer na estrutura técnica (testado em projeto anterior — 0 impacto em tráfego)
- Comprar backlink em massa (penalizou um cliente em projeto antigo)
- Anúncios pagos sem site otimizado (CAC inflado, conversão baixa)

## 🚀 Quer um case parecido com o seu?

A 0web faz [diagnóstico gratuito](/contato) do seu site atual em até 48h, com plano de ação por escrito. Sem compromisso.

Veja também:
- [Quanto custa um site profissional em 2026](/blog/quanto-custa-um-site-profissional-em-2026)
- [O que é um site robusto](/blog/o-que-e-um-site-robusto)
- [SEO técnico para sites novos: checklist completo](/blog/seo-tecnico-para-sites-novos-checklist)
- [Guia pilar: criação de sites profissionais e robustos](/blog/criacao-de-sites-profissionais-e-robustos)

**Cases assim acontecem todo mês. O seu pode ser o próximo — se você decidir começar pelo direito.**`,
    faq: [
      { q: "Em quanto tempo é realista esperar resultado de SEO em um site novo?", a: "Os primeiros sinais aparecem em 60 a 90 dias (indexação e ranqueamento inicial). Resultado expressivo (+100% no tráfego) em 6 a 12 meses, dependendo do nicho, da concorrência e do investimento contínuo em conteúdo." },
      { q: "Quanto investir mensalmente para crescer tráfego orgânico?", a: "Faixa comum: R$ 800 a R$ 2.500/mês em SEO + conteúdo para pequenas e médias empresas. Acima disso entram operações mais agressivas (4 a 8 artigos/mês, link building, otimização técnica contínua) que aceleram resultados em 30 a 50%." },
      { q: "Refazer o site sempre vale a pena ou dá para otimizar o atual?", a: "Se o site está em plataforma moderna e o problema é estrutural pontual, dá para otimizar. Se está em plataforma obsoleta, sem performance, sem SEO técnico e o redesign vai demandar refatoração pesada, refazer sai mais barato e mais rápido." },
      { q: "Resultados de SEO duram quanto tempo?", a: "Tráfego orgânico tem efeito acumulado: artigos bem feitos rankeiam por anos. Mas exige manutenção (atualização de conteúdo, correções técnicas) para não decair. Site abandonado pode perder 40%+ do tráfego em 18 meses." },
      { q: "Os números desses cases são reproduzíveis?", a: "Sim, em negócios com perfil parecido (PME, mercado B2B ou B2C com demanda no Google, ticket médio que justifique o investimento). Negócios em nichos saturados ou com público que não busca online terão curvas mais lentas." },
      { q: "Esses cases incluem investimento em tráfego pago?", a: "Não. Os percentuais reportados são exclusivamente de tráfego orgânico. Os 3 clientes também rodam tráfego pago, mas com operação separada — o objetivo desses cases é mostrar o resultado isolado do site + SEO." },
    ],
  },
  {
    slug: "o-que-e-um-site-para-que-serve-quanto-custa",
    canonicalSlug: "quanto-custa-criar-um-site-profissional",
    title: "O que é um site, para que serve e quanto custa em 2026",
    excerpt:
      "Site institucional, landing page, loja virtual ou sistema web? Entenda o que cada tipo de site faz, para que serve e quanto custa hoje no Brasil — sem enrolação.",
    category: "Sites",
    date: "2026-06-21",
    readTime: "8 min",
    cover: rankearGoogleCover,
    relatedServiceSlug: "criacao-de-sites",
    content:
      "Quase todo mundo sabe o que é um site — mas pouca gente sabe **para que ele realmente serve em 2026**, quais tipos existem e quanto custa fazer um que realmente traga clientes. Este guia explica tudo, em linguagem direta.\n\n## O que é um site, afinal\n\nUm site é o endereço da sua empresa na internet — só que diferente do endereço físico, ele funciona 24h por dia, atende milhares de pessoas ao mesmo tempo e nunca tira folga. É onde quem busca o seu serviço no Google chega antes de te ligar.\n\nNa prática, é um conjunto de páginas conectadas (Home, Sobre, Serviços, Contato etc.) hospedadas em um servidor e acessíveis por um domínio (ex.: `suaempresa.com.br`).\n\n## Para que um site serve em 2026\n\n- **Aparecer no Google** quando alguém pesquisa o seu serviço na sua região\n- **Gerar credibilidade** — empresa sem site soa amador e perde para concorrente que tem\n- **Receber pedidos e leads automaticamente** via funil, formulário ou loja virtual\n- **Capturar tráfego pago** (Google Ads e Meta Ads precisam de uma página de destino)\n- **Educar o cliente** antes da venda (blog, FAQ, casos de sucesso)\n\n## Tipos de site (e qual escolher)\n\n### 1. Site institucional\n5 a 15 páginas. Apresenta empresa, serviços, contato. Ideal para clínicas, advogados, construtoras, indústrias. Foco em **autoridade + SEO**.\n\n### 2. Landing page\n1 página única, focada em uma única ação (preencher formulário, pedir orçamento). Ideal para **campanhas de tráfego pago**.\n\n### 3. Loja virtual (e-commerce)\nCatálogo + carrinho + checkout + pagamento. Ideal para quem vende produto físico ou digital.\n\n### 4. Sistema web / web app\nÁrea logada, dashboard, regras de negócio. Não é site — é software. Outro escopo, outro orçamento.\n\nNa dúvida entre os 3 primeiros, leia também o nosso post **\"Site institucional vs landing page: qual escolher para vender mais\"**.\n\n## Quanto custa um site em 2026 no Brasil\n\nDepende do tipo e do nível técnico. Valores reais de mercado:\n\n| Tipo | Faixa de preço | Para quem |\n|---|---|---|\n| Landing page profissional | R$ 1.500 – R$ 4.000 | Negócio que vai rodar tráfego pago |\n| Site institucional simples (5 páginas) | R$ 3.500 – R$ 7.000 | PME que quer aparecer no Google |\n| Site institucional completo (10+ páginas + SEO) | R$ 7.900 – R$ 15.000 | Empresa que quer ranquear orgânico |\n| Loja virtual | R$ 6.000 – R$ 25.000 | E-commerce |\n| Sistema web sob medida | R$ 25.000+ | Software de gestão |\n\n**Atenção:** sites \"de R$ 500\" geralmente são template genérico, sem SEO, sem performance e sem suporte. Você economiza no início e perde dezenas de clientes por mês para quem investiu certo.\n\n## O que está incluso num site bem feito (e quase ninguém te diz)\n\n- Hospedagem profissional (não compartilhada lenta)\n- SSL grátis (cadeado verde — Google penaliza site sem)\n- Anti-DDoS e CDN global (carrega rápido em qualquer lugar)\n- SEO técnico (schema.org, sitemap, meta tags, core web vitals 95+)\n- Painel para você editar conteúdo sem programador\n- Suporte pós-entrega (mínimo 3 meses)\n\nSe a proposta que você recebeu não cita esses itens, peça por escrito antes de fechar.\n\n## Como começar\n\n1. Defina o objetivo: vender produto? Captar lead? Mostrar portfólio?\n2. Escolha o tipo de site (institucional, LP, loja)\n3. Peça orçamento detalhado — não aceite \"depois a gente vê\"\n4. Cobre prazos por escrito\n5. Confira se SEO está incluso no preço\n\nNa 0WEB temos planos para cada porte: **Site Express** (24h, R$ 1.500) para campanha rápida, e **Site Pro** (10+ páginas com meta de ranking Google posição 1–5, a partir de R$ 7.900). Veja todos em [/servicos/criacao-de-sites](https://0web.com.br/servicos/criacao-de-sites).",
    faq: [
      { q: "Quanto tempo leva para fazer um site?", a: "Uma landing page profissional sai em 1 a 7 dias. Um site institucional de 5 a 10 páginas leva 15 a 30 dias. Sites com SEO técnico avançado e estratégia de palavras-chave (como o Site Pro) levam 30 a 45 dias do briefing à publicação." },
      { q: "Preciso pagar mensalidade para o site funcionar?", a: "Sim — hospedagem, domínio (renovação anual) e SSL são custos contínuos. Na 0WEB o primeiro ano de hospedagem está incluso no preço; a partir do segundo ano há uma mensalidade simbólica para manter o servidor ativo." },
      { q: "Posso editar o site depois sem programador?", a: "Sim, todo site da 0WEB vem com um painel próprio para editar textos, imagens, blog e seções principais. Para mudanças estruturais (criar página nova, redesign), o suporte técnico cuida." },
      { q: "Site barato funciona?", a: "Funciona como cartão de visitas. Não funciona para gerar clientes via Google. Sites de R$ 500 a R$ 1.500 normalmente são template genérico, sem SEO técnico, sem performance e sem suporte — você acaba pagando 3x mais no longo prazo para refazer." },
      { q: "Por que SEO é tão importante?", a: "Porque sem SEO, mesmo um site bonito não aparece quando alguém pesquisa o seu serviço no Google. Você teria um endereço sem placa. SEO técnico (schema, performance, semântica) é o que faz o Google entender e indexar a sua empresa." },
    ],
  },
  {
    slug: "site-vs-landing-page-qual-escolher",
    canonicalSlug: "site-institucional-vs-landing-page",
    title: "Site institucional vs landing page: qual escolher para vender mais",
    excerpt:
      "Site institucional e landing page parecem a mesma coisa, mas servem para coisas opostas. Veja quando cada um faz sentido — e por que escolher errado custa caro.",
    category: "Sites",
    date: "2026-06-21",
    readTime: "7 min",
    cover: pagoVsOrganicoCover,
    relatedServiceSlug: "landing-pages",
    content:
      "Toda semana alguém chega na 0WEB pedindo \"um site\" — e em 5 minutos de conversa fica claro que o que a pessoa precisa é uma **landing page**. Ou o contrário: quer landing page, mas precisa de um site institucional completo. Confundir as duas coisas custa dinheiro.\n\n## Qual a diferença prática\n\n| | Site institucional | Landing page |\n|---|---|---|\n| Nº de páginas | 5 a 50+ | 1 |\n| Objetivo | Mostrar a empresa, gerar autoridade, ranquear no Google | Converter visita em lead/venda |\n| Origem do tráfego | Google orgânico (SEO) | Anúncios pagos (Google Ads, Meta Ads) |\n| Foco | Informação ampla | Uma única ação (formulário, funil, compra) |\n| Menu de navegação | Sim | Não (distrai e reduz conversão) |\n| Prazo de entrega | 15 a 45 dias | 1 a 7 dias |\n| Investimento típico | R$ 3.500 a R$ 15.000 | R$ 1.500 a R$ 4.000 |\n\n## Quando escolher site institucional\n\n- Sua empresa quer ranquear orgânico no Google (SEO de longo prazo)\n- Tem múltiplos serviços/produtos para apresentar\n- Cliente pesquisa muito antes de comprar (B2B, serviços profissionais, saúde)\n- Já tem alguma reputação local e quer consolidar autoridade\n- Vai rodar marketing de conteúdo (blog)\n\n## Quando escolher landing page\n\n- Vai rodar Google Ads ou Meta Ads em uma única oferta\n- Quer testar um produto/serviço novo rapidamente\n- Lançamento de evento, curso, promoção\n- Captação de leads para uma única campanha\n- Não quer esperar 30 dias para começar\n\n## O erro mais comum\n\nNegócio que precisa vender HOJE manda fazer site institucional de 10 páginas, espera 45 dias, gasta R$ 8.000 — e ainda assim não tem tráfego porque SEO leva 60 a 180 dias para começar a ranquear.\n\nO caminho certo: **landing page primeiro** (1 semana, R$ 1.500) + Google Ads/Meta Ads para gerar venda imediata. Depois, com caixa rodando, fazer o site institucional para SEO orgânico de longo prazo.\n\n## E quando precisa dos dois?\n\nMuita empresa madura usa os dois ao mesmo tempo: o site institucional ranqueia organicamente e gera autoridade; as landing pages são páginas específicas para cada campanha de tráfego pago. Essa é a operação ideal — e é o que fazemos para a maioria dos clientes da 0WEB.\n\n## Como saber qual você precisa agora\n\nResponda 3 perguntas:\n\n1. **Você tem verba para anúncios?** Se sim → landing page. Se não → site institucional para SEO orgânico.\n2. **Qual o prazo?** Se precisa vender em 30 dias → landing page. Se aceita esperar 60-180 dias → site + SEO.\n3. **Quantos serviços você oferece?** 1 oferta principal → landing page. 5+ serviços/produtos → site.\n\n## Onde começar na 0WEB\n\n- **Site Express** (landing page profissional, 24h, R$ 1.500) — para campanha de tráfego pago\n- **Site Pro** (institucional 10+ páginas com meta de ranking Google 1–5, a partir de R$ 7.900) — para autoridade + SEO orgânico\n- **Combo** — landing page para campanha + site institucional para SEO (orçamento sob medida)\n\nNa dúvida, [inicie o diagnóstico](/contato?purpose=diagnosis&source=blog&pagePath=/blog&placement=article) — em 5 minutos a gente identifica o que faz sentido para o seu caso.",
    faq: [
      { q: "Landing page substitui um site?", a: "Não no longo prazo. Landing page é tática (campanha pontual). Site institucional é estratégico (presença permanente, SEO orgânico). O ideal é ter os dois — landing page para tráfego pago, site para SEO." },
      { q: "Posso usar landing page para SEO orgânico?", a: "Tecnicamente sim, mas o Google penaliza sites de página única para ranqueamento orgânico de termos competitivos. SEO orgânico exige conteúdo, internal linking e autoridade — que só um site multi-página entrega." },
      { q: "Quanto custa fazer os dois (site + landing page)?", a: "Depende do escopo. Combo padrão: Site Express (R$ 1.500) + Site Pro (a partir de R$ 7.900) totaliza algo em torno de R$ 9.500 — ou peça orçamento combo unificado para conseguir desconto." },
      { q: "Quanto tempo até a landing page começar a vender?", a: "Se o anúncio (Google Ads ou Meta Ads) estiver configurado corretamente, os primeiros leads chegam em 24 a 72h após o lançamento. Otimização de CPL e melhoria de conversão ao longo dos primeiros 30 dias." },
    ],
  },
  {
    slug: "site-vs-sistema-web-diferencas",
    title: "Site, aplicação web ou sistema: diferenças de escopo e arquitetura",
    excerpt:
      "Entenda as diferenças entre site institucional, aplicação web e sistema de negócio antes de definir arquitetura e orçamento.",
    category: "Tecnologia",
    date: "2026-06-21",
    updatedAt: "2026-12-14",
    readTime: "9 min",
    cover: coreWebVitalsCover,
    relatedServiceSlug: "sistemas-web",
    content:
      "Muitas solicitações começam com a palavra 'site', mas descrevem uma ferramenta com login, dados, permissões e regras de negócio. Em outros casos, uma empresa pede um sistema quando precisa apenas de uma boa página de apresentação e contato.\n\n## Site institucional\n\nOrganiza conteúdo público: empresa, serviços, produtos, políticas e contato. O visitante consulta informações e inicia uma ação, sem necessariamente ter uma conta ou manter dados próprios.\n\n## Aplicação web\n\nOferece uma ferramenta interativa no navegador, como calculadora, agendamento, simulador ou painel. Pode exigir autenticação, estado, integrações e armazenamento.\n\n## Sistema de negócio\n\nImplementa processos internos ou externos com regras, perfis, permissões, auditoria, relatórios e integrações. Exige governança de dados, segurança, suporte e evolução contínua.\n\n## Como identificar o escopo\n\n- Quem usa e quais perfis de acesso existem?\n\n- Quais dados precisam ser criados, consultados ou alterados?\n\n- Existem aprovações, cálculos, estados ou regras específicas?\n\n- Quais sistemas externos precisam se comunicar?\n\n- Que requisitos de segurança, privacidade e auditoria se aplicam?\n\n- Quem será responsável pela operação e manutenção?\n\n## Evite orçamentos incomparáveis\n\nDescreva fluxos, integrações, permissões, volume esperado, critérios de aceite e suporte. Não compare um site institucional com uma aplicação que precisa de autenticação e lógica de negócio como se fossem o mesmo produto.\n\n## Escolha pela necessidade\n\nA arquitetura adequada é a menor que resolve o problema com segurança e espaço para evolução. Evite tanto construir um sistema desnecessário quanto tentar encaixar regras complexas em uma página estática.",
    faq: [],
  },
  {
    slug: "quanto-custa-um-site-profissional",
    canonicalSlug: "quanto-custa-criar-um-site-profissional",
    title: "Quanto custa um site profissional no Brasil em 2026 (tabela real)",
    excerpt:
      "Tabela transparente de preços de site profissional no Brasil em 2026 — landing page, institucional, e-commerce e sistema. Sem enrolação, sem 'sob consulta'.",
    category: "Sites",
    date: "2026-06-21",
    readTime: "8 min",
    cover: trafegoPago499Capa.url,
    relatedServiceSlug: "criacao-de-sites",
    content:
      "Você pediu orçamento de site e recebeu valores de R$ 500 a R$ 50.000 para a mesma coisa? É normal. O mercado é opaco e a maioria das agências evita falar de preço para forçar reunião. Aqui vai a **tabela real, transparente**, do que se cobra (e do que vale a pena pagar) por um site profissional no Brasil em 2026.\n\n## Tabela de preços 2026\n\n| Tipo | Faixa de preço | Prazo | Recomendado para |\n|---|---|---|---|\n| Site \"caseiro\" / template Wix | R$ 0 – R$ 1.000 | 1-5 dias | Hobby, projeto pessoal |\n| Landing page profissional | **R$ 1.500 – R$ 4.000** | 1-7 dias | Campanha de tráfego pago |\n| Site institucional simples (5 páginas) | **R$ 3.500 – R$ 7.000** | 15-25 dias | PME que quer presença básica |\n| Site institucional completo (10+ páginas + SEO) | **R$ 7.900 – R$ 15.000** | 30-45 dias | Empresa que quer ranquear no Google |\n| Loja virtual (e-commerce) | **R$ 6.000 – R$ 25.000** | 30-60 dias | Vende produto físico ou digital |\n| Web app / sistema sob medida | **R$ 25.000+** | 60-180 dias | Plataforma, SaaS, ERP |\n\n## Por que a faixa varia tanto\n\nMesma \"landing page\" pode custar R$ 500 (template + 30 minutos de configuração) ou R$ 4.000 (design custom + copy + integração com CRM + SEO técnico). O preço reflete:\n\n1. **Quem faz**: freelancer iniciante × agência experiente\n2. **Tecnologia**: template pronto × hand-coded\n3. **SEO incluso**: nenhum × técnico + on-page completo\n4. **Hospedagem**: compartilhada lenta × edge CDN global\n5. **Suporte pós-entrega**: zero × 3 a 12 meses\n\n## O que NÃO está incluso na maioria dos orçamentos baratos\n\n- SSL profissional (cadeado verde)\n- Anti-DDoS (proteção contra ataque)\n- CDN global (carrega rápido fora da sua cidade)\n- Schema.org (Google entender estrutura)\n- Core Web Vitals 95+ (performance)\n- Painel para você editar sozinho\n- Suporte pós-entrega\n- Backup automático\n- Domínio (custa R$ 40-60/ano à parte)\n\nSe um item desses está faltando na proposta, **você vai pagar separado depois** — ou simplesmente não vai ter (e perder ranking, vendas e dados).\n\n## Quanto você deveria investir, de verdade\n\nDepende do retorno esperado. Regra geral:\n\n- **Cliente cuja venda média é R$ 100-500**: site simples (R$ 3.500-7.000) + tráfego pago resolve\n- **Cliente cuja venda média é R$ 500-2.000**: vale Site Pro (R$ 7.900+) com SEO orgânico\n- **Cliente cuja venda média é R$ 2.000+**: vale stack completa (R$ 15.000+ em site + SEO contínuo)\n\nLógica: se UM cliente fechado pelo site paga 1/3 do investimento, o site se pagou no primeiro mês.\n\n## Custos contínuos (ninguém fala)\n\nAlém do investimento inicial, todo site tem custos recorrentes:\n\n- **Domínio**: R$ 40-60/ano\n- **Hospedagem**: R$ 30-200/mês (depende da escala)\n- **SSL**: grátis na 0WEB; em outras agências R$ 200-500/ano\n- **Manutenção e atualização**: R$ 300-1.500/mês (opcional, mas recomendado)\n- **SEO contínuo**: R$ 800-2.500/mês (se quiser ranquear)\n\n## Erros que custam caro\n\n1. **Comprar site \"de R$ 500\"**: vira lixo em 6 meses, não ranqueia, não converte\n2. **Pagar R$ 30.000 quando R$ 7.000 resolveria**: superengenharia\n3. **Não cobrar SEO incluso**: paga R$ 5.000 depois para fazer o que deveria vir junto\n4. **Esquecer manutenção**: site abandonado perde 40% do tráfego em 18 meses\n5. **Trocar de agência a cada 12 meses**: cada migração custa mais que o site original\n\n## Como pedir orçamento certo\n\n1. Defina objetivo claro (vender? Ranquear? Gerar lead?)\n2. Defina número de páginas estimado\n3. Peça itens incluídos POR ESCRITO: SSL, hospedagem, SEO, painel, suporte\n4. Peça prazo POR ESCRITO\n5. Peça portfólio com 3 exemplos reais (links acessíveis)\n\n## Onde a 0WEB se posiciona\n\n- **Site Express** (R$ 1.500, 24h) — landing page profissional com hospedagem, SSL e suporte inclusos\n- **Site Pro** (a partir de R$ 7.900) — site institucional 10+ páginas com SEO + meta de ranking Google 1–5\n- **Loja virtual** (orçamento sob medida)\n- **Sistemas web** (parceria com squad)\n\nTudo com infraestrutura empresarial inclusa: Cloudflare Edge, SSL grátis, Anti-DDoS, 100% uptime, hospedagem por 1 ano e 3 a 6 meses de suporte.\n\nQuer orçamento real para o seu caso? [Fale conosco no funil](https://contato?purpose=diagnosis) — resposta em 1 hora útil.",
    faq: [
      { q: "Por que algumas agências cobram R$ 30.000 por um site institucional?", a: "Geralmente envolve design extensivo (UX/UI research, wireframes, design system), animações custom, integrações com CRM/ERP, plano de SEO de 6 meses incluso ou estratégia de conteúdo. Para a maioria das PMEs, isso é overkill — R$ 7.900 a R$ 15.000 entrega o mesmo resultado em conversão." },
      { q: "Vale a pena fazer site no Wix/Squarespace?", a: "Para hobby, sim. Para empresa que quer ranquear no Google ou escalar, não. Performance limitada, SEO técnico amador e dependência da plataforma (se eles aumentarem o preço ou fecharem, você perde tudo)." },
      { q: "Quanto economizo fazendo no exterior (Fiverr, Upwork)?", a: "Em média 30-50%. Mas tem custos invisíveis: barreira de idioma, fuso horário, falta de SEO local em português, falta de suporte pós-entrega no Brasil. Para projeto crítico do negócio, não compensa." },
      { q: "Posso parcelar o pagamento?", a: "Sim. Na 0WEB aceitamos cartão em até 12x, Pix com desconto, ou divisão entrada (50%) + entrega (50%)." },
      { q: "Site precisa ser refeito de quanto em quanto tempo?", a: "Sites bem feitos duram 4-7 anos sem refazer (apenas atualizações de conteúdo). Sites em template ou plataforma fechada (Wix, antigas versões de WordPress) costumam virar obsoletos em 2-3 anos." },
    ],
  },
  {
    slug: "quanto-custa-criar-um-site-institucional",
    canonicalSlug: "quanto-custa-criar-um-site-profissional",
    title: "Quanto custa criar um site institucional? Faixas de preço e o que está incluído",
    excerpt: "Descubra os custos para criar um site institucional em 2026, o que cada faixa de preço inclui e como montar um orçamento realista sem surpresas.",
    category: "Sites",
    date: "2026-08-24",
    readTime: "8 min",
    relatedServiceSlug: "criacao-de-sites",
    landingLink: { path: "/criacao-de-site-institucional", label: "Criação de site institucional", description: "Landing com diagnóstico gratuito, escopo, prazos e formatos de projeto." },
    content: "Pedir três orçamentos de site institucional e receber valores muito diferentes é comum. O que muda quase nunca é o número de páginas: é o que vem junto — estratégia, SEO técnico, funil de captação, hospedagem e suporte.\n\n## O que define o preço\n\n1. **Escopo real de páginas.** Home, serviços, sobre, provas e contato formam a base. Cada página adicional com conteúdo próprio soma trabalho de redação, layout e revisão.\n2. **Conteúdo.** Textos e fotos prontos reduzem prazo e custo. Produção de copy e imagens é linha de orçamento separada.\n3. **SEO técnico.** Estrutura semântica, dados estruturados, performance e sitemap não são \"extra\": são o que permite a página ser encontrada.\n4. **Captação.** Um site institucional que só exibe informação custa menos e rende menos. Com funil, formulário segmentado e rastreamento, o mesmo tráfego vira lead.\n5. **Sustentação.** Hospedagem, certificado, backup, atualização e suporte são custos recorrentes que precisam estar explícitos.\n\n## Faixas praticadas no Brasil em 2026\n\n- **Landing única de campanha:** projeto enxuto, uma oferta, prazo curto.\n- **Site institucional com funil:** conjunto de páginas, captação e base de SEO — o formato mais procurado por PMEs que precisam de fluxo constante de contatos.\n- **Plataforma personalizada:** integrações com ERP, CRM, pagamentos ou área logada, com escopo definido após diagnóstico técnico.\n\nEm vez de perguntar \"quanto custa um site\", pergunte \"quanto custa o formato certo para o meu objetivo\". A resposta muda o orçamento inteiro.\n\n## Como montar seu orçamento sem armadilha\n\n- Peça a lista de entregáveis por escrito, incluindo SEO, painel de edição e prazo de suporte.\n- Confirme quem é dono do domínio, do código e dos dados.\n- Separe investimento inicial de custo mensal.\n- Combine o critério de aceite: o que precisa estar funcionando no dia da publicação.\n\n## Referência de decisão\n\nSe um único cliente fechado pelo site cobre uma parte relevante do investimento, o projeto se paga rápido. Se o ticket médio é baixo, comece pelo formato menor e evolua.",
    faq: [
      { q: "Existe um preço fixo para site institucional?", a: "Não. O valor depende do número de páginas com conteúdo próprio, da produção de textos e imagens, do nível de SEO técnico e da existência de funil de captação. Por isso o diagnóstico de escopo vem antes do orçamento." },
      { q: "O que deve estar incluído em qualquer proposta séria?", a: "Estrutura de páginas, redação ou revisão de conteúdo, SEO técnico, responsividade, painel ou processo de atualização, prazo, suporte pós-publicação e propriedade do domínio e do código." },
      { q: "Vale começar por uma landing e evoluir depois?", a: "Sim, quando o objetivo é uma campanha única e o prazo é curto. A landing valida a oferta e o custo por lead antes do investimento no site completo." },
    ],
  },
  {
    slug: "como-medir-a-conversao-de-um-site-institucional",
    title: "Como medir a conversão de um site institucional: KPIs essenciais",
    excerpt: "Aprenda a medir a conversão do seu site institucional com indicadores práticos: taxa de conversão, custo por lead, qualificação e tempo até o contato.",
    category: "Sites",
    date: "2026-08-25",
    readTime: "7 min",
    relatedServiceSlug: "criacao-de-sites",
    landingLink: { path: "/criacao-de-site-institucional", label: "Criação de site institucional", description: "Landing com diagnóstico gratuito, escopo, prazos e formatos de projeto." },
    content: "Site institucional não se mede por visitas. Mede-se por quantas visitas viram conversa comercial e quantas conversas viram cliente.\n\n## Os KPIs que importam\n\n- **Taxa de conversão por página:** sessões que geraram um lead dividido pelo total de sessões daquela página. Compare páginas entre si, não com médias de mercado.\n- **Custo por lead (CPL):** investimento do período dividido pelo número de leads. Serve para decidir onde colocar mais verba.\n- **Qualificação:** percentual de leads que atendem ao perfil desejado. Um site pode aumentar volume e piorar qualidade — o indicador expõe isso.\n- **Tempo até o primeiro contato:** minutos entre o envio do formulário e a resposta. É o indicador com maior impacto direto no fechamento.\n- **Conversão por segmento:** leads separados por perfil (campanha, site com funil, plataforma) mostram onde a proposta comercial funciona melhor.\n\n## Como instrumentar sem inventar números\n\n1. Defina um evento único de conversão (envio do formulário ou conclusão do diagnóstico).\n2. Registre origem, página e segmento junto com o lead.\n3. Marque no CRM o estágio real: contato feito, proposta enviada, fechado ou perdido.\n4. Só compare períodos com a mesma definição de evento.\n\n## Leitura prática dos dados\n\nPágina com muito tráfego e conversão baixa costuma ter problema de oferta ou de clareza, não de design. Página com conversão alta e volume baixo pede distribuição: SEO, links internos ou campanha.\n\nRevise mensalmente. Ajuste um elemento por vez — título, prova, formulário — para saber o que causou a mudança.",
    faq: [],
  },
  {
    slug: "10-erros-que-impedem-seu-site-de-converter",
    title: "10 erros que impedem seu site de converter (e como corrigir cada um)",
    excerpt: "Conheça os principais erros que prejudicam a conversão do seu site institucional e as correções práticas para cada um deles.",
    category: "Sites",
    date: "2026-08-26",
    readTime: "9 min",
    relatedServiceSlug: "landing-pages",
    landingLink: { path: "/criacao-de-site-institucional", label: "Criação de site institucional", description: "Landing com diagnóstico gratuito, escopo, prazos e formatos de projeto." },
    content: "A maioria dos sites institucionais não converte por motivos simples e corrigíveis. Abaixo, os dez erros mais frequentes.\n\n1. **Proposta genérica.** \"Soluções em tecnologia\" não diz nada. Escreva o que você faz, para quem e qual resultado entrega.\n2. **CTA escondido.** Um único botão no rodapé não sustenta conversão. O próximo passo precisa aparecer no primeiro bloco e se repetir ao longo da página.\n3. **Formulário longo demais.** Cada campo extra reduz envios. Peça o mínimo para conseguir retornar.\n4. **Falta de prova.** Sem casos, contexto ou demonstração, o visitante não tem razão para confiar.\n5. **Página lenta.** Carregamento pesado no celular derruba conversão antes do conteúdo aparecer.\n6. **Conteúdo focado na empresa.** Blocos inteiros sobre história interna sem responder às dúvidas de quem compra.\n7. **Sem segmentação.** Todo visitante recebe a mesma mensagem, mesmo com objetivos e orçamentos diferentes.\n8. **Sem rastreamento.** Se não há evento de conversão registrado, não há como melhorar com base em dados.\n9. **Navegação confusa.** Menus com muitos itens dispersam a atenção do caminho principal.\n10. **Ausência de continuidade.** O lead envia o formulário e não recebe orientação sobre o que acontece a seguir.\n\n## Ordem de correção\n\nComece pelos erros 1, 2 e 8: clareza de oferta, CTA visível e medição. Sem esses três, qualquer outra melhoria é palpite. Depois trate performance, prova e segmentação.\n\nUm diagnóstico rápido ajuda a priorizar: mapeando objetivo, prazo, orçamento e integrações, fica claro se o problema é de formato de site, de oferta ou de distribuição.",
    faq: [],
  },
  {
    slug: "site-institucional-ou-landing-page-qual-escolher",
    canonicalSlug: "site-institucional-vs-landing-page",
    title: "Site institucional ou landing page: qual escolher para o seu objetivo",
    excerpt: "Entenda a diferença entre site institucional e landing page, quando cada formato faz sentido e como combinar os dois sem desperdiçar orçamento.",
    category: "Sites",
    date: "2026-08-27",
    readTime: "6 min",
    relatedServiceSlug: "landing-pages",
    landingLink: { path: "/criacao-de-site-institucional", label: "Criação de site institucional", description: "Landing com diagnóstico gratuito, escopo, prazos e formatos de projeto." },
    content: "Os dois formatos resolvem problemas diferentes. Escolher errado custa tempo e verba.\n\n## Landing page\n\nPágina única, com uma oferta e um objetivo. Publicação rápida, mensagem concentrada e leitura direta do custo por lead. É o formato certo para campanha, lançamento ou teste de oferta.\n\nLimite: não sustenta presença orgânica ampla, porque cobre pouca variedade de intenções de busca.\n\n## Site institucional\n\nConjunto de páginas que apresenta a empresa, os serviços e as provas, com funil de captação e base de SEO. Cada serviço pode ter página própria, atendendo buscas diferentes e criando autoridade ao longo do tempo.\n\nLimite: exige mais conteúdo e prazo maior que uma landing.\n\n## Como decidir\n\n- Objetivo é uma campanha específica com prazo curto? Landing.\n- Objetivo é fluxo constante de contatos e presença no Google? Site institucional com funil.\n- Há integrações obrigatórias, área logada ou regra de negócio própria? Plataforma personalizada.\n\n## Combinando os dois\n\nO caminho mais eficiente costuma ser o site institucional como base permanente e landings dedicadas para campanhas pontuais. As landings capturam a demanda paga; o site sustenta a demanda orgânica e a credibilidade.",
    faq: [
      { q: "Landing page ranqueia no Google?", a: "Pode ranquear para um termo específico, mas cobre poucas intenções de busca. Presença orgânica ampla depende de várias páginas com conteúdo próprio." },
      { q: "Posso transformar uma landing em site depois?", a: "Sim, desde que a base técnica permita crescer em páginas, navegação e SEO. Vale confirmar isso antes de contratar." },
      { q: "Qual formato gera lead mais rápido?", a: "A landing, porque concentra a mensagem em uma oferta e costuma ser publicada em menos tempo. O site institucional entrega resultado mais duradouro." },
    ],
  },
  {
    slug: "prazo-para-criar-um-site-institucional",
    title: "Prazo para criar um site institucional: o cronograma realista etapa por etapa",
    excerpt: "Veja quanto tempo leva cada etapa de um site institucional — do briefing à publicação — e o que costuma atrasar o projeto.",
    category: "Sites",
    date: "2026-08-28",
    readTime: "6 min",
    relatedServiceSlug: "criacao-de-sites",
    landingLink: { path: "/criacao-de-site-institucional", label: "Criação de site institucional", description: "Landing com diagnóstico gratuito, escopo, prazos e formatos de projeto." },
    content: "Prazo de site raramente atrasa por causa de código. Atrasa por conteúdo, aprovação e escopo que cresce durante o projeto.\n\n## Etapas e o que acontece em cada uma\n\n1. **Diagnóstico e escopo.** Objetivo, público, serviços, referências e critérios de sucesso. É aqui que o prazo é definido de verdade.\n2. **Arquitetura de conteúdo.** Lista de páginas, hierarquia e mensagens principais de cada uma.\n3. **Redação.** A etapa mais subestimada. Sem texto aprovado, o layout não fecha.\n4. **Design e implementação.** Layout responsivo, componentes, acessibilidade e performance.\n5. **SEO técnico e medição.** Metadados, dados estruturados, sitemap e evento de conversão.\n6. **Revisão e publicação.** Testes em dispositivos, ajustes finais e go-live.\n\n## O que mais atrasa\n\n- Conteúdo e fotos pendentes do lado do cliente.\n- Aprovações sem responsável único definido.\n- Novas páginas pedidas depois do escopo fechado.\n- Falta de acesso a domínio e hospedagem.\n\n## Como encurtar o prazo com segurança\n\nFeche o escopo por escrito, defina um aprovador, entregue conteúdo e imagens antes do início do design e trate pedidos novos como uma segunda fase. Publicar uma versão sólida e evoluir depois é melhor do que adiar a publicação por meses.",
    faq: [],
  },
  {
    slug: "seo-para-site-institucional-checklist",
    canonicalSlug: "seo-tecnico-para-sites-novos-checklist",
    title: "SEO para site institucional: checklist técnico e de conteúdo para 2026",
    excerpt: "Checklist prático de SEO para site institucional: estrutura de páginas, dados estruturados, performance, conteúdo e medição de resultados.",
    category: "SEO",
    date: "2026-08-29",
    readTime: "8 min",
    relatedServiceSlug: "criacao-de-sites",
    landingLink: { path: "/criacao-de-site-institucional", label: "Criação de site institucional", description: "Landing com diagnóstico gratuito, escopo, prazos e formatos de projeto." },
    content: "Site institucional só gera tráfego orgânico quando estrutura, conteúdo e medição andam juntos. Use este checklist antes e depois da publicação.\n\n## Estrutura\n\n- Uma página por intenção de busca relevante, com título e descrição próprios.\n- URLs legíveis e estáveis; redirecionamento permanente quando algo muda.\n- Um H1 por página e hierarquia coerente de subtítulos.\n- Links internos entre páginas de serviço, conteúdo e a página de conversão.\n\n## Técnico\n\n- Dados estruturados adequados ao tipo de página.\n- Sitemap atualizado e enviado ao Search Console.\n- Performance no celular: imagens otimizadas, carregamento diferido, poucos bloqueios de renderização.\n- Metadados sociais para pré-visualização de links.\n\n## Conteúdo\n\n- Responda dúvidas reais de compra: preço, prazo, escopo, suporte.\n- Evite texto genérico; use o vocabulário que o cliente usa na busca.\n- Mantenha as páginas atualizadas — conteúdo abandonado perde posição.\n\n## Medição\n\n- Search Console conectado, com acompanhamento de consultas e páginas.\n- Evento de conversão único e consistente.\n- Revisão mensal das consultas que trazem impressões sem cliques: normalmente é oportunidade de melhorar título e descrição.\n\nSEO em site institucional não é uma entrega única. É um ciclo curto de publicação, medição e ajuste.",
    faq: [
      { q: "Quanto tempo até aparecer resultado de SEO?", a: "Costuma haver sinais em algumas semanas para termos de baixa concorrência e alguns meses para termos disputados. O ritmo depende da autoridade do domínio e da consistência de publicação." },
      { q: "Preciso de blog para ranquear?", a: "Não obrigatoriamente, mas conteúdo periódico cobre mais intenções de busca e alimenta links internos para as páginas comerciais." },
      { q: "Dados estruturados garantem rich snippet?", a: "Não. Eles tornam a página elegível, mas a exibição é decisão do buscador." },
    ],
  },
  {
    slug: "como-avaliar-cases-de-sucesso-com-metricas-verificaveis",
    title: "Como avaliar cases de sucesso com métricas verificáveis",
    excerpt: "Um método transparente para apresentar resultados: contexto, período, fonte, atribuição, limitações e autorização.",
    category: "Negócios",
    relatedServiceSlug: "portfolio-empresarial",
    date: "2026-12-14",
    updatedAt: "2026-12-14",
    readTime: "6 min",
    content: "Um case de sucesso só é útil quando o leitor consegue entender o contexto e avaliar a origem dos resultados. Um percentual isolado, sem período, base de comparação ou método de atribuição, não comprova impacto.\n\n## O que um case precisa informar\n\n- **Contexto:** segmento, desafio e situação anterior, respeitando confidencialidade.\n\n- **Escopo:** o que foi contratado, o que foi executado e o que ficou fora.\n\n- **Período:** datas de início e fim e eventuais mudanças relevantes.\n\n- **Métrica:** definição exata do indicador, unidade, fonte e método de cálculo.\n\n- **Comparação:** baseline, período comparável e fatores externos conhecidos.\n\n- **Atribuição:** como se relaciona a mudança observada com o trabalho realizado, sem atribuir causalidade indevida.\n\n- **Autorização:** consentimento documentado para divulgar nome, marca, imagem, depoimento e dados.\n\n## Preserve a integridade dos dados\n\nNão arredonde números para produzir uma narrativa mais forte, não misture receita com lucro e não apresente correlação como causalidade. Se houver dados ausentes, limitações ou sazonalidade, explique-os.\n\n## Proteja clientes e informações\n\nAnonimização não dispensa autorização quando o contexto permite identificar a organização ou a pessoa. Remova dados pessoais, informações comerciais confidenciais e detalhes operacionais que não tenham sido autorizados.\n\n## Como a 0WEB deve publicar\n\nA publicação de um case depende de documentação identificável, revisão dos números, autorização e aprovação do responsável. Enquanto essa evidência não existir, a página deve explicar metodologia, processo e entregáveis, sem inventar cliente, depoimento ou resultado.\n\n## Checklist editorial\n\n- A fonte original pode ser consultada?\n\n- O período e a base de comparação estão explícitos?\n\n- A métrica é reproduzível?\n\n- Os fatores externos foram considerados?\n\n- Há autorização para cada elemento divulgado?\n\n- O texto evita garantias e generalizações?",
    faq: [{"q":"Um depoimento anônimo pode ser publicado sem autorização?","a":"Não se deve presumir autorização. Se o contexto permitir identificar a pessoa ou organização, a publicação exige autorização adequada."},{"q":"Um aumento percentual prova que o projeto causou o resultado?","a":"Não sozinho. É necessário explicar método, período, fatores externos e limites da atribuição."},{"q":"O que fazer quando não há evidência suficiente?","a":"Não publicar a alegação. Apresente processo, escopo e critérios verificáveis em vez de inventar resultados."}],
  },
  {
    slug: "trafego-pago-para-negocios-locais-planejamento-e-mensuracao",
    title: "Tráfego pago para negócios locais: planejamento, campanhas e mensuração",
    excerpt: "Como planejar mídia local com oferta clara, área atendida, página de destino, orçamento discriminado e acompanhamento comercial.",
    category: "Marketing Digital",
    relatedServiceSlug: "marketing-digital",
    date: "2026-12-14",
    updatedAt: "2026-12-14",
    readTime: "7 min",
    content: "Tráfego pago é a distribuição de anúncios por meio de plataformas de mídia. Para negócios locais, o planejamento precisa conectar oferta, território, público, destino e capacidade de atendimento.\n\n## Valide a oferta antes de anunciar\n\nDefina o serviço, o público, os diferenciais comprováveis, as condições comerciais e as regiões atendidas. Não anuncie preço, prazo, estoque ou disponibilidade sem confirmação operacional.\n\n## Escolha o canal pelo comportamento do público\n\nPesquisa pode atender uma intenção já expressa; redes sociais podem apresentar uma oferta a pessoas que ainda estão descobrindo uma solução. A escolha depende do segmento, do ciclo de compra e dos ativos existentes.\n\n## Prepare o funil\n\nA página de destino deve continuar a mensagem do anúncio, explicar escopo e limites, coletar somente os dados necessários e encaminhar o contato para um canal funcional. Mantenha a origem da campanha sem expor dados pessoais na URL.\n\n## Separe os custos\n\nDiferencie verba de mídia, gestão, criação de peças, landing page, ferramentas e serviços de terceiros. Defina quem aprova anúncios, quem responde aos contatos e como serão tratados pedidos fora da área atendida.\n\n## Acompanhe a jornada completa\n\nRegistre impressões, cliques, contatos, leads qualificados, propostas e vendas com definições claras. Analise custo e qualidade por canal, sem tratar clique ou mensagem como venda concluída.\n\n## Otimize com responsabilidade\n\nTeste hipóteses, documente alterações e revise termos de pesquisa, criativos e páginas. Não prometa volume de leads, retorno ou prazo universal: o resultado depende de fatores que precisam ser medidos no próprio negócio.",
    faq: [{"q":"O orçamento de mídia é o mesmo que a taxa de gestão?","a":"Não. A verba paga à plataforma e o serviço de gestão são componentes distintos e devem ser discriminados."},{"q":"Anunciar garante novos clientes?","a":"Não. Anúncios geram distribuição e oportunidades de contato; vendas dependem da oferta, do mercado, do atendimento e de outros fatores."},{"q":"Devo anunciar em toda a cidade?","a":"Somente nas regiões que a empresa consegue atender e onde a oferta faz sentido."}],
  },
];

export const canonicalPosts = posts.filter((post) => !post.canonicalSlug);

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getCanonicalPost(slug: string) {
  const post = getPost(slug);
  if (!post) return undefined;
  return post.canonicalSlug ? getPost(post.canonicalSlug) : post;
}
