import { resolve } from "node:path";
import { mkdir, cp, writeFile } from "node:fs/promises";
const root = process.cwd(),
  out = process.env.JK_OUT || "/tmp/jk-static";
await mkdir(out, { recursive: true });
const stubs: Record<string, string> = {
  "@tanstack/react-start":
    "export const useServerFn = () => () => { throw Error('shared funnel disabled in standalone'); }",
  "@/lib/dynamic-funnel.functions": "export const submitPortfolioQuiz = null;",
  "@/lib/visitor":
    "export const getSessionId=()=>undefined; export const getVisitorId=()=>undefined;",
  "@/components/portfolio/composition/PortfolioCompositionRoot":
    "import React from 'react'; export const PortfolioCompositionRoot=({children,composition})=>React.createElement('div',{'data-portfolio-composition':composition.slug},children);",
};
const client = await Bun.build({
  entrypoints: [resolve(root, "deploy/jk-delicias-gourmet/entry.tsx")],
  outdir: out,
  naming: "[name].[ext]",
  target: "browser",
  minify: true,
  define: { "process.env.NODE_ENV": '"production"' },
  plugins: [
    {
      name: "standalone-shell",
      setup(b) {
        b.onResolve({ filter: /^(?:@tanstack\/react-start|@\/)/ }, (args) =>
          stubs[args.path]
            ? { path: args.path, namespace: "jk" }
            : {
                path:
                  resolve(root, "src", args.path.slice(2)) +
                  (args.path.endsWith("PortfolioHostCredit") ? ".tsx" : ".ts"),
              },
        );
        b.onLoad({ filter: /.*/, namespace: "jk" }, (args) => ({
          contents: stubs[args.path],
          loader: "js",
          resolveDir: root,
        }));
      },
    },
  ],
});
if (!client.success) throw new Error(client.logs.join("\n"));
await mkdir(out + "/api", { recursive: true });
const server = await Bun.build({
  entrypoints: [resolve(root, "deploy/jk-delicias-gourmet/order.ts")],
  outdir: out + "/api",
  target: "node",
  format: "cjs",
  naming: "order.cjs",
  minify: true,
});
if (!server.success) throw new Error(server.logs.join("\n"));
await cp(root + "/public/images/jk-delicias-gourmet", out + "/images/jk-delicias-gourmet", {
  recursive: true,
});
await writeFile(
  out + "/index.html",
  `<!doctype html>
<html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#fcf7ee">
<title>JK Delícias Gourmet | Cardápio em São José dos Pinhais</title><meta name="description" content="Monte seu pedido de pães caseiros, salgados, mini pizzas e doces da JK Delícias Gourmet em São José dos Pinhais.">
<meta property="og:title" content="JK Delícias Gourmet — Cardápio do dia"><meta property="og:description" content="Tudo fresquinho e preparado com carinho. Escolha suas delícias e envie seu pedido direto à JK."><meta property="og:image" content="https://jk-delicias-gourmet-0web.vercel.app/images/jk-delicias-gourmet/social-og.jpg"><meta property="og:type" content="website"><meta property="og:url" content="https://jk-delicias-gourmet-0web.vercel.app/"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="JK Delícias Gourmet"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><link rel="canonical" href="https://jk-delicias-gourmet-0web.vercel.app/">
<link rel="icon" href="/images/jk-delicias-gourmet/logo.webp"><link rel="stylesheet" href="/entry.css"><style>html{scroll-behavior:smooth}body{margin:0}button,input,select,textarea{color:inherit}[data-portfolio-host-credit]{text-align:center;font-size:13px;padding:24px 0;color:#6f5142}[data-portfolio-host-credit] a{text-decoration:underline}</style></head>
<body><div id="root"></div><noscript>Ative o JavaScript para montar seu pedido. JK Delícias Gourmet, Avenida Rui Barbosa, 12069, São José dos Pinhais – PR.</noscript><script defer src="/entry.js"></script></body></html>`,
);
await writeFile(
  out + "/vercel.json",
  JSON.stringify(
    {
      version: 2,
      builds: [
        { src: "api/order.cjs", use: "@vercel/node" },
        { src: "**", use: "@vercel/static" },
      ],
      routes: [
        { src: "/api/order", dest: "/api/order.cjs" },
        { src: "/portfolio/jk-delicias-gourmet/?", dest: "/index.html" },
        { handle: "filesystem" },
      ],
    },
    null,
    2,
  ),
);
console.log("Standalone ready", out);
