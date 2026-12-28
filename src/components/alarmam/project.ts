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
    anuncio(["Monitoramento 24h", "Monitoramento do comércio durante o dia e a noite."]),
    anuncio(["Revisão e manutenção de CFTV", "Revisão do sistema de câmeras que você já tem."]),
    anuncio(["Controle de acesso", "Controle de quem entra e sai da loja."]),
    anuncio(["Portaria remota", "Atendimento à distância na entrada do imóvel."]),
  ],
  fisicos: [
    anuncio(["Portaria presencial", "Atendimento no próprio local de entrada."]),
    anuncio(["Rondas e vigilância", "Acompanhamento presencial das áreas do comércio."]),
  ],
};
