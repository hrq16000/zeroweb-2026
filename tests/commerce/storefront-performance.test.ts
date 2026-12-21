import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const storefront = readFileSync("src/lib/services-public.functions.ts", "utf8");
const index = readFileSync("src/routes/servicos.index.tsx", "utf8");
const detail = readFileSync("src/routes/servicos.$slug.tsx", "utf8");

describe("storefront performance contract", () => {
  test("/servicos usa loader específico de vitrine", () => {
    expect(index).toContain("listServicesStorefront");
    expect(index).not.toContain("listServicesPublic");
  });

  test("vitrine não depende de gallery nem OG image no payload", () => {
    expect(index).not.toMatch(/s\.gallery|s\.ogImageUrl/);
    const cols = storefront.match(/const STOREFRONT_COLS =\s*\n?\s*"([^"]+)"/)?.[1] ?? "";
    expect(cols).toContain("image_path");
    expect(cols).toContain("price");
    expect(cols).not.toContain("gallery");
    expect(cols).not.toContain("og_image_path");
    expect(cols).not.toContain("faq");
    expect(cols).not.toContain("rich_html");
    expect(cols).not.toContain("schema_jsonld");
  });

  test("a rota apresenta um catálogo de serviços com contratação direta", () => {
    expect(index).toContain("Catálogo de Serviços");
    expect(index).toContain("Serviços com contratação direta");
    expect(index).toContain("AddToCartButton");
    expect(index).toContain("Escolher plano");
    expect(index).toContain("Serviços sob consulta ou proposta");
    expect(index).not.toContain("Encontre por objetivo");
    expect(index).toContain('to="/solucoes"');
  });

  test("a página de detalhe mantém a nomenclatura de serviço", () => {
    expect(detail).toContain('label="Tirar dúvida sobre este serviço"');
    expect(detail).not.toContain('label="Tirar dúvida sobre este produto"');
  });

  test("loader assina somente a capa principal", () => {
    const start = storefront.indexOf("export const listServicesStorefront");
    const end = storefront.indexOf("export const listServicesPublic", start);
    const block = storefront.slice(start, end);
    expect(block).toContain("signImage(signer, row.image_path)");
    expect(block).not.toContain("signGallery(");
    expect(block).not.toContain("row.og_image_path");
  });
});
