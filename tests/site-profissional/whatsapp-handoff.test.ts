import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";
import {
  buildSiteProfessionalWhatsApp,
  siteProfessionalSuccess,
  sealSiteProfessionalHandoff,
  openSiteProfessionalHandoff,
} from "../../src/lib/site-profissional/whatsapp-handoff.server";
import {
  safeWhatsAppHandoff,
  readWhatsAppHandoff,
  rememberWhatsAppHandoff,
} from "../../src/lib/site-profissional/whatsapp-handoff";

const details = {
  city: "Curitiba/PR",
  segment: "Serviços",
  services: "Criar meu site",
  priority: "Credibilidade",
};
const destination = buildSiteProfessionalWhatsApp("5511999999999", details)!;
const secret = "synthetic-test-credential-not-a-real-secret";
const url = sealSiteProfessionalHandoff(details, secret, 100)!;
const token = new URL(url, "https://0web.com.br").searchParams.get("handoff")!;
describe("Handoff do diagnóstico após gravação", () => {
  test("resumo de clique para conversar, sem telefone do visitante nem UTM", () => {
    const parsed = new URL(destination);
    expect(parsed.hostname).toBe("wa.me");
    expect(parsed.pathname).toBe("/5511999999999");
    const text = parsed.searchParams.get("text")!;
    for (const value of Object.values(details)) expect(text).toContain(value);
    expect(text).not.toContain("utm_");
    expect(buildSiteProfessionalWhatsApp("invalid", details)).toBeNull();
  });
  test("criação e dedup mantêm a mesma rota; native usa 303; ausência de contato tem fallback", async () => {
    for (const created of [true, false]) {
      const json = siteProfessionalSuccess(false, { ok: true, created }, url, created ? 201 : 200);
      expect(await json.json()).toEqual({ ok: true, created, whatsappPath: url });
      expect(json.headers.get("cache-control")).toContain("no-store");
      const native = siteProfessionalSuccess(true, { ok: true, created }, url);
      expect(native.status).toBe(303);
      expect(native.headers.get("location")).toBe(url);
    }
    expect(
      siteProfessionalSuccess(true, { ok: true, created: true }, null).headers.get("location"),
    ).toBe("/site-profissional/obrigado");
  });
  test("token autenticado, expirável e sem contato público", () => {
    expect(openSiteProfessionalHandoff(token, secret, 101)).toEqual(details);
    expect(openSiteProfessionalHandoff(token, "wrong-key", 101)).toBeNull();
    expect(
      openSiteProfessionalHandoff(
        token.slice(0, 50) + (token[50] === "A" ? "B" : "A") + token.slice(51),
        secret,
        101,
      ),
    ).toBeNull();
    expect(openSiteProfessionalHandoff(token, secret, 600100)).toBeNull();
    expect(url).not.toContain("wa.me");
    expect(url).not.toContain("Curitiba");
  });
  test("URL allowlist rejeita protocolos, destinos e parâmetros arbitrários", () => {
    for (const bad of [
      "javascript:alert(1)",
      "https://wa.me.evil.test/5511999999999?text=x",
      "https://wa.me:444/5511999999999?text=x",
      "https://wa.me/123?text=x",
      "https://wa.me/5511999999999?text=x&redirect=bad",
      "https://wa.me/5511999999999?text=x&text=y",
    ])
      expect(safeWhatsAppHandoff(bad)).toBeNull();
    expect(safeWhatsAppHandoff(url)).toBe(url);
  });
  test("lembrança opcional só na sessão e com expiração", () => {
    const data = new Map<string, string>();
    const storage = {
      setItem: (k: string, v: string) => {
        data.set(k, v);
      },
      getItem: (k: string) => data.get(k) ?? null,
      removeItem: (k: string) => {
        data.delete(k);
      },
    };
    expect(readWhatsAppHandoff(storage, 10)).toBeNull();
    rememberWhatsAppHandoff(storage, url, 10);
    expect(readWhatsAppHandoff(storage, 11)).toBe(url);
    expect(readWhatsAppHandoff(storage, 600011)).toBeNull();
    expect(data.size).toBe(0);
  });
  test("API produz handoff apenas depois do insert e não duplica a notificação", () => {
    const api = readFileSync("src/routes/api/public/site-profissional.ts", "utf8");
    expect(api.indexOf('.from("lead_submissions")')).toBeLessThan(
      api.indexOf("const whatsappPath ="),
    );
    expect(api.indexOf('return fail(503, "storage")')).toBeLessThan(
      api.indexOf("const whatsappPath ="),
    );
    expect(api.indexOf("if (!data) return success")).toBeLessThan(api.indexOf("await notifyLead"));
    const quiz = readFileSync("src/lib/site-profissional/Quiz.tsx", "utf8");
    expect(quiz.indexOf('window.open("about:blank"')).toBeLessThan(
      quiz.indexOf('await fetch("/api/public/site-profissional"'),
    );
    expect(quiz).toContain("whatsappTab?.close()");
    expect(quiz).toContain("window.location.assign(whatsappUrl)");
    expect(quiz).toContain('window.location.assign("/site-profissional/obrigado")');
  });
});

test("planilha é cadastro independente do resultado do e-mail", () => {
  const alert = readFileSync("src/lib/site-profissional/alert.server.ts", "utf8");
  expect(alert).toContain("Promise.all");
  expect(alert).toContain("valueInputOption=RAW&insertDataOption=INSERT_ROWS");
  expect(alert).not.toContain('if (mail !== "accepted")');
  expect(alert).toContain('sheetReceipt !== "accepted"');
  expect(alert).toContain("sheetReceipt");
});
