import { createFileRoute } from "@tanstack/react-router";

// Ação explícita da revisão. Sem persistência, destinatário fixo do cadastro comercial.
export const Route = createFileRoute("/pedido-acai-cremoso")({
  server: { handlers: {
    POST: async ({ request }) => {
      const origin = request.headers.get("origin");
      if (!origin || (origin !== new URL(request.url).origin && !["https://0web.com.br","https://www.0web.com.br"].includes(origin))) return new Response(null,{status:403});
      if (!request.headers.get("content-type")?.startsWith("application/x-www-form-urlencoded") || Number(request.headers.get("content-length")) > 40000) return new Response(null,{status:400});
      const text = (await request.formData()).get("resumo");
      if (typeof text !== "string" || !text.includes("*PEDIDO · Açaí Cremoso*") || !text.includes("Subtotal ") || text.length > 5000) return new Response("Revise os itens e reduza o tamanho do pedido.",{status:400});
      const { default: directory } = await import("@/config/portfolio-whatsapp.json");
      const digits = directory.contacts["acai-cremoso"].whatsapp;
      if (!/^55[0-9]{10,11}$/.test(digits)) return new Response("Atendimento indisponível.",{status:503});
      const destination = new URL("https://wa.me/" + digits);
      destination.searchParams.set("text",text);
      return new Response(null,{status:303,headers:{Location:destination.href,"Cache-Control":"private, no-store","Referrer-Policy":"no-referrer","X-Robots-Tag":"noindex"}});
    }
  }}
});
