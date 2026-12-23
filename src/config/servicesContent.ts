import heroDiagnosticRoomImg from '../assets/images/services_hero_diagnostic_room_1797152013733.webp';
import generalMedicineImg from '../assets/images/clinical_consultation_desk_1797111189078.webp';
import ultrasoundImg from '../assets/images/ultrasound_diagnostic_room_1797111188638.webp';
import laboratoryImg from '../assets/images/service_pathology_lab_1797145655215.webp';
import digitalXrayImg from '../assets/images/service_digital_xray_1797147378440.webp';
import ecgMachineImg from '../assets/images/services_ecg_machine_1797152013773.webp';
import echo2dImg from '../assets/images/service_2d_echo_1797147382385.webp';
import pftSpirometryImg from '../assets/images/service_pft_spirometry_1797147381668.webp';
import pharmacyImg from '../assets/images/service_modern_pharmacy_1797147383028.webp';
import daycareImg from '../assets/images/modern_patient_care_room_1797111190535.webp';
import ongoingCareConsultImg from '../assets/images/services_ongoing_care_consult_1797152015251.webp';
import pkgBasicImg from '../assets/images/basic_health_checkup_1797111190426.webp';
import pkgComprehensiveImg from '../assets/images/service_family_care_1797145657934.webp';
import pkgDiabetesImg from '../assets/images/package_diabetes_checkup_1797147413469.webp';
import pkgCardiacImg from '../assets/images/service_cardiac_lung_1797145657705.webp';
import pkgSeniorImg from '../assets/images/package_senior_citizen_1797147412774.webp';
import pkgWomensImg from '../assets/images/package_womens_health_1797147413559.webp';
import journeyReceptionImg from '../assets/images/services_journey_reception_1797152017114.webp';
import ctaDeskStillLifeImg from '../assets/images/services_cta_desk_stilllife_1797152015198.webp';

export type ServicesLanguage = 'en' | 'mr' | 'hi';

export type ServiceIconKey =
  | 'general-medicine'
  | 'usg'
  | 'laboratory'
  | 'xray'
  | 'ecg'
  | 'echo'
  | 'pft'
  | 'pharmacy'
  | 'day-care';

export type OngoingCareIconKey =
  | 'droplet'
  | 'heartPulse'
  | 'shield'
  | 'activity'
  | 'thermometer'
  | 'wind'
  | 'stomach'
  | 'kidney'
  | 'liver'
  | 'bone'
  | 'leaf';

export type WhyServiceIconKey =
  | 'building'
  | 'microscope'
  | 'users'
  | 'calendarCheck'
  | 'shieldHeart'
  | 'refresh';

export type PackageIconKey =
  | 'clipboard'
  | 'shieldCheck'
  | 'droplet'
  | 'heartPulse'
  | 'users'
  | 'flower';

export type JourneyIconKey = 'calendar' | 'stethoscope' | 'fileCheck' | 'users';

export interface MedicalService {
  id: string;
  slug: string;
  shortLabel: string;
  title: string;
  serviceValue: string;
  shortDescription: string;
  detailedDescription: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  icon: ServiceIconKey;
  features: [string, string, string];
  additionalDetails: string[];
  regulatoryNote?: string;
  route: string;
  status: 'available' | 'planned' | 'pending-approval';
  displayOnHomepage: boolean;
  sortOrder: number;
}

export interface HealthPackage {
  id: string;
  slug: string;
  title: string;
  description: string;
  serviceValue: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  icon: PackageIconKey;
  price: number | null;
  investigations: string[];
  availabilityNote: string;
  status: 'available' | 'planned';
  sortOrder: number;
}

export interface OngoingCareArea {
  id: string;
  label: string;
  icon: OngoingCareIconKey;
}

export interface WhyServiceFeature {
  id: string;
  title: string;
  description: string;
  icon: WhyServiceIconKey;
}

export interface CareJourneyStep {
  number: string;
  title: string;
  description: string;
  icon: JourneyIconKey;
}

export interface ServicesLocaleContent {
  langLabel: string;
  hero: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    headingLine1: string;
    headingLine2: string;
    leadParagraph: string;
    supportingParagraph: string;
    primaryButton: string;
    secondaryButton: string;
    imageAlt: string;
  };
  glance: {
    labelLine1: string;
    labelLine2: string;
  };
  grid: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    viewDetailsLabel: string;
  };
  ongoingCare: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    imageAlt: string;
    areas: OngoingCareArea[];
  };
  whyChoose: {
    headingPrefix: string;
    headingHighlight: string;
    headingSuffix: string;
    features: WhyServiceFeature[];
  };
  packages: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    viewDetailsLabel: string;
    items: HealthPackage[];
  };
  journey: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    imageAlt: string;
    steps: CareJourneyStep[];
  };
  cta: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    primaryButton: string;
    secondaryButton: string;
    imageAlt: string;
  };
  modal: {
    includedAreasHeading: string;
    additionalDetailsHeading: string;
    statusLabelAvailable: string;
    statusLabelPlanned: string;
    statusLabelPending: string;
    bookServiceButton: string;
    enquirePackageButton: string;
    closeLabel: string;
    packageNoteHeading: string;
  };
  services: MedicalService[];
}

export const SERVICES_IMAGES = {
  heroDiagnosticRoom: heroDiagnosticRoomImg,
  generalMedicine: generalMedicineImg,
  ultrasound: ultrasoundImg,
  laboratory: laboratoryImg,
  digitalXray: digitalXrayImg,
  ecgMachine: ecgMachineImg,
  echo2d: echo2dImg,
  pftSpirometry: pftSpirometryImg,
  pharmacy: pharmacyImg,
  daycare: daycareImg,
  ongoingCareConsult: ongoingCareConsultImg,
  pkgBasic: pkgBasicImg,
  pkgComprehensive: pkgComprehensiveImg,
  pkgDiabetes: pkgDiabetesImg,
  pkgCardiac: pkgCardiacImg,
  pkgSenior: pkgSeniorImg,
  pkgWomens: pkgWomensImg,
  journeyReception: journeyReceptionImg,
  ctaDeskStillLife: ctaDeskStillLifeImg,
} as const;

export const servicePageMotion = {
  duration: {
    heading: 0.95,
    paragraph: 0.7,
    image: 1.15,
    card: 0.85,
    feature: 0.7,
    connector: 0.25,
    hover: 0.3,
  },
  stagger: {
    headingLines: 0.1,
    shortcuts: 0.055,
    cards: 0.12,
    features: 0.08,
    journey: 0.15,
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

const EN_SERVICES: MedicalService[] = [
  {
    id: 'general-medicine',
    slug: 'general-medicine',
    shortLabel: 'General Medicine',
    title: 'General Medicine & Physician Consultation',
    serviceValue: 'General Medicine',
    shortDescription:
      'Comprehensive medical consultation for adults, focusing on diagnosis, treatment and management of common and chronic medical conditions.',
    detailedDescription:
      'Adult physician consultations at Upchar PLUS emphasize careful history-taking, thorough clinical examination, appropriate diagnostic investigations, individualized treatment planning and ongoing follow-up care.',
    image: SERVICES_IMAGES.generalMedicine,
    imageAlt:
      'Illustrative medical consultation room showing a physician discussing healthcare with an adult patient',
    imagePosition: 'center 25%',
    icon: 'general-medicine',
    features: ['Diabetes & Hypertension', 'Thyroid Disorders', 'Fever & General Medical Care'],
    additionalDetails: [
      'Evaluation and ongoing management of Diabetes Mellitus, Hypertension and Thyroid Disorders',
      'Assessment of Cardiovascular Risk Factors, Respiratory and Gastrointestinal Disorders',
      'Clinical care for Fever, Infections, Kidney-related, Liver and General Medical Complaints',
      'Preventive healthcare guidance and continuity of medical follow-up',
    ],
    route: '/services/general-medicine',
    status: 'available',
    displayOnHomepage: true,
    sortOrder: 1,
  },
  {
    id: 'ultrasonography',
    slug: 'ultrasonography',
    shortLabel: 'USG',
    title: 'Ultrasonography (USG)',
    serviceValue: 'Ultrasonography (USG)',
    shortDescription:
      'Non-invasive diagnostic imaging to evaluate internal organs and support the assessment of various medical conditions.',
    detailedDescription:
      'Ultrasonography provides safe, radiation-free diagnostic imaging to evaluate abdominal, pelvic, obstetric, gynecological and soft-tissue structures in support of clinical diagnosis.',
    image: SERVICES_IMAGES.ultrasound,
    imageAlt: 'Modern clinical ultrasound imaging system and examination console',
    imagePosition: 'center center',
    icon: 'usg',
    features: ['Whole Abdomen & Pelvis', 'Obstetric Ultrasound', 'Gynecological Ultrasound'],
    additionalDetails: [
      'Whole Abdomen & Pelvis Ultrasound',
      'Obstetric and Gynecological Ultrasound',
      'KUB (Kidney, Ureter & Bladder) Ultrasound',
      'Thyroid Ultrasound and Soft Tissue Ultrasound',
      'Other clinically indicated ultrasound examinations',
    ],
    regulatoryNote:
      'All ultrasonography examinations are performed strictly based on clinical indication and are subject to applicable statutory registrations and regulatory requirements.',
    route: '/services/ultrasonography',
    status: 'pending-approval',
    displayOnHomepage: true,
    sortOrder: 2,
  },
  {
    id: 'laboratory-services',
    slug: 'laboratory',
    shortLabel: 'Laboratory',
    title: 'Laboratory Services',
    serviceValue: 'Laboratory Services',
    shortDescription:
      'Laboratory investigations supporting diagnosis, disease monitoring and preventive healthcare.',
    detailedDescription:
      'Structured pathology and diagnostic laboratory investigations supporting clinical evaluation, chronic condition monitoring and preventive health screening.',
    image: SERVICES_IMAGES.laboratory,
    imageAlt: 'Clinical pathology laboratory with blood sample tubes and diagnostic instruments',
    imagePosition: 'center center',
    icon: 'laboratory',
    features: ['Hematology & CBC', 'Diabetes & Thyroid Tests', 'Kidney & Liver Function'],
    additionalDetails: [
      'Hematology & Complete Blood Count (CBC)',
      'Diabetes screening and monitoring (Blood Glucose, HbA1c)',
      'Thyroid Function Tests and Lipid Profile',
      'Kidney Function Tests (KFT) and Liver Function Tests (LFT)',
      'Urine examination and clinically advised preventive investigations',
    ],
    regulatoryNote:
      'Specific test availability and reporting schedules are confirmed at the reception desk based on the clinical test requested.',
    route: '/services/pathology-lab',
    status: 'available',
    displayOnHomepage: true,
    sortOrder: 3,
  },
  {
    id: 'digital-xray',
    slug: 'x-ray',
    shortLabel: 'X-ray',
    title: 'X-ray',
    serviceValue: 'X-ray',
    shortDescription:
      'X-ray imaging services to assist in evaluating medical and orthopedic conditions.',
    detailedDescription:
      'X-ray imaging supports medical and orthopedic assessment of chest, skeletal, joint and spine conditions with detailed image review.',
    image: SERVICES_IMAGES.digitalXray,
    imageAlt: 'X-ray workstation displaying a clear chest radiograph',
    imagePosition: 'center 28%',
    icon: 'xray',
    features: ['Chest X-ray', 'Bone & Joint X-ray', 'Spine & Extremities'],
    additionalDetails: [
      'Chest radiography for respiratory and medical assessment',
      'Bone, joint and extremity radiographs for orthopedic evaluation',
      'Spine radiography as clinically advised by a physician',
    ],
    regulatoryNote:
      'X-ray imaging services operate subject to clinical indication, physician advice and applicable regulatory approvals.',
    route: '/services/x-ray',
    status: 'pending-approval',
    displayOnHomepage: true,
    sortOrder: 4,
  },
  {
    id: 'ecg',
    slug: 'ecg',
    shortLabel: 'ECG',
    title: 'ECG (Electrocardiography)',
    serviceValue: 'ECG (Electrocardiography)',
    shortDescription:
      'ECG records the electrical activity of the heart and assists in the evaluation of heart rhythm and cardiac abnormalities.',
    detailedDescription:
      'A quick, non-invasive 12-lead electrocardiography test recording cardiac electrical activity to assist physicians in evaluating heart rhythm and cardiac health.',
    image: SERVICES_IMAGES.ecgMachine,
    imageAlt: 'Clinical 12-lead ECG machine displaying a live cardiac rhythm waveform with electrode leads',
    imagePosition: 'center center',
    icon: 'ecg',
    features: ['Heart Rhythm Assessment', 'Electrical Activity Recording', 'Cardiac Evaluation'],
    additionalDetails: [
      'Non-invasive recording of heart electrical activity',
      'Evaluation of heart rhythm and rate patterns',
      'Support for routine cardiac assessment and pre-consultation review',
    ],
    route: '/services/ecg',
    status: 'available',
    displayOnHomepage: true,
    sortOrder: 5,
  },
  {
    id: '2d-echo',
    slug: '2d-echocardiography',
    shortLabel: '2D Echo',
    title: '2D Echocardiography',
    serviceValue: '2D Echocardiography',
    shortDescription:
      'Cardiac ultrasound examination used to evaluate the structure and function of the heart.',
    detailedDescription:
      'Non-invasive cardiac ultrasound imaging providing detailed visualization of cardiac chambers, valves, pumping efficiency and structural function.',
    image: SERVICES_IMAGES.echo2d,
    imageAlt: '2D echocardiography machine displaying a cardiac ultrasound examination scan',
    imagePosition: 'center center',
    icon: 'echo',
    features: [
      'Heart Chamber Assessment',
      'Pumping Function & Ejection Fraction',
      'Heart Valve Evaluation',
    ],
    additionalDetails: [
      'Evaluation of heart chamber dimensions and pumping function (Ejection Fraction)',
      'Assessment of heart valve structure and blood flow',
      'Evaluation of wall motion abnormalities',
      'Detection of other structural cardiac abnormalities',
    ],
    regulatoryNote:
      '2D Echocardiography is performed according to clinical indication, specialist availability and applicable regulatory approvals.',
    route: '/services/2d-echocardiography',
    status: 'pending-approval',
    displayOnHomepage: true,
    sortOrder: 6,
  },
  {
    id: 'pft',
    slug: 'pft',
    shortLabel: 'PFT',
    title: 'Pulmonary Function Test (PFT)',
    serviceValue: 'Pulmonary Function Test (PFT)',
    shortDescription:
      'Pulmonary function testing evaluates lung function and supports the assessment and monitoring of respiratory conditions.',
    detailedDescription:
      'Spirometry-based pulmonary function testing measures airflow and lung capacity to assist physicians in evaluating and monitoring respiratory conditions.',
    image: SERVICES_IMAGES.pftSpirometry,
    imageAlt: 'Clinical spirometry equipment and respiratory assessment monitor',
    imagePosition: 'center center',
    icon: 'pft',
    features: ['Lung Function Assessment', 'Respiratory Evaluation', 'Asthma & COPD Monitoring'],
    additionalDetails: [
      'Measurement of lung airflow and breathing capacity',
      'Support for clinical evaluation of persistent cough or breathlessness',
      'Ongoing respiratory monitoring for asthma and COPD as advised by your doctor',
    ],
    route: '/services/pulmonary-function-test',
    status: 'available',
    displayOnHomepage: true,
    sortOrder: 7,
  },
  {
    id: 'pharmacy',
    slug: 'pharmacy',
    shortLabel: 'Pharmacy',
    title: 'Pharmacy',
    serviceValue: 'Pharmacy',
    shortDescription:
      'Convenient access to prescribed medicines and selected healthcare products at the healthcare centre.',
    detailedDescription:
      'Planned on-site pharmacy support designed to provide convenient access to prescribed medicines and essential healthcare products alongside outpatient consultations.',
    image: SERVICES_IMAGES.pharmacy,
    imageAlt: 'Clean and organized pharmacy shelves stocked with healthcare products',
    imagePosition: 'center 25%',
    icon: 'pharmacy',
    features: ['Prescription Medicines', 'Commonly Prescribed Medicines', 'Healthcare Products'],
    additionalDetails: [
      'Access to prescribed medicines dispensed against valid medical prescriptions',
      'Selected commonly prescribed medicines and everyday healthcare products',
    ],
    regulatoryNote:
      'Pharmacy services and medicine availability remain subject to operational confirmation, stock availability and applicable pharmacy licensing requirements.',
    route: '/services/pharmacy',
    status: 'planned',
    displayOnHomepage: true,
    sortOrder: 8,
  },
  {
    id: 'day-care',
    slug: 'day-care',
    shortLabel: 'Day-care',
    title: 'Day-care Facilities',
    serviceValue: 'Day-care Facilities',
    shortDescription:
      'Planned facilities for appropriate medical observation and short-duration treatment, according to clinical suitability and operational availability.',
    detailedDescription:
      'Planned outpatient day-care facility intended for brief clinical observation and short-duration supervised treatments when clinically suitable.',
    image: SERVICES_IMAGES.daycare,
    imageAlt: 'Clean and comfortable day-care medical observation bay with natural lighting',
    imagePosition: 'center center',
    icon: 'day-care',
    features: ['Medical Observation', 'Short-duration Treatment', 'Patient Monitoring'],
    additionalDetails: [
      'Supervised outpatient medical observation for suitable cases',
      'Short-duration day-care treatment as advised by the consulting physician',
      'Attentive patient monitoring during the day-care visit',
    ],
    regulatoryNote:
      'Day-care is a planned outpatient facility subject to clinical suitability and operational availability. Upchar PLUS does not provide inpatient admission, ICU, emergency department or 24-hour monitoring services.',
    route: '/services/daycare',
    status: 'planned',
    displayOnHomepage: true,
    sortOrder: 9,
  },
];

const EN_PACKAGES: HealthPackage[] = [
  {
    id: 'basic-checkup',
    slug: 'basic-health-checkup',
    title: 'Basic Health Check\u2011up',
    description: 'A general health assessment supporting routine preventive healthcare.',
    serviceValue: 'Basic Health Check-up',
    image: SERVICES_IMAGES.pkgBasic,
    imageAlt: 'Clinical stethoscope and medical clipboard for routine health assessment',
    imagePosition: 'center center',
    icon: 'clipboard',
    price: null,
    investigations: [],
    availabilityNote:
      'Final test inclusions and package fees are being finalized and will be shared upon confirmation at our clinic reception.',
    status: 'planned',
    sortOrder: 1,
  },
  {
    id: 'comprehensive-checkup',
    slug: 'comprehensive-health-checkup',
    title: 'Comprehensive Health Check\u2011up',
    description: 'A broader assessment of important health parameters and overall wellness.',
    serviceValue: 'Comprehensive Health Check-up',
    image: SERVICES_IMAGES.pkgComprehensive,
    imageAlt: 'Physician reviewing preventive wellness assessment during a family consultation',
    imagePosition: 'center 22%',
    icon: 'shieldCheck',
    price: null,
    investigations: [],
    availabilityNote:
      'Package investigations and fees will be published once finalized. Please submit an enquiry to receive updates.',
    status: 'planned',
    sortOrder: 2,
  },
  {
    id: 'diabetes-checkup',
    slug: 'diabetes-health-checkup',
    title: 'Diabetes Health Check\u2011up',
    description: 'Focused health assessment supporting diabetes screening and monitoring.',
    serviceValue: 'Diabetes Health Check-up',
    image: SERVICES_IMAGES.pkgDiabetes,
    imageAlt: 'Blood glucose meter and test strips on a bright consultation surface',
    imagePosition: 'center center',
    icon: 'droplet',
    price: null,
    investigations: [],
    availabilityNote:
      'Specific diabetes screening parameters and package pricing will be confirmed at the reception desk.',
    status: 'planned',
    sortOrder: 3,
  },
  {
    id: 'cardiac-risk',
    slug: 'cardiac-risk-assessment',
    title: 'Cardiac Risk Assessment',
    description: 'Assessment of heart health and important cardiovascular risk factors.',
    serviceValue: 'Cardiac Risk Assessment',
    image: SERVICES_IMAGES.pkgCardiac,
    imageAlt: 'Clinical stethoscope beside a cardiac diagnostic waveform monitor',
    imagePosition: 'center center',
    icon: 'heartPulse',
    price: null,
    investigations: [],
    availabilityNote:
      'Cardiovascular screening test lists and package details will be shared upon operational confirmation.',
    status: 'planned',
    sortOrder: 4,
  },
  {
    id: 'senior-citizen',
    slug: 'senior-citizen-health-checkup',
    title: 'Senior Citizen Health Check\u2011up',
    description: 'A focused health assessment designed around the healthcare needs of older adults.',
    serviceValue: 'Senior Citizen Health Check-up',
    image: SERVICES_IMAGES.pkgSenior,
    imageAlt: 'Senior Indian couple smiling warmly during a preventive healthcare consultation',
    imagePosition: 'center 22%',
    icon: 'users',
    price: null,
    investigations: [],
    availabilityNote:
      'Senior wellness package parameters and fees will be confirmed at our clinic reception.',
    status: 'planned',
    sortOrder: 5,
  },
  {
    id: 'womens-health',
    slug: 'womens-health-checkup',
    title: "Women's Health Check\u2011up",
    description: "Preventive health assessment designed to support women's health and wellness.",
    serviceValue: "Women's Health Check-up",
    image: SERVICES_IMAGES.pkgWomens,
    imageAlt: 'Adult woman speaking comfortably with a physician during a preventive consultation',
    imagePosition: 'center 20%',
    icon: 'flower',
    price: null,
    investigations: [],
    availabilityNote:
      "Women's preventive check-up inclusions and fees will be shared once finalized.",
    status: 'planned',
    sortOrder: 6,
  },
];

const MR_SERVICES: MedicalService[] = [
  {
    ...EN_SERVICES[0],
    shortLabel: 'जनरल मेडिसिन',
    title: 'जनरल मेडिसिन आणि फिजिशियन सल्लामसलत',
    shortDescription:
      'प्रौढांसाठी सामान्य आणि दीर्घकालीन आजारांचे निदान, उपचार व व्यवस्थापनावर लक्ष केंद्रित करणारा सर्वसमावेशक वैद्यकीय सल्ला.',
    detailedDescription:
      'उपचार PLUS मधील फिजिशियन सल्लामसलतीमध्ये रुग्णाच्या लक्षणांची काळजीपूर्वक नोंद, क्लिनिकल तपासणी, आवश्यक निदान चाचण्या, वैयक्तिक उपचार योजना आणि नियमित पाठपुरावा यावर भर दिला जातो.',
    features: ['मधुमेह आणि उच्च रक्तदाब', 'थायरॉईड विकार', 'ताप आणि सामान्य वैद्यकीय काळजी'],
    additionalDetails: [
      'मधुमेह, उच्च रक्तदाब आणि थायरॉईड विकारांचे मूल्यांकन व नियमित व्यवस्थापन',
      'हृदयरोग जोखीम घटक, श्वसन व पचनसंस्थेच्या विकारांची तपासणी',
      'ताप, संसर्ग, मूत्रपिंड व यकृत संबंधित तक्रारींवर वैद्यकीय सल्ला',
      'प्रतिबंधात्मक आरोग्य मार्गदर्शन आणि सातत्यपूर्ण पाठपुरावा',
    ],
  },
  {
    ...EN_SERVICES[1],
    shortLabel: 'अल्ट्रासोनोग्राफी',
    title: 'अल्ट्रासोनोग्राफी (USG)',
    shortDescription:
      'अंतर्गत अवयवांचे मूल्यांकन आणि विविध आजारांच्या निदानास मदत करणारी सुरक्षित निदान तपासणी.',
    detailedDescription:
      'पोट, ओटीपोट, प्रसूती, स्त्रीरोग आणि मऊ ऊतींच्या तपासणीसाठी सुरक्षित व विना-किरणोत्सर्ग अल्ट्रासाऊंड निदान सुविधा.',
    features: ['संपूर्ण पोट व ओटीपोट (USG)', 'प्रसूती अल्ट्रासाऊंड', 'स्त्रीरोग अल्ट्रासाऊंड'],
    additionalDetails: [
      'संपूर्ण पोट आणि ओटीपोट अल्ट्रासाऊंड',
      'प्रसूती आणि स्त्रीरोग अल्ट्रासाऊंड',
      'KUB (मूत्रपिंड व मूत्राशय) अल्ट्रासाऊंड',
      'थायरॉईड आणि मऊ ऊती अल्ट्रासाऊंड',
    ],
    regulatoryNote:
      'सर्व अल्ट्रासोनोग्राफी तपासण्या वैद्यकीय सल्ल्यानुसार आणि लागू असलेल्या कायदेशीर नोंदणी व नियमांच्या अधीन राहून केल्या जातात.',
  },
  {
    ...EN_SERVICES[2],
    shortLabel: 'प्रयोगशाळा',
    title: 'प्रयोगशाळा सेवा (Laboratory)',
    shortDescription: 'निदान, आजाराचे निरीक्षण आणि प्रतिबंधात्मक आरोग्य तपासणीस मदत करणाऱ्या प्रयोगशाळा चाचण्या.',
    detailedDescription:
      'अचूक वैद्यकीय मूल्यमापन, दीर्घकालीन आजारांचे निरीक्षण आणि प्रतिबंधात्मक आरोग्य तपासणीसाठी विश्वसनीय पॅथॉलॉजी चाचण्या.',
    features: ['हेमॅटोलॉजी आणि CBC', 'मधुमेह आणि थायरॉईड चाचण्या', 'मूत्रपिंड व यकृत तपासणी'],
    additionalDetails: [
      'हेमॅटोलॉजी आणि CBC रक्त तपासणी',
      'मधुमेह तपासणी (रक्तातील साखर, HbA1c)',
      'थायरॉईड आणि लिपिड प्रोफाइल',
      'मूत्रपिंड (KFT), यकृत (LFT) आणि मूत्र तपासणी',
    ],
    regulatoryNote: 'चाचणीची उपलब्धता आणि अहवाल वेळापत्रक स्वागत कक्षातून निश्चित केले जाते.',
  },
  {
    ...EN_SERVICES[3],
    shortLabel: 'एक्स-रे',
    title: 'एक्स-रे (X-ray)',
    shortDescription: 'वैद्यकीय आणि अस्थिरोग स्थितीच्या मूल्यमापनास मदत करणारी एक्स-रे सुविधा.',
    detailedDescription:
      'छाती, हाडे, सांधे आणि पाठीच्या कण्याच्या स्पष्ट निदानासाठी एक्स-रे सुविधा.',
    features: ['छातीचा एक्स-रे', 'हाडे आणि सांध्यांचा एक्स-रे', 'पाठीचा कणा व अवयव'],
    additionalDetails: [
      'श्वसन आणि सामान्य तपासणीसाठी छातीचा एक्स-रे',
      'हाडे, सांधे आणि अस्थिरोग मूल्यमापनासाठी एक्स-रे',
      'डॉक्टरांच्या सल्ल्यानुसार पाठीच्या कण्याचा एक्स-रे',
    ],
    regulatoryNote: 'एक्स-रे सेवा वैद्यकीय सल्ल्यानुसार आणि लागू असलेल्या मंजुरींच्या अधीन कार्यरत राहतात.',
  },
  {
    ...EN_SERVICES[4],
    shortLabel: 'ईसीजी (ECG)',
    title: 'ईसीजी (Electrocardiography)',
    shortDescription:
      'हृदयाच्या विद्युत हालचालींची नोंद करून हृदयाची लय आणि हृदयविकारांच्या मूल्यमापनास मदत करते.',
    detailedDescription:
      'हृदयाची लय आणि विद्युत क्रियाकलाप तपासण्यासाठी जलद व सुरक्षित ईसीजी चाचणी.',
    features: ['हृदय लय तपासणी', 'विद्युत हालचाल नोंद', 'हृदय मूल्यांकन'],
    additionalDetails: [
      'हृदयाच्या विद्युत क्रियाकलापाची सुरक्षित नोंद',
      'हृदयाची गती आणि लय यांचे मूल्यमापन',
      'नियमित हृदय तपासणीसाठी निदान सहाय्य',
    ],
  },
  {
    ...EN_SERVICES[5],
    shortLabel: '2D इको',
    title: '2D इकोकार्डिओग्राफी',
    shortDescription: 'हृदयाची रचना आणि कार्यक्षमता तपासण्यासाठी हृदय अल्ट्रासाऊंड तपासणी.',
    detailedDescription:
      'हृदयाचे कप्पे, झडपा आणि रक्त पंप करण्याची क्षमता तपासण्यासाठी आधुनिक 2D इकोकार्डिओग्राफी.',
    features: ['हृदय कप्प्यांचे मूल्यांकन', 'पंपिंग क्षमता (Ejection Fraction)', 'हृदय झडप तपासणी'],
    additionalDetails: [
      'हृदयाचे कप्पे आणि पंपिंग क्षमतेचे मूल्यमापन',
      'हृदयाच्या झडपांचे कार्य आणि रक्तप्रवाह तपासणी',
      'हृदय स्नायूंच्या हालचाली व रचनात्मक बदलांचे निदान',
    ],
    regulatoryNote: '2D इको तपासणी वैद्यकीय सल्ला, तज्ज्ञ उपलब्धता आणि लागू मंजुरींच्या अधीन असते.',
  },
  {
    ...EN_SERVICES[6],
    shortLabel: 'पीएफटी (PFT)',
    title: 'फुफ्फुस कार्य तपासणी (PFT)',
    shortDescription:
      'फुफ्फुसांची कार्यक्षमता तपासण्यासाठी आणि श्वसन विकारांच्या निरीक्षणास मदत करणारी चाचणी.',
    detailedDescription:
      'दमा, सीओपीडी आणि श्वसनाच्या तक्रारींचे मूल्यमापन करण्यासाठी स्पायरोमेट्री आधारित फुफ्फुस तपासणी.',
    features: ['फुफ्फुस कार्य मूल्यांकन', 'श्वसन तपासणी', 'दमा आणि COPD निरीक्षण'],
    additionalDetails: [
      'श्वसन प्रवाह आणि फुफ्फुसांची क्षमता मोजणी',
      'दीर्घकालीन खोकला किंवा श्वासोच्छवासाच्या तक्रारींचे मूल्यांकन',
      'दमा आणि COPD साठी नियमित निरीक्षण',
    ],
  },
  {
    ...EN_SERVICES[7],
    shortLabel: 'फार्मसी',
    title: 'फार्मसी (औषधालय)',
    shortDescription: 'आरोग्य केंद्रातच डॉक्टरांनी लिहून दिलेली औषधे आणि निवडक आरोग्य उत्पादनांची सुविधा.',
    detailedDescription:
      'बाह्यरुग्ण तपासणीसोबतच वैद्यकीय सल्ल्यानुसार औषधे व आवश्यक आरोग्य उत्पादनांसाठी नियोजित औषधालय सुविधा.',
    features: ['प्रिस्क्रिप्शन औषधे', 'सामान्यतः आवश्यक औषधे', 'आरोग्य उत्पादने'],
    additionalDetails: [
      'वैध डॉक्टरांच्या चिठ्ठीनुसार औषधांची उपलब्धता',
      'निवडक दैनंदिन आरोग्य काळजी उत्पादने',
    ],
    regulatoryNote:
      'औषधालय सेवा व औषधांची उपलब्धता कार्यप्रारंभ, साठा आणि लागू फार्मसी नियमांच्या अधीन आहे.',
  },
  {
    ...EN_SERVICES[8],
    shortLabel: 'डे-केअर',
    title: 'डे-केअर सुविधा',
    shortDescription:
      'योग्य वैद्यकीय निरीक्षण आणि अल्पकालीन उपचारांसाठी क्लिनिकल योग्यतेनुसार नियोजित सुविधा.',
    detailedDescription:
      'डॉक्टरांच्या देखरेखीखाली अल्पकालीन बाह्यरुग्ण निरीक्षण व उपचारांसाठी नियोजित डे-केअर सुविधा.',
    features: ['वैद्यकीय निरीक्षण', 'अल्पकालीन उपचार', 'रुग्ण देखरेख'],
    additionalDetails: [
      'योग्य प्रकरणांमध्ये अल्पकालीन वैद्यकीय निरीक्षण',
      'डॉक्टरांच्या सल्ल्यानुसार अल्पकालीन डे-केअर उपचार',
    ],
    regulatoryNote:
      'डे-केअर ही नियोजित बाह्यरुग्ण सुविधा आहे. येथे रुग्णालयात दाखल करणे, आयसीयू, आपत्कालीन कक्ष किंवा २४ तास देखरेख सेवा उपलब्ध नाही.',
  },
];

const HI_SERVICES: MedicalService[] = [
  {
    ...EN_SERVICES[0],
    shortLabel: 'जनरल मेडिसिन',
    title: 'जनरल मेडिसिन एवं फिजिशियन परामर्श',
    shortDescription:
      'वयस्कों में सामान्य और दीर्घकालिक स्वास्थ्य स्थितियों के निदान, उपचार और प्रबंधन के लिए समग्र चिकित्सा परामर्श।',
    detailedDescription:
      'उपचार PLUS में चिकित्सक परामर्श के अंतर्गत विस्तृत क्लिनिकल जांच, उपयुक्त निदान परीक्षण, व्यक्तिगत उपचार और नियमित फॉलो-अप पर ध्यान दिया जाता है।',
    features: ['मधुमेह और उच्च रक्तचाप', 'थायरॉइड विकार', 'बुखार और सामान्य चिकित्सा देखभाल'],
    additionalDetails: [
      'मधुमेह, उच्च रक्तचाप और थायरॉइड विकारों का मूल्यांकन व प्रबंधन',
      'हृदय जोखिम कारक, श्वसन और पाचन संबंधी समस्याओं की जांच',
      'बुखार, संक्रमण, किडनी, लिवर और सामान्य चिकित्सा शिकायतों का परामर्श',
      'निवारक स्वास्थ्य देखभाल और नियमित फॉलो-अप मार्गदर्शन',
    ],
  },
  {
    ...EN_SERVICES[1],
    shortLabel: 'अल्ट्रासोनोग्राफी',
    title: 'अल्ट्रासोनोग्राफी (USG)',
    shortDescription:
      'आंतरिक अंगों के मूल्यांकन और विभिन्न स्वास्थ्य स्थितियों की जांच में सहायक सुरक्षित इमेजिंग सेवा।',
    detailedDescription:
      'पेट, पेल्विस, प्रसूति, स्त्रीरोग और सॉफ्ट टिश्यू के मूल्यांकन हेतु सुरक्षित गैर-आक्रामक अल्ट्रासाउंड जांच।',
    features: ['संपूर्ण पेट व पेल्विस', 'प्रसूति अल्ट्रासाउंड', 'स्त्रीरोग अल्ट्रासाउंड'],
    additionalDetails: [
      'संपूर्ण पेट और पेल्विस अल्ट्रासाउंड',
      'प्रसूति और स्त्रीरोग अल्ट्रासाउंड',
      'KUB, थायरॉइड एवं सॉफ्ट टिश्यू अल्ट्रासाउंड',
    ],
    regulatoryNote:
      'सभी अल्ट्रासोनोग्राफी जांचें चिकित्सकीय आवश्यकता एवं लागू वैधानिक पंजीकरण व नियमों के अधीन की जाती हैं।',
  },
  {
    ...EN_SERVICES[2],
    shortLabel: 'प्रयोगशाला',
    title: 'प्रयोगशाला सेवाएं (Laboratory)',
    shortDescription: 'निदान, रोग निगरानी और निवारक स्वास्थ्य देखभाल में सहायक प्रयोगशाला जांचें।',
    detailedDescription:
      'नैदानिक मूल्यांकन, नियमित स्वास्थ्य निगरानी और निवारक जांच के लिए विश्वसनीय पैथोलॉजी परीक्षण।',
    features: ['हेमैटोलॉजी और CBC', 'मधुमेह और थायरॉइड जांच', 'किडनी व लिवर फंक्शन'],
    additionalDetails: [
      'हेमैटोलॉजी और CBC रक्त परीक्षण',
      'मधुमेह (ब्लड शुगर, HbA1c), थायरॉइड और लिपिड प्रोफाइल',
      'किडनी (KFT), लिवर (LFT) और मूत्र परीक्षण',
    ],
    regulatoryNote: 'जांच की उपलब्धता और रिपोर्ट समय की पुष्टि रिसेप्शन डेस्क पर की जाती है।',
  },
  {
    ...EN_SERVICES[3],
    shortLabel: 'एक्स-रे',
    title: 'एक्स-रे (X-ray)',
    shortDescription: 'चिकित्सा और हड्डी-जोड़ संबंधी स्थितियों के मूल्यांकन में सहायक एक्स-रे।',
    detailedDescription:
      'छाती, हड्डियों, जोड़ों और रीढ़ के सटीक मूल्यांकन के लिए एक्स-रे सुविधा।',
    features: ['छाती का एक्स-रे', 'हड्डी व जोड़ एक्स-रे', 'रीढ़ और अंगों का एक्स-रे'],
    additionalDetails: [
      'श्वसन एवं सामान्य चिकित्सा मूल्यांकन हेतु चेस्ट एक्स-रे',
      'हड्डी, जोड़ और रीढ़ की एक्स-रे',
    ],
    regulatoryNote: 'एक्स-रे सेवाएं चिकित्सकीय परामर्श और लागू नियामक स्वीकृतियों के अधीन हैं।',
  },
  {
    ...EN_SERVICES[4],
    shortLabel: 'ईसीजी (ECG)',
    title: 'ईसीजी (Electrocardiography)',
    shortDescription:
      'हृदय की विद्युत गतिविधि दर्ज कर हृदय की लय और हृदय संबंधी असामान्यताओं के आकलन में सहायक।',
    detailedDescription:
      'हृदय की धड़कन की लय और विद्युत संकेतों का त्वरित, सुरक्षित 12-लीड ईसीजी परीक्षण।',
    features: ['हृदय लय आकलन', 'विद्युत गतिविधि रिकॉर्डिंग', 'हृदय मूल्यांकन'],
    additionalDetails: [
      'हृदय की विद्युत गतिविधि की गैर-आक्रामक रिकॉर्डिंग',
      'हृदय गति और लय पैटर्न का मूल्यांकन',
    ],
  },
  {
    ...EN_SERVICES[5],
    shortLabel: '2D इको',
    title: '2D इकोकार्डियोग्राफी',
    shortDescription: 'हृदय की संरचना और कार्यप्रणाली के मूल्यांकन के लिए हृदय अल्ट्रासाउंड जांच।',
    detailedDescription:
      'हृदय के कक्षों, वाल्व और पंपिंग क्षमता (इजेक्शन फ्रैक्शन) की विस्तृत अल्ट्रासाउंड जांच।',
    features: ['हृदय कक्ष मूल्यांकन', 'पंपिंग क्षमता एवं इजेक्शन फ्रैक्शन', 'हृदय वाल्व मूल्यांकन'],
    additionalDetails: [
      'हृदय कक्षों और पंपिंग क्षमता का आकलन',
      'हृदय वाल्व, वॉल मोशन और संरचनात्मक जांच',
    ],
    regulatoryNote: '2D इको जांच चिकित्सकीय परामर्श, विशेषज्ञ उपलब्धता और लागू स्वीकृतियों के अधीन है।',
  },
  {
    ...EN_SERVICES[6],
    shortLabel: 'पीएफटी (PFT)',
    title: 'पल्मोनरी फंक्शन टेस्ट (PFT)',
    shortDescription:
      'फेफड़ों की कार्यक्षमता का मूल्यांकन और श्वसन स्थितियों की निगरानी में सहायक परीक्षण।',
    detailedDescription:
      'अस्थमा, सीओपीडी और श्वसन समस्याओं के आकलन हेतु स्पाइरोमेट्री आधारित फेफड़ों की जांच।',
    features: ['फेफड़ों की क्षमता आकलन', 'श्वसन मूल्यांकन', 'अस्थमा एवं COPD निगरानी'],
    additionalDetails: [
      'फेफड़ों के वायु प्रवाह और श्वास क्षमता का मापन',
      'अस्थमा, सीओपीडी और श्वसन लक्षणों की नियमित निगरानी',
    ],
  },
  {
    ...EN_SERVICES[7],
    shortLabel: 'फार्मेसी',
    title: 'फार्मेसी',
    shortDescription: 'स्वास्थ्य केंद्र पर चिकित्सक द्वारा निर्धारित दवाओं और चुनिंदा स्वास्थ्य उत्पादों की सुविधा।',
    detailedDescription:
      'बाह्यरोगी परामर्श के साथ निर्धारित दवाओं और आवश्यक स्वास्थ्य उत्पादों के लिए नियोजित फार्मेसी सुविधा।',
    features: ['प्रिस्क्रिप्शन दवाएं', 'सामान्यतः निर्धारित दवाएं', 'स्वास्थ्य उत्पाद'],
    additionalDetails: [
      'वैध चिकित्सकीय पर्चे पर दवाओं की सुविधा',
      'चुनिंदा आवश्यक स्वास्थ्य देखभाल उत्पाद',
    ],
    regulatoryNote:
      'फार्मेसी सेवाएं और दवाओं की उपलब्धता संचालन पुष्टि, स्टॉक और लागू फार्मेसी नियमों के अधीन हैं।',
  },
  {
    ...EN_SERVICES[8],
    shortLabel: 'डे-केयर',
    title: 'डे-केयर सुविधाएं',
    shortDescription:
      'चिकित्सकीय उपयुक्तता और उपलब्धता के अनुसार उचित अवलोकन व अल्पकालिक उपचार के लिए नियोजित सुविधाएं।',
    detailedDescription:
      'उपयुक्त मामलों में चिकित्सकीय निगरानी के अंतर्गत अल्पकालिक उपचार और अवलोकन के लिए नियोजित डे-केयर सुविधा।',
    features: ['चिकित्सकीय अवलोकन', 'अल्पकालिक उपचार', 'रोगी निगरानी'],
    additionalDetails: [
      'उपयुक्त मामलों में अल्पकालिक बाह्यरोगी अवलोकन',
      'चिकित्सक की सलाह के अनुसार डे-केयर उपचार',
    ],
    regulatoryNote:
      'डे-केयर एक नियोजित बाह्यरोगी सुविधा है। यहां इनपेशेंट भर्ती, आईसीयू, आपातकालीन विभाग या 24-घंटे निगरानी उपलब्ध नहीं है।',
  },
];

export const SERVICES_CONTENT_BY_LANG: Record<ServicesLanguage, ServicesLocaleContent> = {
  en: {
    langLabel: 'EN',
    hero: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'Our Services',
      headingLine1: 'Our Medical &',
      headingLine2: 'Diagnostic Services',
      leadParagraph:
        'Comprehensive healthcare under one roof, with medical consultation, diagnostic investigations and patient-centred healthcare services.',
      supportingParagraph:
        'Explore our range of medical consultation, modern diagnostic facilities and patient support services designed to make healthcare accessible and convenient.',
      primaryButton: 'Book an Appointment',
      secondaryButton: 'Contact Us',
      imageAlt:
        'Illustrative sunlit modern medical diagnostic room with ultrasound equipment, teal examination couch and oak cabinetry',
    },
    glance: {
      labelLine1: 'All Our Services',
      labelLine2: 'at a Glance',
    },
    grid: {
      headingPrefix: 'Our Services at ',
      headingHighlight: 'Upchar PLUS',
      subtitle:
        'From physician consultation to diagnostic investigations and patient support, our services are designed to provide a convenient and comprehensive healthcare experience.',
      viewDetailsLabel: 'View Details',
    },
    ongoingCare: {
      headingPrefix: 'General Medicine & ',
      headingHighlight: 'Ongoing Care',
      subtitle:
        'Our physician consultation services focus on comprehensive clinical evaluation, appropriate investigations, individualized treatment and regular follow-up.',
      imageAlt:
        'Illustrative consultation showing an attentive physician listening and discussing ongoing care with an adult patient',
      areas: [
        { id: 'diabetes', label: 'Diabetes Mellitus', icon: 'droplet' },
        { id: 'hypertension', label: 'Hypertension', icon: 'heartPulse' },
        { id: 'thyroid', label: 'Thyroid Disorders', icon: 'shield' },
        { id: 'cardiovascular', label: 'Cardiovascular Risk Factors', icon: 'activity' },
        { id: 'fever-infections', label: 'Fever and Infections', icon: 'thermometer' },
        { id: 'respiratory', label: 'Respiratory Diseases', icon: 'wind' },
        { id: 'gastrointestinal', label: 'Gastrointestinal Disorders', icon: 'stomach' },
        { id: 'kidney', label: 'Kidney-related Medical Conditions', icon: 'kidney' },
        { id: 'liver', label: 'Liver Diseases', icon: 'liver' },
        { id: 'joint-general', label: 'Joint Pain & General Complaints', icon: 'bone' },
        { id: 'preventive', label: 'Preventive Healthcare', icon: 'leaf' },
      ],
    },
    whyChoose: {
      headingPrefix: 'Why Choose ',
      headingHighlight: 'Upchar PLUS',
      headingSuffix: ' for Services?',
      features: [
        {
          id: 'one-roof',
          title: 'Healthcare Under One Roof',
          description: 'Medical consultation and multiple diagnostic services at one location.',
          icon: 'building',
        },
        {
          id: 'modern-infra',
          title: 'Modern Diagnostic Infrastructure',
          description: 'Technology-supported diagnostic investigations.',
          icon: 'microscope',
        },
        {
          id: 'patient-centred',
          title: 'Patient-centred Approach',
          description: 'Individual attention and clear communication.',
          icon: 'users',
        },
        {
          id: 'convenient-inv',
          title: 'Convenient Investigations',
          description: 'Access to multiple diagnostic services at one centre.',
          icon: 'calendarCheck',
        },
        {
          id: 'preventive-care',
          title: 'Preventive Healthcare',
          description: 'Focus on early diagnosis, regular monitoring and health awareness.',
          icon: 'shieldHeart',
        },
        {
          id: 'continuity-care',
          title: 'Continuity of Care',
          description: 'Support through follow-up consultations and medical guidance.',
          icon: 'refresh',
        },
      ],
    },
    packages: {
      headingPrefix: 'Health Check-up Packages for a ',
      headingHighlight: 'Healthier You',
      subtitle:
        'Preventive health check-up categories designed to support different age groups and healthcare needs.',
      viewDetailsLabel: 'View Details',
      items: EN_PACKAGES,
    },
    journey: {
      headingPrefix: 'Your Care Journey ',
      headingHighlight: 'with Us',
      subtitle:
        'A simple, patient-friendly process for consultation, diagnostic investigations and continuing care.',
      imageAlt:
        'Friendly receptionist assisting a patient during appointment registration at a bright clinic reception desk',
      steps: [
        {
          number: '1',
          title: 'Book Your Appointment',
          description:
            'Contact the clinic or submit an appointment request for your required service.',
          icon: 'calendar',
        },
        {
          number: '2',
          title: 'Visit Our Centre',
          description:
            'Attend your scheduled consultation or diagnostic investigation, subject to availability.',
          icon: 'stethoscope',
        },
        {
          number: '3',
          title: 'Get Your Results',
          description:
            'Receive information about your investigations and report availability, where applicable.',
          icon: 'fileCheck',
        },
        {
          number: '4',
          title: 'Follow-up & Ongoing Care',
          description: 'Review your results and receive further medical guidance as advised.',
          icon: 'users',
        },
      ],
    },
    cta: {
      headingPrefix: 'Your Health. ',
      headingHighlight: 'Our Priority.',
      subtitle:
        'Book an appointment or contact our team to learn more about our medical and diagnostic services.',
      primaryButton: 'Book an Appointment',
      secondaryButton: 'Contact Us',
      imageAlt:
        'Dark teal stethoscope coiled beside a minimalist medical clipboard and pen on a bright white marble desk',
    },
    modal: {
      includedAreasHeading: 'Key Service Areas',
      additionalDetailsHeading: 'Clinical Scope & Details',
      statusLabelAvailable: 'Core Service',
      statusLabelPlanned: 'Planned Facility',
      statusLabelPending: 'Subject to Regulatory Approval',
      bookServiceButton: 'Request Appointment',
      enquirePackageButton: 'Enquire About Package',
      closeLabel: 'Close details',
      packageNoteHeading: 'Availability & Finalization Note',
    },
    services: EN_SERVICES,
  },
  mr: {
    langLabel: 'मराठी',
    hero: {
      breadcrumbHome: 'मुख्यपृष्ठ',
      breadcrumbCurrent: 'आमच्या सेवा',
      headingLine1: 'आमच्या वैद्यकीय व',
      headingLine2: 'निदान सेवा',
      leadParagraph:
        'एकाच छताखाली वैद्यकीय सल्लामसलत, आधुनिक निदान तपासण्या आणि रुग्णकेंद्री आरोग्यसेवा.',
      supportingParagraph:
        'आरोग्यसेवा सुलभ आणि सोयीस्कर बनवण्यासाठी तयार केलेल्या आमच्या वैद्यकीय व निदान सुविधांची माहिती पहा.',
      primaryButton: 'अपॉइंटमेंट बुक करा',
      secondaryButton: 'संपर्क साधा',
      imageAlt: 'आधुनिक निदान कक्ष आणि अल्ट्रासाऊंड उपकरणे',
    },
    glance: {
      labelLine1: 'सर्व सेवा',
      labelLine2: 'एका दृष्टिक्षेपात',
    },
    grid: {
      headingPrefix: 'उपचार PLUS मधील ',
      headingHighlight: 'आमच्या सेवा',
      subtitle:
        'डॉक्टरांच्या सल्लामसलतीपासून ते निदान तपासण्या आणि रुग्ण सहाय्यापर्यंत, सोयीस्कर व सर्वसमावेशक आरोग्य अनुभव.',
      viewDetailsLabel: 'तपशील पहा',
    },
    ongoingCare: {
      headingPrefix: 'जनरल मेडिसिन आणि ',
      headingHighlight: 'नियमित काळजी',
      subtitle:
        'आमच्या फिजिशियन सल्लामसलत सेवा सर्वसमावेशक तपासणी, योग्य निदान चाचण्या, वैयक्तिक उपचार आणि नियमित पाठपुराव्यावर आधारित आहेत.',
      imageAlt: 'रुग्णाच्या तक्रारी काळजीपूर्वक ऐकणारे डॉक्टर',
      areas: [
        { id: 'diabetes', label: 'मधुमेह (Diabetes)', icon: 'droplet' },
        { id: 'hypertension', label: 'उच्च रक्तदाब', icon: 'heartPulse' },
        { id: 'thyroid', label: 'थायरॉईड विकार', icon: 'shield' },
        { id: 'cardiovascular', label: 'हृदयरोग जोखीम घटक', icon: 'activity' },
        { id: 'fever-infections', label: 'ताप आणि संसर्ग', icon: 'thermometer' },
        { id: 'respiratory', label: 'श्वसन विकार', icon: 'wind' },
        { id: 'gastrointestinal', label: 'पचनसंस्थेचे विकार', icon: 'stomach' },
        { id: 'kidney', label: 'मूत्रपिंड संबंधित तक्रारी', icon: 'kidney' },
        { id: 'liver', label: 'यकृत विकार', icon: 'liver' },
        { id: 'joint-general', label: 'सांधेदुखी व सामान्य तक्रारी', icon: 'bone' },
        { id: 'preventive', label: 'प्रतिबंधात्मक आरोग्यसेवा', icon: 'leaf' },
      ],
    },
    whyChoose: {
      headingPrefix: 'सेवांसाठी ',
      headingHighlight: 'उपचार PLUS',
      headingSuffix: ' का निवडावे?',
      features: [
        {
          id: 'one-roof',
          title: 'एकाच छताखाली आरोग्यसेवा',
          description: 'एकाच ठिकाणी वैद्यकीय सल्ला आणि विविध निदान सुविधा.',
          icon: 'building',
        },
        {
          id: 'modern-infra',
          title: 'आधुनिक निदान सुविधा',
          description: 'तंत्रज्ञानाधारित विश्वसनीय निदान तपासण्या.',
          icon: 'microscope',
        },
        {
          id: 'patient-centred',
          title: 'रुग्णकेंद्री दृष्टिकोन',
          description: 'प्रत्येक रुग्णाकडे वैयक्तिक लक्ष आणि स्पष्ट संवाद.',
          icon: 'users',
        },
        {
          id: 'convenient-inv',
          title: 'सोयीस्कर तपासण्या',
          description: 'एकाच केंद्रात अनेक निदान तपासण्यांची सोय.',
          icon: 'calendarCheck',
        },
        {
          id: 'preventive-care',
          title: 'प्रतिबंधात्मक आरोग्यसेवा',
          description: 'लवकर निदान, नियमित निरीक्षण आणि आरोग्य जागरूकता.',
          icon: 'shieldHeart',
        },
        {
          id: 'continuity-care',
          title: 'सातत्यपूर्ण काळजी',
          description: 'पाठपुरावा सल्लामसलत आणि वैद्यकीय मार्गदर्शनाची साथ.',
          icon: 'refresh',
        },
      ],
    },
    packages: {
      headingPrefix: 'निरोगी आयुष्यासाठी ',
      headingHighlight: 'आरोग्य तपासणी पॅकेजेस',
      subtitle: 'विविध वयोगट आणि आरोग्य गरजांसाठी प्रतिबंधात्मक आरोग्य तपासणी श्रेणी.',
      viewDetailsLabel: 'तपशील पहा',
      items: EN_PACKAGES.map((pkg, idx) => {
        const mrLabels = [
          {
            title: 'बेसिक हेल्थ चेक-अप',
            desc: 'नियमित प्रतिबंधात्मक काळजीसाठी सामान्य आरोग्य तपासणी.',
          },
          {
            title: 'सर्वसमावेशक हेल्थ चेक-अप',
            desc: 'महत्त्वाचे आरोग्य घटक आणि संपूर्ण आरोग्याचे सविस्तर मूल्यांकन.',
          },
          {
            title: 'मधुमेह आरोग्य तपासणी',
            desc: 'मधुमेह तपासणी आणि नियमित निरीक्षणासाठी विशेष मूल्यांकन.',
          },
          {
            title: 'हृदय जोखीम मूल्यांकन',
            desc: 'हृदयाचे आरोग्य आणि महत्त्वाच्या जोखीम घटकांचे परीक्षण.',
          },
          {
            title: 'ज्येष्ठ नागरिक हेल्थ चेक-अप',
            desc: 'ज्येष्ठ नागरिकांच्या आरोग्य गरजांसाठी विशेष प्रतिबंधात्मक तपासणी.',
          },
          {
            title: 'महिला आरोग्य तपासणी',
            desc: 'महिलांच्या आरोग्य आणि तंदुरुस्तीसाठी प्रतिबंधात्मक तपासणी.',
          },
        ];
        return {
          ...pkg,
          title: mrLabels[idx].title,
          description: mrLabels[idx].desc,
          availabilityNote:
            'पॅकेजमधील चाचण्या आणि शुल्क अंतिम झाल्यावर स्वागत कक्षात जाहीर केले जातील.',
        };
      }),
    },
    journey: {
      headingPrefix: 'आमच्यासोबत तुमचा ',
      headingHighlight: 'आरोग्य प्रवास',
      subtitle: 'सल्लामसलत, निदान तपासण्या आणि नियमित काळजीसाठी सोपी, रुग्णस्नेही प्रक्रिया.',
      imageAlt: 'स्वच्छ स्वागत कक्षात रुग्णाची नोंदणी करणारे कर्मचारी',
      steps: [
        {
          number: '1',
          title: 'अपॉइंटमेंट बुक करा',
          description: 'तुमच्या आवश्यक सेवेसाठी क्लिनिकशी संपर्क साधा किंवा विनंती नोंदवा.',
          icon: 'calendar',
        },
        {
          number: '2',
          title: 'केंद्राला भेट द्या',
          description: 'उपलब्धतेनुसार नियोजित सल्लामसलत किंवा तपासणीसाठी या.',
          icon: 'stethoscope',
        },
        {
          number: '3',
          title: 'अहवाल मिळवा',
          description: 'तुमच्या तपासण्या व अहवाल उपलब्धतेची माहिती मिळवा.',
          icon: 'fileCheck',
        },
        {
          number: '4',
          title: 'पाठपुरावा व नियमित काळजी',
          description: 'अहवालांचे पुनरावलोकन करून पुढील वैद्यकीय मार्गदर्शन मिळवा.',
          icon: 'users',
        },
      ],
    },
    cta: {
      headingPrefix: 'तुमचे आरोग्य. ',
      headingHighlight: 'आमचे प्राधान्य.',
      subtitle: 'आमच्या वैद्यकीय व निदान सेवांबद्दल अधिक माहितीसाठी किंवा अपॉइंटमेंटसाठी संपर्क साधा.',
      primaryButton: 'अपॉइंटमेंट बुक करा',
      secondaryButton: 'संपर्क साधा',
      imageAlt: 'तपासणी टेबलावर स्टेथोस्कोप आणि मेडिकल क्लिपबोर्ड',
    },
    modal: {
      includedAreasHeading: 'प्रमुख सेवा क्षेत्रे',
      additionalDetailsHeading: 'वैद्यकीय व्याप्ती व तपशील',
      statusLabelAvailable: 'मुख्य सेवा',
      statusLabelPlanned: 'नियोजित सुविधा',
      statusLabelPending: 'नियामक मंजुरीच्या अधीन',
      bookServiceButton: 'अपॉइंटमेंटची विनंती करा',
      enquirePackageButton: 'पॅकेजसाठी चौकशी करा',
      closeLabel: 'तपशील बंद करा',
      packageNoteHeading: 'उपलब्धता सूचना',
    },
    services: MR_SERVICES,
  },
  hi: {
    langLabel: 'हिन्दी',
    hero: {
      breadcrumbHome: 'होम',
      breadcrumbCurrent: 'हमारी सेवाएं',
      headingLine1: 'हमारी चिकित्सा एवं',
      headingLine2: 'निदान सेवाएं',
      leadParagraph:
        'एक ही छत के नीचे चिकित्सा परामर्श, आधुनिक निदान जांचें और रोगी-केंद्रित स्वास्थ्य सेवाएं।',
      supportingParagraph:
        'स्वास्थ्य देखभाल को सुलभ और सुविधाजनक बनाने के लिए तैयार हमारी चिकित्सा परामर्श और निदान सेवाओं को जानें।',
      primaryButton: 'अपॉइंटमेंट बुक करें',
      secondaryButton: 'संपर्क करें',
      imageAlt: 'आधुनिक निदान कक्ष और अल्ट्रासाउंड उपकरण',
    },
    glance: {
      labelLine1: 'सभी सेवाएं',
      labelLine2: 'एक नज़र में',
    },
    grid: {
      headingPrefix: 'उपचार PLUS की ',
      headingHighlight: 'हमारी सेवाएं',
      subtitle:
        'चिकित्सक परामर्श से लेकर निदान जांच और रोगी सहयोग तक, सुविधाजनक और समग्र स्वास्थ्य सेवा अनुभव।',
      viewDetailsLabel: 'विवरण देखें',
    },
    ongoingCare: {
      headingPrefix: 'जनरल मेडिसिन एवं ',
      headingHighlight: 'निरंतर देखभाल',
      subtitle:
        'हमारी फिजिशियन परामर्श सेवाएं समग्र क्लिनिकल मूल्यांकन, उपयुक्त जांच, व्यक्तिगत उपचार और नियमित फॉलो-अप पर केंद्रित हैं।',
      imageAlt: 'परामर्श के दौरान रोगी की बात ध्यान से सुनते चिकित्सक',
      areas: [
        { id: 'diabetes', label: 'मधुमेह (Diabetes)', icon: 'droplet' },
        { id: 'hypertension', label: 'उच्च रक्तचाप', icon: 'heartPulse' },
        { id: 'thyroid', label: 'थायरॉइड विकार', icon: 'shield' },
        { id: 'cardiovascular', label: 'हृदय जोखिम कारक', icon: 'activity' },
        { id: 'fever-infections', label: 'बुखार और संक्रमण', icon: 'thermometer' },
        { id: 'respiratory', label: 'श्वसन रोग', icon: 'wind' },
        { id: 'gastrointestinal', label: 'पाचन संबंधी विकार', icon: 'stomach' },
        { id: 'kidney', label: 'किडनी संबंधी स्थितियां', icon: 'kidney' },
        { id: 'liver', label: 'लिवर रोग', icon: 'liver' },
        { id: 'joint-general', label: 'जोड़ों का दर्द व सामान्य शिकायतें', icon: 'bone' },
        { id: 'preventive', label: 'निवारक स्वास्थ्य देखभाल', icon: 'leaf' },
      ],
    },
    whyChoose: {
      headingPrefix: 'सेवाओं के लिए ',
      headingHighlight: 'उपचार PLUS',
      headingSuffix: ' क्यों चुनें?',
      features: [
        {
          id: 'one-roof',
          title: 'एक ही छत के नीचे स्वास्थ्य सेवा',
          description: 'एक ही स्थान पर चिकित्सा परामर्श और अनेक निदान सेवाएं।',
          icon: 'building',
        },
        {
          id: 'modern-infra',
          title: 'आधुनिक निदान अवसंरचना',
          description: 'प्रौद्योगिकी-सहायता प्राप्त विश्वसनीय निदान जांचें।',
          icon: 'microscope',
        },
        {
          id: 'patient-centred',
          title: 'रोगी-केंद्रित दृष्टिकोण',
          description: 'व्यक्तिगत ध्यान और स्पष्ट संवाद।',
          icon: 'users',
        },
        {
          id: 'convenient-inv',
          title: 'सुविधाजनक जांचें',
          description: 'एक ही केंद्र में अनेक निदान सेवाओं की सुलभता।',
          icon: 'calendarCheck',
        },
        {
          id: 'preventive-care',
          title: 'निवारक स्वास्थ्य सेवा',
          description: 'समय पर निदान, नियमित निगरानी और स्वास्थ्य जागरूकता।',
          icon: 'shieldHeart',
        },
        {
          id: 'continuity-care',
          title: 'देखभाल की निरंतरता',
          description: 'फॉलो-अप परामर्श और चिकित्सकीय मार्गदर्शन के माध्यम से सहयोग।',
          icon: 'refresh',
        },
      ],
    },
    packages: {
      headingPrefix: 'स्वस्थ जीवन के लिए ',
      headingHighlight: 'हेल्थ चेक-अप पैकेज',
      subtitle: 'विभिन्न आयु वर्गों और स्वास्थ्य आवश्यकताओं के लिए निवारक स्वास्थ्य जांच श्रेणियां।',
      viewDetailsLabel: 'विवरण देखें',
      items: EN_PACKAGES.map((pkg, idx) => {
        const hiLabels = [
          {
            title: 'बेसिक हेल्थ चेक-अप',
            desc: 'नियमित निवारक देखभाल के लिए सामान्य स्वास्थ्य मूल्यांकन।',
          },
          {
            title: 'समग्र हेल्थ चेक-अप',
            desc: 'महत्वपूर्ण स्वास्थ्य मानकों और समग्र कल्याण का व्यापक मूल्यांकन।',
          },
          {
            title: 'मधुमेह हेल्थ चेक-अप',
            desc: 'मधुमेह की जांच और नियमित निगरानी के लिए केंद्रित परीक्षण।',
          },
          {
            title: 'हृदय जोखिम मूल्यांकन',
            desc: 'हृदय स्वास्थ्य और महत्वपूर्ण हृदय जोखिम कारकों का आकलन।',
          },
          {
            title: 'वरिष्ठ नागरिक हेल्थ चेक-अप',
            desc: 'वरिष्ठ नागरिकों की स्वास्थ्य आवश्यकताओं के अनुरूप विशेष जांच।',
          },
          {
            title: 'महिला स्वास्थ्य चेक-अप',
            desc: 'महिलाओं के स्वास्थ्य और कल्याण हेतु निवारक स्वास्थ्य जांच।',
          },
        ];
        return {
          ...pkg,
          title: hiLabels[idx].title,
          description: hiLabels[idx].desc,
          availabilityNote:
            'पैकेज की जांचें और शुल्क अंतिम रूप दिए जाने के बाद क्लिनिक रिसेप्शन पर साझा किए जाएंगे।',
        };
      }),
    },
    journey: {
      headingPrefix: 'हमारे साथ आपकी ',
      headingHighlight: 'स्वास्थ्य यात्रा',
      subtitle: 'परामर्श, निदान जांच और निरंतर देखभाल के लिए एक सरल, रोगी-अनुकूल प्रक्रिया।',
      imageAlt: 'आधुनिक रिसेप्शन पर रोगी पंजीकरण में सहायता करती रिसेप्शनिस्ट',
      steps: [
        {
          number: '1',
          title: 'अपॉइंटमेंट बुक करें',
          description: 'आवश्यक सेवा के लिए क्लिनिक से संपर्क करें या अपॉइंटमेंट अनुरोध भेजें।',
          icon: 'calendar',
        },
        {
          number: '2',
          title: 'हमारे केंद्र आएं',
          description: 'उपलब्धता के अनुसार निर्धारित परामर्श या निदान जांच के लिए आएं।',
          icon: 'stethoscope',
        },
        {
          number: '3',
          title: 'अपनी रिपोर्ट प्राप्त करें',
          description: 'अपनी जांच और रिपोर्ट उपलब्धता के बारे में जानकारी प्राप्त करें।',
          icon: 'fileCheck',
        },
        {
          number: '4',
          title: 'फॉलो-अप व निरंतर देखभाल',
          description: 'अपनी रिपोर्ट की समीक्षा करें और चिकित्सकीय मार्गदर्शन प्राप्त करें।',
          icon: 'users',
        },
      ],
    },
    cta: {
      headingPrefix: 'आपका स्वास्थ्य। ',
      headingHighlight: 'हमारी प्राथमिकता।',
      subtitle: 'हमारी चिकित्सा और निदान सेवाओं के बारे में अधिक जानने या अपॉइंटमेंट के लिए संपर्क करें।',
      primaryButton: 'अपॉइंटमेंट बुक करें',
      secondaryButton: 'संपर्क करें',
      imageAlt: 'परामर्श डेस्क पर स्टेथोस्कोप और मेडिकल क्लिपबोर्ड',
    },
    modal: {
      includedAreasHeading: 'प्रमुख सेवा क्षेत्र',
      additionalDetailsHeading: 'चिकित्सकीय विवरण',
      statusLabelAvailable: 'मुख्य सेवा',
      statusLabelPlanned: 'नियोजित सुविधा',
      statusLabelPending: 'नियामक स्वीकृति के अधीन',
      bookServiceButton: 'अपॉइंटमेंट का अनुरोध करें',
      enquirePackageButton: 'पैकेज के बारे में पूछें',
      closeLabel: 'विवरण बंद करें',
      packageNoteHeading: 'उपलब्धता सूचना',
    },
    services: HI_SERVICES,
  },
};
