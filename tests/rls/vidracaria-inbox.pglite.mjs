import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { createRequire } from "node:module";
const { PGlite } = createRequire(import.meta.url)("@electric-sql/pglite");
const db = new PGlite();
try {
  for (const file of [
    "tests/rls/vidracaria-inbox.fixture.sql",
    "supabase/migrations/20261203150000_vidracaria_request_reader.sql",
    "tests/rls/vidracaria-inbox.seed.sql",
  ]) await db.exec(await fs.readFile(file, "utf8"));
  await db.exec("set role service_role");
  const { rows } = await db.query("select public.read_vidracaria_portfolio_requests($1::uuid) as inbox", [
    "00000000-0000-0000-0000-000000000001",
  ]);
  assert.equal(rows[0].inbox.requests.length, 1);
  assert.equal(rows[0].inbox.requests[0].protocol, "TEST-VIDRA-01");
  assert.equal("contact_phone" in rows[0].inbox.requests[0], false);
  await db.exec("set role authenticated");
  await assert.rejects(db.query("select public.read_vidracaria_portfolio_requests(null)"), { code: "42501" });
  await assert.rejects(db.query("select * from public.portfolio_request_readers"), { code: "42501" });
  await db.exec("reset role");
  await db.exec(await fs.readFile("tests/rls/vidracaria-inbox.sql", "utf8"));
  console.log("PASS: protocolo sintético persistido e legível; usuário sem vínculo, cliente cruzado, formulário cruzado, rascunho e revogação bloqueados.");
} finally {
  await db.close();
}
