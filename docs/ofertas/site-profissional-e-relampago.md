# Oferta 0WEB — Site profissional e campanha relâmpago

- **Data do registro:** 28/12/2026
- **Fonte:** Rike (Henrique da Cruz Rodrigues), briefing de 28/12/2026
- **Escopo:** oferta comercial do site profissional da 0WEB para todo o Brasil
  e condição relâmpago limitada. Este documento registra as condições
  informadas por Rike; não cria preço, prazo ou promessa além do que está
  escrito aqui.

## 1. Site profissional — R$ 99,99/mês

- **Preço:** R$ 99,99/mês.
- **Abrangência:** Brasil inteiro.
- **Entrega:** 2 dias corridos após o briefing.
- **Amostra/prévia antes de tudo:** a 0WEB apresenta uma amostra/prévia do
  site antes de qualquer cobrança.
- **Ajustes antes de aprovar:** o cliente pode pedir mudanças na prévia como
  quiser, antes da aprovação.
- **Sem custo antes de aprovar:** sem custo, sem cobrança e sem compromisso
  enquanto a prévia não for aprovada.
- **Só paga se gostar:** o pagamento só acontece se o cliente gostar da
  prévia e aprová-la.

### Domínio no plano mensal

- Pagando a mensalidade certinho, **após o 4º mês** o domínio fica por conta
  da 0WEB.
- Pagando certinho por **12 meses**, o domínio pode ser **transferido para o
  cliente**.
- Se atrasar ou parar de pagar **antes de completar 12 meses**, o cliente
  **perde o domínio**: ele está em nome da 0WEB e é um brinde condicionado à
  permanência e ao pagamento em dia, não um bem já transferido.

## 2. Campanha relâmpago — R$ 90/ano (única campanha da 0WEB)

- **Condição:** definida por Rike em 28/12/2026, motivada pela
  necessidade de dinheiro urgente/imediato.
- **Única campanha:** a relâmpago de R$ 90/ano é a **única campanha ativa
  planejada** da 0WEB. A campanha recorrente do site profissional de
  R$ 99,99/mês (seção 1) fica **PAUSADA**.
- **Página da oferta:** `/site-90-por-ano` (clone focado da landing
  recorrente, mesmo Quiz/funil/API; leads gravados com
  `source="site-90-por-ano"` e `landing_page="/site-90-por-ano"`). A página
  recorrente `/site-profissional` não muda.
- **Limite real:** somente os **primeiros 5 fechamentos comerciais efetivos**.
  Cadastro no funil não representa fechamento nem reserva de vaga; a disponibilidade
  é confirmada na conversa comercial antes da contratação.
- **Prazo para fechar:** sem data final (decisão confirmada por Rike em 29/12/2026).
  A mesma regra deve aparecer no hero, FAQ, dados estruturados, imagem de
  compartilhamento e confirmação anual. Não inventar quantidade de vagas restantes.
- **Preço:** **R$ 90/ano** (correção de Rike em 28/12/2026: é 90, não 99).
- **Pagamento:** só após o site aprovado; **nada antecipado**.
- **Onde o site fica:** dentro do **portfólio da 0WEB**, em `/portfolio/xxxx`.
- **Hospedagem:** inclusa, como parte do portfólio da 0WEB.
- **Atualizações:** **1 atualização/mês**, qualquer alteração, não acumulativa.
- **Domínio:** **sem domínio** nesta condição relâmpago (diferente do plano
  mensal da seção 1).

## 3. Fechamento e início da criação

- O visitante passa pelo **funil do site**; a conversa de fechamento é **por
  escrito/WhatsApp após o funil**, com o **briefing respondido**.
- Com o briefing respondido, a criação **começa em poucos minutos** e o site
  **entra no ar** (prévia para aprovação, conforme a condição contratada).
- O site é **personalizado**: tema, layout, cores, tipografia e estilo
  próprios para cada cliente.

## 4. Anúncios e medição (registro de 28/12/2026)

- A **campanha de tráfego foi pausada em 28/12/2026** até o cadastro estar
  medido: objetivo de tráfego compra clique, não cadastro. A campanha
  recorrente (R$ 99,99/mês) fica **pausada**; a única campanha ativa
  planejada é a relâmpago de **R$ 90/ano** para `/site-90-por-ano`.
- Ao religar, o objetivo deve ser **Leads no site** (cadastro concluído no
  funil), **nunca mensagem**/WhatsApp como destino do anúncio.
- O evento de conversão é o cadastro salvo no funil: o Quiz de
  `/site-profissional` e o de `/site-90-por-ano` (mesmo componente, com
  `source` próprio da oferta) disparam `generate_lead` (dataLayer/GTM) e o `Lead` do
  pixel Meta somente depois que a API confirma o cadastro criado
  (`created === true`).
- O pixel Meta é carregado de forma parametrizada pela variável de ambiente
  `VITE_META_PIXEL_ID` (ver seção 5). **Nenhum ID de pixel/dataset foi
  inventado neste registro**; sem o ID real configurado no ambiente, o pixel
  fica desligado.

## 5. Pixel Meta — escolha técnica (GTM × fbq direto)

Decisão registrada neste PR para não duplicar nem suprimir o `Lead`:

- **fbq direto é a fonte do evento Meta** quando `VITE_META_PIXEL_ID` está
  configurado: `AnalyticsBootstrap` carrega `fbevents.js`, faz `init` uma
  única vez, dispara `PageView` e marca `window.__0web_meta_pixel_id`.
- O Quiz só dispara `fbq("track", "Lead", ...)` se essa marca existir (pixel
  direto carregado), com consentimento de anúncios (`ad_storage`) concedido e
  somente após a API confirmar `created === true`. A presença do GTM **não**
  suprime mais esse disparo.
- **GTM não deve conter tag do pixel Meta nem tag de `Lead` da Meta.** O GTM
  continua recebendo `generate_lead` no dataLayer (GA4 e demais tags). Se uma
  tag Meta for criada no GTM, o `Lead` será duplicado.
- A PR #762 confirmou o ID público do dataset 0WEB e preserva um ID válido
  de fallback no `site-config`, útil quando o build Lovable não injeta a variável.
  Sem ID válido, nenhum script da Meta carrega.
- O pixel envia `PageView` imediatamente na entrada quando o visitante já
  concedeu consentimento de anúncios; na primeira visita, a decisão aparece
  sem atraso artificial e o evento é enviado assim que concedida.
  Consentimento ausente, inválido ou negado não carrega o script da Meta.
  Revogar consentimento impede novos eventos. `Lead` continua restrito
  a cadastro novo confirmado pela API, com autorização de anúncios.
- A captação via formulário e a atribuição UTM não dependem do Pixel.
  Não enviar eventos falsos nem substituir o consentimento pela API
  de Conversões. Referência: [Guia de Cookies da ANPD](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/anonimizado___guia_de_cookies.pdf).

### Pendências para religar como Leads

1. Verificar o dataset confirmado no Gerenciador de Eventos da Meta; não
   usar dataset de outra marca.
2. Preservar o ID confirmado da #762, configurado no código como fallback
   e substituído por `VITE_META_PIXEL_ID` quando informado no build.
3. Testar em produção: `PageView` na visita (após consentimento) e um único
   `Lead` por cadastro criado no funil — sem duplicar no GTM.
4. Só então religar a campanha com objetivo **Leads no site**, nunca
   mensagem.

## 6. R3 — vitrine cinematográfica sem regressão (29/12/2026)

Após a R2 (#763), a solicitação expressa de Henrique foi enriquecer a campanha, não simplificá-la. O hero passa a alternar três pares de capturas reais existentes (Gosto de Verão, Pousada Azul Atlântica e JKL Decor), preservando a imagem inicial otimizada, as proporções mobile/desktop, o link real de cada projeto e a oferta. Os demais quadros só carregam quando escolhidos. Reflexos, perspectiva de cursor, piso em profundidade, movimento de scroll e moldura cinematográfica da galeria são progressivos, com movimento reduzido respeitado. O vídeo mantém controle manual e recuperação de erro. Os três capítulos da jornada, cinco segmentos da vitrine e interlinks R2 continuam presentes. A R3 não muda a captação, o pixel, o consentimento, a oferta mensal ou os cinco fechamentos comerciais da anual.

QA local em navegador Chromium, SSR/React da candidata R3 sobre arquivos R2: larguras 390/768/1440, três cenas, seis capturas decodificadas por largura, dois capítulos, seleção de galeria, sem overflow nem erros JS; movimento reduzido em 768; abertura passo 1 de 5 em 390, sem enviar cadastro. Nenhum pixel ou lead real disparado. A homologação integral do SHA remoto permanece obrigatória; não substituir a publicação da R2 por esta candidata antes dos gates.
