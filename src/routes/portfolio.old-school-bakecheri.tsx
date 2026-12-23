import { createFileRoute, Link } from "@tanstack/react-router";
import { PortfolioStandardShell } from "@/components/portfolio/PortfolioStandardShell";
import { breadcrumbNode, graph, organizationNode } from "@/lib/portfolio-seo";
import { useRef, useState, type FormEvent } from "react";
import { getOldSchoolOrderContact } from "@/lib/old-school-order-contact.functions";
import { buildOldSchoolOrderMessage, oldSchoolOrderChoices as choices, type OldSchoolOrderChoice as Choice } from "@/lib/old-school-order-message";
import { OldSchoolStreet } from "./-old-school-street";
import { useGeoLocation, type SharedGeoLocation } from "@/components/site/GeoLocationProvider";
import "./old-school-bakecheri.css";

const slug = "old-school-bakecheri";
const name = "Old School Bakecheri";
const url = "https://0web.com.br/portfolio/" + slug;
const title = name + " | Café artesanal no Bacacheri, Curitiba";
const description = "Conheça o Old School Bakecheri, em frente ao Parque Bacacheri. Veja a rota e prepare sua consulta de encomenda de bolos, doces ou salgados.";
const hero = "/images/old-school-bakecheri/cafe-1280.webp";
const social = "https://0web.com.br/images/old-school-bakecheri/social-editorial.jpg";
const instagram = "https://www.instagram.com/old_school_bakecheri/";
const map = "https://www.google.com/maps/search/?api=1&query=Old+School+Bakecheri+Rua+Silvio+Colle+92+Curitiba";
const crumbs = [{ name: "Início", path: "/" }, { name: "Portfólio", path: "/portfolio" }, { name, path: "/portfolio/" + slug }];

export const Route = createFileRoute("/portfolio/old-school-bakecheri")({
  loader: () => getOldSchoolOrderContact(),
  head: () => ({
    meta: [
      { title }, { name: "description", content: description }, { name: "robots", content: "index,follow,max-image-preview:large" },
      { property: "og:title", content: title }, { property: "og:description", content: description },
      { property: "og:type", content: "website" }, { property: "og:url", content: url },
      { property: "og:image:alt", content: "Fotografia editorial de café e bolinhos, sem representar o cardápio da loja" }, { property: "og:image", content: social }, { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" }, { property: "og:locale", content: "pt_BR" },
      { name: "twitter:card", content: "summary_large_image" }, { name: "twitter:image", content: social },
    ],
    links: [{ rel: "canonical", href: url }, { rel: "icon", type: "image/svg+xml", href: "/images/old-school-bakecheri/icon.svg" }],
    scripts: [{ type: "application/ld+json", children: graph([
      organizationNode(), breadcrumbNode(crumbs),
      { "@type": "WebPage", "@id": url + "#page", url, name: title, description, inLanguage: "pt-BR", genre: "Portfólio independente da 0WEB", about: { "@id": url + "#cafe" } },
      { "@type": "CafeOrCoffeeShop", "@id": url + "#cafe", name, sameAs: [instagram], hasMap: map,
        address: { "@type": "PostalAddress", streetAddress: "Rua Sílvio Colle, 92", addressLocality: "Curitiba", addressRegion: "PR", addressCountry: "BR" } },
    ]) }],
  }),
  component: OldSchoolPortfolio,
});

function OldSchoolPortfolio() {
  return <PortfolioStandardShell slug={slug} clientKeyOverride={slug} siteNameOverride={name}
    contactFloatingEnabled={false} conversionNarrativeEnabled={false}
    seoContextOverride={{ city: "Curitiba", state: "PR", neighborhood: "Bacacheri" }}>
    <OldSchoolPage />
  </PortfolioStandardShell>;
}

function OldSchoolPage() {
  const contact = Route.useLoaderData();
  const [choice, setChoice] = useState<Choice>(choices[0]);
  const [quantity, setQuantity] = useState("1");
  const [note, setNote] = useState("");
  const [item, setItem] = useState("");
  const [pickup, setPickup] = useState("");
  const [reviewing, setReviewing] = useState(false);
  const { location } = useGeoLocation();
  const [reviewLocation, setReviewLocation] = useState<Pick<SharedGeoLocation, "city" | "state"> | null>(null);
  const review = buildOldSchoolOrderMessage({ choice, quantity: Number(quantity), item, pickup, note, visitorLocation: reviewLocation, originUrl: reviewing ? window.location.href : undefined });
  const summary = useRef<HTMLHeadingElement>(null);
  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = Number(quantity);
    if (choice !== choices[3] && (!Number.isInteger(q) || q < 1 || q > 99)) return;
    setReviewLocation(location ? { city: location.city, state: location.state } : null);
    setReviewing(true);
    requestAnimationFrame(() => summary.current?.focus());
  }
  return <main className="os-main" id="os-inicio">
    <nav aria-label="Onde você está" className="os-crumb"><Link to="/">0WEB</Link> / <Link to="/portfolio">Portfólio</Link> / <span>Bacacheri</span></nav>
    <header className="os-hero">
      <img src={hero} srcSet="/images/old-school-bakecheri/cafe-640.webp 640w, /images/old-school-bakecheri/cafe-1280.webp 1280w" sizes="100vw" alt="Fotografia editorial de café e bolinhos em mesa de madeira, não são produtos da loja" width={1280} height={854} fetchPriority="high" decoding="async" />
      <div className="os-hero-inner">
        <p className="os-label"><span>25° S</span> BACACHERI / CWB</p>
        <h1><span>Old School</span><br/>Bakecheri<span>.</span></h1>
        <p className="os-deck">Café passado. Massa artesanal.<br/>Uma parada em frente ao parque.</p>
        <div className="os-hero-actions"><a className="os-button" href="#os-rua">Percorrer a rua <span aria-hidden="true">→</span></a><a href="#os-encomenda">Consultar encomenda ↘</a><a href={map} target="_blank" rel="noreferrer">Como chegar ↗</a></div>
      </div>
      <span className="os-frame">ROLO 01 / 03 · FOTO EDITORIAL · NÃO É CARDÁPIO</span>
    </header>
    <OldSchoolStreet />
    <section className="os-garage" aria-labelledby="os-offer-title">
      <p className="os-label">02 / DA COZINHA</p>
      <h2 id="os-offer-title">Do forno<br/>ao balcão.</h2>
      <dl className="os-menu">
        <div><dt>01 <b>Bolos caseiros</b></dt><dd>Banana caramelada, maçã ou cenoura: sabores já divulgados pela casa. Consulte a disponibilidade.</dd></div>
        <div><dt>02 <b>Doces e pães</b></dt><dd>Uma parada para café ou uma consulta de encomenda para levar.</dd></div>
        <div><dt>03 <b>Salgados e burgers</b></dt><dd>Peça o cardápio do dia e confirme valores direto com a equipe.</dd></div>
      </dl>
      <a className="os-program" href={instagram} target="_blank" rel="noreferrer">Ver a programação no Instagram ↗</a>
    </section>
    <section id="os-encomenda" className="os-order" aria-labelledby="os-order-title">
      <div className="os-order-copy"><p className="os-label">03 / PEDIDO NO BALCÃO</p><h2 id="os-order-title">Monte o<br/>seu recado.</h2>
        <p>Escolha o que quer consultar. Você revisa a mensagem antes de abrir o WhatsApp. A casa confirma valor, disponibilidade e retirada.</p>
      </div>
      <form className="os-ticket" onSubmit={prepare}>
        <p className="os-label">FICHA DE CONSULTA / 092</p>
        {reviewing ? <>
          <h3 ref={summary} tabIndex={-1}>Revise sua mensagem</h3>
          <p className="os-review">{review}</p>
          <a className="os-button" href={contact + "?text=" + encodeURIComponent(review)} target="_blank" rel="noreferrer">Abrir WhatsApp ↗</a>
          <button type="button" className="os-edit" key="edit" onClick={(event) => {
            event.preventDefault();
            setReviewing(false);
            requestAnimationFrame(() => document.getElementById("os-request-options")?.focus());
          }}>Editar consulta</button>
          <p className="os-hint">Nada é enviado automaticamente. A casa confirma disponibilidade e valor.</p>
        </> : <>
          <fieldset id="os-request-options" tabIndex={-1}><legend>O que você quer consultar?</legend>
            {choices.map((item) => <label className="os-radio" key={item}><input type="radio" name="choice" value={item} checked={choice === item} onChange={() => setChoice(item)}/>{item}</label>)}
          </fieldset>
          {choice !== choices[3] && <>
            <label className="os-control">Quantidade<input type="number" inputMode="numeric" min={1} max={99} step={1} required value={quantity} onChange={(event) => setQuantity(event.target.value)}/></label>
            <label className="os-control">Sabor ou item (opcional)<input maxLength={80} value={item} onChange={(event) => setItem(event.target.value)} placeholder="Ex.: bolo de cenoura"/></label>
            <label className="os-control">Quando pretende retirar? (opcional)<input maxLength={80} value={pickup} onChange={(event) => setPickup(event.target.value)} placeholder="Ex.: sábado, depois das 15h"/></label>
          </>}
          <label className="os-control">Observação (opcional)<textarea rows={2} maxLength={240} value={note} onChange={(event) => setNote(event.target.value)} placeholder="Algum detalhe que a equipe precisa saber?"/></label>
          <button className="os-button" key="prepare" type="submit">Revisar mensagem →</button>
          <noscript><p><a href={instagram}>Consulte diretamente pelo Instagram do café.</a></p></noscript>
        </>}
      </form>
    </section>
    <section className="os-location" aria-label="Endereço e perguntas frequentes">
      <div><p className="os-label">DESTINO / CWB</p><h2>Em frente<br/>ao parque.</h2><address>Rua Sílvio Colle, 92<br/>Bacacheri · Curitiba / PR</address><a href={map} target="_blank" rel="noreferrer">Traçar rota ↗</a></div>
      <div className="os-faq"><details><summary>Tem cardápio e preço atualizado?</summary><p>Confirme com a equipe pelo formulário ou canal público. Esta página não fixa valores.</p></details>
      <details><summary>Já fica reservado ao preencher?</summary><p>Não. O formulário prepara a sua consulta. A encomenda só é combinada após resposta da casa.</p></details>
      <details><summary>Onde vejo horários e eventos?</summary><p>Consulte o <a href={instagram}>Instagram do café</a> antes de sair.</p></details></div>
    </section>
    <footer className="os-foot">Publicação independente da 0WEB. Fotos editoriais e arquivo do bairro; não representam fachada ou produtos da loja. <a href="#os-inicio">Voltar ao início ↑</a></footer>
    <a href="#os-encomenda" className="os-sticky" aria-label="Abrir formulário de encomenda">Encomenda ↘</a>
  </main>;
}
