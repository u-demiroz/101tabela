// Static site check (no dependencies): every internal href/src in the
// published HTML must resolve to a file, and required pages must exist.
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';

const root = process.cwd();
const pages = [
  'index.html', 'privacy/index.html', 'support/index.html', 'indir/index.html',
  '101-okey-puan-hesaplama/index.html', 'grup/index.html', 'terms/index.html',
  'masa/index.html',
];
const required = [
  ...pages, 'CNAME', 'app-ads.txt', '.nojekyll', 'assets/site.css',
  'favicon.svg', 'assets/apple-touch-icon.png', 'assets/og.png', 'robots.txt', 'sitemap.xml',
];
const SITE = 'https://101tabela.app';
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
  if (!/name="description" content="[^"]{50,}"/.test(html)) errors.push(`${page}: missing or short meta description`);
  if (!/rel="canonical"/.test(html)) errors.push(`${page}: no canonical link`);
  if (!/rel="icon"/.test(html)) errors.push(`${page}: no favicon`);
  // Absolute URLs on our own domain (og:image, canonical) must point at real files.
  for (const [, url] of html.matchAll(/(?:content|href)="(https:\/\/101tabela\.app[^"]*)"/g)) {
    const path = url.slice(SITE.length) || '/';
    if (!resolves(path)) errors.push(`${page}: own URL does not resolve: ${url}`);
  }
  // JSON-LD must parse.
  for (const [, json] of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(json); } catch (e) { errors.push(`${page}: invalid JSON-LD (${e.message})`); }
  }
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

// Every page is in the sitemap, and robots.txt points at it.
const sitemap = existsSync(join(root, 'sitemap.xml')) ? readFileSync(join(root, 'sitemap.xml'), 'utf8') : '';
for (const page of pages) {
  const loc = `${SITE}/${page.replace(/index\.html$/, '')}`;
  if (!sitemap.includes(`<loc>${loc}</loc>`)) errors.push(`sitemap.xml: missing ${loc}`);
}
if (existsSync(join(root, 'robots.txt')) && !readFileSync(join(root, 'robots.txt'), 'utf8').includes(`Sitemap: ${SITE}/sitemap.xml`)) {
  errors.push('robots.txt: no Sitemap line');
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log(`OK: ${pages.length} pages, all internal links resolve.`);
