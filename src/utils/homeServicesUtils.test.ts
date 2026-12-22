import test from 'node:test';
import assert from 'node:assert/strict';
import { getLocalizedHomeServices } from '../config/homeServicesByLang';
import { HOME_SERVICES_LIST, SERVICE_MOTION } from '../config/homeServicesData';
import { QUICK_SERVICES } from '../config/siteContent';
import { ALLOWED_SERVICES } from './appointmentValidation';
import { resolveDiagnosticAnchorFromPath, resolveServiceIdFromPath } from './routing';
import {
  getAdjacentServiceId,
  getDefaultHomeService,
  getHomeServiceById,
  getOrderedHomeServices,
  resolveServiceIdFromQuickValue,
  splitServiceTitleLines,
} from './homeServicesUtils';

test('defines all 9 medical and diagnostic services in exact approved order with General Medicine first', () => {
  const ordered = getOrderedHomeServices();
  assert.equal(ordered.length, 9);

  const expectedNames = [
    'General Medicine & Physician Consultation',
    'Ultrasonography (USG)',
    'Laboratory Services',
    'X-ray',
    'ECG',
    '2D Echocardiography',
    'Pulmonary Function Test (PFT)',
    'Pharmacy',
    'Day-care Facilities',
  ];

  assert.deepEqual(
    ordered.map((item) => item.name),
    expectedNames
  );
  assert.equal(getDefaultHomeService().id, 'general-medicine');
});

test('uses the X-ray label in every homepage language', () => {
  for (const [language, label] of [['en', 'X-ray'], ['mr', 'एक्स-रे'], ['hi', 'एक्स-रे']] as const) {
    const service = getHomeServiceById('digital-xray', getLocalizedHomeServices(language));
    assert.ok(service);
    assert.equal(service.name, label);
    assert.equal(service.shortName, label);
    assert.doesNotMatch([service.description, service.imageAlt, ...service.supportingPoints].join(' '), /digital|डिजिटल/i);
  }
});

test('every service record provides 3 highlights, 3 supporting points, approved appointmentServiceId, and a valid destination route', () => {
  for (const service of HOME_SERVICES_LIST) {
    assert.ok(service.id.length > 0);
    assert.ok(service.slug.length > 0);
    assert.ok(service.category.length > 0);
    assert.ok(service.description.length > 20);
    assert.ok(service.image.startsWith('/src/assets/images/'));
    assert.equal(service.highlights.length, 3);
    assert.equal(service.supportingPoints.length, 3);

    assert.ok(
      ALLOWED_SERVICES.includes(service.appointmentServiceId as (typeof ALLOWED_SERVICES)[number]),
      `appointmentServiceId "${service.appointmentServiceId}" must be in ALLOWED_SERVICES`
    );

    assert.ok(
      resolveServiceIdFromPath(service.detailsRoute) || resolveDiagnosticAnchorFromPath(service.detailsRoute),
      `detailsRoute "${service.detailsRoute}" must resolve to a service or diagnostic detail`
    );
  }
});

test('supports lookup by id/slug, quick-service strip value mapping, and keyboard wrap-around navigation', () => {
  assert.equal(getHomeServiceById('ultrasonography')?.name, 'Ultrasonography (USG)');
  assert.equal(getHomeServiceById('2d-echocardiography')?.id, '2d-echo');
  assert.equal(getHomeServiceById('non-existent'), null);

  assert.deepEqual(
    QUICK_SERVICES.map((item) => resolveServiceIdFromQuickValue(item.serviceValue)),
    ['general-medicine', 'ultrasonography', 'laboratory-services', 'digital-xray', 'ecg', 'pft']
  );
  assert.equal(resolveServiceIdFromQuickValue('Digital X-ray'), 'digital-xray');

  assert.equal(getAdjacentServiceId('general-medicine', 'next'), 'ultrasonography');
  assert.equal(getAdjacentServiceId('general-medicine', 'prev'), 'daycare-facilities');
  assert.equal(getAdjacentServiceId('daycare-facilities', 'next'), 'general-medicine');
  assert.equal(getAdjacentServiceId('ecg', 'first'), 'general-medicine');
  assert.equal(getAdjacentServiceId('ecg', 'last'), 'daycare-facilities');
});

test('splits longer titles into balanced lines for masked heading reveals and keeps motion durations within cinematic budgets', () => {
  assert.deepEqual(splitServiceTitleLines('General Medicine & Physician Consultation'), [
    'General Medicine &',
    'Physician Consultation',
  ]);
  assert.deepEqual(splitServiceTitleLines('X-ray'), ['X-ray']);
  assert.deepEqual(splitServiceTitleLines('Pulmonary Function Test (PFT)'), [
    'Pulmonary Function',
    'Test (PFT)',
  ]);

  assert.ok(SERVICE_MOTION.duration.exit <= 0.2);
  assert.ok(
    SERVICE_MOTION.duration.activeIndicator >= 0.35 &&
      SERVICE_MOTION.duration.activeIndicator <= 0.4
  );
  assert.equal(SERVICE_MOTION.duration.imageReveal, 0.65);
  assert.ok(
    SERVICE_MOTION.duration.glassSweep >= 0.7 && SERVICE_MOTION.duration.glassSweep <= 0.85
  );
});
