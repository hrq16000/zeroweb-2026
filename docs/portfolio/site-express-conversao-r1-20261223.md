# Site Express — conversão e oferta R1 (2026-12-23)

Rota canônica existente: /servicos/site-express. Não é nova oferta nem cópia de página concorrente. Composição editorial original: ordem de criação (carvão, papel, cobre), mensagem comercial no lado esquerdo e único ServicePurchasePanel + ProductActionGate no primeiro bloco. Em mobile primeiro título e ação, depois o mesmo painel, seguido das etapas. Nenhum formulário paralelo, checkout ou integração nova.

Escopo preservado: SITE_EXPRESS_PRICE = 499, unitário, sem mensalidade no primeiro ano, domínio/hospedagem incluídos no primeiro ano. A partir do segundo ano R$29/mês conforme FAQ vigente (sem inventar renovação). Mantidos FAQ original, JSON-LD, canonical, âncoras e links internos. Nenhuma promessa de venda automática, preço de concorrente, SLA de 100%, garantia nova, ou três meses de suporte conflitantes com os 30 dias de ajustes pontuais do FAQ. Infraestrutura listada somente conforme o contrato existente.

## Vitrine e mídia
Verificação HTTP pública no dia 23/12/2026: /portfolio/amadu-cafe, /portfolio/barbearia-do-guizao e /portfolio/mikaela-diarista retornaram 200 em 0web.com.br. São projetos demonstrativos 0WEB, **não** prova de contratação, endosso, desempenho comercial, equipe ou instalações. Reuso dos arquivos já existentes e respectivos créditos/licenças visíveis no Site Express:
- Amadú: public/images/amadu-cafe/social-editorial.jpg, Deerpeter (Espresso shot close-up), CC BY-SA 4.0 (ver docs/portfolio/briefs/amadu-cafe.md). Sem modificação dos bytes, apresentação com recorte CSS.
- Guizão: public/images/barbearia-do-guizao/social-editorial.jpg, Barney Goodman / Unsplash (ver docs/portfolio/briefs/barbearia-do-guizao.md). Referência editorial, não instalações da loja.
- Mikaela: public/images/mikaela-diarista/foto-sala-640.webp, Nenad Stojković, CC BY 2.0 (ver docs/portfolio/briefs/mikaela-diarista.md). Foto de ambiente editorial, não trabalho da profissional.
- Social próprio: public/images/servicos/site-express-r1-social.jpg, JPEG 1200×630, arte tipográfica e geométrica original para esta rota, sem fotografia, marca de terceiros, logo institucional alterado ou elementos externos. Tipografia Inter (SIL OFL) e DejaVu Sans Mono, rasterizadas. Capa inspecionada visualmente; não é screenshot nem prova de homologação de browser.

## QA
Script scripts/playwright-site-express.mjs utiliza o preview local de produção já existente no workflow e2e-hydration, sem build extra. Capturas JPEG 390/768/1440 hero+vitrine, canônica, mídia, viewport/overflow, movimento reduzido, único painel, sugestão de dúvida fechada sem envio e carrinho local unitário R$499. Bloqueia rede externa e mutações HTTP. Nenhuma solicitação comercial real. Retenção de 2 dias. Gates normais permanecem íntegros. Sem execução local Playwright (Chromium binário ausente), aguardar CI e revisar capturas antes de homologar. Não atribuir nota visual automática, merge ou publicação a esta preparação.
