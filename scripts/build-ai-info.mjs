#!/usr/bin/env node
// Writes the <main> of website/ai-info.html from scripts/lib/fact-sheet.cjs (TR-2, P1-26).
// Usage: node scripts/build-ai-info.mjs          (rewrite the file if it is out of date)
//        node scripts/build-ai-info.mjs --check  (exit 1 if the file is out of date)
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { loadFactSheetFromRepo, renderFactSheetHtmlMain } = require('./lib/fact-sheet.cjs');

const ROOT = path.resolve(import.meta.dirname, '..');
const FILE = path.join(ROOT, 'website', 'ai-info.html');
const MAIN_RE = /<main\b[^>]*>[\s\S]*?<\/main>/g;

const html = fs.readFileSync(FILE, 'utf8');
const found = html.match(MAIN_RE) || [];
if (found.length !== 1) {
  console.error(`website/ai-info.html must have exactly one <main> (found ${found.length})`);
  process.exit(1);
}
const main = renderFactSheetHtmlMain(loadFactSheetFromRepo(ROOT));
const next = html.replace(MAIN_RE, () => main);

if (process.argv.includes('--check')) {
  if (next !== html) {
    console.error('website/ai-info.html is out of date with FACT_SHEET. Run: node scripts/build-ai-info.mjs');
    process.exit(1);
  }
  console.log('website/ai-info.html matches FACT_SHEET');
} else if (next !== html) {
  fs.writeFileSync(FILE, next);
  console.log('website/ai-info.html rebuilt from FACT_SHEET');
} else {
  console.log('website/ai-info.html already up to date');
}
