// Weekly accessibility check for every live tool.
// Opens each page in Chromium at phone (375px) and desktop (1280px) widths, waits for it
// to settle, and runs axe-core against WCAG 2.0, 2.1 and 2.2 A and AA rules.
// Exits with an error if any page has violations.
//
// Reviewed exceptions: each tool's own repo may accept one axe rule on specific elements for a
// documented WCAG exception, in its .github/a11y/pages.json ("allow": rule, selector, why).
// This check reads those files from GitHub, so an exception is reviewed in one place only,
// and every one it applies is printed and shown on the report card with its reason.
//
// With --report it also publishes the results: it writes accessibility/results.json and
// rewrites the report card table in accessibility/index.html between the
// <!-- report:start --> and <!-- report:end --> markers. Tool names come from the cards in
// the portfolio's index.html, so there is one list to keep up to date.

import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';

const ROOT = new URL('../', import.meta.url);
const urls = JSON.parse(readFileSync(new URL('./a11y-urls.json', import.meta.url), 'utf8'));
const REPORT = process.argv.includes('--report');
const WIDTHS = [375, 1280];
const TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function allowsFor(url) {
  const parts = new URL(url).pathname.split('/').filter(Boolean);
  if (!parts.length) return [];
  const repo = parts[0], path = '/' + parts.slice(1).join('/') + (parts.length > 1 ? '/' : '');
  try {
    const r = await fetch(`https://raw.githubusercontent.com/meyeringn/${repo}/main/.github/a11y/pages.json`);
    if (!r.ok) return [];
    const pages = (await r.json()).pages.map((p) => (typeof p === 'string' ? { path: p } : p));
    const page = pages.find((p) => p.path === path) || (path === '/' ? pages.find((p) => p.path === '/index.html') : null);
    return (page?.allow || []).filter((a) => a.rule && a.selector && a.why);
  } catch { return []; }
}

const browser = await chromium.launch();
let total = 0;
const results = [];

for (const url of urls) {
  const row = { url, widths: {}, issues: 0, rules: {}, allowed: [] };
  const allow = await allowsFor(url);
  for (const width of WIDTHS) {
    const context = await browser.newContext({ viewport: { width, height: 1024 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    try {
      await page.goto(url, { waitUntil: 'load', timeout: 60000 });
      await page.waitForTimeout(3000);
      if (!row.title) row.title = (await page.title()).trim();
      const r = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      for (const a of allow) {
        for (const v of r.violations.filter((x) => x.id === a.rule)) {
          const keep = [];
          for (const node of v.nodes) {
            const sel = node.target[node.target.length - 1];
            const ok = await page.evaluate(([s, m]) => !!document.querySelector(s)?.matches(m), [sel, a.selector]).catch(() => false);
            if (ok) {
              if (!row.allowed.some((x) => x.rule === a.rule)) row.allowed.push({ rule: a.rule, selector: a.selector, why: a.why });
              console.log(`  (reviewed exception) ${a.rule} on ${sel}: ${a.why}`);
            } else keep.push(node);
          }
          v.nodes = keep;
        }
      }
      r.violations = r.violations.filter((v) => v.nodes.length);
      const count = r.violations.reduce((n, v) => n + v.nodes.length, 0);
      row.widths[width] = count;
      row.issues += count;
      console.log(`\n${count === 0 ? 'PASS' : 'FAIL'}  ${url} at ${width}px  (${count} issue${count === 1 ? '' : 's'})`);
      for (const v of r.violations) {
        const k = row.rules[v.id] || (row.rules[v.id] = { help: v.help, impact: v.impact, nodes: 0, helpUrl: v.helpUrl });
        k.nodes += v.nodes.length;
        console.log(`  - ${v.help} [${v.id}, ${v.impact}] x${v.nodes.length}`);
        for (const node of v.nodes.slice(0, 5)) {
          const data = node.any?.[0]?.data;
          const colors = data && data.fgColor ? `  (text ${data.fgColor} on ${data.bgColor}, ratio ${data.contrastRatio})` : '';
          console.log(`      ${node.target.join(' ')}${colors}`);
        }
      }
    } catch (err) {
      row.widths[width] = null;
      row.error = err.message.split('\n')[0];
      row.issues += 1;
      console.log(`\nERROR ${url} at ${width}px: ${row.error}`);
    }
    await context.close();
  }
  total += row.issues;
  results.push(row);
}

await browser.close();
console.log(`\n${total === 0 ? 'All pages passed.' : `${total} issue(s) found.`}`);

if (REPORT) await publish(results);
process.exit(total === 0 ? 0 : 1);

// ---------- report card ----------

function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function cardNames() {
  const html = readFileSync(new URL('index.html', ROOT), 'utf8');
  const names = {};
  const re = /<a class="card" href="([^"]+)"[\s\S]*?<span class="card-title">([^<]+)<\/span>/g;
  for (const m of html.matchAll(re)) names[m[1]] = m[2].trim();
  return names;
}

async function hasFile(repo, file) {
  try {
    const r = await fetch(`https://raw.githubusercontent.com/meyeringn/${repo}/main/${file}`, { method: 'HEAD' });
    return r.ok;
  } catch { return false; }
}

async function publish(rows) {
  const now = new Date();
  const checked = now.toISOString().replace(/\.\d+Z$/, 'Z');
  const names = cardNames();
  for (const r of rows) {
    const path = new URL(r.url).pathname.split('/').filter(Boolean);
    r.repo = path[0] || 'meyeringn.github.io';
    r.name = r.url === 'https://meyeringn.github.io/' ? 'Portfolio home page'
      : r.url === 'https://meyeringn.github.io/accessibility/' ? 'This report card'
      : names[r.url] || r.title || r.url;
    r.known_issues = (await hasFile(r.repo, 'ACCESSIBILITY.md')) ? `https://github.com/meyeringn/${r.repo}/blob/main/ACCESSIBILITY.md` : null;
  }
  const passed = rows.filter((r) => r.issues === 0).length;

  const jsonPath = new URL('accessibility/results.json', ROOT);
  const prev = existsSync(jsonPath) ? JSON.parse(readFileSync(jsonPath, 'utf8')) : { history: [] };
  const today = checked.slice(0, 10);
  const history = (prev.history || []).filter((h) => h.date !== today);
  history.push({ date: today, passed, pages: rows.length });
  const out = { checked_utc: checked, standard: 'WCAG 2.0, 2.1 and 2.2, levels A and AA (axe-core automated rules)',
    widths: WIDTHS, passed, pages: rows.length, history: history.slice(-26), results: rows };
  writeFileSync(jsonPath, JSON.stringify(out, null, 2) + '\n');

  const date = now.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'America/New_York' });
  const streak = (() => { let n = 0; for (const h of [...out.history].reverse()) { if (h.passed === h.pages) n++; else break; } return n; })();
  const body = rows.map((r) => {
    const ok = r.issues === 0;
    const status = r.error ? `<span class="st bad"><span aria-hidden="true">!</span> Could not load</span>`
      : ok ? `<span class="st ok"><span aria-hidden="true">✓</span> Passed</span>`
      : `<span class="st bad"><span aria-hidden="true">✗</span> ${r.issues} issue${r.issues === 1 ? '' : 's'}</span>`;
    const rules = Object.entries(r.rules).map(([id, k]) => `<li><a href="${esc(k.helpUrl)}">${esc(k.help)}</a> (${k.nodes})</li>`).join('');
    const detail = (rules ? `<ul class="rules">${rules}</ul>` : '')
      + r.allowed.map((a) => `<p class="exc">Reviewed exception, ${esc(a.rule)}: ${esc(a.why)}</p>`).join('');
    const known = r.known_issues ? `<a href="${esc(r.known_issues)}">Known issues<span class="sr"> for ${esc(r.name)}</span></a>` : '<span class="none">None listed</span>';
    return `        <tr>
          <th scope="row" data-label="Tool"><a href="${esc(r.url)}">${esc(r.name)}</a></th>
          <td data-label="Result">${status}${detail}</td>
          <td data-label="Issues by width">${WIDTHS.map((w) => r.widths[w] === null ? `${w}px: error` : `${w}px: ${r.widths[w]}`).join('<br>')}</td>
          <td data-label="Found by hand">${known}</td>
        </tr>`;
  }).join('\n');

  const block = `<!-- report:start -->
    <p class="summary"><strong>${passed} of ${rows.length}</strong> pages passed every automated check on <strong>${esc(date)}</strong>${streak > 1 ? `. Every page has passed the last ${streak} checks` : ''}.</p>
    <div class="table-wrap">
      <table>
        <caption id="tbl-cap">Results of the latest automated check, one row per live page</caption>
        <thead><tr><th scope="col">Tool</th><th scope="col">Result</th><th scope="col">Issues by screen width</th><th scope="col">Found by hand</th></tr></thead>
        <tbody>
${body}
        </tbody>
      </table>
    </div>
    <p class="meta">Checked ${esc(checked.replace('T', ' ').replace('Z', ' UTC'))}. Raw results: <a href="results.json">results.json</a>.</p>
    <!-- report:end -->`;
  const pagePath = new URL('accessibility/index.html', ROOT);
  const page = readFileSync(pagePath, 'utf8');
  if (!/<!-- report:start -->[\s\S]*<!-- report:end -->/.test(page)) throw new Error('report markers missing in accessibility/index.html');
  writeFileSync(pagePath, page.replace(/<!-- report:start -->[\s\S]*<!-- report:end -->/, block));
  console.log(`Report card updated: ${passed} of ${rows.length} passed.`);
}
