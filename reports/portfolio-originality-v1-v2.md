# Originalidade — V1 x V2 (fingerprint de assets)

A v2 identifica assets por **conteúdo real** (hash), **referência canônica** e
perfil de mídia. Nome de arquivo (`hero.jpg`, `logo.svg`) deixou de ser prova
de duplicação. Queda de score aqui é **METRIC_CORRECTION**, não melhoria de
originalidade: nenhuma página pública mudou.

| Métrica | V1 | V2 |
|---|---|---|
| CLONES | 0 | 0 |
| HIGH_SIMILARITY | 0 | 0 |
| PROJECTS_OVER_60 | 0 | 0 |
| CLUSTERS | 0 | 0 |

| Projeto | Nearest V1 | Nearest V2 | V1 | V2 | Delta | Mudou vizinho? | Motivo | ASSET V1 | ASSET V2 |
|---|---|---|---|---|---|---|---|---|---|
| brecho-sao-francisco | toquinho-de-gente-brecho | toquinho-de-gente-brecho | 32 | 25 | -7 | não | METRIC_CORRECTION | 100 | 15 |
| angel-mix-brecho | woodhouse-hamburgueres | woodhouse-hamburgueres | 54 | 48 | -6 | não | METRIC_CORRECTION | 100 | 15 |
| hbk-iluminacao-led | jc-revestimentos | jc-revestimentos | 35 | 29 | -6 | não | METRIC_CORRECTION | 66.7 | 12 |
| jc-revestimentos | hbk-iluminacao-led | hbk-iluminacao-led | 35 | 29 | -6 | não | METRIC_CORRECTION | 66.7 | 12 |
| marmitaria-dom-diego | angel-mix-brecho | angel-mix-brecho | 37 | 31 | -6 | não | METRIC_CORRECTION | 100 | 15 |
| raphael-construcoes | ton-e-cor | ton-e-cor | 40 | 34 | -6 | não | METRIC_CORRECTION | 100 | 10 |
| ton-e-cor | raphael-construcoes | raphael-construcoes | 40 | 34 | -6 | não | METRIC_CORRECTION | 100 | 10 |
| toquinho-de-gente-brecho | woodhouse-hamburgueres | woodhouse-hamburgueres | 45 | 39 | -6 | não | METRIC_CORRECTION | 100 | 15 |
| woodhouse-hamburgueres | angel-mix-brecho | angel-mix-brecho | 54 | 48 | -6 | não | METRIC_CORRECTION | 100 | 15 |
| beto-pasteis | reuse-house-brecho | reuse-house-brecho | 39 | 35 | -4 | não | METRIC_CORRECTION | 100 | 15 |
| lj-cleaning | galileu-locacao-brinquedos | galileu-locacao-brinquedos | 45 | 41 | -4 | não | METRIC_CORRECTION | 100 | 15 |
| maximos-cabeleireiros | kitutes-na-mesa | kitutes-na-mesa | 52 | 48 | -4 | não | METRIC_CORRECTION | 100 | 15 |
| no-brilho-higienizacao | lucas-arruma-maquina-lavar | eisenfer-tubos-acos | 44 | 40 | -4 | SIM | METRIC_CORRECTION | 100 | 4.3 |
| reuse-house-brecho | beto-pasteis | beto-pasteis | 39 | 35 | -4 | não | METRIC_CORRECTION | 100 | 15 |
| uberlandia-eletrica-residencial | bh-barreiro-marmitas | bh-barreiro-marmitas | 41 | 37 | -4 | não | METRIC_CORRECTION | 100 | 15 |
| carecas-infotec | jkl-decor | jkl-decor | 21 | 18 | -3 | não | METRIC_CORRECTION | 9.1 | 6.7 |
| casa-nativa | guaratuba-oficina-nautica | guaratuba-oficina-nautica | 40 | 37 | -3 | não | METRIC_CORRECTION | 100 | 15 |
| dlara-pizzaria | angel-mix-brecho | angel-mix-brecho | 46 | 43 | -3 | não | METRIC_CORRECTION | 100 | 15 |
| enoel-portas | mania-de-limpeza | mania-de-limpeza | 52 | 49 | -3 | não | METRIC_CORRECTION | 100 | 15 |
| guaratuba-atelie-presentes | mirassol-delicias-caseiras | mirassol-delicias-caseiras | 45 | 42 | -3 | não | METRIC_CORRECTION | 100 | 15 |
| guaratuba-oficina-nautica | casa-nativa | casa-nativa | 40 | 37 | -3 | não | METRIC_CORRECTION | 100 | 15 |
| guaratuba-reparos-residenciais | bh-barreiro-marmitas | bh-barreiro-marmitas | 31 | 28 | -3 | não | METRIC_CORRECTION | 100 | 15 |
| guaratuba-sabores-da-baia | uberlandia-eletrica-residencial | catharine-lima-studio | 35 | 32 | -3 | SIM | METRIC_CORRECTION | 100 | 3 |
| jk-delicias-gourmet | pousada-azul-atlantica | delicias-da-cami | 42 | 39 | -3 | SIM | METRIC_CORRECTION | 0 | 3.8 |
| jkl-decor | moreira-auto-mecanica | moreira-auto-mecanica | 48 | 45 | -3 | não | METRIC_CORRECTION | 16.7 | 12.5 |
| mania-de-limpeza | enoel-portas | enoel-portas | 52 | 49 | -3 | não | METRIC_CORRECTION | 100 | 15 |
| manu-pasteis | miro-tech | miro-tech | 42 | 39 | -3 | não | METRIC_CORRECTION | 75 | 2.1 |
| mirassol-conserta-celular | mirassol-delicias-caseiras | mirassol-delicias-caseiras | 38 | 35 | -3 | não | METRIC_CORRECTION | 100 | 15 |
| mirassol-delicias-caseiras | guaratuba-atelie-presentes | guaratuba-atelie-presentes | 45 | 42 | -3 | não | METRIC_CORRECTION | 100 | 15 |
| moreira-auto-mecanica | jkl-decor | jkl-decor | 48 | 45 | -3 | não | METRIC_CORRECTION | 16.7 | 12.5 |
| pousada-azul-atlantica | jk-delicias-gourmet | jk-delicias-gourmet | 42 | 39 | -3 | não | METRIC_CORRECTION | 0 | 5.6 |
| confeitaria-sabor-da-realeza | miro-tech | sos-presentes-cosmeticos | 52 | 50 | -2 | SIM | METRIC_CORRECTION | 100 | 5 |
| denise-gomes-psicologa | liz-moraes-nail-designer | liz-moraes-nail-designer | 47 | 45 | -2 | não | METRIC_CORRECTION | 60 | 7.5 |
| eletro-solucoes-eficazes | eletrovale-eletromecanica | eletrovale-eletromecanica | 52 | 50 | -2 | não | METRIC_CORRECTION | 37.5 | 9 |
| eletrovale-eletromecanica | eletro-solucoes-eficazes | eletro-solucoes-eficazes | 52 | 50 | -2 | não | METRIC_CORRECTION | 37.5 | 9 |
| galileu-locacao-brinquedos | lj-cleaning | eletro-solucoes-eficazes | 45 | 43 | -2 | SIM | METRIC_CORRECTION | 100 | 5 |
| lucas-arruma-maquina-lavar | no-brilho-higienizacao | aguia-sul-sinalizacao | 44 | 42 | -2 | SIM | METRIC_CORRECTION | 100 | 1.9 |
| miro-tech | confeitaria-sabor-da-realeza | kitutes-na-mesa | 52 | 50 | -2 | SIM | METRIC_CORRECTION | 100 | 2.1 |
| pinturas-nunes | eletro-solucoes-eficazes | eletro-solucoes-eficazes | 48 | 46 | -2 | não | METRIC_CORRECTION | 37.5 | 9 |
| artesanatos-darleia-oliveira | thays-camilla | lk-alvenaria | 43 | 42 | -1 | SIM | METRIC_CORRECTION | 100 | 7.5 |
| assistencia-microondas-santos | liz-moraes-nail-designer | liz-moraes-nail-designer | 50 | 49 | -1 | não | METRIC_CORRECTION | 42.9 | 7.5 |
| bh-barreiro-marmitas | uberlandia-eletrica-residencial | your-brutus-burguer | 41 | 40 | -1 | SIM | METRIC_CORRECTION | 100 | 5 |
| btb-construcao | popys-conservacao-limpeza | popys-conservacao-limpeza | 45 | 44 | -1 | não | METRIC_CORRECTION | 37.5 | 15 |
| clinica-integrada | sos-presentes-cosmeticos | sos-presentes-cosmeticos | 46 | 45 | -1 | não | METRIC_CORRECTION | 27.3 | 6 |
| eisenfer-tubos-acos | no-brilho-higienizacao | aguia-sul-sinalizacao | 41 | 40 | -1 | SIM | METRIC_CORRECTION | 11.1 | 3 |
| fernanda-amaral-drywall | rj-servicos-drywall | rj-servicos-drywall | 48 | 47 | -1 | não | METRIC_CORRECTION | 9.1 | 3.3 |
| kitutes-na-mesa | liz-moraes-nail-designer | liz-moraes-nail-designer | 55 | 54 | -1 | não | METRIC_CORRECTION | 40 | 9 |
| liz-moraes-nail-designer | kitutes-na-mesa | kitutes-na-mesa | 55 | 54 | -1 | não | METRIC_CORRECTION | 40 | 9 |
| lk-alvenaria | clinica-integrada | sos-presentes-cosmeticos | 45 | 44 | -1 | SIM | METRIC_CORRECTION | 37.5 | 3.3 |
| lolipa-arte-em-festas | confeitaria-sabor-da-realeza | confeitaria-sabor-da-realeza | 38 | 37 | -1 | não | METRIC_CORRECTION | 20 | 7.5 |
| mary-diarista | liz-moraes-nail-designer | liz-moraes-nail-designer | 47 | 46 | -1 | não | METRIC_CORRECTION | 14.3 | 2.1 |
| mimo-salgados-doces | kitutes-na-mesa | kitutes-na-mesa | 45 | 44 | -1 | não | METRIC_CORRECTION | 14.3 | 5 |
| papelemi-personalizados | embalar-embalagens | embalar-embalagens | 44 | 43 | -1 | não | METRIC_CORRECTION | 28.6 | 3.8 |
| paraiso-do-hot-dog | refrigeracao-maresia | miro-tech | 26 | 25 | -1 | SIM | METRIC_CORRECTION | 33.3 | 2.1 |
| premium-envelopamentos | lolipa-arte-em-festas | lolipa-arte-em-festas | 31 | 30 | -1 | não | METRIC_CORRECTION | 27.3 | 6.4 |
| refrigeracao-maresia | liz-moraes-nail-designer | liz-moraes-nail-designer | 50 | 49 | -1 | não | METRIC_CORRECTION | 37.5 | 3.8 |
| rj-servicos-drywall | fernanda-amaral-drywall | fernanda-amaral-drywall | 48 | 47 | -1 | não | METRIC_CORRECTION | 9.1 | 3.3 |
| simone-lacerda-vaz | enoel-portas | enoel-portas | 43 | 42 | -1 | não | METRIC_CORRECTION | 42.9 | 6 |
| studio-de-cilios | vila-da-capivara | liz-moraes-nail-designer | 47 | 46 | -1 | SIM | METRIC_CORRECTION | 18.8 | 1.9 |
| vila-da-capivara | studio-de-cilios | studio-de-cilios | 47 | 46 | -1 | não | METRIC_CORRECTION | 18.8 | 3 |
| acai-total-araucaria | kitutes-na-mesa | kitutes-na-mesa | 49 | 49 | 0 | não | UNCHANGED | 0 | 6 |
| adhonep-curitiba | r_beauty | r_beauty | 27 | 27 | 0 | não | UNCHANGED | 0 | 9 |
| ag-electrical-services | lk-alvenaria | lk-alvenaria | 43 | 43 | 0 | não | UNCHANGED | 0 | 3.2 |
| agropet-filt | delicias-da-cami | delicias-da-cami | 36 | 36 | 0 | não | UNCHANGED | 0 | 9 |
| aguia-sul-sinalizacao | mp-festas-eventos | mp-festas-eventos | 49 | 49 | 0 | não | UNCHANGED | 0 | 2.5 |
| almeida-torres | estrutura-nacional | estrutura-nacional | 35 | 35 | 0 | não | UNCHANGED | 16.7 | 6 |
| arildo-madeiras | autoescola-aptos | autoescola-aptos | 34 | 34 | 0 | não | UNCHANGED | 7.1 | 0 |
| auto-socorro-dentinho | marido-de-aluguel | marido-de-aluguel | 38 | 38 | 0 | não | UNCHANGED | 0 | 2.5 |
| autoescola-aptos | arildo-madeiras | arildo-madeiras | 34 | 34 | 0 | não | UNCHANGED | 7.1 | 0 |
| bpl-locacoes-de-brinquedos | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| bruna-oliveira-studio-de-beleza | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| cantinho-da-tia-mari | paulo-mestre-de-obras | paulo-mestre-de-obras | 29 | 29 | 0 | não | UNCHANGED | 0 | 5 |
| catharine-lima-studio | kitutes-na-mesa | kitutes-na-mesa | 47 | 47 | 0 | não | UNCHANGED | 0 | 2.5 |
| centro-mega | aguia-sul-sinalizacao | aguia-sul-sinalizacao | 41 | 41 | 0 | não | UNCHANGED | 0 | 2.5 |
| confeitaria-chyrley | acai-total-araucaria | acai-total-araucaria | 45 | 45 | 0 | não | UNCHANGED | 9.1 | 4.3 |
| cris-presentes-colonia-rio-grande | js-eletrica-manutencao | js-eletrica-manutencao | 47 | 47 | 0 | não | UNCHANGED | 14.3 | 6 |
| dona-garimpeira-brecho | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| dona-lucy-salgados | bruna-diarista | catharine-lima-studio | 43 | 43 | 0 | SIM | UNCHANGED | 10 | 0 |
| dyzpromo | marido-de-aluguel | marido-de-aluguel | 25 | 25 | 0 | não | UNCHANGED | 0 | 1.7 |
| easy-clean | acai-total-araucaria | acai-total-araucaria | 47 | 47 | 0 | não | UNCHANGED | 11.1 | 6 |
| ecommerce-on | mary-diarista | mary-diarista | 44 | 44 | 0 | não | UNCHANGED | 20 | 3.8 |
| embalar-embalagens | popys-conservacao-limpeza | popys-conservacao-limpeza | 51 | 51 | 0 | não | UNCHANGED | 0 | 4.3 |
| emporio-lelecute | assistencia-microondas-santos | assistencia-microondas-santos | 28 | 28 | 0 | não | UNCHANGED | 0 | 2.1 |
| espaco-cih-luh | kitutes-na-mesa | kitutes-na-mesa | 39 | 39 | 0 | não | UNCHANGED | 0 | 4.3 |
| espaco-marli-nails-guaratuba | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| estrutura-nacional | pinturas-nunes | pinturas-nunes | 40 | 40 | 0 | não | UNCHANGED | 25 | 9 |
| garagem-girassol | aguia-sul-sinalizacao | aguia-sul-sinalizacao | 38 | 38 | 0 | não | UNCHANGED | 0 | 2.1 |
| heloa-gas | catharine-lima-studio | catharine-lima-studio | 41 | 41 | 0 | não | UNCHANGED | 0 | 3 |
| infinito-spa | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| js-eletrica-manutencao | cris-presentes-colonia-rio-grande | cris-presentes-colonia-rio-grande | 47 | 47 | 0 | não | UNCHANGED | 14.3 | 6 |
| marido-de-aluguel | auto-socorro-dentinho | auto-socorro-dentinho | 38 | 38 | 0 | não | UNCHANGED | 0 | 2.5 |
| mp-festas-eventos | aguia-sul-sinalizacao | aguia-sul-sinalizacao | 49 | 49 | 0 | não | UNCHANGED | 0 | 2.5 |
| panificadora-doce-coracao-santo-antonio | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| pastelaria-route-66 | dona-lucy-salgados | dona-lucy-salgados | 34 | 34 | 0 | não | UNCHANGED | 0 | 3.3 |
| poda-arvores-curitiba | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| popys-conservacao-limpeza | embalar-embalagens | embalar-embalagens | 51 | 51 | 0 | não | UNCHANGED | 0 | 4.3 |
| r_beauty | renata-beauty | renata-beauty | 50 | 50 | 0 | não | UNCHANGED | 14.3 | 7.5 |
| relopar | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| renata-beauty | r_beauty | r_beauty | 50 | 50 | 0 | não | UNCHANGED | 14.3 | 7.5 |
| rm-fretes | marido-de-aluguel | marido-de-aluguel | 35 | 35 | 0 | não | UNCHANGED | 0 | 1.7 |
| salao-da-marcia | liz-moraes-nail-designer | liz-moraes-nail-designer | 47 | 47 | 0 | não | UNCHANGED | 7.1 | 1.9 |
| salgados-da-fran | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| santos-montador-de-moveis | kitutes-na-mesa | kitutes-na-mesa | 39 | 39 | 0 | não | UNCHANGED | 11.1 | 7.5 |
| sos-presentes-cosmeticos | confeitaria-sabor-da-realeza | confeitaria-sabor-da-realeza | 50 | 50 | 0 | não | UNCHANGED | 7.7 | 5 |
| sscons | jc-revestimentos | jc-revestimentos | 25 | 25 | 0 | não | UNCHANGED | 13.3 | 3.3 |
| thays-camilla | cris-presentes-colonia-rio-grande | cris-presentes-colonia-rio-grande | 45 | 45 | 0 | não | UNCHANGED | 0 | 6 |
| toop-assados | — | — | 0 | 0 | 0 | não | UNCHANGED | null | null |
| your-brutus-burguer | miro-tech | miro-tech | 42 | 42 | 0 | não | UNCHANGED | 0 | 4.3 |
| bruna-diarista | diego-montador-moveis | diego-montador-moveis | 51 | 52 | 1 | não | METRIC_SENSITIVITY | 0 | 2.5 |
| delicias-da-cami | jk-delicias-gourmet | jk-delicias-gourmet | 38 | 39 | 1 | não | METRIC_SENSITIVITY | 0 | 3.8 |
| diego-montador-moveis | bruna-diarista | bruna-diarista | 51 | 52 | 1 | não | METRIC_SENSITIVITY | 0 | 2.5 |
| paulo-mestre-de-obras | liz-moraes-nail-designer | liz-moraes-nail-designer | 45 | 46 | 1 | não | METRIC_SENSITIVITY | 0 | 1.7 |
