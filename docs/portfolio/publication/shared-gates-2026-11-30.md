# Continuidade das regressões compartilhadas — #568/#573 — 30/11/2026

## Estado
- Produção e rollback preservados. PR [#574](https://github.com/hrq16000/zeroweb-2026/pull/574) isola correções compartilhadas sem misturar deltas comerciais.
- Miro Tech/S&S: títulos críticos no MotionFirstPaint existente, sem mudar os demais movimentos. Dona Lucy: derivação WebP responsiva do original, PNGs preservados. Testes de contrato incluídos. A leitura das definições e hashes dos arquivos foi conferida; CI obrigatória no SHA final.
- A execução [portfolio-gates #568](https://github.com/hrq16000/zeroweb-2026/actions/runs/46350010152) (HEAD `c93331e6`) registrou 47 falhas de visual, todas no gate de 2%; sitemap estático sem perda, tipos, testes, funis, acessibilidade e metadados aprovados. Artefato `15346404148`, digest conferido `sha256:d574c8be902d5ec6221b87794119fb9977de95c830dcd382f4032d40334405da`.
- A aprovação por hash exato em `tests/visual/approved-hashes.json` pode reprovar uma captura visualmente equivalente diante de um snapshot binário obsoleto. Não se trata de aceitar novas capturas ou mudar o limiar.

## Recuperação seletiva de referências pré-aprovadas
Para cada arquivo abaixo, o ZIP histórico já registrado em approved-hashes foi recuperado; SHA-256 do ZIP e SHA-256 dos pixels RGBA (incluindo dimensões no prefixo) foram conferidos contra a aprovação existente. Comparamos a captura atual com **a referência anterior aprovada** usando a mesma regra de diferenças RGB > 30 do script. Todos os arquivos abaixo ficaram muito aquém do limite de 2%. O arquivo binário de baseline passa a ser o PNG histórico exato já aprovado, não o screenshot do candidato atual. Nenhum hash de aprovação, limiar, script, máscara ou política de CI é modificado. A validação visual atual ainda deve rodar no SHA final.

| Baseline (histórica recuperada) | Diff reportado com baseline anterior | Diff real vs aprovação prévia | Fonte previamente aprovada (run/artifact) |
| --- | ---: | ---: | --- |
| acai-total-araucaria-desktop.png | 83.35% | 0.0% (0 px) | [36611714260](https://github.com/hrq16000/zeroweb-2026/actions/runs/36611714260) · 11055032005 |
| acai-total-araucaria-tablet.png | 83.89% | 0.003558% (33 px) | [36611714260](https://github.com/hrq16000/zeroweb-2026/actions/runs/36611714260) · 11055032005 |
| confeitaria-chyrley-tablet.png | 81.99% | 0.00895% (83 px) | [36958485790](https://github.com/hrq16000/zeroweb-2026/actions/runs/36958485790) · 11207650268 |
| confeitaria-chyrley-mobile.png | 77.02% | 0.0% (0 px) | [36958485790](https://github.com/hrq16000/zeroweb-2026/actions/runs/36958485790) · 11207650268 |
| ag-electrical-services-tablet.png | 98.59% | 0.011645% (108 px) | [36505601849](https://github.com/hrq16000/zeroweb-2026/actions/runs/36505601849) · 11009260617 |
| eisenfer-tubos-acos-tablet.png | 57.58% | 0.008518% (79 px) | [36971970370](https://github.com/hrq16000/zeroweb-2026/actions/runs/36971970370) · 11211208947 |
| aguia-sul-sinalizacao-tablet.png | 66.39% | 0.001186% (11 px) | [36806877418](https://github.com/hrq16000/zeroweb-2026/actions/runs/36806877418) · 11137234207 |
| portfolio-index-tablet.png | 35.45% | 0.000216% (2 px) | [46169471881](https://github.com/hrq16000/zeroweb-2026/actions/runs/46169471881) · 15273690741 |
| mp-festas-eventos-desktop.png | 93.97% | 0.0% (0 px) | [37175079144](https://github.com/hrq16000/zeroweb-2026/actions/runs/37175079144) · 11292554869 |
| mp-festas-eventos-tablet.png | 95.46% | 0.002588% (24 px) | [37175079144](https://github.com/hrq16000/zeroweb-2026/actions/runs/37175079144) · 11292554869 |
| renata-beauty-tablet.png | 4.93% | 0.02728% (253 px) | [37938747697](https://github.com/hrq16000/zeroweb-2026/actions/runs/37938747697) · 11621450711 |
| no-brilho-higienizacao-tablet.png | 100.00% | 0.020272% (188 px) | [37262873628](https://github.com/hrq16000/zeroweb-2026/actions/runs/37262873628) · 11325685355 |
| no-brilho-higienizacao-mobile.png | 100.00% | 0.0% (0 px) | [37262873628](https://github.com/hrq16000/zeroweb-2026/actions/runs/37262873628) · 11325685355 |
| salao-da-marcia-tablet.png | 70.06% | 0.0124% (115 px) | [37329649765](https://github.com/hrq16000/zeroweb-2026/actions/runs/37329649765) · 11353284510 |
| mary-diarista-tablet.png | 19.11% | 0.040651% (377 px) | [37358506629](https://github.com/hrq16000/zeroweb-2026/actions/runs/37358506629) · 11365229005 |

### Integridade dos artefatos
- acai-total-araucaria: sha256:2f5be72580b62dfdcda1a5647109075c2cc75017fcf1a99f4d0cc1fb05dcfdd8; HEAD `6951ddcbd4dd13515377b5b88cb1891dcc31a8ad`.
- confeitaria-chyrley: sha256:8cccb067301dced33306ee3a04173efc7dfdd17bf6f45e2037caf11184a7797c; HEAD `ad9bd2e9d5530b611ba3e354cd3a96c22bff228b`.
- ag-electrical-services: sha256:4a60d9f29c34191462fcb29e3a120feb1904aea97c67cd097649a92c6cc9570d; HEAD `f4fb77e3383a0fd44befa01c34b1f7ee2709ca51`.
- eisenfer-tubos-acos: sha256:6a0ea5b3386e63880ce763b60975cb12ad81183eb8bb3a6f28e7743facfa8e47; HEAD `6f555cc23c5361d304ea55e663ce3e1e6abb0f85`.
- aguia-sul-sinalizacao: sha256:5adb93734f9901e49d4c92e88bd23a3f544a4c4be5b0d8d15eb3d8e24c0b1e7f; HEAD `dcf2a8b6a5a369d8c08f322ebd92a8b493638db1`.
- portfolio-index: sha256:0583dd7ae84930142366e5c182ef47c3971ce99332e6d38ed5bde836b30ab65e; HEAD `fa8c9bf50314828421b44bfeb10cd71dfde1dd50`.
- mp-festas-eventos: sha256:bbf1aae70d69bbc02dc290095b1e2af001c895590b41be9ffc54d85c2181fa9c; HEAD `20d94d16044a4b9e01322fe4203b3f990563b827`.
- renata-beauty: sha256:59bf71d070fdbff9612ba76cb01ff7dacf850d0ad1d0a47d32f69e6bb0845cf5; HEAD `ff996368c220af7fa068ab5c20f1dd228e847461`.
- no-brilho-higienizacao: sha256:545fcd706c83868cb212043bb017a4e79c247046ac673e0db49e1e9330e22c95; HEAD `3e1a91af011f033519c0c99fe87902e06b395cf3`.
- salao-da-marcia: sha256:6ddf339526e3559a41df8b93d151065d413549f15731aad6cc048d5172de3d4d; HEAD `e7ceaac71991b1b548fbc7c53333e0f3f6dad4f9`.
- mary-diarista: sha256:5d0c3ab03c828faef4be48ce8974bc0b4cf4f23be4c2ecf81fc1aa6d47608f9c; HEAD `a04111113ec9aa2551a56c61d449cbe9d32b0f43`.

## Pendências / HOLD
- Restam 32 diferenças da execução consultada **sem recuperação aprovada** neste delta: dyzpromo-desktop.png, studio-de-cilios-desktop.png, refrigeracao-maresia-desktop.png, lk-alvenaria-desktop.png, lucas-arruma-maquina-lavar-desktop.png, espaco-cih-luh-desktop.png, diego-montador-moveis-desktop.png, eletrovale-eletromecanica-desktop.png, eletro-solucoes-eficazes-desktop.png, paulo-mestre-de-obras-desktop.png, home-tablet.png, marido-de-aluguel-tablet.png, refrigeracao-maresia-tablet.png, lk-alvenaria-tablet.png, lucas-arruma-maquina-lavar-tablet.png, studio-de-cilios-tablet.png, paulo-mestre-de-obras-tablet.png, espaco-cih-luh-tablet.png, diego-montador-moveis-tablet.png, eletrovale-eletromecanica-tablet.png, eletro-solucoes-eficazes-tablet.png, home-mobile.png, refrigeracao-maresia-mobile.png, studio-de-cilios-mobile.png, lk-alvenaria-mobile.png, lucas-arruma-maquina-lavar-mobile.png, paulo-mestre-de-obras-mobile.png, ecommerce-on-mobile.png, espaco-cih-luh-mobile.png, diego-montador-moveis-mobile.png, eletrovale-eletromecanica-mobile.png, eletro-solucoes-eficazes-mobile.png. Não atualizar essas baselines por conveniência; revisar runtime, evidência de aprovação individual e ambiente. Ecommerce On mobile e Refrigeração Maresia divergem também da referência aprovada e foram excluídos. Nenhuma afirmação de aprovação global.
- Aguardar todos os workflows do novo HEAD, conciliar #568/#573 exclusivamente após gate verde, manter os estados comerciais e o canonical apex. Confirmar publicação no domínio e preservar rollback somente após homologação.
- Sem Lovable, Max, execução de fila, DNS, bancos, novas dependências ou serviços.
