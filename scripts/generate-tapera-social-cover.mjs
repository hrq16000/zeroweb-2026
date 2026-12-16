#!/usr/bin/env node
import { createHash } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";

const LOGO_URL = "https://res.cloudinary.com/dqnwlodjs/image/upload/v1797386493/tapera-velha-logo-official.png";
const PRODUCT_URL = "https://static.saipos.com/saipos-estatico/img-items/84530/store_item/1dc5cf5f640c4f1c9590e7b28b51a9b6.jpeg";
const outputDir = resolve("public/images/tapera-velha");
await mkdir(outputDir, { recursive: true });

async function fetchImage(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!response.ok) throw new Error(`Falha ao baixar material Tapera Velha: HTTP ${response.status} — ${url}`);
  const headerMime = (response.headers.get("content-type") || "").split(";")[0].trim().toLowerCase();
  const pathname = new URL(url).pathname.toLowerCase();
  const inferredMime = pathname.endsWith(".png") ? "image/png"
    : pathname.endsWith(".webp") ? "image/webp"
    : pathname.endsWith(".jpg") || pathname.endsWith(".jpeg") ? "image/jpeg" : null;
  const mime = headerMime.startsWith("image/") ? headerMime : inferredMime;
  if (!mime) throw new Error(`Tipo de imagem não reconhecido: ${headerMime || "ausente"}`);
  const buffer = Buffer.from(await response.arrayBuffer());
  if (buffer.length < 1024) throw new Error("Imagem remota vazia/incompleta.");
  return { buffer, sha256: createHash("sha256").update(buffer).digest("hex") };
}

const [logo, product] = await Promise.all([fetchImage(LOGO_URL), fetchImage(PRODUCT_URL)]);
const logoSocial = await sharp(logo.buffer).rotate().resize(150, 150, { fit: "contain" }).png().toBuffer();
const logoCard = await sharp(logo.buffer).rotate().resize(150, 150, { fit: "contain" }).png().toBuffer();
const socialPhoto = await sharp(product.buffer).rotate().resize(490, 630, { fit: "cover", position: "centre" }).jpeg({ quality: 88 }).toBuffer();
const socialBase = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#211811"/><stop offset=".58" stop-color="#17120e"/><stop offset="1" stop-color="#0e0c0a"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#bg)"/><circle cx="120" cy="40" r="260" fill="#8a4e24" opacity=".12"/>
<path d="M58 42H1142V588H58Z" fill="none" stroke="#c58a45" stroke-opacity=".58" stroke-width="2"/>
<path d="M58 202H650" stroke="#c58a45" stroke-width="2" opacity=".8"/>
<text x="270" y="126" fill="#f3e5d1" font-family="Georgia,serif" font-size="54" letter-spacing="-1">Tapera Velha</text>
<text x="274" y="170" fill="#d99b50" font-family="Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="5">RESTAURANTE &amp; PIZZARIA</text>
<text x="88" y="290" fill="#f3e5d1" font-family="Georgia,serif" font-size="52">Mais que pizza.</text>
<text x="88" y="350" fill="#d99b50" font-family="Georgia,serif" font-size="48" font-style="italic">Momentos que ficam.</text>
<text x="90" y="420" fill="#e5d4bd" font-family="Arial,sans-serif" font-size="23">Pizzas, combos e almoço caseiro</text>
<text x="90" y="468" fill="#e5d4bd" font-family="Arial,sans-serif" font-size="20">Desde 2021 · Veneza · Fazenda Rio Grande — PR</text>
<rect x="90" y="520" width="430" height="3" fill="#d99b50"/>
<text x="90" y="555" fill="#d99b50" font-family="Arial,sans-serif" font-size="16" font-weight="700" letter-spacing="3">SABOR QUE REÚNE À MESA</text>
</svg>`);
const socialFade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="180" height="630"><defs><linearGradient id="fade" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#17120e" stop-opacity="1"/><stop offset="1" stop-color="#17120e" stop-opacity="0"/></linearGradient></defs><rect width="180" height="630" fill="url(#fade)"/></svg>`);
const socialFrame = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><path d="M58 42H1142V588H58Z" fill="none" stroke="#c58a45" stroke-opacity=".58" stroke-width="2"/><path d="M710 0H1200M710 624H1200" stroke="#d99b50" stroke-width="6"/></svg>`);
await sharp(socialBase).composite([
  { input: socialPhoto, left: 710, top: 0 },
  { input: socialFade, left: 690, top: 0 },
  { input: logoSocial, left: 86, top: 72 },
  { input: socialFrame, left: 0, top: 0 },
]).jpeg({ quality: 90 }).toFile(resolve(outputDir, "social-cover.jpg"));

const cardBase = await sharp(product.buffer).rotate().resize(1280, 800, { fit: "cover", position: "centre" }).toBuffer();
const cardOverlay = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="1280" height="800"><defs><linearGradient id="shade" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#17120e" stop-opacity=".54"/><stop offset=".48" stop-color="#17120e" stop-opacity=".05"/><stop offset="1" stop-color="#17120e" stop-opacity=".25"/></linearGradient></defs><rect width="1280" height="800" fill="url(#shade)"/><rect x="26" y="26" width="1228" height="748" rx="8" fill="none" stroke="#d99b50" stroke-opacity=".7" stroke-width="3"/></svg>`);
const badge = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="190" height="190"><circle cx="95" cy="95" r="91" fill="#17120e" fill-opacity=".94" stroke="#d99b50" stroke-width="5"/></svg>`);
await sharp(cardBase).composite([
  { input: cardOverlay, left: 0, top: 0 },
  { input: badge, left: 48, top: 48 },
  { input: logoCard, left: 68, top: 68 },
]).webp({ quality: 90 }).toFile(resolve(outputDir, "capa-card.webp"));

const source = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630"><metadata>Tapera Velha social recipe; logo sha256=${logo.sha256}; product sha256=${product.sha256}; photo=${PRODUCT_URL}; logo=${LOGO_URL}</metadata><rect width="1200" height="630" fill="#17120e"/></svg>\n`;
await writeFile(resolve(outputDir, "social-source.svg"), source, "utf8");
console.log("[tapera-social] social-cover.jpg 1200x630 e capa-card.webp 1280x800 gerados com logo original e foto real do cardápio.");
