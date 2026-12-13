// Static site check (no dependencies): every internal href/src in the
// published HTML must resolve to a file, and required pages must exist.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const pages = ['index.html', 'privacy/index.html', 'support/index.html', 'indir/index.html'];
const required = [...pages, 'CNAME', 'app-ads.txt', '.nojekyll', 'assets/site.css'];
const errors = [];

for (const f of required) if (!existsSync(join(root, f))) errors.push(`missing required file: ${f}`);

function resolves(url) {
  const path = url.split('#')[0].split('?')[0];
  if (path === '') return true; // same-page anchor
  const p = join(root, decodeURIComponent(path));
  if (!existsSync(p)) return false;
  return statSync(p).isDirectory() ? existsSync(join(p, 'index.html')) : true;
}

for (const page of pages) {
  if (!existsSync(join(root, page))) continue;
  const html = readFileSync(join(root, page), 'utf8');
  if (!/<title>[^<]+<\/title>/.test(html)) errors.push(`${page}: no <title>`);
  if (!/name="viewport"/.test(html)) errors.push(`${page}: no viewport meta`);
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
  for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:)/.test(url)) continue;
    if (url.startsWith('#')) {
      if (url.length > 1 && !ids.has(url.slice(1))) errors.push(`${page}: anchor ${url} not found`);
      continue;
    }
    if (!url.startsWith('/')) { errors.push(`${page}: use root-relative links, got ${url}`); continue; }
    if (!resolves(url)) errors.push(`${page}: broken link ${url}`);
  }
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${pages.length} pages, all internal links resolve.`);
