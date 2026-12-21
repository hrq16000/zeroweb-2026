# Pousada Azul Atlântica — áudio ambiente e política de reprodução

**Protocolo:** `0WEB-PORTFOLIO-AZUL-ATLANTICA-20261215-R2-CINEMATIC-EXPERIENCE`

## Ativo de áudio

- Faixa: **Waterside Soft Lake Lite Waves**
- Criador: **CapaholiczSFX**
- Origem: [Pixabay — página oficial do efeito](https://pixabay.com/sound-effects/nature-waterside-soft-lake-lite-waves-402561/)
- Licença informada pela página: **Pixabay Content License** (a página descreve o efeito como gratuito para uso).
- Arquivo fornecido pelo responsável do projeto: MP3, aproximadamente 85,94 s, estéreo, 44,1 kHz.
- Entrega pública: Cloudinary, `pousada-azul-atlantica/audio/mar-e-brisa-ambiente.mp3`.
- Uso: ambiência costeira de ondas e água; não é trilha musical adicional.

## Comportamento esperado

1. Ao entrar na página, tentar iniciar a faixa automaticamente, sem som abrupto.
2. Iniciar em **4%** do volume do elemento (sem autoplay silencioso) e fazer fade-in progressivo até **58%** em 3,6 s. O próprio arquivo já começa com baixa intensidade e cresce naturalmente.
3. Repetir em loop; o trecho final também apresenta baixa intensidade, evitando uma transição brusca.
4. Exibir controle discreto e persistente no cabeçalho para ligar/desligar o som.
5. Se a política do navegador bloquear autoplay audível, manter o controle em estado “Ativar som do mar” e iniciar automaticamente no primeiro gesto do visitante (toque/clique/tecla) fora do próprio controle. O visitante não precisa procurar ou copiar nenhum comando.
6. Ao pausar, parar a reprodução; ao sair da rota, pausar e limpar a animação de volume.
7. Não aplicar áudio global a outros portfólios ou páginas.

## Limite de plataforma

Chrome, Safari e outros navegadores podem bloquear reprodução audível iniciada sem gesto do usuário, dependendo das permissões, do histórico de engajamento e das preferências locais. A página deve sempre tentar autoplay, detectar a rejeição de `play()` e oferecer fallback funcional. Não tentar contornar a política do navegador.

## Performance e acessibilidade

- Elemento de áudio com `preload="none"`; a tentativa de reprodução inicia o carregamento, sem bloquear SSR ou renderização.
- Sem player nativo intrusivo; controle próprio com nome acessível, estado `aria-pressed` e suporte a teclado.
- Sem autoplay global; o áudio existe apenas enquanto a página da pousada está montada.
- O som é suave, com volume limitado pelo elemento e fade-in; o visitante pode desligá-lo a qualquer momento.

## Nota de licença

A página de origem identifica o áudio como utilizável sob a Pixabay Content License. Manter o link e o nome do criador registrados junto ao ativo; confirmar os termos atuais da licença antes de reutilizar o arquivo em outros projetos ou contextos.
