import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createRequire, stripTypeScriptTypes } from "node:module";
// Use only explicit local fixtures. Fake network adapters, real SQL writes and read permissions.
const require = createRequire(import.meta.url);
const { PGlite } = require("@electric-sql/pglite");
const { z } = require("zod");

const db = new PGlite();
for (const file of ["tests/rls/vidracaria-inbox.fixture.sql", "supabase/migrations/20261203150000_vidracaria_request_reader.sql", "tests/rls/vidracaria-inbox.seed.sql"]) {
  await db.exec(await fs.readFile(file, "utf8"));
}
await db.exec("alter table public.dynamic_form_leads add column contact_name text, add column contact_email text, add column whatsapp_user_url text, add column whatsapp_alert_status text");
const calls = [];
let leadId = 98;
let channel = "NOT_CONFIGURED";
let tokenWorks = true;
const supabaseAdmin = {
  from(table) {
    const clauses = new Map();
    let write;
    return {
      eq(k, v) { clauses.set(k, v); return this; },
      in(k, v) { clauses.set(k, v); return this; },
      select() { return this; },
      insert(row) { write = row; return this; },
      update(row) { write = row; return this; },
      async maybeSingle() {
        assert.equal(table, "portfolio_client_settings");
        const { rows } = await db.query("select client_key from public.portfolio_client_settings where client_key=$1 and project_kind=$2 and lifecycle_status=$3 and published=$4", ["client_key","project_kind","lifecycle_status","published"].map(k=>clauses.get(k)));
        return { data: rows[0] ?? null };
      },
      async single() {
        assert.equal(table, "dynamic_form_leads");
        calls.push("insert");
        const { rows } = await db.query("insert into public.dynamic_form_leads(id,form_id,created_at,metadata_json,answers_json,contact_phone,contact_name,contact_email,whatsapp_user_url,whatsapp_alert_status) values ($9,$1,clock_timestamp(),$2::jsonb,$3::jsonb,$4,$5,$6,$7,$8) returning id", [write.form_id,JSON.stringify(write.metadata_json),JSON.stringify(write.answers_json),write.contact_phone,write.contact_name,write.contact_email,write.whatsapp_user_url,write.whatsapp_alert_status,++leadId]);
        return { data: rows[0] };
      },
      then(ok, bad) {
        let op;
        if (table === "dynamic_forms") {
          op = db.query("select id,slug from public.dynamic_forms where slug = any($1::text[]) and status = $2",[clauses.get("slug"),clauses.get("status")]);
        } else {
          assert.equal(table,"dynamic_form_leads");
          calls.push("update-protocol");
          op = db.query("update public.dynamic_form_leads set metadata_json=$1::jsonb where id=$2 returning id",[JSON.stringify(write.metadata_json),clauses.get("id")]);
        }
        return op.then(({rows}) => ok({data:rows}), bad);
      },
    };
  }
};
const recovery = await import(new URL("../../src/lib/lead-recoverability.ts", import.meta.url));
const stubs = {
  ...recovery,
  supabaseAdmin,
  createServerFn: () => ({ inputValidator(parse) { return {handler(fn) { return (data) => fn({data:parse(data)}); }}; } }),
  getRequest: () => ({url:"https://example.test/portfolio/vidracaria-california"}),
  getRequestHeader: () => null, getRequestIP: () => null, z,
  PORTFOLIO_CLIENT_KEYS: ["loja-legada"], isPortfolioClientKey: () => false,
  PORTFOLIO_FUNNEL_INTENTS: ["orcamento"],
  DONA_GARIMPEIRA_CLIENT_KEY: "dona-garimpeira-brecho", scoreLead: () => 0,
  allowPublicIntake: async () => true,
  makeProtocol: () => `TEST-REAL-HANDLER-${leadId}`,
  getPortfolioWhatsAppChannelStateAsync: async (key) => {
    assert.equal(key, "vidracaria-california");
    calls.push("check-channel"); return channel;
  },
  hashIp: () => "synthetic",
  createWhatsAppRedirectToken: async ({ leadId: id }) => {
    assert.equal(channel, "CONFIGURED");
    assert.equal(id, leadId);
    calls.push("local-token");
    return tokenWorks ? { ok: true, redirectPath: "/local-test-only/whatsapp" } : { ok: false };
  },
  recordLeadDelivery: async () => { calls.push("ledger"); },
};
const src = await fs.readFile("src/lib/dynamic-funnel.functions.ts","utf8");
const stripped = stripTypeScriptTypes(src, {mode:"transform"});
const localModule = stripped.replace(/^import .*? from .*?;\r?\n/gm, "").replace(/await import\([^)]*\)/g, "stubs")
  .replace(/^export /gm, "");
const submit = new Function("stubs", "const {createServerFn,getRequest,getRequestHeader,getRequestIP,z,PORTFOLIO_CLIENT_KEYS,isPortfolioClientKey,PORTFOLIO_FUNNEL_INTENTS,DONA_GARIMPEIRA_CLIENT_KEY,scoreLead}=stubs;\n"+localModule+"\nreturn submitPortfolioQuiz;")(stubs);
const input = {clientKey:"vidracaria-california",studioName:"Vidraçaria Califórnia",recipientName:"Vidraçaria Califórnia",mode:"proposal",funnelIntent:"orcamento",answers:{service:"Box teste real",experience:"Instalação nova",period:"Quando possível",timing:"Ainda neste mês",note:"120 cm por 190 cm"}};
const response = await submit(input);
assert.equal(response.protocol,"TEST-REAL-HANDLER-99");
assert.equal(response.redirectPath,null);
assert.deepEqual(calls,["insert","update-protocol","check-channel","ledger"]);
await db.exec("set role service_role");
const {rows:[{inbox}]} = await db.query("select public.read_vidracaria_portfolio_requests($1::uuid) as inbox",["00000000-0000-0000-0000-000000000001"]);
assert.equal(inbox.requests[0].protocol,response.protocol);
assert.equal(inbox.requests[0].note,input.answers.note);
await db.exec("reset role");
// A synthetic contact enters only this local fixture. It must never leave the reader RPC.
const shopper = { ...input, recoveryContact: "(41) 90000-0000" };
calls.length = 0;
const leadOnly = await submit(shopper);
assert.equal(leadOnly.redirectPath, null);
assert.deepEqual(calls, ["insert", "update-protocol", "check-channel", "ledger"]);
const { rows: [contact] } = await db.query(
  "select contact_phone, metadata_json from public.dynamic_form_leads where id = $1", [leadId],
);
assert.equal(contact.contact_phone, "5541900000000");
assert.equal(contact.metadata_json.recovery_contact_purpose, recovery.RECOVERY_CONTACT_PURPOSE);
assert.equal(contact.metadata_json.protocol, leadOnly.protocol);

const owner = "00000000-0000-0000-0000-000000000001";
const readInbox = async (id) => {
  const { rows: [{ inbox }] } = await db.query(
    "select public.read_vidracaria_portfolio_requests($1::uuid) as inbox", [id],
  );
  return inbox;
};
await db.exec("set role service_role");
const authorized = await readInbox(owner);
const captured = authorized.requests.find((row) => row.protocol === leadOnly.protocol);
assert.ok(captured);
assert.deepEqual(Object.keys(captured).sort(), ["created_at", "note", "protocol", "service"]);
assert.doesNotMatch(JSON.stringify(authorized), /5541900000000/);
assert.deepEqual(await readInbox("00000000-0000-0000-0000-000000000002"), { allowed: false, requests: [] });
await db.exec("reset role");

channel = "CONFIGURED";
calls.length = 0;
const direct = await submit(input);
assert.equal(direct.redirectPath, "/local-test-only/whatsapp");
assert.equal(direct.requiresRecoveryContact, false);
assert.deepEqual(calls, ["insert", "update-protocol", "check-channel", "local-token", "ledger"]);
tokenWorks = false;
const failed = await submit(input);
assert.equal(failed.redirectPath, null);
assert.equal(failed.requiresRecoveryContact, true);
assert.equal(failed.whatsappChannel, "NOT_CONFIGURED");

await db.exec("update public.portfolio_client_settings set published=false");
await assert.rejects(submit(input), /Projeto de portfólio não registrado/);
console.log("PASS: handler da 0WEB gravou pedido sintético em PostgreSQL isolado e o mesmo protocolo apareceu na consulta do lojista; contato sintético persiste mas não sai da caixa; redirecionamento e falha simulados sem WhatsApp externo; rascunho recusado.");
await db.close();
