// R2/R3. Shared by the interactive UI, native HTML fallback and POST validator.
export const questions = [
  "O que você precisa agora?",
  "Qual o tipo do seu negócio?",
  "Onde você atende?",
  "O que é prioridade?",
  "Como te chamamos e mandamos o diagnóstico?",
];
export const needs = [
  "Preciso de um site",
  "Já tenho, mas está fraco",
  "Quero aparecer no Google",
  "Quero vender online",
];
export const primary = [
  "Restauração",
  "Moda/Loja",
  "Serviços",
  "Saúde",
  "Beleza",
];
export const extra = [
  "Educação",
  "Construção e reformas",
  "Turismo e hospedagem",
  "Tecnologia",
  "Indústria",
  "Imóveis",
  "Transporte",
  "Comércio",
  "Profissional autônomo",
  "Outro setor",
];
export const segments = [...primary, ...extra];
export function priorities(need: string) {
  const list = [
    "Mais clientes",
    "Credibilidade",
    "Pedidos no WhatsApp",
    "Orçamentos",
  ];
  return need === needs[1] ? [...list, "Deixar rápido/profissional"] : list;
}
export function qualified(need: string, segment: string, priority: string) {
  return (
    needs.includes(need) &&
    segments.includes(segment) &&
    priorities(need).includes(priority)
  );
}
export const pair = (place: { city: string; state: string }) =>
  place.city + "/" + place.state;
