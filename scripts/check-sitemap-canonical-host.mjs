#!/usr/bin/env node
/** Verifica o índice ativo, o sitemap de páginas e a aposentadoria HTTP editorial. */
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

const pagesResponse = await fetch(base + "/sitemap-pages.xml", { redirect: "manual" });
const pagesXml = await pagesResponse.text();
if (pagesResponse.status !== 200 || !/xml/i.test(pagesResponse.headers.get("content-type") || "")) {
  throw new Error("/sitemap-pages.xml: resposta nao e HTTP 200 XML");
}
if (!/<urlset\b/.test(pagesXml)) throw new Error("/sitemap-pages.xml: urlset ausente");
const pageUrls = [...pagesXml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
if (pageUrls.some((url) => {
  const path = new URL(url).pathname;
  return path === "/rss.xml" || path === "/blog" || path.startsWith("/blog/") || path === "/blog-skyscraper" || path.startsWith("/blog-skyscraper/");
})) {
  throw new Error("/sitemap-pages.xml: URL editorial ou RSS aposentada ainda listada");
}
if (pageUrls.some((url) => !url.startsWith("https://0web.com.br/"))) {
  throw new Error("/sitemap-pages.xml: URL fora do host canonico");
}

for (const path of retired) {
  const response = await fetch(base + path, { redirect: "manual" });
  if (response.status !== 410) throw new Error(path + ": esperado HTTP 410, recebido " + response.status);
}
console.log("[sitemap-release] índice e páginas canônicos · " + children.length + " mapas · " + retired.length + " endpoints aposentados HTTP 410");
