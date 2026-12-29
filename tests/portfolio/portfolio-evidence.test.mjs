import { test, expect } from "bun:test";
import {
  affectedProjects,
  readEvidence,
  validateEvidence,
} from "../../scripts/portfolio-evidence.mjs";

const sample = readEvidence("alarmam");
const validate = (entry) =>
  validateEvidence("alarmam", entry, Date.parse(sample.instagram.collectedAt));
test("valida o inventário e os arquivos locais na data de coleta", () => {
  expect(validate(sample)).toEqual([]);
  expect(validate(null)).toContain("RESEARCH_MISSING");
});
for (const [code, mutate] of [
  ["SOCIAL_FEED_STALE", (e) => (e.instagram.collectedAt = "2000-01-01")],
  ["SOCIAL_LATEST_6_INCOMPLETE", (e) => e.instagram.posts.pop()],
  [
    "SOCIAL_POST_REAL_MEDIA_MISSING",
    (e) => (e.instagram.posts[1].mediaUrl = e.instagram.posts[0].mediaUrl),
  ],
  [
    "SOCIAL_PERMALINK_INVALID",
    (e) => (e.instagram.posts[2].permalink = e.instagram.officialProfileUrl),
  ],
  ["SOCIAL_ORDER_INVALID", (e) => e.instagram.posts.reverse()],
  ["BRAND_SOURCE_MISSING", (e) => (e.brand.source = "")],
  ["GOOGLE_ATTRIBUTION_MISSING", (e) => (e.google.reviews[0].author = "")],
  ["GOOGLE_SOURCE_INVALID", (e) => (e.google.lastVerifiedAt = "2000-01-01")],
  ["SEO_SHORT_MISSING", (e) => (e.search.short = [])],
  ["SEO_LONG_MISSING", (e) => (e.search.long = ["texto curto", "texto curto"])],
]) {
  test("bloqueia " + code, () => {
    const fixture = structuredClone(sample);
    mutate(fixture);
    expect(validate(fixture)).toContain(code);
  });
}
test("ativa na estreia e revisão dos clientes públicos, sem reabrir os demais", () => {
  const live = [
    { slug: "um", status: "published" },
    { slug: "dois", status: "draft", live: true, indexable: true },
    { slug: "tres", status: "draft" },
  ];
  expect(affectedProjects([], live, [], [])).toEqual(["dois", "um"]);
  expect(
    affectedProjects(live, live, [], ["src/routes/portfolio.dois.tsx", "public/tres/foto.webp"]),
  ).toEqual(["dois"]);
  expect(
    affectedProjects(
      live,
      live,
      [{ slug: "um", componentFile: "src/Especifico.tsx" }],
      ["src/Especifico.tsx"],
    ),
  ).toEqual(["um"]);
  expect(affectedProjects(live, live, [], ["src/shared.tsx"])).toEqual([]);
});

test("ALARMAM tem duas redes e seis fotos diferentes do Facebook com destino próprio", () => {
  expect(sample.facebook.posts).toHaveLength(6);
  const fixture = structuredClone(sample);
  fixture.facebook.posts[2] = fixture.facebook.posts[0];
  expect(validate(fixture)).toContain("FACEBOOK_PERMALINK_INVALID");
  expect(validate(fixture)).toContain("FACEBOOK_MEDIA_INVALID");
  fixture.facebook.posts.pop();
  expect(validate(fixture)).toContain("FACEBOOK_FEED_INCOMPLETE");
});

test("Facebook exige id do permalink e provenance do perfil oficial", () => {
  const semProvenance = structuredClone(sample);
  delete semProvenance.facebook.posts[0].provenance;
  expect(validate(semProvenance)).toContain("FACEBOOK_POST_ORIGIN_UNVERIFIED");
  const idDivergente = structuredClone(sample);
  idDivergente.facebook.posts[0].id = "0000000000000000";
  expect(validate(idDivergente)).toContain("FACEBOOK_POST_ID_INVALID");
  const semId = structuredClone(sample);
  delete semId.facebook.posts[1].id;
  expect(validate(semId)).toContain("FACEBOOK_POST_ID_INVALID");
});
