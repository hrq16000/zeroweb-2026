import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { VIDRACARIA_SLUG, vidracariaIsOperational } from "../../src/lib/vidracaria-launch.ts";

const read = (path) => readFileSync(new URL("../../" + path, import.meta.url), "utf8");

const approved = {
  slug: VIDRACARIA_SLUG,
  clientKey: VIDRACARIA_SLUG,
  published: true,
  lifecycle: "published",
  funnelIntent: "orcamento",
  funnelConfigured: true,
  funnelDeliveryMode: "lead_only",
  hasFunnelDestination: false,
  services: [{ title: "Aplicação de teste", description: "" }],
  authorialCompositionAvailable: true,
};

test("a publicação gerenciada pode operar sem WhatsApp", () => {
  assert.equal(vidracariaIsOperational(approved), true);
});

test("o modo WhatsApp só abre com destino do próprio projeto", () => {
  assert.equal(vidracariaIsOperational({ ...approved, funnelDeliveryMode: "whatsapp" }), false);
  assert.equal(
    vidracariaIsOperational({ ...approved, funnelDeliveryMode: "whatsapp", hasFunnelDestination: true }),
    true,
  );
});

test("não ativa captação em preview, configuração incompleta ou outro cliente", () => {
  const rejected = [
    null, undefined,
    { ...approved, published: false },
    { ...approved, lifecycle: "draft" },
    { ...approved, lifecycle: "ready" },
    { ...approved, lifecycle: "archived" },
    { ...approved, slug: "outra-loja" },
    { ...approved, clientKey: "outra-loja" },
    { ...approved, funnelIntent: "agendamento" },
    { ...approved, funnelConfigured: false },
    { ...approved, authorialCompositionAvailable: false },
    { ...approved, services: [] },
  ];
  for (const project of rejected) assert.equal(vidracariaIsOperational(project), false);
});

test("a rota e a vitrine usam o mesmo corte; a integração não cria outro motor", () => {
  const route = read("src/routes/portfolio.vidracaria-california.tsx");
  assert.ok(route.includes("vidracariaIsOperational(project) ? project : null"));
  assert.ok(route.includes("<VidracariaCaliforniaDemoPage />"));
  const catalog = read("src/routes/portfolio.index.tsx");
  assert.ok(catalog.includes("!managed.some(vidracariaIsOperational)"));
  const page = read("src/components/portfolio/VidracariaOperationalPage.tsx");
  assert.ok(page.includes("<PortfolioManagedView project={project} />"));
  assert.ok(page.includes('funnelIntentOverride="orcamento"'));
  assert.ok(page.includes("clientKeyOverride={project.clientKey}"));
  assert.doesNotMatch(page, /wa\.me|\.insert\(|fetch\(/);
});
