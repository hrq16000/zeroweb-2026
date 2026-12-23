# #719 — cobertura do gate de originalidade nativo
O runner anterior iterava 22 projetos do manifesto (14 com contrato), enquanto o catálogo nativo standalone possui páginas públicas em estado comercial draft/live/indexable. A detecção de nova publicação só lia catálogo regular.
- Reportar explicitamente cobertura governada vs BASELINE e UNCOVERED nas fontes pública regular e standalone. O sucesso dos governados não aprova os demais.
- Em nova publicação nativa, incluir candidatos live+indexable, requerer brief autoral, composição v2, fingerprint, conteúdo factual próprio e comparação perceptual real com evidências versionadas de 390/768/1440. Não alterar gates de projetos regulares ou aprovar hashes automaticamente.
- Manutenção retroativa dos nativos já publicados é incremental: nenhum PASS emprestado por existir na vitrine. As mudanças de PX360 R1/R2/R3 devem ser validadas visualmente antes de completar seu registro de composição. Nenhuma página existente despublicada pela aplicação deste gate.
- O objetivo é impedir uma nova página pública de passar por fora do gate por estar em draft comercial ou por manter uma rota independente.
