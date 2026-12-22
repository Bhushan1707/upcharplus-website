import { getLeadershipDirectoryMembers } from './teamData.ts';

export const APPOINTMENT_TYPES = [
  { value: 'new-patient', label: 'New Patient' },
  { value: 'follow-up', label: 'Follow-up' },
] as const;

export type AppointmentType = (typeof APPOINTMENT_TYPES)[number]['value'];

export const APPOINTMENT_DEPARTMENTS = [
  { value: 'consultation', label: 'Consultation' },
  { value: 'investigation', label: 'Investigation' },
] as const;

export type AppointmentDepartment = (typeof APPOINTMENT_DEPARTMENTS)[number]['value'];

const radiologyDoctor = 'sapana-malgave';
const doctors = getLeadershipDirectoryMembers('our-doctors').map((member) => ({
  value: member.slug,
  label: member.displayName,
}));

const consultationDoctors = doctors.filter((doctor) => doctor.value !== radiologyDoctor);
const investigationDoctors = doctors.filter((doctor) => doctor.value === radiologyDoctor);

export function getAppointmentDoctors(department: string) {
  if (department === 'consultation') return consultationDoctors;
  if (department === 'investigation') return investigationDoctors;
  return [];
}
