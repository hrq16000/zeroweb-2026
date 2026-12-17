import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";
import { VidracariaCaliforniaDemoPage } from "@/components/site/VidracariaCaliforniaDemoPage";
import { VIDRACARIA_SLUG, vidracariaIsOperational } from "@/lib/vidracaria-launch";

const VidracariaOperationalPage = lazy(() => import("@/components/portfolio/VidracariaOperationalPage"));

const url = "https://0web.com.br/portfolio/vidracaria-california";
const title = "Vidraçaria Califórnia no Bairro Alto | Demonstração 0WEB";
const description = "Estudo independente da 0WEB para uma vidraçaria no Bairro Alto, Curitiba. Experimente a simulação de orçamento sem enviar dados à loja.";
const image = "https://0web.com.br/images/vidracaria-california/capa-demonstracao.jpg";

export const Route = createFileRoute("/portfolio/vidracaria-california")({
  loader: async () => {
    const { getManagedProject } = await import("@/lib/portfolio-managed.functions");
    const project = await getManagedProject({ data: { slug: VIDRACARIA_SLUG } });
    return { project: vidracariaIsOperational(project) ? project : null };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    const pageTitle = project?.seoTitle || title;
    const pageDescription = project?.seoDescription || description;
    return {
      meta: [
        { title: pageTitle },
        { name: "description", content: pageDescription },
        { name: "robots", content: "index,follow,max-image-preview:large" },
        { property: "og:type", content: "website" },
        { property: "og:locale", content: "pt_BR" },
        { property: "og:title", content: pageTitle },
        { property: "og:description", content: pageDescription },
        { property: "og:url", content: url },
        { property: "og:image", content: image },
        { property: "og:image:alt", content: "Ilustração editorial de painéis de vidro" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: pageTitle },
        { name: "twitter:description", content: pageDescription },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          "@id": url + "#webpage",
          url,
          name: pageTitle,
          description: pageDescription,
          inLanguage: "pt-BR",
          ...(project ? {} : { genre: "Portfólio demonstrativo, não é o site oficial do estabelecimento" }),
          publisher: { "@type": "Organization", name: "0WEB", url: "https://0web.com.br" },
        }),
      }],
    };
  },
  component: function VidracariaPage() {
    const { project } = Route.useLoaderData();
    return project ? (
      <Suspense fallback={<main aria-busy="true" className="min-h-dvh" />}>
        <VidracariaOperationalPage project={project} />
      </Suspense>
    ) : <VidracariaCaliforniaDemoPage />;
  },
});
