import {
  APPOINTMENT_DEPARTMENTS,
  APPOINTMENT_TYPES,
  getAppointmentDoctors,
  type AppointmentDepartment,
} from '../config/appointmentConfig.ts';

export interface AppointmentInput {
  fullName: string;
  age: string | number;
  phoneNumber: string;
  service: string;
  preferredDate: string;
  appointmentType?: string;
  department?: string;
  doctorId?: string;
}

export type NormalizedAppointmentInput = Omit<AppointmentInput, 'age'> & { age: number };

export interface AppointmentValidationErrors {
  fullName?: string;
  age?: string;
  phoneNumber?: string;
  service?: string;
  preferredDate?: string;
  appointmentType?: string;
  department?: string;
  doctorId?: string;
}

export interface AppointmentValidationResult {
  isValid: boolean;
  errors: AppointmentValidationErrors;
  normalized: NormalizedAppointmentInput;
}

export const ALLOWED_SERVICES = [
  'General Medicine',
  'Specialist Consultation',
  'Ultrasonography (USG)',
  'X-ray',
  'Pathology & Lab Tests',
  'Laboratory Services',
  'ECG & 2D Echo',
  'ECG (Electrocardiography)',
  '2D Echocardiography',
  'PFT (Lung Test)',
  'Pulmonary Function Test (PFT)',
  'Pharmacy',
  'Day-care Facilities',
  'Basic Health Check-up',
  'Comprehensive Health Check-up',
  'Diabetes Health Check-up',
  'Cardiac Risk Assessment',
  'Senior Citizen Health Check-up',
  "Women's Health Check-up",
] as const;

const INVESTIGATION_SERVICES = new Set<string>([
  'Ultrasonography (USG)',
  'X-ray',
  'Pathology & Lab Tests',
  'Laboratory Services',
  'ECG & 2D Echo',
  'ECG (Electrocardiography)',
  '2D Echocardiography',
  'PFT (Lung Test)',
  'Pulmonary Function Test (PFT)',
]);

export function normalizeXrayLabel(value: string): string {
  const label = value.trim();
  return /^(?:digital\s+)?x[\s-]ray$/i.test(label) ? 'X-ray' : label;
}

export function getAppointmentDepartmentForService(value: string): AppointmentDepartment | '' {
  const service = normalizeXrayLabel(value);
  if (!ALLOWED_SERVICES.some((label) => label === service)) return '';
  return INVESTIGATION_SERVICES.has(service) ? 'investigation' : 'consultation';
}

function normalizeDevanagariDigits(value: string): string {
  return value.replace(/[०-९]/g, (digit) => String(digit.charCodeAt(0) - 0x0966));
}

export function normalizeIndianPhone(raw: string): string {
  const digitsOnly = normalizeDevanagariDigits(raw).replace(/\D/g, '');
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    return digitsOnly.slice(2);
  }
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    return digitsOnly.slice(1);
  }
  return digitsOnly;
}

export function isValidIndianMobile(raw: string): boolean {
  const normalized = normalizeIndianPhone(raw);
  return /^[6-9]\d{9}$/.test(normalized);
}

export function getTodayIsoDate(now: Date = new Date()): string {
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isPastDate(isoDate: string, now: Date = new Date()): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(isoDate)) {
    return true;
  }
  const todayIso = getTodayIsoDate(now);
  return isoDate < todayIso;
}

export function validateAppointmentInput(
  input: AppointmentInput,
  now: Date = new Date()
): AppointmentValidationResult {
  const errors: AppointmentValidationErrors = {};
  const trimmedName = input.fullName.normalize('NFC').trim().replace(/\s+/g, ' ');
  const enteredAge = normalizeDevanagariDigits(String(input.age ?? '')).trim();
  const age = /^\d{1,3}$/.test(enteredAge) ? Number(enteredAge) : Number.NaN;
  const normalizedPhone = normalizeIndianPhone(input.phoneNumber.trim());
  const trimmedService = normalizeXrayLabel(input.service);
  const trimmedDate = input.preferredDate.trim();
  const usesDepartment = [input.appointmentType, input.department, input.doctorId].some(
    (value) => value !== undefined
  );
  const appointmentType = input.appointmentType?.trim() ?? '';
  const department = input.department?.trim() ?? '';
  const doctorId = input.doctorId?.trim() ?? '';
  const selectedDepartment = APPOINTMENT_DEPARTMENTS.find((option) => option.value === department);
  const serviceDepartment = getAppointmentDepartmentForService(trimmedService);

  if (!trimmedName) {
    errors.fullName = 'Please enter your full name.';
  } else if (trimmedName.length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  } else if (!/^[\p{L}\p{M}.\s'’-]{2,80}$/u.test(trimmedName)) {
    errors.fullName = 'Please enter a valid full name.';
  }

  if (!enteredAge) {
    errors.age = 'Please enter the patient’s age.';
  } else if (!Number.isInteger(age) || age > 130) {
    errors.age = 'Enter an age from 0 to 130 in whole years.';
  }

  if (!input.phoneNumber.trim()) {
    errors.phoneNumber = 'Please enter your mobile number.';
  } else if (!isValidIndianMobile(input.phoneNumber)) {
    errors.phoneNumber = 'Enter a valid 10-digit Indian mobile number.';
  }

  if (usesDepartment) {
    if (!APPOINTMENT_TYPES.some((option) => option.value === appointmentType)) {
      errors.appointmentType = 'Please select an appointment type.';
    }
    if (!selectedDepartment) {
      errors.department = 'Please select a department.';
    } else if (!getAppointmentDoctors(department).some((doctor) => doctor.value === doctorId)) {
      errors.doctorId = 'Please select a doctor for this department.';
    }

    if (trimmedService && trimmedService !== selectedDepartment?.label) {
      if (!serviceDepartment) {
        errors.service = 'Please choose an approved clinic service.';
      } else if (selectedDepartment && serviceDepartment !== department) {
        errors.service = 'The selected service must match the department.';
      }
    }
  } else if (!trimmedService) {
    errors.service = 'Please select a service.';
  } else if (!serviceDepartment) {
    errors.service = 'Please choose an approved clinic service.';
  }

  if (!trimmedDate) {
    errors.preferredDate = 'Please choose a preferred date.';
  } else if (!/^\d{4}-\d{2}-\d{2}$/.test(trimmedDate)) {
    errors.preferredDate = 'Please select a valid date.';
  } else if (isPastDate(trimmedDate, now)) {
    errors.preferredDate = 'Please select today or a future date.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
    normalized: {
      fullName: trimmedName,
      age,
      phoneNumber: normalizedPhone,
      service: trimmedService || selectedDepartment?.label || '',
      preferredDate: trimmedDate,
      ...(usesDepartment ? { appointmentType, department, doctorId } : {}),
    },
  };
}

export function createSubmissionFingerprint(input: Omit<AppointmentInput, 'age'>): string {
  const normalizedPhone = normalizeIndianPhone(input.phoneNumber);
  const fields = [
    input.fullName.normalize('NFC').trim().toLowerCase(),
    normalizedPhone,
    normalizeXrayLabel(input.service).toLowerCase(),
    input.preferredDate.trim(),
  ];
  if (input.appointmentType || input.department || input.doctorId) {
    fields.push(input.appointmentType?.trim() ?? '', input.department?.trim() ?? '', input.doctorId?.trim() ?? '');
  }
  return fields.join('|');
}
