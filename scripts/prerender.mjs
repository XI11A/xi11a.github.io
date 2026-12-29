import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const rootDir = path.resolve(import.meta.dirname, '..');
const distDir = path.join(rootDir, 'dist');
const serverDir = path.join(rootDir, 'dist-server');

const SITE_URL = 'https://xi11a.github.io';

const PROJECT_SLUGS = [
  'rowguard-jpa',
  'sql-insight',
  'nistv',
  'wiki-api',
  'super-kings-academy',
  'trucovenant',
  'nexttrend',
];

const routes = [
  '/',
  '/oss',
  '/experience',
  '/about',
  '/contact',
  ...PROJECT_SLUGS.map((slug) => `/oss/${slug}`),
];

async function prerender() {
  const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');
  const serverEntryUrl = pathToFileURL(path.join(serverDir, 'entry-server.js')).href;
  const { render } = await import(serverEntryUrl);

  for (const route of routes) {
    const { html, head } = render(route);
    const pageHtml = template
      .replace('<!--app-head-->', head)
      .replace('<!--app-html-->', html);

    const outPath =
      route === '/'
        ? path.join(distDir, 'index.html')
        : path.join(distDir, route.slice(1), 'index.html');

    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, pageHtml, 'utf-8');
    console.log(`Pre-rendered ${route} -> ${path.relative(rootDir, outPath)}`);
  }

  // Generate 404.html for GitHub Pages
  const notFound = render('/404');
  const notFoundHtml = template
    .replace('<!--app-head-->', notFound.head)
    .replace('<!--app-html-->', notFound.html);
  fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf-8');
  console.log('Pre-rendered /404 -> dist/404.html');

  // Generate sitemap.xml
  const sitemapUrls = routes
    .map(
      (r) => `  <url>\n    <loc>${SITE_URL}${r === '/' ? '/' : r}</loc>\n  </url>`
    )
    .join('\n');
  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapUrls}\n</urlset>\n`;
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf-8');
  console.log('Generated dist/sitemap.xml');

  // Clean up temporary SSR build folder
  fs.rmSync(serverDir, { recursive: true, force: true });
}

prerender().catch((err) => {
  console.error('SSG prerender failed:', err);
  process.exit(1);
});
