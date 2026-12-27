// Fonte comercial: anúncio enviado pelo operador. Nenhum dado de diretório.
// Aprovação e documentos ficam fora do repositório. Só registrar a validação.
const anuncio = <T>(valor: T) => ({ valor, confirmado: true });
const pendente = () => ({ confirmado: false });

export type Publicacao = {
  modo: "proposta" | "oficial";
  seguranca_fisica: boolean;
  aprovacaoEscrita: boolean;
  pendenciasResolvidas: boolean;
  autorizacaoPF: boolean;
  dominio: string | null;
};

export const projeto = {
  publicacao: {
    modo: "proposta",
    seguranca_fisica: true,
    aprovacaoEscrita: false,
    pendenciasResolvidas: false,
    autorizacaoPF: false,
    dominio: null,
  } as Publicacao,
  marca: anuncio("ALARMAM"),
  titulo: anuncio(["Tranquilidade pra você e", "seus clientes."]),
  celular: anuncio("(41) 99539-6941"),
  fixo: anuncio("(41) 3267-2144"),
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
  mensagens: {
    geral:
      "Olá! Vi a página da ALARMAM e quero um orçamento para o meu comércio. Tipo de loja e bairro:",
    camera: "Olá! Quero saber sobre a câmera Wi-Fi 3MP para a minha loja.",
    manutencao: "Olá! Já tenho câmeras e quero revisão/manutenção.",
  },
  pendencias: {
    razaoSocial: pendente(),
    cadastro: pendente(),
    endereco: pendente(),
    whatsapp: pendente(),
    acessoImagens: pendente(),
    instalacao: pendente(),
    modelo: pendente(),
    marcaCamera: pendente(),
    logo: pendente(),
    fotos: pendente(),
    horario: pendente(),
    responsavel: pendente(),
  },
};

export function publication(p = projeto.publicacao) {
  const oficial = p.modo === "oficial";
  if (
    oficial &&
    (!p.aprovacaoEscrita ||
      !p.pendenciasResolvidas ||
      !p.dominio ||
      !/^https:\/\/(?:[a-z0-9-]+\.)+[a-z]{2,}$/i.test(p.dominio))
  ) {
    throw new Error("Publicação exige aprovação, revisão comercial e origem HTTPS definida.");
  }
  return {
    oficial,
    origem: oficial ? p.dominio! : "https://0web.com.br",
    fisica: p.seguranca_fisica && (!oficial || p.autorizacaoPF),
  };
}

export function alarmamSitemap(p = projeto.publicacao) {
  return publication(p).oficial
    ? [{ path: "/portfolio/alarmam", changefreq: "monthly" as const, priority: "0.7" }]
    : [];
}

// Os destinos são montados no servidor. O atendimento comercial nunca
// recebe o telefone da plataforma, mesmo se o cadastro ficar incompleto.
export function contatoAlarmam(tipo: "wa" | "tel", assunto: keyof typeof projeto.mensagens) {
  const numero = tipo === "tel" ? projeto.fixo : projeto.celular;
  if (!numero.confirmado) return null;
  const destino = "55" + numero.valor.replace(/\D/g, "");
  return tipo === "tel"
    ? "tel:+" + destino
    : "https://wa.me/" + destino + "?text=" + encodeURIComponent(projeto.mensagens[assunto]);
}

export function contatoProposta(host: string) {
  return (
    "https://wa.me/" +
    host +
    "?text=" +
    encodeURIComponent("Olá, 0web! Quero conversar sobre a proposta da ALARMAM.")
  );
}
