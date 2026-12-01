import { afterEach, beforeEach, describe, expect, it } from "bun:test";
import { buildOrderSupportLink, getOperationalContact } from "./contact.server";

describe("institutional 0WEB contact", () => {
  const originalNumber = process.env.SUPPORT_WHATSAPP_NUMBER;
  const testNumber = "5511999990000";

  beforeEach(() => {
    process.env.SUPPORT_WHATSAPP_NUMBER = testNumber;
  });

  afterEach(() => {
    if (originalNumber === undefined) delete process.env.SUPPORT_WHATSAPP_NUMBER;
    else process.env.SUPPORT_WHATSAPP_NUMBER = originalNumber;
  });

  it("uses the number supplied by the server environment", () => {
    expect(getOperationalContact().whatsappNumber).toBe(testNumber);
  });

  it("builds order-support links with the institutional destination", () => {
    const link = buildOrderSupportLink({
      orderRef: "0WEB-TEST-1",
      message: "Solicito atendimento",
    });
    expect(link).toContain(`https://wa.me/${testNumber}?`);
    expect(link).toContain("0WEB-TEST-1");
  });
});
