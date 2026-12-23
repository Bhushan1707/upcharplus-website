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
  getCanonicalPath,
  getHealthArticlePath,
  getRouteMetadata,
  getTeamMemberPath,
  resolveAppRoute,
  resolveDiagnosticAnchorFromPath,
  resolveHealthArticleSlugFromPath,
  resolveServiceIdFromPath,
  resolveTeamMemberSlugFromPath,
} from './routing';

test('resolves /about-us and /about (with or without trailing slash) to about route', () => {
  assert.equal(resolveAppRoute('/about-us'), 'about');
  assert.equal(resolveAppRoute('/about-us/'), 'about');
  assert.equal(resolveAppRoute('/about'), 'about');
  assert.equal(resolveAppRoute('/ABOUT-US'), 'about');
});

test('resolves /services, /our-services, and clinical service detail paths to services route', () => {
  assert.equal(resolveAppRoute('/services'), 'services');
  assert.equal(resolveAppRoute('/services/'), 'services');
  assert.equal(resolveAppRoute('/our-services'), 'services');
  assert.equal(resolveAppRoute('/services/general-medicine'), 'services');
  assert.equal(resolveAppRoute('/services/pharmacy'), 'services');
  assert.equal(resolveAppRoute('/services/day-care'), 'services');
});

test('resolves /diagnostics, /diagnostic-centre, and all 6 diagnostic sub-routes to diagnostics route', () => {
  assert.equal(resolveAppRoute('/diagnostics'), 'diagnostics');
  assert.equal(resolveAppRoute('/diagnostics/'), 'diagnostics');
  assert.equal(resolveAppRoute('/diagnostic-centre'), 'diagnostics');
  assert.equal(resolveAppRoute('/DIAGNOSTIC-CENTRE'), 'diagnostics');

  const expectedAnchors: Array<[string, string]> = [
    ['/diagnostics/ultrasonography', 'ultrasonography'],
    ['/diagnostics/laboratory', 'laboratory'],
    ['/diagnostics/x-ray', 'x-ray'],
    ['/diagnostics/digital-x-ray', 'x-ray'],
    ['/diagnostics/ecg', 'ecg'],
    ['/diagnostics/2d-echocardiography', 'echocardiography'],
    ['/diagnostics/pft', 'pft'],
  ];

  for (const [path, anchor] of expectedAnchors) {
    assert.equal(resolveAppRoute(path), 'diagnostics');
    assert.equal(resolveDiagnosticAnchorFromPath(path), anchor);
  }

  assert.equal(resolveDiagnosticAnchorFromPath('/diagnostics'), null);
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

  // Unknown article slug safely falls back to /health-awareness
  assert.equal(resolveAppRoute('/health-awareness/non-existent-article'), 'health-awareness');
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

  // Unknown member slug falls back safely to the main /our-team page
  assert.equal(resolveAppRoute('/our-team/non-existent'), 'team');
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
  assert.equal(resolveAppRoute('/team/non-existent'), 'team');
});

test('maps direct service sub-routes to their service card IDs', () => {
  assert.equal(resolveServiceIdFromPath('/services/general-medicine'), 'general-medicine');
  assert.equal(resolveServiceIdFromPath('/services/pharmacy'), 'pharmacy');
  assert.equal(resolveServiceIdFromPath('/services/day-care'), 'day-care');
  assert.equal(resolveServiceIdFromPath('/services'), null);
});

test('resolves root and fallback paths to home route', () => {
  assert.equal(resolveAppRoute('/'), 'home');
  assert.equal(resolveAppRoute(''), 'home');
  assert.equal(resolveAppRoute('/unknown'), 'home');
});

test('returns canonical paths and required SEO metadata for all pages', () => {
  assert.equal(getCanonicalPath('home'), HOME_ROUTE_PATH);
  assert.equal(getCanonicalPath('about'), ABOUT_ROUTE_PATH);
  assert.equal(getCanonicalPath('services'), SERVICES_ROUTE_PATH);
  assert.equal(getCanonicalPath('diagnostics'), DIAGNOSTICS_ROUTE_PATH);
  assert.equal(getCanonicalPath('facilities'), FACILITIES_ROUTE_PATH);
  assert.equal(getCanonicalPath('packages'), PACKAGES_ROUTE_PATH);
  assert.equal(getCanonicalPath('patient-info'), PATIENT_INFO_ROUTE_PATH);
  assert.equal(getCanonicalPath('health-awareness'), HEALTH_AWARENESS_ROUTE_PATH);
  assert.equal(
    getCanonicalPath('health-article', null, 'keep-your-heart-healthy'),
    '/health-awareness/keep-your-heart-healthy'
  );
  assert.equal(getCanonicalPath('faqs'), FAQS_ROUTE_PATH);
  assert.equal(getCanonicalPath('contact'), CONTACT_ROUTE_PATH);
  assert.equal(getCanonicalPath('team'), TEAM_ROUTE_PATH);
  assert.equal(getCanonicalPath('team-member', 'vinit-malgave'), '/our-team/vinit-malgave');

  const aboutMeta = getRouteMetadata('about');
  assert.equal(aboutMeta.title, 'About Us | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik');
  assert.match(aboutMeta.description, /Mhasrul, Nashik/i);
  assert.equal(aboutMeta.canonicalPath, '/about-us');

  const servicesMeta = getRouteMetadata('services');
  assert.equal(servicesMeta.title, 'Our Medical & Diagnostic Services | Upchar PLUS, Nashik');
  assert.match(
    servicesMeta.description,
    /USG, laboratory investigations, X-ray, ECG, 2D Echo and PFT/i
  );
  assert.equal(servicesMeta.canonicalPath, '/services');

  const diagnosticsMeta = getRouteMetadata('diagnostics');
  assert.equal(
    diagnosticsMeta.title,
    'Diagnostic Centre in Nashik | Upchar PLUS Polyclinic & Diagnostic Centre'
  );
  assert.match(
    diagnosticsMeta.description,
    /USG, laboratory investigations, X-ray, ECG, 2D Echo and PFT/i
  );
  assert.equal(diagnosticsMeta.canonicalPath, '/diagnostics');

  const facilitiesMeta = getRouteMetadata('facilities');
  assert.equal(
    facilitiesMeta.title,
    'Our Facilities | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik'
  );
  assert.match(
    facilitiesMeta.description,
    /consultation rooms, diagnostic facilities, laboratory services and patient care amenities/i
  );
  assert.equal(facilitiesMeta.canonicalPath, '/facilities');

  const packagesMeta = getRouteMetadata('packages');
  assert.equal(
    packagesMeta.title,
    'Health Check-up Packages | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik'
  );
  assert.match(packagesMeta.description, /preventive health check-up packages/i);
  assert.equal(packagesMeta.canonicalPath, '/health-checkup-packages');

  const patientInfoMeta = getRouteMetadata('patient-info');
  assert.equal(
    patientInfoMeta.title,
    'Patient Information & Visit Guide | Upchar PLUS, Nashik'
  );
  assert.match(patientInfoMeta.description, /investigation preparation/i);
  assert.equal(patientInfoMeta.canonicalPath, '/patient-information');

  const healthAwarenessMeta = getRouteMetadata('health-awareness');
  assert.equal(
    healthAwarenessMeta.title,
    'Health Awareness & Medical Articles | Upchar PLUS, Nashik'
  );
  assert.match(healthAwarenessMeta.description, /preventive healthcare/i);
  assert.equal(healthAwarenessMeta.canonicalPath, '/health-awareness');

  const articleMeta = getRouteMetadata('health-article', null, 'keep-your-heart-healthy');
  assert.equal(articleMeta.title, 'Keep Your Heart Healthy | Health Awareness | Upchar PLUS');
  assert.equal(articleMeta.canonicalPath, '/health-awareness/keep-your-heart-healthy');
  assert.equal(articleMeta.noIndex, true);

  const faqsMeta = getRouteMetadata('faqs');
  assert.equal(
    faqsMeta.title,
    'Frequently Asked Questions (FAQs) | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik'
  );
  assert.match(faqsMeta.description, /common questions/i);
  assert.equal(faqsMeta.canonicalPath, '/faqs');

  const contactMeta = getRouteMetadata('contact');
  assert.equal(
    contactMeta.title,
    'Contact Us | Upchar PLUS Polyclinic & Diagnostic Centre, Nashik'
  );
  assert.match(contactMeta.description, /Mhasrul, Nashik/i);
  assert.equal(contactMeta.canonicalPath, '/contact-us');

  const teamMeta = getRouteMetadata('team');
  assert.equal(
    teamMeta.title,
    'Leadership & Management | Upchar PLUS Polyclinic & Diagnostic Centre'
  );
  assert.equal(
    teamMeta.description,
    'Meet the leadership and management team of Upchar PLUS Polyclinic & Diagnostic Centre in Mhasrul, Nashik, supporting medical, administrative, operational and digital healthcare services.'
  );
  assert.equal(teamMeta.canonicalPath, '/our-team');

  const profileMeta = getRouteMetadata('team-member', 'vinit-malgave');
  assert.equal(profileMeta.title, 'Dr. Vinit Malgave | Co-Founder & Medical Director | Upchar PLUS');
  assert.equal(profileMeta.canonicalPath, '/our-team/vinit-malgave');
});
