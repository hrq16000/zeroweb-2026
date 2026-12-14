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
    title: "Conteúdo consolidado em guia canônico",
    excerpt:
      "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "Marketing Digital",
    relatedServiceSlug: "marketing-digital",
    date: "2026-06-05",
    updatedAt: "2026-12-14",
    readTime: "8 min",
    cover: trafegoPago499Capa.url,
    content:
      "",
    faq: [],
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
    title: "Conteúdo consolidado em guia canônico",
    excerpt:
      "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "Sites",
    date: "2026-06-09",
    updatedAt: "2026-12-14",
    readTime: "11 min",
    relatedServiceSlug: "criacao-de-sites",
    content: "",
    faq: [],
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
    title: "Conteúdo consolidado em guia canônico",
    excerpt:
      "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "Sites",
    date: "2026-06-09",
    updatedAt: "2026-12-14",
    readTime: "10 min",
    relatedServiceSlug: "criacao-de-sites",
    content: "",
    faq: [],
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
    content: "SEO técnico prepara o site para ser rastreado, interpretado e mantido. Ele não garante indexação nem posição, mas evita problemas controláveis que dificultam a descoberta e a compreensão das páginas.\n\n## Antes do lançamento\n\n- Defina URLs canônicas, hierarquia de páginas e redirecionamentos necessários.\n\n- Garanta que páginas públicas importantes retornem HTTP 200 e não estejam bloqueadas por robots ou noindex indevido.\n\n- Gere sitemap XML apenas com URLs canônicas, úteis e indexáveis.\n\n- Configure títulos, descrições, H1 e hierarquia de headings sem duplicação artificial.\n\n- Implemente dados estruturados compatíveis com o conteúdo visível e com as diretrizes do buscador.\n\n- Otimize imagens, fontes, renderização e experiência mobile.\n\n- Verifique links internos, breadcrumbs, formulários e páginas de erro.\n\n## Conteúdo e arquitetura\n\nCada página deve atender uma intenção específica. Serviços precisam de apresentação completa, escopo, processo, limitações e próximo passo. Conteúdos de apoio devem aprofundar dúvidas reais e apontar para a página proprietária adequada.\n\n## Depois da publicação\n\n- Verifique o sitemap e a resposta HTTP em produção.\n\n- Consulte Search Console para descobrir problemas de rastreamento, cobertura e consultas.\n\n- Confira canonical e indexabilidade das páginas prioritárias.\n\n- Analise links internos e corrija destinos quebrados.\n\n- Revise conteúdo quando preço, serviço, política ou evidência mudar.\n\n- Acompanhe eventos de conversão com definições consistentes.\n\n## Checklist para site institucional\n\nMantenha informações da empresa, serviços, contato, políticas, equipe e área de atendimento coerentes entre páginas. Não publique depoimentos, avaliações, estatísticas, certificações ou cases sem fonte e autorização.\n\n## O que o sitemap não faz\n\nEnviar uma URL não obriga o Google a indexá-la. A descoberta depende também de qualidade, utilidade, canonical, acesso, links internos e avaliação do buscador."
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
    title: "Conteúdo consolidado em guia canônico",
    excerpt:
      "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "Sites",
    date: "2026-06-09",
    updatedAt: "2026-12-14",
    readTime: "8 min",
    relatedServiceSlug: "portfolio-empresarial",
    content: "",
    faq: [],
  },
  {
    slug: "o-que-e-um-site-para-que-serve-quanto-custa",
    canonicalSlug: "quanto-custa-criar-um-site-profissional",
    title: "Conteúdo consolidado em guia canônico",
    excerpt:
      "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "Sites",
    date: "2026-06-21",
    updatedAt: "2026-12-14",
    readTime: "8 min",
    cover: rankearGoogleCover,
    relatedServiceSlug: "criacao-de-sites",
    content:
      "",
    faq: [],
  },
  {
    slug: "site-vs-landing-page-qual-escolher",
    canonicalSlug: "site-institucional-vs-landing-page",
    title: "Conteúdo consolidado em guia canônico",
    excerpt:
      "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "Sites",
    date: "2026-06-21",
    updatedAt: "2026-12-14",
    readTime: "7 min",
    cover: pagoVsOrganicoCover,
    relatedServiceSlug: "landing-pages",
    content:
      "",
    faq: [],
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
    title: "Conteúdo consolidado em guia canônico",
    excerpt:
      "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "Sites",
    date: "2026-06-21",
    updatedAt: "2026-12-14",
    readTime: "8 min",
    cover: trafegoPago499Capa.url,
    relatedServiceSlug: "criacao-de-sites",
    content:
      "",
    faq: [],
  },
  {
    slug: "quanto-custa-criar-um-site-institucional",
    canonicalSlug: "quanto-custa-criar-um-site-profissional",
    title: "Conteúdo consolidado em guia canônico",
    excerpt: "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "Sites",
    date: "2026-08-24",
    updatedAt: "2026-12-14",
    readTime: "8 min",
    relatedServiceSlug: "criacao-de-sites",
    landingLink: { path: "/criacao-de-site-institucional", label: "Criação de site institucional", description: "Landing com diagnóstico gratuito, escopo, prazos e formatos de projeto." },
    content: "",
    faq: [],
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
    title: "Conteúdo consolidado em guia canônico",
    excerpt: "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "Sites",
    date: "2026-08-27",
    updatedAt: "2026-12-14",
    readTime: "6 min",
    relatedServiceSlug: "landing-pages",
    landingLink: { path: "/criacao-de-site-institucional", label: "Criação de site institucional", description: "Landing com diagnóstico gratuito, escopo, prazos e formatos de projeto." },
    content: "",
    faq: [],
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
    title: "Conteúdo consolidado em guia canônico",
    excerpt: "Este endereço histórico foi incorporado a um guia canônico mais completo. O redirecionamento preserva o acesso ao conteúdo atualizado.",
    category: "SEO",
    date: "2026-08-29",
    updatedAt: "2026-12-14",
    readTime: "8 min",
    relatedServiceSlug: "criacao-de-sites",
    landingLink: { path: "/criacao-de-site-institucional", label: "Criação de site institucional", description: "Landing com diagnóstico gratuito, escopo, prazos e formatos de projeto." },
    content: "",
    faq: [],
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


export const canonicalPosts = posts.filter((post) => !post.canonicalSlug);

export function getPost(slug: string) {
  return posts.find((p) => p.slug === slug);
}

export function getCanonicalPost(slug: string) {
  const post = getPost(slug);
  if (!post) return undefined;
  return post.canonicalSlug ? getPost(post.canonicalSlug) : post;
}
