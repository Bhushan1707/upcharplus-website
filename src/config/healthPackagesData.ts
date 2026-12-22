export type PackageBenefitIcon =
  | 'earlyDetection'
  | 'preventiveCare'
  | 'comprehensiveEval'
  | 'packageCategories'
  | 'plannedOrganized'
  | 'medicalGuidance';

export type HealthPackageIcon =
  | 'basic'
  | 'comprehensive'
  | 'diabetes'
  | 'cardiac'
  | 'senior'
  | 'womens';

export type FocusAreaIcon =
  | 'activity'
  | 'shield'
  | 'heart'
  | 'droplets'
  | 'clipboard'
  | 'sparkles'
  | 'stethoscope'
  | 'userCheck';

export type JourneyStepIcon = 'choose' | 'confirm' | 'visit' | 'guidance';

export type WhyChoosePackageIcon = 'comprehensive' | 'infrastructure' | 'patientCentred' | 'preventive';

export type DiagnosticSupportAvailability = 'operational' | 'planned';

export type PackageVisibility = 'public' | 'draft' | 'hidden';

export type HealthPackageImageId =
  | 'heroFamily'
  | 'pkgBasic'
  | 'pkgComprehensive'
  | 'pkgDiabetes'
  | 'pkgCardiac'
  | 'pkgSenior'
  | 'pkgWomens'
  | 'diagLab'
  | 'diagUsg'
  | 'diagXray'
  | 'diagEcgEcho'
  | 'diagPft'
  | 'whoRoutine'
  | 'whoPreventive'
  | 'whoSenior'
  | 'whoWomens';

export interface BenefitStripItem {
  id: string;
  label: string;
  icon: PackageBenefitIcon;
}

export interface PackageFocusArea {
  id: string;
  title: string;
  description: string;
  icon: FocusAreaIcon;
}

export interface PackageInvestigationItem {
  name: string;
  explanation: string;
  preparationRequirement?: string;
}

export interface PackageInvestigationCategory {
  category: string;
  investigations: PackageInvestigationItem[];
}

export interface PackageFaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface OfficialHealthPackage {
  id: string;
  title: string;
  category: string;
  categoryLabel: string;
  shortDescription: string;
  description: string;
  fullDescription: string[];
  keyObjectives: string[];
  healthFocusAreas: PackageFocusArea[];
  suitableFor: string;
  highlights: string[];
  investigationCategories: PackageInvestigationCategory[];
  includedInvestigations: string[];
  investigationsPendingMessage: string;
  preparationSummary: string;
  preparationGuidelines: string[];
  faqs: PackageFaqItem[];
  price: string | null;
  availability: string | null;
  preparationStatus: string;
  appointmentInfo: string;
  ctaLabel: string;
  visibility: PackageVisibility;
  serviceValue: string;
  icon: HealthPackageIcon;
  imageKey: HealthPackageImageId;
  imageAlt: string;
  imagePosition: string;
}

export interface CheckupJourneyStep {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  icon: JourneyStepIcon;
}

export interface DiagnosticSupportItem {
  id: string;
  title: string;
  description: string;
  availability: DiagnosticSupportAvailability;
  detailHref: string;
  imageKey: HealthPackageImageId;
  imageAlt: string;
  imagePosition: string;
}

export interface AudienceCategoryItem {
  id: string;
  title: string;
  description: string;
  imageKey: HealthPackageImageId;
  imageAlt: string;
  imagePosition: string;
}

export interface WhyChoosePackageItem {
  id: string;
  title: string;
  description: string;
  icon: WhyChoosePackageIcon;
}

export const PACKAGE_DETAILS_MODAL_COPY = {
  investigationsEmptyStandardNotice:
    'Investigation details are being finalized. Please contact our team for the latest package information.',
  preparationVariesNote:
    'Preparation requirements vary according to the individual investigations included in the finalized package. Please avoid following generic preparation rules without confirming with our reception team.',
  enquiryHeading: 'Interested in This Package?',
  enquiryDescription:
    'Contact our team to know more about package details, availability and appointment assistance.',
  enquiryButtonFallback: 'Enquire About This Package',
  enquiryRequestNote:
    'Submitting the booking form sends an appointment request (not a confirmed appointment). Our reception team will contact you to confirm availability and next steps.',
  toBeAnnounced: 'To be announced',
} as const;

export const HEALTH_PACKAGES_PAGE_CONTENT = {
  breadcrumb: {
    homeLabel: 'Home',
    currentLabel: 'Health Check-up Packages',
  },
  hero: {
    eyebrow: 'HEALTH CHECK-UP PACKAGES',
    headingLine1: 'Preventive Care for',
    headingLine2: 'a Healthier Tomorrow.',
    description:
      'Comprehensive and well-designed health check-up packages to help you monitor your health, understand your health needs and make informed decisions about preventive healthcare.',
    primaryCta: 'Book a Check-up',
    secondaryCta: 'Explore Packages',
    imageKey: 'heroFamily' as HealthPackageImageId,
    imageAlt:
      'Happy Indian parents with their young daughter smiling outdoors in soft natural morning light representing preventive family healthcare at Upchar PLUS',
  },
  benefitsStrip: [
    { id: 'early-detection', label: 'Early Detection', icon: 'earlyDetection' },
    { id: 'preventive-healthcare', label: 'Preventive Healthcare', icon: 'preventiveCare' },
    { id: 'comprehensive-evaluation', label: 'Comprehensive Evaluation', icon: 'comprehensiveEval' },
    {
      id: 'suitable-categories',
      label: 'Suitable Package Categories',
      icon: 'packageCategories',
    },
    { id: 'planned-organized', label: 'Planned & Organized', icon: 'plannedOrganized' },
    { id: 'medical-guidance', label: 'Medical Guidance', icon: 'medicalGuidance' },
  ] as BenefitStripItem[],
  packagesSection: {
    eyebrow: 'OUR HEALTH PACKAGES',
    headingPrefix: 'Choose a ',
    headingHighlight: 'Health Check-up Package',
    description:
      'Explore our health check-up categories and find an option that suits your healthcare needs. Package contents and investigations will be updated after finalization.',
    announcementNotice: 'Package details and included investigations will be announced soon.',
    viewDetailsLabel: 'View Details',
    ctaLabel: 'Enquire Now',
    packages: [
      {
        id: 'basic-health-checkup',
        title: 'Basic Health Check-up',
        category: 'General Preventive Healthcare',
        categoryLabel: 'General Preventive Healthcare',
        shortDescription:
          'A health check-up category designed for individuals seeking a routine assessment of their general health.',
        description:
          'A health check-up category designed for individuals seeking a routine assessment of their general health.',
        fullDescription: [
          'The Basic Health Check-up is designed for individuals who want to understand their general health status and take an initial step towards preventive healthcare.',
          'It focuses on routine health assessment, identifying potential health concerns and encouraging timely medical evaluation.',
        ],
        keyObjectives: [
          'Understand general health status.',
          'Support routine health monitoring.',
          'Identify potential health concerns.',
          'Encourage preventive healthcare.',
          'Support timely medical consultation.',
        ],
        healthFocusAreas: [
          {
            id: 'basic-general-assessment',
            title: 'General health assessment',
            description:
              'Structured baseline evaluation to review overall physical well-being and everyday health status.',
            icon: 'stethoscope',
          },
          {
            id: 'basic-routine-indicators',
            title: 'Routine health indicators',
            description:
              'Attention to foundational health parameters that assist doctors in routine clinical review.',
            icon: 'clipboard',
          },
          {
            id: 'basic-general-wellness',
            title: 'General wellness evaluation',
            description:
              'Supportive overview of everyday wellness to help individuals stay informed about their health.',
            icon: 'sparkles',
          },
          {
            id: 'basic-preventive-monitoring',
            title: 'Preventive health monitoring',
            description:
              'Encourages periodic check-ups so potential changes are discussed early with a physician.',
            icon: 'shield',
          },
        ],
        suitableFor: 'Individuals interested in routine health assessments and preventive healthcare.',
        highlights: [
          'Focused on routine general health assessment',
          'Supports timely preventive medical evaluation',
          'Organized under one roof at Upchar PLUS',
        ],
        investigationCategories: [],
        includedInvestigations: [],
        investigationsPendingMessage:
          'Investigations included in this package will be announced soon.',
        preparationSummary:
          'Preparation requirements will depend on the investigations finalized for this package. Please confirm the instructions with reception before visiting.',
        preparationGuidelines: [
          'Confirm the Basic Health Check-up details and current availability with reception before visiting.',
          'Ask reception whether any specific preparation is needed once your investigation list is confirmed.',
          'Carry relevant previous health records or prescriptions if you have them.',
          'Inform our clinical team about any ongoing medications or known health conditions.',
        ],
        faqs: [
          {
            id: 'basic-faq-1',
            question: 'What does the Basic Health Check-up cover?',
            answer:
              'The Basic Health Check-up is a general preventive healthcare category designed to support routine health assessment, monitor general health status and encourage timely medical evaluation. Specific investigation details will be published once finalized by the centre.',
          },
          {
            id: 'basic-faq-2',
            question: 'Who may consider this package?',
            answer:
              'Individuals interested in routine health assessments and taking an initial step towards preventive healthcare may consider exploring this category in consultation with our team.',
          },
          {
            id: 'basic-faq-3',
            question: 'Do I need an appointment for the Basic Health Check-up?',
            answer:
              'Yes. Submitting an appointment request allows our reception team to confirm package availability, finalized details and a convenient time for your visit.',
          },
          {
            id: 'basic-faq-4',
            question: 'How should I prepare before my visit?',
            answer:
              'Preparation requirements depend on the investigations finalized for this package. Our reception team will share the exact instructions applicable to your visit when confirming your appointment.',
          },
          {
            id: 'basic-faq-5',
            question: 'When will the final investigation details be available?',
            answer:
              'Investigations included in this package will be announced soon. You can submit an enquiry now and our team will share the latest confirmed information.',
          },
        ],
        price: null,
        availability: null,
        preparationStatus: 'Confirmed by reception per final tests',
        appointmentInfo: 'Appointment request confirmed by reception',
        ctaLabel: 'Enquire About Basic Health Check-up',
        visibility: 'public',
        serviceValue: 'Basic Health Check-up',
        icon: 'basic',
        imageKey: 'pkgBasic',
        imageAlt:
          'Clinical stethoscope and health assessment checklist arranged neatly for Basic Health Check-up',
        imagePosition: 'center center',
      },
      {
        id: 'comprehensive-health-checkup',
        title: 'Comprehensive Health Check-up',
        category: 'Comprehensive Preventive Healthcare',
        categoryLabel: 'Comprehensive Preventive Healthcare',
        shortDescription:
          'A broader health assessment category designed to provide a more comprehensive overview of general health.',
        description:
          'A broader health assessment category designed to provide a more comprehensive overview of general health.',
        fullDescription: [
          "The Comprehensive Health Check-up is designed to provide a broader overview of an individual's health through a planned preventive health assessment.",
          'It aims to support the evaluation of different aspects of general health and help identify areas that may require further medical attention.',
        ],
        keyObjectives: [
          'Broader health evaluation.',
          'Preventive health assessment.',
          'Support early identification of potential health concerns.',
          'Encourage regular health monitoring.',
          'Support informed medical consultation.',
        ],
        healthFocusAreas: [
          {
            id: 'comp-general-eval',
            title: 'General health evaluation',
            description:
              'Broader review of general physical health across key everyday wellness dimensions.',
            icon: 'stethoscope',
          },
          {
            id: 'comp-metabolic',
            title: 'Metabolic health',
            description:
              'Considers core metabolic health factors as part of a planned preventive overview.',
            icon: 'activity',
          },
          {
            id: 'comp-organ-assessment',
            title: 'Organ-related health assessment',
            description:
              'Supports structured evaluation of major organ-related health considerations as finalized.',
            icon: 'clipboard',
          },
          {
            id: 'comp-wellness-indicators',
            title: 'General wellness indicators',
            description:
              'Helps provide a clearer picture of overall wellness indicators for medical follow-up.',
            icon: 'sparkles',
          },
          {
            id: 'comp-preventive-healthcare',
            title: 'Preventive healthcare',
            description:
              'Designed to encourage proactive, periodic health evaluation and informed clinical guidance.',
            icon: 'shield',
          },
        ],
        suitableFor: 'Individuals looking for a broader preventive health assessment.',
        highlights: [
          'Broader multi-area preventive health overview',
          'Supports informed medical consultation and follow-up',
          'Planned assessment coordinated at Upchar PLUS',
        ],
        investigationCategories: [],
        includedInvestigations: [],
        investigationsPendingMessage:
          'Complete investigation details will be updated after package finalization.',
        preparationSummary:
          'Preparation instructions will be provided according to the final investigation list.',
        preparationGuidelines: [
          'Confirm finalized Comprehensive Health Check-up inclusions and timing with reception.',
          'Follow the specific preparation instructions shared for each confirmed investigation.',
          'Bring previous diagnostic summaries or medical records if requested.',
          'Share relevant medical history and current medications with the healthcare team.',
        ],
        faqs: [
          {
            id: 'comp-faq-1',
            question: 'What does the Comprehensive Health Check-up cover?',
            answer:
              'This category is designed for a broader preventive health evaluation covering general health, metabolic health, organ-related considerations and wellness indicators. The finalized investigation list will be published upon confirmation.',
          },
          {
            id: 'comp-faq-2',
            question: 'Who may consider this package?',
            answer:
              'Individuals looking for a broader preventive health assessment and structured general health overview may consider discussing this package with our clinic team.',
          },
          {
            id: 'comp-faq-3',
            question: 'Do I need an appointment in advance?',
            answer:
              'Yes. Requesting an appointment in advance helps our reception team coordinate availability and communicate all finalized package details clearly before your visit.',
          },
          {
            id: 'comp-faq-4',
            question: 'How should I prepare for a Comprehensive Health Check-up?',
            answer:
              'Preparation instructions will be provided according to the final investigation list confirmed for your appointment, as requirements differ between individual investigations.',
          },
          {
            id: 'comp-faq-5',
            question: 'When will the complete list of included investigations be available?',
            answer:
              'Complete investigation details will be updated after package finalization. Please enquire with our reception team for the latest updates.',
          },
        ],
        price: null,
        availability: null,
        preparationStatus: 'Provided per finalized investigation list',
        appointmentInfo: 'Appointment request confirmed by reception',
        ctaLabel: 'Enquire About Comprehensive Health Check-up',
        visibility: 'public',
        serviceValue: 'Comprehensive Health Check-up',
        icon: 'comprehensive',
        imageKey: 'pkgComprehensive',
        imageAlt:
          'Physician discussing preventive health check-up care with a family at Upchar PLUS',
        imagePosition: 'center 22%',
      },
      {
        id: 'diabetes-health-checkup',
        title: 'Diabetes Health Check-up',
        category: 'Diabetes-related Health Assessment',
        categoryLabel: 'Diabetes-related Health Assessment',
        shortDescription:
          'A dedicated health check-up category focused on diabetes-related health assessment.',
        description:
          'A dedicated health check-up category focused on diabetes-related health assessment.',
        fullDescription: [
          'The Diabetes Health Check-up is designed around diabetes-related health assessment and monitoring.',
          'It focuses on supporting the evaluation of blood glucose-related health indicators and broader health considerations associated with diabetes.',
        ],
        keyObjectives: [
          'Support diabetes-related health monitoring.',
          'Encourage regular health assessment.',
          'Support evaluation of diabetes-related health concerns.',
          'Promote preventive healthcare.',
          'Encourage appropriate medical follow-up.',
        ],
        healthFocusAreas: [
          {
            id: 'diab-glucose-assessment',
            title: 'Blood glucose-related assessment',
            description:
              'Dedicated focus on evaluating blood glucose-related health indicators as finalized by the centre.',
            icon: 'droplets',
          },
          {
            id: 'diab-monitoring',
            title: 'Diabetes monitoring',
            description:
              'Supports structured, periodic assessment for individuals tracking diabetes-related health.',
            icon: 'activity',
          },
          {
            id: 'diab-metabolic',
            title: 'Metabolic health',
            description:
              'Considers metabolic balance alongside broader diabetes-related wellness priorities.',
            icon: 'clipboard',
          },
          {
            id: 'diab-related-considerations',
            title: 'Diabetes-related health considerations',
            description:
              'Encourages awareness of associated health areas that doctors commonly review during follow-up.',
            icon: 'stethoscope',
          },
          {
            id: 'diab-preventive',
            title: 'General preventive healthcare',
            description:
              'Promotes organized preventive evaluation and timely clinical guidance.',
            icon: 'shield',
          },
        ],
        suitableFor: 'Individuals interested in diabetes-related health assessment and monitoring.',
        highlights: [
          'Focused on diabetes-related health assessment',
          'Supports periodic monitoring and medical follow-up',
          'Coordinated at Upchar PLUS Mhasrul, Nashik',
        ],
        investigationCategories: [],
        includedInvestigations: [],
        investigationsPendingMessage:
          'Diabetes-related investigation details will be announced soon.',
        preparationSummary:
          'Specific preparation instructions will depend on the investigations included in the finalized package.',
        preparationGuidelines: [
          'Confirm finalized Diabetes Health Check-up details with reception before your appointment.',
          'Ask about investigation-specific preparation instructions rather than assuming meal or medicine changes.',
          'Inform the medical team about any diabetes medications or relevant medical history.',
          'Carry previous glucose records or medical reports if requested by reception.',
        ],
        faqs: [
          {
            id: 'diab-faq-1',
            question: 'What does the Diabetes Health Check-up cover?',
            answer:
              'This package category is focused on diabetes-related health assessment, monitoring blood glucose-related indicators and reviewing broader associated health considerations. Confirmed investigation inclusions will be announced after finalization.',
          },
          {
            id: 'diab-faq-2',
            question: 'Who may consider this package?',
            answer:
              'Individuals interested in diabetes-related health assessment, regular monitoring and preventive clinical follow-up may consider exploring this category.',
          },
          {
            id: 'diab-faq-3',
            question: 'Do I need an appointment before visiting?',
            answer:
              'Yes. Submitting an appointment request helps our reception team confirm package details, scheduling and any applicable preparation instructions.',
          },
          {
            id: 'diab-faq-4',
            question: 'How should I prepare for this check-up?',
            answer:
              'Specific preparation instructions depend on the investigations included in the finalized package. Always confirm with reception and do not alter prescribed medications without medical advice.',
          },
          {
            id: 'diab-faq-5',
            question: 'When will the diabetes investigation list be finalized?',
            answer:
              'Diabetes-related investigation details will be announced soon after clinic approval. Contact our team for current updates.',
          },
        ],
        price: null,
        availability: null,
        preparationStatus: 'Depends on finalized investigations',
        appointmentInfo: 'Appointment request confirmed by reception',
        ctaLabel: 'Enquire About Diabetes Health Check-up',
        visibility: 'public',
        serviceValue: 'Diabetes Health Check-up',
        icon: 'diabetes',
        imageKey: 'pkgDiabetes',
        imageAlt:
          'Blood glucose meter and testing strips placed neatly on a clean clinical consultation surface',
        imagePosition: 'center center',
      },
      {
        id: 'cardiac-risk-assessment',
        title: 'Cardiac Risk Assessment',
        category: 'Cardiovascular Health Assessment',
        categoryLabel: 'Cardiovascular Health Assessment',
        shortDescription:
          'A health assessment category focused on evaluating cardiovascular health and associated risk factors.',
        description:
          'A health assessment category focused on evaluating cardiovascular health and associated risk factors.',
        fullDescription: [
          'The Cardiac Risk Assessment is designed to support the evaluation of cardiovascular health and associated risk factors.',
          'It focuses on understanding relevant health indicators and encouraging timely medical assessment for better cardiovascular health awareness.',
        ],
        keyObjectives: [
          'Promote cardiovascular health awareness.',
          'Support assessment of relevant risk factors.',
          'Encourage preventive heart healthcare.',
          'Support appropriate medical evaluation.',
          'Promote regular health monitoring.',
        ],
        healthFocusAreas: [
          {
            id: 'cardiac-cardiovascular',
            title: 'Cardiovascular health',
            description:
              'Supports structured awareness and evaluation of overall cardiovascular health indicators.',
            icon: 'heart',
          },
          {
            id: 'cardiac-bp-risk',
            title: 'Blood pressure-related risk factors',
            description:
              'Focuses on reviewing blood pressure and related cardiovascular risk considerations.',
            icon: 'activity',
          },
          {
            id: 'cardiac-metabolic',
            title: 'Metabolic health considerations',
            description:
              'Considers metabolic indicators that relate to long-term heart and vascular wellness.',
            icon: 'clipboard',
          },
          {
            id: 'cardiac-heart-assessment',
            title: 'Heart health assessment',
            description:
              'Encourages timely clinical evaluation and organized heart-focused preventive follow-up.',
            icon: 'stethoscope',
          },
          {
            id: 'cardiac-preventive',
            title: 'General preventive care',
            description:
              'Promotes consistent preventive health habits and periodic medical review.',
            icon: 'shield',
          },
        ],
        suitableFor:
          'Individuals interested in understanding their cardiovascular health and associated risk factors.',
        highlights: [
          'Focused on cardiovascular health awareness',
          'Supports evaluation of heart-related risk factors',
          'Guides timely preventive medical consultation',
        ],
        investigationCategories: [],
        includedInvestigations: [],
        investigationsPendingMessage: 'Cardiac assessment investigations will be announced soon.',
        preparationSummary:
          'Instructions will be provided according to the finalized investigations.',
        preparationGuidelines: [
          'Confirm finalized Cardiac Risk Assessment details and availability with reception.',
          'Follow the exact preparation instructions given for the confirmed investigations.',
          'Inform the medical team about blood pressure history, cardiac symptoms or ongoing medications.',
          'Carry previous cardiac or general medical reports if available.',
        ],
        faqs: [
          {
            id: 'cardiac-faq-1',
            question: 'What does the Cardiac Risk Assessment cover?',
            answer:
              'This category is designed to support cardiovascular health awareness and the assessment of relevant heart-related risk factors. Specific investigations will be announced only after the clinic finalizes the package.',
          },
          {
            id: 'cardiac-faq-2',
            question: 'Who may consider this package?',
            answer:
              'Individuals interested in understanding their cardiovascular health, reviewing associated risk factors and pursuing preventive heart healthcare may consider this category.',
          },
          {
            id: 'cardiac-faq-3',
            question: 'Do I need an appointment for a Cardiac Risk Assessment?',
            answer:
              'Yes. Please submit an appointment request so our reception team can confirm package availability, investigation details and scheduling.',
          },
          {
            id: 'cardiac-faq-4',
            question: 'How should I prepare before visiting?',
            answer:
              'Preparation instructions will be provided according to the finalized investigations confirmed for your visit. Please do not stop prescribed heart or blood pressure medicines unless advised by your doctor.',
          },
          {
            id: 'cardiac-faq-5',
            question: 'When will cardiac investigation details be announced?',
            answer:
              'Cardiac assessment investigations will be announced soon after clinical finalization. Contact our reception team for the latest information.',
          },
        ],
        price: null,
        availability: null,
        preparationStatus: 'Provided per finalized investigations',
        appointmentInfo: 'Appointment request confirmed by reception',
        ctaLabel: 'Enquire About Cardiac Risk Assessment',
        visibility: 'public',
        serviceValue: 'Cardiac Risk Assessment',
        icon: 'cardiac',
        imageKey: 'pkgCardiac',
        imageAlt:
          'Stethoscope beside a cardiac ECG monitor screen supporting cardiovascular risk assessment',
        imagePosition: 'center center',
      },
      {
        id: 'senior-citizen-health-checkup',
        title: 'Senior Citizen Health Check-up',
        category: 'Senior Citizen Preventive Healthcare',
        categoryLabel: 'Senior Citizen Preventive Healthcare',
        shortDescription:
          'A preventive healthcare category designed around the health assessment needs of senior citizens.',
        description:
          'A preventive healthcare category designed around the health assessment needs of senior citizens.',
        fullDescription: [
          'The Senior Citizen Health Check-up is designed around the general healthcare assessment needs of older adults.',
          'It emphasizes preventive health evaluation, routine health monitoring and identifying health concerns that may require further medical attention.',
        ],
        keyObjectives: [
          'Support age-related health assessment.',
          'Encourage regular health monitoring.',
          'Promote preventive healthcare.',
          'Support evaluation of general health concerns.',
          'Encourage appropriate medical consultation.',
        ],
        healthFocusAreas: [
          {
            id: 'senior-general',
            title: 'General health assessment',
            description:
              'Comprehensive attention to everyday health status and age-appropriate preventive evaluation.',
            icon: 'userCheck',
          },
          {
            id: 'senior-metabolic',
            title: 'Metabolic health',
            description:
              'Reviews key metabolic considerations relevant to older adults during periodic monitoring.',
            icon: 'activity',
          },
          {
            id: 'senior-cardiovascular',
            title: 'Cardiovascular health considerations',
            description:
              'Supports awareness of cardiovascular wellness indicators important in later life stages.',
            icon: 'heart',
          },
          {
            id: 'senior-kidney-liver',
            title: 'Kidney and liver health considerations',
            description:
              'Considers vital organ wellness priorities that help guide ongoing medical consultation.',
            icon: 'clipboard',
          },
          {
            id: 'senior-wellness',
            title: 'General wellness and preventive care',
            description:
              'Encourages comfortable, organized preventive care tailored to individual senior needs.',
            icon: 'shield',
          },
        ],
        suitableFor:
          'Senior citizens and older adults interested in routine preventive health assessment.',
        highlights: [
          'Designed around older adult preventive care needs',
          'Supports comfortable, organized routine monitoring',
          'Tailored clinical guidance based on individual health',
        ],
        investigationCategories: [],
        includedInvestigations: [],
        investigationsPendingMessage:
          'Senior citizen health check-up investigations will be announced soon.',
        preparationSummary:
          'Preparation requirements will be shared according to the selected investigations and individual requirements.',
        preparationGuidelines: [
          'Confirm finalized Senior Citizen Health Check-up details and preferred timing with reception.',
          'Follow the tailored preparation instructions shared for the selected investigations.',
          'Bring a complete list of ongoing medications and previous medical summaries.',
          'Inform the team if mobility or comfort assistance is helpful during your visit.',
        ],
        faqs: [
          {
            id: 'senior-faq-1',
            question: 'What does the Senior Citizen Health Check-up cover?',
            answer:
              'This category is designed around older adult preventive healthcare, emphasizing general health assessment, metabolic, cardiovascular, kidney and liver health considerations, and routine monitoring. Exact investigations will be shared once finalized.',
          },
          {
            id: 'senior-faq-2',
            question: 'Who may consider this package?',
            answer:
              'Senior citizens and older adults interested in routine preventive health assessment and regular clinical review may consider this category based on individual needs and medical guidance.',
          },
          {
            id: 'senior-faq-3',
            question: 'Do I need an appointment in advance?',
            answer:
              'Yes. Requesting an appointment helps our team arrange a smooth, comfortable visit and confirm all package details in advance.',
          },
          {
            id: 'senior-faq-4',
            question: 'How should senior citizens prepare for this check-up?',
            answer:
              'Preparation requirements are shared according to the selected investigations and individual health requirements. Please consult reception before modifying meal times or regular medicines.',
          },
          {
            id: 'senior-faq-5',
            question: 'When will the investigation list be finalized?',
            answer:
              'Senior citizen health check-up investigations will be announced soon. Contact reception for the latest package details and individual guidance.',
          },
        ],
        price: null,
        availability: null,
        preparationStatus: 'Shared per selected investigations & needs',
        appointmentInfo: 'Appointment request confirmed by reception',
        ctaLabel: 'Enquire About Senior Citizen Health Check-up',
        visibility: 'public',
        serviceValue: 'Senior Citizen Health Check-up',
        icon: 'senior',
        imageKey: 'pkgSenior',
        imageAlt:
          'Doctor conversing warmly with a senior couple during a preventive health check-up visit',
        imagePosition: 'center 22%',
      },
      {
        id: 'womens-health-checkup',
        title: "Women's Health Check-up",
        category: "Women's Preventive Healthcare",
        categoryLabel: "Women's Preventive Healthcare",
        shortDescription:
          "A dedicated health check-up category focused on women's preventive healthcare needs.",
        description:
          "A dedicated health check-up category focused on women's preventive healthcare needs.",
        fullDescription: [
          "The Women's Health Check-up is designed to support women's preventive healthcare and general health assessment.",
          "It focuses on women's wellness, general health evaluation and encouraging timely medical consultation for relevant health concerns.",
        ],
        keyObjectives: [
          "Promote women's preventive healthcare.",
          'Encourage regular health assessments.',
          'Support general wellness evaluation.',
          "Improve awareness of women's health.",
          'Encourage appropriate medical consultation.',
        ],
        healthFocusAreas: [
          {
            id: 'womens-general',
            title: 'General health assessment',
            description:
              'Foundational review of general health parameters supporting everyday vitality and wellness.',
            icon: 'stethoscope',
          },
          {
            id: 'womens-wellness',
            title: "Women's wellness",
            description:
              "Dedicated attention to women's preventive health priorities and overall well-being.",
            icon: 'sparkles',
          },
          {
            id: 'womens-thyroid-metabolic',
            title: 'Thyroid and metabolic health considerations',
            description:
              "Considers thyroid and metabolic wellness factors relevant to women's preventive evaluation.",
            icon: 'activity',
          },
          {
            id: 'womens-preventive',
            title: 'General preventive healthcare',
            description:
              'Supports proactive periodic health check-ups and informed medical consultation.',
            icon: 'shield',
          },
          {
            id: 'womens-age-appropriate',
            title: 'Age-appropriate health assessment',
            description:
              'Encourages thoughtful evaluation aligned with individual life-stage health needs.',
            icon: 'userCheck',
          },
        ],
        suitableFor: 'Women interested in preventive healthcare and general health assessment.',
        highlights: [
          "Dedicated to women's preventive healthcare",
          'Supports general, thyroid and metabolic wellness awareness',
          'Respectful, private consultation environment',
        ],
        investigationCategories: [],
        includedInvestigations: [],
        investigationsPendingMessage:
          "Women's health check-up investigations will be announced soon.",
        preparationSummary: 'Preparation instructions will depend on the finalized investigations.',
        preparationGuidelines: [
          "Confirm finalized Women's Health Check-up details and availability with reception.",
          'Ask about preparation instructions applicable to the finalized investigations before your visit.',
          'Carry previous health reports or prescriptions if requested.',
          'Share relevant medical history and ongoing medications with the medical team.',
        ],
        faqs: [
          {
            id: 'womens-faq-1',
            question: "What does the Women's Health Check-up cover?",
            answer:
              "This category is designed to support women's preventive healthcare, general health evaluation, thyroid and metabolic considerations, and age-appropriate wellness assessment. Finalized investigations will be published after clinic approval.",
          },
          {
            id: 'womens-faq-2',
            question: 'Who may consider this package?',
            answer:
              'Women interested in preventive healthcare, regular wellness evaluation and age-appropriate general health assessment may consider this category in consultation with our team.',
          },
          {
            id: 'womens-faq-3',
            question: 'Do I need an appointment before visiting?',
            answer:
              'Yes. Submitting an appointment request allows our reception team to confirm package details, scheduling and any preparation guidance ahead of your visit.',
          },
          {
            id: 'womens-faq-4',
            question: 'How should I prepare for this check-up?',
            answer:
              'Preparation instructions will depend on the finalized investigations included in the package. Our reception team will provide exact guidance when confirming your appointment.',
          },
          {
            id: 'womens-faq-5',
            question: "When will Women's Health Check-up investigation details be available?",
            answer:
              "Women's health check-up investigations will be announced soon. Please contact our team for the latest confirmed information.",
          },
        ],
        price: null,
        availability: null,
        preparationStatus: 'Depends on finalized investigations',
        appointmentInfo: 'Appointment request confirmed by reception',
        ctaLabel: "Enquire About Women's Health Check-up",
        visibility: 'public',
        serviceValue: "Women's Health Check-up",
        icon: 'womens',
        imageKey: 'pkgWomens',
        imageAlt:
          "Female doctor consulting with an adult woman patient for a Women's Health Check-up",
        imagePosition: 'center 20%',
      },
    ] as OfficialHealthPackage[],
  },
  journeySection: {
    eyebrow: 'HEALTH CHECK-UP EXPERIENCE',
    headingPrefix: 'Your ',
    headingHighlight: 'Health Check-up Journey',
    description:
      'A clear, organized process designed to help you confirm the right health check-up category and receive appropriate clinical guidance.',
    footnote:
      'Included investigations and consultation steps depend on the specific health check-up category confirmed with reception.',
    steps: [
      {
        id: 'choose-package',
        stepNumber: '01',
        title: 'Choose Your Package',
        description: 'Explore the available health check-up categories.',
        icon: 'choose',
      },
      {
        id: 'confirm-appointment',
        stepNumber: '02',
        title: 'Confirm Your Appointment',
        description: 'Contact our reception team to confirm package details and availability.',
        icon: 'confirm',
      },
      {
        id: 'visit-centre',
        stepNumber: '03',
        title: 'Visit Our Centre',
        description: 'Visit Upchar PLUS for the confirmed healthcare services.',
        icon: 'visit',
      },
      {
        id: 'medical-guidance',
        stepNumber: '04',
        title: 'Medical Guidance',
        description:
          'Receive appropriate guidance based on your consultation and investigations.',
        icon: 'guidance',
      },
    ] as CheckupJourneyStep[],
  },
  diagnosticSupportSection: {
    eyebrow: 'DIAGNOSTIC SUPPORT',
    headingPrefix: 'Healthcare & Diagnostic Support ',
    headingHighlight: 'Under One Roof',
    description:
      'Upchar PLUS brings together medical consultation and diagnostic services to support organized healthcare evaluation.',
    scopeNote:
      'Diagnostic services listed below reflect available and planned capabilities at Upchar PLUS subject to operational schedules and applicable approvals. Not every diagnostic service is included in every health check-up package.',
    ctaLabel: 'Explore Service',
    services: [
      {
        id: 'laboratory-investigations',
        title: 'Laboratory Investigations',
        description:
          'Organized pathology and routine blood investigations to support preventive screening and clinical monitoring.',
        availability: 'operational',
        detailHref: '/diagnostics/laboratory',
        imageKey: 'diagLab',
        imageAlt:
          'Pathology specialist handling labeled blood investigation tubes beside laboratory instruments',
        imagePosition: 'center center',
      },
      {
        id: 'ultrasonography-usg',
        title: 'Ultrasonography (USG)',
        description:
          'Non-invasive ultrasound imaging examinations to support internal organ assessment as clinically indicated.',
        availability: 'operational',
        detailHref: '/diagnostics/ultrasonography',
        imageKey: 'diagUsg',
        imageAlt: 'Modern ultrasonography console and examination room at Upchar PLUS',
        imagePosition: 'center center',
      },
      {
        id: 'digital-xray',
        title: 'X-ray',
        description:
          'X-ray imaging to assist in chest, orthopedic and general diagnostic evaluations.',
        availability: 'operational',
        detailHref: '/diagnostics/x-ray',
        imageKey: 'diagXray',
        imageAlt: 'Modern X-ray radiography suite prepared for diagnostic imaging',
        imagePosition: 'center center',
      },
      {
        id: 'ecg-2d-echo',
        title: 'ECG & 2D Echocardiography',
        description:
          'Cardiac electrical rhythm recording and ultrasound heart evaluation supporting cardiovascular assessment.',
        availability: 'planned',
        detailHref: '/diagnostics/ecg',
        imageKey: 'diagEcgEcho',
        imageAlt: '2D Echocardiography cardiac ultrasound monitor and diagnostic transducer',
        imagePosition: 'center center',
      },
      {
        id: 'pft',
        title: 'Pulmonary Function Test (PFT)',
        description:
          'Respiratory spirometry evaluation to measure lung capacity and assist in airway health assessment.',
        availability: 'planned',
        detailHref: '/diagnostics/pft',
        imageKey: 'diagPft',
        imageAlt: 'Pulmonary Function Test spirometer and respiratory diagnostic chart display',
        imagePosition: 'center center',
      },
    ] as DiagnosticSupportItem[],
  },
  preparationSection: {
    eyebrow: 'PREPARATION & GUIDANCE',
    headingPrefix: 'Preparation Guidelines & ',
    headingHighlight: 'Important Information',
    leftCard: {
      title: 'Before Your Health Check-up',
      points: [
        'Confirm the selected package with reception.',
        'Ask about preparation requirements before your visit.',
        'Follow the instructions provided for individual investigations.',
        'Carry previous medical reports if requested.',
        'Inform the medical team about relevant medical history and medications.',
      ],
    },
    rightCard: {
      title: 'Important Information',
      points: [
        'Preparation requirements may differ between investigations.',
        'Some investigations may require specific preparation.',
        'Package contents will be communicated after finalization.',
        'Additional investigations may be advised based on clinical requirements.',
        'Contact reception if you need assistance before your appointment.',
      ],
    },
  },
  whoShouldExploreSection: {
    eyebrow: 'WHO IS IT FOR?',
    headingPrefix: 'Who Should Explore ',
    headingHighlight: 'These Packages?',
    description:
      'Preventive health check-up categories are structured to support individuals and families at different life stages.',
    disclaimer:
      'Disclaimer: The appropriate health check-up package and individual investigations should be selected based on personal health requirements and qualified medical guidance.',
    categories: [
      {
        id: 'routine-assessments',
        title: 'Routine Health Assessments',
        description:
          'Individuals planning routine health assessments to stay aware of their baseline health.',
        imageKey: 'whoRoutine',
        imageAlt: 'Healthy Indian adult smiling calmly in a bright sunlit home environment',
        imagePosition: 'center 22%',
      },
      {
        id: 'preventive-healthcare',
        title: 'Preventive Healthcare Seekers',
        description:
          'People interested in preventive healthcare and organized periodic health monitoring.',
        imageKey: 'whoPreventive',
        imageAlt: 'Healthy Indian couple enjoying an active morning walk along a sunlit green path',
        imagePosition: 'center 26%',
      },
      {
        id: 'senior-citizens',
        title: 'Senior Citizens',
        description:
          'Senior citizens exploring age-appropriate health assessments and regular clinical review.',
        imageKey: 'whoSenior',
        imageAlt: 'Cheerful Indian senior couple smiling together in natural morning garden light',
        imagePosition: 'center 22%',
      },
      {
        id: 'womens-preventive',
        title: "Women's Preventive Health",
        description:
          "Women exploring preventive health check-up options tailored to women's wellness needs.",
        imageKey: 'whoWomens',
        imageAlt: 'Smiling Indian woman in a bright airy living room reflecting everyday wellness',
        imagePosition: 'center 22%',
      },
    ] as AudienceCategoryItem[],
  },
  whyChooseSection: {
    headingPrefix: 'Why Choose ',
    headingHighlight: 'Upchar PLUS?',
    benefits: [
      {
        id: 'comprehensive-healthcare',
        title: 'Comprehensive Healthcare',
        description: 'Medical consultation and diagnostic services under one roof.',
        icon: 'comprehensive',
      },
      {
        id: 'modern-infrastructure',
        title: 'Modern Diagnostic Infrastructure',
        description: 'Technology-supported diagnostic facilities.',
        icon: 'infrastructure',
      },
      {
        id: 'patient-centred-care',
        title: 'Patient-Centred Care',
        description: 'Personalized attention and patient-friendly communication.',
        icon: 'patientCentred',
      },
      {
        id: 'preventive-healthcare',
        title: 'Preventive Healthcare',
        description: 'Focus on health awareness and early evaluation.',
        icon: 'preventive',
      },
    ] as WhyChoosePackageItem[],
  },
  ctaSection: {
    headingPrefix: 'Take a Proactive Step Towards ',
    headingHighlight: 'Better Health.',
    description:
      'Book your health check-up today and take an informed step towards preventive healthcare.',
    primaryCta: 'Book a Check-up',
    secondaryCta: 'Contact Us',
  },
};

export function getDiagnosticAvailabilityLabel(
  availability: DiagnosticSupportAvailability
): string {
  if (availability === 'operational') {
    return 'Available at Centre';
  }
  return 'Planned · Subject to availability';
}

export function getVisibleHealthPackages(): OfficialHealthPackage[] {
  return HEALTH_PACKAGES_PAGE_CONTENT.packagesSection.packages.filter(
    (pkg) => pkg.visibility === 'public'
  );
}

export function getPackageById(id: string): OfficialHealthPackage | undefined {
  return HEALTH_PACKAGES_PAGE_CONTENT.packagesSection.packages.find((pkg) => pkg.id === id);
}

export function formatPackageFieldValue(value: string | null | undefined): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : PACKAGE_DETAILS_MODAL_COPY.toBeAnnounced;
}

export function getPackageInvestigationCountLabel(pkg: OfficialHealthPackage): string {
  const categorizedCount = pkg.investigationCategories.reduce(
    (sum, cat) => sum + cat.investigations.length,
    0
  );
  const totalCount = categorizedCount > 0 ? categorizedCount : pkg.includedInvestigations.length;
  if (totalCount === 0) {
    return PACKAGE_DETAILS_MODAL_COPY.toBeAnnounced;
  }
  return `${totalCount} ${totalCount === 1 ? 'investigation' : 'investigations'}`;
}

export function hasUniquePageImageKeys(): boolean {
  const keys: HealthPackageImageId[] = [
    HEALTH_PACKAGES_PAGE_CONTENT.hero.imageKey,
    ...HEALTH_PACKAGES_PAGE_CONTENT.packagesSection.packages.map((p) => p.imageKey),
    ...HEALTH_PACKAGES_PAGE_CONTENT.diagnosticSupportSection.services.map((s) => s.imageKey),
    ...HEALTH_PACKAGES_PAGE_CONTENT.whoShouldExploreSection.categories.map((c) => c.imageKey),
  ];
  return new Set(keys).size === keys.length;
}
