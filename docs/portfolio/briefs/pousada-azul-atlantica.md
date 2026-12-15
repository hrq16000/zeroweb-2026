# Pousada Azul Atlântica — briefing

**Rota:** \`/portfolio/pousada-azul-atlantica\`  
**Protocolo:** \`0WEB-PORTFOLIO-AZUL-ATLANTICA-20261214-R2\`

## Direção visual
Identidade própria Azul Atlântica, paleta oceano/areia, hero cinematográfico, narrativa por rolagem, parallax, galeria de fotografias reais fornecidas e responsividade mobile/tablet/desktop. Sem imagens artificiais no lugar de fotografias do estabelecimento.

## Fatos e limites editoriais
- Endereço: Avenida Atlântica, 656, Praia do Morro, Guarapari — ES, CEP 29216-100.
- Referência de distância: aproximadamente 200 m da Praia do Morro.
- Café da manhã incluso; informações públicas indicam ar-condicionado, TV, Wi-Fi, frigobar e quartos para famílias.
- A pousada aceita pets. A menção Travelmyth Dog-Friendly é histórica, categoria 2023; não afirmar renovação ou certificação atual.
- Não publicar preços, disponibilidade, políticas de cancelamento, horários, taxas ou condições de pets sem confirmação.
- Não inventar avaliações, depoimentos, notas ou métricas.

## Conversão e privacidade
Todos os CTAs abrem o mesmo funil de reserva. O formulário recolhe datas, adultos, crianças, pet, nome e observações, usando \`submitPortfolioQuiz\` e redirecionamento WhatsApp tokenizado server-side. O destino fica em \`portfolio-whatsapp.json\`; telefone não é embutido no bundle. Estado inicial do destino: \`CONFIGURED_UNVERIFIED\`, pendente de teste real. Sem novo banco, migration, credenciais ou projeto Supabase.

## SEO e publicação
Title, description, canonical, Open Graph, Twitter Card, LodgingBusiness, FAQPage, BreadcrumbList, catálogo indexável e sitemap central. Publicação só é considerada concluída após CI verde, merge na main, URL de produção validada e teste real do funil.
