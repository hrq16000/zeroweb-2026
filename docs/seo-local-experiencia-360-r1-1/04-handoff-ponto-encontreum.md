# 04 · Handoff para o Ponto — conciliação com o motor EncontreUm

Protocolo `0WEB-SEO-LOCAL-EXPERIENCIA-360-20261230-R1.1-MUSE`, 30/12/2026. Este handoff é autocontido: a decisão foi tomada em conversa com o Rike e **não tinha sido passada ao Ponto**; tudo que importa está neste pacote, no Git, onde o Ponto acompanha.

## 1. Resumo da decisão (o que o Rike aprovou)

1. Malha nacional de páginas 0WEB por **cidade, bairro e segmento**, interligada como uma teia (portfólios, serviços, soluções e páginas locais), para buscadores e respostas de IA em buscas como “criação de sites em Campinas” e “site profissional para empresas em Campinas”.
2. Hierarquia sucessiva: estado → capital + polos do interior → cidades → bairros estratégicos → segmento. Cada nível só com intenção real.
3. Três pilotos aprovados como direções distintas — Curitiba jornal/mapa de bairros, São José dos Pinhais blueprint/ficha técnica, São Paulo metrópole noturna — **sem limitar a biblioteca a três layouts**. Biblioteca autoral aberta, ampliada com princípios de referências (Avow, Site94, StriviumTech, Awwwards, Lando Norris), sem copiar nenhuma.
4. Cada página com personalidade própria (composição, narrativa, direção de arte, tipografia, paleta contextual, texturas, imagens, ordem de seções, interações) e conteúdo local verificável, FAQ próprio, links relacionados, casos reais quando houver, CTA de briefing e identidade 0WEB.
5. Proibido: página quase idêntica trocando só o nome da cidade; inventar escritório local, cliente, avaliação ou resultado; prometer posição/indexação.
6. Ritmo por qualidade: 2 a 20 páginas/dia. Muse documenta e prototipa; **Ponto integra, concilia com o motor EncontreUm e publica**. Autorização nova do Rike (30/12/2026): documentar direto no Git.

## 2. O que já existe no repositório (conferido em 30/12/2026) — conciliar, não duplicar

- Template de página local por capital: rota `src/routes/criacao-de-site-institucional.$cidade.tsx`, dados em `src/lib/capitais.ts`, hub “Atendimento por capital”, `public/sitemap-institucional.xml` gerado no build (doc: `docs/SEO_LOCAL_TEMPLATE.md`).
- Gestão no painel: `/app/paginas-locais`, tabela `local_pages`, `src/lib/local-pages.functions.ts` (meta title/description, abertura, conteúdo regional editáveis por capital).
- Docs relacionados já no repo: `docs/CONTRATO_SEO_CONHECIMENTO_IA.md`, `docs/0WEB_GIT_FIRST_RELEASE_AND_SEO_POLICY.md`, `docs/PIXEL_PAGINAS_LOCAIS.md`, `docs/SEO_AUTORIDADE_PROVA_LOCAL_20261027.md`, além dos padrões de portfólio/SEO universal.
- Proposta A aprovada de `/servicos/criacao-de-sites` e páginas de oferta vigentes (`/site-profissional`, `/site-90-por-ano`) são nós da teia, não concorrentes dela.

**Decisão de rota do Rike (30/12/2026): padrão oficial é cidade primeiro — `/{cidade}/criacao-de-sites`** (ex.: `https://0web.com.br/recife/criacao-de-sites`). Conferência no ar na mesma data: o padrão já responde para as 14 cidades dos cartões de `/servicos/criacao-de-sites`, **e** a página institucional da cidade também está no ar, hoje em `/criacao-de-site-institucional/{cidade}` (ex.: Recife nas duas). **São páginas diferentes e as duas ficam** (Rike, 30/12/2026): geral `/{cidade}/criacao-de-sites` × institucional. Conciliação do Ponto: **não apagar, não migrar e não redirecionar** nenhum dos dois padrões — são sentidos diferentes e o espectro existente fica. Unificar a fonte: um cadastro único da cidade no motor alimenta `/{cidade}/criacao-de-sites` e `/criacao-de-site-institucional/{cidade}`; expandir é, na medida do possível, só alimentar com cidades novas, cada página com intenção, H1, conteúdo, FAQ e família visual próprios, canonical autorreferente e link cruzado entre as duas — sem canibalização e sem espelho. **Limite do espectro institucional (Rike, 30/12/2026):** `/criacao-de-site-institucional/{cidade}` **não recebe cidades novas do interior** — só capitais e cidades próximas às capitais (região metropolitana e entorno imediato). Polo do interior (Londrina, Maringá, Cascavel, Foz do Iguaçu etc.) entra somente em `/{cidade}/criacao-de-sites`. O cadastro único da cidade alimenta os dois lados apenas onde a cidade é elegível aos dois; para cidade do interior, alimenta só o espectro geral. **Regra final de alimentação (Rike, 30/12/2026): o único espectro alimentado para sempre é `/{cidade}/criacao-de-sites`** — é nele que entram cidades, bairros e segmentos novos, continuamente. O institucional existente fica preservado como está (no máximo capitais e cidades próximas às capitais), sem expansão contínua e sem cidades novas do interior. Extensões do padrão: segmento em `/{cidade}/criacao-de-sites/{segmento}`, bairro em `/{cidade}/{bairro}/criacao-de-sites`. Como a cidade ocupa o primeiro segmento, o motor mantém lista de slugs reservados das rotas existentes. As páginas de cidade já no ar são fila de enriquecimento (família visual + conteúdo próprio), não de recriação; cidade sem página homologada responde 404 (ex.: Londrina em 30/12/2026).

**Revisão de schema existente:** o template atual emite `ProfessionalService`/`LocalBusiness` com `areaServed`. Conferir se há endereço/identificação que sugira presença física onde não existe; a regra R1.1 é schema verdadeiro — `Service` com provider 0WEB e `areaServed`, sem endereço/rating inventados.

## 3. Contratos sugeridos com o motor EncontreUm

Princípio do motor: o melhor recurso de cada projeto vai para o Motor; portais se comunicam através dele, nenhum portal é ilha. Para a malha, o motor é a fonte única de:

| Contrato | Conteúdo | Quem consome |
|---|---|---|
| **Registro de página** (`registro-pagina.schema.json`) | URL, intenção primária, cidade/bairro/segmento, família visual, fontes do contexto local, links relacionados, estado (rascunho/homologada/publicada/consolidada), datas | Publicação, sitemap, auditoria de similaridade, medição |
| **Catálogo de famílias visuais** (`matriz-familias.csv`) | Família, contexto, composição, tipografia, paleta, interação assinatura, onde já foi usada | Direção de arte das próximas páginas; regra anti-repetição regional |
| **Ofertas vigentes** | Modalidades, preços e regras comerciais em fonte única | Todas as páginas da malha (mudança de oferta atualiza a malha inteira, não página a página) |
| **Portfólio real** | Projetos, segmento, cidade comprovável (quando houver), links | Bloco de casos reais; nunca atribuir cidade sem prova |
| **Briefing contextual** | Cidade, bairro, segmento, modalidade e página de origem pré-preenchidos | Cadastro/briefing existente; medição de briefing/fechamento por URL |
| **Medição** | Search Console/Bing por página, briefings por origem | Enriquecimento contínuo e priorização das próximas ondas |

## 4. Ordem sugerida de conciliação (Ponto)

1. Preservar os dois padrões existentes sem apagar/migrar/redirecionar; criar o cadastro único de cidade no motor alimentando `/{cidade}/criacao-de-sites` e `/criacao-de-site-institucional/{cidade}`, com link cruzado entre as duas e slugs reservados registrados.
2. Revisar o schema do template atual contra a regra de verdade (item 2 acima).
3. Criar o registro de página e o catálogo de famílias no motor (schema e CSV deste pacote como ponto de partida).
4. Ligar ofertas vigentes e portfólio real como fonte única consumida pelas páginas.
5. Migrar os três pilotos aprovados para o formato do motor (famílias F01–F03) como primeiras páginas homologadas pelo checklist.
6. Publicar a primeira onda (polos do Paraná) em lotes por qualidade, com auditoria de similaridade e sitemap só de elegíveis.
7. Medir por página e enriquecer antes de expandir (ver `01-estrategia-malha-nacional.md`, seção 10).

## 5. Limites deste pacote

- Documentação e protótipo independente: nenhum código de produção, rota, preço, regra comercial ou funil foi alterado por este pacote.
- Exemplos (Campinas, Londrina etc.) são direção documentada, não página publicada nem dado verificado de cidade.
- Publicação no site real segue o fluxo vigente do projeto (merge no Git, sozinho, não publica — publicação é etapa própria do Ponto).
- Dúvida de rota, schema ou contrato: decidir no Git com registro, sem reabrir as decisões da seção 1.
