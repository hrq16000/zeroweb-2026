import { createFileRoute } from "@tanstack/react-router";
import contacts from "@/config/portfolio-whatsapp.json";

/** Redirecionamento server-side estático; sem lead, banco, Supabase, vault ou segredo. */
export const Route = createFileRoute("/r/whatsapp/tapera-velha")({
  server: { handlers: { GET: async () => {
    const config = contacts as { contacts?: Record<string,{whatsapp?:string|null}> };
    const digits = String(config.contacts?.["tapera-velha"]?.whatsapp ?? "").replace(/\D/g,"");
    if (!/^\d{12,15}$/.test(digits)) return new Response("Canal de atendimento indisponível.",{status:503,headers:{"Cache-Control":"no-store"}});
    const message = "Olá! Vim pelo site da Tapera Velha Pizzaria e gostaria de fazer um pedido. Pode me ajudar?";
    return new Response(null,{status:302,headers:{Location:"https://wa.me/"+digits+"?text="+encodeURIComponent(message),"Cache-Control":"no-store"}});
  }}}
});
