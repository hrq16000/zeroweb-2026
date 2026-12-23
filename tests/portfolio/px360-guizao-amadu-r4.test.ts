import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
const read=(f:string)=>readFileSync(f,"utf8");
describe("PX360 R4 — ofício e café",()=>{
 test("Guizão usa cadeira editorial real, bancada de ofício e flyer original",()=>{
   const markup=read("src/routes/-guizao-markup.html");
   const runtime=read("src/routes/-guizao-runtime.ts");
   expect(markup).toContain("cadeira-editorial.webp");
   expect(markup).toContain("Barney Goodman");
   expect(markup).toContain("guizao.webp");
   expect(markup).toContain("oficio-razor.webp");
   expect(runtime).toContain("paintBench");
   expect(existsSync("public/images/barbearia-do-guizao/social-editorial.jpg")).toBe(true);
   expect(markup).toContain("data-funnel");
 });
 test("Amadú mantém filme de três cenas com materiais reais e atribuição",()=>{
   const markup=read("src/routes/-amadu-markup.html");
   const css=read("src/routes/amadu-portfolio.css");
   expect(markup).toContain("foto-rua.webp");
   expect(markup).toContain("foto-balcao.webp");
   expect(markup).toContain("foto-cup.webp");
   expect(markup).toContain("Fronteira");
   expect(css).toContain("prefers-reduced-motion");
   expect(existsSync("public/images/amadu-cafe/social-editorial.jpg")).toBe(true);
 });
});
