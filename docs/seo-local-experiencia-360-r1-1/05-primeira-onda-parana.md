# 05 · Primeira onda — Paraná, página a página (para o Ponto executar)

Protocolo `0WEB-SEO-LOCAL-EXPERIENCIA-360-20261230-R1.1-MUSE` · desenhado em 30/12/2026 a pedido do Rike. Este documento transforma a estratégia (`01-...`) e a matriz (`02-...`) em fila executável: cada página com intenção, família visual, H1, contexto a verificar, bairros/zonas, segmentos, FAQ próprio e links. **Nada aqui é página publicada nem dado verificado** — contexto local, nomes de bairros e números devem ser confirmados com fonte (IBGE, prefeitura, fonte oficial do setor) e registrados antes de publicar, conforme o checklist (`03-...`).

## Regras da onda

- **Ordem de execução sugerida** (lotes por qualidade, 2–20/dia): lote A polos dos extremos (Londrina, Maringá, Ponta Grossa, Cascavel, Foz do Iguaçu); lote B litoral (Paranaguá, Guaratuba, Matinhos); lote C região metropolitana (Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo). Curitiba e São José dos Pinhais entram como migração dos pilotos aprovados (F01/F02), sem redesenhar.
- **Rota final (decisão do Rike, 30/12/2026):** padrão cidade primeiro — `/{slug}/criacao-de-sites` (ex.: `/londrina/criacao-de-sites`). A página institucional de cada cidade é página diferente, também fica e **não migra**: o padrão existente `/criacao-de-site-institucional/{slug}` é preservado, alimentado pelo mesmo cadastro único da cidade que alimenta `/{slug}/criacao-de-sites`. Expandir a onda é, na medida do possível, só alimentar o cadastro com as cidades novas. **Limite institucional:** `/criacao-de-site-institucional/{slug}` só para Curitiba e cidades próximas da capital (lote C — Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo — e São José dos Pinhais); polos do interior e litoral (lotes A e B) **não** ganham página institucional nova, só `/{slug}/criacao-de-sites`. Curitiba, São José dos Pinhais, Araucária, Pinhais e Guaratuba já respondem nesse padrão (fila de enriquecimento com família visual, não recriação); as demais cidades da onda ainda respondem 404 até a página homologada existir.
- **Famílias novas registradas nesta onda:** F13 Porto/maré de carga e F14 Vai-e-vem metropolitano (incluídas em `matriz-familias.csv` e na matriz `02-...`). Biblioteca passa a 14 famílias.
- Toda página: ofertas vigentes intactas, logo original, CTA de briefing com cidade/modalidade de contexto, sem WhatsApp público, atendimento online nacional declarado, schema `Service`+`FAQPage`+`BreadcrumbList` verdadeiros, links nos dois sentidos. Estado inicial de todas: `rascunho`, `indexavel: false` (ver `registros-primeira-onda.csv`).

## Resumo da fila

| # | Cidade | Slug | Família | Intenção primária | Lote |
|---|---|---|---|---|---|
| 0 | Curitiba | `curitiba` | F01 Jornal (piloto aprovado) | cidade transacional | migração |
| 0 | São José dos Pinhais | `sao-jose-dos-pinhais` | F02 Blueprint (piloto aprovado) | cidade transacional | migração |
| 1 | Londrina | `londrina` | F06 Agro | cidade transacional | A |
| 2 | Maringá | `maringa` | F04 Campus (adaptação campus-parque) | cidade profissional | A |
| 3 | Ponta Grossa | `ponta-grossa` | F11 Indústria/B2B | cidade profissional | A |
| 4 | Cascavel | `cascavel` | F06 Agro (adaptação oeste/saúde regional) | cidade transacional | A |
| 5 | Foz do Iguaçu | `foz-do-iguacu` | F07 Fronteira | cidade transacional | A |
| 6 | Paranaguá | `paranagua` | F13 Porto (nova) | cidade profissional | B |
| 7 | Guaratuba | `guaratuba` | F05 Orla | cidade transacional | B |
| 8 | Matinhos | `matinhos` | F12 Bairro vivo (adaptação rua de Caiobá) | cidade transacional | B |
| 9 | Colombo | `colombo` | F12 Bairro vivo | cidade transacional | C |
| 10 | Pinhais | `pinhais` | F03 Metrópole (adaptação corredor metropolitano) | cidade transacional | C |
| 11 | Araucária | `araucaria` | F11 Indústria/B2B (adaptação turno/energia) | cidade profissional | C |
| 12 | Fazenda Rio Grande | `fazenda-rio-grande` | F14 Vai-e-vem metropolitano (nova) | cidade transacional | C |
| 13 | Campo Largo | `campo-largo` | F08 Histórica (adaptação oficina/cerâmica) | cidade transacional | C |

---

## Lote A — polos dos extremos

### 1 · Londrina — F06 Agro / campo produtivo

- **H1:** Criação de sites em Londrina · **Title:** Criação de sites em Londrina (PR) | Site profissional para empresas — 0WEB
- **Buscas que resolve:** “criação de sites em Londrina”, “site profissional para empresas em Londrina”, “quanto custa um site em Londrina”.
- **Composição:** talhões como grade de layout; calendário comercial do norte do Paraná como fio narrativo; ficha de campo vira ficha de segmento. Interação: linha do tempo do ano comercial ligada a momentos de busca (safra, datas do comércio, volta às aulas — validar o que fizer sentido local).
- **Contexto a verificar e registrar:** papel de polo regional do norte do Paraná; peso de agro, comércio, saúde e educação; região atendida (cidades vizinhas que buscam em Londrina).
- **Zonas/bairros (validar lista oficial):** Centro, Gleba Palhano, Zona Norte/Cinco Conjuntos, Zona Sul, Zona Leste, Zona Oeste — índice navegável, cada zona com a busca típica dali.
- **Segmentos em destaque:** clínicas e saúde, alimentação, comércio varejista, serviços e prestadores, agro/indústria leve.
- **FAQ próprio (perguntas):** atendem Londrina sem escritório na cidade?; quanto custa e o que muda o preço?; em quanto tempo fica pronto?; o site aparece para quem busca no bairro?; domínio e atualização como funcionam?
- **Links:** Maringá, Ponta Grossa, diretório, proposta A, ofertas, portfólios reais relacionados.

### 2 · Maringá — F04 Campus, adaptação campus-parque

- **H1:** Site profissional para empresas em Maringá · **Title:** Criação de sites em Maringá (PR) | Site profissional — 0WEB
- **Buscas:** “site profissional em Maringá”, “criação de sites em Maringá”, “site para empresas em Maringá”.
- **Composição:** quadro de avisos acadêmico com respiro de parque (cidade verde como paleta contextual, sem clichê turístico); “grade do site ideal” montável por módulos. Diferente de Campinas (F04 original) na paleta, na ordem e nos módulos.
- **Contexto a verificar:** polo do noroeste paranaense; educação, saúde, comércio e serviços; relação com cidades do entorno.
- **Zonas/bairros (validar):** Centro, Zona 7, Jardim Alvorada, Maringá Velho, Zona Norte e Zona Sul.
- **Segmentos:** educação/cursos, clínicas, alimentação, comércio, prestadores.
- **FAQ próprio:** site para captar aluno/paciente da região?; atendimento online como funciona?; prévia antes de pagar?; prazo e domínio?
- **Links:** Londrina, Cascavel, diretório, proposta A, ofertas.

### 3 · Ponta Grossa — F11 Indústria / B2B pesado

- **H1:** Site profissional para empresas em Ponta Grossa · **Title:** Criação de sites em Ponta Grossa (PR) | Empresas e indústria — 0WEB
- **Buscas:** “criação de sites em Ponta Grossa”, “site para empresas em Ponta Grossa”, “site industrial Ponta Grossa”.
- **Composição:** painel de controle dos Campos Gerais — indicadores honestos (modalidades, prazos), catálogo técnico como portfólio, configurador de escopo B2B (catálogo, área do cliente, pedido de orçamento).
- **Contexto a verificar:** entroncamento logístico e polo industrial dos Campos Gerais; segmentos industriais e de serviços presentes.
- **Zonas/bairros (validar):** Centro, Oficinas, Uvaranas, Nova Rússia, Contorno e distrito industrial.
- **Segmentos:** indústria e fornecedores, logística, comércio, saúde, serviços B2B.
- **FAQ próprio:** site com catálogo e pedido de orçamento?; atende empresa que vende para outras empresas?; prazo do avulso × mensal?; quem atualiza o catálogo?
- **Links:** Curitiba, Londrina, Araucária, diretório, proposta A, ofertas.

### 4 · Cascavel — F06 Agro, adaptação oeste/saúde regional

- **H1:** Criação de sites em Cascavel · **Title:** Criação de sites em Cascavel (PR) | Site profissional — 0WEB
- **Buscas:** “criação de sites em Cascavel”, “site para empresas em Cascavel”, “site para clínicas em Cascavel” (seção, não URL separada nesta onda).
- **Composição:** mesma família de Londrina, página diferente: mapa da região oeste atendida como elemento principal (em Londrina é o calendário), paleta de terra mais escura, ficha de segmento com saúde regional em primeiro plano. Registrar a adaptação; teste dos 3 segundos contra Londrina é obrigatório.
- **Contexto a verificar:** polo do oeste paranaense; agro, saúde regional, comércio e educação; cidades do entorno que buscam em Cascavel.
- **Zonas/bairros (validar):** Centro, Neva, Canadá, Maria Luiza, Região Norte e Região Sul.
- **Segmentos:** saúde/clínicas, agro e insumos, alimentação, comércio, prestadores.
- **FAQ próprio:** paciente/cliente das cidades vizinhas encontra o site?; quanto custa?; atendimento online e prévia?; atualização mensal como funciona?
- **Links:** Foz do Iguaçu, Maringá, diretório, proposta A, ofertas.

### 5 · Foz do Iguaçu — F07 Fronteira / comércio de passagem

- **H1:** Criação de sites em Foz do Iguaçu · **Title:** Criação de sites em Foz do Iguaçu (PR) | Turismo, comércio e serviços — 0WEB
- **Buscas:** “criação de sites em Foz do Iguaçu”, “site para hotel/pousada em Foz”, “site para empresas em Foz do Iguaçu”.
- **Composição:** placas de estrada e rotas como navegação; visitante de passagem × morador como duas jornadas na página; distâncias e acessos como metáfora de conversão (sem inventar dado de fluxo).
- **Contexto a verificar:** fronteira trinacional, turismo e comércio de passagem; sazonalidade; idiomas do visitante (só afirmar o que a oferta realmente entrega).
- **Zonas/bairros (validar):** Centro, Vila Portes, Jardim América, Três Lagoas, Porto Meira e região das Cataratas (como zona de busca, sem fingir presença).
- **Segmentos:** hospedagem, alimentação, passeios/serviços turísticos, comércio, prestadores.
- **FAQ próprio:** site para receber reserva/pedido direto?; funciona para visitante de fora?; prazo para temporada?; preço e modalidades?
- **Links:** Cascavel, diretório, proposta A, ofertas, portfólios reais de hospedagem/alimentação quando houver.

## Lote B — litoral

### 6 · Paranaguá — F13 Porto / maré de carga (família nova)

- **Família F13 (registrar na matriz):** contexto de cidade portuária/logística; composição como manifesto de carga e quadro de marés — seções como itens de manifesto, horários/janelas como metáfora de prazo; tipografia sans de sinalização portuária + mono; paleta azul-marinho de casco, branco e amarelo de guindaste contido; textura de chapa e faixas de segurança; interação: janela de maré clicável que mostra o passo a passo do briefing.
- **H1:** Site profissional para empresas em Paranaguá · **Title:** Criação de sites em Paranaguá (PR) | Porto, logística e comércio — 0WEB
- **Buscas:** “criação de sites em Paranaguá”, “site para empresas em Paranaguá”, “site para logística Paranaguá”.
- **Contexto a verificar:** porto e cadeia logística, comércio local, centro histórico e ilhas como zonas de busca distintas.
- **Zonas/bairros (validar):** Centro/Centro Histórico, Ilha dos Valadares, Parque São João, Jardim Iguaçu e área portuária (zona de busca).
- **Segmentos:** logística e serviços portuários, comércio, alimentação, hospedagem, prestadores.
- **FAQ próprio:** site institucional para empresa que atende o porto?; catálogo de serviços e orçamento?; atendimento online?; prazo e preço?
- **Links:** Curitiba, Guaratuba, Matinhos, diretório, proposta A, ofertas.

### 7 · Guaratuba — F05 Orla / litoral

- **H1:** Criação de sites em Guaratuba · **Title:** Criação de sites em Guaratuba (PR) | Pousadas, restaurantes e comércio — 0WEB
- **Buscas:** “criação de sites em Guaratuba”, “site para pousada em Guaratuba”, “site para restaurante em Guaratuba”.
- **Composição:** horizonte largo e faixas de maré; temporada alta × baixa como narrativa comercial; seletor de temporada muda exemplos de busca e FAQ em destaque.
- **Contexto a verificar:** turismo de praia e sazonalidade, comércio local o ano todo, relação com a baía e com Matinhos/Curitiba.
- **Zonas/bairros (validar):** Centro, Caieiras, Piçarras, Coroados e balneários.
- **Segmentos:** hospedagem, alimentação, comércio, serviços náuticos/lazer (validar), prestadores.
- **FAQ próprio:** site pronto antes da temporada?; reserva direta sem intermediário?; e fora de temporada, vale a pena?; preço/modalidades?
- **Links:** Matinhos, Paranaguá, Curitiba, diretório, ofertas.

### 8 · Matinhos — F12 Bairro vivo, adaptação rua de Caiobá

- **H1:** Criação de sites em Matinhos · **Title:** Criação de sites em Matinhos (PR) | Comércio e turismo — 0WEB
- **Buscas:** “criação de sites em Matinhos”, “site para empresas em Matinhos”, “site em Caiobá”.
- **Composição:** a rua comercial como narrativa (fachadas esquemáticas dos segmentos), diferente da orla de Guaratuba mesmo sendo vizinha — teste dos 3 segundos entre as duas é obrigatório.
- **Contexto a verificar:** balneários e comércio de temporada, Caiobá como zona de busca própria, serviços para moradores o ano todo.
- **Zonas/bairros (validar):** Centro, Caiobá, Praia Brava, Flamingo e balneários.
- **Segmentos:** hospedagem, alimentação, comércio, imobiliárias/locação de temporada (validar), prestadores.
- **FAQ próprio:** site para aluguel de temporada e comércio local ao mesmo tempo?; prazo?; atendimento online?; quanto custa?
- **Links:** Guaratuba, Paranaguá, Curitiba, diretório, ofertas.

## Lote C — região metropolitana de Curitiba

Regra do lote: nenhuma página da RM repete a família de Curitiba (F01) nem a de São José dos Pinhais (F02); cada uma responde “por que uma página própria, e não só a de Curitiba?” no conteúdo — comércio local, busca própria e segmentos da cidade.

### 9 · Colombo — F12 Bairro vivo / rua comercial

- **H1:** Criação de sites em Colombo · **Title:** Criação de sites em Colombo (PR) | Comércio e serviços — 0WEB
- **Composição:** rua comercial do Maracanã como narrativa, fachadas por segmento, mapa de quadras.
- **Contexto a verificar:** cidade populosa da RM com comércio próprio forte; relação de vai-e-vem com Curitiba sem apagar a busca local.
- **Zonas/bairros (validar):** Centro, Maracanã, Alto Maracanã, Guaraituba, Roça Grande.
- **Segmentos:** comércio varejista, alimentação, beleza, prestadores, clínicas.
- **FAQ próprio:** cliente de Colombo busca em Colombo ou em Curitiba? (responder com a estratégia das duas páginas ligadas); preço/prazo; prévia; domínio.
- **Links:** Curitiba, Pinhais, diretório, ofertas.

### 10 · Pinhais — F03 Metrópole, adaptação corredor metropolitano

- **H1:** Criação de sites em Pinhais · **Title:** Criação de sites em Pinhais (PR) | Empresas e comércio — 0WEB
- **Composição:** faixas horizontais densas como corredor viário/comercial, grade de zonas luminosa contida — energia da F03 em escala metropolitana, sem copiar São Paulo.
- **Contexto a verificar:** corredor comercial e industrial da RM, proximidade com Curitiba e São José dos Pinhais, segmentos presentes.
- **Zonas/bairros (validar):** Centro, Weissópolis, Emiliano Perneta, Atuba, Vargem Grande.
- **Segmentos:** comércio, indústria leve/logística, alimentação, prestadores.
- **FAQ próprio:** site para empresa do corredor que atende a RM inteira?; prazo/preço; atendimento online; atualização.
- **Links:** Curitiba, São José dos Pinhais, Colombo, diretório, ofertas.

### 11 · Araucária — F11 Indústria/B2B, adaptação turno/energia

- **H1:** Site profissional para empresas em Araucária · **Title:** Criação de sites em Araucária (PR) | Indústria e serviços — 0WEB
- **Composição:** painel de turno — relógio de operação como elemento visual, ficha de máquina, configurador de escopo. Diferente de Ponta Grossa (F11) na composição e na narrativa.
- **Contexto a verificar:** polo industrial e energético da RM; cadeia de fornecedores e serviços; comércio local.
- **Zonas/bairros (validar):** Centro, Fazenda Velha, Iguaçu, Cachoeira, Thomaz Coelho e área industrial.
- **Segmentos:** indústria e fornecedores, manutenção/serviços técnicos, comércio, alimentação.
- **FAQ próprio:** site para fornecedor industrial ser encontrado por comprador?; catálogo/orçamento; prazo; quem atualiza?
- **Links:** Curitiba, Ponta Grossa, Campo Largo, diretório, ofertas.

### 12 · Fazenda Rio Grande — F14 Vai-e-vem metropolitano (família nova)

- **Família F14 (registrar na matriz):** contexto de cidade metropolitana em crescimento, morador que trabalha na capital e consome no bairro; composição como linha de ônibus/terminal — paradas como seções, letreiro de destino como títulos; tipografia sans de sinalização de transporte + sans; paleta verde-ônibus contido, branco e grafite (contraste conferido); textura de mapa de linhas; interação: percorrer as paradas (bairros) até o briefing.
- **H1:** Criação de sites em Fazenda Rio Grande · **Title:** Criação de sites em Fazenda Rio Grande (PR) | Comércio local — 0WEB
- **Contexto a verificar:** crescimento populacional e comércio de bairro na RM sul; busca local de quem mora e consome na cidade.
- **Zonas/bairros (validar):** Centro, Nações, Eucaliptos, Iguaçu, Santa Terezinha.
- **Segmentos:** comércio de bairro, alimentação, beleza, prestadores, clínicas.
- **FAQ próprio:** vale site próprio se o cliente também vai a Curitiba?; preço/prazo; prévia; atualização mensal.
- **Links:** Curitiba, São José dos Pinhais, Araucária, diretório, ofertas.

### 13 · Campo Largo — F08 Histórica, adaptação oficina/cerâmica

- **H1:** Criação de sites em Campo Largo · **Title:** Criação de sites em Campo Largo (PR) | Comércio, indústria e serviços — 0WEB
- **Composição:** oficina como narrativa — bancada, peças e processo; azulejo/cerâmica como ritmo geométrico desenhado, sem copiar fachada nem marca de ninguém.
- **Contexto a verificar:** tradição cerâmica/industrial e comércio da RM oeste; relação com Curitiba e com o interior pela rodovia.
- **Zonas/bairros (validar):** Centro, Ferraria, Itaqui, Rondinha, Bom Jesus.
- **Segmentos:** indústria/cerâmica e fornecedores, comércio, alimentação, prestadores.
- **FAQ próprio:** site com catálogo de produtos?; atende quem vende para Curitiba e região?; prazo/preço; domínio.
- **Links:** Curitiba, Araucária, Ponta Grossa, diretório, ofertas.

## Migração dos pilotos (Curitiba e São José dos Pinhais)

- Manter F01/F02 exatamente como aprovadas; migrar para o formato do motor (registro, ofertas de fonte única, portfólio real, briefing contextual) sem redesenhar.
- Atualizar links para as novas páginas da onda conforme forem publicadas (Curitiba ↔ RM e litoral; SJP ↔ Pinhais/Fazenda Rio Grande).
- Só entram no sitemap como páginas da malha depois do checklist completo, como todas as outras.

## Definição de pronto da onda

Lote publicado = páginas homologadas pelo checklist, ligadas nos dois sentidos, no sitemap só as elegíveis, amostra conferida no ar e resumo do lote registrado (publicadas, reprovadas e motivo). A onda termina quando os lotes A–C estiverem publicados ou explicitamente adiados com motivo — e a medição por página começa a orientar a onda seguinte (bairros estratégicos e polos secundários do Paraná, depois Sudeste/Sul).
**Regra final de alimentação (Rike, 30/12/2026): o único espectro alimentado para sempre é `/{cidade}/criacao-de-sites`** — é nele que entram cidades, bairros e segmentos novos, continuamente. O institucional existente fica preservado como está (no máximo capitais e cidades próximas às capitais), sem expansão contínua e sem cidades novas do interior.
