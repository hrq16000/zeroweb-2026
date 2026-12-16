import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const groups = [
  { dir: "reports/portfolio-shots", label: "Runtime responsive capture", match: (name) => name.startsWith("tapera-velha-") },
  { dir: "tests/visual/baseline", label: "Visual regression baseline", match: (name) => name.startsWith("tapera-velha-") },
  { dir: "docs/portfolio/qa/tapera-velha", label: "No-brand composition test", match: (name) => name.endsWith(".png") },
];
const shots = [];
for (const group of groups) {
  if (!existsSync(group.dir)) continue;
  for (const name of readdirSync(group.dir).filter((file) => file.endsWith(".png") && group.match(file))) {
    const bytes = readFileSync(join(group.dir, name));
    shots.push({ label: group.label, name, data: bytes.toString("base64") });
  }
}
if (shots.length < 3) throw new Error(`Expected at least 3 Tapera QA screenshots, found ${shots.length}`);
const figures = shots.map((shot) => `<figure><figcaption>${shot.label} · ${shot.name}</figcaption><img alt="${shot.name}" src="data:image/png;base64,${shot.data}"></figure>`).join("\n");
const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Tapera Velha — QA visual</title><style>body{margin:0;padding:24px;background:#111;color:#f4ead8;font:16px system-ui}h1{margin:0 0 8px}p{color:#c9b99f}main{display:grid;gap:28px}figure{margin:0;padding:16px;background:#24211c;border:1px solid #65513c;border-radius:12px}figcaption{margin:0 0 12px;font-size:13px;color:#f0bd70}img{display:block;width:100%;height:auto;border-radius:6px}</style></head><body><h1>Tapera Velha — evidências de QA</h1><p>Capturas reais do preview, geradas por Playwright durante o build temporário.</p><main>${figures}</main></body></html>`;
mkdirSync("public/qa/tapera-velha", { recursive: true });
writeFileSync("public/qa/tapera-velha/index.html", html);
console.log(`Tapera QA gallery created with ${shots.length} screenshots.`);
