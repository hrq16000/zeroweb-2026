#!/usr/bin/env node
/**
 * Gera a capa social oficial da Tapera Velha usando somente a marca do cliente
 * e uma fotografia pública do cardápio Saipos. O SVG-fonte é versionável;
 * generate-social-jpg.mjs rasteriza para JPEG 1200x630 e registra socialVersion.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const LOGO_URL = "https://res.cloudinary.com/dqnwlodjs/image/upload/v1797386493/tapera-velha-logo-official.png";
const PRODUCT_URL = "https://static.saipos.com/saipos-estatico/img-items/84530/store_item/1dc5cf5f640c4f1c9590e7b28b51a9b6.jpeg";
const outputDir = resolve("public/images/tapera-velha");
await mkdir(outputDir, { recursive: true });

async function imageData(url, required = true) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const headerMime = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
    const pathname = new URL(url).pathname.toLowerCase();
    const inferredMime = pathname.endsWith(".png") ? "image/png"
      : pathname.endsWith(".webp") ? "image/webp"
      : pathname.endsWith(".jpg") || pathname.endsWith(".jpeg") ? "image/jpeg"
      : null;
    const mime = headerMime.startsWith("image/") ? headerMime : inferredMime;
    if (!mime) throw new Error(`content-type inválido: ${headerMime || "ausente"}`);
    const bytes = Buffer.from(await response.arrayBuffer());
    if (bytes.length < 1024) throw new Error("imagem remota vazia/incompleta");
    return `data:${mime};base64,${bytes.toString("base64")}`;
  } catch (error) {
    if (required) throw new Error(`Não foi possível obter o logotipo original da Tapera Velha: ${error.message}`);
    console.warn(`[tapera-social] fotografia indisponível; capa será brand-led: ${error.message}`);
    return null;
  }
}

const [logo, product] = await Promise.all([imageData(LOGO_URL, true), imageData(PRODUCT_URL, false)]);
const productLayer = product
  ? `<image href="${product}" x="710" y="0" width="490" height="630" preserveAspectRatio="xMidYMid slice" clip-path="url(#photoClip)"/><rect x="690" y="0" width="180" height="630" fill="url(#photoFade)"/>`
  : `<rect x="710" y="0" width="490" height="630" fill="url(#fallbackPanel)"/><circle cx="955" cy="315" r="190" fill="#e7b85d" stroke="#8d4c21" stroke-width="20"/><circle cx="955" cy="315" r="166" fill="#d97835" stroke="#f4d9a1" stroke-width="9"/><g fill="#9c3322"><circle cx="885" cy="240" r="22"/><circle cx="1005" cy="240" r="22"/><circle cx="930" cy="330" r="22"/><circle cx="1050" cy="365" r="22"/><circle cx="865" cy="390" r="22"/></g><g fill="#5d7c38"><path d="M960 190l15 40-30-4zM1070 285l-38 14 15-29zM970 420l-10-40 31 10z"/></g>`;
const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="1200" height="630" viewBox="0 0 1200 630">
<defs>
 <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#211811"/><stop offset=".58" stop-color="#17120e"/><stop offset="1" stop-color="#0e0c0a"/></linearGradient>
 <linearGradient id="photoFade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#17120e" stop-opacity="1"/><stop offset="1" stop-color="#17120e" stop-opacity="0"/></linearGradient>
 <linearGradient id="fallbackPanel" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#48301f"/><stop offset="1" stop-color="#17120e"/></linearGradient>
 <clipPath id="photoClip"><path d="M760 0H1200V630H760Q730 500 745 315Q730 130 760 0Z"/></clipPath>
</defs>
<rect width="1200" height="630" fill="url(#bg)"/>
<circle cx="120" cy="40" r="260" fill="#8a4e24" opacity=".12"/>
<path d="M58 42H1142V588H58Z" fill="none" stroke="#c58a45" stroke-opacity=".58" stroke-width="2"/>
<path d="M58 202H650" stroke="#c58a45" stroke-width="2" opacity=".8"/>
<image href="${logo}" x="86" y="72" width="150" height="150" preserveAspectRatio="xMidYMid meet"/>
<text x="270" y="126" fill="#f3e5d1" font-family="Georgia,serif" font-size="54" letter-spacing="-1">Tapera Velha</text>
<text x="274" y="170" fill="#d99b50" font-family="Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="5">RESTAURANTE &amp; PIZZARIA</text>
<text x="88" y="290" fill="#f3e5d1" font-family="Georgia,serif" font-size="52">Mais que pizza.</text>
<text x="88" y="350" fill="#d99b50" font-family="Georgia,serif" font-size="48" font-style="italic">Momentos que ficam.</text>
<text x="90" y="420" fill="#e5d4bd" font-family="Arial,sans-serif" font-size="23">Pizzas, combos e almoço caseiro</text>
<text x="90" y="468" fill="#e5d4bd" font-family="Arial,sans-serif" font-size="20">Desde 2021 · Veneza · Fazenda Rio Grande — PR</text>
<rect x="90" y="520" width="430" height="3" fill="#d99b50"/>
<text x="90" y="555" fill="#d99b50" font-family="Arial,sans-serif" font-size="16" font-weight="700" letter-spacing="3">SABOR QUE REÚNE À MESA</text>
${productLayer}
<path d="M710 0H1200" stroke="#d99b50" stroke-width="6"/>
<path d="M710 624H1200" stroke="#d99b50" stroke-width="6"/>
</svg>`;
await writeFile(resolve(outputDir, "social-source.svg"), svg, "utf8");
console.log("[tapera-social] SVG social brand-led gerado com logotipo original e foto real do cardápio.");
