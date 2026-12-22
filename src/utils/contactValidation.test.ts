import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ENQUIRY_TOPICS,
  createEnquiryFingerprint,
  isValidEmailAddress,
  validateContactEnquiryInput,
} from './contactValidation';

test('defines all 12 official Contact Us enquiry topics', () => {
  assert.equal(ENQUIRY_TOPICS.length, 12);
  assert.deepEqual([...ENQUIRY_TOPICS], [
    'General Consultation',
    'Ultrasonography (USG)',
    'Laboratory Investigations',
    'X-ray',
    'ECG / 2D Echocardiography',
    'Pulmonary Function Test (PFT)',
    'Pharmacy',
    'Day-care Facilities',
    'Health Check-up Packages',
    'Appointment Enquiry',
    'General Information',
    'Other',
  ]);
});

test('validates email addresses strictly', () => {
  assert.equal(isValidEmailAddress('patient@example.com'), true);
  assert.equal(isValidEmailAddress('care.team+nashik@upcharplus.in'), true);
  assert.equal(isValidEmailAddress('not-an-email'), false);
  assert.equal(isValidEmailAddress('missing@domain'), false);
  assert.equal(isValidEmailAddress(''), false);
});

test('returns clear field errors for empty or invalid enquiry submissions', () => {
  const emptyResult = validateContactEnquiryInput({
    fullName: '',
    mobileNumber: '',
    email: '',
    enquiryAbout: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.fullName);
  assert.ok(emptyResult.errors.mobileNumber);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.enquiryAbout);
  assert.ok(emptyResult.errors.message);

  const invalidResult = validateContactEnquiryInput({
    fullName: 'A',
    mobileNumber: '1234567890',
    email: 'bad@email',
    enquiryAbout: 'Unknown Topic',
    message: 'Short',
  });
  assert.equal(invalidResult.isValid, false);
  assert.ok(invalidResult.errors.fullName);
  assert.ok(invalidResult.errors.mobileNumber);
  assert.ok(invalidResult.errors.email);
  assert.ok(invalidResult.errors.enquiryAbout);
  assert.ok(invalidResult.errors.message);
});

test('accepts valid enquiry, enforces optional Turnstile token, and creates stable duplicate fingerprints', () => {
  const validInput = {
    fullName: '  Aarav   Kulkarni ',
    mobileNumber: '+91 98234 56789',
    email: 'Aarav.Kulkarni@Example.com',
    enquiryAbout: 'Ultrasonography (USG)',
    message: 'I would like to enquire about ultrasonography appointment availability.',
  };

  const withoutTurnstileReq = validateContactEnquiryInput(validInput);
  assert.equal(withoutTurnstileReq.isValid, true);
  assert.equal(withoutTurnstileReq.normalized.fullName, 'Aarav Kulkarni');
  assert.equal(withoutTurnstileReq.normalized.mobileNumber, '9823456789');
  assert.equal(withoutTurnstileReq.normalized.email, 'aarav.kulkarni@example.com');

  const withTurnstileReqMissing = validateContactEnquiryInput(validInput, {
    requireTurnstile: true,
  });
  assert.equal(withTurnstileReqMissing.isValid, false);
  assert.ok(withTurnstileReqMissing.errors.turnstileToken);

  const withTurnstileReqValid = validateContactEnquiryInput(
    { ...validInput, turnstileToken: 'cf-turnstile-token-ok' },
    { requireTurnstile: true }
  );
  assert.equal(withTurnstileReqValid.isValid, true);

  const fp1 = createEnquiryFingerprint(validInput);
  const fp2 = createEnquiryFingerprint({
    ...validInput,
    fullName: 'aarav kulkarni',
    mobileNumber: '09823456789',
    email: 'aarav.kulkarni@example.com',
  });
  assert.equal(fp1, fp2);
});
