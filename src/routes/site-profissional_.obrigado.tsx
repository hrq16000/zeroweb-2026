import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { useWaFunnel } from "@/components/site/WaFunnelModal";
import { absUrl } from "@/lib/seo";

export const Route = createFileRoute("/site-profissional_/obrigado")({
  head: () => ({
    meta: [
      { title: "Pedido recebido · Site Profissional | 0WEB" },
      { name: "robots", content: "noindex,follow" },
    ],
    links: [{ rel: "canonical", href: absUrl("/site-profissional/obrigado") }],
  }),
  component: ThankYou,
});

function ThankYou() {
  const { open } = useWaFunnel();
  return (
    <main className="grid min-h-screen place-items-center bg-blue-50 px-6 text-slate-950">
      <div className="max-w-lg">
        <CheckCircle2 className="mb-6 text-blue-700" size={56} aria-hidden />
        <h1 className="font-display text-4xl font-bold">
          Recebemos seu pedido!
        </h1>
        <p className="my-6 text-lg">
          A equipe da 0WEB vai entrar em contato para entender seus objetivos e
          alinhar o conteúdo, o domínio e o prazo de publicação.
        </p>
        <p>
          Se já tiver logotipo, fotos e exemplos dos seus serviços, separe esse
          material para a conversa.
        </p>
        <button type="button" className="mt-6 block font-bold text-blue-700 underline" onClick={() => open("site-profissional-obrigado")}>Falar pelo WhatsApp</button>
        <a
          className="mt-8 inline-block font-bold text-blue-700 underline"
          href="/site-profissional"
        >
          Voltar à oferta
        </a>
      </div>
    </main>
  );
}
