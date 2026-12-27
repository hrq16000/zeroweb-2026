import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { AlarmamDocument } from "../../src/components/alarmam/AlarmamDocument";
import {
  projeto,
  alarmamSitemap,
  type Publicacao,
} from "../../src/components/alarmam/project.server";

function render(config: Publicacao) {
  const markup = renderToStaticMarkup(
    <AlarmamDocument config={config} css="" events="" host="5500000000000" />,
  );
  return new DOMParser().parseFromString(markup, "text/html");
}
const proposta = projeto.publicacao;
const oficial: Publicacao = {
  ...proposta,
  modo: "oficial",
  aprovacaoEscrita: true,
  pendenciasResolvidas: true,
  dominio: "https://exemplo.invalid",
};
const fisicos = /rondas|vigilância|portaria presencial/i;

test("A proposta não se apresenta como site oficial", () => {
  const doc = render(proposta);
  expect(doc.querySelectorAll("h1").length).toBe(1);
  expect(doc.querySelector("h1")?.textContent).toBe("Tranquilidade pra você e seus clientes.");
  expect(doc.querySelector("aside")?.textContent).toContain("Este não é o site oficial");
  expect(doc.querySelector("meta[name=robots]")?.getAttribute("content")).toBe("noindex, nofollow");
  expect(
    doc.querySelector('form,link[rel=canonical],script[type="application/ld+json"]'),
  ).toBeNull();
  expect(doc.querySelectorAll("input[type=radio]").length).toBe(4);
  expect(doc.querySelectorAll("article").length).toBe(4);
  expect(doc.querySelectorAll("details").length).toBe(3);
  expect(doc.body.textContent).toMatch(fisicos);
  expect(alarmamSitemap()).toEqual([]);
});

test("O número da 0web só aparece na faixa. A intenção define o texto da conversa", () => {
  const doc = render(proposta);
  const links = [...doc.querySelectorAll("a")];
  expect(links.length).toBe(11);
  for (const link of links) {
    const pos = link.getAttribute("data-posicao");
    const href = link.getAttribute("href")!;
    if (!pos) {
      expect(link.closest("aside")).not.toBeNull();
      expect(href.startsWith("https://wa.me/5500000000000?")).toBe(true);
    } else if (href.startsWith("tel:")) {
      expect(href).toBe("tel:+554132672144");
    } else {
      const assunto = pos === "camera" ? "camera" : pos === "servicos" ? "manutencao" : "geral";
      expect(href).toBe(
        "https://wa.me/5541995396941?text=" + encodeURIComponent(projeto.mensagens[assunto]),
      );
    }
  }
});

test("A flag e a comprovação limitam os serviços em todo o documento", () => {
  for (const opt of [
    { ...proposta, seguranca_fisica: false },
    oficial,
    { ...oficial, seguranca_fisica: false, autorizacaoPF: true },
  ]) {
    expect(render(opt).documentElement.outerHTML).not.toMatch(fisicos);
  }
  expect(render({ ...oficial, autorizacaoPF: true }).body.textContent).toMatch(fisicos);
});

test("Promoção exige aprovação, revisão e domínio e só então libera a descoberta", () => {
  for (const opt of [
    { ...oficial, aprovacaoEscrita: false },
    { ...oficial, pendenciasResolvidas: false },
    { ...oficial, dominio: null },
    { ...oficial, dominio: "http://exemplo.invalid" },
  ]) {
    expect(() => render(opt)).toThrow();
  }
  const doc = render(oficial);
  expect(doc.querySelector("aside")).toBeNull();
  expect(doc.querySelector("link[rel=canonical]")?.getAttribute("href")).toBe(
    "https://exemplo.invalid/portfolio/alarmam",
  );
  const schema = JSON.parse(doc.querySelector('script[type="application/ld+json"]')!.textContent!);
  expect(schema["@type"]).toBe("LocalBusiness");
  expect(schema.areaServed.length).toBe(3);
  expect(Object.keys(schema).sort()).toEqual([
    "@context",
    "@type",
    "areaServed",
    "name",
    "telephone",
    "url",
  ]);
  expect(alarmamSitemap(oficial).map((x) => x.path)).toEqual(["/portfolio/alarmam"]);
});
