import { describe, expect, it } from "bun:test";
import { readFileSync } from "node:fs";
import { evaluateAutonomy, evaluatePolicyGates } from "../../scripts/check-portfolio-landing-quality.mjs";

const slug = "poda-arvores-curitiba";
const read = (path: string) => readFileSync(new URL("../../" + path, import.meta.url), "utf8");
const client = JSON.parse(read("src/config/portfolio-clients.json")).find((c: { slug: string }) => c.slug === slug);
const componentSource = read(client.componentFile);
const proof = {
  routeSource: read("src/routes/r.whatsapp.$token.ts"),
  handlerSource: read("src/lib/poda-whatsapp.server.ts"),
  contacts: JSON.parse(read("src/config/portfolio-whatsapp.json")).contacts,
  evidence: JSON.parse(read("docs/portfolio/enrichment/poda-arvores-curitiba.json")),
};
const matrix = JSON.parse(read("docs/portfolio/quality-matrix/poda-arvores-curitiba.json"));
const catalogItem = JSON.parse(read("src/config/portfolio-catalog.json")).find((item: { slug: string }) => item.slug === slug);
const manifest = JSON.parse(read("src/config/portfolio-project-manifests.json")).projects[slug];
const runAutonomy = (source = componentSource) => evaluateAutonomy({
  slug, matrix, componentSource: source, catalogItem, manifest, peers: [], contractVersion: 4,
});
const run = (override = {}) => evaluatePolicyGates({ slug, client, componentSource, assistedContact: proof, ...override });
const fail = (override: object) => expect(run(override).failures.join("\n")).toContain("CONTACT_FUNNEL_GATE");

describe("Poda ASSISTED_CONTACT quality policy", () => {
  it("accepts the authorized actual implementation, including generic DB code after the early return", () => {
    expect(run().failures).toEqual([]);
  });
  it("rejects mismatched clientKey", () => fail({ client: { ...client, clientKey: "other" } }));
  it("rejects another slug or contact mode", () => {
    fail({ slug: "other" });
    fail({ client: { ...client, contactMode: "direct" } });
  });
  it("rejects mismatched data-client-key", () => fail({ componentSource: componentSource.replace('clientKey: "poda-arvores-curitiba"', 'clientKey: "other"') }));
  it("rejects incorrect route", () => fail({ componentSource: componentSource.replace("/r/whatsapp/portfolio-poda-arvores-curitiba?", "/r/whatsapp/other?") }));
  it("rejects missing handler return", () => fail({ assistedContact: { ...proof, routeSource: proof.routeSource.replace("return handlePodaWhatsAppRedirect(request);", "handlePodaWhatsAppRedirect(request);") } }));
  it("rejects missing or wrong versioned destination", () => {
    fail({ assistedContact: { ...proof, contacts: {} } });
    fail({ assistedContact: { ...proof, contacts: { [slug]: { whatsapp: "5541999999999" } } } });
  });
  it("rejects altered allowlist or missing invalid-selection guard", () => {
    fail({ assistedContact: { ...proof, handlerSource: proof.handlerSource.replace('"Outro motivo"', '"Qualquer texto"') } });
    fail({ assistedContact: { ...proof, handlerSource: proof.handlerSource.replace("!places.includes(place)", "false") } });
  });
  it("rejects missing review or edit", () => {
    fail({ componentSource: componentSource.replace("setStep(2); }", "setStep(3); }") });
    fail({ componentSource: componentSource.replace(">Editar</button>", ">Voltar</button>") });
  });
  it("rejects missing explicit click", () => fail({ componentSource: componentSource.replace("href={handoffPath}", 'href="#"') }));
  it("rejects persistence in the handler, route prefix or component", () => {
    fail({ assistedContact: { ...proof, handlerSource: proof.handlerSource + "\nsupabase.from('leads').insert({});" } });
    fail({ assistedContact: { ...proof, routeSource: proof.routeSource.replace('if (token === "portfolio-poda-arvores-curitiba")', 'await fetch("/api/leads"); if (token === "portfolio-poda-arvores-curitiba")') } });
    fail({ componentSource: componentSource + "\nfetch('/api/leads');" });
  });
  it("rejects imports beyond the contact registry and the pure formatter", () => {
    fail({ assistedContact: { ...proof, handlerSource: 'import "./unverified";\n' + proof.handlerSource } });
  });
  it("preserves conventional funnel requirements", () => {
    fail({ client: { ...client, funnelVariant: undefined }, componentSource: "<div />" });
    expect(run({ client: { ...client, funnelVariant: undefined }, componentSource: "<FunnelCTAButton />" }).failures).toEqual([]);
  });
});


describe("Poda native motion and floating conversion autonomy", () => {
  it("recognizes the native motion and floating CTA as real runtime behavior", () => {
    const failures = runAutonomy().failures.filter((failure: string) => /MOTION_PRESENCE_GATE|floatingConversion/.test(failure));
    expect(failures).toEqual([]);
  });

  it("fails closed when native motion evidence is removed", () => {
    const withoutNativeMotion = componentSource.replaceAll("data-poda-reveal", "data-other-reveal");
    expect(runAutonomy(withoutNativeMotion).failures).toContain(
      "MOTION_PRESENCE_GATE: nenhuma seção configura motion no runtime",
    );
  });

  it("fails closed when the floating CTA is no longer marked as a funnel trigger", () => {
    const withoutFloatingTrigger = componentSource.replaceAll("data-poda-floating", "data-other-floating");
    expect(runAutonomy(withoutFloatingTrigger).failures).toContain(
      "floatingConversion declarado como enabled, mas ausente no runtime da landing",
    );
  });
});
