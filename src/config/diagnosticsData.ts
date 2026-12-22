export type DiagnosticsLanguage = 'en' | 'mr' | 'hi';

export type DiagnosticAvailabilityStatus =
  | 'available'
  | 'planned'
  | 'pending-confirmation'
  | 'pending-approval';

export type DiagnosticIconKey = 'usg' | 'laboratory' | 'xray' | 'ecg' | 'echo' | 'pft';

export type LabCategoryIconKey =
  | 'hematology'
  | 'diabetes'
  | 'kidney'
  | 'liver'
  | 'thyroid'
  | 'other';

export type PreparationIconKey = 'laboratory' | 'ultrasound' | 'blood' | 'reports';

export interface DiagnosticService {
  id: 'ultrasonography' | 'laboratory' | 'x-ray' | 'ecg' | 'echocardiography' | 'pft';
  slug: string;
  sectionNumber: string;
  title: string;
  shortLabel: string;
  eyebrow: string;
  description: string;
  additionalDescription?: string;
  icon: DiagnosticIconKey;
  imageKey: 'ultrasonography' | 'digitalXray' | 'ecg' | 'echocardiography' | 'pft' | null;
  imageAlt: string | null;
  investigations: string[];
  availabilityStatus: DiagnosticAvailabilityStatus;
  regulatoryNote?: string;
  appointmentServiceValue: string;
  sortOrder: number;
}

export interface LaboratoryCategory {
  id: 'hematology' | 'diabetes' | 'kidney' | 'liver' | 'thyroid' | 'other';
  number: string;
  title: string;
  icon: LabCategoryIconKey;
  investigations: string[];
  sortOrder: number;
}

export interface PatientPreparationCard {
  id:
    | 'laboratory-preparation'
    | 'ultrasound-preparation'
    | 'blood-investigations'
    | 'reports-follow-up';
  title: string;
  description: string;
  actionLabel: string;
  icon: PreparationIconKey;
  enquiryNotice: string;
  clinicGuidancePoints: string[];
}

export interface DiagnosticsLocaleContent {
  hero: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
  };
  glanceAriaLabel: string;
  availabilityLabels: Record<DiagnosticAvailabilityStatus, string>;
  usgSection: {
    regulatoryHeadingNote: string;
    statusConfirmationNote: string;
  };
  laboratorySection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    categories: LaboratoryCategory[];
  };
  cardiacSection: {
    eyebrow: string;
    heading: string;
  };
  pftSection: {
    conditionsLabel: string;
  };
  services: DiagnosticService[];
  preparationSection: {
    eyebrow: string;
    heading: string;
    subtitle: string;
    cards: PatientPreparationCard[];
    modalTitleSuffix: string;
    modalDisclaimer: string;
    modalEnquiryCta: string;
    modalCloseLabel: string;
  };
  cta: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    primaryButton: string;
    secondaryButton: string;
    availabilityFootnote: string;
  };
}

export const diagnosticMotion = {
  duration: {
    heading: 0.95,
    paragraph: 0.7,
    image: 1.2,
    card: 0.85,
    feature: 0.65,
    hover: 0.3,
  },
  stagger: {
    headingLines: 0.1,
    cards: 0.12,
    investigations: 0.07,
    shortcuts: 0.06,
  },
  easing: {
    heading: 'power4.out',
    standard: 'power3.out',
    image: 'power2.out',
    scroll: 'none',
  },
  scroll: {
    revealStart: 'top 88%',
    transformStart: 'top 95%',
    transformEnd: 'top 45%',
    scrub: 0.8,
  },
} as const;

export const DIAGNOSTIC_SERVICES_EN: DiagnosticService[] = [
  {
    id: 'ultrasonography',
    slug: 'ultrasonography',
    sectionNumber: '01',
    title: 'Ultrasonography (USG)',
    shortLabel: 'USG',
    eyebrow: 'DIAGNOSTIC IMAGING',
    description:
      'Ultrasonography is a non-invasive diagnostic imaging technique used to evaluate internal organs and various medical conditions.',
    icon: 'usg',
    imageKey: 'ultrasonography',
    imageAlt:
      'Modern ultrasonography console, diagnostic imaging monitor and examination couch in a bright clinical room',
    investigations: [
      'Whole Abdomen and Pelvis',
      'Obstetric Ultrasound',
      'Gynecological Ultrasound',
      'KUB Ultrasound',
      'Thyroid Ultrasound',
      'Soft Tissue Ultrasound',
      'Other clinically indicated ultrasound examinations',
    ],
    availabilityStatus: 'pending-approval',
    regulatoryNote:
      'All examinations will be performed according to clinical indications and applicable regulatory requirements.',
    appointmentServiceValue: 'Ultrasonography (USG)',
    sortOrder: 1,
  },
  {
    id: 'laboratory',
    slug: 'laboratory',
    sectionNumber: '02',
    title: 'Comprehensive Laboratory Investigations',
    shortLabel: 'Laboratory',
    eyebrow: 'PATHOLOGY & LABORATORY',
    description:
      'Our laboratory aims to provide diagnostic investigations to support accurate diagnosis, disease monitoring and preventive healthcare.',
    icon: 'laboratory',
    imageKey: null,
    imageAlt: null,
    investigations: [
      'Complete Blood Count (CBC)',
      'Hemoglobin',
      'ESR',
      'Peripheral Smear',
      'Fasting Blood Sugar',
      'Postprandial Blood Sugar',
      'Random Blood Sugar',
      'HbA1c',
      'Kidney Function Tests',
      'Serum Creatinine',
      'Blood Urea',
      'Electrolytes',
      'Liver Function Tests',
      'Bilirubin',
      'SGOT/SGPT',
      'TSH',
      'T3',
      'T4',
      'Lipid Profile',
      'Urine Routine and Microscopy',
      'Infection-related Investigations',
      'Other routine and specialized tests as available',
    ],
    availabilityStatus: 'pending-confirmation',
    appointmentServiceValue: 'Laboratory Services',
    sortOrder: 2,
  },
  {
    id: 'x-ray',
    slug: 'x-ray',
    sectionNumber: '03',
    title: 'X-ray',
    shortLabel: 'X-ray',
    eyebrow: 'RADIOGRAPHY',
    description:
      'X-ray imaging services to assist in the diagnosis and evaluation of various medical and orthopedic conditions.',
    icon: 'xray',
    imageKey: 'digitalXray',
    imageAlt:
      'Modern X-ray radiography suite with ceiling tube, detector stand and diagnostic viewing workstation',
    investigations: [
      'Chest X-ray',
      'Bone and Joint X-rays',
      'Spine X-rays',
      'Extremity X-rays',
      'Other clinically indicated radiographs',
    ],
    availabilityStatus: 'pending-confirmation',
    appointmentServiceValue: 'X-ray',
    sortOrder: 3,
  },
  {
    id: 'ecg',
    slug: 'ecg',
    sectionNumber: '04',
    title: 'ECG – Electrocardiography',
    shortLabel: 'ECG',
    eyebrow: 'CARDIAC DIAGNOSTICS',
    description:
      'ECG records the electrical activity of the heart and assists in the evaluation of various cardiac conditions.',
    additionalDescription:
      'It is an important investigation used in the assessment of heart rhythm and other cardiac abnormalities.',
    icon: 'ecg',
    imageKey: 'ecg',
    imageAlt:
      'Dedicated electrocardiograph monitor displaying live heart rhythm waveforms alongside ECG leads',
    investigations: [
      'Heart rhythm assessment',
      'Electrical activity recording',
      'Evaluation of cardiac abnormalities',
    ],
    availabilityStatus: 'pending-confirmation',
    appointmentServiceValue: 'ECG (Electrocardiography)',
    sortOrder: 4,
  },
  {
    id: 'echocardiography',
    slug: '2d-echocardiography',
    sectionNumber: '05',
    title: '2D Echocardiography',
    shortLabel: '2D Echo',
    eyebrow: 'CARDIAC DIAGNOSTICS',
    description:
      '2D Echocardiography is a cardiac ultrasound examination used to evaluate the structure and function of the heart.',
    icon: 'echo',
    imageKey: 'echocardiography',
    imageAlt:
      'Cardiac ultrasound echocardiography console displaying a color Doppler heart chamber scan',
    investigations: [
      'Heart chamber dimensions',
      'Heart pumping function',
      'Ejection Fraction',
      'Heart valves',
      'Wall motion abnormalities',
      'Other structural cardiac abnormalities',
    ],
    availabilityStatus: 'pending-confirmation',
    appointmentServiceValue: '2D Echocardiography',
    sortOrder: 5,
  },
  {
    id: 'pft',
    slug: 'pft',
    sectionNumber: '06',
    title: 'Pulmonary Function Test (PFT)',
    shortLabel: 'PFT',
    eyebrow: 'RESPIRATORY DIAGNOSTICS',
    description:
      'Pulmonary Function Testing evaluates lung function and respiratory capacity.',
    additionalDescription:
      'It helps in the evaluation and monitoring of respiratory conditions.',
    icon: 'pft',
    imageKey: 'pft',
    imageAlt:
      'Clinical spirometry device and respiratory flow-volume loop diagnostic display in a sunlit testing room',
    investigations: [
      'Asthma',
      'COPD',
      'Other obstructive and restrictive respiratory disorders',
    ],
    availabilityStatus: 'pending-confirmation',
    appointmentServiceValue: 'Pulmonary Function Test (PFT)',
    sortOrder: 6,
  },
];

export const LABORATORY_CATEGORIES_EN: LaboratoryCategory[] = [
  {
    id: 'hematology',
    number: '01',
    title: 'Hematology',
    icon: 'hematology',
    investigations: [
      'Complete Blood Count (CBC)',
      'Hemoglobin',
      'ESR',
      'Peripheral Smear',
    ],
    sortOrder: 1,
  },
  {
    id: 'diabetes',
    number: '02',
    title: 'Diabetes Investigations',
    icon: 'diabetes',
    investigations: [
      'Fasting Blood Sugar',
      'Postprandial Blood Sugar',
      'Random Blood Sugar',
      'HbA1c',
    ],
    sortOrder: 2,
  },
  {
    id: 'kidney',
    number: '03',
    title: 'Kidney Function',
    icon: 'kidney',
    investigations: [
      'Kidney Function Tests',
      'Serum Creatinine',
      'Blood Urea',
      'Electrolytes',
    ],
    sortOrder: 3,
  },
  {
    id: 'liver',
    number: '04',
    title: 'Liver Function',
    icon: 'liver',
    investigations: ['Liver Function Tests', 'Bilirubin', 'SGOT/SGPT'],
    sortOrder: 4,
  },
  {
    id: 'thyroid',
    number: '05',
    title: 'Thyroid Profile',
    icon: 'thyroid',
    investigations: ['TSH', 'T3', 'T4'],
    sortOrder: 5,
  },
  {
    id: 'other',
    number: '06',
    title: 'Other Investigations',
    icon: 'other',
    investigations: [
      'Lipid Profile',
      'Urine Routine and Microscopy',
      'Infection-related Investigations',
      'Other routine and specialized tests as available',
    ],
    sortOrder: 6,
  },
];

export const DIAGNOSTICS_CONTENT_BY_LANG: Record<DiagnosticsLanguage, DiagnosticsLocaleContent> = {
  en: {
    hero: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Diagnostic Centre',
      headingLine1: 'Advanced Diagnostics.',
      headingLine2: 'Better Healthcare.',
      description:
        'Comprehensive diagnostic investigations to support clinical evaluation, disease monitoring and preventive healthcare.',
      primaryCta: 'Book an Appointment',
      secondaryCta: 'Explore Diagnostics',
      imageAlt:
        'Bright modern diagnostic examination room with ultrasound system, examination couch and natural daylight',
    },
    glanceAriaLabel: 'Diagnostics at a Glance',
    availabilityLabels: {
      available: 'Operational',
      planned: 'Planned Service',
      'pending-confirmation': 'Availability subject to clinic confirmation',
      'pending-approval': 'Subject to applicable regulatory approvals',
    },
    usgSection: {
      regulatoryHeadingNote:
        'All examinations will be performed according to clinical indications and applicable regulatory requirements.',
      statusConfirmationNote:
        'Operational status of ultrasound services is confirmed prior to scheduling appointments.',
    },
    laboratorySection: {
      eyebrow: 'PATHOLOGY & LABORATORY',
      heading: 'Comprehensive Laboratory Investigations',
      subtitle:
        'Our laboratory aims to provide diagnostic investigations to support accurate diagnosis, disease monitoring and preventive healthcare.',
      categories: LABORATORY_CATEGORIES_EN,
    },
    cardiacSection: {
      eyebrow: 'CARDIAC DIAGNOSTICS',
      heading: 'Understanding Your Heart Health',
    },
    pftSection: {
      conditionsLabel: 'Supports evaluation and monitoring of:',
    },
    services: DIAGNOSTIC_SERVICES_EN,
    preparationSection: {
      eyebrow: 'PATIENT INFORMATION',
      heading: 'Prepare for Your Investigation',
      subtitle:
        "Find helpful information about preparing for diagnostic investigations and following your healthcare provider's guidance.",
      cards: [
        {
          id: 'laboratory-preparation',
          title: 'Laboratory Test Preparation',
          description: 'Information about preparing for laboratory investigations.',
          actionLabel: 'View Guidelines',
          icon: 'laboratory',
          enquiryNotice:
            'Preparation requirements vary depending on the specific laboratory investigations prescribed by your physician.',
          clinicGuidancePoints: [
            'Follow the specific written instructions given by your referring doctor for your prescribed tests.',
            'Confirm any test-specific preparation requirements with Upchar PLUS reception before visiting.',
            'Do not alter or discontinue prescribed regular medications unless specifically advised by your doctor.',
          ],
        },
        {
          id: 'ultrasound-preparation',
          title: 'Ultrasound Preparation',
          description: 'Preparation information for different ultrasound examinations.',
          actionLabel: 'View Guidelines',
          icon: 'ultrasound',
          enquiryNotice:
            'Ultrasound preparation differs by examination type and clinical indication. Approved patient preparation guidelines are shared at the time of appointment scheduling.',
          clinicGuidancePoints: [
            'Bring your doctor’s clinical referral note and any relevant previous imaging reports.',
            'Confirm examination-specific preparation instructions with our centre team when booking.',
            'All ultrasound examinations remain subject to clinical indications and applicable regulatory approvals.',
          ],
        },
        {
          id: 'blood-investigations',
          title: 'Blood Investigation Instructions',
          description: 'General information about preparing for blood investigations.',
          actionLabel: 'View Guidelines',
          icon: 'blood',
          enquiryNotice:
            'Different blood investigations have different timing and dietary requirements based on your clinical evaluation.',
          clinicGuidancePoints: [
            'Check with your physician or our diagnostic desk whether your advised tests require specific timing.',
            'Carry your prescription and details of ongoing treatments during sample collection.',
            'Continue prescribed medications unless your consulting doctor instructs otherwise.',
          ],
        },
        {
          id: 'reports-follow-up',
          title: 'Reports & Follow-up Information',
          description: 'Information about report availability and follow-up consultation.',
          actionLabel: 'View Guidelines',
          icon: 'reports',
          enquiryNotice:
            'Report availability depends on the nature of the investigation. Diagnostic findings should always be reviewed with a qualified physician.',
          clinicGuidancePoints: [
            'Ask the reception desk for expected report collection details at the time of registration.',
            'Schedule a follow-up consultation with your doctor to interpret results in clinical context.',
            'Patient records and reports are handled confidentially in accordance with privacy standards.',
          ],
        },
      ],
      modalTitleSuffix: 'Clinic Guidance',
      modalDisclaimer:
        'Preparation requirements vary according to the investigation and patient. Always follow your healthcare provider’s personalized advice.',
      modalEnquiryCta: 'Contact Reception for Guidance',
      modalCloseLabel: 'Close guidance',
    },
    cta: {
      headingPrefix: 'Your Health. ',
      headingHighlight: 'Our Priority.',
      subtitle:
        'Contact our team for diagnostic investigation availability and appointment assistance.',
      primaryButton: 'Book an Appointment',
      secondaryButton: 'Contact Us',
      availabilityFootnote:
        'Submitting an appointment request helps our team coordinate availability and does not constitute an automatic booking confirmation.',
    },
  },

  mr: {
    hero: {
      breadcrumbHome: 'मुख्यपृष्ठ',
      breadcrumbCurrent: 'निदान केंद्र',
      headingLine1: 'प्रगत निदान सेवा.',
      headingLine2: 'उत्तम आरोग्यसेवा.',
      description:
        'वैद्यकीय मूल्यांकन, आजारांचे निरीक्षण आणि प्रतिबंधात्मक आरोग्यसेवेसाठी सर्वसमावेशक निदान तपासण्या.',
      primaryCta: 'अपॉइंटमेंट बुक करा',
      secondaryCta: 'निदान सेवा पहा',
      imageAlt: 'आधुनिक अल्ट्रासाऊंड प्रणाली आणि तपासणी खोलीसह सुसज्ज निदान कक्ष',
    },
    glanceAriaLabel: 'निदान सेवा एका नजरेत',
    availabilityLabels: {
      available: 'कार्यरत',
      planned: 'नियोजित सेवा',
      'pending-confirmation': 'सेवेची उपलब्धता केंद्राच्या पुष्टीवर अवलंबून आहे',
      'pending-approval': 'लागू नियामक परवानग्यांच्या अधीन',
    },
    usgSection: {
      regulatoryHeadingNote:
        'सर्व तपासण्या वैद्यकीय निर्देश आणि लागू नियामक नियमांनुसार केल्या जातील.',
      statusConfirmationNote:
        'अल्ट्रासाऊंड सेवांची कार्यरत स्थिती अपॉइंटमेंट निश्चित करण्यापूर्वी पुष्टी केली जाते.',
    },
    laboratorySection: {
      eyebrow: 'पॅथॉलॉजी व प्रयोगशाळा',
      heading: 'सर्वसमावेशक प्रयोगशाळा तपासण्या',
      subtitle:
        'अचूक निदान, आजारांचे निरीक्षण आणि प्रतिबंधात्मक आरोग्यसेवेसाठी विश्वासार्ह प्रयोगशाळा तपासण्या देण्याचे आमचे उद्दिष्ट आहे.',
      categories: [
        {
          id: 'hematology',
          number: '01',
          title: 'हेमॅटॉलॉजी (रक्त तपासण्या)',
          icon: 'hematology',
          investigations: [
            'Complete Blood Count (CBC)',
            'हिमोग्लोबिन (Hemoglobin)',
            'ESR',
            'पेरिफेरल स्मीअर (Peripheral Smear)',
          ],
          sortOrder: 1,
        },
        {
          id: 'diabetes',
          number: '02',
          title: 'मधुमेह तपासण्या',
          icon: 'diabetes',
          investigations: [
            'उपाशीपोटी रक्तातील साखर (Fasting Blood Sugar)',
            'जेवणानंतर रक्तातील साखर (Postprandial Blood Sugar)',
            'रँडम ब्लड शुगर (Random Blood Sugar)',
            'HbA1c',
          ],
          sortOrder: 2,
        },
        {
          id: 'kidney',
          number: '03',
          title: 'मूत्रपिंड कार्य तपासण्या',
          icon: 'kidney',
          investigations: [
            'किडनी फंक्शन टेस्ट्स (Kidney Function Tests)',
            'सीरम क्रिएटिनिन (Serum Creatinine)',
            'ब्लड युरिया (Blood Urea)',
            'इलेक्ट्रोलाइट्स (Electrolytes)',
          ],
          sortOrder: 3,
        },
        {
          id: 'liver',
          number: '04',
          title: 'यकृत कार्य तपासण्या',
          icon: 'liver',
          investigations: [
            'लिव्हर फंक्शन टेस्ट्स (Liver Function Tests)',
            'बिलीरुबिन (Bilirubin)',
            'SGOT/SGPT',
          ],
          sortOrder: 4,
        },
        {
          id: 'thyroid',
          number: '05',
          title: 'थायरॉईड प्रोफाइल',
          icon: 'thyroid',
          investigations: ['TSH', 'T3', 'T4'],
          sortOrder: 5,
        },
        {
          id: 'other',
          number: '06',
          title: 'इतर तपासण्या',
          icon: 'other',
          investigations: [
            'लिपिड प्रोफाइल (Lipid Profile)',
            'लघवी नियमित व सूक्ष्म तपासणी (Urine Routine & Microscopy)',
            'संसर्गजन्य आजारांच्या तपासण्या',
            'उपलब्धतेनुसार इतर नियमित व विशेष चाचण्या',
          ],
          sortOrder: 6,
        },
      ],
    },
    cardiacSection: {
      eyebrow: 'हृदयरोग निदान',
      heading: 'तुमच्या हृदयाचे आरोग्य समजून घ्या',
    },
    pftSection: {
      conditionsLabel: 'खालील श्वसन विकारांच्या मूल्यांकन व निरीक्षणास सहाय्यक:',
    },
    services: [
      {
        ...DIAGNOSTIC_SERVICES_EN[0],
        title: 'अल्ट्रासोनोग्राफी (USG)',
        shortLabel: 'USG',
        eyebrow: 'निदान इमेजिंग',
        description:
          'अल्ट्रासोनोग्राफी ही अंतर्गत अवयव आणि विविध वैद्यकीय स्थितींचे मूल्यांकन करण्यासाठी वापरली जाणारी सुरक्षित इमेजिंग तपासणी आहे.',
        investigations: [
          'संपूर्ण पोट व ओटीपोट (Whole Abdomen and Pelvis)',
          'प्रसूती अल्ट्रासाऊंड (Obstetric Ultrasound)',
          'स्त्रीरोग अल्ट्रासाऊंड (Gynecological Ultrasound)',
          'KUB अल्ट्रासाऊंड',
          'थायरॉईड अल्ट्रासाऊंड',
          'सॉफ्ट टिश्यू अल्ट्रासाऊंड',
          'वैद्यकीय निर्देशानुसार इतर अल्ट्रासाऊंड तपासण्या',
        ],
        regulatoryNote:
          'सर्व तपासण्या वैद्यकीय निर्देश आणि लागू नियामक नियमांनुसार केल्या जातील.',
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[1],
        title: 'सर्वसमावेशक प्रयोगशाळा तपासण्या',
        shortLabel: 'प्रयोगशाळा',
        eyebrow: 'पॅथॉलॉजी व प्रयोगशाळा',
        description:
          'अचूक निदान, आजारांचे निरीक्षण आणि प्रतिबंधात्मक आरोग्यसेवेसाठी विश्वासार्ह प्रयोगशाळा तपासण्या देण्याचे आमचे उद्दिष्ट आहे.',
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[2],
        title: 'एक्स-रे (X-ray)',
        shortLabel: 'X-ray',
        eyebrow: 'रेडिओग्राफी',
        description:
          'विविध वैद्यकीय आणि अस्थिरोग स्थितींच्या निदान व मूल्यांकनासाठी एक्स-रे सेवा.',
        investigations: [
          'छातीचा एक्स-रे (Chest X-ray)',
          'हाडे व सांध्यांचे एक्स-रे (Bone and Joint X-rays)',
          'पाठीच्या कण्याचे एक्स-रे (Spine X-rays)',
          'हात व पायांचे एक्स-रे (Extremity X-rays)',
          'वैद्यकीय निर्देशानुसार इतर रेडिओग्राफ्स',
        ],
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[3],
        title: 'ECG – इलेक्ट्रोकार्डिओग्राफी',
        shortLabel: 'ECG',
        eyebrow: 'हृदयरोग निदान',
        description:
          'ECG हृदयाची विद्युत क्रियाकलाप नोंदवतो आणि विविध हृदयरोग स्थितींच्या मूल्यांकनास मदत करतो.',
        additionalDescription:
          'हृदयाची लय आणि इतर हृदयविकारांच्या मूल्यांकनासाठी ही एक महत्त्वाची तपासणी आहे.',
        investigations: [
          'हृदयाच्या लयीचे मूल्यांकन',
          'विद्युत क्रियाकलापाची नोंद',
          'हृदयातील विकृतींचे मूल्यांकन',
        ],
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[4],
        title: '2D इकोकार्डिओग्राफी',
        shortLabel: '2D Echo',
        eyebrow: 'हृदयरोग निदान',
        description:
          '2D इकोकार्डिओग्राफी ही हृदयाची रचना आणि कार्यक्षमता तपासण्यासाठी वापरली जाणारी हृदय अल्ट्रासाऊंड तपासणी आहे.',
        investigations: [
          'हृदयाच्या कप्प्यांचे मोजमाप',
          'हृदयाची पंपिंग क्षमता',
          'इजेक्शन फ्रॅक्शन (Ejection Fraction)',
          'हृदयाच्या झडपा (Heart valves)',
          'वॉल मोशन विकृती',
          'इतर संरचनात्मक हृदय विकृती',
        ],
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[5],
        title: 'पल्मोनरी फंक्शन टेस्ट (PFT)',
        shortLabel: 'PFT',
        eyebrow: 'श्वसन निदान',
        description:
          'पल्मोनरी फंक्शन टेस्टिंग फुफ्फुसांची कार्यक्षमता आणि श्वसन क्षमतेचे मूल्यांकन करते.',
        additionalDescription:
          'हे विविध श्वसन विकारांच्या मूल्यांकन व निरीक्षणास मदत करते.',
        investigations: [
          'दमा (Asthma)',
          'COPD',
          'इतर अडथळाजन्य व प्रतिबंधात्मक श्वसन विकार',
        ],
      },
    ],
    preparationSection: {
      eyebrow: 'रुग्ण माहिती',
      heading: 'तुमच्या तपासणीसाठी पूर्वतयारी',
      subtitle:
        'निदान तपासण्यांची पूर्वतयारी आणि डॉक्टरांच्या मार्गदर्शनाचे पालन करण्याबाबत उपयुक्त माहिती.',
      cards: [
        {
          id: 'laboratory-preparation',
          title: 'प्रयोगशाळा चाचणी पूर्वतयारी',
          description: 'प्रयोगशाळा तपासण्यांसाठी पूर्वतयारीविषयी माहिती.',
          actionLabel: 'मार्गदर्शक पहा',
          icon: 'laboratory',
          enquiryNotice:
            'तपासणीच्या प्रकारानुसार व रुग्णाच्या वैद्यकीय स्थितीनुसार पूर्वतयारीच्या सूचना बदलतात.',
          clinicGuidancePoints: [
            'तुमच्या डॉक्टरांनी दिलेल्या विशिष्ट सूचनांचे पालन करा.',
            'भेटीपूर्वी उपचार PLUS रिसेप्शनशी पूर्वतयारीबाबत खात्री करून घ्या.',
            'डॉक्टरांच्या सल्ल्याशिवाय नियमित औषधे बंद करू नका.',
          ],
        },
        {
          id: 'ultrasound-preparation',
          title: 'अल्ट्रासाऊंड पूर्वतयारी',
          description: 'विविध अल्ट्रासाऊंड तपासण्यांसाठी पूर्वतयारीची माहिती.',
          actionLabel: 'मार्गदर्शक पहा',
          icon: 'ultrasound',
          enquiryNotice:
            'अल्ट्रासाऊंड तपासणीच्या प्रकारानुसार पूर्वतयारी भिन्न असते. अपॉइंटमेंटच्या वेळी योग्य मार्गदर्शन दिले जाते.',
          clinicGuidancePoints: [
            'डॉक्टरांची संदर्भ चिठ्ठी आणि पूर्वीचे संबंधित रिपोर्ट सोबत आणा.',
            'बुकिंग करताना केंद्राच्या टीमकडून तपासणीसाठीच्या सूचना जाणून घ्या.',
            'सर्व अल्ट्रासाऊंड तपासण्या वैद्यकीय निर्देश व लागू परवानग्यांच्या अधीन आहेत.',
          ],
        },
        {
          id: 'blood-investigations',
          title: 'रक्त तपासणी सूचना',
          description: 'रक्त तपासण्यांसाठी पूर्वतयारीविषयी सामान्य माहिती.',
          actionLabel: 'मार्गदर्शक पहा',
          icon: 'blood',
          enquiryNotice:
            'विविध रक्त तपासण्यांसाठी वेळ व आहारासंबंधी आवश्यकता वेगवेगळ्या असतात.',
          clinicGuidancePoints: [
            'तुमच्या चाचण्यांसाठी आवश्यक वेळेबाबत डॉक्टर किंवा निदान कक्षाशी संपर्क साधा.',
            'नमुना देताना प्रिस्क्रिप्शन आणि चालू उपचारांची माहिती सोबत ठेवा.',
            'डॉक्टरांच्या निर्देशाशिवाय औषधोपचारात बदल करू नका.',
          ],
        },
        {
          id: 'reports-follow-up',
          title: 'रिपोर्ट्स व फॉलो-अप माहिती',
          description: 'रिपोर्ट उपलब्धता आणि फॉलो-अप सल्ल्याविषयी माहिती.',
          actionLabel: 'मार्गदर्शक पहा',
          icon: 'reports',
          enquiryNotice:
            'रिपोर्ट उपलब्धतेचा कालावधी तपासणीच्या स्वरूपानुसार असतो. प्रत्येक रिपोर्टचे मूल्यमापन डॉक्टरांकडून करून घ्यावे.',
          clinicGuidancePoints: [
            'नोंदणीच्या वेळी रिपोर्ट संकलनाबाबत माहिती रिसेप्शनवर विचारा.',
            'तपासणी अहवालावर चर्चा करण्यासाठी डॉक्टरांची फॉलो-अप भेट घ्या.',
            'रुग्णांची माहिती व रिपोर्ट गोपनीयतेच्या मानकांनुसार जतन केले जातात.',
          ],
        },
      ],
      modalTitleSuffix: 'केंद्र मार्गदर्शन',
      modalDisclaimer:
        'तपासणी आणि रुग्णाच्या स्थितीनुसार पूर्वतयारीच्या आवश्यकता बदलतात. नेहमी तुमच्या डॉक्टरांच्या सल्ल्याचे पालन करा.',
      modalEnquiryCta: 'मार्गदर्शनासाठी रिसेप्शनशी संपर्क साधा',
      modalCloseLabel: 'बंद करा',
    },
    cta: {
      headingPrefix: 'तुमचे आरोग्य. ',
      headingHighlight: 'आमचे प्राधान्य.',
      subtitle:
        'निदान तपासण्यांची उपलब्धता आणि अपॉइंटमेंट मदतीसाठी आमच्या टीमशी संपर्क साधा.',
      primaryButton: 'अपॉइंटमेंट बुक करा',
      secondaryButton: 'संपर्क साधा',
      availabilityFootnote:
        'अपॉइंटमेंट विनंती पाठवल्याने आमची टीम उपलब्धता तपासते; ही स्वयंचलित पुष्टी नाही.',
    },
  },

  hi: {
    hero: {
      breadcrumbHome: 'होम',
      breadcrumbCurrent: 'डायग्नोस्टिक सेंटर',
      headingLine1: 'उन्नत निदान सेवाएं.',
      headingLine2: 'बेहतर स्वास्थ्य देखभाल.',
      description:
        'क्लिनिकल मूल्यांकन, रोग निगरानी और निवारक स्वास्थ्य देखभाल के समर्थन के लिए व्यापक डायग्नोस्टिक जांच।',
      primaryCta: 'अपॉइंटमेंट बुक करें',
      secondaryCta: 'डायग्नोस्टिक्स देखें',
      imageAlt: 'आधुनिक अल्ट्रासाउंड प्रणाली और जांच कक्ष के साथ उज्ज्वल डायग्नोस्टिक कमरा',
    },
    glanceAriaLabel: 'डायग्नोस्टिक्स एक नज़र में',
    availabilityLabels: {
      available: 'सक्रिय',
      planned: 'नियोजित सेवा',
      'pending-confirmation': 'उपलब्धता क्लिनिक की पुष्टि के अधीन',
      'pending-approval': 'लागू नियामक स्वीकृतियों के अधीन',
    },
    usgSection: {
      regulatoryHeadingNote:
        'सभी जांचें क्लिनिकल निर्देशों और लागू नियामक आवश्यकताओं के अनुसार की जाएंगी।',
      statusConfirmationNote:
        'अपॉइंटमेंट तय करने से पहले अल्ट्रासाउंड सेवाओं की संचालन स्थिति की पुष्टि की जाती है।',
    },
    laboratorySection: {
      eyebrow: 'पैथोलॉजी एवं प्रयोगशाला',
      heading: 'व्यापक प्रयोगशाला जांचें',
      subtitle:
        'हमारी प्रयोगशाला का उद्देश्य सटीक निदान, रोग निगरानी और निवारक स्वास्थ्य देखभाल के लिए विश्वसनीय जांच उपलब्ध कराना है।',
      categories: [
        {
          id: 'hematology',
          number: '01',
          title: 'हेमेटोलॉजी (रक्त जांच)',
          icon: 'hematology',
          investigations: [
            'Complete Blood Count (CBC)',
            'हीमोग्लोबिन (Hemoglobin)',
            'ESR',
            'पेरिफेरल स्मीयर (Peripheral Smear)',
          ],
          sortOrder: 1,
        },
        {
          id: 'diabetes',
          number: '02',
          title: 'मधुमेह जांचें',
          icon: 'diabetes',
          investigations: [
            'फास्टिंग ब्लड शुगर (Fasting Blood Sugar)',
            'पोस्टप्रैंडियल ब्लड शुगर (Postprandial Blood Sugar)',
            'रैंडम ब्लड शुगर (Random Blood Sugar)',
            'HbA1c',
          ],
          sortOrder: 2,
        },
        {
          id: 'kidney',
          number: '03',
          title: 'किडनी फंक्शन जांचें',
          icon: 'kidney',
          investigations: [
            'किडनी फंक्शन टेस्ट्स (Kidney Function Tests)',
            'सीरम क्रिएटिनिन (Serum Creatinine)',
            'ब्लड यूरिया (Blood Urea)',
            'इलेक्ट्रोलाइट्स (Electrolytes)',
          ],
          sortOrder: 3,
        },
        {
          id: 'liver',
          number: '04',
          title: 'लिवर फंक्शन जांचें',
          icon: 'liver',
          investigations: [
            'लिवर फंक्शन टेस्ट्स (Liver Function Tests)',
            'बिलीरुबिन (Bilirubin)',
            'SGOT/SGPT',
          ],
          sortOrder: 4,
        },
        {
          id: 'thyroid',
          number: '05',
          title: 'थायरॉइड प्रोफाइल',
          icon: 'thyroid',
          investigations: ['TSH', 'T3', 'T4'],
          sortOrder: 5,
        },
        {
          id: 'other',
          number: '06',
          title: 'अन्य जांचें',
          icon: 'other',
          investigations: [
            'लिपिड प्रोफाइल (Lipid Profile)',
            'यूरिन रूटीन एवं माइक्रोस्कोपी',
            'संक्रमण से संबंधित जांचें',
            'उपलब्धता के अनुसार अन्य नियमित व विशेष जांचें',
          ],
          sortOrder: 6,
        },
      ],
    },
    cardiacSection: {
      eyebrow: 'कार्डियक डायग्नोस्टिक्स',
      heading: 'अपने हृदय स्वास्थ्य को समझें',
    },
    pftSection: {
      conditionsLabel: 'निम्नलिखित श्वसन स्थितियों के मूल्यांकन व निगरानी में सहायक:',
    },
    services: [
      {
        ...DIAGNOSTIC_SERVICES_EN[0],
        title: 'अल्ट्रासोनोग्राफी (USG)',
        shortLabel: 'USG',
        eyebrow: 'डायग्नोस्टिक इमेजिंग',
        description:
          'अल्ट्रासोनोग्राफी आंतरिक अंगों और विभिन्न चिकित्सा स्थितियों के मूल्यांकन के लिए उपयोग की जाने वाली एक सुरक्षित इमेजिंग तकनीक है।',
        investigations: [
          'संपूर्ण पेट और पेल्विस (Whole Abdomen and Pelvis)',
          'प्रसूति अल्ट्रासाउंड (Obstetric Ultrasound)',
          'स्त्री रोग अल्ट्रासाउंड (Gynecological Ultrasound)',
          'KUB अल्ट्रासाउंड',
          'थायरॉइड अल्ट्रासाउंड',
          'सॉफ्ट टिश्यू अल्ट्रासाउंड',
          'क्लिनिकल निर्देशानुसार अन्य अल्ट्रासाउंड जांचें',
        ],
        regulatoryNote:
          'सभी जांचें क्लिनिकल निर्देशों और लागू नियामक आवश्यकताओं के अनुसार की जाएंगी।',
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[1],
        title: 'व्यापक प्रयोगशाला जांचें',
        shortLabel: 'लैबोरेटरी',
        eyebrow: 'पैथोलॉजी एवं प्रयोगशाला',
        description:
          'हमारी प्रयोगशाला का उद्देश्य सटीक निदान, रोग निगरानी और निवारक स्वास्थ्य देखभाल के लिए विश्वसनीय जांच उपलब्ध कराना है।',
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[2],
        title: 'एक्स-रे (X-ray)',
        shortLabel: 'X-ray',
        eyebrow: 'रेडियोग्राफी',
        description:
          'विभिन्न चिकित्सा और हड्डी संबंधी स्थितियों के निदान एवं मूल्यांकन में सहायता के लिए एक्स-रे सेवाएं।',
        investigations: [
          'चेस्ट एक्स-रे (Chest X-ray)',
          'हड्डी एवं जोड़ों के एक्स-रे (Bone and Joint X-rays)',
          'रीढ़ के एक्स-रे (Spine X-rays)',
          'हाथ-पैर के एक्स-रे (Extremity X-rays)',
          'क्लिनिकल निर्देशानुसार अन्य रेडियोग्राफ',
        ],
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[3],
        title: 'ECG – इलेक्ट्रोकार्डियोग्राफी',
        shortLabel: 'ECG',
        eyebrow: 'कार्डियक डायग्नोस्टिक्स',
        description:
          'ECG हृदय की विद्युत गतिविधि को रिकॉर्ड करता है और विभिन्न हृदय स्थितियों के मूल्यांकन में सहायता करता है।',
        additionalDescription:
          'यह हृदय की लय और अन्य कार्डियक असामान्यताओं के मूल्यांकन के लिए एक महत्वपूर्ण जांच है।',
        investigations: [
          'हृदय लय का मूल्यांकन',
          'विद्युत गतिविधि की रिकॉर्डिंग',
          'कार्डियक असामान्यताओं का मूल्यांकन',
        ],
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[4],
        title: '2D इकोकार्डियोग्राफी',
        shortLabel: '2D Echo',
        eyebrow: 'कार्डियक डायग्नोस्टिक्स',
        description:
          '2D इकोकार्डियोग्राफी हृदय की संरचना और कार्यप्रणाली के मूल्यांकन के लिए की जाने वाली कार्डियक अल्ट्रासाउंड जांच है।',
        investigations: [
          'हृदय कक्षों के आयाम (Heart chamber dimensions)',
          'हृदय की पंपिंग क्षमता',
          'इजेक्शन फ्रैक्शन (Ejection Fraction)',
          'हृदय के वाल्व (Heart valves)',
          'वॉल मोशन असामान्यताएं',
          'अन्य संरचनात्मक कार्डियक असामान्यताएं',
        ],
      },
      {
        ...DIAGNOSTIC_SERVICES_EN[5],
        title: 'पल्मोनरी फंक्शन टेस्ट (PFT)',
        shortLabel: 'PFT',
        eyebrow: 'श्वसन निदान',
        description:
          'पल्मोनरी फंक्शन टेस्टिंग फेफड़ों के कार्य और श्वसन क्षमता का मूल्यांकन करती है।',
        additionalDescription:
          'यह श्वसन स्थितियों के मूल्यांकन और निगरानी में सहायता करती है।',
        investigations: [
          'दमा (Asthma)',
          'COPD',
          'अन्य अवरोधक और प्रतिबंधात्मक श्वसन विकार',
        ],
      },
    ],
    preparationSection: {
      eyebrow: 'रोगी जानकारी',
      heading: 'अपनी जांच की तैयारी करें',
      subtitle:
        'डायग्नोस्टिक जांच की तैयारी और अपने चिकित्सक के मार्गदर्शन का पालन करने के बारे में उपयोगी जानकारी।',
      cards: [
        {
          id: 'laboratory-preparation',
          title: 'लैब टेस्ट की तैयारी',
          description: 'प्रयोगशाला जांच की तैयारी से संबंधित जानकारी।',
          actionLabel: 'दिशानिर्देश देखें',
          icon: 'laboratory',
          enquiryNotice:
            'तैयारी की आवश्यकताएं आपके चिकित्सक द्वारा बताई गई विशिष्ट जांचों पर निर्भर करती हैं।',
          clinicGuidancePoints: [
            'अपनी निर्धारित जांचों के लिए चिकित्सक द्वारा दिए गए निर्देशों का पालन करें।',
            'विजिट से पहले उपचार PLUS रिसेप्शन से तैयारी संबंधी निर्देशों की पुष्टि करें।',
            'डॉक्टर की सलाह के बिना नियमित दवाएं बंद न करें।',
          ],
        },
        {
          id: 'ultrasound-preparation',
          title: 'अल्ट्रासाउंड की तैयारी',
          description: 'विभिन्न अल्ट्रासाउंड जांचों के लिए तैयारी की जानकारी।',
          actionLabel: 'दिशानिर्देश देखें',
          icon: 'ultrasound',
          enquiryNotice:
            'अल्ट्रासाउंड की तैयारी जांच के प्रकार और क्लिनिकल आवश्यकता के अनुसार अलग-अलग होती है।',
          clinicGuidancePoints: [
            'अपने डॉक्टर की पर्ची और संबंधित पिछली रिपोर्ट साथ लाएं।',
            'अपॉइंटमेंट तय करते समय हमारी टीम से जांच-विशिष्ट तैयारी की पुष्टि करें।',
            'सभी अल्ट्रासाउंड जांचें क्लिनिकल निर्देशों और लागू स्वीकृतियों के अधीन हैं।',
          ],
        },
        {
          id: 'blood-investigations',
          title: 'ब्लड जांच के निर्देश',
          description: 'रक्त जांच की तैयारी के बारे में सामान्य जानकारी।',
          actionLabel: 'दिशानिर्देश देखें',
          icon: 'blood',
          enquiryNotice:
            'विभिन्न रक्त जांचों के लिए समय और खान-पान से जुड़े निर्देश अलग हो सकते हैं।',
          clinicGuidancePoints: [
            'अपने चिकित्सक या डायग्नोस्टिक डेस्क से जांच के समय की जानकारी लें।',
            'सैंपल कलेक्शन के समय प्रिस्क्रिप्शन और चल रही दवाओं की जानकारी साथ रखें।',
            'चिकित्सक की सलाह के बिना निर्धारित दवाएं न बदलें।',
          ],
        },
        {
          id: 'reports-follow-up',
          title: 'रिपोर्ट्स और फॉलो-अप जानकारी',
          description: 'रिपोर्ट उपलब्धता और फॉलो-अप परामर्श के बारे में जानकारी।',
          actionLabel: 'दिशानिर्देश देखें',
          icon: 'reports',
          enquiryNotice:
            'रिपोर्ट उपलब्ध होने का समय जांच की प्रकृति पर निर्भर करता है। रिपोर्ट की व्याख्या हमेशा योग्य चिकित्सक से कराएं।',
          clinicGuidancePoints: [
            'पंजीकरण के समय रिसेप्शन डेस्क से रिपोर्ट संग्रह की जानकारी प्राप्त करें।',
            'रिपोर्ट की समीक्षा के लिए अपने चिकित्सक के साथ फॉलो-अप परामर्श लें।',
            'रोगी की रिपोर्ट्स गोपनीयता मानकों के अनुसार सुरक्षित रखी जाती हैं।',
          ],
        },
      ],
      modalTitleSuffix: 'क्लिनिक मार्गदर्शन',
      modalDisclaimer:
        'तैयारी की आवश्यकताएं जांच और रोगी की स्थिति के अनुसार भिन्न होती हैं। हमेशा अपने चिकित्सक के निर्देशों का पालन करें।',
      modalEnquiryCta: 'मार्गदर्शन के लिए रिसेप्शन से संपर्क करें',
      modalCloseLabel: 'बंद करें',
    },
    cta: {
      headingPrefix: 'आपका स्वास्थ्य. ',
      headingHighlight: 'हमारी प्राथमिकता.',
      subtitle:
        'डायग्नोस्टिक जांच की उपलब्धता और अपॉइंटमेंट सहायता के लिए हमारी टीम से संपर्क करें।',
      primaryButton: 'अपॉइंटमेंट बुक करें',
      secondaryButton: 'संपर्क करें',
      availabilityFootnote:
        'अपॉइंटमेंट अनुरोध भेजने से हमारी टीम उपलब्धता की जांच करती है; यह स्वतः पुष्टि नहीं है।',
    },
  },
};

export function getDiagnosticServices(lang: DiagnosticsLanguage = 'en'): DiagnosticService[] {
  return [...DIAGNOSTICS_CONTENT_BY_LANG[lang].services].sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getDiagnosticServiceById(
  id: string,
  lang: DiagnosticsLanguage = 'en'
): DiagnosticService | undefined {
  return DIAGNOSTICS_CONTENT_BY_LANG[lang].services.find((s) => s.id === id);
}

export function getLaboratoryCategories(lang: DiagnosticsLanguage = 'en'): LaboratoryCategory[] {
  return [...DIAGNOSTICS_CONTENT_BY_LANG[lang].laboratorySection.categories].sort(
    (a, b) => a.sortOrder - b.sortOrder
  );
}
