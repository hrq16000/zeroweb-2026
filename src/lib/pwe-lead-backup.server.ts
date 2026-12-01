/**
 * Fail-open backup transport for Presença Web Essencial.
 *
 * The Apps Script URL and shared secret exist only in server environment
 * variables. No URL, secret, request body or personal data is logged here.
 */
export type PweLeadBackupPayload = {
  lead_id: string;
  received_at: string;
  name: string;
  whatsapp: string;
  email: string;
  moment: "sem-site" | "site-desatualizado" | "melhorar-resultados";
  plan: "mensal" | "anual" | "orientacao";
  consent: "yes";
  consent_at: string;
  landing_page: string;
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_content: string;
};

export type PweLeadBackupResult =
  | { status: "saved"; attempts: number; duplicate: boolean }
  | {
      status: "backup_pending";
      attempts: number;
      reason:
        | "configuration_missing"
        | "field_contract_not_confirmed"
        | "invalid_endpoint"
        | "request_failed"
        | "http_error"
        | "invalid_response";
    };

type BackupOptions = {
  env?: Record<string, string | undefined>;
  fetcher?: typeof fetch;
};

function isAllowedAppsScriptEndpoint(value: string): boolean {
  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      url.hostname === "script.google.com" &&
      /^\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(url.pathname) &&
      !url.search &&
      !url.hash
    );
  } catch {
    return false;
  }
}

/**
 * Tries the same lead_id twice at most. Each attempt is aborted after 2s,
 * keeping the complete backup window below the 5s request budget.
 */
export async function persistPweLeadBackup(
  lead: PweLeadBackupPayload,
  options: BackupOptions = {},
): Promise<PweLeadBackupResult> {
  const env = options.env ?? process.env;
  const endpoint = env.PRESENCA_WEB_APPS_SCRIPT_URL?.trim() ?? "";
  const secret = env.PRESENCA_WEB_APPS_SCRIPT_SECRET?.trim() ?? "";

  if (!endpoint || !secret) {
    return { status: "backup_pending", attempts: 0, reason: "configuration_missing" };
  }
  if (env.PRESENCA_WEB_FIELD_CONTRACT_CONFIRMED?.trim() !== "yes") {
    return { status: "backup_pending", attempts: 0, reason: "field_contract_not_confirmed" };
  }
  if (!isAllowedAppsScriptEndpoint(endpoint)) {
    return { status: "backup_pending", attempts: 0, reason: "invalid_endpoint" };
  }

  const fetcher = options.fetcher ?? fetch;
  let lastReason: Extract<PweLeadBackupResult, { status: "backup_pending" }>["reason"] =
    "request_failed";

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 2_000);
    try {
      const response = await fetcher(endpoint, {
        method: "POST",
        redirect: "follow",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...lead, secret }),
        signal: controller.signal,
      });

      if (!response.ok) {
        lastReason = "http_error";
        continue;
      }

      const result = (await response.json().catch(() => null)) as
        | { ok?: boolean; lead_id?: string; duplicate?: boolean }
        | null;
      if (result?.ok === true && result.lead_id === lead.lead_id) {
        return {
          status: "saved",
          attempts: attempt,
          duplicate: result.duplicate === true,
        };
      }
      lastReason = "invalid_response";
    } catch {
      lastReason = "request_failed";
    } finally {
      clearTimeout(timeout);
    }
  }

  return { status: "backup_pending", attempts: 2, reason: lastReason };
}
