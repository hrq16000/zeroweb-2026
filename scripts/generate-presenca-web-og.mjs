#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import sharp from "sharp";
const offerConfig = JSON.parse(await readFile(resolve("src/config/presenca-web-essencial.json"), "utf8"));
const monthlyPriceLabel = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(offerConfig.monthlyInstallment);

const logoPath = resolve("public/0web-logo.png");
const outputPath = resolve("public/og-presenca-web-essencial.jpg");
const logo = await readFile(logoPath);
const logoData = logo.toString("base64");

const svg = [
  '<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">',
  '<defs>',
  '<linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#07142f"/><stop offset=".58" stop-color="#0A1A3A"/><stop offset="1" stop-color="#102b52"/></linearGradient>',
  '<linearGradient id="cyan" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#00D4FF"/><stop offset="1" stop-color="#1977ff"/></linearGradient>',
  '<linearGradient id="gold" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#f1d59a"/><stop offset="1" stop-color="#C9A05C"/></linearGradient>',
  '<filter id="glow"><feGaussianBlur stdDeviation="22"/></filter>',
  '</defs>',
  '<rect width="1200" height="630" fill="url(#bg)"/>',
  '<circle cx="130" cy="550" r="250" fill="#00D4FF" opacity=".12" filter="url(#glow)"/>',
  '<circle cx="1090" cy="70" r="260" fill="#00D4FF" opacity=".12" filter="url(#glow)"/>',
  '<path d="M0 535 C250 440 430 630 690 535 S1020 450 1200 500" fill="none" stroke="#00D4FF" stroke-width="3" opacity=".4"/>',
  '<rect x="50" y="25" width="430" height="140" rx="22" fill="#ffffff"/>',
  '<image href="data:image/png;base64,' + logoData + '" x="70" y="35" width="390" height="120" preserveAspectRatio="xMinYMid meet"/>',
  '<text x="68" y="238" fill="#C9A05C" font-family="Arial,sans-serif" font-size="18" font-weight="700" letter-spacing="4">PACOTE PRESENÇA WEB ESSENCIAL</text>',
  '<text x="68" y="310" fill="#ffffff" font-family="Arial,sans-serif" font-size="48" font-weight="800">Divulga todo dia no</text>',
  '<text x="68" y="370" fill="#00D4FF" font-family="Arial,sans-serif" font-size="52" font-weight="800">WhatsApp e ainda</text>',
  '<text x="68" y="430" fill="#ffffff" font-family="Arial,sans-serif" font-size="48" font-weight="800">não vê retorno?</text>',
  '<text x="68" y="480" fill="#B8C5D6" font-family="Arial,sans-serif" font-size="22">Saia do improviso. Tenha presença digital profissional.</text>',
  '<rect x="68" y="520" width="365" height="70" rx="18" fill="url(#cyan)"/>',
  '<text x="92" y="565" fill="#07142f" font-family="Arial,sans-serif" font-size="31" font-weight="800">' + monthlyPriceLabel + '/mês</text>',
  '<text x="470" y="560" fill="#ffffff" font-family="Arial,sans-serif" font-size="19" font-weight="700">Saiba mais em 0web.com.br</text>',
  '<g transform="translate(760 120)">',
  '<rect x="0" y="0" width="360" height="260" rx="22" fill="#07101f" stroke="#00D4FF" stroke-width="3"/>',
  '<rect x="15" y="18" width="330" height="220" rx="12" fill="#f7fafc"/>',
  '<rect x="15" y="18" width="330" height="34" rx="12" fill="#dbe7f3"/>',
  '<circle cx="34" cy="35" r="5" fill="#00D4FF"/><circle cx="52" cy="35" r="5" fill="#C9A05C"/><circle cx="70" cy="35" r="5" fill="#7b8ca5"/>',
  '<rect x="32" y="70" width="296" height="75" rx="10" fill="url(#cyan)" opacity=".92"/>',
  '<rect x="48" y="91" width="138" height="12" rx="6" fill="#ffffff" opacity=".95"/>',
  '<rect x="48" y="112" width="92" height="7" rx="3" fill="#ffffff" opacity=".7"/>',
  '<rect x="32" y="160" width="88" height="60" rx="8" fill="#e3edf6"/>',
  '<rect x="132" y="160" width="88" height="60" rx="8" fill="#e3edf6"/>',
  '<rect x="232" y="160" width="96" height="60" rx="8" fill="#e3edf6"/>',
  '<path d="M-42 265 H402 L370 286 H-10 Z" fill="#9db1c8"/>',
  '<path d="M-8 285 H368" stroke="#00D4FF" stroke-width="3" opacity=".8"/>',
  '</g>',
  '<g transform="translate(1000 320)">',
  '<rect x="0" y="0" width="132" height="238" rx="25" fill="#050b17" stroke="#C9A05C" stroke-width="3"/>',
  '<rect x="9" y="14" width="114" height="208" rx="17" fill="#102447"/>',
  '<rect x="38" y="7" width="56" height="8" rx="4" fill="#566b86"/>',
  '<circle cx="33" cy="45" r="12" fill="none" stroke="#00D4FF" stroke-width="3"/>',
  '<circle cx="66" cy="45" r="12" fill="none" stroke="#C9A05C" stroke-width="3"/>',
  '<circle cx="99" cy="45" r="12" fill="none" stroke="#00D4FF" stroke-width="3"/>',
  '<rect x="20" y="70" width="92" height="68" rx="10" fill="url(#cyan)" opacity=".75"/>',
  '<rect x="20" y="149" width="42" height="54" rx="7" fill="#dbe7f3"/>',
  '<rect x="70" y="149" width="42" height="54" rx="7" fill="#C9A05C" opacity=".8"/>',
  '</g>',
  '<text x="770" y="590" fill="#C9A05C" font-family="Arial,sans-serif" font-size="16" font-weight="700" letter-spacing="2">SITE • HOSPEDAGEM • CONTEÚDO • IMPULSIONAMENTO</text>',
  '</svg>',
].join("");

await sharp(Buffer.from(svg))
  .jpeg({ quality: 86, progressive: true, mozjpeg: true })
  .toFile(outputPath);

console.log("[pwe-og] generated public/og-presenca-web-essencial.jpg (1200x630)");
