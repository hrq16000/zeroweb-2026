# Originalidade do portfólio

Gerado por `bun run check:portfolio-originality --report`. Determinístico: mesmos
arquivos produzem o mesmo resultado. Modo atual: **REPORT_ONLY**.

## Fórmula

`score = 0.28·structure + 0.22·sectionOrder + 0.18·component + 0.13·style + 0.12·copy + 0.04·assetPattern + 0.03·identity`

Cada dimensão é um índice de Jaccard sobre conjuntos derivados do componente
renderizado (n-gramas de estrutura, ordem de seções, componentes próprios,
classes de layout sem cor, padrão de assets, cor/ícone). Infraestrutura
compartilhada é excluída do fingerprint — reutilizá-la não penaliza.

Limiares: 0–20 ORIGINAL · 21–40 ACCEPTABLE · 41–60 ATTENTION · 61–80 HIGH_SIMILARITY · 81–100 CLONE.

## Summary

| Métrica | Valor |
|---|---|
| Total | 112 |
| ORIGINAL | 1 |
| ACCEPTABLE | 41 |
| ATTENTION | 59 |
| HIGH_SIMILARITY | 0 |
| CLONE | 0 |
| SHARED_FALLBACK | 0 |
| Clusters | 0 |
| Logos placeholder | 26 |
| Logos ausentes | 0 |
| Capas sem arquivo no catálogo (legado) | 24 |
| Capas válidas (contrato canônico) | 52 |
| Capas pendentes (contrato canônico) | 49 |
| Capas usando imagem social | 14 |
| Capas compartilhadas | 0 |
| Crop severo | 19 |
| Assets de marca cruzados (inválidos) | 0 |
| Assets compartilhados suspeitos | 0 |

## Clusters

Nenhum cluster acima do limiar.

## Matriz de pares — top 20

| A | B | Score | Motivo | STRUCTURE | SECTION_ORDER | COMPONENT | STYLE | COPY | ASSET | IDENTITY |
|---|---|---|---|---|---|---|---|---|---|---|
| kitutes-na-mesa | liz-moraes-nail-designer | 54 | SAME_FAMILY | 53.1 | 100 | 50 | 54.8 | 0 | 9 | 12.1 |
| bruna-diarista | diego-montador-moveis | 52 | SAME_FAMILY | 41.4 | 100 | 50 | 64.1 | 1 | 2.5 | 12.1 |
| embalar-embalagens | popys-conservacao-limpeza | 51 | SAME_FAMILY | 36.6 | 100 | 61.5 | 58.2 | 0 | 4.3 | 12.2 |
| confeitaria-sabor-da-realeza | sos-presentes-cosmeticos | 50 | SAME_FAMILY | 33.8 | 100 | 46.7 | 70 | 0.6 | 5 | 8.8 |
| eletro-solucoes-eficazes | eletrovale-eletromecanica | 50 | SAME_FAMILY | 23.4 | 100 | 85.7 | 44.2 | 0.8 | 9 | 9.1 |
| kitutes-na-mesa | miro-tech | 50 | SAME_FAMILY | 34.3 | 100 | 61.5 | 50 | 0 | 2.1 | 25 |
| r_beauty | renata-beauty | 50 | SAME_FAMILY | 51.9 | 100 | 40.9 | 38.9 | 1.5 | 7.5 | 10 |
| acai-total-araucaria | kitutes-na-mesa | 49 | SAME_FAMILY | 35.4 | 100 | 54.5 | 53.6 | 1.2 | 6 | 12.9 |
| aguia-sul-sinalizacao | mp-festas-eventos | 49 | SAME_FAMILY | 46.8 | 100 | 33.3 | 60.9 | 0 | 2.5 | 10 |
| assistencia-microondas-santos | liz-moraes-nail-designer | 49 | SAME_FAMILY | 55.1 | 62.5 | 46.2 | 81 | 2 | 7.5 | 10.8 |
| enoel-portas | mania-de-limpeza | 49 | SAME_FAMILY | 42.4 | 85.7 | 43.8 | 69.1 | 0 | 15 | 15.4 |
| liz-moraes-nail-designer | refrigeracao-maresia | 49 | SAME_FAMILY | 52.5 | 83.3 | 25 | 82.5 | 0.6 | 3.8 | 4.7 |
| acai-total-araucaria | liz-moraes-nail-designer | 48 | SAME_FAMILY | 25 | 100 | 66.7 | 51.5 | 0 | 2.5 | 10.5 |
| angel-mix-brecho | woodhouse-hamburgueres | 48 | SAME_FAMILY | 8.7 | 100 | 100 | 37.7 | 0.4 | 15 | 0 |
| confeitaria-sabor-da-realeza | miro-tech | 48 | SAME_FAMILY | 46 | 66.7 | 53.8 | 76.5 | 0.3 | 15 | 13 |
| kitutes-na-mesa | maximos-cabeleireiros | 48 | SAME_FAMILY | 48 | 62.5 | 61.5 | 67.9 | 0.5 | 15 | 14.3 |
| mania-de-limpeza | maximos-cabeleireiros | 48 | SAME_FAMILY | 40.5 | 100 | 31.6 | 62 | 0 | 11.2 | 5 |
| acai-total-araucaria | easy-clean | 47 | SAME_FAMILY | 52.7 | 50 | 55.6 | 80 | 0.8 | 6 | 11.8 |
| catharine-lima-studio | kitutes-na-mesa | 47 | SAME_FAMILY | 44.6 | 62.5 | 69.2 | 62 | 0 | 2.5 | 11.9 |
| cris-presentes-colonia-rio-grande | js-eletrica-manutencao | 47 | SAME_FAMILY | 38.5 | 100 | 33.3 | 60.2 | 0 | 6 | 7 |

## Compartilhamento de assets entre clientes

Nenhum asset percebido compartilhado entre clientes.

## Projetos

| Projeto | Score | Status | Mais parecido | Motivo | Capa | Logo | Fallback |
|---|---|---|---|---|---|---|---|
| kitutes-na-mesa | 54 | ATTENTION | liz-moraes-nail-designer (54) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| liz-moraes-nail-designer | 54 | ATTENTION | kitutes-na-mesa (54) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| bruna-diarista | 52 | ATTENTION | diego-montador-moveis (52) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| diego-montador-moveis | 52 | ATTENTION | bruna-diarista (52) | SAME_FAMILY | COVER_IS_LOGO, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| embalar-embalagens | 51 | ATTENTION | popys-conservacao-limpeza (51) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| popys-conservacao-limpeza | 51 | ATTENTION | embalar-embalagens (51) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| confeitaria-sabor-da-realeza | 50 | ATTENTION | sos-presentes-cosmeticos (50) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| eletro-solucoes-eficazes | 50 | ATTENTION | eletrovale-eletromecanica (50) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| eletrovale-eletromecanica | 50 | ATTENTION | eletro-solucoes-eficazes (50) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| miro-tech | 50 | ATTENTION | kitutes-na-mesa (50) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| r_beauty | 50 | ATTENTION | renata-beauty (50) | SAME_FAMILY | COVER_NO_FOCAL_POINT | — | — |
| renata-beauty | 50 | ATTENTION | r_beauty (50) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| sos-presentes-cosmeticos | 50 | ATTENTION | confeitaria-sabor-da-realeza (50) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| acai-total-araucaria | 49 | ATTENTION | kitutes-na-mesa (49) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| aguia-sul-sinalizacao | 49 | ATTENTION | mp-festas-eventos (49) | SAME_FAMILY | COVER_IS_LOGO, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | — | — |
| assistencia-microondas-santos | 49 | ATTENTION | liz-moraes-nail-designer (49) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | — | — |
| enoel-portas | 49 | ATTENTION | mania-de-limpeza (49) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| mania-de-limpeza | 49 | ATTENTION | enoel-portas (49) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| mp-festas-eventos | 49 | ATTENTION | aguia-sul-sinalizacao (49) | SAME_FAMILY | COVER_IS_LOGO, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| refrigeracao-maresia | 49 | ATTENTION | liz-moraes-nail-designer (49) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| angel-mix-brecho | 48 | ATTENTION | woodhouse-hamburgueres (48) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| maximos-cabeleireiros | 48 | ATTENTION | kitutes-na-mesa (48) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| woodhouse-hamburgueres | 48 | ATTENTION | angel-mix-brecho (48) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| catharine-lima-studio | 47 | ATTENTION | kitutes-na-mesa (47) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| cris-presentes-colonia-rio-grande | 47 | ATTENTION | js-eletrica-manutencao (47) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| easy-clean | 47 | ATTENTION | acai-total-araucaria (47) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| fernanda-amaral-drywall | 47 | ATTENTION | rj-servicos-drywall (47) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | — | — |
| js-eletrica-manutencao | 47 | ATTENTION | cris-presentes-colonia-rio-grande (47) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| rj-servicos-drywall | 47 | ATTENTION | fernanda-amaral-drywall (47) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| salao-da-marcia | 47 | ATTENTION | liz-moraes-nail-designer (47) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| mary-diarista | 46 | ATTENTION | liz-moraes-nail-designer (46) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| paulo-mestre-de-obras | 46 | ATTENTION | liz-moraes-nail-designer (46) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| pinturas-nunes | 46 | ATTENTION | eletro-solucoes-eficazes (46) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| studio-de-cilios | 46 | ATTENTION | liz-moraes-nail-designer (46) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| vila-da-capivara | 46 | ATTENTION | studio-de-cilios (46) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| clinica-integrada | 45 | ATTENTION | sos-presentes-cosmeticos (45) | SAME_FAMILY | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| confeitaria-chyrley | 45 | ATTENTION | acai-total-araucaria (45) | SAME_FAMILY | COVER_IS_LOGO, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| denise-gomes-psicologa | 45 | ATTENTION | liz-moraes-nail-designer (45) | SAME_FAMILY | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_PLACEHOLDER | — |
| jkl-decor | 45 | ATTENTION | moreira-auto-mecanica (45) | EXCESSIVE_COPY_SIMILARITY | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| moreira-auto-mecanica | 45 | ATTENTION | jkl-decor (45) | EXCESSIVE_COPY_SIMILARITY | COVER_IS_LOGO, COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| thays-camilla | 45 | ATTENTION | cris-presentes-colonia-rio-grande (45) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| btb-construcao | 44 | ATTENTION | popys-conservacao-limpeza (44) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| ecommerce-on | 44 | ATTENTION | mary-diarista (44) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | — | — |
| lk-alvenaria | 44 | ATTENTION | sos-presentes-cosmeticos (44) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| mimo-salgados-doces | 44 | ATTENTION | kitutes-na-mesa (44) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| ag-electrical-services | 43 | ATTENTION | lk-alvenaria (43) | SAME_FAMILY | COVER_NO_FOCAL_POINT | — | — |
| dlara-pizzaria | 43 | ATTENTION | angel-mix-brecho (43) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| dona-lucy-salgados | 43 | ATTENTION | catharine-lima-studio (43) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | — | — |
| galileu-locacao-brinquedos | 43 | ATTENTION | eletro-solucoes-eficazes (43) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| papelemi-personalizados | 43 | ATTENTION | embalar-embalagens (43) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| artesanatos-darleia-oliveira | 42 | ATTENTION | lk-alvenaria (42) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| guaratuba-atelie-presentes | 42 | ATTENTION | mirassol-delicias-caseiras (42) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| lucas-arruma-maquina-lavar | 42 | ATTENTION | aguia-sul-sinalizacao (42) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| mirassol-delicias-caseiras | 42 | ATTENTION | guaratuba-atelie-presentes (42) | SAME_FAMILY | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| simone-lacerda-vaz | 42 | ATTENTION | enoel-portas (42) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| your-brutus-burguer | 42 | ATTENTION | miro-tech (42) | SAME_FAMILY | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| centro-mega | 41 | ATTENTION | aguia-sul-sinalizacao (41) | SAME_FAMILY | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| heloa-gas | 41 | ATTENTION | catharine-lima-studio (41) | SAME_FAMILY | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| lj-cleaning | 41 | ATTENTION | galileu-locacao-brinquedos (41) | SAME_FAMILY | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| bh-barreiro-marmitas | 40 | ACCEPTABLE | your-brutus-burguer (40) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| eisenfer-tubos-acos | 40 | ACCEPTABLE | aguia-sul-sinalizacao (40) | DISTINCT | COVER_IS_LOGO, COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| estrutura-nacional | 40 | ACCEPTABLE | pinturas-nunes (40) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| no-brilho-higienizacao | 40 | ACCEPTABLE | eisenfer-tubos-acos (40) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| espaco-cih-luh | 39 | ACCEPTABLE | kitutes-na-mesa (39) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| jk-delicias-gourmet | 39 | ACCEPTABLE | pousada-azul-atlantica (39) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| manu-pasteis | 39 | ACCEPTABLE | miro-tech (39) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| pousada-azul-atlantica | 39 | ACCEPTABLE | jk-delicias-gourmet (39) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| santos-montador-de-moveis | 39 | ACCEPTABLE | kitutes-na-mesa (39) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| toquinho-de-gente-brecho | 39 | ACCEPTABLE | woodhouse-hamburgueres (39) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| auto-socorro-dentinho | 38 | ACCEPTABLE | marido-de-aluguel (38) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | — | — |
| garagem-girassol | 38 | ACCEPTABLE | aguia-sul-sinalizacao (38) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| marido-de-aluguel | 38 | ACCEPTABLE | auto-socorro-dentinho (38) | DISTINCT | COVER_IS_LOGO, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| casa-nativa | 37 | ACCEPTABLE | guaratuba-oficina-nautica (37) | DISTINCT | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| guaratuba-oficina-nautica | 37 | ACCEPTABLE | casa-nativa (37) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| lolipa-arte-em-festas | 37 | ACCEPTABLE | confeitaria-sabor-da-realeza (37) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| uberlandia-eletrica-residencial | 37 | ACCEPTABLE | bh-barreiro-marmitas (37) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| almeida-torres | 35 | ACCEPTABLE | estrutura-nacional (35) | DISTINCT | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| beto-pasteis | 35 | ACCEPTABLE | reuse-house-brecho (35) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| mirassol-conserta-celular | 35 | ACCEPTABLE | mirassol-delicias-caseiras (35) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| reuse-house-brecho | 35 | ACCEPTABLE | beto-pasteis (35) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| rm-fretes | 35 | ACCEPTABLE | marido-de-aluguel (35) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| arildo-madeiras | 34 | ACCEPTABLE | autoescola-aptos (34) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| autoescola-aptos | 34 | ACCEPTABLE | arildo-madeiras (34) | DISTINCT | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| pastelaria-route-66 | 34 | ACCEPTABLE | dona-lucy-salgados (34) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| raphael-construcoes | 34 | ACCEPTABLE | ton-e-cor (34) | DISTINCT | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_PLACEHOLDER | — |
| ton-e-cor | 34 | ACCEPTABLE | raphael-construcoes (34) | DISTINCT | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | — | — |
| guaratuba-sabores-da-baia | 32 | ACCEPTABLE | catharine-lima-studio (32) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| marmitaria-dom-diego | 31 | ACCEPTABLE | angel-mix-brecho (31) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| premium-envelopamentos | 30 | ACCEPTABLE | lolipa-arte-em-festas (30) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| cantinho-da-tia-mari | 29 | ACCEPTABLE | paulo-mestre-de-obras (29) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| hbk-iluminacao-led | 29 | ACCEPTABLE | jc-revestimentos (29) | DISTINCT | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| jc-revestimentos | 29 | ACCEPTABLE | hbk-iluminacao-led (29) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| emporio-lelecute | 28 | ACCEPTABLE | assistencia-microondas-santos (28) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | LOGO_NO_CONTRAST_VARIANT | — |
| guaratuba-reparos-residenciais | 28 | ACCEPTABLE | bh-barreiro-marmitas (28) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| adhonep-curitiba | 27 | ACCEPTABLE | r_beauty (27) | DISTINCT | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| agropet-filt | 26 | ACCEPTABLE | pousada-azul-atlantica (26) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| brecho-sao-francisco | 25 | ACCEPTABLE | toquinho-de-gente-brecho (25) | DISTINCT | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| dyzpromo | 25 | ACCEPTABLE | marido-de-aluguel (25) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH, COVER_SEVERE_CROP | — | — |
| paraiso-do-hot-dog | 25 | ACCEPTABLE | miro-tech (25) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| sscons | 25 | ACCEPTABLE | jc-revestimentos (25) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| carecas-infotec | 18 | ORIGINAL | jkl-decor (18) | DISTINCT | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| bpl-locacoes-de-brinquedos | 0 | ORIGINAL | — (0) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| bruna-oliveira-studio-de-beleza | 0 | ORIGINAL | — (0) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | — |
| delicias-da-cami | 0 | ORIGINAL | — (0) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| dona-garimpeira-brecho | 0 | SHARED_FALLBACK | — (0) | SHARED_VERTICAL_FALLBACK | COVER_MISSING, COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT, LOGO_PLACEHOLDER | comercios |
| espaco-marli-nails-guaratuba | 0 | ORIGINAL | — (0) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| infinito-spa | 0 | ORIGINAL | — (0) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| panificadora-doce-coracao-santo-antonio | 0 | ORIGINAL | — (0) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| poda-arvores-curitiba | 0 | ORIGINAL | — (0) | DISTINCT | COVER_NO_FOCAL_POINT, COVER_RATIO_MISMATCH | LOGO_NO_CONTRAST_VARIANT | — |
| relopar | 0 | ORIGINAL | — (0) | DISTINCT | COVER_IS_SOCIAL_IMAGE, COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| salgados-da-fran | 0 | ORIGINAL | — (0) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |
| toop-assados | 0 | ORIGINAL | — (0) | DISTINCT | COVER_NO_FOCAL_POINT | LOGO_NO_CONTRAST_VARIANT | — |

## Regressão

Veredito: **PASS**

Nenhuma regressão em relação à baseline.

Melhorias:
- {"kind":"COUNTER","key":"highSimilarity","label":"projetos HIGH_SIMILARITY","before":5,"after":0}
- {"kind":"MODIFIED_PROJECT","slug":"bruna-diarista","before":"HIGH_SIMILARITY","after":"ATTENTION"}
- {"kind":"MODIFIED_PROJECT","slug":"easy-clean","before":"HIGH_SIMILARITY","after":"ATTENTION"}
- {"kind":"MODIFIED_PROJECT","slug":"eisenfer-tubos-acos","before":"ATTENTION","after":"ACCEPTABLE"}
- {"kind":"MODIFIED_PROJECT","slug":"embalar-embalagens","before":"HIGH_SIMILARITY","after":"ATTENTION"}
- {"kind":"MODIFIED_PROJECT","slug":"estrutura-nacional","before":"ATTENTION","after":"ACCEPTABLE"}
- {"kind":"MODIFIED_PROJECT","slug":"maximos-cabeleireiros","before":"HIGH_SIMILARITY","after":"ATTENTION"}
- {"kind":"MODIFIED_PROJECT","slug":"no-brilho-higienizacao","before":"ATTENTION","after":"ACCEPTABLE"}
- {"kind":"MODIFIED_PROJECT","slug":"popys-conservacao-limpeza","before":"HIGH_SIMILARITY","after":"ATTENTION"}
- {"kind":"MODIFIED_PROJECT","slug":"santos-montador-de-moveis","before":"ATTENTION","after":"ACCEPTABLE"}
- {"kind":"MODIFIED_PROJECT","slug":"toquinho-de-gente-brecho","before":"ATTENTION","after":"ACCEPTABLE"}
