export type FacilityStatus = 'operational' | 'planned' | 'unavailable';

export type FacilityQuickIconKey =
  | 'consultation'
  | 'imaging'
  | 'laboratory'
  | 'cardiac'
  | 'pharmacy'
  | 'reception'
  | 'waiting'
  | 'daycare';

export type DiagnosticFacilityIconKey = 'ultrasound' | 'laboratory' | 'xray' | 'ecg' | 'pft';

export type ComfortCardIconKey = 'reception' | 'waiting' | 'guidance' | 'pharmacy';

export type SafetyStandardIconKey = 'infection' | 'sanitization' | 'protocols' | 'hygiene' | 'quality';

export type JourneyStepIconKey = 'book' | 'registration' | 'consultation' | 'diagnostic' | 'reports';

export interface FacilityQuickNavItem {
  id: string;
  label: string;
  targetSectionId: string;
  icon: FacilityQuickIconKey;
  hasAsterisk?: boolean;
}

export interface ConsultationHighlightItem {
  id: string;
  title: string;
  icon: 'private' | 'patient' | 'clinical';
}

export interface DiagnosticFacilityCardItem {
  id: string;
  anchorId: string;
  title: string;
  description: string;
  imageKey: 'ultrasoundRoom' | 'laboratoryArea' | 'digitalXray' | 'ecgCardiac' | 'pftArea';
  imageAlt: string;
  icon: DiagnosticFacilityIconKey;
  row: 1 | 2;
  /**
   * Publication status flag: switch to 'operational' only once the facility is
   * active and appropriately approved.
   */
  status: FacilityStatus;
  serviceValue: string;
}

export interface ComfortFeatureCardItem {
  id: string;
  anchorId: string;
  title: string;
  icon: ComfortCardIconKey;
  status: FacilityStatus;
}

export interface SafetyStandardItem {
  id: string;
  title: string;
  icon: SafetyStandardIconKey;
}

export interface PatientJourneyStepItem {
  stepNumber: string;
  id: string;
  title: string;
  description: string;
  icon: JourneyStepIconKey;
}

export const FACILITIES_PAGE_CONTENT = {
  breadcrumb: {
    homeLabel: 'Home',
    currentLabel: 'Our Facilities',
  },
  hero: {
    eyebrow: 'OUR FACILITIES',
    headingLine1: 'Modern Facilities.',
    headingLine2: 'Thoughtfully Designed Care.',
    description:
      'A comfortable, organized healthcare environment designed to support medical consultation, diagnostic investigations and patient care.',
    primaryCta: 'Book an Appointment',
    secondaryCta: 'Explore Our Centre',
    imageAlt:
      'Bright modern clinic reception desk and sunlit patient waiting lounge with indoor plants',
  },
  quickNav: {
    ariaLabel: 'Facilities quick navigation',
    availabilityNote: '*Some facilities and services are subject to operational availability.',
    items: [
      {
        id: 'consultation-rooms',
        label: 'Consultation Rooms',
        targetSectionId: 'consultation-rooms',
        icon: 'consultation',
      },
      {
        id: 'diagnostic-imaging',
        label: 'Diagnostic Imaging',
        targetSectionId: 'diagnostic-facilities',
        icon: 'imaging',
      },
      {
        id: 'laboratory',
        label: 'Laboratory',
        targetSectionId: 'laboratory-area',
        icon: 'laboratory',
      },
      {
        id: 'ecg-cardiac',
        label: 'ECG & Cardiac',
        targetSectionId: 'ecg-cardiac',
        icon: 'cardiac',
      },
      {
        id: 'pharmacy',
        label: 'Pharmacy',
        targetSectionId: 'patient-comfort',
        icon: 'pharmacy',
      },
      {
        id: 'reception',
        label: 'Reception',
        targetSectionId: 'patient-comfort',
        icon: 'reception',
      },
      {
        id: 'waiting-area',
        label: 'Waiting Area',
        targetSectionId: 'patient-comfort',
        icon: 'waiting',
      },
      {
        id: 'day-care-facilities',
        label: 'Day-care Facilities',
        targetSectionId: 'day-care-facilities',
        icon: 'daycare',
        hasAsterisk: true,
      },
    ] as FacilityQuickNavItem[],
  },
  experienceSection: {
    eyebrow: 'THE UPCHAR PLUS EXPERIENCE',
    headingPrefix: 'Designed Around Your ',
    headingHighlight: 'Healthcare Journey',
    description:
      'From patient registration to consultation and diagnostic investigations, our centre is planned to provide an organized and comfortable experience for patients and families.',
    subEyebrow: 'PERSONALIZED MEDICAL CARE',
    subHeadingLine1: 'Dedicated Medical',
    subHeadingLine2: 'Consultation Rooms',
    subDescription:
      'Private, organized spaces designed to support medical consultations, treatment discussions and clinical assessments.',
    imageAlt:
      'Clean, well-lit private medical consultation room with examination couch, physician desk and stethoscope',
    highlights: [
      {
        id: 'private-consultation',
        title: 'Private Consultation Space',
        icon: 'private',
      },
      {
        id: 'patient-focused',
        title: 'Patient-focused Environment',
        icon: 'patient',
      },
      {
        id: 'clinical-assessment',
        title: 'Organized Clinical Assessment',
        icon: 'clinical',
      },
    ] as ConsultationHighlightItem[],
  },
  diagnosticFacilitiesSection: {
    headingPrefix: 'Diagnostic Facilities ',
    headingHighlight: 'Under One Roof',
    description:
      'Dedicated spaces for diagnostic investigations, supported by appropriate equipment and an organized patient experience.',
    statusFootnote:
      'Facility availability is confirmed prior to scheduling. Regulated diagnostic services operate strictly subject to applicable approvals.',
    cards: [
      {
        id: 'ultrasound-imaging',
        anchorId: 'diagnostic-imaging',
        title: 'Ultrasound & Imaging Room',
        description:
          'A dedicated space for ultrasound examinations and other applicable imaging investigations.',
        imageKey: 'ultrasoundRoom',
        imageAlt:
          'Dedicated ultrasonography examination room with modern ultrasound imaging system and examination bed',
        icon: 'ultrasound',
        row: 1,
        status: 'planned',
        serviceValue: 'Ultrasonography (USG)',
      },
      {
        id: 'laboratory-investigation',
        anchorId: 'laboratory-area',
        title: 'Laboratory Investigation Area',
        description: 'A clean and organized laboratory setup for diagnostic investigations.',
        imageKey: 'laboratoryArea',
        imageAlt:
          'Clean pathology laboratory worktop with labeled sample tubes, microscope and diagnostic equipment',
        icon: 'laboratory',
        row: 1,
        status: 'planned',
        serviceValue: 'Laboratory Services',
      },
      {
        id: 'digital-xray-facility',
        anchorId: 'digital-xray-facility',
        title: 'X-ray Facility',
        description:
          'X-ray imaging services for various medical and orthopedic investigations.',
        imageKey: 'digitalXray',
        imageAlt:
          'Modern X-ray radiography suite with imaging detector and clean clinical floor',
        icon: 'xray',
        row: 1,
        status: 'planned',
        serviceValue: 'X-ray',
      },
      {
        id: 'ecg-cardiac-facilities',
        anchorId: 'ecg-cardiac',
        title: 'ECG & Cardiac Diagnostic Facilities',
        description:
          'Dedicated diagnostic facilities for ECG and applicable cardiac assessment services.',
        imageKey: 'ecgCardiac',
        imageAlt:
          'Electrocardiography monitor displaying live heart rhythm waveforms alongside ECG electrode leads',
        icon: 'ecg',
        row: 2,
        status: 'planned',
        serviceValue: 'ECG & 2D Echo',
      },
      {
        id: 'pulmonary-function-testing',
        anchorId: 'pft-facility',
        title: 'Pulmonary Function Testing',
        description: 'A dedicated setup for respiratory function evaluation.',
        imageKey: 'pftArea',
        imageAlt:
          'Clinical spirometry device and respiratory flow-volume diagnostic display in a testing suite',
        icon: 'pft',
        row: 2,
        status: 'planned',
        serviceValue: 'Pulmonary Function Test (PFT)',
      },
    ] as DiagnosticFacilityCardItem[],
  },
  comfortSection: {
    eyebrow: 'PATIENT COMFORT & CONVENIENCE',
    headingLine1: 'Comfort, Guidance &',
    headingLine2: 'Convenience',
    description:
      'We aim to make every visit organized and comfortable, with patient registration, reception assistance and convenient access to selected healthcare services.',
    images: {
      waitingAreaAlt:
        'Calm, naturally lit patient waiting lounge and clinic corridor with comfortable seating and indoor plants',
      receptionAlt:
        'Modern warm wooden clinic reception and patient registration desk in a sunlit lobby',
      pharmacyAlt:
        'Organized in-house pharmacy interior with illuminated shelves and patient counter',
    },
    cards: [
      {
        id: 'reception-registration',
        anchorId: 'reception-desk',
        title: 'Reception & Patient Registration',
        icon: 'reception',
        status: 'planned',
      },
      {
        id: 'comfortable-waiting',
        anchorId: 'waiting-area',
        title: 'Comfortable Waiting Area',
        icon: 'waiting',
        status: 'planned',
      },
      {
        id: 'patient-guidance',
        anchorId: 'patient-guidance',
        title: 'Patient Guidance & Appointment Assistance',
        icon: 'guidance',
        status: 'planned',
      },
      {
        id: 'pharmacy-facility',
        anchorId: 'pharmacy-facility',
        title: 'Pharmacy Facility',
        icon: 'pharmacy',
        status: 'planned',
      },
    ] as ComfortFeatureCardItem[],
  },
  daycareSection: {
    eyebrow: 'ADDITIONAL CARE',
    heading: 'Day-care Facilities',
    status: 'planned' as FacilityStatus,
    description:
      'Upchar PLUS plans to provide day-care healthcare facilities for patients requiring appropriate medical observation, assistance and short-duration treatment, subject to clinical suitability, staffing and applicable approvals.',
    infoNotice: 'Availability and services are subject to operational availability and applicable approvals.',
    imageAlt:
      'Clean, bright day-care observation patient room with modern adjustable bed and soft natural window light',
  },
  safetySection: {
    headingPrefix: 'Safety, Hygiene & ',
    headingHighlight: 'Quality Standards',
    description:
      'We aim to maintain a clean, organized and patient-friendly healthcare environment.',
    standards: [
      {
        id: 'infection-control',
        title: 'Infection Control Practices',
        icon: 'infection',
      },
      {
        id: 'regular-sanitization',
        title: 'Regular Sanitization',
        icon: 'sanitization',
      },
      {
        id: 'standard-safety-protocols',
        title: 'Standard Safety Protocols',
        icon: 'protocols',
      },
      {
        id: 'clean-hygienic-spaces',
        title: 'Clean & Hygienic Spaces',
        icon: 'hygiene',
      },
      {
        id: 'quality-service-standards',
        title: 'Quality Service Standards',
        icon: 'quality',
      },
    ] as SafetyStandardItem[],
  },
  journeySection: {
    headingPrefix: 'A Thoughtful Experience at ',
    headingHighlight: 'Every Step',
    steps: [
      {
        stepNumber: '01',
        id: 'step-book-appointment',
        title: 'Book Appointment',
        description: 'Choose your required service and request an appointment.',
        icon: 'book',
      },
      {
        stepNumber: '02',
        id: 'step-registration-guidance',
        title: 'Registration & Guidance',
        description: 'Complete registration with support from our team.',
        icon: 'registration',
      },
      {
        stepNumber: '03',
        id: 'step-consultation',
        title: 'Consultation (If Required)',
        description: 'Consult with our medical team for evaluation and advice.',
        icon: 'consultation',
      },
      {
        stepNumber: '04',
        id: 'step-diagnostic-investigation',
        title: 'Diagnostic Investigation',
        description: 'Undergo the recommended tests in our diagnostic facilities.',
        icon: 'diagnostic',
      },
      {
        stepNumber: '05',
        id: 'step-reports-next-steps',
        title: 'Reports & Next Steps',
        description: 'Receive your reports and further guidance as advised.',
        icon: 'reports',
      },
    ] as PatientJourneyStepItem[],
  },
  ctaSection: {
    headingPrefix: 'Your Health. ',
    headingHighlight: 'Our Priority.',
    description:
      'Connect with our team for appointment assistance and information about available facilities.',
    primaryCta: 'Book an Appointment',
    secondaryCta: 'Contact Us',
  },
} as const;

export function getFacilityStatusLabel(status: FacilityStatus): string {
  switch (status) {
    case 'operational':
      return 'Operational';
    case 'planned':
      return 'Planned · Subject to availability';
    case 'unavailable':
      return 'Currently unavailable';
  }
}

export function getDiagnosticFacilitiesByRow(row: 1 | 2): DiagnosticFacilityCardItem[] {
  return FACILITIES_PAGE_CONTENT.diagnosticFacilitiesSection.cards.filter(
    (card) => card.row === row
  );
}

export function hasUniqueDiagnosticImageKeys(): boolean {
  const keys = FACILITIES_PAGE_CONTENT.diagnosticFacilitiesSection.cards.map((c) => c.imageKey);
  return new Set(keys).size === keys.length;
}
