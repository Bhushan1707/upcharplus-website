import test from 'node:test';
import assert from 'node:assert/strict';
import {
  FAQ_PAGE_CONTENT_BY_LANG,
  UPCHAR_GOOGLE_MAPS_URL,
  getFaqCategoryById,
  getFaqContentByLang,
  getTotalFaqCount,
  toggleAccordionItem,
  type FaqCategoryId,
  type FaqLanguage,
} from './faqData';

test('contains all 6 official FAQ categories and 35 complete Q&As in English, Marathi, and Hindi', () => {
  const expectedOrder: FaqCategoryId[] = [
    'general-information',
    'appointments-visits',
    'diagnostic-services',
    'health-checkup-packages',
    'facilities-amenities',
    'reports-follow-up',
  ];
  const expectedCounts = [6, 6, 6, 6, 5, 6];

  for (const lang of ['en', 'mr', 'hi'] as FaqLanguage[]) {
    const content = getFaqContentByLang(lang);
    assert.deepEqual(
      content.categories.map((cat) => cat.id),
      expectedOrder,
      `Category order mismatch for ${lang}`
    );
    assert.deepEqual(
      content.categories.map((cat) => cat.questions.length),
      expectedCounts,
      `Question count mismatch for ${lang}`
    );
    assert.equal(getTotalFaqCount(lang), 35, `Expected 35 FAQs in ${lang}`);

    const seenIds = new Set<string>();
    for (const cat of content.categories) {
      for (const q of cat.questions) {
        assert.ok(q.question.trim().length > 8, `Empty question in ${lang}/${cat.id}`);
        assert.ok(q.answerParagraphs.length > 0, `Empty answer in ${lang}/${cat.id}`);
        assert.equal(seenIds.has(q.id), false, `Duplicate FAQ id ${q.id} in ${lang}`);
        seenIds.add(q.id);
      }
    }

    assert.equal(content.trustSection.items.length, 4);
  }
});

test('includes verified Mhasrul Nashik Google Maps link on location FAQ across all languages', () => {
  for (const lang of ['en', 'mr', 'hi'] as FaqLanguage[]) {
    const general = getFaqCategoryById(lang, 'general-information');
    const locationFaq = general.questions.find((q) => q.id === 'gen-where-located');
    assert.ok(locationFaq, `Location FAQ missing in ${lang}`);
    assert.ok(locationFaq.mapLink, `Google Maps link missing in ${lang}`);
    assert.equal(locationFaq.mapLink.url, UPCHAR_GOOGLE_MAPS_URL);
  }
});

test('enforces strict publication and medical safety rules across FAQ copy', () => {
  const en = FAQ_PAGE_CONTENT_BY_LANG.en;
  const serialized = JSON.stringify(en);

  // Never invent prices, phone numbers, or fake working timings
  assert.doesNotMatch(serialized, /₹|\bRs\.|\bINR\b|98[0-9]{8}|\+91\s*[0-9]{5}/i);
  assert.doesNotMatch(serialized, /\b9:00\s*AM|\b8:00\s*PM|same-day report|within 24 hours/i);

  // Explicit safety confirmations
  const workingHours = getFaqCategoryById('en', 'general-information').questions.find(
    (q) => q.id === 'gen-working-hours'
  );
  assert.match(workingHours?.answerParagraphs.join(' ') ?? '', /announced soon/i);

  const apptConfirm = getFaqCategoryById('en', 'appointments-visits').questions.find(
    (q) => q.id === 'appt-confirmation'
  );
  assert.match(
    apptConfirm?.answerParagraphs.join(' ') ?? '',
    /does not automatically confirm/i
  );

  const onlineReports = getFaqCategoryById('en', 'reports-follow-up').questions.find(
    (q) => q.id === 'rep-online-access'
  );
  assert.match(
    onlineReports?.answerParagraphs.join(' ') ?? '',
    /proposed future digital feature/i
  );
});

test('toggleAccordionItem supports strict one-open-at-a-time behavior', () => {
  assert.equal(toggleAccordionItem(null, 'q1'), 'q1');
  assert.equal(toggleAccordionItem('q1', 'q2'), 'q2');
  assert.equal(toggleAccordionItem('q2', 'q2'), null);
});
