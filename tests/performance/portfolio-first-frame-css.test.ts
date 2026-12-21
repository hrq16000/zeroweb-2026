import { expect, test } from "bun:test";
import { readFileSync } from "node:fs";

test("portfolio first paint retains the protected 0WEB styles and theme", () => {
  const read = (path: string) => readFileSync(new URL(path, import.meta.url), "utf8");
  const global = read("../../src/styles.css");
  const mirror = read("../../src/styles/foundation.css");
  const scoped = read("../../src/styles/portfolio-first-frame.css");
  expect(global.replace(/^@(?:import|source)[^\n]*\n/gm, "").trim()).toBe(mirror.trim());
  expect(scoped).toContain('@import "./foundation.css";');
  expect(scoped).not.toContain('@source "../src";');
});
