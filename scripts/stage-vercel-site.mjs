#!/usr/bin/env node
/* stage-vercel-site.mjs — copy the public site files into dist/ for the
   Vercel `site` service (see vercel.json). The repository root also holds
   the Streamlit demos, build tooling and working documents; an allowlist
   keeps all of that out of the deployed static output. dist/ is build
   output: delete and recreate it on every run. */
import { cpSync, existsSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const out = join(root, 'dist');

const FILES = [
  'index.html',
  '404.html',
  'script.js',
  'charts.js',
  'sw.js',
  'manifest.json',
  'robots.txt',
  'sitemap.xml',
  'og-image.jpg',
  'og-image_slide_1.jpeg',
];
const DIRS = ['assets', 'data', 'img'];

const missing = [...FILES, ...DIRS].filter((entry) => !existsSync(join(root, entry)));
if (missing.length) {
  console.error(`stage-vercel-site: missing source entries: ${missing.join(', ')}`);
  process.exit(1);
}

rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
for (const entry of [...FILES, ...DIRS]) {
  cpSync(join(root, entry), join(out, entry), { recursive: true });
}
console.log(`stage-vercel-site: staged ${FILES.length} files and ${DIRS.length} directories into dist/`);
