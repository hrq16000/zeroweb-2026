const HEADERS = [
  "received_at",
  "name",
  "whatsapp",
  "email",
  "moment",
  "plan",
  "consent",
  "consent_at",
  "source",
  "landing_page",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
];

function doPost(e) {
  try {
    const payload = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    const properties = PropertiesService.getScriptProperties();
    const expectedToken = properties.getProperty("PRESENCA_WEB_TOKEN");
    const spreadsheetId = properties.getProperty("PRESENCA_WEB_SPREADSHEET_ID");

    if (!expectedToken || payload.token !== expectedToken) {
      return jsonResponse({ ok: false, reason: "unauthorized" });
    }
    if (!spreadsheetId) {
      return jsonResponse({ ok: false, reason: "spreadsheet_not_configured" });
    }

    const lock = LockService.getScriptLock();
    if (!lock.tryLock(5000)) {
      return jsonResponse({ ok: false, reason: "busy" });
    }

    try {
      const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
      let sheet = spreadsheet.getSheetByName("Leads");
      if (!sheet) sheet = spreadsheet.insertSheet("Leads");
      if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

      const row = HEADERS.map(function (key) {
        if (key === "consent") return payload.consent === true ? "Sim" : "Não";
        return safeCell(payload[key]);
      });
      sheet.appendRow(row);
    } finally {
      lock.releaseLock();
    }

    return jsonResponse({ ok: true });
  } catch (_error) {
    // Não registrar payload, e-mail, telefone ou outros dados pessoais em logs.
    return jsonResponse({ ok: false, reason: "internal_error" });
  }
}

function safeCell(value) {
  const text = String(value == null ? "" : value)
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .trim()
    .slice(0, 500);

  // Evita que dados enviados pelo formulário sejam interpretados como fórmulas.
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function jsonResponse(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
