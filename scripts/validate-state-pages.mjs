import assert from "node:assert/strict";

const base = process.env.BASE_URL;
assert.ok(base, "Defina BASE_URL para verificar a prévia SSR");

async function get(path) {
  const response = await fetch(new URL(path, base), { redirect: "error", signal: AbortSignal.timeout(15000) });
  assert.equal(response.status, 200, path);
  return response.text();
}

const sitemap = await get("/sitemap-cities.xml");
const states = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
  .map(([, url]) => new URL(url).pathname)
  .filter((path) => /^\/estados\/[a-z]{2}$/.test(path));
assert.ok(states.length, "sitemap estadual vazio");

for (const path of ["/estados", ...states]) {
  const html = (await get(path)).replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, "");
  const canonical = (html.match(/<link\b[^>]*>/gi) ?? [])
    .filter((tag) => /\brel=["']canonical["']/i.test(tag))
    .map((tag) => tag.match(/\bhref=["']([^"']+)/i)?.[1]);
  assert.deepEqual(canonical, ["https://0web.com.br" + path], path);
  const titles = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)]
    .map(([, title]) => title.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim());
  assert.equal(titles.length, 1, path);
  const label = path === "/estados" ? "Estados atendidos" : "(" + path.slice(-2).toUpperCase() + ")";
  assert.ok(titles[0].includes(label), path + " — " + titles[0]);
}
console.log("[estados] hub e " + states.length + " páginas estaduais com H1 e canonical próprios");
