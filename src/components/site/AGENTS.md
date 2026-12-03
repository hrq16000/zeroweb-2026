## Home (/) — motion e 3D isolados

- A camada de motion/3D da Home vive só em `src/components/site/HomeAgencyMotion.tsx` + `home-agency-motion.css` (classes `ha-*`). Não importar componentes/estilos `home2-*`/`home3-*` na Home nem o inverso — as três homes evoluem isoladas por decisão do proprietário.
- 3D da Home é CSS 3D (perspective/preserve-3d), sem WebGL/Three.js — preserva o orçamento de performance institucional.
