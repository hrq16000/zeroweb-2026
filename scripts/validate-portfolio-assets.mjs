#!/usr/bin/env node
import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

const clients = JSON.parse(readFileSync(resolve("src/config/portfolio-catalog.json"), "utf8"));
const assets = JSON.parse(readFileSync(resolve("src/config/portfolio-assets.json"), "utf8"));
const errors = [];
for (const client of clients) {
  const entry = assets.clients?.[client.clientKey];
  // A capa do catálogo integra o contrato de publicação dos novos portfólios.
  // Se ela aponta para um arquivo versionado inexistente, bloqueia o build.
  if (typeof client.image === "string" && client.image.startsWith("/images/") &&
      !existsSync(resolve("public", client.image.slice(1).split("?")[0]))) {
    errors.push(`${client.slug}: capa do catálogo não encontrada (${client.image})`);
  }
  if (!entry) { errors.push(`${client.slug}: entrada de assets ausente`); continue; }
  for (const field of ["icon", "socialImage", "proof"]) {
    if (!entry[field]) errors.push(`${client.slug}: ${field} ausente`);
  }
  for (const field of ["icon", "socialImage"]) {
    const path = entry[field];
    if (typeof path === "string" && path.startsWith("/images/") && !existsSync(resolve("public", path.slice(1)))) {
      errors.push(`${client.slug}: ${field} não encontrado (${path})`);
    }
  }
  if (client.slug === "poda-arvores-curitiba") {
    const routeFile = resolve("src/routes/portfolio.poda-arvores-curitiba.tsx");
    const routeSource = readFileSync(routeFile, "utf8");
    const sourceSocial = entry.socialImage;
    const expectedSocial = typeof sourceSocial === "string" && sourceSocial.endsWith(".jpg")
      ? sourceSocial
      : String(sourceSocial ?? "").replace(/\.[a-z0-9]+$/i, "-og.jpg");
    const expectedUrl = `https://0web.com.br${expectedSocial}`;
    if (!routeSource.includes(`const social = "${expectedUrl}"`)) {
      errors.push(`${client.slug}: OG route não aponta para o JPEG social derivado (${expectedUrl})`);
    }
  }
}
if (errors.length) { console.error("[portfolio-assets] FAIL"); errors.forEach((e) => console.error(` - ${e}`)); process.exit(1); }
console.log(`[portfolio-assets] OK — ${clients.length} clientes com ícone, imagem social e prova social próprios`);
