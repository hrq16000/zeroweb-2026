// Public standalone URL, deliberately distinct from the native draft route.
export const jkPublicUrl = "https://jk-delicias-gourmet-0web.vercel.app/";
export const jkShareText = [
  "🍞 *JK Delícias Gourmet — cardápio do dia!* ❤️",
  "",
  "Tudo fresquinho e preparado com muito carinho! Pães caseiros, salgados, hambúrguer artesanal, mini pizzas, chinéques e gostinhos.",
  "",
  "🛍️ Escolha os sabores e as quantidades, revise sua cesta e envie seu pedido direto à JK.",
  "",
  "🌐 *Confira o cardápio e faça seu pedido:*",
  jkPublicUrl,
  "",
  "📍 Colônia Rio Grande · São José dos Pinhais — PR",
  "",
  "#JKDeliciasGourmet #PaesCaseiros #Salgados #CardapioDigital #SaoJoseDosPinhais #0WEB",
].join("\n");

export const jkFaq = [
  {
    question: "Como faço meu pedido?",
    answer:
      "Escolha os sabores e as quantidades no cardápio, confira sua cesta, informe como deseja receber, revise os dados e abra o WhatsApp com a comanda pronta. Envie a mensagem para a JK finalizar o atendimento.",
  },
  {
    question: "Posso pedir para entrega?",
    answer:
      "Sim, você pode solicitar uma entrega informando seu endereço. A JK confirma se atende à região, o valor do frete e a previsão diretamente no WhatsApp.",
  },
  {
    question: "Onde posso retirar o pedido?",
    answer:
      "A retirada pode ser combinada na Avenida Rui Barbosa, 12069, Colônia Rio Grande, São José dos Pinhais — PR. Confirme o horário e a disponibilidade com a JK antes de sair.",
  },
  {
    question: "Como funciona o pagamento?",
    answer:
      "O subtotal da cesta corresponde aos produtos escolhidos. O site não cobra nem solicita dados de cartão. Combine a forma de pagamento e o valor final, incluindo eventual frete, diretamente com a JK.",
  },
  {
    question: "O pedido já está confirmado ao abrir o WhatsApp?",
    answer:
      "Não. É preciso enviar a mensagem e aguardar a confirmação da JK, que verifica a disponibilidade dos itens e combina os detalhes do atendimento.",
  },
  {
    question: "Tenho uma dúvida sobre ingredientes ou alergênicos. O que faço?",
    answer:
      "Informe suas restrições ou dúvidas no campo de observações e peça à JK para confirmar os ingredientes e as condições de preparo antes de confirmar o pedido.",
  },
] as const;

// Curated from the published 0WEB catalog: neighborhood first, then affinity/city.
// Absolute URLs are intentional: the standalone shop has its own host.
export const jkRelated = [
  {
    slug: "cris-presentes-colonia-rio-grande",
    title: "Cris Presentes · Colônia Rio Grande",
    reason: "Mesmo bairro",
    description: "Presentes, brinquedos e papelaria.",
    location: "Colônia Rio Grande · São José dos Pinhais — PR",
  },
  {
    slug: "mimo-salgados-doces",
    title: "Mimo Salgados e Doces",
    reason: "Afinidade de serviços",
    description: "Salgados, doces e copo da felicidade.",
    location: "Costeira · São José dos Pinhais — PR",
  },
  {
    slug: "catharine-lima-studio",
    title: "Catharine Lima Studio",
    reason: "Mesma cidade",
    description: "Unhas, cílios e beleza com horário marcado.",
    location: "São José dos Pinhais — PR",
  },
] as const;
