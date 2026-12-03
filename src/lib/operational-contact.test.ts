import { describe, expect, it } from "bun:test";
import { buildOrderSupportLink, getOperationalContact } from "./contact.server";

describe("institutional 0WEB contact", () => {
  it("uses the universal institutional WhatsApp number", () => {
    expect(getOperationalContact().whatsappNumber).toBe("5541997452053");
  });

  it("builds order-support links with the institutional destination", () => {
    const link = buildOrderSupportLink({
      orderRef: "0WEB-TEST-1",
      message: "Solicito atendimento",
    });
    expect(link).toContain("https://wa.me/5541997452053?");
    expect(link).toContain("0WEB-TEST-1");
  });
});
