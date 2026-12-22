import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DIAGNOSTICS_CONTENT_BY_LANG,
  getDiagnosticServiceById,
  getDiagnosticServices,
  getLaboratoryCategories,
} from './diagnosticsData';

test('includes exclusively the 6 official diagnostic services in strict order', () => {
  const services = getDiagnosticServices('en');
  assert.equal(services.length, 6);
  assert.deepEqual(
    services.map((s) => s.id),
    ['ultrasonography', 'laboratory', 'x-ray', 'ecg', 'echocardiography', 'pft']
  );

  // Must not include General Medicine, Pharmacy, Day-care, CT, MRI, PET, or Mammography
  const combinedText = JSON.stringify(DIAGNOSTICS_CONTENT_BY_LANG.en).toLowerCase();
  for (const forbidden of [
    'ct scan',
    'mri',
    'pet scan',
    'mammography',
    'icu',
    'emergency care',
    'day-care',
    'pharmacy',
  ]) {
    assert.equal(combinedText.includes(forbidden), false, `Must not include "${forbidden}"`);
  }
});

test('includes exact official investigation lists across USG, Laboratory, X-ray, ECG, 2D Echo, and PFT', () => {
  const usg = getDiagnosticServiceById('ultrasonography', 'en');
  assert.equal(usg?.investigations.length, 7);
  assert.equal(usg?.availabilityStatus, 'pending-approval');
  assert.ok(usg?.regulatoryNote?.includes('regulatory requirements'));

  const labCategories = getLaboratoryCategories('en');
  assert.equal(labCategories.length, 6);
  assert.deepEqual(
    labCategories.map((c) => c.title),
    [
      'Hematology',
      'Diabetes Investigations',
      'Kidney Function',
      'Liver Function',
      'Thyroid Profile',
      'Other Investigations',
    ]
  );
  assert.deepEqual(
    labCategories.map((c) => c.investigations.length),
    [4, 4, 4, 3, 3, 4]
  );

  const xray = getDiagnosticServiceById('x-ray', 'en');
  assert.equal(xray?.investigations.length, 5);

  const ecg = getDiagnosticServiceById('ecg', 'en');
  assert.equal(ecg?.investigations.length, 3);

  const echo = getDiagnosticServiceById('echocardiography', 'en');
  assert.equal(echo?.investigations.length, 6);

  const pft = getDiagnosticServiceById('pft', 'en');
  assert.deepEqual(pft?.investigations, [
    'Asthma',
    'COPD',
    'Other obstructive and restrictive respiratory disorders',
  ]);
});

test('enforces medical safety restrictions on patient preparation and service availability', () => {
  const prep = DIAGNOSTICS_CONTENT_BY_LANG.en.preparationSection;
  assert.equal(prep.cards.length, 4);

  const prepText = JSON.stringify(prep).toLowerCase();
  assert.equal(prepText.includes('8–12 hours'), false);
  assert.equal(prepText.includes('12 hours'), false);
  assert.equal(prepText.includes('stop taking'), false);

  // Do not mark regulated diagnostic services operational by default
  const services = getDiagnosticServices('en');
  for (const service of services) {
    assert.notEqual(service.availabilityStatus, 'available');
  }
});

test('provides complete EN, Marathi, and Hindi translations across all Diagnostic Centre sections', () => {
  for (const lang of ['en', 'mr', 'hi'] as const) {
    const locale = DIAGNOSTICS_CONTENT_BY_LANG[lang];
    assert.ok(locale.hero.headingLine1.length > 0);
    assert.ok(locale.hero.headingLine2.length > 0);
    assert.equal(locale.services.length, 6);
    assert.equal(locale.laboratorySection.categories.length, 6);
    assert.equal(locale.preparationSection.cards.length, 4);
  }
});
