#!/usr/bin/env node
/**
 * Keeps the employer total from going stale: data copy must use the {companyCount} token, and the
 * share image (static PNG) must have been rebuilt for the current number of companies.
 * Usage: node scripts/verify-counts.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = rel => fs.readFileSync(path.join(ROOT, rel), 'utf8');

const total = JSON.parse(read('data/companies.json')).length;
const errors = [];

const TYPED_TOTAL = /\b\d{2,}\+?\s+(?:AEM\s+)?(?:employers|companies)\b/gi;
for (const file of ['data/site.json', 'data/chapters.json']) {
  for (const match of read(file).match(TYPED_TOTAL) || []) {
    errors.push(`${file}: hand-typed total "${match}" — use {companyCount}`);
  }
}

const imageCount = JSON.parse(read('scripts/data/og-image.json')).companyCount;
if (imageCount !== total) {
  errors.push(`share image shows ${imageCount} employers, data has ${total} — run: node scripts/build-og-image.mjs`);
}

if (errors.length) {
  errors.forEach(e => console.error(`FAIL ${e}`));
  process.exit(1);
}
console.log(`OK: no hand-typed employer totals; share image matches ${total} companies.`);
