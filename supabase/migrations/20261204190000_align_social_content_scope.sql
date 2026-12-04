-- Complementa a migration anterior, somente no cadastro institucional.
UPDATE public.services
SET description = 'Somente criação de 4 artes estáticas por R$ 150/mês ou 8 por R$ 300/mês (sem publicação). Produção de conteúdo a partir de R$ 300/mês, reestruturação a partir de R$ 300 em pagamento único e gestão profissional a partir de R$ 450/mês, mediante proposta.',
    seo_description = 'Artes para Instagram: 4 por R$ 150/mês ou 8 por R$ 300/mês. Conteúdo com legendas, reestruturação de perfil e gestão profissional sob proposta.',
    conditions = 'Pacotes de artes: cliente fornece temas, textos e materiais e publica por conta própria. Não incluem legendas, stories, carrosséis, publicação, planejamento, gestão ou reestruturação. Produção de conteúdo, reestruturação e gestão têm escopo e valor final definidos em proposta.'
WHERE slug = 'gestao-redes-sociais';
