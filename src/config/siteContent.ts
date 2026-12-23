export interface NavSubItem {
  id: string;
  label: string;
  href: string;
  description?: string;
}

export interface NavItem {
  id: string;
  label: string;
  href: string;
  children?: NavSubItem[];
}

export interface QuickServiceItem {
  id: string;
  label: string;
  icon: 'stethoscope' | 'scan' | 'flask' | 'xray' | 'heartPulse' | 'wind';
  serviceValue: string;
}

export interface ServiceCardItem {
  id: string;
  title: string;
  shortLabel: string;
  serviceValue: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
  icon:
    | 'consultation'
    | 'usg'
    | 'pathology'
    | 'xray'
    | 'ecg'
    | 'echo'
    | 'pft'
    | 'pharmacy'
    | 'daycare';
  subFeatures: {
    label: string;
    lines?: [string, string];
    icon:
      | 'stethoscope'
      | 'thermometer'
      | 'heartPulse'
      | 'scan'
      | 'baby'
      | 'shieldCheck'
      | 'testTube'
      | 'droplets'
      | 'activity'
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
      | 'bedDouble'
      | 'clock'
      | 'monitorCheck';
  }[];
}

export interface WhyFeatureItem {
  id: string;
  title: string;
  icon: 'doctors' | 'diagnostic' | 'hygiene' | 'personalized' | 'services' | 'convenient';
}

export interface FacilityItem {
  id: string;
  label: string;
  icon: 'opd' | 'imaging' | 'daycare' | 'cardiac' | 'lab' | 'pharmacy';
}

export interface HealthPackageItem {
  id: string;
  title: string;
  description: string;
  serviceValue: string;
  visualType: 'photo' | 'cardiac' | 'diabetes' | 'fullbody';
  image?: string;
  imageAlt: string;
  imagePosition?: string;
  icon: 'clipboard' | 'shield' | 'droplet' | 'heart' | 'senior' | 'women';
}

export interface FaqItemData {
  id: string;
  question: string;
  answer: string;
}

export interface HealthArticleItem {
  id: string;
  title: string;
  excerpt: string;
  visualType: 'bp' | 'nutrition' | 'checkups' | 'glucose';
  readTime: string;
  keyTakeaways: string[];
  body: string[];
}

export const SITE_IMAGES = {
  heroReception: '/src/assets/images/hero_modern_reception_1797140277955.webp',
  ultrasoundRoom: '/src/assets/images/ultrasound_diagnostic_room_1797111188638.webp',
  clinicalConsultation: '/src/assets/images/clinical_consultation_desk_1797111189078.webp',
  pathologyLab: '/src/assets/images/pathology_lab_samples_1797111189184.webp',
  patientCareRoom: '/src/assets/images/modern_patient_care_room_1797111190535.webp',
  basicCheckup: '/src/assets/images/basic_health_checkup_1797111190426.webp',
  servicePathologyLab: '/src/assets/images/service_pathology_lab_1797145655215.webp',
  serviceCardiacLung: '/src/assets/images/service_cardiac_lung_1797145657705.webp',
  serviceFamilyCare: '/src/assets/images/service_family_care_1797145657934.webp',
  serviceDigitalXray: '/src/assets/images/service_digital_xray_1797147378440.webp',
  service2DEcho: '/src/assets/images/service_2d_echo_1797147382385.webp',
  servicePftSpirometry: '/src/assets/images/service_pft_spirometry_1797147381668.webp',
  serviceModernPharmacy: '/src/assets/images/service_modern_pharmacy_1797147383028.webp',
  packageDiabetesCheckup: '/src/assets/images/package_diabetes_checkup_1797147413469.webp',
  packageSeniorCitizen: '/src/assets/images/package_senior_citizen_1797147412774.webp',
  packageWomensHealth: '/src/assets/images/package_womens_health_1797147413559.webp',
} as const;

export const CLINIC_INFO = {
  name: 'Upchar PLUS',
  marathiName: 'उपचार',
  subtitle: 'POLYCLINIC & DIAGNOSTIC CENTER',
  tagline: 'YOUR HEALTH PARTNER FOR A BETTER TOMORROW',
  address:
    'Shop No. 1, 2 & 3, Ground Floor, Shri Sai Krupa Residency, Mhasrul–Peth Link Road, Mhasrul, Nashik – 422003, Maharashtra, India.',
  email: 'care@upcharplus.com',
  timings: 'Working Hours: To be announced',
  phoneDisplay: 'Pending confirmation',
  copyright: '© 2025 Upchar PLUS Polyclinic & Diagnostic Centre. All Rights Reserved.',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '/' },
  {
    id: 'about',
    label: 'About',
    href: '/about-us',
    children: [
      {
        id: 'about-us',
        label: 'About Upchar PLUS',
        href: '/about-us',
        description: 'Our vision, mission & patient-centred care',
      },
      {
        id: 'leadership',
        label: 'Leadership & Management',
        href: '/our-team',
        description: 'Founders, administration & operations team',
      },
    ],
  },
  { id: 'services', label: 'Services', href: '/services' },
  { id: 'diagnostics', label: 'Diagnostics', href: '/diagnostics' },
  { id: 'facilities', label: 'Facilities', href: '/facilities' },
  { id: 'packages', label: 'Health Checkup', href: '/health-checkup-packages' },
  { id: 'faqs', label: 'FAQs', href: '/faqs' },
  { id: 'contact', label: 'Contact', href: '/contact-us' },
];

export const HERO_CONTENT = {
  eyebrow: 'WELCOME TO',
  headingLine1: 'Your Health.',
  headingLine2: 'Our Priority',
  description:
    'Comprehensive, patient-focused healthcare with advanced facilities, expert doctors and a caring team.',
  primaryCta: 'Book Appointment',
  secondaryCta: 'Meet Our Doctors',
} as const;

// Clinic-approved quick services preserving the exact 6-item floating strip design
export const QUICK_SERVICES: QuickServiceItem[] = [
  { id: 'general-medicine', label: 'General Medicine', icon: 'stethoscope', serviceValue: 'General Medicine' },
  { id: 'usg', label: 'Ultrasonography (USG)', icon: 'scan', serviceValue: 'Ultrasonography (USG)' },
  { id: 'lab-tests', label: 'Laboratory Tests', icon: 'flask', serviceValue: 'Pathology & Lab Tests' },
  { id: 'digital-xray', label: 'X-ray', icon: 'xray', serviceValue: 'X-ray' },
  { id: 'ecg-echo', label: 'ECG & 2D Echo', icon: 'heartPulse', serviceValue: 'ECG & 2D Echo' },
  { id: 'pft', label: 'PFT (Lung Test)', icon: 'wind', serviceValue: 'PFT (Lung Test)' },
];

export const ABOUT_CONTENT = {
  eyebrow: 'A TRUSTED NAME IN CARE',
  headingLine1: 'Comprehensive Healthcare',
  headingLine2: 'Under One Roof',
  description:
    'Upchar PLUS brings together medical expertise, modern technology and a patient-first approach to deliver complete and compassionate care for you and your family, all under one roof.',
  features: [
    {
      id: 'doctors',
      title: 'Experienced Doctors',
      description: 'A skilled and caring medical team',
      icon: 'doctors' as const,
    },
    {
      id: 'facilities',
      title: 'Advanced Facilities',
      description: 'Modern technology for accurate care',
      icon: 'facilities' as const,
    },
    {
      id: 'patient-centric',
      title: 'Patient-Centric Approach',
      description: 'Compassionate, safe and reliable care',
      icon: 'patient' as const,
    },
  ],
};

export const SERVICES_CONTENT = {
  headingPrefix: 'Our Medical & ',
  headingHighlight: 'Diagnostic Services',
  subtitle: 'Comprehensive medical consultation and advanced diagnostic services under one roof.',
  introText:
    'Explore our range of medical consultation, diagnostic investigations and healthcare facilities designed to support your health at every stage.',
  overviewTitle: 'All Our Services at a Glance',
  cards: [
    {
      id: 'general-medicine',
      title: 'General Medicine & Physician Consultation',
      shortLabel: 'General Medicine',
      serviceValue: 'General Medicine',
      description:
        'Comprehensive medical consultation for diagnosis, treatment and management of common and chronic medical conditions.',
      image: SITE_IMAGES.clinicalConsultation,
      imageAlt: 'Physician conducting a clinical consultation with a patient at Upchar PLUS',
      imagePosition: 'center 25%',
      icon: 'consultation',
      subFeatures: [
        { label: 'Diabetes & Hypertension', lines: ['Diabetes &', 'Hypertension'], icon: 'heartPulse' },
        { label: 'Thyroid Disorders', lines: ['Thyroid', 'Disorders'], icon: 'activity' },
        { label: 'Fever & General Medical Conditions', lines: ['Fever & General', 'Conditions'], icon: 'thermometer' },
      ],
    },
    {
      id: 'ultrasonography',
      title: 'Ultrasonography (USG)',
      shortLabel: 'USG',
      serviceValue: 'Ultrasonography (USG)',
      description:
        'Non-invasive ultrasound examinations to evaluate internal organs and support the diagnosis of various medical conditions.',
      image: SITE_IMAGES.ultrasoundRoom,
      imageAlt: 'Modern ultrasonography console and diagnostic room at Upchar PLUS',
      imagePosition: 'center center',
      icon: 'usg',
      subFeatures: [
        { label: 'Whole Abdomen & Pelvis', lines: ['Whole Abdomen', '& Pelvis'], icon: 'scan' },
        { label: 'Obstetric Ultrasound', lines: ['Obstetric', 'Ultrasound'], icon: 'baby' },
        { label: 'Gynecological Ultrasound', lines: ['Gynecological', 'Ultrasound'], icon: 'shieldCheck' },
      ],
    },
    {
      id: 'laboratory-services',
      title: 'Laboratory Services',
      shortLabel: 'Laboratory Tests',
      serviceValue: 'Laboratory Services',
      description:
        'Reliable laboratory investigations supporting disease detection, health monitoring and preventive healthcare.',
      image: SITE_IMAGES.servicePathologyLab,
      imageAlt: 'Pathology laboratory specialist holding a labeled blood sample tube beside microscope',
      imagePosition: 'center center',
      icon: 'pathology',
      subFeatures: [
        { label: 'Hematology & CBC', lines: ['Hematology', '& CBC'], icon: 'testTube' },
        { label: 'Diabetes & Thyroid Tests', lines: ['Diabetes &', 'Thyroid Tests'], icon: 'droplets' },
        { label: 'Kidney & Liver Function', lines: ['Kidney & Liver', 'Function'], icon: 'activity' },
      ],
    },
    {
      id: 'digital-xray',
      title: 'X-ray',
      shortLabel: 'X-ray',
      serviceValue: 'X-ray',
      description:
        'X-ray imaging services for the evaluation of bones, joints, chest and other medical conditions.',
      image: SITE_IMAGES.serviceDigitalXray,
      imageAlt: 'Modern X-ray radiography suite at Upchar PLUS',
      imagePosition: 'center center',
      icon: 'xray',
      subFeatures: [
        { label: 'Chest X-ray', lines: ['Chest', 'X-ray'], icon: 'xray' },
        { label: 'Bone & Joint X-ray', lines: ['Bone & Joint', 'X-ray'], icon: 'bone' },
        { label: 'Spine & Extremities', lines: ['Spine &', 'Extremities'], icon: 'layers' },
      ],
    },
    {
      id: 'ecg',
      title: 'ECG (Electrocardiography)',
      shortLabel: 'ECG',
      serviceValue: 'ECG (Electrocardiography)',
      description:
        'ECG investigations to record the electrical activity of the heart and assist in evaluating heart rhythm and cardiac abnormalities.',
      image: SITE_IMAGES.serviceCardiacLung,
      imageAlt: 'Stethoscope beside live cardiac ECG monitor waveform at Upchar PLUS',
      imagePosition: 'center center',
      icon: 'ecg',
      subFeatures: [
        { label: 'Heart Rhythm Assessment', lines: ['Heart Rhythm', 'Assessment'], icon: 'heartPulse' },
        { label: 'Electrical Activity Recording', lines: ['Electrical', 'Activity'], icon: 'activity' },
        { label: 'Cardiac Evaluation', lines: ['Cardiac', 'Evaluation'], icon: 'heart' },
      ],
    },
    {
      id: '2d-echo',
      title: '2D Echocardiography',
      shortLabel: '2D Echo',
      serviceValue: '2D Echocardiography',
      description:
        'Cardiac ultrasound examination to evaluate the structure and functioning of the heart.',
      image: SITE_IMAGES.service2DEcho,
      imageAlt: '2D Echocardiography cardiac color Doppler ultrasound screen and transducer',
      imagePosition: 'center center',
      icon: 'echo',
      subFeatures: [
        { label: 'Heart Chamber Assessment', lines: ['Heart Chamber', 'Assessment'], icon: 'heart' },
        { label: 'Pumping Function & Ejection Fraction', lines: ['Pumping &', 'Ejection Fraction'], icon: 'gauge' },
        { label: 'Heart Valve Evaluation', lines: ['Heart Valve', 'Evaluation'], icon: 'heartPulse' },
      ],
    },
    {
      id: 'pft',
      title: 'Pulmonary Function Test (PFT)',
      shortLabel: 'PFT',
      serviceValue: 'Pulmonary Function Test (PFT)',
      description:
        'Pulmonary function testing to evaluate lung function and support the assessment of respiratory conditions.',
      image: SITE_IMAGES.servicePftSpirometry,
      imageAlt: 'Pulmonary Function Test spirometer and respiratory flow-volume diagnostic display',
      imagePosition: 'center center',
      icon: 'pft',
      subFeatures: [
        { label: 'Lung Function Assessment', lines: ['Lung Function', 'Assessment'], icon: 'lungs' },
        { label: 'Respiratory Evaluation', lines: ['Respiratory', 'Evaluation'], icon: 'wind' },
        { label: 'Asthma & COPD Monitoring', lines: ['Asthma & COPD', 'Monitoring'], icon: 'activity' },
      ],
    },
    {
      id: 'pharmacy',
      title: 'Pharmacy',
      shortLabel: 'Pharmacy',
      serviceValue: 'Pharmacy',
      description:
        'Convenient access to prescribed medicines and selected healthcare products at the healthcare centre.',
      image: SITE_IMAGES.serviceModernPharmacy,
      imageAlt: 'Clean modern in-house clinic pharmacy counter with organized medicine shelves',
      imagePosition: 'center center',
      icon: 'pharmacy',
      subFeatures: [
        { label: 'Prescription Medicines', lines: ['Prescription', 'Medicines'], icon: 'pill' },
        { label: 'Commonly Prescribed Medicines', lines: ['Commonly', 'Prescribed'], icon: 'clipboard' },
        { label: 'Healthcare Products', lines: ['Healthcare', 'Products'], icon: 'packageCheck' },
      ],
    },
    {
      id: 'daycare-facilities',
      title: 'Day-care Facilities',
      shortLabel: 'Day-care Facilities',
      serviceValue: 'Day-care Facilities',
      description:
        'Short-duration medical care and observation for patients according to clinical suitability and operational availability.',
      image: SITE_IMAGES.patientCareRoom,
      imageAlt: 'Clean bright day-care observation and patient recovery room at Upchar PLUS',
      imagePosition: 'center center',
      icon: 'daycare',
      subFeatures: [
        { label: 'Medical Observation', lines: ['Medical', 'Observation'], icon: 'monitorCheck' },
        { label: 'Short-duration Treatment', lines: ['Short-duration', 'Treatment'], icon: 'clock' },
        { label: 'Patient Monitoring', lines: ['Patient', 'Monitoring'], icon: 'bedDouble' },
      ],
    },
  ] as ServiceCardItem[],
};

export const MARQUEE_ITEMS: string[] = [
  'EXPERT DOCTORS',
  'MODERN FACILITIES',
  'ACCURATE DIAGNOSIS',
  'COMPASSIONATE CARE',
  'PATIENT-FIRST APPROACH',
];

export const WHY_CHOOSE_CONTENT = {
  eyebrow: 'WHY UPCHAR PLUS',
  headingLine1: 'A Patient-Centered',
  headingLine2: 'Approach to',
  headingLine3: 'Better Health',
  description: 'Beyond treatment, we focus on your comfort, safety and long-term well-being.',
  primaryCta: 'Book Appointment',
  secondaryCta: 'Learn More',
  features: [
    { id: 'exp-doctors', title: 'Experienced & Compassionate Doctors', icon: 'doctors' },
    { id: 'adv-tech', title: 'Advanced Diagnostic Technology', icon: 'diagnostic' },
    { id: 'safe-hygienic', title: 'Safe, Hygienic & Modern Facilities', icon: 'hygiene' },
    { id: 'personalized', title: 'Personalized & Holistic Treatment Plans', icon: 'personalized' },
    { id: 'wide-range', title: 'Wide & Reliable Range of Services', icon: 'services' },
    { id: 'convenient', title: 'Convenient & Patient-Friendly Care', icon: 'convenient' },
  ] as WhyFeatureItem[],
};

export const FACILITIES_CONTENT = {
  eyebrow: 'OUR FACILITIES',
  headingLine1: 'Modern Facilities for',
  headingLine2: 'Complete Care',
  description:
    'A comfortable, safe and technology-enabled environment designed to support accurate diagnosis, effective treatment and faster recovery.',
  gallery: {
    main: {
      src: SITE_IMAGES.patientCareRoom,
      alt: 'Bright modern patient daycare and observation room at Upchar PLUS',
    },
    upperRight: {
      src: SITE_IMAGES.ultrasoundRoom,
      alt: 'Dedicated ultrasonography and diagnostic imaging room at Upchar PLUS',
    },
    lowerRight: {
      src: SITE_IMAGES.pathologyLab,
      alt: 'Modern on-site pathology laboratory with microscope and sample testing station',
    },
  },
  items: [
    { id: 'opd', label: 'OPD Consultation', icon: 'opd' },
    { id: 'imaging', label: 'Diagnostic & Imaging', icon: 'imaging' },
    { id: 'daycare', label: 'Daycare Observation', icon: 'daycare' },
    { id: 'cardiac', label: 'ECG & Cardiac Care', icon: 'cardiac' },
    { id: 'lab', label: 'Laboratory Services', icon: 'lab' },
    { id: 'pharmacy', label: 'Pharmacy Support', icon: 'pharmacy' },
  ] as FacilityItem[],
};

export const HEALTH_PACKAGES_CONTENT = {
  eyebrow: 'HEALTH CHECK-UP PACKAGES',
  headingPrefix: 'Preventive Care for a ',
  headingHighlight: 'Healthier You',
  subtitle:
    'Preventive health check-up packages designed for early detection, regular monitoring and better health management.',
  introText:
    'Choose from our preventive health check-up categories designed to support different age groups and healthcare needs.',
  packages: [
    {
      id: 'basic',
      title: 'Basic Health Check-up',
      description: 'Essential investigations for an overview of general health and routine health assessment.',
      serviceValue: 'Basic Health Check-up',
      visualType: 'photo',
      image: SITE_IMAGES.basicCheckup,
      imageAlt: 'Clinical stethoscope and preventive health assessment checklist for Basic Health Check-up',
      imagePosition: 'center center',
      icon: 'clipboard',
    },
    {
      id: 'comprehensive',
      title: 'Comprehensive Health Check-up',
      description:
        'A broader health evaluation designed to assess important health parameters and support overall wellness.',
      serviceValue: 'Comprehensive Health Check-up',
      visualType: 'photo',
      image: SITE_IMAGES.serviceFamilyCare,
      imageAlt: 'Physician reviewing preventive health assessment with a family at Upchar PLUS',
      imagePosition: 'center 22%',
      icon: 'shield',
    },
    {
      id: 'diabetes',
      title: 'Diabetes Health Check-up',
      description: 'Focused health screening to support diabetes assessment, monitoring and ongoing management.',
      serviceValue: 'Diabetes Health Check-up',
      visualType: 'photo',
      image: SITE_IMAGES.packageDiabetesCheckup,
      imageAlt: 'Blood glucose meter and test strips on clean medical consultation surface',
      imagePosition: 'center center',
      icon: 'droplet',
    },
    {
      id: 'cardiac',
      title: 'Cardiac Risk Assessment',
      description: 'Health assessment focused on cardiovascular health and important cardiac risk factors.',
      serviceValue: 'Cardiac Risk Assessment',
      visualType: 'photo',
      image: SITE_IMAGES.serviceCardiacLung,
      imageAlt: 'Diagnostic stethoscope and cardiac ECG waveform monitor for Cardiac Risk Assessment',
      imagePosition: 'center center',
      icon: 'heart',
    },
    {
      id: 'senior-citizen',
      title: 'Senior Citizen Health Check-up',
      description: 'A focused preventive health assessment designed around the healthcare needs of older adults.',
      serviceValue: 'Senior Citizen Health Check-up',
      visualType: 'photo',
      image: SITE_IMAGES.packageSeniorCitizen,
      imageAlt: 'Doctor speaking warmly with a senior couple during a preventive health check-up consultation',
      imagePosition: 'center 22%',
      icon: 'senior',
    },
    {
      id: 'womens-health',
      title: "Women's Health Check-up",
      description: "Preventive health screening and assessment designed to support women's health and wellness.",
      serviceValue: "Women's Health Check-up",
      visualType: 'photo',
      image: SITE_IMAGES.packageWomensHealth,
      imageAlt: "Female physician consulting with a woman patient during a Women's Health Check-up",
      imagePosition: 'center 20%',
      icon: 'women',
    },
  ] as HealthPackageItem[],
};

export const APPOINTMENT_CONTENT = {
  eyebrow: 'SCHEDULE YOUR VISIT',
  headingLine1: 'Book Your',
  headingLine2: 'Appointment',
  description:
    'Quick, easy and convenient booking for OPD consultations, diagnostic scans and preventive health check-ups at Upchar PLUS.',
  formEyebrow: 'ONLINE BOOKING REQUEST',
  formTitle: 'Patient Appointment Form',
  formSubtitle: 'Choose your appointment type, department, and preferred date. Our reception team will call to confirm your slot.',
  highlights: [
    {
      id: 'callback',
      title: 'Prompt Reception Confirmation',
      description: 'Confirmed slot details shared directly by our clinic desk.',
    },
    {
      id: 'under-one-roof',
      title: 'OPD & Diagnostics Together',
      description: 'Consultations, lab tests, USG, X-ray, ECG & 2D Echo in one visit.',
    },
    {
      id: 'location',
      title: 'Mhasrul–Peth Link Road, Nashik',
      description: 'Ground floor, Shri Sai Krupa Residency for easy patient access.',
    },
  ],
  submitLabel: 'Request Appointment',
  confirmationNote: 'Our reception team will contact you to confirm your appointment.',
} as const;

export const FAQ_CONTENT = {
  eyebrow: 'FAQ',
  headingLine1: 'Frequently',
  headingLine2: 'Asked',
  headingLine3: 'Questions',
  description: 'Find quick answers to common questions about our services, appointments and facilities.',
  items: [
    {
      id: 'book-appointment',
      question: 'How can I book an appointment?',
      answer:
        'You can submit an appointment request directly through the booking form on this page by choosing your preferred service and date. Our reception team in Mhasrul, Nashik will contact you promptly to confirm your consultation slot.',
    },
    {
      id: 'services-provided',
      question: 'What services does Upchar PLUS provide?',
      answer:
        'Upchar PLUS offers General Medicine and specialist OPD consultations alongside on-site diagnostics including Ultrasonography (USG), X-ray, Pathology & Lab Tests, ECG, 2D Echo, PFT (Lung Test), and preventive health check-up packages.',
    },
    {
      id: 'health-packages',
      question: 'Do you offer health check-up packages?',
      answer:
        'Yes. We offer structured preventive packages including Basic Health Check-up, Cardiac Risk Assessment, Diabetes Health Check-up, and Comprehensive Health Check-up. Our reception desk can share fasting preparation guidance when confirming your visit.',
    },
    {
      id: 'onsite-diagnostics',
      question: 'Are diagnostic tests available on-site?',
      answer:
        'Yes, core diagnostic services—including blood sample collection, pathology lab testing, Ultrasonography (USG), X-ray, ECG, 2D Echo, and PFT—are available under one roof for seamless coordination with your consulting doctor.',
    },
    {
      id: 'consultation-timings',
      question: 'What are the consultation timings?',
      answer:
        'OPD consultations and diagnostic services operate Monday through Saturday with morning and evening sessions. Because specialist availability varies by day, please request an appointment online or confirm exact timings with our Mhasrul clinic reception before visiting.',
    },
  ] as FaqItemData[],
};

export const HEALTH_AWARENESS_CONTENT = {
  headingPrefix: 'Stay Informed, Stay ',
  headingHighlight: 'Healthy',
  subtitle: 'Health tips, updates and wellness advice to help you and your family live healthier.',
  articles: [
    {
      id: 'blood-pressure',
      title: 'How to Keep Your Blood Pressure in Check',
      excerpt: 'Simple lifestyle tips to maintain healthy blood pressure levels.',
      visualType: 'bp',
      readTime: '3 min read',
      keyTakeaways: [
        'Monitor readings consistently at rest, ideally at the same time each morning.',
        'Reduce excess dietary sodium by choosing freshly cooked meals over packaged foods.',
        'Aim for 30 minutes of brisk walking most days of the week.',
      ],
      body: [
        'High blood pressure often develops quietly without noticeable symptoms, which is why routine measurement during regular check-ups is essential for protecting heart and kidney health.',
        'Small, steady adjustments—limiting salty snacks, staying hydrated, managing daily stress, and keeping regular follow-ups with your physician—can make a measurable difference over time.',
        'If you already take prescribed blood pressure medication, take it on schedule and discuss any home readings with your doctor before changing doses.',
      ],
    },
    {
      id: 'healthy-eating',
      title: 'Healthy Eating for a Stronger You',
      excerpt: 'Nutrition tips, balanced diet ideas and healthy habits for better well-being.',
      visualType: 'nutrition',
      readTime: '4 min read',
      keyTakeaways: [
        'Fill half your plate with seasonal vegetables and fiber-rich greens.',
        'Pair complex carbohydrates with lean proteins such as pulses, curd, eggs, or nuts.',
        'Keep meal timings steady to support digestion and stable energy levels.',
      ],
      body: [
        'A balanced everyday meal plan does not require restrictive trends. Building meals around whole grains, colorful vegetables, pulses, and healthy fats supports immunity and long-term metabolic health.',
        'Cutting back on sugary beverages and refined snacks helps avoid afternoon energy crashes and reduces long-term cardiovascular and diabetes risk.',
        'During preventive consultations, our doctors can help tailor practical dietary habits suited to your family routine and lab findings.',
      ],
    },
    {
      id: 'regular-checkups',
      title: 'The Importance of Regular Check-ups',
      excerpt: 'Why preventive check-ups matter for early detection and long-term health.',
      visualType: 'checkups',
      readTime: '3 min read',
      keyTakeaways: [
        'Routine screening detects silent changes in blood sugar, lipids, and thyroid levels early.',
        'Annual baseline tests make it easier for doctors to spot meaningful health trends.',
        'Early intervention is gentler, simpler, and more effective than treating late symptoms.',
      ],
      body: [
        'Preventive healthcare shifts the focus from reacting to illness toward staying well. Many common conditions—including diabetes, hypertension, and lipid imbalances—begin gradually years before symptoms appear.',
        'Periodic check-ups combining a physical consultation with essential blood and imaging screenings give you clarity and peace of mind for yourself and your family.',
        'Book a preventive check-up at Upchar PLUS to review your baseline health markers with an experienced physician.',
      ],
    },
    {
      id: 'daily-glucose-habits',
      title: 'Everyday Habits for Steady Blood Sugar',
      excerpt: 'Practical daily routines to support healthy HbA1c and metabolic balance.',
      visualType: 'glucose',
      readTime: '3 min read',
      keyTakeaways: [
        'A short 10–15 minute walk after meals helps moderate post-meal glucose rises.',
        'Include high-fiber vegetables and protein at breakfast to stay satisfied longer.',
        'Track fasting blood sugar and HbA1c at intervals recommended by your physician.',
      ],
      body: [
        'Steady blood sugar depends on the combined rhythm of nutrition, physical activity, restorative sleep, and regular diagnostic follow-up.',
        'Even light movement after lunch or dinner improves insulin sensitivity and supports steady energy throughout the day.',
        'Our Diabetes Health Check-up and clinical consultations help you monitor HbA1c and build sustainable, realistic daily targets.',
      ],
    },
    {
      id: 'respiratory-wellness',
      title: 'Caring for Your Lungs Year-Round',
      excerpt: 'Simple breathing habits and when to consider a Pulmonary Function Test (PFT).',
      visualType: 'checkups',
      readTime: '3 min read',
      keyTakeaways: [
        'Persistent shortness of breath or cough deserves an early clinical evaluation.',
        'Indoor ventilation and avoiding smoke exposure help protect long-term lung capacity.',
        'A non-invasive PFT (Lung Test) provides clear measurements of respiratory health.',
      ],
      body: [
        'Seasonal dust, urban pollution, and allergies can gradually affect breathing comfort even in otherwise active adults.',
        'Simple habits—staying active, avoiding tobacco smoke, and addressing lingering coughs early—help keep airways resilient.',
        'At Upchar PLUS, our on-site PFT (Lung Test) and physician consultations support accurate diagnosis and personalized care.',
      ],
    },
  ] as HealthArticleItem[],
};

export const FOOTER_CONTENT = {
  description: 'Compassionate, reliable and patient-focused healthcare for you and your family.',
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'About Us', href: '/about-us' },
    { label: 'Leadership & Management', href: '/our-team' },
    { label: 'Services', href: '/services' },
    { label: 'Diagnostic Centre', href: '/diagnostics' },
    { label: 'Health Check-up Packages', href: '/health-checkup-packages' },
    { label: 'Facilities', href: '/facilities' },
    { label: 'FAQs', href: '/faqs' },
    { label: 'Contact Us', href: '/contact-us' },
  ],
  servicesLinks: [
    { label: 'OPD Consultation', href: '/services' },
    { label: 'Diagnostic Tests', href: '/diagnostics' },
    { label: 'Radiology & Imaging', href: '/diagnostics/x-ray' },
    { label: 'Pathology & Lab Tests', href: '/diagnostics/laboratory' },
    { label: 'Preventive Health Checkups', href: '/health-checkup-packages' },
  ],
};
