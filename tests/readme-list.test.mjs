// The README's tool list must match the cards on the page. Run: node --test tests/*.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (f) => readFileSync(new URL(`../${f}`, import.meta.url), 'utf8');

test('README lists every tool card, in the same tracks', () => {
  const page = {};
  for (const part of read('index.html').split(/(?=<h2 class="section-label")/).slice(1)) {
    const names = [...part.matchAll(/class="card-title[^>]*>([^<]+)</g)].map((m) => m[1].trim());
    if (names.length) page[part.match(/<h2[^>]*>(.*?)<\/h2>/)[1].replace('&amp;', '&')] = names.sort();
  }
  const readme = {};
  for (const [, track, names] of read('README.md').matchAll(/^- \*\*(.+?):\*\* (.+)$/gm)) readme[track] = names.split(', ').sort();
  assert.ok(Object.keys(page).length >= 4, 'found no tool cards on the page');
  assert.deepEqual(readme, page);
});
