import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readdirSync } from "node:fs";
import test from "node:test";
import { leaves, levels } from "../data/merkle.ts";
import { posts } from "../data/posts.ts";

const root = new URL("../", import.meta.url);

test("every article page has metadata, newest first", () => {
  const pages = readdirSync(new URL("pages/blog", root))
    .filter((file) => file !== "index.vue")
    .map((file) => file.replace(/\.vue$/, ""));
  assert.deepEqual(posts.map((post) => post.slug).sort(), pages.sort());
  const dates = posts.map((post) => post.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test("article images exist with the exact file name", () => {
  // Compare names, not existence: macOS ignores case, the production host does not.
  const files = new Set(readdirSync(new URL("public/images/media", root)));
  for (const { image } of posts) {
    if (image) assert.ok(files.has(image.split("/").pop()), image);
  }
});

test("the Merkle tree on the home page is real", () => {
  const sha = (text) => createHash("sha256").update(text).digest("hex");
  let row = leaves.map(sha);
  for (const level of levels) {
    assert.deepEqual(level, row.map((hash) => hash.slice(0, 8)));
    row = row.flatMap((hash, i) => (i % 2 ? [] : [sha(hash + row[i + 1])]));
  }
});
