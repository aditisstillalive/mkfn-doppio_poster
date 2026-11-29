// Entry program for the make.fun Doppio poster bounty (Node 22, standard library only).
//
// Reads POST.json from the repository, checks that it names a real X post address
// (https://x.com/<handle>/status/<digits>), and copies the file unchanged to the output directory,
// where the gate reads it. A placeholder or malformed address stops the run with exit code 1.
//
// Outside the grader, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// X handles: 1-15 letters, digits or underscores. Post ids: digits only.
const POST_URL = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/\d+$/;

function fail(message: string): never {
  console.error(message);
  process.exit(1);
}

const source = join(BOT_DIR, 'POST.json');

let raw: string;
try {
  raw = readFileSync(source, 'utf8');
} catch (err) {
  fail(`POST.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}

let post: unknown;
try {
  post = JSON.parse(raw);
} catch (err) {
  fail(`POST.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof post !== 'object' || post === null || Array.isArray(post)) {
  fail('POST.json must be a JSON object like {"url": "https://x.com/<handle>/status/<id>"}');
}

const url = (post as { url?: unknown }).url;
if (typeof url !== 'string') {
  fail('POST.json has no "url" string');
}
if (!POST_URL.test(url)) {
  fail(`POST.json url is not an X post address (https://x.com/<handle>/status/<digits>): ${url}`);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(source, join(OUTPUT_DIR, 'POST.json'));
} catch (err) {
  fail(`POST.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}
