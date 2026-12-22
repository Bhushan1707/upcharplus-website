export type HomeServiceIconKey =
  | 'consultation'
  | 'usg'
  | 'pathology'
  | 'xray'
  | 'ecg'
  | 'echo'
  | 'pft'
  | 'pharmacy'
  | 'daycare';

export type HomeHighlightIconKey =
  | 'heartPulse'
  | 'activity'
  | 'thermometer'
  | 'scan'
  | 'baby'
  | 'shieldCheck'
  | 'testTube'
  | 'droplets'
  | 'xray'
  | 'bone'
  | 'layers'
  | 'heart'
  | 'gauge'
  | 'lungs'
  | 'wind'
  | 'pill'
  | 'clipboard'
  | 'packageCheck'
  | 'monitorCheck'
  | 'clock'
  | 'bedDouble';

export interface HomeServiceHighlight {
  label: string;
  icon: HomeHighlightIconKey;
}

export interface HomeServiceItem {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  category: string;
  icon: HomeServiceIconKey;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  description: string;
  highlights: [HomeServiceHighlight, HomeServiceHighlight, HomeServiceHighlight];
  supportingPoints: [string, string, string];
  detailsRoute: string;
  appointmentServiceId: string;
  availability: 'available' | 'subject-to-availability';
  displayOrder: number;
}

export const SERVICE_MOTION = {
  duration: {
    exit: 0.15,
    imageReveal: 0.65,
    activeIndicator: 0.38,
    heading: 0.5,
    description: 0.4,
    highlights: 0.4,
    buttons: 0.35,
    glassSweep: 0.8,
    hover: 0.25,
  },
  stagger: {
    serviceRows: 0.05,
    headingLines: 0.07,
    highlights: 0.09,
    supporting: 0.06,
  },
  easing: {
    standard: 'power3.out',
    heading: 'power4.out',
    exit: 'power2.in',
  },
} as const;

export const HOME_SERVICES_SECTION_COPY = {
  eyebrow: 'OUR SERVICES',
  headingNavy: 'Our Medical & ',
  headingGreen: 'Diagnostic Services.',
  description:
    'Comprehensive medical consultation and advanced diagnostic services under one roof.',
  bookCta: 'Book Appointment',
  viewDetailsCta: 'View Details',
  selectorAriaLabel: 'Select a medical or diagnostic service',
} as const;

export const HOME_SERVICES_LIST: HomeServiceItem[] = [
  {
    id: 'general-medicine',
    slug: 'general-medicine',
    name: 'General Medicine & Physician Consultation',
    shortName: 'General Medicine',
    category: 'Medical Consultation',
    icon: 'consultation',
    image: '/src/assets/images/clinical_consultation_desk_1797111189078.jpg',
    imageAlt: 'Physician conducting a calm medical consultation with a patient at Upchar PLUS',
    imagePosition: 'center 22%',
    description:
      'Comprehensive medical consultation for diagnosis, treatment and management of common and chronic medical conditions.',
    highlights: [
      { label: 'Diabetes & Hypertension', icon: 'heartPulse' },
      { label: 'Thyroid Disorders', icon: 'activity' },
      { label: 'Fever & General Conditions', icon: 'thermometer' },
    ],
    supportingPoints: [
      'Personalized Care',
      'Chronic Condition Management',
      'Preventive Guidance',
    ],
    detailsRoute: '/services/general-medicine',
    appointmentServiceId: 'General Medicine',
    availability: 'available',
    displayOrder: 1,
  },
  {
    id: 'ultrasonography',
    slug: 'ultrasonography',
    name: 'Ultrasonography (USG)',
    shortName: 'Ultrasonography (USG)',
    category: 'Diagnostic Imaging',
    icon: 'usg',
    image: '/src/assets/images/ultrasound_diagnostic_room_1797111188638.jpg',
    imageAlt: 'Modern ultrasonography machine and clean diagnostic imaging examination room',
    imagePosition: 'center center',
    description:
      'Non-invasive ultrasound examinations to evaluate internal organs and support clinical assessment.',
    highlights: [
      { label: 'Whole Abdomen & Pelvis', icon: 'scan' },
      { label: 'Obstetric Ultrasound', icon: 'baby' },
      { label: 'Gynecological Ultrasound', icon: 'shieldCheck' },
    ],
    supportingPoints: [
      'Non-invasive Imaging',
      'Clinical Evaluation',
      'Diagnostic Support',
    ],
    detailsRoute: '/diagnostics/ultrasonography',
    appointmentServiceId: 'Ultrasonography (USG)',
    availability: 'available',
    displayOrder: 2,
  },
  {
    id: 'laboratory-services',
    slug: 'laboratory-services',
    name: 'Laboratory Services',
    shortName: 'Laboratory Services',
    category: 'Clinical Diagnostics',
    icon: 'pathology',
    image: '/src/assets/images/service_pathology_lab_1797145655215.jpg',
    imageAlt: 'Clinical pathology laboratory with blood sample tubes and medical microscope',
    imagePosition: 'center center',
    description:
      'Laboratory investigations supporting disease detection, health monitoring and preventive healthcare.',
    highlights: [
      { label: 'Hematology & CBC', icon: 'testTube' },
      { label: 'Diabetes & Thyroid Tests', icon: 'droplets' },
      { label: 'Kidney & Liver Function', icon: 'activity' },
    ],
    supportingPoints: [
      'Routine Investigations',
      'Health Monitoring',
      'Diagnostic Support',
    ],
    detailsRoute: '/diagnostics/laboratory',
    appointmentServiceId: 'Laboratory Services',
    availability: 'available',
    displayOrder: 3,
  },
  {
    id: 'digital-xray',
    slug: 'digital-x-ray',
    name: 'X-ray',
    shortName: 'X-ray',
    category: 'Diagnostic Imaging',
    icon: 'xray',
    image: '/src/assets/images/service_digital_xray_1797147378440.jpg',
    imageAlt: 'Modern X-ray examination room at Upchar PLUS',
    imagePosition: 'center center',
    description:
      'X-ray services for the evaluation of bones, joints, chest and other clinically indicated conditions.',
    highlights: [
      { label: 'Chest X-ray', icon: 'xray' },
      { label: 'Bone & Joint X-ray', icon: 'bone' },
      { label: 'Spine & Extremities', icon: 'layers' },
    ],
    supportingPoints: [
      'X-ray Imaging',
      'Clinical Assessment',
      'Diagnostic Support',
    ],
    detailsRoute: '/diagnostics/x-ray',
    appointmentServiceId: 'X-ray',
    availability: 'available',
    displayOrder: 4,
  },
  {
    id: 'ecg',
    slug: 'ecg',
    name: 'ECG',
    shortName: 'ECG',
    category: 'Cardiac Diagnostics',
    icon: 'ecg',
    image: '/src/assets/images/services_ecg_machine_1797152013773.jpg',
    imageAlt: 'Clinical ECG electrocardiography machine in a bright cardiac diagnostic room',
    imagePosition: 'center center',
    description:
      'Electrocardiography records the electrical activity of the heart and supports the evaluation of cardiac conditions.',
    highlights: [
      { label: 'Heart Rhythm', icon: 'heartPulse' },
      { label: 'Electrical Activity', icon: 'activity' },
      { label: 'Cardiac Assessment', icon: 'heart' },
    ],
    supportingPoints: [
      'Non-invasive Recording',
      'Cardiac Evaluation',
      'Diagnostic Support',
    ],
    detailsRoute: '/diagnostics/ecg',
    appointmentServiceId: 'ECG (Electrocardiography)',
    availability: 'available',
    displayOrder: 5,
  },
  {
    id: '2d-echo',
    slug: '2d-echocardiography',
    name: '2D Echocardiography',
    shortName: '2D Echocardiography',
    category: 'Cardiac Imaging',
    icon: 'echo',
    image: '/src/assets/images/service_2d_echo_1797147382385.jpg',
    imageAlt: '2D Echocardiography cardiac ultrasound machine and color Doppler imaging screen',
    imagePosition: 'center center',
    description:
      'Cardiac ultrasound examination used to evaluate the structure and function of the heart.',
    highlights: [
      { label: 'Heart Chamber Assessment', icon: 'heart' },
      { label: 'Heart Valve Evaluation', icon: 'heartPulse' },
      { label: 'Heart Pumping Function', icon: 'gauge' },
    ],
    supportingPoints: [
      'Cardiac Ultrasound',
      'Structural Evaluation',
      'Diagnostic Support',
    ],
    detailsRoute: '/diagnostics/2d-echocardiography',
    appointmentServiceId: '2D Echocardiography',
    availability: 'available',
    displayOrder: 6,
  },
  {
    id: 'pft',
    slug: 'pft',
    name: 'Pulmonary Function Test (PFT)',
    shortName: 'PFT (Lung Test)',
    category: 'Respiratory Diagnostics',
    icon: 'pft',
    image: '/src/assets/images/service_pft_spirometry_1797147381668.jpg',
    imageAlt: 'Pulmonary Function Test spirometry equipment in a clean respiratory assessment room',
    imagePosition: 'center center',
    description:
      'Pulmonary function testing evaluates lung function and supports assessment of respiratory conditions.',
    highlights: [
      { label: 'Lung Function', icon: 'lungs' },
      { label: 'Respiratory Assessment', icon: 'wind' },
      { label: 'Clinical Monitoring', icon: 'activity' },
    ],
    supportingPoints: [
      'Non-invasive Testing',
      'Airway Evaluation',
      'Respiratory Support',
    ],
    detailsRoute: '/diagnostics/pft',
    appointmentServiceId: 'Pulmonary Function Test (PFT)',
    availability: 'available',
    displayOrder: 7,
  },
  {
    id: 'pharmacy',
    slug: 'pharmacy',
    name: 'Pharmacy',
    shortName: 'Pharmacy',
    category: 'Patient Services',
    icon: 'pharmacy',
    image: '/src/assets/images/service_modern_pharmacy_1797147383028.jpg',
    imageAlt: 'Clean and organized clinic pharmacy interior with medicine shelves and counter',
    imagePosition: 'center center',
    description:
      'Convenient access to prescribed medicines and selected healthcare products, subject to availability.',
    highlights: [
      { label: 'Prescription Dispensing', icon: 'pill' },
      { label: 'Medicine Availability', icon: 'clipboard' },
      { label: 'Patient Guidance', icon: 'packageCheck' },
    ],
    supportingPoints: [
      'Prescribed Medicines',
      'Subject to Availability',
      'Patient Support',
    ],
    detailsRoute: '/services/pharmacy',
    appointmentServiceId: 'Pharmacy',
    availability: 'subject-to-availability',
    displayOrder: 8,
  },
  {
    id: 'daycare-facilities',
    slug: 'day-care',
    name: 'Day-care Facilities',
    shortName: 'Day-care Facilities',
    category: 'Patient Care',
    icon: 'daycare',
    image: '/src/assets/images/modern_patient_care_room_1797111190535.jpg',
    imageAlt: 'Clean bright day-care medical observation and treatment room at Upchar PLUS',
    imagePosition: 'center center',
    description:
      'Short-duration medical care and observation, subject to clinical suitability and operational availability.',
    highlights: [
      { label: 'Medical Observation', icon: 'monitorCheck' },
      { label: 'Short-duration Care', icon: 'clock' },
      { label: 'Patient Support', icon: 'bedDouble' },
    ],
    supportingPoints: [
      'Clinical Suitability',
      'Operational Availability',
      'Supervised Care',
    ],
    detailsRoute: '/services/day-care',
    appointmentServiceId: 'Day-care Facilities',
    availability: 'subject-to-availability',
    displayOrder: 9,
  },
];
