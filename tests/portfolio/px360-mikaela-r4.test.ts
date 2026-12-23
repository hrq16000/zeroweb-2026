import { describe, expect, test } from "bun:test";
import { existsSync, readFileSync } from "node:fs";
const source=readFileSync("src/components/site/MikaelaDiaristaPage.tsx","utf8");
const route=readFileSync("src/routes/portfolio.mikaela-diarista.tsx","utf8");
describe("Mikaela R4 — janela de descanso",()=>{
  test("oferta antecede janela editorial e movimento respeita preferências",()=>{
    expect(source.indexOf('className="mikaela-offer"')).toBeLessThan(source.indexOf('data-mikaela-room>'));
    expect(source).toContain("R$ 175");
    expect(source).toContain("prefers-reduced-motion: reduce");
    expect(source).toContain("requestAnimationFrame(paint)");
    expect(route).toContain("horizontal offer ribbon");
  });
  test("fotos reais com fonte, aviso e responsividade",()=>{
    for(const file of ["foto-sala.webp","foto-sala-640.webp","foto-cuidado.webp"]){expect(existsSync(`public/images/mikaela-diarista/${file}`)).toBe(true);expect(source).toContain(file);}
    expect(source).toContain("Nenad Stojković / Shixart1985");
    expect(source).toContain("não retrato nem trabalho de Mikaela");
  });
});
