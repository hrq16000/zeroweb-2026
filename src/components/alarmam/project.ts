// Fonte comercial: anúncio enviado pelo operador. Nenhum dado de diretório.
// Aprovação e documentos ficam fora do repositório. Só registrar a validação.
const anuncio = <T>(valor: T) => ({ valor, confirmado: true });
export const projeto = {
  seguranca_fisica: true,
  descricao: anuncio(
    "Monitoramento, câmeras e controle de acesso para comércios em Curitiba, Região Metropolitana e litoral do Paraná.",
  ),
  marca: anuncio("ALARMAM"),
  titulo: anuncio(["Tranquilidade pra você e", "seus clientes."]),
  regioes: anuncio(["Curitiba", "Região Metropolitana de Curitiba", "Litoral do Paraná"]),
  camera: anuncio("Câmera Wi-Fi 3MP"),
  giro: anuncio("360°"),
  imagem: anuncio("Imagem HD em tempo real, de dia e à noite."),
  orcamento: anuncio("Orçamento sem compromisso"),
  servicos: [
    anuncio([
      "Monitoramento 24h",
      "Acompanhamento da loja durante o expediente e depois que as portas se fecham.",
    ]),
    anuncio([
      "Revisão e manutenção de CFTV",
      "Manutenção de CFTV para quem já tem câmeras e precisa revisar a imagem ou a gravação.",
    ]),
    anuncio([
      "Controle de acesso",
      "Organize a entrada e a saída de pessoas na loja, no estoque e em áreas restritas.",
    ]),
    anuncio([
      "Portaria remota",
      "Atendimento a visitantes e fornecedores a distância, antes de liberar a entrada.",
    ]),
  ],
  fisicos: [
    anuncio([
      "Portaria presencial",
      "Recepção de quem chega ao local e conferência de acesso na portaria.",
    ]),
    anuncio([
      "Rondas e vigilância",
      "Acompanhamento presencial das áreas do comércio. Consulte o escopo e os horários no orçamento.",
    ]),
  ],
};

export const perguntas = [
  [
    "Como pedir manutenção de câmeras de segurança na Região Metropolitana de Curitiba?",
    "Escolha “Revisão e manutenção de CFTV” no orçamento. Indique o que já existe na loja. No WhatsApp, informe o bairro e quais câmeras perderam imagem ou pararam de gravar.",
  ],
  [
    "Qual a diferença entre uma câmera Wi-Fi 360° e o monitoramento 24h?",
    "A câmera permite mudar o enquadramento e acompanhar imagens em tempo real. O monitoramento é um serviço contínuo. Confirme no orçamento quais equipamentos fazem parte do serviço e quem acompanha as imagens.",
  ],
  [
    "Como controlar a entrada de funcionários e fornecedores?",
    "O controle de acesso organiza quem pode entrar em cada ambiente. Para planejar o seu, separe as entradas de clientes, os acessos ao estoque e as áreas de carga e descarga.",
  ],
  [
    "A ALARMAM atende comércios no litoral do Paraná?",
    "Sim. A área de atendimento inclui o litoral do Paraná, Curitiba e a Região Metropolitana de Curitiba (RMC). Informe a cidade do imóvel ao conversar com a equipe.",
  ],
  ["Pedir orçamento me obriga a contratar?", "Não. O orçamento é sem compromisso."],
] as const;
