import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { getRouteMetadata, resolvePageLocation } from '../utils/routing';
import { renderHeadHtml } from './head';
import { getAllPagePaths, getIndexablePaths } from './indexableRoutes';
import { REDIRECTS } from './redirects';
import { SERVICE_LANDING_COPY } from './serviceLandingContent';
import { SERVICE_PAGES } from './servicePages';
import { buildPageJsonLd } from './structuredData';

type Node = Record<string, unknown>;
const graphOf = (path: string) => buildPageJsonLd(resolvePageLocation(path))?.['@graph'] as Node[];
const findType = (graph: Node[], type: string) =>
  graph.find((node) => [node['@type']].flat().includes(type));

test('every indexable page has a unique title and description of sensible length', () => {
  const metadata = getIndexablePaths().map((path) => ({ path, ...getRouteMetadata(resolvePageLocation(path)) }));
  assert.equal(new Set(metadata.map((meta) => meta.title)).size, metadata.length);
  assert.equal(new Set(metadata.map((meta) => meta.description)).size, metadata.length);
  for (const meta of metadata) {
    assert.ok(meta.title.length >= 25 && meta.title.length <= 60, `${meta.path} title is ${meta.title.length}`);
    assert.ok(
      meta.description.length >= 90 && meta.description.length <= 165,
      `${meta.path} description is ${meta.description.length}`
    );
  }
});

test('all page paths resolve to themselves and no redirect shadows a page', () => {
  const paths = getAllPagePaths();
  assert.equal(new Set(paths).size, paths.length);
  for (const path of paths) {
    const location = resolvePageLocation(path);
    assert.notEqual(location.route, 'not-found', path);
    assert.equal(location.path, path);
  }
  for (const [from, to] of Object.entries(REDIRECTS)) {
    assert.ok(!paths.includes(from), `${from} is both a page and a redirect`);
    assert.ok(paths.includes(to), `${from} redirects to missing ${to}`);
  }
});

test('the sitemap holds doctors, services and the location page but no drafts', () => {
  const paths = getIndexablePaths();
  for (const path of [
    '/our-team/vinit-malgave',
    '/our-team/sapana-malgave',
    '/our-team/lalit-mahale',
    '/locations/clinic-in-mhasrul-nashik',
    ...SERVICE_PAGES.map((page) => `/services/${page.slug}`),
  ]) {
    assert.ok(paths.includes(path), path);
  }
  assert.ok(!paths.some((path) => path.startsWith('/health-awareness/')));
});

test('every service page has its own copy and valid related pages', () => {
  const slugs = SERVICE_PAGES.map((page) => page.slug);
  assert.deepEqual(Object.keys(SERVICE_LANDING_COPY).sort(), [...slugs].sort());
  const paragraphs = Object.values(SERVICE_LANDING_COPY).flatMap((copy) => [
    ...copy.about.paragraphs,
    ...copy.coordination.paragraphs,
  ]);
  assert.equal(new Set(paragraphs).size, paragraphs.length);
  for (const page of SERVICE_PAGES) {
    for (const related of page.relatedSlugs) {
      assert.ok(slugs.includes(related) && related !== page.slug, `${page.slug} -> ${related}`);
    }
  }
});

test('the clinic entity never contains unconfirmed facts', () => {
  const clinic = findType(graphOf('/'), 'MedicalClinic')!;
  assert.equal(clinic['@id'], 'https://upcharplus.com/#clinic');
  assert.equal((clinic.address as Node).postalCode, '422003');
  for (const key of ['openingHours', 'openingHoursSpecification', 'geo', 'aggregateRating', 'review', 'paymentAccepted']) {
    assert.equal(key in clinic, false, key);
  }
});

test('Service JSON-LD is emitted only for services marked available', () => {
  for (const page of SERVICE_PAGES) {
    assert.equal(Boolean(findType(graphOf(`/services/${page.slug}`), 'Service')), page.isAvailable, page.slug);
  }
});

test('doctor JSON-LD uses recorded facts and leaves out unverified hospital posts', () => {
  const vinit = findType(graphOf('/our-team/vinit-malgave'), 'Physician')!;
  assert.equal(vinit.name, 'Dr. Vinit Chandrakant Malgave');
  assert.ok(!JSON.stringify(vinit).includes('Hospital'));
  assert.equal('description' in findType(graphOf('/our-team/sapana-malgave'), 'Person')!, false);
  assert.equal(findType(graphOf('/our-team/rahul'), 'Physician'), undefined);
});

test('the rendered head is complete and escapes HTML', () => {
  const head = renderHeadHtml(resolvePageLocation('/services/ecg'));
  assert.match(head, /<link rel="canonical" href="https:\/\/upcharplus\.com\/services\/ecg"/);
  assert.match(head, /property="og:image" content="https:\/\//);
  assert.match(renderHeadHtml(resolvePageLocation('/')), /<title>Clinic &amp; Polyclinic/);

  const missing = renderHeadHtml(resolvePageLocation('/nope'));
  assert.match(missing, /name="robots" content="noindex, follow"/);
  assert.doesNotMatch(missing, /canonical/);
});

test('every site photo has its 800px copy for phones', () => {
  const photos = fs.readdirSync('src/assets/images').filter((file) => file.endsWith('.webp'));
  for (const photo of photos) {
    assert.ok(fs.existsSync(`public/images/800/${photo}`), `Missing public/images/800/${photo}`);
  }
});
