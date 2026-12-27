// Build sonrası çalışır: prerender edilmiş sayfalardan sitemap.xml üretir.
// Kaynak her sayfanın kendi canonical adresidir (SeoService yazar); böylece sayfa listesi
// tek yerde (app.routes.ts) tutulur. noindex sayfalar (404) ve meta-refresh yönlendirmeleri atlanır.
// lastmod / changefreq / priority bilerek yazılmaz (doğru değerleri bilinmiyor, Google yok sayıyor).
//
// Kullanım: node scripts/generate-sitemap.mjs [build klasörü]
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const DIST = process.argv[2] ?? 'dist/my-app/browser';

async function findPages(dir) {
  const pages = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      pages.push(...(await findPages(path)));
    } else if (entry.name === 'index.html') {
      pages.push(path);
    }
  }
  return pages;
}

const attr = (html, pattern) => html.match(pattern)?.[1];
const escapeXml = (text) =>
  text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const urls = new Set();

for (const file of await findPages(DIST)) {
  const html = await readFile(file, 'utf8');
  if (/<meta[^>]+http-equiv="?refresh/i.test(html)) {
    continue;
  }
  const robots = attr(html, /<meta name="robots" content="([^"]*)"/i) ?? '';
  if (robots.includes('noindex')) {
    continue;
  }
  const canonical = attr(html, /<link rel="canonical" href="([^"]*)"/i);
  if (canonical) {
    urls.add(canonical);
  }
}

if (urls.size === 0) {
  console.error(`sitemap.xml üretilemedi: ${DIST} altında canonical'ı olan sayfa bulunamadı.`);
  process.exit(1);
}

// Ana sayfa başta, diğerleri alfabetik
const sorted = [...urls].sort((a, b) => a.length - b.length || a.localeCompare(b));
const sortedUrls = [sorted[0], ...sorted.slice(1).sort()];

const xml =
  '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  sortedUrls.map((url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n  </url>\n`).join('') +
  '</urlset>\n';

await writeFile(join(DIST, 'sitemap.xml'), xml);
console.log(`✔ sitemap.xml: ${sortedUrls.length} adres → ${join(DIST, 'sitemap.xml')}`);
