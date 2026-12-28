import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readEvidence } from "./portfolio-evidence.mjs";

// Apenas o embed público lido da entrada padrão. Não salvar HTML, cookies nem URLs temporárias.
const { instagram } = readEvidence(process.argv[2]);
assert.equal(instagram.status, "VERIFIED");
const html = readFileSync(0, "utf8");
const index = html.indexOf("graphql_media");
const start = html.lastIndexOf('"{', index);
assert(index > 0 && start >= 0, "Embed indisponível. Verifique o perfil manualmente.");
const encoded = html.slice(start).match(/^"(?:[^"\\]|\\.)*"/)?.[0];
assert(encoded, "Não foi possível interpretar a fonte pública.");
const { context } = JSON.parse(JSON.parse(encoded));
assert.equal("https://www.instagram.com/" + context.username + "/", instagram.officialProfileUrl);
assert.equal(context.posts_count, instagram.accountPosts, "Contagem mudou. Conferir a seleção.");
const recent = context.graphql_media
  .map((item) => item.shortcode_media)
  .sort((a, b) => b.taken_at_timestamp - a.taken_at_timestamp)
  .slice(0, 6);
assert.equal(recent.length, Math.min(6, context.posts_count));
assert.equal(recent.length, instagram.posts.length);
for (const [i, post] of recent.entries()) {
  assert.equal(post.owner.username, context.username);
  const local = instagram.posts[i];
  assert.equal(post.shortcode, local.shortcode);
  assert.equal(post.is_video, local.mediaType === "REEL");
  assert.equal(post.taken_at_timestamp * 1000, Date.parse(local.publishedAt));
}
console.log("Perfil, autoria, quantidade, datas, tipo e ordem conferidos:", recent.length);
