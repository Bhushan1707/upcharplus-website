import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_ROUTE_PATH,
  CONTACT_ROUTE_PATH,
  DIAGNOSTICS_ROUTE_PATH,
  FACILITIES_ROUTE_PATH,
  FAQS_ROUTE_PATH,
  HEALTH_AWARENESS_ROUTE_PATH,
  HOME_ROUTE_PATH,
  PACKAGES_ROUTE_PATH,
  PATIENT_INFO_ROUTE_PATH,
  SERVICES_ROUTE_PATH,
  TEAM_ROUTE_PATH,
  getHealthArticlePath,
  getRouteMetadata,
  getTeamMemberPath,
  resolveAppRoute,
  resolveHealthArticleSlugFromPath,
  resolvePageLocation,
  resolveServiceSlugFromPath,
  resolveTeamMemberSlugFromPath,
} from './routing';

test('resolves /about-us and /about (with or without trailing slash) to about route', () => {
  assert.equal(resolveAppRoute('/about-us'), 'about');
  assert.equal(resolveAppRoute('/about-us/'), 'about');
  assert.equal(resolveAppRoute('/about'), 'about');
  assert.equal(resolveAppRoute('/ABOUT-US'), 'about');
});

test('resolves /services and /our-services to services, and detail paths to their own service page', () => {
  assert.equal(resolveAppRoute('/services'), 'services');
  assert.equal(resolveAppRoute('/services/'), 'services');
  assert.equal(resolveAppRoute('/our-services'), 'services');
  assert.equal(resolveAppRoute('/services/general-medicine'), 'service');
  assert.equal(resolveAppRoute('/services/pharmacy'), 'service');
  assert.equal(resolveAppRoute('/services/not-a-service'), 'not-found');
});

test('resolves /diagnostics, and sends old diagnostic detail paths to their service page', () => {
  assert.equal(resolveAppRoute('/diagnostics'), 'diagnostics');
  assert.equal(resolveAppRoute('/diagnostics/'), 'diagnostics');
  assert.equal(resolveAppRoute('/DIAGNOSTIC-CENTRE'), 'diagnostics');

  const expected: Array<[string, string]> = [
    ['/diagnostics/ultrasonography', 'ultrasonography'],
    ['/diagnostics/laboratory', 'pathology-lab'],
    ['/diagnostics/x-ray', 'x-ray'],
    ['/diagnostics/digital-x-ray', 'x-ray'],
    ['/diagnostics/ecg', 'ecg'],
    ['/diagnostics/2d-echocardiography', '2d-echocardiography'],
    ['/diagnostics/pft', 'pulmonary-function-test'],
    ['/services/day-care', 'daycare'],
  ];
  for (const [path, slug] of expected) {
    assert.deepEqual(resolvePageLocation(path), { route: 'service', path: `/services/${slug}`, slug });
  }
});

test('resolves /facilities and /our-facilities to facilities route', () => {
  assert.equal(resolveAppRoute('/facilities'), 'facilities');
  assert.equal(resolveAppRoute('/facilities/'), 'facilities');
  assert.equal(resolveAppRoute('/our-facilities'), 'facilities');
  assert.equal(resolveAppRoute('/OUR-FACILITIES'), 'facilities');
});

test('resolves /health-checkup-packages and aliases to packages route', () => {
  assert.equal(resolveAppRoute('/health-checkup-packages'), 'packages');
  assert.equal(resolveAppRoute('/health-checkup-packages/'), 'packages');
  assert.equal(resolveAppRoute('/health-packages'), 'packages');
  assert.equal(resolveAppRoute('/health-checkup'), 'packages');
  assert.equal(resolveAppRoute('/packages'), 'packages');
});

test('resolves /patient-information and /patient-guide to patient-info route', () => {
  assert.equal(resolveAppRoute('/patient-information'), 'patient-info');
  assert.equal(resolveAppRoute('/patient-information/'), 'patient-info');
  assert.equal(resolveAppRoute('/patient-guide'), 'patient-info');
  assert.equal(resolveAppRoute('/PATIENT-INFORMATION'), 'patient-info');
});

test('resolves /health-awareness and individual /health-awareness/:slug article routes', () => {
  assert.equal(resolveAppRoute('/health-awareness'), 'health-awareness');
  assert.equal(resolveAppRoute('/health-awareness/'), 'health-awareness');
  assert.equal(resolveAppRoute('/health-articles'), 'health-awareness');
  assert.equal(resolveAppRoute('/HEALTH-AWARENESS'), 'health-awareness');

  const slug = 'a-balanced-diet-for-better-health';
  assert.equal(resolveAppRoute(`/health-awareness/${slug}`), 'health-article');
  assert.equal(resolveHealthArticleSlugFromPath(`/health-awareness/${slug}`), slug);
  assert.equal(getHealthArticlePath(slug), `/health-awareness/${slug}`);

  // Unknown article slugs are real 404s
  assert.equal(resolveAppRoute('/health-awareness/non-existent-article'), 'not-found');
  assert.equal(resolveHealthArticleSlugFromPath('/health-awareness/non-existent-article'), null);
});

test('resolves /faqs, /faq, and /frequently-asked-questions to faqs route', () => {
  assert.equal(resolveAppRoute('/faqs'), 'faqs');
  assert.equal(resolveAppRoute('/faqs/'), 'faqs');
  assert.equal(resolveAppRoute('/faq'), 'faqs');
  assert.equal(resolveAppRoute('/frequently-asked-questions'), 'faqs');
  assert.equal(resolveAppRoute('/FAQS'), 'faqs');
});

test('resolves /contact-us and /contact to contact route', () => {
  assert.equal(resolveAppRoute('/contact-us'), 'contact');
  assert.equal(resolveAppRoute('/contact-us/'), 'contact');
  assert.equal(resolveAppRoute('/contact'), 'contact');
  assert.equal(resolveAppRoute('/CONTACT-US'), 'contact');
});

test('resolves /our-team and all 11 individual /our-team/:slug profile routes', () => {
  assert.equal(resolveAppRoute('/our-team'), 'team');
  assert.equal(resolveAppRoute('/our-team/'), 'team');
  assert.equal(resolveAppRoute('/leadership'), 'team');

  const expectedSlugs = [
    'vinit-malgave',
    'sapana-malgave',
    'lalit-mahale',
    'gayatri',
    'jayesh',
    'machindra-bodake',
    'pramod-chaudhari',
    'pooja',
    'rahul',
    'bhushan',
    'kaveri-bodake',
  ];

  for (const slug of expectedSlugs) {
    assert.equal(resolveAppRoute(`/our-team/${slug}`), 'team-member');
    assert.equal(resolveTeamMemberSlugFromPath(`/our-team/${slug}`), slug);
    assert.equal(getTeamMemberPath(slug), `/our-team/${slug}`);
  }

  // Unknown member slugs are real 404s
  assert.equal(resolveAppRoute('/our-team/non-existent'), 'not-found');
  assert.equal(resolveTeamMemberSlugFromPath('/our-team/non-existent'), null);

  // /team and /team/:slug aliases resolve cleanly to canonical member slugs
  assert.equal(resolveAppRoute('/team'), 'team');
  assert.equal(resolveAppRoute('/team/'), 'team');
  const aliasPairs: Array<[string, string]> = [
    ['/team/dr-vinit-malgave', 'vinit-malgave'],
    ['/team/dr-sapana-malgave', 'sapana-malgave'],
    ['/team/dr-lalit-mahale', 'lalit-mahale'],
    ['/team/dr-gayatri', 'gayatri'],
    ['/team/mr-jayesh', 'jayesh'],
    ['/team/machindra-bodake', 'machindra-bodake'],
    ['/team/pramod-chaudhari', 'pramod-chaudhari'],
    ['/team/pooja', 'pooja'],
    ['/team/rahul', 'rahul'],
    ['/team/bhushan', 'bhushan'],
    ['/team/kaveri-bodake', 'kaveri-bodake'],
  ];
  for (const [aliasPath, canonicalSlug] of aliasPairs) {
    assert.equal(resolveAppRoute(aliasPath), 'team-member');
    assert.equal(resolveTeamMemberSlugFromPath(aliasPath), canonicalSlug);
  }
  assert.equal(resolveAppRoute('/team/non-existent'), 'not-found');
});

test('resolves service slugs from paths', () => {
  assert.equal(resolveServiceSlugFromPath('/services/general-medicine'), 'general-medicine');
  assert.equal(resolveServiceSlugFromPath('/services/x-ray/'), 'x-ray');
  assert.equal(resolveServiceSlugFromPath('/services'), null);
});

test('resolves the root to home and unknown paths to not-found', () => {
  assert.equal(resolveAppRoute('/'), 'home');
  assert.equal(resolveAppRoute(''), 'home');
  assert.equal(resolveAppRoute('/unknown'), 'not-found');
  assert.equal(getRouteMetadata(resolvePageLocation('/unknown')).noIndex, true);
});

test('every main route has a canonical path equal to its own URL', () => {
  const paths = [
    HOME_ROUTE_PATH,
    ABOUT_ROUTE_PATH,
    SERVICES_ROUTE_PATH,
    DIAGNOSTICS_ROUTE_PATH,
    FACILITIES_ROUTE_PATH,
    PACKAGES_ROUTE_PATH,
    PATIENT_INFO_ROUTE_PATH,
    HEALTH_AWARENESS_ROUTE_PATH,
    FAQS_ROUTE_PATH,
    CONTACT_ROUTE_PATH,
    TEAM_ROUTE_PATH,
    '/services/general-medicine',
    '/our-team/vinit-malgave',
    '/health-awareness/keep-your-heart-healthy',
  ];
  for (const path of paths) {
    const metadata = getRouteMetadata(resolvePageLocation(path));
    assert.equal(metadata.canonicalPath, path);
    assert.match(metadata.title, /Upchar PLUS|Nashik/);
  }
});

test('unreviewed articles and placeholder staff profiles are noindex, doctors are indexable', () => {
  const noIndex = (path: string) => Boolean(getRouteMetadata(resolvePageLocation(path)).noIndex);
  assert.equal(noIndex('/health-awareness/keep-your-heart-healthy'), true);
  assert.equal(noIndex('/our-team/rahul'), true);
  assert.equal(noIndex('/our-team/vinit-malgave'), false);
  assert.equal(noIndex('/our-team/sapana-malgave'), false);
});
