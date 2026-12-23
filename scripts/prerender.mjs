/**
 * Runs after the client and SSR builds. Writes to dist/:
 *   index.html, _pages/<path>.html   static HTML for every page
 *   404.html                         page served with status 404
 *   sitemap.xml, robots.txt, .htaccess
 *
 * Pages use flat file names ("services--x-ray.html") so that no real folder has the
 * same name as a URL, which would make the web server add a trailing slash.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const ssrDir = path.join(root, 'dist-ssr');
const pagesDir = path.join(dist, '_pages');

const { renderPage, getAllPagePaths, getIndexablePaths, getLastModified, REDIRECTS, SITE_ORIGIN } =
  await import(pathToFileURL(path.join(ssrDir, 'entry-server.js')).href);

const template = await fs.readFile(path.join(dist, 'index.html'), 'utf-8');
const manifestPath = path.join(dist, '.vite', 'manifest.json');
const manifest = JSON.parse(await fs.readFile(manifestPath, 'utf-8'));

const PAGE_MODULES = {
  home: 'components/HomePage.tsx',
  about: 'components/about/AboutPage.tsx',
  services: 'components/services/ServicesPage.tsx',
  service: 'components/services/ServiceDetailPage.tsx',
  diagnostics: 'components/diagnostics/DiagnosticsPage.tsx',
  facilities: 'components/facilities/FacilitiesPage.tsx',
  packages: 'components/packages/HealthPackagesPage.tsx',
  'patient-info': 'components/patient-info/PatientInformationPage.tsx',
  'health-awareness': 'components/health-awareness/HealthAwarenessPage.tsx',
  'health-article': 'components/health-awareness/HealthArticleDetailPage.tsx',
  faqs: 'components/faq/FaqPage.tsx',
  contact: 'components/contact/ContactPage.tsx',
  location: 'components/location/LocationPage.tsx',
  team: 'components/team/LeadershipPage.tsx',
  'team-member': 'components/team/TeamMemberProfilePage.tsx',
  'not-found': 'components/NotFoundPage.tsx',
};

function collectChunkFiles(key, files = { js: new Set(), css: new Set() }) {
  const chunk = manifest[key];
  if (!chunk || files.js.has(chunk.file)) return files;
  files.js.add(chunk.file);
  chunk.css?.forEach((file) => files.css.add(file));
  chunk.imports?.forEach((imported) => collectChunkFiles(imported, files));
  return files;
}

const entryFiles = collectChunkFiles('index.html');

function buildPageLinks(route) {
  const key = `src/${PAGE_MODULES[route]}`;
  if (!manifest[key]) throw new Error(`No build chunk found for route "${route}" (${key})`);
  const files = collectChunkFiles(key);
  const js = [...files.js].filter((file) => !entryFiles.js.has(file));
  const css = [...files.css].filter((file) => !entryFiles.css.has(file));
  return [
    ...css.map((file) => `<link rel="stylesheet" crossorigin href="/${file}">`),
    ...js.map((file) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${file}">`),
  ].join('\n    ');
}

function replaceOnce(html, pattern, replacement, label) {
  if (!pattern.test(html)) throw new Error(`index.html template is missing ${label}`);
  return html.replace(pattern, () => replacement);
}

async function buildHtml(urlPath) {
  const page = await renderPage(urlPath);
  let html = replaceOnce(
    template,
    /<!--seo-head:start[\s\S]*?<!--seo-head:end-->/,
    page.headHtml,
    'the seo-head markers'
  );
  html = replaceOnce(html, /<div id="root"><\/div>/, `<div id="root">${page.bodyHtml}</div>`, '#root');
  // The content is already in the HTML, so scripts give way to styles and the main image
  html = replaceOnce(html, /<script type="module"/, '<script type="module" fetchpriority="low"', 'the entry script');
  html = replaceOnce(html, /<\/head>/, `  ${buildPageLinks(page.route)}\n  </head>`, '</head>');
  return { html, route: page.route };
}

const toPageFile = (urlPath) => `${urlPath.slice(1).replaceAll('/', '--')}.html`;

await fs.mkdir(pagesDir, { recursive: true });
const pagePaths = getAllPagePaths();
for (const urlPath of pagePaths) {
  const { html, route } = await buildHtml(urlPath);
  if (route === 'not-found') throw new Error(`${urlPath} is listed as a page but does not resolve`);
  await fs.writeFile(
    urlPath === '/' ? path.join(dist, 'index.html') : path.join(pagesDir, toPageFile(urlPath)),
    html
  );
}
await fs.writeFile(path.join(dist, '404.html'), (await buildHtml('/404')).html);

const indexablePaths = getIndexablePaths();
const sitemapEntries = indexablePaths.map((urlPath) => {
  const lastModified = getLastModified(urlPath);
  return [
    '  <url>',
    `    <loc>${SITE_ORIGIN}${urlPath}</loc>`,
    ...(lastModified ? [`    <lastmod>${lastModified}</lastmod>`] : []),
    '  </url>',
  ].join('\n');
});
await fs.writeFile(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${sitemapEntries.join('\n')}\n</urlset>\n`
);

await fs.writeFile(
  path.join(dist, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`
);

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const redirectRules = Object.entries(REDIRECTS)
  .map(([from, to]) => {
    if (!pagePaths.includes(to)) throw new Error(`Redirect ${from} points to missing page ${to}`);
    return `  RewriteRule ^${escapeRegex(from.slice(1))}/?$ ${SITE_ORIGIN}${to} [R=301,L,NC]`;
  })
  .join('\n');

const htaccessTemplate = await fs.readFile(path.join(root, 'scripts', 'htaccess.template'), 'utf-8');
await fs.writeFile(
  path.join(dist, '.htaccess'),
  htaccessTemplate.replaceAll('{{ORIGIN}}', SITE_ORIGIN).replace('{{REDIRECTS}}', () => redirectRules)
);

await fs.rm(path.dirname(manifestPath), { recursive: true, force: true });
await fs.rm(ssrDir, { recursive: true, force: true });

console.log(
  `Prerendered ${pagePaths.length} pages, ${indexablePaths.length} in the sitemap, ${Object.keys(REDIRECTS).length} redirects.`
);
