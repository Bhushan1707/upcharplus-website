import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PATIENT_INFO_CONTENT_BY_LANG,
  UNAPPROVED_CATEGORY_FALLBACK_EN,
  getPatientInfoContent,
} from '../config/patientInformationData';
import {
  buildPrintableInvestigationSummary,
  getCategoryPreparationLines,
  getChecklistProgress,
  getInvestigationById,
  getVisibleInvestigations,
  resolvePatientContactActions,
  toggleChecklistItem,
} from './patientInfoUtils';

test('Patient Information defines all 6 required investigations in exact order with distinct images', () => {
  const en = getPatientInfoContent('en');
  const visible = getVisibleInvestigations(en.investigationsSection.items);

  assert.deepEqual(
    visible.map((item) => item.id),
    ['blood-tests', 'ultrasonography', 'digital-x-ray', 'ecg', 'echocardiography', 'pft']
  );

  // Every investigation tab must have a distinct image (never reusing USG photo for 2D Echo)
  const uniqueImages = new Set(visible.map((item) => item.image));
  assert.equal(uniqueImages.size, 6);
});

test('USG investigation includes all 7 examination categories with safe fallback when unapproved', () => {
  const en = getPatientInfoContent('en');
  const usg = getInvestigationById(en.investigationsSection.items, 'ultrasonography');

  assert.ok(usg);
  assert.equal(usg.categories?.length, 7);

  for (const cat of usg.categories ?? []) {
    const lines = getCategoryPreparationLines(cat, UNAPPROVED_CATEGORY_FALLBACK_EN);
    assert.deepEqual(lines, [UNAPPROVED_CATEGORY_FALLBACK_EN]);
  }

  // When an admin approves a category with specific instructions, those are returned
  const approvedLines = getCategoryPreparationLines(
    {
      id: 'approved-sample',
      title: 'Approved Exam',
      preparationInstructions: ['Approved clinician instruction'],
      isClinicallyApproved: true,
    },
    UNAPPROVED_CATEGORY_FALLBACK_EN
  );
  assert.deepEqual(approvedLines, ['Approved clinician instruction']);
});

test('Patient checklist toggles, counts progress accurately, and ignores stale IDs', () => {
  const validIds = ['a', 'b', 'c', 'd', 'e', 'f'];
  let checked: string[] = [];

  checked = toggleChecklistItem(checked, 'a');
  checked = toggleChecklistItem(checked, 'c');
  checked = toggleChecklistItem(checked, 'e');
  assert.deepEqual(checked, ['a', 'c', 'e']);

  const progress = getChecklistProgress([...checked, 'stale-id'], validIds, '{checked} of {total} items checked');
  assert.equal(progress.checkedCount, 3);
  assert.equal(progress.totalCount, 6);
  assert.equal(progress.percentage, 50);
  assert.equal(progress.label, '3 of 6 items checked');

  // Toggle off
  checked = toggleChecklistItem(checked, 'c');
  assert.deepEqual(checked, ['a', 'e']);
});

test('Printable summary isolates only the active investigation and optional selected category', () => {
  const en = getPatientInfoContent('en');
  const pft = getInvestigationById(en.investigationsSection.items, 'pft')!;
  const summary = buildPrintableInvestigationSummary({
    clinicName: 'UPCHAR PLUS',
    clinicSubtitle: en.investigationsSection.printClinicSubtitle,
    investigation: pft,
    selectedCategory: null,
    unapprovedFallback: UNAPPROVED_CATEGORY_FALLBACK_EN,
    footerNote: en.investigationsSection.printPreparedForNote,
  });

  assert.equal(summary.investigationTitle, 'Pulmonary Function Test Preparation');
  assert.equal(summary.instructions.length, 5);
  assert.match(summary.importantNote, /treating clinician/i);
  assert.equal(summary.selectedCategoryTitle, undefined);
});

test('Contact actions gracefully handle unconfigured vs configured phone and WhatsApp numbers', () => {
  const unconfigured = resolvePatientContactActions({ phone: null, whatsapp: null });
  assert.equal(unconfigured.hasPhone, false);
  assert.equal(unconfigured.hasWhatsapp, false);
  assert.equal(unconfigured.phoneHref, null);
  assert.equal(unconfigured.whatsappHref, null);

  const configured = resolvePatientContactActions({
    phone: '+91 98220 12345',
    whatsapp: '9822012345',
  });
  assert.equal(configured.hasPhone, true);
  assert.equal(configured.hasWhatsapp, true);
  assert.equal(configured.phoneHref, 'tel:+919822012345');
  assert.match(configured.whatsappHref ?? '', /^https:\/\/wa\.me\/919822012345\?text=Hello%20Upchar%20PLUS/);
});

test('Complete EN, MR, and HI translations exist for all Patient Information sections', () => {
  for (const lang of ['en', 'mr', 'hi'] as const) {
    const content = PATIENT_INFO_CONTENT_BY_LANG[lang];
    assert.equal(content.quickNav.length, 6);
    assert.equal(content.appointmentGuidance.steps.length, 4);
    assert.equal(content.investigationsSection.items.length, 6);
    assert.equal(content.checklistSection.items.length, 6);
    assert.equal(content.journeySection.steps.length, 5);
    assert.equal(content.reportsSection.items.length, 5);
    assert.equal(content.lifestyleSection.items.length, 6);
    assert.equal(content.resourcesSection.items.length, 3);
  }
});
