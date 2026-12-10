import { describe, expect, test } from "bun:test";
import { readFileSync } from "fs";
import { resolve } from "path";

const headerSrc = readFileSync(
  resolve(__dirname, "../Header.tsx"),
  "utf8",
);

describe("Header menu", () => {
  test("usa um único acesso ao Catálogo de Serviços, sem listar serviços no menu", () => {
    expect(headerSrc).toMatch(/to="\/servicos"/);
    expect(headerSrc).toMatch(/Catálogo de Serviços/);
    expect(headerSrc).not.toMatch(/params=\{\{ slug: s\.slug \}\}/);
    expect(headerSrc).not.toMatch(/menuServices/);
    expect(headerSrc).not.toMatch(/Loja de Serviços|Abrir loja/);
  });

  test("mantém apenas os caminhos principais na navegação", () => {
    const desktopNav = headerSrc.split("const desktopNav")[1]?.split("];")[0] ?? "";
    const mobileNav = headerSrc.split("const mobileNav")[1]?.split("];")[0] ?? "";
    const navBlock = [desktopNav, mobileNav].join("\n");
    expect(navBlock).toMatch(/label: "Soluções"/);
    expect(navBlock).toMatch(/label: "Portfólio"/);
    expect(navBlock).toMatch(/label: "Contato"/);
    expect(navBlock).not.toMatch(/label: "Cases"|label: "Planos"|label: "FAQ"|label: "Blog"/);
  });

  test("fecha menu ao trocar de rota", () => {
    expect(headerSrc).toMatch(/useEffect\(\(\) => \{\s*setOpen\(false\);\s*\}, \[pathname\]\)/);
  });

  test("fecha menu ao clicar fora (mousedown/touchstart) e Escape", () => {
    expect(headerSrc).toMatch(/addEventListener\("mousedown"/);
    expect(headerSrc).toMatch(/addEventListener\("touchstart"/);
    expect(headerSrc).toMatch(/e\.key === "Escape"/);
  });
});

describe("Footer service links", () => {
  const footerSrc = readFileSync(
    resolve(__dirname, "../Footer.tsx"),
    "utf8",
  );

  test("todos os links de Soluções/Tecnologia usam /servicos/{slug}", () => {
    const linkRe = /label:\s*"[^"]+",\s*to:\s*"([^"]+)"/g;
    const tos: string[] = [];
    let m: RegExpExecArray | null;
    while ((m = linkRe.exec(footerSrc))) tos.push(m[1]);
    const serviceLikePaths = tos.filter((t) =>
      /^\/(criacao-sites|landing-pages|seo|automacao|ia|desenvolvimento|redes-sociais)$/.test(t),
    );
    expect(serviceLikePaths).toEqual([]);
  });
});
