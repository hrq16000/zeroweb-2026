import { describe, expect, test } from "bun:test";
import { readFileSync } from "node:fs";

const bootstrap = readFileSync("src/components/site/AnalyticsBootstrap.tsx", "utf8");
const banner = readFileSync("src/components/site/ConsentBanner.tsx", "utf8");
const quiz = readFileSync("src/lib/site-profissional/Quiz.tsx", "utf8");
const analytics = readFileSync("src/lib/analytics.ts", "utf8");
const config = readFileSync("src/lib/site-config.ts", "utf8");

describe("Meta Pixel — medição imediata com escolha válida", () => {
  test("mantém dataset confirmado e PageView único no init após consentimento", () => {
    expect(config).toContain("1154892290642859");
    expect(bootstrap).toContain('c.decided === true && c.ad_storage === "granted"');
    expect(bootstrap).toContain("else if (adConsentGranted())");
    expect(bootstrap).toContain('adConsentGranted() ? "grant" : "revoke"');
    expect(bootstrap.match(/\("track", "PageView"\)/g)).toHaveLength(1);
    expect(bootstrap).toContain('window.addEventListener("0web:consent", load)');
    expect(bootstrap).not.toContain("adConsentDenied");
    expect(banner).toContain("if (!c.decided) setVisible(true)");
  });
  test("Lead e Contact exigem concessão atual, sem duplicação ou PII no evento Lead", () => {
    expect(quiz).toContain("if (result.created === true)");
    expect(quiz).toContain('consent.decided === true &&');
    expect(quiz).toContain('consent.ad_storage === "granted"');
    expect(quiz.match(/pixel\.fbq\("track", "Lead", \{ source: offer \}\)/g)).toHaveLength(1);
    expect(analytics).toContain('consent.decided === true && consent.ad_storage === "granted"');
  });
});
