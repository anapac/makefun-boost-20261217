// 17 December Boost entry.
// Four quote posts, one per hour, listed in POSTS.json.
// This validates the links and copies them out for scoring.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const { posts } = JSON.parse(readFileSync(join(root, "POSTS.json"), "utf8"));

if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error("need between one and four posts");
}
const ids = posts.map((p) => {
  const u = new URL(p);
  const m = u.pathname.match(/^\/[^/]+\/status\/(\d+)$/);
  if (u.hostname !== "x.com" || !m) throw new Error(`not an X post: ${p}`);
  return m[1];
});
if (new Set(ids).size !== ids.length) throw new Error("same post twice");

const out = process.env.MAKEFUN_OUTPUT_DIR ?? join(root, "out");
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "POSTS.json"), JSON.stringify({ posts }, null, 2) + "\n");
console.log(`17 Dec boost: ${posts.length} post(s) handed over`);
