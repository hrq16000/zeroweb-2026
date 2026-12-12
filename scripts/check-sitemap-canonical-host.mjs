#!/usr/bin/env node
/** Verifica o índice ativo e a aposentadoria HTTP dos sitemaps editoriais. */
const base = (process.env.E2E_BASE_URL || "http://127.0.0.1:8080").replace(/\/$/, "");
const retired = [
  "/sitemap-blog.xml",
  "/sitemap-editorial.xml",
  "/sitemap-skyscraper.xml",
  "/rss.xml",
];

const indexResponse = await fetch(base + "/sitemap.xml", { redirect: "manual" });
const indexXml = await indexResponse.text();
if (indexResponse.status !== 200 || !/xml/i.test(indexResponse.headers.get("content-type") || "")) {
  throw new Error("/sitemap.xml: resposta nao e HTTP 200 XML");
}
if (!/<sitemapindex\b/.test(indexXml)) throw new Error("/sitemap.xml: sitemap index ausente");
const children = [...indexXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (children.length === 0) throw new Error("/sitemap.xml: nenhum sitemap ativo");
if (children.some((url) => !url.startsWith("https://0web.com.br/"))) {
  throw new Error("/sitemap.xml: URL de sitemap fora do host canonico");
}
if (retired.some((path) => children.some((url) => url.endsWith(path)))) {
  throw new Error("/sitemap.xml: sitemap editorial aposentado ainda listado");
}

for (const path of retired) {
  const response = await fetch(base + path, { redirect: "manual" });
  if (response.status !== 410) throw new Error(path + ": esperado HTTP 410, recebido " + response.status);
}
console.log("[sitemap-release] índice canônico ativo · " + children.length + " mapas · " + retired.length + " endpoints aposentados HTTP 410");
