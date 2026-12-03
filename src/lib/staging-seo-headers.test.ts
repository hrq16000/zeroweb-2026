import { describe, expect, it } from "bun:test";
import { applyStagingNoindex } from "./staging-seo-headers";

describe("X-Robots-Tag para hosts de staging", () => {
  it("aplica noindex/nofollow em hosts não oficiais, incluindo previews Vercel e Lovable", () => {
    for (const url of [
      "https://zeroweb-2026-preview.vercel.app/presenca-web-essencial",
      "https://preview--zeroweb-growth-engine.lovable.app/presenca-web-essencial",
      "http://localhost:8080/presenca-web-essencial",
    ]) {
      const response = applyStagingNoindex(
        new Response("<main>preview</main>", { headers: { "content-type": "text/html" } }),
        new Request(url),
      );
      expect(response.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
    }
  });

  it("permite auditar indexabilidade no loopback somente quando o LHCI opt-in está ativo", () => {
    const local = applyStagingNoindex(
      new Response("<main>local lhci</main>", { headers: { "content-type": "text/html" } }),
      new Request("http://127.0.0.1:8080/presenca-web-essencial"),
      { allowIndexableLocal: true },
    );
    expect(local.headers.get("X-Robots-Tag")).toBeNull();

    const preview = applyStagingNoindex(
      new Response("<main>preview</main>", { headers: { "content-type": "text/html" } }),
      new Request("https://preview--zeroweb-growth-engine.lovable.app/presenca-web-essencial"),
      { allowIndexableLocal: true },
    );
    expect(preview.headers.get("X-Robots-Tag")).toBe("noindex, nofollow");
  });

  it("não aplica noindex no domínio oficial e preserva a resposta", () => {
    const original = new Response("<main>official</main>", {
      headers: { "content-type": "text/html" },
    });
    const response = applyStagingNoindex(
      original,
      new Request("https://www.0web.com.br/presenca-web-essencial"),
    );
    expect(response.headers.get("X-Robots-Tag")).toBeNull();
  });
});
