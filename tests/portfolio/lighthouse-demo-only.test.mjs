import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

function lighthouseAssertions(scope, only) {
  const script = `const config = require("./.lighthouserc.cjs"); process.stdout.write(JSON.stringify(config.ci.assert.assertions));`;
  const output = execFileSync(process.execPath, ["-e", script], {
    env: {
      ...process.env,
      LHCI_SCOPE: scope,
      LHCI_ONLY: only,
      LHCI_IS_PULL_REQUEST: "1",
    },
  });
  return JSON.parse(output.toString("utf8"));
}

test("demonstração pública indexável mantém SEO bloqueante", () => {
  const assertions = lighthouseAssertions("portfolio", "salgados-da-fran");
  assert.equal(assertions["categories:seo"][0], "error");
  assert.deepEqual(assertions["categories:performance"], ["error", { minScore: 0.9 }]);
  assert.deepEqual(assertions["categories:accessibility"], ["error", { minScore: 0.95 }]);
  assert.equal(assertions["meta-description"], "error");
  assert.equal(assertions["document-title"], "error");
  assert.equal(assertions.canonical, "error");
  assert.equal(assertions["http-status-code"], "error");
});

test("páginas fora do catálogo draft continuam com o gate de SEO bloqueante", () => {
  const assertions = lighthouseAssertions("portfolio", "portfolio-index");
  assert.equal(assertions["categories:seo"][0], "error");
});

test("referência oculta mantém auditorias e não relaxa SEO de outros portfólios", () => {
  const script = 'process.stdout.write(JSON.stringify(require("./.lighthouserc.cjs").ci.assert.assertMatrix));';
  const matrix = JSON.parse(execFileSync(process.execPath, ["-e", script], {
    encoding: "utf8",
    env: { ...process.env, LHCI_SCOPE: "portfolio", LHCI_ONLY: "ecommerce-on,renata-beauty", LHCI_IS_PULL_REQUEST: "1" },
  }));
  for (const [path, expected] of [
    ["/portfolio/ecommerce-on", "warn"],
    ["/portfolio/renata-beauty", "error"],
    ["/portfolio/ecommerce-on-extra", "error"],
    ["/portfolio/ecommerce-on/outro", "error"],
  ]) {
    const matches = matrix.filter(({ matchingUrlPattern }) =>
      new RegExp(matchingUrlPattern).test("https://0web.com.br" + path));
    assert.equal(matches.length, 1, path);
    const rules = matches[0].assertions;
    assert.deepEqual(rules["categories:seo"], [expected, { minScore: 0.95 }]);
    assert.equal(rules["categories:performance"][0], "error");
    assert.equal(rules["categories:accessibility"][0], "error");
    assert.equal(rules.canonical, "error");
  }
});
