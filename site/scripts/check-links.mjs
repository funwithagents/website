// Every internal link, image and anchor of the built site must exist.
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = new URL('../dist', import.meta.url).pathname;
const pages = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('.html'));
const broken = [];

for (const page of pages) {
  const html = readFileSync(join(dist, page), 'utf8');
  const base = new URL('/' + page.replace(/index\.html$/, ''), 'https://site.invalid');
  const srcsets = [...html.matchAll(/\ssrcset="([^"]+)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(' ')[0]));
  const links = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1].replaceAll('&amp;', '&').replaceAll('&#38;', '&'));
  for (const link of new Set([...links, ...srcsets])) {
    const url = new URL(link, base);
    if (url.origin !== base.origin) continue;
    const path = decodeURIComponent(url.pathname);
    const file = join(dist, path.endsWith('/') ? `${path}index.html` : path);
    if (!existsSync(file)) broken.push(`${relative('.', page)}: ${link}`);
    else if (url.hash && file.endsWith('.html') && !readFileSync(file, 'utf8').includes(`id="${decodeURIComponent(url.hash.slice(1))}"`))
      broken.push(`${page}: ${link} (no such anchor)`);
  }
}
if (!pages.length) broken.push('dist/ has no page: run the build first');
if (broken.length) { console.error('Broken links:\n' + broken.join('\n')); process.exit(1); }
console.log(`${pages.length} pages, no broken internal link.`);
