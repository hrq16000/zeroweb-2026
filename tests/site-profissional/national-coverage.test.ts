import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import { starterCities } from "../../src/lib/site-profissional/starter-cities";
import { cities, byId } from "../../src/lib/site-profissional/catalogue";
import { nativeStep } from "../../src/lib/site-profissional/native.server";
import { siteProfessionalNativeAction } from "../../src/lib/site-profissional/attribution";

const route = readFileSync("src/routes/site-profissional.tsx", "utf8");
const quiz = readFileSync("src/lib/site-profissional/Quiz.tsx", "utf8");

describe("Campanha Site Profissional — atendimento nacional", () => {
  test("anuncia atendimento nacional, preserva origem e oferta, e não expõe WhatsApp", () => {
    expect(route).toContain("Criação de Sites no Brasil em 2 Dias | R$ 99,99/mês | 0WEB");
    expect(route).toContain("Atendimento online em todo o Brasil");
    expect(route).toContain('areaServed: { "@type": "Country", name: "Brasil" }');
    expect(route).toContain("Curitiba e São José dos Pinhais");
    expect(route).toContain("sem taxa de instalação ou fidelidade.");
    expect(route).toContain('price: "99.99"');
    expect(route).toContain('name: "robots", content: "index,follow,max-image-preview:large"');
    expect(route).not.toMatch(/wa\.me|api\.whatsapp\.com|WhatsApp —|sp-whats/i);
    expect(route).toContain('aria-label="Iniciar diagnóstico gratuito"');
    expect(route).toContain("faq.map(([question, answer])");
    expect(route).toContain('href="/sites/prestadores-de-servicos"');
    expect(readFileSync("src/routes/sitemap-pages[.]xml.ts", "utf8")).toContain(
      'path: "/site-profissional"',
    );
  });
  test("catálogo nacional contém todas as 27 UFs; sugestões iniciais são municípios reais", () => {
    expect(new Set(cities.map((p) => p.state)).size).toBe(27);
    expect(cities.length).toBeGreaterThan(5500);
    expect(starterCities.length).toBeGreaterThanOrEqual(6);
    expect(new Set(starterCities.map((p) => p.state)).size).toBeGreaterThanOrEqual(6);
    for (const place of starterCities) expect(byId.get(place.id)).toEqual(place);
    expect(quiz).toContain("useState<Selection | null>(null)");
  });
  test("funil nativo aceita município fora do Paraná e mantém atribuição Meta", async () => {
    const path = siteProfessionalNativeAction({
      utm_source: "meta",
      utm_medium: "paid_social",
      utm_campaign: "trafego_brasil",
      fbclid: "synthetic",
    });
    const request = new Request("https://0web.com.br" + path, {
      headers: {
        "x-vercel-ip-country": "BR",
        "x-vercel-ip-country-region": "PE",
        "x-vercel-ip-city": "Recife",
      },
    });
    const html = await nativeStep(request, {
      services: "Preciso de um site",
      segment: "Serviços",
    }).text();
    expect(html).toContain("Recife/PE");
    expect(html).toContain("2611606");
    expect(html).toContain("utm_campaign=trafego_brasil");
    expect(html).toContain("fbclid=synthetic");
  });
});
