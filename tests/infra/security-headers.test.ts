import { describe, expect, it } from "bun:test";
import { SECURITY_HEADERS } from "../../src/lib/security-headers";

describe("security headers", () => {
  it("permits same-origin geolocation for the explicit GPS fallback only", () => {
    expect(SECURITY_HEADERS["permissions-policy"]).toBe("geolocation=(self), microphone=(), camera=(), payment=()");
  });
  it("allows the approved OpenStreetMap iframe used by local portfolio maps", () => {
    expect(SECURITY_HEADERS["content-security-policy"]).toContain("https://www.openstreetmap.org");
  });
});


describe("portfolio map embedding", () => {
  it("allows the approved Google Maps iframe used by local portfolio pages", () => {
    expect(SECURITY_HEADERS["content-security-policy"]).toContain("https://maps.google.com");
    expect(SECURITY_HEADERS["content-security-policy"]).toContain("https://www.google.com");
  });
});
