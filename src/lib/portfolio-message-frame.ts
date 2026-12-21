// Institutional copy only. Business answers, prices and destination stay with each funnel.
export const portfolioCompliment = "✨ A página é linda, parabéns! Encontrei exatamente o que procurava.";
const offerUrl = "https://0web.com.br/servicos/criacao-de-sites";
const showcaseHosts = new Set(["0web.com.br", "www.0web.com.br"]);

export function portfolioMessageFrame(pageUrl: string | null | undefined, locale: "pt-BR" | "es-CL" = "pt-BR") {
  let url: URL | undefined;
  try {
    const input = new URL(pageUrl ?? "");
    if (input.protocol === "https:" && !input.username && !input.password &&
        input.origin.length + input.pathname.length <= 300 && !/%0[ad]/i.test(input.pathname)) {
      input.search = "";
      input.hash = "";
      if (showcaseHosts.has(input.hostname) && /^\/portfolio\/[^/]+\/?$/.test(input.pathname)) {
        url = new URL(input.pathname.replace(/\/$/, ""), "https://0web.com.br");
      } else {
        url = input;
      }
    }
  } catch { /* An unknown origin must not insert a fabricated page or offer. */ }
  const spanish = locale === "es-CL";
  const showcase = Boolean(url && showcaseHosts.has(url.hostname) && /^\/portfolio\/[^/]+$/.test(url.pathname));
  return {
    opening: [
      ...(url ? [`🔗 ${spanish ? "Enlace completo" : "URL completa"}: ${url.href}`] : []),
      ...(showcase ? [spanish ? "✨ ¡La página es hermosa, felicitaciones! Encontré justo lo que buscaba." : portfolioCompliment] : []),
    ],
    footer: showcase ? ["", "——",
      spanish
        ? "Sitio creado por 0WEB. Ten tu página con dominio propio, diseño exclusivo y un formulario para pedidos, reservas o cotizaciones."
        : "Site criado pela 0WEB. Tenha sua página com domínio próprio, design exclusivo e um funil para receber pedidos, agendamentos ou orçamentos.",
      `${spanish ? "Conoce más" : "Conheça"}: ${offerUrl}`,
    ].join("\n") : "",
  };
}
