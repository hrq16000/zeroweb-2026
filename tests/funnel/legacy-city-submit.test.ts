import { expect, test } from "bun:test";
import { spawnSync } from "node:child_process";

test("real submit handler lets legacy city answers reach intake without touching live data", () => {
  // Isolate module mocks from the rest of the suite. Stop at intake, before
  // any insert, notification, analytics or handoff can happen.
  const script = `
    import { mock } from "bun:test";
    import { strict as assert } from "node:assert";
    mock.module("@tanstack/react-start", () => ({ createServerFn: () => ({
      inputValidator() { return this; }, handler(fn) { return fn; }
    }) }));
    mock.module("@tanstack/react-start/server", () => ({
      getRequestHeader: () => "BR", getRequestIP: () => null,
      getRequest: () => ({ headers: new Headers() })
    }));
    let questions = [];
    mock.module("@/integrations/supabase/client.server", () => ({ supabaseAdmin: {
      from(table) {
        const query = {
          select() { return this; }, eq() { return this; },
          maybeSingle: async () => ({ data: { id: "test", slug: "funnel-common", status: "published", config_json: {} } }),
          order: async () => ({ data: questions }),
          insert() { throw new Error("Unexpected database insert"); }
        };
        return query;
      }
    } }));
    mock.module("@/lib/public-intake-throttle.server", () => ({
      allowPublicIntake: async () => { throw new Error("TEST_REACHED_INTAKE"); }
    }));
    const { submitFunnel } = await import("./src/lib/dynamic-funnel.functions.ts");
    for (const [label, type, answer] of [
      ["Em qual bairro e cidade será o serviço?", "short_text", "Centro, Curitiba"],
      ["Cidade", "short_text", "Curitiba"],
      ["Qual a cidade?", "radio", "pinhais"],
      ["Qual a cidade?", "radio", "curitiba"],
      ["Qual a cidade?", "radio", "confirmar"]
    ]) {
      questions = [{ key: "local", label, type, options_json: [] }];
      await assert.rejects(submitFunnel({ data: { form_id: "test", answers: { local: answer } } }), /TEST_REACHED_INTAKE/);
    }
    questions = [{ key: "cidade_uf", label: "Cidade/UF", type: "short_text", options_json: [] }];
    await assert.rejects(submitFunnel({ data: { form_id: "test", answers: { cidade_uf: "Curitiba" } } }), /Informe município e UF juntos/);
    console.log("legacy-city handler: 5 accepted, explicit pair still required");
  `;
  const result = spawnSync(process.execPath, ["-e", script], {
    cwd: process.cwd(), encoding: "utf8", timeout: 20_000,
  });
  expect({ status: result.status, stderr: result.stderr }).toEqual({ status: 0, stderr: "" });
  expect(result.stdout).toContain("5 accepted, explicit pair still required");
});