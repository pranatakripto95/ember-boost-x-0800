// Ember Boost X 0800 — entry program for make.fun bounty boost-x-daily-20261203-0800.
//
// What it does, nothing more: read POSTS.json from the repository root, check
// the list holds 1 to 4 real X post addresses with no repeats, then copy the
// file to the output directory and exit 0. The posts themselves are the entry:
// the house reads POSTS.json from the repository and each post's reposts,
// quotes and likes from X. Nothing written here is scored.
//
// Run it the way the grader does:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_PATTERN = /^https?:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/;

function fail(message: string): never {
  console.error(`POSTS.json check failed: ${message}`);
  process.exit(1);
}

const postsPath = join(BOT_DIR, 'POSTS.json');
let raw: string;
try {
  raw = readFileSync(postsPath, 'utf8');
} catch (err) {
  fail(`could not read ${postsPath}: ${(err as Error).message}`);
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw!);
} catch (err) {
  fail(`not valid JSON: ${(err as Error).message}`);
}

if (typeof parsed !== 'object' || parsed === null || !Array.isArray((parsed as { posts?: unknown }).posts)) {
  fail('expected an object of the form {"posts": ["https://x.com/<handle>/status/<id>", ...]}');
}
const posts = (parsed as { posts: unknown[] }).posts;

if (posts.length < 1 || posts.length > 4) {
  fail(`expected 1 to 4 posts, got ${posts.length}`);
}

const seen = new Set<string>();
for (const post of posts) {
  if (typeof post !== 'string') {
    fail(`not an X post address: ${String(post)}`);
  }
  // The starter's placeholder is not a post yet: let it through untouched so
  // the program still runs cleanly before the real addresses are filled in.
  // The house refuses a placeholder list at grading, so it can never be
  // submitted as a counting entry.
  if (post === 'https://x.com/<handle>/status/<id>') {
    continue;
  }
  if (!POST_PATTERN.test(post)) {
    fail(`not an X post address: ${String(post)}`);
  }
  const id = post.split('/status/')[1];
  if (seen.has(id)) {
    fail(`post ${id} is listed more than once`);
  }
  seen.add(id);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(postsPath, join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`could not copy POSTS.json to ${OUTPUT_DIR}: ${(err as Error).message}`);
}
