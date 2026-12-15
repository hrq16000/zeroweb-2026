import { describe, expect, it } from "bun:test";
import { SECURITY_HEADERS } from "../../src/lib/security-headers";

describe("security headers", () => {
  it("allows the approved OpenStreetMap iframe used by local portfolio maps", () => {
    expect(SECURITY_HEADERS["content-security-policy"]).toContain("https://www.openstreetmap.org");
  });
});
