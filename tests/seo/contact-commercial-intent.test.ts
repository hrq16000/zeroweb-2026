import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const source = readFileSync("src/routes/contato.tsx", "utf8");

describe("Contato 0WEB: intenção comercial e canonical estável", () => {
  test("expressa criação de sites e presença digital, sem expor linguagem interna", () => {
    expect(source).toContain('Contato 0WEB | Criação de sites e presença digital');
    expect(source).toContain('Solicite um orçamento de criação de sites');
    expect(source).toContain('presença digital da sua empresa');
    expect(source).not.toContain('fallback técnico dos CTAs');
  });

  test("preserva canonical fixo, indexabilidade, schema ContactPage e seleção contextual do funil", () => {
    expect(source).toContain('links: [{ rel: "canonical", href: "https://0web.com.br/contato" }]');
    expect(source).toContain('index,follow,max-image-preview:large');
    expect(source).toContain('"@type": "ContactPage"');
    expect(source).toContain('parseContactIntent(params)');
    expect(source).toContain('resolveFunnelFromIntent(intent)');
    expect(source).toContain('<FunnelRunner funnel={funnel} embedded />');
  });
});
