import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FACILITIES_PAGE_CONTENT,
  getDiagnosticFacilitiesByRow,
  getFacilityStatusLabel,
  hasUniqueDiagnosticImageKeys,
} from './facilitiesData';

test('contains all 8 official quick navigation facilities in exact order', () => {
  const labels = FACILITIES_PAGE_CONTENT.quickNav.items.map((item) => item.label);
  assert.deepEqual(labels, [
    'Consultation Rooms',
    'Diagnostic Imaging',
    'Laboratory',
    'ECG & Cardiac',
    'Pharmacy',
    'Reception',
    'Waiting Area',
    'Day-care Facilities',
  ]);
  assert.match(
    FACILITIES_PAGE_CONTENT.quickNav.availabilityNote,
    /subject to operational availability/i
  );
});

test('contains 5 diagnostic facility cards split 3 on row 1 and 2 on row 2 with unique images', () => {
  const row1 = getDiagnosticFacilitiesByRow(1);
  const row2 = getDiagnosticFacilitiesByRow(2);

  assert.equal(row1.length, 3);
  assert.equal(row2.length, 2);
  assert.equal(hasUniqueDiagnosticImageKeys(), true);

  assert.deepEqual(
    [...row1, ...row2].map((c) => c.title),
    [
      'Ultrasound & Imaging Room',
      'Laboratory Investigation Area',
      'X-ray Facility',
      'ECG & Cardiac Diagnostic Facilities',
      'Pulmonary Function Testing',
    ]
  );
});

test('clearly distinguishes planned, unavailable, and operational facilities without false availability claims', () => {
  assert.equal(getFacilityStatusLabel('operational'), 'Operational');
  assert.match(getFacilityStatusLabel('planned'), /planned/i);
  assert.match(getFacilityStatusLabel('unavailable'), /unavailable/i);

  assert.equal(FACILITIES_PAGE_CONTENT.daycareSection.status, 'planned');
  assert.match(FACILITIES_PAGE_CONTENT.daycareSection.description, /plans to provide/i);
  assert.match(
    FACILITIES_PAGE_CONTENT.daycareSection.infoNotice,
    /operational availability and applicable approvals/i
  );
});

test('includes exact counts for consultation highlights, comfort cards, safety standards, and journey steps', () => {
  assert.equal(FACILITIES_PAGE_CONTENT.experienceSection.highlights.length, 3);
  assert.equal(FACILITIES_PAGE_CONTENT.comfortSection.cards.length, 4);
  assert.equal(FACILITIES_PAGE_CONTENT.safetySection.standards.length, 5);
  assert.equal(FACILITIES_PAGE_CONTENT.journeySection.steps.length, 5);
});

test('does not contain fake accreditations, certifications, or invented phone numbers', () => {
  const serialized = JSON.stringify(FACILITIES_PAGE_CONTENT);
  assert.doesNotMatch(serialized, /\b(NABH|NABL|JCI|ISO\s*9001|ISO\s*15189)\b/i);
  assert.doesNotMatch(serialized, /\+91[\s-]?\d{5}/);
});
