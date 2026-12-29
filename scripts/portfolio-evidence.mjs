import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { publicIndexable } from "./portfolio-native-composition-coverage.mjs";

export const evidencePath = (slug) => `src/config/portfolio-evidence/${slug}.json`;
const permittedSlug = /^[a-z0-9][a-z0-9_-]*$/;
const instagram = /^https:\/\/www\.instagram\.com\/[A-Za-z0-9_.]+\/$/;
const https = (value) => typeof value === "string" && /^https:\/\/[^/]+\/.+/.test(value);
const explanation = (v) => typeof v === "string" && v.trim().length >= 15;
function localHash(asset) {
  if (!/^\/[a-zA-Z0-9_./-]+\.(webp|png|avif|jpe?g|svg)$/i.test(asset) || asset.includes(".."))
    return null;
  try {
    const data = readFileSync("public" + asset);
    return data.length ? createHash("sha256").update(data).digest("hex") : null;
  } catch {
    return null;
  }
}

// Govern changes in the client area. Updating a shared primitive alone does not
// reopen every historic project. Use both catalogs, including editorial drafts.
export function affectedProjects(before, after, clients, files) {
  const old = new Map(before.map((p) => [p.slug, p]));
  const changes = new Set(files);
  return after
    .filter(publicIndexable)
    .filter((p) => {
      const { slug } = p;
      if (!permittedSlug.test(slug)) throw Error("Slug de portfólio inválido");
      const client = clients.find((c) => c.slug === slug);
      const previous = old.get(slug);
      const fields = ["title", "image", "summary", "subtitle", "tags", "location", "city", "state"];
      return (
        !publicIndexable(previous) ||
        fields.some((k) => JSON.stringify(previous[k]) !== JSON.stringify(p[k])) ||
        changes.has(evidencePath(slug)) ||
        changes.has(`src/routes/portfolio.${slug}.tsx`) ||
        changes.has(`src/routes/portfolio.${slug}.ts`) ||
        (client?.componentFile && changes.has(client.componentFile)) ||
        files.some((file) =>
          [
            `src/components/${slug}/`,
            `src/components/portfolio/${slug}/`,
            `public/images/${slug}/`,
            `public/${slug}/`,
            `src/styles/${slug}.`,
          ].some((dir) => file.startsWith(dir)),
        )
      );
    })
    .map((p) => p.slug)
    .sort();
}

export function validateEvidence(slug, entry, now = Date.now(), hash = localHash) {
  if (!entry || entry.slug !== slug) return ["RESEARCH_MISSING"];
  const errors = new Set();
  const check = (ok, reason) => {
    if (!ok) errors.add(reason);
  };
  const fresh = (value, days) => {
    const age = now - Date.parse(value);
    return age >= 0 && age <= days * 86400000;
  };
  const { brand, instagram: ig, google, search } = entry;
  check(fresh(entry.checkedAt, 30), "RESEARCH_STALE");
  check(
    (https(brand?.source) && hash(brand.asset)) ||
      (!brand?.asset && explanation(brand?.reason) && brand?.status === "NOT_FOUND"),
    "BRAND_SOURCE_MISSING",
  );
  const documentedAbsence = (source) =>
    source?.status === "NOT_FOUND" &&
    explanation(source.reason) &&
    source.attempts?.length >= 2 &&
    source.attempts.every(https);
  if (ig?.status === "VERIFIED") {
    check(instagram.test(ig.officialProfileUrl), "SOCIAL_PROFILE_INVALID");
    check(fresh(ig.collectedAt, 7), "SOCIAL_FEED_STALE");
    const posts = Array.isArray(ig.posts) ? ig.posts : [];
    check(
      Number.isInteger(ig.accountPosts) &&
        ig.accountPosts > 0 &&
        posts.length === Math.min(6, ig.accountPosts),
      "SOCIAL_LATEST_6_INCOMPLETE",
    );
    if (ig.accountPosts < 6)
      check(
        ig.exception === "SOCIAL_ACCOUNT_HAS_FEWER_THAN_6_POSTS" && https(ig.countSource),
        "SOCIAL_COUNT_UNVERIFIED",
      );
    const unique = new Set(),
      assets = new Set();
    let last = Date.parse(ig.collectedAt);
    for (const p of posts) {
      const type = p.mediaType === "REEL" ? "reel" : "p";
      check(
        ["REEL", "POST", "CAROUSEL"].includes(p.mediaType) &&
          /^[\w-]+$/.test(p.shortcode) &&
          p.permalink === `https://www.instagram.com/${type}/${p.shortcode}/` &&
          !unique.has(p.shortcode),
        "SOCIAL_PERMALINK_INVALID",
      );
      unique.add(p.shortcode);
      check(
        p.provenance === ig.officialProfileUrl + "embed/" || p.provenance === ig.officialProfileUrl,
        "SOCIAL_POST_ORIGIN_UNVERIFIED",
      );
      const digest = hash(p.mediaUrl);
      check(
        digest && !assets.has(digest) && p.captionSummary?.trim(),
        "SOCIAL_POST_REAL_MEDIA_MISSING",
      );
      assets.add(digest);
      const at = Date.parse(p.publishedAt);
      check(at <= last, "SOCIAL_ORDER_INVALID");
      last = at;
    }
  } else check(documentedAbsence(ig), "SOCIAL_LATEST_6_NOT_RESEARCHED");
  if (entry.facebook?.status === "VERIFIED") {
    const fb = entry.facebook;
    check(
      /^https:\/\/www\.facebook\.com\/[a-z0-9._-]+\/$/i.test(fb.officialProfileUrl),
      "FACEBOOK_PROFILE_INVALID",
    );
    check(fresh(fb.collectedAt, 7), "FACEBOOK_FEED_STALE");
    const posts = fb.posts ?? [];
    check(
      posts.length === 6 || (posts.length < 6 && explanation(fb.reason)),
      "FACEBOOK_FEED_INCOMPLETE",
    );
    const links = new Set();
    const images = new Set();
    const postIds = new Set();
    let last = Date.parse(fb.collectedAt);
    for (const p of posts) {
      const at = Date.parse(p.publishedAt);
      check(at <= last, "FACEBOOK_ORDER_INVALID");
      last = at;
      check(
        /^https:\/\/www\.facebook\.com\/(photo\/\?fbid=\d+|[a-z0-9._-]+\/posts\/[a-z0-9_-]+\/?|reel\/\d+\/?)$/i.test(
          p.permalink,
        ) && !links.has(p.permalink),
        "FACEBOOK_PERMALINK_INVALID",
      );
      links.add(p.permalink);
      const postId =
        /photo\/\?fbid=(\d+)/.exec(p.permalink ?? "")?.[1] ??
        /\/posts\/([a-z0-9_-]+)\/?$/i.exec(p.permalink ?? "")?.[1] ??
        /\/reel\/(\d+)\/?$/.exec(p.permalink ?? "")?.[1];
      check(
        Boolean(postId) && p.id === postId && !postIds.has(p.id),
        "FACEBOOK_POST_ID_INVALID",
      );
      postIds.add(p.id);
      check(p.provenance === fb.officialProfileUrl, "FACEBOOK_POST_ORIGIN_UNVERIFIED");
      const digest = hash(p.mediaUrl);
      check(digest && !images.has(digest) && p.captionSummary?.trim(), "FACEBOOK_MEDIA_INVALID");
      images.add(digest);
    }
  }
  if (google?.status === "VERIFIED") {
    check(
      google.placeId &&
        /^https:\/\/(www\.google\.com\/maps\/|maps\.app\.goo\.gl\/)/.test(google.mapsUrl) &&
        fresh(google.lastVerifiedAt, 30),
      "GOOGLE_SOURCE_INVALID",
    );
    check(Number.isInteger(google.reviewCount) && google.reviewCount >= 0, "GOOGLE_COUNT_INVALID");
    if (google.reviewCount > 0)
      check(
        google.rating > 0 &&
          google.rating <= 5 &&
          (google.reviews?.length || explanation(google.reason)),
        "GOOGLE_REVIEWS_UNVERIFIED",
      );
    for (const r of google.reviews ?? [])
      check(
        r.author?.trim() && r.text?.trim() && r.rating >= 1 && r.rating <= 5,
        "GOOGLE_ATTRIBUTION_MISSING",
      );
  } else check(documentedAbsence(google), "GOOGLE_NOT_RESEARCHED");
  for (const kind of ["short", "long"]) {
    const list = search?.[kind];
    check(
      Array.isArray(list) &&
        new Set(list.map((v) => v.trim().toLowerCase())).size >= 2 &&
        list.every(
          (v) =>
            v.trim() &&
            (kind === "long"
              ? v.trim().split(/\s+/).length >= 5
              : v.trim().split(/\s+/).length <= 4),
        ),
      "SEO_" + kind.toUpperCase() + "_MISSING",
    );
  }
  return [...errors];
}

export function readEvidence(slug) {
  if (!permittedSlug.test(slug)) throw Error("Slug inválido");
  return JSON.parse(readFileSync(evidencePath(slug), "utf8"));
}
