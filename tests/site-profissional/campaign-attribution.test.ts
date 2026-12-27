import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import {
  SITE_PROFESSIONAL_ATTRIBUTION_KEYS,
  siteProfessionalAttribution,
  siteProfessionalLandingAction,
  siteProfessionalNativeAction,
} from "../../src/lib/site-profissional/attribution";
import { nativeStep } from "../../src/lib/site-profissional/native.server";

describe("Atribuição do clique da campanha", () => {
  const tags = {
    utm_source: "meta",
    utm_medium: "cpc",
    utm_campaign: "site-profissional",
    utm_term: "criação de sites",
    utm_content: "criativo A & B",
    gclid: "sintetico-google",
    fbclid: "sintetico-meta",
  };
  test("preserva todos os sete identificadores sem aceitar dados de contato", () => {
    const form = { ...tags, name: "TESTE", phone: "41999999999", arbitrary: "ignored" };
    expect(siteProfessionalAttribution(form)).toEqual(tags);
    const href = siteProfessionalNativeAction(form);
    const parsed = new URL(href, "https://0web.com.br");
    expect(Object.fromEntries(parsed.searchParams)).toEqual(tags);
    expect(parsed.pathname).toBe("/api/public/site-profissional");
    expect(href).not.toContain("41999999999");
  });
  test("limita o comprimento e descarta valores não escalares ou vazios", () => {
    const result = siteProfessionalAttribution({ utm_source: ["bad"], utm_term: "  ", utm_content: "x".repeat(300), utm_campaign: 42 });
    expect(result.utm_source).toBeNull();
    expect(result.utm_term).toBeNull();
    expect(result.utm_content?.length).toBe(255);
    expect(result.utm_campaign).toBe("42");
    expect(siteProfessionalNativeAction({})).toBe("/api/public/site-profissional");
  });
  test("retorno nativo preserva atribuição codificada sem inserir HTML arbitrário", async () => {
    const hostile = { ...tags, utm_content: '<script>alert("x")</script>' };
    const request = new Request("https://0web.com.br" + siteProfessionalNativeAction(hostile));
    const html = await nativeStep(request).text();
    const href = siteProfessionalLandingAction(hostile).replaceAll("&", "&amp;");
    expect(html).toContain('href="' + href + '">Voltar à página');
    expect(html).not.toContain('<script>alert("x")</script>');
  });
  test("o endpoint valida e persiste os sete campos no registro e na confirmação", () => {
    const api = readFileSync("src/routes/api/public/site-profissional.ts", "utf8");
    for (const key of SITE_PROFESSIONAL_ATTRIBUTION_KEYS) {
      expect(api).toContain(key + ": tag");
      expect(api).toContain("data." + key + " === (" + key + " ?? null)");
    }
    expect(api).toContain("...siteProfessionalAttribution(");
    expect(api).toContain("utm_campaign,utm_term,utm_content,gclid,fbclid");
  });
});
