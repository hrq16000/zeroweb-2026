import { expect, test } from "bun:test";
import portfolioCatalog from "@/config/portfolio-catalog.json";
import portfolioShareCopy from "@/config/portfolio-share-copy.json";
import {
  buildPortfolioShareMessage,
  isValidPortfolioShareMessage,
  normalizePortfolioShareMessage,
} from "./portfolio-share";

test("cria divulgação pronta e canônica para um projeto", () => {
  const message = buildPortfolioShareMessage("ag-electrical-services", "A&G Electrical Services");

  expect(message).toContain("A&G Electrical Services está de site novo!");
  expect(message).toContain("https://0web.com.br/portfolio/ag-electrical-services");
  expect(message.trimEnd().endsWith("#0WEB")).toBe(true);
});

test("todas as copies canônicas do catálogo têm estrutura válida", () => {
  for (const item of portfolioCatalog) {
    const copy = portfolioShareCopy[item.slug as keyof typeof portfolioShareCopy];
    expect(typeof copy, `${item.slug}: copy ausente`).toBe("string");
    expect(
      isValidPortfolioShareMessage(item.slug, String(copy)),
      `${item.slug}: copy fora do padrão`,
    ).toBe(true);
  }
});

test("normaliza barras-n literais antes de copiar", () => {
  const raw =
    "📱 Marca está de site novo!\\n\\nConheça produtos e serviços organizados em uma nova página.\\n\\n🌐 Confira:\\nhttps://0web.com.br/portfolio/marca\\n\\n📲 Fale com a equipe.\\n\\n#Marca #0WEB";
  const normalized = normalizePortfolioShareMessage(raw);

  expect(normalized).not.toContain("\\n");
  expect(normalized).toContain("\n\n");
  expect(isValidPortfolioShareMessage("marca", normalized)).toBe(true);
});

test("override de runtime inválido cai para a copy canônica", () => {
  const message = buildPortfolioShareMessage(
    "autoescola-aptos",
    "Autoescola APTOS",
    "Autoescola APTOS em São José dos Pinhais — agora com carro e moto automáticos.",
  );

  expect(message).toContain("https://0web.com.br/portfolio/autoescola-aptos");
  expect(message.trimEnd().endsWith("#0WEB")).toBe(true);
});

import { buildPortfolioSharePayload, buildPortfolioShareUrl, portfolioShareKind } from "./portfolio-share";

test("mantém Catharine individualizada e não duplica URL no compartilhamento nativo", () => {
  const payload = buildPortfolioSharePayload("catharine-lima-studio", "Catharine Lima Studio")!;
  expect(payload.promotion).toContain("Molde F1");
  expect(payload.promotion).toContain("banho em gel");
  expect(payload.text).not.toContain(payload.url);
  expect(payload.promotion.match(/https:\/\//g)).toHaveLength(1);
  expect(payload.url).toBe("https://0web.com.br/portfolio/catharine-lima-studio");
});

test("preserva apenas parâmetros de campanha explícitos e seguros", () => {
  const payload = buildPortfolioSharePayload("catharine-lima-studio", undefined, undefined,
    "?utm_source=instagram&utm_medium=social&utm_campaign=beleza_local&utm_content=card&gclid=abc&fbclid=abc&phone=123&0web_preview=1&utm_term=private")!;
  expect(payload.url).toBe("https://0web.com.br/portfolio/catharine-lima-studio?utm_source=instagram&utm_medium=social&utm_campaign=beleza_local&utm_content=card");
  expect(payload.promotion).toContain(payload.url);
  expect(buildPortfolioShareUrl("marca", "?utm_source=a&utm_source=b&utm_content=private%40example.org&utm_campaign=123456789")).toBe("https://0web.com.br/portfolio/marca");
  expect(buildPortfolioShareUrl("../admin", "?utm_source=x")).toBeNull();
});

test("demonstração não herda copy comercial nem assume vínculo oficial", () => {
  const commercial = "Uma nova página comercial com atendimento oficial e ofertas incríveis para o seu negócio.\n\nhttps://0web.com.br/portfolio/espaco-marli-nails-guaratuba\n\n#Marli #0WEB";
  const message = buildPortfolioShareMessage("espaco-marli-nails-guaratuba", undefined, commercial);
  expect(portfolioShareKind("espaco-marli-nails-guaratuba")).toBe("demonstration");
  expect(portfolioShareKind("cantinho-da-tia-mari")).toBe("demonstration");
  expect(message).toMatch(/demonstração independente/i);
  expect(message).not.toContain("ofertas incríveis");
  expect(buildPortfolioShareMessage("infinito-spa")).toContain("Presentación de portafolio");
  expect(buildPortfolioShareMessage("fixture-desconhecida", "Marca")).not.toContain("está de site novo");
});

test("rejeita telefone e email em override estruturalmente válido", () => {
  const base = buildPortfolioShareMessage("catharine-lima-studio");
  // Dados sintéticos, montados sem colocar contato operacional no bundle.
  const contact = ["exemplo", "example.org"].join("@");
  expect(isValidPortfolioShareMessage("catharine-lima-studio", base.replace("#0WEB", contact + " #0WEB"))).toBe(false);
  expect(buildPortfolioShareMessage("catharine-lima-studio", undefined, base.replace("#0WEB", contact + " #0WEB"))).toBe(base);
});

test("cada mensagem pública efetiva tem sua URL própria e assinatura", () => {
  for (const item of portfolioCatalog) {
    const payload = buildPortfolioSharePayload(item.slug)!;
    expect(payload.url, item.slug).toBe("https://0web.com.br/portfolio/" + item.slug);
    expect(isValidPortfolioShareMessage(item.slug, payload.promotion), item.slug).toBe(true);
    expect(payload.text, item.slug).not.toContain(payload.url);
  }
});

test("mantém JK individualizada, sem prometer entrega ou pagamento", () => {
  const payload = buildPortfolioSharePayload("jk-delicias-gourmet", "JK Delícias Gourmet", undefined,
    "?utm_source=instagram&utm_medium=social&fbclid=ignored")!;
  expect(payload.promotion).toContain("Pães caseiros");
  expect(payload.promotion).toContain("Colônia Rio Grande");
  expect(payload.promotion).toContain("Entrega e retirada a combinar com a JK");
  expect(payload.promotion).not.toContain("Molde F1");
  expect(payload.url).toBe("https://0web.com.br/portfolio/jk-delicias-gourmet?utm_source=instagram&utm_medium=social");
  expect(payload.text).not.toContain("https://");
  expect(payload.promotion.match(/https:\/\//g)).toHaveLength(1);
});
