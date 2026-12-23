import type { SiteLanguage } from '../context/LanguageContext';

export type PatientInfoLanguage = SiteLanguage;

export type InvestigationIconName =
  | 'blood-tests'
  | 'ultrasonography'
  | 'digital-x-ray'
  | 'ecg'
  | 'echocardiography'
  | 'pft';

export type QuickNavIconName =
  | 'calendar'
  | 'flask'
  | 'checklist'
  | 'visit'
  | 'report'
  | 'heartPulse';

export type LifestyleIconName =
  | 'diet'
  | 'activity'
  | 'routine'
  | 'sleep'
  | 'prevention'
  | 'wellbeing';

export interface InvestigationCategory {
  id: string;
  title: string;
  preparationInstructions: string[];
  isClinicallyApproved: boolean;
}

export interface InvestigationPreparationItem {
  id: string;
  slug: string;
  tabLabel: string;
  title: string;
  description: string;
  icon: InvestigationIconName;
  image: string;
  imageAlt: string;
  instructions: string[];
  importantNote: string;
  categories?: InvestigationCategory[];
  categoriesHeading?: string;
  isClinicallyApproved: boolean;
  isVisible: boolean;
  sortOrder: number;
  lastReviewedAt?: string;
}

export interface PatientChecklistItem {
  id: string;
  label: string;
}

export interface PatientJourneyStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  icon: 'book' | 'register' | 'consult' | 'investigations' | 'followup';
}

export interface LifestyleGuidanceItem {
  id: string;
  title: string;
  description: string;
  icon: LifestyleIconName;
}

export interface AppointmentProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface PatientInfoLocaleContent {
  breadcrumb: {
    home: string;
    current: string;
  };
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageAlt: string;
    floatingLabel: string;
  };
  quickNav: {
    id: string;
    anchor: string;
    label: string;
    icon: QuickNavIconName;
  }[];
  appointmentGuidance: {
    heading: string;
    subtitle: string;
    methods: {
      online: { title: string; description: string; actionLabel: string };
      phone: { title: string; description: string; actionLabel: string };
      whatsapp: { title: string; description: string; actionLabel: string };
    };
    unavailableNotice: {
      phone: string;
      whatsapp: string;
      contactCta: string;
      bookOnlineCta: string;
    };
    processHeading: string;
    processNote: string;
    steps: AppointmentProcessStep[];
  };
  investigationsSection: {
    heading: string;
    subtitle: string;
    checklistLabel: string;
    importantLabel: string;
    printLabel: string;
    printClinicSubtitle: string;
    printPreparedForNote: string;
    unapprovedCategoryFallback: string;
    expandCategoryHint: string;
    items: InvestigationPreparationItem[];
  };
  checklistSection: {
    heading: string;
    subtitle: string;
    progressTemplate: string; // uses {checked} and {total}
    resetLabel: string;
    privacyNote: string;
    imageAlt: string;
    items: PatientChecklistItem[];
  };
  journeySection: {
    heading: string;
    subtitle: string;
    note: string;
    steps: PatientJourneyStep[];
  };
  reportsSection: {
    heading: string;
    introduction: string;
    imageAlt: string;
    items: string[];
    contactReceptionLabel: string;
  };
  lifestyleSection: {
    heading: string;
    subtitle: string;
    ctaLabel: string;
    items: LifestyleGuidanceItem[];
  };
  resourcesSection: {
    heading: string;
    subtitle: string;
    soonLabel: string;
    items: {
      id: 'faqs' | 'gallery' | 'health-awareness';
      title: string;
      description: string;
      href: string;
      isEnabled: boolean;
    }[];
  };
  assistanceCta: {
    heading: string;
    description: string;
    whatsappButtonLabel: string;
    fallbackButtonLabel: string;
  };
}

export const PATIENT_INFO_ASSETS = {
  heroConsult: '/src/assets/images/patient_info_hero_consult_1797241033788.webp',
  beforeVisitDesk: '/src/assets/images/patient_info_stethoscope_desk_1797241038359.webp',
  reportsHandover: '/src/assets/images/patient_info_medical_report_1797241036366.webp',
  investigations: {
    bloodTests: '/src/assets/images/pathology_lab_samples_1797111189184.webp',
    ultrasonography: '/src/assets/images/ultrasound_diagnostic_room_1797111188638.webp',
    digitalXray: '/src/assets/images/service_digital_xray_1797147378440.webp',
    ecg: '/src/assets/images/services_ecg_machine_1797152013773.webp',
    echocardiography: '/src/assets/images/service_2d_echo_1797147382385.webp',
    pft: '/src/assets/images/service_pft_spirometry_1797147381668.webp',
  },
} as const;

export const patientPageMotion = {
  duration: {
    heading: 0.9,
    paragraph: 0.65,
    image: 1.1,
    card: 0.75,
    timeline: 0.65,
    tab: 0.3,
    hover: 0.25,
  },
  stagger: {
    headingLines: 0.1,
    cards: 0.12,
    checklist: 0.06,
    timeline: 0.15,
  },
  easing: {
    heading: 'power4.out',
    standard: 'power3.out',
    image: 'power2.out',
  },
  scroll: {
    revealStart: 'top 88%',
    scrub: 0.8,
  },
} as const;

export const UNAPPROVED_CATEGORY_FALLBACK_EN =
  'Please confirm preparation requirements with our healthcare team before your visit.';

const UNAPPROVED_CATEGORY_FALLBACK_MR =
  'कृपया भेटीपूर्वी आमच्या आरोग्यसेवा टीमकडून तयारीच्या सूचनांची खात्री करून घ्या.';

const UNAPPROVED_CATEGORY_FALLBACK_HI =
  'कृपया अपनी विज़िट से पहले हमारी स्वास्थ्य सेवा टीम से तैयारी संबंधी निर्देशों की पुष्टि कर लें।';

export const PATIENT_INFO_CONTENT_BY_LANG: Record<PatientInfoLanguage, PatientInfoLocaleContent> = {
  en: {
    breadcrumb: {
      home: 'Home',
      current: 'Patient Information',
    },
    hero: {
      eyebrow: 'Patient Information',
      headingLine1: 'A Complete Guide for',
      headingLine2: 'Your Visit.',
      description:
        'Helpful information to plan your appointment, prepare for diagnostic tests and make your visit to Upchar PLUS smooth and well-organized.',
      primaryCta: 'Book an Appointment',
      secondaryCta: 'Explore Patient Guide',
      imageAlt: 'Doctor communicating clearly with a patient in a bright clinical consultation room',
      floatingLabel: 'Patient-first clinical guidance',
    },
    quickNav: [
      { id: 'book-appointment', anchor: '#book-appointment', label: 'Appointment Guide', icon: 'calendar' },
      { id: 'investigation-preparation', anchor: '#investigation-preparation', label: 'Investigation Preparation', icon: 'flask' },
      { id: 'before-your-visit', anchor: '#before-your-visit', label: 'Before Your Visit', icon: 'checklist' },
      { id: 'during-your-visit', anchor: '#during-your-visit', label: 'During Your Visit', icon: 'visit' },
      { id: 'reports-follow-up', anchor: '#reports-follow-up', label: 'Reports & Follow-up', icon: 'report' },
      { id: 'health-lifestyle', anchor: '#health-lifestyle', label: 'Health & Lifestyle', icon: 'heartPulse' },
    ],
    appointmentGuidance: {
      heading: 'How to Book an Appointment',
      subtitle: 'Choose a convenient way to request your visit with us.',
      methods: {
        online: {
          title: 'Online',
          description: 'Use the Book Appointment button in the website header.',
          actionLabel: 'Request online',
        },
        phone: {
          title: 'Phone',
          description: 'Contact our reception team for appointment assistance.',
          actionLabel: 'Call reception',
        },
        whatsapp: {
          title: 'WhatsApp',
          description: 'Send a message to our reception team.',
          actionLabel: 'Message on WhatsApp',
        },
      },
      unavailableNotice: {
        phone:
          'Official clinic reception phone numbers will be announced shortly. Please submit an online appointment request or contact us via care@upcharplus.com.',
        whatsapp:
          'Official clinic WhatsApp support will be announced shortly. Please submit an online appointment request or send an enquiry on our Contact Us page.',
        contactCta: 'Go to Contact Us',
        bookOnlineCta: 'Request Online Appointment',
      },
      processHeading: 'Simple Appointment Process',
      processNote:
        'Submitting an appointment request does not confirm your slot automatically. Confirmation is shared by our reception team based on availability.',
      steps: [
        {
          number: '01',
          title: 'Choose Your Service',
          description:
            'Select the medical consultation, diagnostic investigation or health check-up you wish to enquire about.',
        },
        {
          number: '02',
          title: 'Share Your Details',
          description:
            'Provide your name, contact number, required service and preferred date.',
        },
        {
          number: '03',
          title: 'Confirm Your Appointment',
          description:
            'Our reception team will contact you to confirm availability and appointment details.',
        },
        {
          number: '04',
          title: 'Visit Our Centre',
          description:
            'Visit Upchar PLUS according to the confirmed appointment information.',
        },
      ],
    },
    investigationsSection: {
      heading: 'Prepare for Your Investigation',
      subtitle:
        'Select your investigation to find relevant preparation information and important instructions.',
      checklistLabel: 'General Preparation Guidance',
      importantLabel: 'Important:',
      printLabel: 'Print Instructions',
      printClinicSubtitle: 'UPCHAR PLUS POLYCLINIC & DIAGNOSTIC CENTRE · Mhasrul, Nashik',
      printPreparedForNote:
        'General patient guidance. Always follow investigation-specific instructions confirmed by our healthcare team or your treating clinician.',
      unapprovedCategoryFallback: UNAPPROVED_CATEGORY_FALLBACK_EN,
      expandCategoryHint: 'Select an examination category to view guidance status',
      items: [
        {
          id: 'blood-tests',
          slug: 'blood-tests',
          tabLabel: 'Blood Tests',
          title: 'Laboratory & Blood Investigations',
          description:
            'Preparation requirements depend on the specific laboratory investigation. Confirm the required tests and preparation instructions before visiting the centre.',
          icon: 'blood-tests',
          image: PATIENT_INFO_ASSETS.investigations.bloodTests,
          imageAlt: 'Clinical pathology laboratory sample collection tubes and testing workspace',
          instructions: [
            'Confirm the exact investigations before visiting.',
            'Ask whether fasting or any other preparation is required.',
            'Carry relevant previous reports if requested.',
            'Share your current medication information with the healthcare team when requested.',
            'Follow the preparation instructions provided for your specific investigation.',
          ],
          importantNote:
            'Preparation requirements differ between investigations. Confirm your specific instructions with the healthcare team before your visit.',
          categoriesHeading: 'Laboratory Investigation Categories',
          categories: [
            { id: 'hematology', title: 'Hematology', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'diabetes-investigations', title: 'Diabetes Investigations', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'kidney-function', title: 'Kidney Function', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'liver-function', title: 'Liver Function', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'thyroid-profile', title: 'Thyroid Profile', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'other-blood-investigations', title: 'Other Investigations', preparationInstructions: [], isClinicallyApproved: false },
          ],
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 1,
        },
        {
          id: 'ultrasonography',
          slug: 'ultrasonography',
          tabLabel: 'USG',
          title: 'Ultrasonography (USG) Preparation',
          description:
            'Different ultrasound examinations may have different preparation requirements depending on the area being examined and clinical indications.',
          icon: 'ultrasonography',
          image: PATIENT_INFO_ASSETS.investigations.ultrasonography,
          imageAlt: 'Modern ultrasonography machine inside a clean clinical examination room',
          instructions: [
            'Confirm the exact type of ultrasound examination.',
            'Obtain examination-specific preparation instructions from reception or the clinical team.',
            'Carry previous ultrasound reports if available.',
            'Bring the doctor’s referral, if applicable.',
            'Inform the healthcare team about relevant medical circumstances.',
            'Follow any additional instructions provided for the selected examination.',
          ],
          importantNote:
            'Ultrasound preparation varies by scan type. Please confirm examination-specific instructions with our healthcare team before your visit.',
          categoriesHeading: 'Select Ultrasound Examination Type',
          categories: [
            { id: 'whole-abdomen-pelvis', title: 'Whole Abdomen and Pelvis', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'obstetric-ultrasound', title: 'Obstetric Ultrasound', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'gynecological-ultrasound', title: 'Gynecological Ultrasound', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'kub-ultrasound', title: 'KUB Ultrasound', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'thyroid-ultrasound', title: 'Thyroid Ultrasound', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'soft-tissue-ultrasound', title: 'Soft Tissue Ultrasound', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'other-usg', title: 'Other clinically indicated examinations', preparationInstructions: [], isClinicallyApproved: false },
          ],
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 2,
        },
        {
          id: 'digital-x-ray',
          slug: 'digital-x-ray',
          tabLabel: 'X-ray',
          title: 'X-ray Investigation Preparation',
          description:
            'Preparation requirements depend on the type of radiographic examination requested.',
          icon: 'digital-x-ray',
          image: PATIENT_INFO_ASSETS.investigations.digitalXray,
          imageAlt: 'X-ray radiography equipment inside a bright radiology room',
          instructions: [
            'Bring the investigation referral, if applicable.',
            'Confirm the examination requested.',
            'Carry previous relevant imaging reports if available.',
            'Inform the healthcare team about relevant medical circumstances, including possible pregnancy.',
            'Follow the examination-specific instructions provided by the radiology team.',
          ],
          importantNote:
            'Follow the instructions provided by the radiology team for your specific examination.',
          categoriesHeading: 'Radiographic Examination Categories',
          categories: [
            { id: 'chest-xray', title: 'Chest X-ray', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'bone-joint-xray', title: 'Bone and Joint X-rays', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'spine-xray', title: 'Spine X-rays', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'extremity-xray', title: 'Extremity X-rays', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'other-xray', title: 'Other clinically indicated radiographs', preparationInstructions: [], isClinicallyApproved: false },
          ],
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 3,
        },
        {
          id: 'ecg',
          slug: 'ecg',
          tabLabel: 'ECG',
          title: 'Electrocardiography (ECG) Preparation',
          description:
            'ECG records the electrical activity of the heart and assists healthcare professionals in evaluating heart rhythm and other cardiac conditions.',
          icon: 'ecg',
          image: PATIENT_INFO_ASSETS.investigations.ecg,
          imageAlt: 'Electrocardiography diagnostic monitor displaying cardiac rhythm tracing',
          instructions: [
            'Confirm appointment requirements and service availability.',
            'Bring previous relevant cardiac reports if available.',
            'Share your current medication information when requested.',
            'Follow the instructions provided by the healthcare team.',
            'Inform the clinical team about relevant medical concerns before the investigation.',
          ],
          importantNote:
            'Confirm any individual preparation instructions with the healthcare team.',
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 4,
        },
        {
          id: 'echocardiography',
          slug: 'echocardiography',
          tabLabel: '2D Echo',
          title: '2D Echocardiography Preparation',
          description:
            '2D Echocardiography is a cardiac ultrasound investigation used to evaluate the structure and function of the heart.',
          icon: 'echocardiography',
          image: PATIENT_INFO_ASSETS.investigations.echocardiography,
          imageAlt: '2D Echocardiography cardiac ultrasound workstation in a diagnostic room',
          instructions: [
            'Confirm examination availability and appointment requirements.',
            'Carry previous relevant cardiac investigations.',
            'Bring your doctor’s referral, if applicable.',
            'Share relevant medical history with the healthcare team when requested.',
            'Follow any examination-specific instructions provided before your visit.',
          ],
          importantNote:
            'Preparation requirements should be confirmed for the specific cardiac examination requested.',
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 5,
        },
        {
          id: 'pft',
          slug: 'pft',
          tabLabel: 'PFT',
          title: 'Pulmonary Function Test Preparation',
          description:
            'Pulmonary Function Testing evaluates lung function and supports the assessment and monitoring of respiratory conditions.',
          icon: 'pft',
          image: PATIENT_INFO_ASSETS.investigations.pft,
          imageAlt: 'Pulmonary Function Test spirometry equipment in a clean clinical suite',
          instructions: [
            'Confirm the test-specific preparation requirements.',
            'Bring previous relevant respiratory reports if available.',
            'Inform the healthcare team about respiratory medications and inhalers.',
            'Follow the instructions provided by your treating clinician.',
            'Contact reception for clarification before attending your appointment.',
          ],
          importantNote:
            'Medication-related preparation instructions must be provided by the treating clinician or authorized healthcare professional. Never stop prescribed medicines without medical advice.',
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 6,
        },
      ],
    },
    checklistSection: {
      heading: 'Before Your Visit – Checklist',
      subtitle: 'Things to carry for a smooth and organized visit.',
      progressTemplate: '{checked} of {total} items checked',
      resetLabel: 'Reset',
      privacyNote: 'Saved only on this device for your personal convenience. No medical records are uploaded.',
      imageAlt: 'Medical stethoscope resting neatly on a bright minimalist clinical desk',
      items: [
        { id: 'previous-medical-reports', label: 'Previous medical reports' },
        { id: 'current-prescriptions', label: 'Current prescriptions and medication list' },
        { id: 'doctor-referral', label: 'Doctor’s referral, if applicable' },
        { id: 'previous-diagnostic-reports', label: 'Previous diagnostic investigation reports' },
        { id: 'appointment-confirmation', label: 'Appointment confirmation, if received' },
        { id: 'identification-document', label: 'Identification document, if requested' },
      ],
    },
    journeySection: {
      heading: 'Your Visit Journey at Upchar PLUS',
      subtitle: 'A simple and organized healthcare experience.',
      note: 'Your actual visit process may vary depending on the service, clinical requirements and availability.',
      steps: [
        {
          id: 'book',
          stepNumber: '01',
          title: 'Book',
          description: 'Request an appointment for your required service.',
          icon: 'book',
        },
        {
          id: 'register',
          stepNumber: '02',
          title: 'Register',
          description: 'Visit reception and complete the required registration process.',
          icon: 'register',
        },
        {
          id: 'consult',
          stepNumber: '03',
          title: 'Consult',
          description: 'Attend your medical consultation, if required.',
          icon: 'consult',
        },
        {
          id: 'investigations',
          stepNumber: '04',
          title: 'Investigations',
          description: 'Complete the recommended or requested diagnostic investigations.',
          icon: 'investigations',
        },
        {
          id: 'follow-up',
          stepNumber: '05',
          title: 'Follow-up',
          description: 'Receive report-related information and further medical guidance, as applicable.',
          icon: 'followup',
        },
      ],
    },
    reportsSection: {
      heading: 'Reports & Follow-up Care',
      introduction:
        'Understand how to obtain your investigation reports and arrange follow-up care when required.',
      imageAlt: 'Healthcare professional gently handing a de-identified diagnostic report folder to a patient',
      items: [
        'Confirm report availability and collection instructions with reception.',
        'Collect your reports according to the information provided for your investigation.',
        'Bring relevant reports for medical review and further consultation.',
        'Follow your doctor’s instructions regarding treatment, monitoring and follow-up.',
        'Contact reception if you require assistance with report-related queries.',
      ],
      contactReceptionLabel: 'Contact Reception',
    },
    lifestyleSection: {
      heading: 'General Health & Lifestyle Guidance',
      subtitle:
        'Explore helpful information about everyday health, preventive healthcare and maintaining overall well-being.',
      ctaLabel: 'Explore Health Awareness',
      items: [
        {
          id: 'balanced-diet',
          title: 'Balanced Diet',
          description: 'Learn about balanced nutrition and regular, varied meals.',
          icon: 'diet',
        },
        {
          id: 'physical-activity',
          title: 'Physical Activity',
          description: 'Explore age-appropriate and enjoyable physical activity.',
          icon: 'activity',
        },
        {
          id: 'healthy-routines',
          title: 'Healthy Routines',
          description: 'Discover sustainable everyday habits that support health.',
          icon: 'routine',
        },
        {
          id: 'adequate-sleep',
          title: 'Adequate Sleep',
          description: 'Understand the importance of regular sleep and rest.',
          icon: 'sleep',
        },
        {
          id: 'disease-prevention',
          title: 'Disease Prevention',
          description: 'Learn about preventive care and appropriate health assessments.',
          icon: 'prevention',
        },
        {
          id: 'overall-wellbeing',
          title: 'Overall Well-being',
          description: 'Explore everyday practices that support physical and mental well-being.',
          icon: 'wellbeing',
        },
      ],
    },
    resourcesSection: {
      heading: 'Additional Resources',
      subtitle: 'Quick access to helpful information and patient resources.',
      soonLabel: 'Soon',
      items: [
        {
          id: 'faqs',
          title: 'FAQs',
          description: 'Find answers to common questions.',
          href: '/faqs',
          isEnabled: true,
        },
        {
          id: 'gallery',
          title: 'Gallery',
          description: 'Explore our clinic and facility photographs.',
          href: '/gallery',
          isEnabled: false,
        },
        {
          id: 'health-awareness',
          title: 'Health Awareness',
          description: 'Read helpful health education articles.',
          href: '/health-awareness',
          isEnabled: true,
        },
      ],
    },
    assistanceCta: {
      heading: 'Need Assistance?',
      description:
        'Our team is here to help you with appointments, investigation preparation and other information about your visit.',
      whatsappButtonLabel: 'Contact Us on WhatsApp',
      fallbackButtonLabel: 'Contact Our Team',
    },
  },

  mr: {
    breadcrumb: {
      home: 'मुख्यपृष्ठ',
      current: 'रुग्ण माहिती',
    },
    hero: {
      eyebrow: 'रुग्ण माहिती',
      headingLine1: 'तुमच्या भेटीसाठी',
      headingLine2: 'संपूर्ण मार्गदर्शन.',
      description:
        'अपॉइंटमेंटचे नियोजन करण्यासाठी, तपासण्यांची तयारी करण्यासाठी आणि उपचार PLUS येथील तुमची भेट सुलभ व सुव्यवस्थित करण्यासाठी उपयुक्त माहिती.',
      primaryCta: 'अपॉइंटमेंट बुक करा',
      secondaryCta: 'रुग्ण मार्गदर्शक पहा',
      imageAlt: 'स्वच्छ आणि आधुनिक सल्लामसलत कक्षात रुग्णाला माहिती समजावून सांगणाऱ्या डॉक्टर',
      floatingLabel: 'रुग्णकेंद्रित आरोग्य मार्गदर्शन',
    },
    quickNav: [
      { id: 'book-appointment', anchor: '#book-appointment', label: 'अपॉइंटमेंट मार्गदर्शन', icon: 'calendar' },
      { id: 'investigation-preparation', anchor: '#investigation-preparation', label: 'तपासणी पूर्वतयारी', icon: 'flask' },
      { id: 'before-your-visit', anchor: '#before-your-visit', label: 'भेटीपूर्वीची यादी', icon: 'checklist' },
      { id: 'during-your-visit', anchor: '#during-your-visit', label: 'भेटीदरम्यानची प्रक्रिया', icon: 'visit' },
      { id: 'reports-follow-up', anchor: '#reports-follow-up', label: 'रिपोर्ट्स व फॉलो-अप', icon: 'report' },
      { id: 'health-lifestyle', anchor: '#health-lifestyle', label: 'आरोग्य व जीवनशैली', icon: 'heartPulse' },
    ],
    appointmentGuidance: {
      heading: 'अपॉइंटमेंट कशी बुक करावी',
      subtitle: 'तुमच्या भेटीची विनंती करण्यासाठी सोयीचा पर्याय निवडा.',
      methods: {
        online: {
          title: 'ऑनलाइन',
          description: 'वेबसाइटच्या शीर्षभागातील अपॉइंटमेंट बुक करा हे बटण वापरा.',
          actionLabel: 'ऑनलाइन विनंती करा',
        },
        phone: {
          title: 'फोन',
          description: 'अपॉइंटमेंटच्या मदतीसाठी आमच्या रिसेप्शन टीमशी संपर्क साधा.',
          actionLabel: 'रिसेप्शनला कॉल करा',
        },
        whatsapp: {
          title: 'व्हॉट्सअॅप',
          description: 'आमच्या रिसेप्शन टीमला व्हॉट्सअॅपवर संदेश पाठवा.',
          actionLabel: 'व्हॉट्सअॅप संदेश पाठवा',
        },
      },
      unavailableNotice: {
        phone:
          'रिसेप्शनचा अधिकृत फोन क्रमांक लवकरच जाहीर केला जाईल. कृपया ऑनलाइन अपॉइंटमेंट विनंती पाठवा किंवा care@upcharplus.com वर संपर्क साधा.',
        whatsapp:
          'अधिकृत व्हॉट्सअॅप क्रमांक लवकरच जाहीर केला जाईल. कृपया ऑनलाइन अपॉइंटमेंट विनंती पाठवा किंवा संपर्क पृष्ठावरून चौकशी करा.',
        contactCta: 'संपर्क पृष्ठावर जा',
        bookOnlineCta: 'ऑनलाइन अपॉइंटमेंट विनंती',
      },
      processHeading: 'सोपी अपॉइंटमेंट प्रक्रिया',
      processNote:
        'अपॉइंटमेंट विनंती पाठवल्याने वेळ आपोआप निश्चित होत नाही. उपलब्धतेनुसार आमची रिसेप्शन टीम तुम्हाला संपर्क करून अपॉइंटमेंट निश्चित करेल.',
      steps: [
        {
          number: '01',
          title: 'सेवा निवडा',
          description: 'तुम्हाला हवी असलेली वैद्यकीय तपासणी, निदान चाचणी किंवा आरोग्य पॅकेज निवडा.',
        },
        {
          number: '02',
          title: 'माहिती द्या',
          description: 'तुमचे नाव, संपर्क क्रमांक, आवश्यक सेवा आणि सोयीची तारीख नोंदवा.',
        },
        {
          number: '03',
          title: 'अपॉइंटमेंट निश्चिती',
          description: 'उपलब्धता आणि वेळेची खात्री करण्यासाठी आमची रिसेप्शन टीम संपर्क साधेल.',
        },
        {
          number: '04',
          title: 'केंद्राला भेट द्या',
          description: 'निश्चित केलेल्या अपॉइंटमेंटच्या माहितीनुसार उपचार PLUS केंद्राला भेट द्या.',
        },
      ],
    },
    investigationsSection: {
      heading: 'तुमच्या तपासणीची पूर्वतयारी करा',
      subtitle: 'योग्य पूर्वतयारी आणि महत्त्वाच्या सूचना जाणून घेण्यासाठी तुमची तपासणी निवडा.',
      checklistLabel: 'सामान्य पूर्वतयारी मार्गदर्शन',
      importantLabel: 'महत्त्वाचे:',
      printLabel: 'सूचना प्रिंट करा',
      printClinicSubtitle: 'उपचार PLUS पॉलिक्लिनिक व डायग्नोस्टिक सेंटर · म्हसरूळ, नाशिक',
      printPreparedForNote:
        'हे सामान्य रुग्ण मार्गदर्शन आहे. नेहमी आमच्या आरोग्यसेवा टीमने किंवा तुमच्या डॉक्टरांनी दिलेल्या विशिष्ट सूचनांचे पालन करा.',
      unapprovedCategoryFallback: UNAPPROVED_CATEGORY_FALLBACK_MR,
      expandCategoryHint: 'मार्गदर्शन स्थिती पाहण्यासाठी तपासणी प्रकार निवडा',
      items: [
        {
          id: 'blood-tests',
          slug: 'blood-tests',
          tabLabel: 'रक्त तपासणी',
          title: 'लॅबोरेटरी व रक्त तपासणी',
          description:
            'पूर्वतयारीच्या गरजा विशिष्ट लॅबोरेटरी तपासणीवर अवलंबून असतात. केंद्राला भेट देण्यापूर्वी आवश्यक तपासण्या व सूचनांची खात्री करून घ्या.',
          icon: 'blood-tests',
          image: PATIENT_INFO_ASSETS.investigations.bloodTests,
          imageAlt: 'पॅथॉलॉजी लॅबोरेटरीमधील नमुना संकलन नळ्या आणि तपासणी विभाग',
          instructions: [
            'भेटीपूर्वी आवश्यक असलेल्या नेमक्या तपासण्यांची खात्री करा.',
            'उपाशीपोटी राहणे किंवा इतर कोणत्याही तयारीची आवश्यकता आहे का ते विचारा.',
            'सांगितल्यास मागील संबंधित वैद्यकीय अहवाल सोबत आणा.',
            'विचारल्यास सध्या सुरू असलेल्या औषधांची माहिती आरोग्यसेवा टीमला द्या.',
            'तुमच्या विशिष्ट तपासणीसाठी दिलेल्या पूर्वतयारीच्या सूचनांचे पालन करा.',
          ],
          importantNote:
            'प्रत्येक तपासणीसाठी पूर्वतयारीच्या गरजा वेगळ्या असू शकतात. भेटीपूर्वी आमच्या आरोग्यसेवा टीमकडून तुमच्या नेमक्या सूचनांची खात्री करून घ्या.',
          categoriesHeading: 'लॅबोरेटरी तपासणीचे प्रकार',
          categories: [
            { id: 'hematology', title: 'हिमॅटॉलॉजी (रक्त तपासणी)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'diabetes-investigations', title: 'मधुमेह तपासण्या', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'kidney-function', title: 'किडनी कार्य तपासणी', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'liver-function', title: 'यकृत कार्य तपासणी', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'thyroid-profile', title: 'थायरॉईड प्रोफाइल', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'other-blood-investigations', title: 'इतर तपासण्या', preparationInstructions: [], isClinicallyApproved: false },
          ],
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 1,
        },
        {
          id: 'ultrasonography',
          slug: 'ultrasonography',
          tabLabel: 'USG',
          title: 'अल्ट्रासोनोग्राफी (USG) पूर्वतयारी',
          description:
            'तपासल्या जाणाऱ्या भागावर आणि वैद्यकीय कारणावर अवलंबून वेगवेगळ्या अल्ट्रासाऊंड तपासण्यांची पूर्वतयारी भिन्न असू शकते.',
          icon: 'ultrasonography',
          image: PATIENT_INFO_ASSETS.investigations.ultrasonography,
          imageAlt: 'स्वच्छ तपासणी कक्षातील आधुनिक अल्ट्रासोनोग्राफी यंत्रणा',
          instructions: [
            'अल्ट्रासाऊंड तपासणीचा नेमका प्रकार निश्चित करून घ्या.',
            'रिसेप्शन किंवा वैद्यकीय टीमकडून तपासणी-विशिष्ट पूर्वतयारीच्या सूचना घ्या.',
            'उपलब्ध असल्यास मागील अल्ट्रासाऊंड अहवाल सोबत आणा.',
            'लागू असल्यास डॉक्टरांचे संदर्भपत्र (रेफरल) सोबत ठेवा.',
            'संबंधित वैद्यकीय परिस्थितीबद्दल आरोग्यसेवा टीमला माहिती द्या.',
            'निवडलेल्या तपासणीसाठी दिलेल्या इतर कोणत्याही अतिरिक्त सूचनांचे पालन करा.',
          ],
          importantNote:
            'अल्ट्रासाऊंड पूर्वतयारी तपासणीच्या प्रकारानुसार बदलते. कृपया भेटीपूर्वी आमच्या आरोग्यसेवा टीमकडून नेमक्या सूचनांची खात्री करून घ्या.',
          categoriesHeading: 'अल्ट्रासाऊंड तपासणी प्रकार निवडा',
          categories: [
            { id: 'whole-abdomen-pelvis', title: 'पोट व पेल्विस (Whole Abdomen & Pelvis)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'obstetric-ultrasound', title: 'प्रसूती अल्ट्रासाऊंड (Obstetric USG)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'gynecological-ultrasound', title: 'स्त्रीरोग अल्ट्रासाऊंड (Gynecological USG)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'kub-ultrasound', title: 'KUB अल्ट्रासाऊंड', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'thyroid-ultrasound', title: 'थायरॉईड अल्ट्रासाऊंड', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'soft-tissue-ultrasound', title: 'सॉफ्ट टिश्यू अल्ट्रासाऊंड', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'other-usg', title: 'इतर वैद्यकीयदृष्ट्या सुचविलेल्या तपासण्या', preparationInstructions: [], isClinicallyApproved: false },
          ],
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 2,
        },
        {
          id: 'digital-x-ray',
          slug: 'digital-x-ray',
          tabLabel: 'एक्स-रे',
          title: 'एक्स-रे तपासणी पूर्वतयारी',
          description:
            'पूर्वतयारीच्या गरजा सुचविलेल्या रेडिओग्राफिक तपासणीच्या प्रकारावर अवलंबून असतात.',
          icon: 'digital-x-ray',
          image: PATIENT_INFO_ASSETS.investigations.digitalXray,
          imageAlt: 'रेडिओलॉजी कक्षातील एक्स-रे तपासणी उपकरणे',
          instructions: [
            'लागू असल्यास तपासणीचे संदर्भपत्र सोबत आणा.',
            'सुचविलेल्या तपासणीची खात्री करून घ्या.',
            'उपलब्ध असल्यास मागील संबंधित इमेजिंग अहवाल सोबत ठेवा.',
            'संभाव्य गर्भधारणेसह संबंधित वैद्यकीय परिस्थितीबद्दल आरोग्यसेवा टीमला माहिती द्या.',
            'रेडिओलॉजी टीमने दिलेल्या तपासणी-विशिष्ट सूचनांचे पालन करा.',
          ],
          importantNote:
            'तुमच्या विशिष्ट तपासणीसाठी रेडिओलॉजी टीमने दिलेल्या सूचनांचे पालन करा.',
          categoriesHeading: 'एक्स-रे तपासणीचे प्रकार',
          categories: [
            { id: 'chest-xray', title: 'छातीचा एक्स-रे (Chest X-ray)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'bone-joint-xray', title: 'हाडे व सांधे एक्स-रे', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'spine-xray', title: 'मणक्याचा एक्स-रे (Spine X-ray)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'extremity-xray', title: 'हात-पाय एक्स-रे', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'other-xray', title: 'इतर सुचविलेले रेडिओग्राफ', preparationInstructions: [], isClinicallyApproved: false },
          ],
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 3,
        },
        {
          id: 'ecg',
          slug: 'ecg',
          tabLabel: 'ECG',
          title: 'इलेक्ट्रोकार्डिओग्राफी (ECG) पूर्वतयारी',
          description:
            'ECG हृदयाची विद्युत क्रिया नोंदवते आणि हृदयाची लय व इतर हृदयासंबंधी स्थितीचे मूल्यमापन करण्यास डॉक्टरांना मदत करते.',
          icon: 'ecg',
          image: PATIENT_INFO_ASSETS.investigations.ecg,
          imageAlt: 'हृदयाची विद्युत लय दर्शविणारे आधुनिक ECG उपकरण',
          instructions: [
            'अपॉइंटमेंट आवश्यकता आणि सेवेच्या उपलब्धतेची खात्री करा.',
            'उपलब्ध असल्यास मागील संबंधित हृदय तपासणी अहवाल सोबत आणा.',
            'विचारल्यास सध्या सुरू असलेल्या औषधांची माहिती शेअर करा.',
            'आरोग्यसेवा टीमने दिलेल्या सूचनांचे पालन करा.',
            'तपासणीपूर्वी कोणत्याही संबंधित वैद्यकीय लक्षणांबद्दल वैद्यकीय टीमला कळवा.',
          ],
          importantNote:
            'कोणत्याही वैयक्तिक पूर्वतयारीच्या सूचनांसाठी आरोग्यसेवा टीमकडून खात्री करून घ्या.',
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 4,
        },
        {
          id: 'echocardiography',
          slug: 'echocardiography',
          tabLabel: '2D Echo',
          title: '2D इकोकार्डिओग्राफी पूर्वतयारी',
          description:
            '2D इकोकार्डिओग्राफी ही हृदयाची रचना आणि कार्यक्षमता तपासण्यासाठी वापरली जाणारी कार्डियाक अल्ट्रासाऊंड तपासणी आहे.',
          icon: 'echocardiography',
          image: PATIENT_INFO_ASSETS.investigations.echocardiography,
          imageAlt: 'डायग्नोस्टिक कक्षातील 2D इकोकार्डिओग्राफी हृदय तपासणी उपकरण',
          instructions: [
            'तपासणीची उपलब्धता आणि अपॉइंटमेंट आवश्यकता तपासून घ्या.',
            'मागील संबंधित हृदय तपासणी अहवाल सोबत ठेवा.',
            'लागू असल्यास डॉक्टरांचे संदर्भपत्र सोबत आणा.',
            'विचारल्यास संबंधित वैद्यकीय इतिहास आरोग्यसेवा टीमला सांगा.',
            'भेटीपूर्वी दिलेल्या तपासणी-विशिष्ट सूचनांचे पालन करा.',
          ],
          importantNote:
            'सुचविलेल्या विशिष्ट हृदय तपासणीसाठी पूर्वतयारीच्या गरजा आधीच निश्चित करून घ्या.',
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 5,
        },
        {
          id: 'pft',
          slug: 'pft',
          tabLabel: 'PFT',
          title: 'पल्मनरी फंक्शन टेस्ट (PFT) पूर्वतयारी',
          description:
            'पल्मनरी फंक्शन टेस्टिंग (PFT) फुफ्फुसाच्या कार्यक्षमतेचे मूल्यांकन करते आणि श्वसनविकारांच्या निदानास व देखरेखीस मदत करते.',
          icon: 'pft',
          image: PATIENT_INFO_ASSETS.investigations.pft,
          imageAlt: 'स्वच्छ वैद्यकीय कक्षातील PFT स्पायरोमेट्री उपकरण',
          instructions: [
            'तपासणी-विशिष्ट पूर्वतयारीच्या गरजा निश्चित करून घ्या.',
            'उपलब्ध असल्यास मागील श्वसन तपासणी अहवाल सोबत आणा.',
            'श्वसनाची औषधे आणि इनहेलर्सबद्दल आरोग्यसेवा टीमला माहिती द्या.',
            'तुमच्या उपचार करणाऱ्या डॉक्टरांनी दिलेल्या सूचनांचे पालन करा.',
            'अपॉइंटमेंटपूर्वी शंका असल्यास रिसेप्शनशी संपर्क साधा.',
          ],
          importantNote:
            'औषधांशी संबंधित पूर्वतयारीच्या सूचना केवळ तुमच्या उपचार करणाऱ्या डॉक्टरांनी किंवा अधिकृत आरोग्यतज्ज्ञांनीच दिल्या पाहिजेत. वैद्यकीय सल्ल्याशिवाय सुरू असलेली औषधे बंद करू नका.',
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 6,
        },
      ],
    },
    checklistSection: {
      heading: 'भेटीपूर्वीची यादी – चेकलिस्ट',
      subtitle: 'सुलभ आणि सुव्यवस्थित भेटीसाठी सोबत ठेवण्याच्या गोष्टी.',
      progressTemplate: '{total} पैकी {checked} बाबी तपासल्या',
      resetLabel: 'रीसेट करा',
      privacyNote: 'ही यादी केवळ तुमच्या सोयीसाठी याच डिव्हाइसवर जतन होते. कोणतीही वैद्यकीय माहिती अपलोड केली जात नाही.',
      imageAlt: 'स्वच्छ वैद्यकीय टेबलावर व्यवस्थित ठेवलेला स्टेथोस्कोप',
      items: [
        { id: 'previous-medical-reports', label: 'मागील वैद्यकीय अहवाल' },
        { id: 'current-prescriptions', label: 'सध्याची प्रिस्क्रिप्शन्स आणि औषधांची यादी' },
        { id: 'doctor-referral', label: 'लागू असल्यास डॉक्टरांचे संदर्भपत्र (रेफरल)' },
        { id: 'previous-diagnostic-reports', label: 'मागील निदान तपासणी अहवाल' },
        { id: 'appointment-confirmation', label: 'मिळाले असल्यास अपॉइंटमेंट निश्चिती संदेश' },
        { id: 'identification-document', label: 'आवश्यक असल्यास ओळखपत्र' },
      ],
    },
    journeySection: {
      heading: 'उपचार PLUS मधील तुमचा भेट प्रवास',
      subtitle: 'सोपा आणि सुव्यवस्थित आरोग्यसेवा अनुभव.',
      note: 'सेवा, वैद्यकीय आवश्यकता आणि उपलब्धतेनुसार तुमच्या प्रत्यक्ष भेटीची प्रक्रिया बदलू शकते.',
      steps: [
        {
          id: 'book',
          stepNumber: '01',
          title: 'बुकिंग',
          description: 'तुमच्या आवश्यक सेवेसाठी अपॉइंटमेंट विनंती पाठवा.',
          icon: 'book',
        },
        {
          id: 'register',
          stepNumber: '02',
          title: 'नोंदणी',
          description: 'रिसेप्शनला भेट देऊन आवश्यक नोंदणी प्रक्रिया पूर्ण करा.',
          icon: 'register',
        },
        {
          id: 'consult',
          stepNumber: '03',
          title: 'सल्लामसलत',
          description: 'आवश्यक असल्यास तुमची वैद्यकीय तपासणी व सल्लामसलत घ्या.',
          icon: 'consult',
        },
        {
          id: 'investigations',
          stepNumber: '04',
          title: 'तपासण्या',
          description: 'सुचविलेल्या किंवा आवश्यक निदान तपासण्या पूर्ण करा.',
          icon: 'investigations',
        },
        {
          id: 'follow-up',
          stepNumber: '05',
          title: 'फॉलो-अप',
          description: 'लागू असल्यास अहवालांसंबंधी माहिती व पुढील वैद्यकीय मार्गदर्शन मिळवा.',
          icon: 'followup',
        },
      ],
    },
    reportsSection: {
      heading: 'रिपोर्ट्स व फॉलो-अप काळजी',
      introduction:
        'तुमचे तपासणी अहवाल कसे मिळवावेत आणि आवश्यक तेव्हा फॉलो-अप तपासणी कशी करावी हे जाणून घ्या.',
      imageAlt: 'रुग्णाला तपासणी अहवाल फोल्डर सुपूर्द करणारे आरोग्यतज्ज्ञ',
      items: [
        'अहवाल उपलब्धता आणि संकलन सूचनांसाठी रिसेप्शनशी खात्री करून घ्या.',
        'तुमच्या तपासणीसाठी दिलेल्या माहितीनुसार तुमचे अहवाल संकलित करा.',
        'वैद्यकीय पुनरावलोकन आणि पुढील सल्ल्यासाठी संबंधित अहवाल सोबत आणा.',
        'उपचार, देखरेख आणि फॉलो-अपसाठी तुमच्या डॉक्टरांच्या सूचनांचे पालन करा.',
        'अहवालांसंबंधी कोणत्याही मदतीसाठी रिसेप्शनशी संपर्क साधा.',
      ],
      contactReceptionLabel: 'रिसेप्शनशी संपर्क साधा',
    },
    lifestyleSection: {
      heading: 'सामान्य आरोग्य व जीवनशैली मार्गदर्शन',
      subtitle:
        'दैनंदिन आरोग्य, प्रतिबंधात्मक काळजी आणि सर्वांगीण तंदुरुस्तीसाठी उपयुक्त माहिती जाणून घ्या.',
      ctaLabel: 'आरोग्य जनजागृती पहा',
      items: [
        {
          id: 'balanced-diet',
          title: 'संतुलित आहार',
          description: 'संतुलित पोषण आणि नियमित, विविधतापूर्ण आहाराबद्दल जाणून घ्या.',
          icon: 'diet',
        },
        {
          id: 'physical-activity',
          title: 'शारीरिक हालचाल',
          description: 'वयानुसार योग्य आणि आनंददायी शारीरिक व्यायामाची माहिती घ्या.',
          icon: 'activity',
        },
        {
          id: 'healthy-routines',
          title: 'आरोग्यदायी दिनचर्या',
          description: 'आरोग्याला पूरक ठरणाऱ्या शाश्वत दैनंदिन सवयी जाणून घ्या.',
          icon: 'routine',
        },
        {
          id: 'adequate-sleep',
          title: 'पुरेशी झोप',
          description: 'नियमित झोप आणि विश्रांतीचे महत्त्व समजून घ्या.',
          icon: 'sleep',
        },
        {
          id: 'disease-prevention',
          title: 'रोग प्रतिबंध',
          description: 'प्रतिबंधात्मक काळजी आणि योग्य आरोग्य तपासण्यांबद्दल जाणून घ्या.',
          icon: 'prevention',
        },
        {
          id: 'overall-wellbeing',
          title: 'सर्वांगीण आरोग्य',
          description: 'शारीरिक व मानसिक आरोग्यास पूरक दैनंदिन सवयी जाणून घ्या.',
          icon: 'wellbeing',
        },
      ],
    },
    resourcesSection: {
      heading: 'अतिरिक्त संसाधने',
      subtitle: 'उपयुक्त माहिती आणि रुग्ण संसाधनांसाठी त्वरित प्रवेश.',
      soonLabel: 'लवकरच',
      items: [
        {
          id: 'faqs',
          title: 'नेहमीचे प्रश्न (FAQs)',
          description: 'सामान्य प्रश्नांची उत्तरे पहा.',
          href: '/faqs',
          isEnabled: true,
        },
        {
          id: 'gallery',
          title: 'गॅलरी',
          description: 'आमचे क्लिनिक व सुविधांची छायाचित्रे पहा.',
          href: '/gallery',
          isEnabled: false,
        },
        {
          id: 'health-awareness',
          title: 'आरोग्य जनजागृती',
          description: 'उपयुक्त आरोग्यविषयक लेख वाचा.',
          href: '/health-awareness',
          isEnabled: true,
        },
      ],
    },
    assistanceCta: {
      heading: 'मदतीची आवश्यकता आहे का?',
      description:
        'अपॉइंटमेंट्स, तपासणी पूर्वतयारी आणि तुमच्या भेटीविषयी कोणत्याही माहितीसाठी आमची टीम मदतीस तत्पर आहे.',
      whatsappButtonLabel: 'व्हॉट्सअॅपवर संपर्क साधा',
      fallbackButtonLabel: 'आमच्या टीमशी संपर्क साधा',
    },
  },

  hi: {
    breadcrumb: {
      home: 'होम',
      current: 'रोगी जानकारी',
    },
    hero: {
      eyebrow: 'रोगी जानकारी',
      headingLine1: 'आपकी विज़िट के लिए',
      headingLine2: 'संपूर्ण मार्गदर्शिका।',
      description:
        'अपॉइंटमेंट की योजना बनाने, डायग्नोस्टिक जांच की तैयारी करने और उपचार PLUS में आपकी विज़िट को सहज और सुव्यवस्थित बनाने के लिए उपयोगी जानकारी।',
      primaryCta: 'अपॉइंटमेंट बुक करें',
      secondaryCta: 'रोगी मार्गदर्शिका देखें',
      imageAlt: 'उज्ज्वल आधुनिक परामर्श कक्ष में रोगी को जानकारी समझाती हुई डॉक्टर',
      floatingLabel: 'रोगी-केंद्रित स्वास्थ्य मार्गदर्शन',
    },
    quickNav: [
      { id: 'book-appointment', anchor: '#book-appointment', label: 'अपॉइंटमेंट मार्गदर्शन', icon: 'calendar' },
      { id: 'investigation-preparation', anchor: '#investigation-preparation', label: 'जांच की तैयारी', icon: 'flask' },
      { id: 'before-your-visit', anchor: '#before-your-visit', label: 'विज़िट से पहले', icon: 'checklist' },
      { id: 'during-your-visit', anchor: '#during-your-visit', label: 'विज़िट के दौरान', icon: 'visit' },
      { id: 'reports-follow-up', anchor: '#reports-follow-up', label: 'रिपोर्ट्स व फॉलो-अप', icon: 'report' },
      { id: 'health-lifestyle', anchor: '#health-lifestyle', label: 'स्वास्थ्य व जीवनशैली', icon: 'heartPulse' },
    ],
    appointmentGuidance: {
      heading: 'अपॉइंटमेंट कैसे बुक करें',
      subtitle: 'अपनी विज़िट का अनुरोध करने के लिए सुविधाजनक तरीका चुनें।',
      methods: {
        online: {
          title: 'ऑनलाइन',
          description: 'वेबसाइट के शीर्ष पर अपॉइंटमेंट बुक करें बटन का उपयोग करें।',
          actionLabel: 'ऑनलाइन अनुरोध करें',
        },
        phone: {
          title: 'फ़ोन',
          description: 'अपॉइंटमेंट सहायता के लिए हमारी रिसेप्शन टीम से संपर्क करें।',
          actionLabel: 'रिसेप्शन पर कॉल करें',
        },
        whatsapp: {
          title: 'व्हाट्सऐप',
          description: 'हमारी रिसेप्शन टीम को व्हाट्सऐप संदेश भेजें।',
          actionLabel: 'व्हाट्सऐप संदेश भेजें',
        },
      },
      unavailableNotice: {
        phone:
          'आधिकारिक रिसेप्शन फ़ोन नंबर शीघ्र घोषित किए जाएंगे। कृपया ऑनलाइन अपॉइंटमेंट अनुरोध भेजें या care@upcharplus.com पर संपर्क करें।',
        whatsapp:
          'आधिकारिक व्हाट्सऐप सहायता शीघ्र घोषित की जाएगी। कृपया ऑनलाइन अपॉइंटमेंट अनुरोध भेजें या संपर्क पृष्ठ के माध्यम से पूछताछ करें।',
        contactCta: 'संपर्क पृष्ठ पर जाएं',
        bookOnlineCta: 'ऑनलाइन अपॉइंटमेंट अनुरोध',
      },
      processHeading: 'सरल अपॉइंटमेंट प्रक्रिया',
      processNote:
        'अपॉइंटमेंट अनुरोध भेजने से स्लॉट स्वतः पुष्टि नहीं होता। उपलब्धता के आधार पर हमारी रिसेप्शन टीम संपर्क करके समय की पुष्टि करेगी।',
      steps: [
        {
          number: '01',
          title: 'अपनी सेवा चुनें',
          description: 'जिस चिकित्सा परामर्श, डायग्नोस्टिक जांच या हेल्थ चेक-अप के बारे में जानना चाहते हैं उसे चुनें।',
        },
        {
          number: '02',
          title: 'विवरण साझा करें',
          description: 'अपना नाम, संपर्क नंबर, आवश्यक सेवा और पसंदीदा तिथि दर्ज करें।',
        },
        {
          number: '03',
          title: 'अपॉइंटमेंट की पुष्टि',
          description: 'उपलब्धता और विवरण की पुष्टि के लिए हमारी रिसेप्शन टीम आपसे संपर्क करेगी।',
        },
        {
          number: '04',
          title: 'हमारे केंद्र पधारें',
          description: 'पुष्टि किए गए अपॉइंटमेंट विवरण के अनुसार उपचार PLUS केंद्र आएं।',
        },
      ],
    },
    investigationsSection: {
      heading: 'अपनी जांच की तैयारी करें',
      subtitle: 'उपयुक्त तैयारी जानकारी और महत्वपूर्ण निर्देश जानने के लिए अपनी जांच चुनें।',
      checklistLabel: 'सामान्य तैयारी मार्गदर्शन',
      importantLabel: 'महत्वपूर्ण:',
      printLabel: 'निर्देश प्रिंट करें',
      printClinicSubtitle: 'उपचार PLUS पॉलिक्लिनिक एवं डायग्नोस्टिक सेंटर · म्हसरूल, नासिक',
      printPreparedForNote:
        'यह सामान्य रोगी मार्गदर्शन है। सदैव हमारी स्वास्थ्य सेवा टीम या अपने चिकित्सक द्वारा बताए गए विशिष्ट निर्देशों का पालन करें।',
      unapprovedCategoryFallback: UNAPPROVED_CATEGORY_FALLBACK_HI,
      expandCategoryHint: 'मार्गदर्शन स्थिति देखने के लिए जांच श्रेणी चुनें',
      items: [
        {
          id: 'blood-tests',
          slug: 'blood-tests',
          tabLabel: 'ब्लड टेस्ट',
          title: 'लैबोरेटरी एवं रक्त जांच',
          description:
            'तैयारी की आवश्यकताएं विशिष्ट लैबोरेटरी जांच पर निर्भर करती हैं। केंद्र आने से पहले आवश्यक जांच और तैयारी निर्देशों की पुष्टि कर लें।',
          icon: 'blood-tests',
          image: PATIENT_INFO_ASSETS.investigations.bloodTests,
          imageAlt: 'पैथोलॉजी लैबोरेटरी में रक्त नमूना संग्रह ट्यूब और जांच कक्ष',
          instructions: [
            'आने से पहले आवश्यक सटीक जांचों की पुष्टि कर लें।',
            'पूछें कि क्या खाली पेट रहना या कोई अन्य तैयारी आवश्यक है।',
            'अनुरोध किए जाने पर पिछली संबंधित रिपोर्ट्स साथ लाएं।',
            'पूछे जाने पर वर्तमान दवाओं की जानकारी स्वास्थ्य सेवा टीम को दें।',
            'अपनी विशिष्ट जांच के लिए दिए गए तैयारी निर्देशों का पालन करें।',
          ],
          importantNote:
            'विभिन्न जांचों के लिए तैयारी की आवश्यकताएं अलग-अलग होती हैं। आने से पहले स्वास्थ्य सेवा टीम से अपने विशिष्ट निर्देशों की पुष्टि कर लें।',
          categoriesHeading: 'लैबोरेटरी जांच श्रेणियां',
          categories: [
            { id: 'hematology', title: 'हीमेटोलॉजी', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'diabetes-investigations', title: 'मधुमेह जांच', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'kidney-function', title: 'किडनी फंक्शन', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'liver-function', title: 'लिवर फंक्शन', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'thyroid-profile', title: 'थायरॉइड प्रोफाइल', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'other-blood-investigations', title: 'अन्य जांचें', preparationInstructions: [], isClinicallyApproved: false },
          ],
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 1,
        },
        {
          id: 'ultrasonography',
          slug: 'ultrasonography',
          tabLabel: 'USG',
          title: 'अल्ट्रासोनोग्राफी (USG) तैयारी',
          description:
            'जांच किए जाने वाले अंग और चिकित्सकीय कारणों के आधार पर विभिन्न अल्ट्रासाउंड जांचों की तैयारी अलग हो सकती है।',
          icon: 'ultrasonography',
          image: PATIENT_INFO_ASSETS.investigations.ultrasonography,
          imageAlt: 'स्वच्छ जांच कक्ष में आधुनिक अल्ट्रासोनोग्राफी मशीन',
          instructions: [
            'अल्ट्रासाउंड जांच का सटीक प्रकार सुनिश्चित करें।',
            'रिसेप्शन या क्लिनिकल टीम से जांच-विशिष्ट तैयारी निर्देश प्राप्त करें।',
            'उपलब्ध होने पर पिछली अल्ट्रासाउंड रिपोर्ट्स साथ लाएं।',
            'लागू होने पर डॉक्टर का रेफरल साथ रखें।',
            'संबंधित चिकित्सा परिस्थितियों के बारे में स्वास्थ्य सेवा टीम को सूचित करें।',
            'चयनित जांच के लिए दिए गए किसी भी अतिरिक्त निर्देश का पालन करें।',
          ],
          importantNote:
            'अल्ट्रासाउंड की तैयारी स्कैन के प्रकार के अनुसार भिन्न होती है। कृपया विज़िट से पहले हमारी स्वास्थ्य सेवा टीम से निर्देशों की पुष्टि कर लें।',
          categoriesHeading: 'अल्ट्रासाउंड जांच का प्रकार चुनें',
          categories: [
            { id: 'whole-abdomen-pelvis', title: 'संपूर्ण पेट व पेल्विस (Whole Abdomen & Pelvis)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'obstetric-ultrasound', title: 'प्रसूति अल्ट्रासाउंड (Obstetric USG)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'gynecological-ultrasound', title: 'स्त्री रोग अल्ट्रासाउंड (Gynecological USG)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'kub-ultrasound', title: 'KUB अल्ट्रासाउंड', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'thyroid-ultrasound', title: 'थायरॉइड अल्ट्रासाउंड', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'soft-tissue-ultrasound', title: 'सॉफ्ट टिश्यू अल्ट्रासाउंड', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'other-usg', title: 'अन्य चिकित्सकीय रूप से निर्देशित जांचें', preparationInstructions: [], isClinicallyApproved: false },
          ],
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 2,
        },
        {
          id: 'digital-x-ray',
          slug: 'digital-x-ray',
          tabLabel: 'एक्स-रे',
          title: 'एक्स-रे जांच तैयारी',
          description:
            'तैयारी की आवश्यकताएं अनुरोध की गई रेडियोग्राफिक जांच के प्रकार पर निर्भर करती हैं।',
          icon: 'digital-x-ray',
          image: PATIENT_INFO_ASSETS.investigations.digitalXray,
          imageAlt: 'रेडियोलॉजी कक्ष में एक्स-रे उपकरण',
          instructions: [
            'लागू होने पर जांच का रेफरल साथ लाएं।',
            'अनुरोध की गई जांच की पुष्टि करें।',
            'उपलब्ध होने पर पिछली संबंधित इमेजिंग रिपोर्ट्स साथ रखें।',
            'संभावित गर्भावस्था सहित संबंधित चिकित्सा परिस्थितियों की जानकारी टीम को दें।',
            'रेडियोलॉजी टीम द्वारा दिए गए जांच-विशिष्ट निर्देशों का पालन करें।',
          ],
          importantNote:
            'अपनी विशिष्ट जांच के लिए रेडियोलॉजी टीम द्वारा दिए गए निर्देशों का पालन करें।',
          categoriesHeading: 'रेडियोग्राफिक जांच श्रेणियां',
          categories: [
            { id: 'chest-xray', title: 'चेस्ट एक्स-रे (Chest X-ray)', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'bone-joint-xray', title: 'हड्डी और जोड़ एक्स-रे', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'spine-xray', title: 'रीढ़ (Spine) एक्स-रे', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'extremity-xray', title: 'हाथ-पैर एक्स-रे', preparationInstructions: [], isClinicallyApproved: false },
            { id: 'other-xray', title: 'अन्य चिकित्सकीय रेडियोग्राफ', preparationInstructions: [], isClinicallyApproved: false },
          ],
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 3,
        },
        {
          id: 'ecg',
          slug: 'ecg',
          tabLabel: 'ECG',
          title: 'इलेक्ट्रोकार्डियोग्राफी (ECG) तैयारी',
          description:
            'ECG हृदय की विद्युत गतिविधि को रिकॉर्ड करता है और चिकित्सकों को हृदय की लय तथा अन्य हृदय स्थितियों का मूल्यांकन करने में सहायता करता है।',
          icon: 'ecg',
          image: PATIENT_INFO_ASSETS.investigations.ecg,
          imageAlt: 'हृदय की विद्युत तरंग दर्शाने वाला आधुनिक ECG उपकरण',
          instructions: [
            'अपॉइंटमेंट आवश्यकता और सेवा उपलब्धता की पुष्टि करें।',
            'उपलब्ध होने पर पिछली संबंधित हृदय रिपोर्ट्स साथ लाएं।',
            'पूछे जाने पर वर्तमान दवाओं की जानकारी साझा करें।',
            'स्वास्थ्य सेवा टीम द्वारा दिए गए निर्देशों का पालन करें।',
            'जांच से पहले संबंधित चिकित्सा चिंताओं के बारे में क्लिनिकल टीम को सूचित करें।',
          ],
          importantNote:
            'किसी भी व्यक्तिगत तैयारी निर्देश की पुष्टि स्वास्थ्य सेवा टीम से कर लें।',
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 4,
        },
        {
          id: 'echocardiography',
          slug: 'echocardiography',
          tabLabel: '2D Echo',
          title: '2D इकोकार्डियोग्राफी तैयारी',
          description:
            '2D इकोकार्डियोग्राफी एक कार्डियक अल्ट्रासाउंड जांच है जिसका उपयोग हृदय की संरचना और कार्यप्रणाली के मूल्यांकन के लिए किया जाता है।',
          icon: 'echocardiography',
          image: PATIENT_INFO_ASSETS.investigations.echocardiography,
          imageAlt: 'डायग्नोस्टिक कक्ष में 2D इकोकार्डियोग्राफी हृदय अल्ट्रासाउंड उपकरण',
          instructions: [
            'जांच उपलब्धता और अपॉइंटमेंट आवश्यकताओं की पुष्टि करें।',
            'पिछली संबंधित हृदय जांच रिपोर्ट्स साथ लाएं।',
            'लागू होने पर डॉक्टर का रेफरल साथ रखें।',
            'पूछे जाने पर संबंधित चिकित्सा इतिहास स्वास्थ्य सेवा टीम के साथ साझा करें।',
            'विज़िट से पहले दिए गए जांच-विशिष्ट निर्देशों का पालन करें।',
          ],
          importantNote:
            'अनुरोध की गई विशिष्ट हृदय जांच के लिए तैयारी आवश्यकताओं की पुष्टि कर लें।',
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 5,
        },
        {
          id: 'pft',
          slug: 'pft',
          tabLabel: 'PFT',
          title: 'पल्मोनरी फंक्शन टेस्ट (PFT) तैयारी',
          description:
            'पल्मोनरी फंक्शन टेस्टिंग (PFT) फेफड़ों की कार्यक्षमता का मूल्यांकन करता है और श्वसन स्थितियों के आकलन व निगरानी में सहायक होता है।',
          icon: 'pft',
          image: PATIENT_INFO_ASSETS.investigations.pft,
          imageAlt: 'स्वच्छ चिकित्सा कक्ष में PFT स्पाइरोमेट्री उपकरण',
          instructions: [
            'जांच-विशिष्ट तैयारी आवश्यकताओं की पुष्टि करें।',
            'उपलब्ध होने पर पिछली श्वसन रिपोर्ट्स साथ लाएं।',
            'श्वसन दवाओं और इनहेलर्स के बारे में स्वास्थ्य सेवा टीम को सूचित करें।',
            'अपने उपचार करने वाले चिकित्सक द्वारा दिए गए निर्देशों का पालन करें।',
            'अपॉइंटमेंट से पहले किसी भी स्पष्टीकरण के लिए रिसेप्शन से संपर्क करें।',
          ],
          importantNote:
            'दवाओं से संबंधित तैयारी निर्देश केवल उपचार करने वाले चिकित्सक या अधिकृत स्वास्थ्य विशेषज्ञ द्वारा दिए जाने चाहिए। चिकित्सकीय सलाह के बिना नियमित दवाएं बंद न करें।',
          isClinicallyApproved: true,
          isVisible: true,
          sortOrder: 6,
        },
      ],
    },
    checklistSection: {
      heading: 'आपकी विज़िट से पहले – चेकलिस्ट',
      subtitle: 'सुगम और सुव्यवस्थित विज़िट के लिए साथ लाने योग्य आवश्यक सामग्री।',
      progressTemplate: '{total} में से {checked} आइटम जांचे गए',
      resetLabel: 'रीसेट करें',
      privacyNote: 'यह चेकलिस्ट केवल आपकी सुविधा के लिए इसी डिवाइस पर सहेजी जाती है। कोई भी मेडिकल रिकॉर्ड अपलोड नहीं होता।',
      imageAlt: 'स्वच्छ चिकित्सा डेस्क पर रखा स्टेथोस्कोप',
      items: [
        { id: 'previous-medical-reports', label: 'पिछली मेडिकल रिपोर्ट्स' },
        { id: 'current-prescriptions', label: 'वर्तमान प्रिस्क्रिप्शन और दवाओं की सूची' },
        { id: 'doctor-referral', label: 'लागू होने पर डॉक्टर का रेफरल' },
        { id: 'previous-diagnostic-reports', label: 'पिछली डायग्नोस्टिक जांच रिपोर्ट्स' },
        { id: 'appointment-confirmation', label: 'प्राप्त होने पर अपॉइंटमेंट पुष्टि विवरण' },
        { id: 'identification-document', label: 'अनुरोध किए जाने पर पहचान पत्र' },
      ],
    },
    journeySection: {
      heading: 'उपचार PLUS में आपकी विज़िट प्रक्रिया',
      subtitle: 'एक सरल और सुव्यवस्थित स्वास्थ्य सेवा अनुभव।',
      note: 'आपकी वास्तविक विज़िट प्रक्रिया सेवा, क्लिनिकल आवश्यकताओं और उपलब्धता के अनुसार भिन्न हो सकती है।',
      steps: [
        {
          id: 'book',
          stepNumber: '01',
          title: 'बुकिंग',
          description: 'अपनी आवश्यक सेवा के लिए अपॉइंटमेंट अनुरोध करें।',
          icon: 'book',
        },
        {
          id: 'register',
          stepNumber: '02',
          title: 'पंजीकरण',
          description: 'रिसेप्शन पर जाकर आवश्यक पंजीकरण प्रक्रिया पूरी करें।',
          icon: 'register',
        },
        {
          id: 'consult',
          stepNumber: '03',
          title: 'परामर्श',
          description: 'आवश्यक होने पर अपना चिकित्सा परामर्श लें।',
          icon: 'consult',
        },
        {
          id: 'investigations',
          stepNumber: '04',
          title: 'जांचें',
          description: 'अनुशंसित या अनुरोधित डायग्नोस्टिक जांच पूरी करें।',
          icon: 'investigations',
        },
        {
          id: 'follow-up',
          stepNumber: '05',
          title: 'फॉलो-अप',
          description: 'लागू होने पर रिपोर्ट संबंधी जानकारी और आगे का चिकित्सा मार्गदर्शन प्राप्त करें।',
          icon: 'followup',
        },
      ],
    },
    reportsSection: {
      heading: 'रिपोर्ट्स और फॉलो-अप देखभाल',
      introduction:
        'अपनी जांच रिपोर्ट्स प्राप्त करने और आवश्यकतानुसार फॉलो-अप परामर्श की व्यवस्था करने की जानकारी जानें।',
      imageAlt: 'चिकित्सक द्वारा रोगी को डायग्नोस्टिक रिपोर्ट फोल्डर सौंपते हुए दृश्य',
      items: [
        'रिपोर्ट उपलब्धता और संग्रह निर्देशों की पुष्टि रिसेप्शन से करें।',
        'अपनी जांच के लिए दी गई जानकारी के अनुसार अपनी रिपोर्ट्स प्राप्त करें।',
        'चिकित्सा समीक्षा और आगे के परामर्श के लिए संबंधित रिपोर्ट्स साथ लाएं।',
        'उपचार, निगरानी और फॉलो-अप के संबंध में अपने डॉक्टर के निर्देशों का पालन करें।',
        'रिपोर्ट से संबंधित किसी भी प्रश्न के लिए रिसेप्शन से संपर्क करें।',
      ],
      contactReceptionLabel: 'रिसेप्शन से संपर्क करें',
    },
    lifestyleSection: {
      heading: 'सामान्य स्वास्थ्य और जीवनशैली मार्गदर्शन',
      subtitle:
        'दैनिक स्वास्थ्य, निवारक देखभाल और समग्र कल्याण बनाए रखने से जुड़ी उपयोगी जानकारी जानें।',
      ctaLabel: 'स्वास्थ्य जागरूकता देखें',
      items: [
        {
          id: 'balanced-diet',
          title: 'संतुलित आहार',
          description: 'संतुलित पोषण और नियमित, विविध भोजन के बारे में जानें।',
          icon: 'diet',
        },
        {
          id: 'physical-activity',
          title: 'शारीरिक गतिविधि',
          description: 'उम्र के अनुसार उपयुक्त और आनंददायक शारीरिक गतिविधि जानें।',
          icon: 'activity',
        },
        {
          id: 'healthy-routines',
          title: 'स्वस्थ दिनचर्या',
          description: 'स्वास्थ्य को सहारा देने वाली टिकाऊ दैनिक आदतों को जानें।',
          icon: 'routine',
        },
        {
          id: 'adequate-sleep',
          title: 'पर्याप्त नींद',
          description: 'नियमित नींद और विश्राम के महत्व को समझें।',
          icon: 'sleep',
        },
        {
          id: 'disease-prevention',
          title: 'रोग निवारण',
          description: 'निवारक देखभाल और उपयुक्त स्वास्थ्य जांचों के बारे में जानें।',
          icon: 'prevention',
        },
        {
          id: 'overall-wellbeing',
          title: 'समग्र कल्याण',
          description: 'शारीरिक और मानसिक कल्याण को सहारा देने वाली दैनिक आदतें जानें।',
          icon: 'wellbeing',
        },
      ],
    },
    resourcesSection: {
      heading: 'अतिरिक्त संसाधन',
      subtitle: 'उपयोगी जानकारी और रोगी संसाधनों तक त्वरित पहुंच।',
      soonLabel: 'शीघ्र',
      items: [
        {
          id: 'faqs',
          title: 'सामान्य प्रश्न (FAQs)',
          description: 'सामान्य प्रश्नों के उत्तर पाएं।',
          href: '/faqs',
          isEnabled: true,
        },
        {
          id: 'gallery',
          title: 'गैलरी',
          description: 'हमारे क्लिनिक और सुविधाओं की तस्वीरें देखें।',
          href: '/gallery',
          isEnabled: false,
        },
        {
          id: 'health-awareness',
          title: 'स्वास्थ्य जागरूकता',
          description: 'उपयोगी स्वास्थ्य शिक्षा लेख पढ़ें।',
          href: '/health-awareness',
          isEnabled: true,
        },
      ],
    },
    assistanceCta: {
      heading: 'क्या आपको सहायता चाहिए?',
      description:
        'अपॉइंटमेंट्स, जांच की तैयारी और आपकी विज़िट से जुड़ी किसी भी जानकारी में सहायता के लिए हमारी टीम उपलब्ध है।',
      whatsappButtonLabel: 'व्हाट्सऐप पर संपर्क करें',
      fallbackButtonLabel: 'हमारी टीम से संपर्क करें',
    },
  },
};

export function getPatientInfoContent(language: PatientInfoLanguage): PatientInfoLocaleContent {
  return PATIENT_INFO_CONTENT_BY_LANG[language] ?? PATIENT_INFO_CONTENT_BY_LANG.en;
}
