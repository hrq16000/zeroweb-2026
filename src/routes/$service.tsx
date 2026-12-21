import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { SERVICES } from "@/lib/services-data";

// Rota legada: somente serviços conhecidos recebem 301 para /servicos/$slug.
// Qualquer outro caminho de um segmento deve chegar ao 404 institucional.
export const Route = createFileRoute("/$service")({
  beforeLoad: ({ params }) => {
    if (!SERVICES[params.service]) throw notFound();

    throw redirect({
      to: "/servicos/$slug",
      params: { slug: params.service },
      statusCode: 301,
      replace: true,
    });
  },
  component: () => null,
});
