import { absUrl } from "@/lib/seo";
import { SEGMENT_HUB, type SegmentEditorial, type CityEditorial } from "./segment-portal";
export function segmentPortalHead(segment: SegmentEditorial, city?: CityEditorial) {
  const name = segment.name + (city ? " em " + city.name + " (" + city.uf + ")" : "");
  const path = SEGMENT_HUB + "/" + segment.slug + (city ? "/" + city.slug : "");
  const url = absUrl(path);
  const title = "Criação de site para " + name + " | 0WEB Site Profissional";
  const description = city
    ? "Criação de site profissional para " +
      name.toLowerCase() +
      ". R$ 99,99/mês, prévia grátis e site pronto para aprovação em até 2 dias após briefing completo. SEO para sua cidade."
    : segment.intro;
  const image = absUrl("/images/site-profissional/segmentos/" + segment.case.image);
  const provider = { "@type": "Organization", name: "0WEB", url: absUrl("/") };
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: image },
      { property: "og:image:width", content: "1060" },
      { property: "og:image:height", content: "679" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:image", content: image },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: "Criação de site para " + name,
          serviceType: "Criação de site profissional",
          description,
          url,
          provider,
          areaServed: city
            ? {
                "@type": "City",
                name: city.name,
                containedInPlace: { "@type": "AdministrativeArea", name: city.uf },
              }
            : { "@type": "Country", name: "Brasil" },
          offers: {
            "@type": "Offer",
            url: absUrl("/site-profissional"),
            priceSpecification: {
              "@type": "UnitPriceSpecification",
              price: "99.99",
              priceCurrency: "BRL",
              unitText: "mês",
            },
          },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: segment.faq.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { name: "0WEB", path: "/" },
            { name: "Site Profissional", path: "/site-profissional" },
            { name: "Segmentos", path: SEGMENT_HUB },
            { name: segment.name, path: SEGMENT_HUB + "/" + segment.slug },
            ...(city ? [{ name: city.name, path }] : []),
          ].map((x, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: x.name,
            item: absUrl(x.path),
          })),
        }),
      },
    ],
  };
}
