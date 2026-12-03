/**
 * Presença Web Essencial — Google Sheets backup.
 *
 * Configuration is stored only in Script Properties:
 * - PWE_SPREADSHEET_ID
 * - PWE_SHARED_SECRET
 *
 * Never log request bodies, secrets, endpoint URLs or personal data.
 */

const PWE_TAB_NAME_ = "Leads";
const PWE_REQUIRED_HEADERS_ = [
  "received_at",
  "name",
  "whatsapp",
  "email",
  "moment",
  "plan",
  "consent",
  "consent_at",
  "landing_page",
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_content",
  "lead_id"
];
const PWE_MOMENTS_ = ["sem-site", "site-desatualizado", "melhorar-resultados"];
const PWE_PLANS_ = ["mensal", "anual", "orientacao"];
const PWE_LANDING_PAGE_ = "https://0web.com.br/presenca-web-essencial";

function doPost(e) {
  const properties = PropertiesService.getScriptProperties();
  const spreadsheetId = properties.getProperty("PWE_SPREADSHEET_ID");
  const expectedSecret = properties.getProperty("PWE_SHARED_SECRET");
  if (!spreadsheetId || !expectedSecret) {
    return json_({ ok: false, error: "not_configured" });
  }

  const rawBody = e && e.postData && e.postData.contents ? e.postData.contents : "";
  if (!rawBody || rawBody.length > 12000) {
    return json_({ ok: false, error: "invalid_request" });
  }

  let body;
  try {
    body = JSON.parse(rawBody);
  } catch (_) {
    return json_({ ok: false, error: "invalid_json" });
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return json_({ ok: false, error: "invalid_request" });
  }

  const suppliedSecret = String(body.secret || "");
  delete body.secret;
  if (!constantTimeEquals_(suppliedSecret, expectedSecret)) {
    return json_({ ok: false, error: "unauthorized" });
  }

  if (properties.getProperty("PWE_FIELD_CONTRACT_CONFIRMED") !== "yes") {
    return json_({ ok: false, error: "field_contract_not_confirmed" });
  }

  const lead = validateLead_(body);
  if (!lead) return json_({ ok: false, error: "invalid_payload" });

  // Acquire the global lock only after authentication and payload validation.
  // Unauthenticated traffic must not be able to hold the sheet-write lock.
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(1000)) return json_({ ok: false, error: "busy" });

  try {
    const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
    const sheet = spreadsheet.getSheetByName(PWE_TAB_NAME_);
    if (!sheet) return json_({ ok: false, error: "sheet_not_found" });

    const headers = sheet
      .getRange(1, 1, 1, Math.max(1, sheet.getLastColumn()))
      .getValues()[0]
      .map(function (value) { return String(value || "").trim(); });

    // Validate the existing business schema before making any sheet mutation.
    const requiredDataHeaders = PWE_REQUIRED_HEADERS_.filter(function (header) {
      return header !== "lead_id";
    });
    const headerMap = {};
    headers.forEach(function (header, index) {
      if (header) headerMap[header] = index;
    });
    if (requiredDataHeaders.some(function (header) {
      return headerMap[header] === undefined;
    })) {
      return json_({ ok: false, error: "sheet_schema_mismatch" });
    }

    let leadIdIndex = headers.indexOf("lead_id");
    if (leadIdIndex < 0) {
      leadIdIndex = headers.length;
      sheet.getRange(1, leadIdIndex + 1).setValue("lead_id");
      headers.push("lead_id");
      headerMap.lead_id = leadIdIndex;
    }

    const leadIdColumn = headerMap.lead_id + 1;
    const lastRow = sheet.getLastRow();
    if (lastRow >= 2) {
      const existing = sheet
        .getRange(2, leadIdColumn, lastRow - 1, 1)
        .createTextFinder(lead.lead_id)
        .matchEntireCell(true)
        .findNext();
      if (existing) {
        return json_({ ok: true, duplicate: true, lead_id: lead.lead_id });
      }
    }

    // Map only the existing, contract-named sheet headers. The legacy "source"
    // column is intentionally left blank: no source value is inferred.
    const row = new Array(headers.length).fill("");
    Object.keys(lead).forEach(function (key) {
      if (headerMap[key] !== undefined) row[headerMap[key]] = sheetCellValue_(lead[key]);
    });

    const nextRow = Math.max(2, sheet.getLastRow() + 1);
    sheet.getRange(nextRow, 1, 1, headers.length).setValues([row]);
    SpreadsheetApp.flush();
    return json_({ ok: true, duplicate: false, lead_id: lead.lead_id });
  } catch (_) {
    return json_({ ok: false, error: "server_error" });
  } finally {
    lock.releaseLock();
  }
}
function authorizeSpreadsheetAccess() {
  const spreadsheetId = PropertiesService.getScriptProperties().getProperty("PWE_SPREADSHEET_ID");
  if (!spreadsheetId) throw new Error("Configure PWE_SPREADSHEET_ID em Script Properties antes de autorizar.");
  const spreadsheet = SpreadsheetApp.openById(spreadsheetId);
  const sheet = spreadsheet.getSheetByName(PWE_TAB_NAME_);
  if (!sheet) throw new Error("A aba Leads não foi encontrada na planilha configurada.");
  return sheet.getName();
}

function doGet() {
  return json_({ ok: false, error: "method_not_allowed" });
}

function validateLead_(body) {
  const leadId = String(body.lead_id || "").trim();
  const name = clean_(body.name, 100);
  const whatsapp = String(body.whatsapp || "").replace(/\D/g, "");
  const email = clean_(body.email, 254).toLowerCase();
  const moment = String(body.moment || "");
  const plan = String(body.plan || "");
  const consent = String(body.consent || "");
  const receivedAt = parseDate_(body.received_at);
  const consentAt = parseDate_(body.consent_at);
  const landingPage = String(body.landing_page || "");
  const utmSource = clean_(body.utm_source, 120);
  const utmMedium = clean_(body.utm_medium, 120);
  const utmCampaign = clean_(body.utm_campaign, 120);
  const utmContent = clean_(body.utm_content, 120);

  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(leadId)) return null;
  if (name.length < 2 || whatsapp.length < 10 || whatsapp.length > 15) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  if (PWE_MOMENTS_.indexOf(moment) < 0 || PWE_PLANS_.indexOf(plan) < 0) return null;
  if (consent !== "yes" || !receivedAt || !consentAt) return null;
  if (landingPage !== PWE_LANDING_PAGE_) return null;

  return {
    received_at: receivedAt,
    name: name,
    whatsapp: whatsapp,
    email: email,
    moment: moment,
    plan: plan,
    consent: consent,
    consent_at: consentAt,
    landing_page: landingPage,
    utm_source: utmSource,
    utm_medium: utmMedium,
    utm_campaign: utmCampaign,
    utm_content: utmContent,
    lead_id: leadId
  };
}

function clean_(value, maxLength) {
  return String(value || "")
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

// setValues interprets strings starting with "=" as formulas. Prefix untrusted
// spreadsheet formula sigils as literal text (including CSV/Excel exports).
function sheetCellValue_(value) {
  return typeof value === "string" && /^[=+@-]/.test(value) ? "'" + value : value;
}

function parseDate_(value) {
  const date = new Date(String(value || ""));
  return isNaN(date.getTime()) ? null : date;
}

function constantTimeEquals_(a, b) {
  if (!a || !b || a.length !== b.length) return false;
  let difference = 0;
  for (let i = 0; i < a.length; i += 1) {
    difference |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return difference === 0;
}

function json_(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
