import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONTACT_LOCALE_CONTENT,
  UPCHAR_OFFICIAL_ADDRESS,
  buildGoogleMapsEmbedUrl,
  buildWhatsappHref,
  contactConfig,
  getContactContentByLang,
  normalizeDialableNumber,
} from './contactConfig';

test('preserves exact official clinic address and prevents fabricated phone numbers or sample hours', () => {
  assert.equal(
    contactConfig.address,
    'Shop No. 1, 2 & 3, Ground Floor, Shri Sai Krupa Residency, Mhasrul–Peth Link Road, Mhasrul, Nashik – 422003, Maharashtra, India.'
  );
  assert.equal(contactConfig.address, UPCHAR_OFFICIAL_ADDRESS);
  assert.equal(contactConfig.phone, null);
  assert.equal(contactConfig.whatsapp, null);
  assert.equal(contactConfig.workingHours, 'To be announced');
  assert.match(contactConfig.mapsUrl, /google\.com\/maps/i);
});

test('builds valid Maps Embed API place URL with India region and without unsupported parameters', () => {
  const url = buildGoogleMapsEmbedUrl({
    apiKey: 'TEST_KEY_123',
    language: 'en',
  });
  assert.ok(url);
  assert.match(url, /^https:\/\/www\.google\.com\/maps\/embed\/v1\/place\?/);
  assert.match(url, /key=TEST_KEY_123/);
  assert.match(url, /region=IN/);
  assert.match(url, /maptype=roadmap/);
  assert.match(url, /Mhasrul/i);
  assert.doesNotMatch(url, /solution_id=/);
  assert.doesNotMatch(url, /gmp_git_agentskills_v1/);

  // Returns null cleanly when no API key and no custom embed URL is provided
  assert.equal(buildGoogleMapsEmbedUrl({ apiKey: null }), null);
});

test('normalizes phone and WhatsApp links safely when configured', () => {
  assert.equal(normalizeDialableNumber(null), null);
  assert.equal(normalizeDialableNumber('+91 98765 43210'), '+919876543210');
  assert.equal(buildWhatsappHref(null), null);
  assert.equal(buildWhatsappHref('9876543210'), 'https://wa.me/919876543210');
  assert.equal(buildWhatsappHref('+91 98765 43210'), 'https://wa.me/919876543210');
});

test('provides complete multilingual Contact Us content for EN, MR, and HI with exact success message and 4 benefits', () => {
  for (const lang of ['en', 'mr', 'hi'] as const) {
    const content = getContactContentByLang(lang);
    assert.ok(content.hero.headingLine1.length > 0);
    assert.ok(content.hero.headingLine2.length > 0);
    assert.equal(content.benefits.items.length, 4);
    assert.equal(
      content.form.successMessage,
      'Thank you for contacting UPCHAR PLUS. Your enquiry has been submitted successfully. Our team will get back to you shortly.'
    );
  }
  assert.equal(Object.keys(CONTACT_LOCALE_CONTENT).length, 3);
});
