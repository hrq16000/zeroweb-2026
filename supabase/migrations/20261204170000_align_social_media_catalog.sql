-- Alinha somente o cadastro comercial da 0WEB; preserva pedidos e contratos.
-- O preço publicado é o pacote de criação de quatro artes, não gestão.
UPDATE public.services
SET
  price = 150,
  price_from = 150,
  price_period = 'mês',
  description = 'Somente criação de 4 artes estáticas por R$ 150/mês ou 8 por R$ 300/mês (sem publicação). Reestruturação a partir de R$ 300 em pagamento único e gestão profissional a partir de R$ 450/mês, mediante proposta.',
  seo_description = 'Somente criação de 4 artes estáticas por R$ 150/mês ou 8 por R$ 300/mês (sem publicação). Reestruturação a partir de R$ 300 em pagamento único e gestão profissional a partir de R$ 450/mês, mediante proposta.',
  seo_title = 'Artes para Instagram e Gestão de Redes Sociais · 0WEB',
  title = 'Artes para Instagram e Gestão de Redes Sociais · 0WEB',
  h1 = 'Criação de artes e gestão profissional de redes sociais',
  conditions = 'Pacotes de artes: cliente fornece temas, textos e materiais e publica por conta própria. Não incluem legendas, stories, carrosséis, publicação, planejamento, gestão ou reestruturação. Serviços consultivos têm escopo e valor final definidos em proposta.'
WHERE slug = 'gestao-redes-sociais';
