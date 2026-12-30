import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";

const archive = readFileSync("src/lib/archives/criacao-de-sites-20261230.html", "utf8");
const route = readFileSync("src/routes/servicos_.criacao-de-sites_2.ts", "utf8");
const tree = readFileSync("src/routeTree.gen.ts", "utf8");
const assets = "public/archives/criacao-de-sites-20261230/";
const checksums = {
  "cover.jpg": "6d99561d5fe16e1cc862d23fa0e29e6b44be82308f59dc835e9e05e049778a8d",
  "inter.woff2": "7607354f1c7c3affaa83d5efbc70b35528d5f4a9d2976f5537c21a5ffc9caa90",
  "logo.webp": "c12610263b8bc636f5ecaa627becef12c63ccc38f43ba1745dc90aab095903a9",
  "snapshot.css": "c8a2e40e12920b0389d6a25f0cbb08b421eb6999f9087fdadc713ce4c4676670",
  "space-grotesk.woff2": "0640890476fc1198ab4de571fb658de443c4d85b66466ec09534a8737ab1ce9d",
};

test("arquivo é uma rota literal e desvinculada do layout/loader de loja", () => {
  assert.ok(route.includes('createFileRoute("/servicos_/criacao-de-sites_2")'));
  assert.ok(route.includes("GET: () => new Response(historicalPage"));
  assert.ok(tree.includes("path: '/servicos/criacao-de-sites_2'"));
  assert.match(tree, /id: '\/servicos_\/criacao-de-sites_2',[\s\S]{0,120}getParentRoute: \(\) => rootRouteImport/);
  assert.doesNotMatch(route, /loader:|getServicePublic|supabase|fetch\(/i);
});

test("conteúdo histórico visível e retorno à versão vigente, sem oferta estruturada", () => {
  assert.match(archive, /Arquivo histórico · 30\/12\/2026/);
  assert.ok(archive.includes('https://0web.com.br/servicos/criacao-de-sites_2'));
  assert.ok(archive.includes('href="https://0web.com.br/servicos/criacao-de-sites"'));
  assert.ok(archive.includes("Criação de sites que vendem"));
  assert.ok(archive.includes("Guias e orientações sobre este serviço"));
  assert.ok(archive.includes("não constituem oferta vigente"));
  assert.ok(archive.includes('name="robots" content="index,follow"'));
  assert.doesNotMatch(archive, /application\/ld\+json|schema\.org\/Offer/i);
});

test("nenhum dado de hidratação, token, submit, script ou mídia ativa no arquivo", () => {
  assert.doesNotMatch(archive, /<script\b|<form\b|<iframe\b|<input\b|<object\b|<embed\b|\btoken=|\son[a-z]+\s*=|\bwa\.me\//i);
  for (const button of archive.matchAll(/<button\b[^>]*>/gi)) assert.match(button[0], /disabled/);
  assert.ok(route.includes("form-action 'none'"));
  assert.ok(route.includes("default-src 'none'"));
});

test("assets congelados possuem digests fixos e não dependem de catálogo vivo", () => {
  for (const [name,digest] of Object.entries(checksums)) {
    assert.ok(existsSync(assets+name));
    assert.equal(createHash("sha256").update(readFileSync(assets+name)).digest("hex"), digest);
  }
  assert.ok(archive.includes('/archives/criacao-de-sites-20261230/snapshot.css'));
  assert.doesNotMatch(archive, /https?:\/\/[^"<>\s]+\.supabase\.co|fonts\.googleapis\.com|fonts\.gstatic\.com/i);
});

test("arquivo histórico tem sitemap autônomo, sem duplicidade nem produto", () => {
  const pages = readFileSync("src/routes/sitemap-pages[.]xml.ts", "utf8");
  const services = readFileSync("src/routes/sitemap-services[.]xml.ts", "utf8");
  const root = readFileSync("src/routes/sitemap[.]xml.ts", "utf8");
  const archives = readFileSync("public/sitemap-archives.xml", "utf8");
  assert.ok(root.includes('"sitemap-archives.xml"'));
  assert.ok(archives.includes("<loc>https://0web.com.br/servicos/criacao-de-sites_2</loc>"));
  assert.ok(archives.includes("<lastmod>2026-12-30</lastmod>"));
  assert.equal((archives.match(/<loc>/g) ?? []).length, 1);
  assert.ok(!pages.includes("criacao-de-sites_2"));
  assert.ok(!services.includes("criacao-de-sites_2"));
});
