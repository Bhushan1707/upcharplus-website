import test from 'node:test';
import assert from 'node:assert/strict';
import { ALLOWED_SERVICES } from '../utils/appointmentValidation';
import {
  HEALTH_PACKAGES_PAGE_CONTENT,
  PACKAGE_DETAILS_MODAL_COPY,
  formatPackageFieldValue,
  getDiagnosticAvailabilityLabel,
  getPackageById,
  getPackageInvestigationCountLabel,
  getVisibleHealthPackages,
  hasUniquePageImageKeys,
} from './healthPackagesData';

test('Health Check-up Packages page includes all 6 official packages mapped to valid booking services', () => {
  const packages = getVisibleHealthPackages();
  assert.equal(packages.length, 6);

  const expectedTitles = [
    'Basic Health Check-up',
    'Comprehensive Health Check-up',
    'Diabetes Health Check-up',
    'Cardiac Risk Assessment',
    'Senior Citizen Health Check-up',
    "Women's Health Check-up",
  ];
  assert.deepEqual(
    packages.map((p) => p.title),
    expectedTitles
  );

  for (const pkg of packages) {
    assert.ok(
      ALLOWED_SERVICES.includes(pkg.serviceValue as (typeof ALLOWED_SERVICES)[number]),
      `Package serviceValue "${pkg.serviceValue}" must exist in ALLOWED_SERVICES`
    );
    assert.equal(getPackageById(pkg.id)?.title, pkg.title);
    assert.equal(pkg.visibility, 'public');
  }

  assert.equal(
    HEALTH_PACKAGES_PAGE_CONTENT.packagesSection.announcementNotice,
    'Package details and included investigations will be announced soon.'
  );
});

test('Every single one of the 6 packages has unique overview, category, objectives, focus areas, suitableFor, pending message, preparation, FAQs, and CTA', () => {
  const packages = getVisibleHealthPackages();

  const categories = new Set(packages.map((p) => p.category));
  const fullDescriptions = new Set(packages.map((p) => p.fullDescription.join(' ')));
  const suitableFors = new Set(packages.map((p) => p.suitableFor));
  const pendingMessages = new Set(packages.map((p) => p.investigationsPendingMessage));
  const prepSummaries = new Set(packages.map((p) => p.preparationSummary));
  const ctas = new Set(packages.map((p) => p.ctaLabel));

  assert.equal(categories.size, 6);
  assert.equal(fullDescriptions.size, 6);
  assert.equal(suitableFors.size, 6);
  assert.equal(pendingMessages.size, 6);
  assert.equal(prepSummaries.size, 6);
  assert.equal(ctas.size, 6);

  for (const pkg of packages) {
    assert.equal(pkg.fullDescription.length, 2);
    assert.equal(pkg.keyObjectives.length, 5);
    assert.ok(pkg.healthFocusAreas.length >= 4 && pkg.healthFocusAreas.length <= 5);
    assert.equal(pkg.faqs.length, 5);
    assert.equal(pkg.preparationGuidelines.length, 4);
    assert.equal(pkg.price, null);
    assert.equal(pkg.availability, null);
    assert.equal(pkg.includedInvestigations.length, 0);
    assert.equal(pkg.investigationCategories.length, 0);
    assert.equal(formatPackageFieldValue(pkg.price), 'To be announced');
    assert.equal(formatPackageFieldValue(pkg.availability), 'To be announced');
    assert.equal(getPackageInvestigationCountLabel(pkg), 'To be announced');
  }

  assert.equal(
    PACKAGE_DETAILS_MODAL_COPY.investigationsEmptyStandardNotice,
    'Investigation details are being finalized. Please contact our team for the latest package information.'
  );
});

test('Dynamic investigation count helper updates automatically when investigations are populated later', () => {
  const basic = getPackageById('basic-health-checkup');
  assert.ok(basic);
  assert.equal(
    getPackageInvestigationCountLabel({
      ...basic,
      investigationCategories: [
        {
          category: 'Sample Category',
          investigations: [
            { name: 'Test A', explanation: 'Sample' },
            { name: 'Test B', explanation: 'Sample' },
          ],
        },
      ],
    }),
    '2 investigations'
  );
});

test('Contains no fabricated prices, fake discounts, test counts, Most Popular badges, or unapproved package inclusions', () => {
  const packagesSerialized = JSON.stringify(HEALTH_PACKAGES_PAGE_CONTENT.packagesSection.packages);
  assert.doesNotMatch(packagesSerialized, /₹|\bRs\.|\bINR\b|%\s*off|\bdiscount\b/i);
  assert.doesNotMatch(packagesSerialized, /\b\d+\+\s*tests?\b/i);
  assert.doesNotMatch(packagesSerialized, /Most Popular/i);
  assert.doesNotMatch(packagesSerialized, /\b8[–-]12\s*hours?\b/i);
  assert.doesNotMatch(
    packagesSerialized,
    /\b(Fasting Blood Sugar|PPBS|HbA1c|lipid profile|mammography|ultrasound|2D Echo)\b/i
  );
});

test('Has exact 6 benefits strip items, 4 journey steps, 5 diagnostic support items, 5+5 preparation guidelines, 4 audience categories, and 4 why-choose items', () => {
  assert.equal(HEALTH_PACKAGES_PAGE_CONTENT.benefitsStrip.length, 6);
  assert.equal(HEALTH_PACKAGES_PAGE_CONTENT.journeySection.steps.length, 4);
  assert.equal(HEALTH_PACKAGES_PAGE_CONTENT.diagnosticSupportSection.services.length, 5);
  assert.equal(HEALTH_PACKAGES_PAGE_CONTENT.preparationSection.leftCard.points.length, 5);
  assert.equal(HEALTH_PACKAGES_PAGE_CONTENT.preparationSection.rightCard.points.length, 5);
  assert.equal(HEALTH_PACKAGES_PAGE_CONTENT.whoShouldExploreSection.categories.length, 4);
  assert.equal(HEALTH_PACKAGES_PAGE_CONTENT.whyChooseSection.benefits.length, 4);
  assert.match(HEALTH_PACKAGES_PAGE_CONTENT.whoShouldExploreSection.disclaimer, /medical guidance/i);
});

test('Distinguishes operational and planned diagnostic support services clearly', () => {
  assert.equal(getDiagnosticAvailabilityLabel('operational'), 'Available at Centre');
  assert.equal(getDiagnosticAvailabilityLabel('planned'), 'Planned · Subject to availability');

  const services = HEALTH_PACKAGES_PAGE_CONTENT.diagnosticSupportSection.services;
  assert.ok(services.some((s) => s.availability === 'operational'));
  assert.ok(services.some((s) => s.availability === 'planned'));
  for (const svc of services) {
    assert.ok(svc.detailHref.startsWith('/diagnostics/'));
  }
});

test('Every image slot across the entire Health Check-up Packages page uses a unique asset key', () => {
  assert.equal(hasUniquePageImageKeys(), true);
});
