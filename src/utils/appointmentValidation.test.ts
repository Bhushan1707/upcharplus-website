import test from 'node:test';
import assert from 'node:assert/strict';
import { getAppointmentDoctors } from '../config/appointmentConfig';
import {
  createSubmissionFingerprint,
  getAppointmentDepartmentForService,
  getTodayIsoDate,
  isPastDate,
  isValidIndianMobile,
  normalizeIndianPhone,
  validateAppointmentInput,
} from './appointmentValidation';

test('normalizes Indian phone numbers with +91 or leading 0', () => {
  assert.equal(normalizeIndianPhone('+91 98765-43210'), '9876543210');
  assert.equal(normalizeIndianPhone('09876543210'), '9876543210');
  assert.equal(normalizeIndianPhone('9876543210'), '9876543210');
});

test('validates Indian mobile numbers strictly', () => {
  assert.equal(isValidIndianMobile('9876543210'), true);
  assert.equal(isValidIndianMobile('+91 70123 45678'), true);
  assert.equal(isValidIndianMobile('5123456789'), false);
  assert.equal(isValidIndianMobile('12345'), false);
  assert.equal(isValidIndianMobile('abcdefghij'), false);
});

test('accepts appointment details entered in Devanagari', () => {
  const result = validateAppointmentInput({
    fullName: ' मुक्ता  देशमुख ',
    age: '३५',
    phoneNumber: '+९१ ७०००००००००',
    service: 'X-ray',
    preferredDate: '2026-12-15',
    appointmentType: 'new-patient',
    department: 'investigation',
    doctorId: 'sapana-malgave',
  }, new Date(2026, 11, 12));

  assert.equal(result.isValid, true);
  assert.equal(result.normalized.fullName, 'मुक्ता देशमुख');
  assert.equal(result.normalized.age, 35);
  assert.equal(result.normalized.phoneNumber, '7000000000');
  assert.equal(result.normalized.service, 'X-ray');
});

test('normalizes legacy X-ray bookings and preserves duplicate detection', () => {
  const now = new Date(2026, 11, 12);
  const booking = {
    fullName: 'Test Patient',
    age: '48',
    phoneNumber: '9876543210',
    preferredDate: '2026-12-15',
    service: 'Digital X-ray',
  };
  const result = validateAppointmentInput(booking, now);

  assert.equal(result.isValid, true);
  assert.equal(result.normalized.service, 'X-ray');
  assert.equal(createSubmissionFingerprint(booking), createSubmissionFingerprint(result.normalized));
});

test('prevents past dates while allowing today and future dates', () => {
  const fixedNow = new Date(2026, 11, 12, 10, 0, 0);
  assert.equal(getTodayIsoDate(fixedNow), '2026-12-12');
  assert.equal(isPastDate('2026-12-11', fixedNow), true);
  assert.equal(isPastDate('2026-12-12', fixedNow), false);
  assert.equal(isPastDate('2026-12-20', fixedNow), false);
});

test('returns detailed errors for empty submission', () => {
  const fixedNow = new Date(2026, 11, 12, 10, 0, 0);
  const res = validateAppointmentInput(
    {
      fullName: '',
      age: '',
      phoneNumber: '',
      service: '',
      preferredDate: '',
    },
    fixedNow
  );
  assert.equal(res.isValid, false);
  assert.ok(res.errors.fullName);
  assert.ok(res.errors.age);
  assert.ok(res.errors.phoneNumber);
  assert.ok(res.errors.service);
  assert.ok(res.errors.preferredDate);
});

test('accepts valid appointment request and produces stable duplicate fingerprint', () => {
  const fixedNow = new Date(2026, 11, 12, 10, 0, 0);
  const res = validateAppointmentInput(
    {
      fullName: '  Aarav   Kulkarni ',
      age: 22,
      phoneNumber: '+91 98230 11223',
      service: 'Ultrasonography (USG)',
      preferredDate: '2026-12-15',
    },
    fixedNow
  );

  assert.equal(res.isValid, true);
  assert.deepEqual(res.errors, {});
  assert.equal(res.normalized.fullName, 'Aarav Kulkarni');
  assert.equal(res.normalized.phoneNumber, '9823011223');

  const fpA = createSubmissionFingerprint({
    fullName: 'Aarav Kulkarni',
    phoneNumber: '9823011223',
    service: 'Ultrasonography (USG)',
    preferredDate: '2026-12-15',
  });
  const fpB = createSubmissionFingerprint({
    fullName: ' aarav kulkarni ',
    phoneNumber: '+91 98230-11223',
    service: 'Ultrasonography (USG)',
    preferredDate: '2026-12-15',
  });
  assert.equal(fpA, fpB);
});

test('preserves appointment type, department, and doctor for consultation and investigation requests', () => {
  const now = new Date(2026, 11, 12);
  const consultation = validateAppointmentInput({
    fullName: 'Test Patient',
    age: 52,
    phoneNumber: '9876543210',
    preferredDate: '2026-12-15',
    appointmentType: 'new-patient',
    department: 'consultation',
    doctorId: 'vinit-malgave',
    service: '',
  }, now);

  assert.deepEqual(consultation.errors, {});
  assert.equal(consultation.normalized.service, 'Consultation');
  assert.equal(consultation.normalized.appointmentType, 'new-patient');
  assert.equal(consultation.normalized.department, 'consultation');
  assert.equal(consultation.normalized.doctorId, 'vinit-malgave');

  const investigation = validateAppointmentInput({
    ...consultation.normalized,
    appointmentType: 'follow-up',
    department: 'investigation',
    doctorId: 'sapana-malgave',
    service: 'X-ray',
  }, now);

  assert.deepEqual(investigation.errors, {});
  assert.equal(investigation.normalized.service, 'X-ray');
  assert.equal(investigation.normalized.appointmentType, 'follow-up');
  assert.equal(investigation.normalized.department, 'investigation');
  assert.equal(investigation.normalized.doctorId, 'sapana-malgave');
  assert.equal(getAppointmentDepartmentForService('X-ray'), 'investigation');
  assert.equal(getAppointmentDepartmentForService('General Medicine'), 'consultation');
  assert.notEqual(
    createSubmissionFingerprint(consultation.normalized),
    createSubmissionFingerprint({ ...consultation.normalized, doctorId: 'lalit-mahale' })
  );
});

test('requires a supported appointment type and a doctor from the selected department', () => {
  assert.deepEqual(getAppointmentDoctors('investigation').map((doctor) => doctor.value), ['sapana-malgave']);
  assert.deepEqual(getAppointmentDoctors('consultation').map((doctor) => doctor.value), [
    'vinit-malgave', 'lalit-mahale', 'gayatri',
  ]);

  const invalid = validateAppointmentInput({
    fullName: 'Test Patient',
    age: 32,
    phoneNumber: '9876543210',
    preferredDate: '2026-12-15',
    appointmentType: '',
    department: 'consultation',
    doctorId: 'sapana-malgave',
    service: 'X-ray',
  }, new Date(2026, 11, 12));

  assert.equal(invalid.isValid, false);
  assert.ok(invalid.errors.appointmentType);
  assert.ok(invalid.errors.doctorId);
  assert.ok(invalid.errors.service);
});

test('requires a whole age in years and accepts zero for infants', () => {
  const now = new Date(2026, 11, 12);
  const booking = {
    fullName: 'Test Patient',
    phoneNumber: '9876543210',
    service: 'General Medicine',
    preferredDate: '2026-12-15',
  };

  for (const age of [0, '०', 130]) {
    const result = validateAppointmentInput({ ...booking, age }, now);
    assert.equal(result.isValid, true);
    assert.equal(result.normalized.age, age === 130 ? 130 : 0);
    assert.equal(createSubmissionFingerprint(result.normalized), createSubmissionFingerprint(booking));
  }

  for (const age of ['', '-1', '1.5', '5e1', '131', '1990-01-01']) {
    const result = validateAppointmentInput({ ...booking, age }, now);
    assert.equal(result.isValid, false, age);
    assert.ok(result.errors.age);
  }
});
