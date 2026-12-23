export type LeadershipCategory =
  | 'founders-board'
  | 'executive-administration'
  | 'clinical-operations';

export const LEADERSHIP_CATEGORIES = ['our-doctors', 'executive-administration'] as const;
export type LeadershipDirectoryCategory = (typeof LEADERSHIP_CATEGORIES)[number];

export type ProfileType =
  | 'founder-doctor'
  | 'founder-director'
  | 'medical-leadership'
  | 'executive-leadership'
  | 'advisory'
  | 'clinical-operations'
  | 'technical-leadership'
  | 'digital-operations';

export type TeamLanguage = 'en' | 'mr' | 'hi';

export type ProfileBadgeIcon =
  | 'stethoscope'
  | 'building'
  | 'shield'
  | 'briefcase'
  | 'users'
  | 'cpu'
  | 'award'
  | 'heart';

export type LeadershipSpecialtyIcon =
  | 'stethoscope'
  | 'imaging-monitor'
  | 'ayurveda-mortar';

export type ExpertiseCategoryIcon =
  | 'diabetes'
  | 'cardio'
  | 'thyroid'
  | 'infectious'
  | 'renal'
  | 'liver'
  | 'respiratory'
  | 'preventive';

export type ApproachStepIcon =
  | 'evaluation'
  | 'diagnosis'
  | 'treatment'
  | 'education'
  | 'continuity'
  | 'strategy'
  | 'coordination'
  | 'quality';

export interface Qualification {
  degree: string;
  subtitle?: string | null;
  institution?: string | null;
  year?: string | null;
  specialization?: string | null;
}

export interface HospitalAppointment {
  hospitalName: string;
  location: string;
  designation: string;
  verificationPending?: boolean;
}

export interface ExpertiseCategory {
  id: string;
  title: string;
  icon: ExpertiseCategoryIcon;
  conditions: string[];
}

export interface ClinicalApproachStep {
  id: string;
  title: string;
  description: string;
  icon: ApproachStepIcon;
}

export interface ClinicalApproachConfig {
  headingPrefix: string;
  headingHighlight: string;
  subtitle: string;
  steps: ClinicalApproachStep[];
}

export interface ProfileVisionConfig {
  titlePrefix: string;
  titleHighlight: string;
  intro: string;
  objectives: string[];
  closing: string;
  showMedicalVisual?: boolean;
}

export interface ProfileHeroBadge {
  label: string;
  icon: ProfileBadgeIcon;
}

export interface ProfileCTAConfig {
  heading: string;
  description: string;
  buttonLabel: string;
  preselectService?: string;
}

export interface ProfileDetailContent {
  heroBadges: ProfileHeroBadge[];
  shortIntroduction: string | null;
  fullIntroduction: string[];
  quote: string | null;
  roleOverview?: string | null;
  qualifications: Qualification[];
  professionalAppointments: HospitalAppointment[];
  appointmentsFootnote?: string | null;
  experienceHeadingPrefix?: string;
  experienceHeadingHighlight?: string;
  experienceIntro?: string | null;
  professionalExperience: string[];
  areasOfContribution?: string[];
  expertiseCategories: ExpertiseCategory[];
  clinicalApproach: ClinicalApproachConfig | null;
  philosophyHeadingPrefix?: string;
  philosophyHeadingHighlight?: string;
  professionalPhilosophy: string[];
  vision: ProfileVisionConfig | null;
  cta: ProfileCTAConfig | null;
}

export interface TeamMember {
  id: string;
  slug: string;
  slugAliases: string[];

  /** Concise official name displayed in cards, breadcrumbs, and titles */
  displayName: string;
  /** Full formal name displayed on the individual profile hero */
  fullName: string;

  eyebrowLabel: string;
  designation: string;
  professionalTitle?: string | null;
  /** Concise qualification label displayed on leadership showcase cards */
  qualification?: string | null;
  /** Reusable qualification summary displayed on listing and individual profile pages */
  qualificationSummary?: string | null;
  /** Medical specialty icon displayed on leadership showcase photo containers */
  specialtyIcon?: LeadershipSpecialtyIcon | null;
  department: string;
  location?: string | null;

  /** Used to find related profiles. */
  category: LeadershipCategory;
  directoryCategory: LeadershipDirectoryCategory;
  profileType: ProfileType;

  /**
   * IMPORTANT: Replace with approved clinic photography only.
   * When null, homepage showcase renders an empty frosted-glass circular placeholder
   * and MemberPortrait renders a dignified initials/avatar placeholder.
   */
  profileImage: string | null;
  imageAlt: string | null;

  /** Verified bio summary (used in SEO metadata only when published) */
  shortBio: string | null;

  /**
   * Verified & approved public profile data (used when isPublished === true).
   */
  publishedContent: ProfileDetailContent | null;

  /**
   * Development-only sample placeholder content for layout preview.
   * NEVER exposed in public mode when isPublished === false.
   */
  sampleDraftContent: ProfileDetailContent | null;

  showOnHomepage: boolean;
  showOnAboutPage: boolean;
  isFeatured: boolean;

  sortOrder: number;
  /** Position within the public team directory. */
  displayOrder: number;

  /** Public directory listing visibility. */
  status: 'draft' | 'published';
  /** Individual profile publication status */
  profileStatus: 'published' | 'draft';
  isPublished: boolean;
}

/**
 * Centralized official Upchar PLUS Leadership & Management registry.
 *
 * PUBLICATION GOVERNANCE:
 * - Dr. Vinit Chandrakant Malgave holds approved official profile details (`isPublished: true`).
 * - Other team members carry `profileStatus: 'draft'` and `isPublished: false`.
 * - Sample descriptions in `sampleDraftContent` exist strictly for development layout preview
 *   and are never displayed to public visitors while `isPublished` is `false`.
 * - No academic degrees, registrations, years of experience, awards, or prior employment
 *   are invented for any draft member.
 */
export const TEAM_MEMBERS: TeamMember[] = [
  // 1. Dr. Vinit Chandrakant Malgave — Published Official Profile
  {
    id: 'vinit-malgave',
    slug: 'vinit-malgave',
    slugAliases: ['dr-vinit-malgave'],
    displayName: 'Dr. Vinit Malgave',
    fullName: 'Dr. Vinit Chandrakant Malgave',
    eyebrowLabel: 'CO-FOUNDER • MEDICAL DIRECTOR',
    designation: 'Co-Founder & Medical Director',
    professionalTitle: 'Consultant Physician',
    qualification: 'MBBS, MD (Medicine)',
    qualificationSummary: 'MBBS, MD (General Medicine)',
    specialtyIcon: 'stethoscope',
    department: 'General Medicine',
    location: 'Nashik & Sinnar, Maharashtra',
    category: 'founders-board',
    directoryCategory: 'our-doctors',
    profileType: 'founder-doctor',
    profileImage: '/teamphotos/vinit-malgave.webp',
    imageAlt: null,
    shortBio:
      'Consultant Physician and Medical Director with postgraduate specialization in General Medicine and Co-Founder of Upchar PLUS Polyclinic & Diagnostic Centre, Nashik.',
    publishedContent: {
      heroBadges: [
        { label: 'Consultant Physician', icon: 'stethoscope' },
        { label: 'Co-Founder & Medical Director', icon: 'building' },
        { label: 'General Medicine', icon: 'shield' },
      ],
      shortIntroduction:
        'Dr. Vinit Chandrakant Malgave is a Consultant Physician and Medical Director with postgraduate specialization in General Medicine. He is a Co-Founder of Upchar PLUS Polyclinic & Diagnostic Centre, Nashik. He focuses on comprehensive medical evaluation, evidence-based treatment and the management of acute and chronic medical conditions.',
      fullIntroduction: [
        'Dr. Vinit Chandrakant Malgave is a Consultant Physician and Medical Director with postgraduate specialization in General Medicine.',
        'With an academic foundation from Grant Government Medical College and Topiwala National Medical College, Mumbai, his clinical practice focuses on comprehensive medical evaluation, evidence-based treatment and management of acute and chronic medical conditions.',
        'He is committed to accessible, ethical and patient-centred healthcare, with particular emphasis on accurate diagnosis, appropriate investigations, individualized treatment and continuity of care.',
        'Alongside his role at Upchar PLUS, he works as a Visiting Consultant at multiple hospitals in Nashik and Sinnar.',
        'Through Upchar PLUS, he aims to bring together medical consultation and modern diagnostic facilities under one roof.',
      ],
      quote:
        'Good healthcare begins with the right diagnosis, appropriate treatment and a commitment to patient well-being.',
      qualifications: [
        {
          degree: 'MBBS',
          subtitle: 'Bachelor of Medicine and Bachelor of Surgery',
          institution: 'Grant Government Medical College and Sir J.J. Group of Hospitals, Mumbai.',
          year: '2020',
        },
        {
          degree: 'MD – General Medicine',
          subtitle: 'Doctor of Medicine in General Medicine',
          institution: 'Topiwala National Medical College and B.Y.L. Nair Charitable Hospital, Mumbai.',
          year: '2023',
        },
      ],
      professionalAppointments: [
        {
          hospitalName: 'Sahyadri Hospital',
          location: 'Nashik',
          designation: 'Visiting Consultant',
          verificationPending: true,
        },
        {
          hospitalName: 'Sai Baba Hospital',
          location: 'Nashik',
          designation: 'Visiting Consultant',
          verificationPending: true,
        },
        {
          hospitalName: 'Dhadiwal Hospital',
          location: 'Nashik',
          designation: 'Visiting Consultant',
          verificationPending: true,
        },
        {
          hospitalName: 'Matoshree Hospital',
          location: 'Sinnar',
          designation: 'Visiting Consultant',
          verificationPending: true,
        },
      ],
      appointmentsFootnote:
        'Hospital visiting consultant associations are subject to periodic verification and schedule confirmation prior to publication.',
      experienceHeadingPrefix: 'Clinical Experience & ',
      experienceHeadingHighlight: 'Professional Background',
      experienceIntro:
        'Dr. Vinit has professional experience in clinical medicine and hospital-based medical services. His professional responsibilities and clinical exposure have included:',
      professionalExperience: [
        'General Medicine consultation and patient management.',
        'Evaluation and management of acute medical conditions.',
        'Management of chronic lifestyle-related diseases.',
        'Hospital-based medical care.',
        'Intensive Care Unit (ICU) patient management.',
        'Casualty and emergency medical services.',
        'Clinical assessment and treatment planning.',
        'Infection prevention and control activities.',
        'Coordination with multidisciplinary healthcare teams.',
      ],
      expertiseCategories: [
        {
          id: 'diabetes-metabolic',
          title: 'Diabetes Mellitus & Metabolic Disorders',
          icon: 'diabetes',
          conditions: [
            'Type 2 Diabetes Mellitus',
            'Uncontrolled Diabetes',
            'Diabetes-related complications',
            'Diabetic Kidney Disease',
            'Diabetic Neuropathy',
            'Diabetes-related cardiovascular risk',
            'Metabolic Syndrome',
            'Obesity and metabolic health',
          ],
        },
        {
          id: 'hypertension-cardio',
          title: 'Hypertension & Cardiovascular Risk Management',
          icon: 'cardio',
          conditions: [
            'Essential Hypertension',
            'Uncontrolled Hypertension',
            'Resistant Hypertension',
            'Cardiovascular Risk Factors',
            'Dyslipidemia',
            'Metabolic Syndrome',
            'Preventive Cardiovascular Risk Assessment',
          ],
        },
        {
          id: 'thyroid-endocrine',
          title: 'Thyroid & Endocrine Disorders',
          icon: 'thyroid',
          conditions: [
            'Hypothyroidism',
            'Hyperthyroidism',
            'Thyroid Dysfunction',
            'Metabolic and hormonal disorders',
            'Associated metabolic abnormalities',
          ],
        },
        {
          id: 'infectious-fever',
          title: 'Infectious Diseases & Fever Management',
          icon: 'infectious',
          conditions: [
            'Acute Febrile Illness',
            'Bacterial Infections',
            'Viral Infections',
            'Urinary Tract Infections',
            'Respiratory Infections',
            'Gastrointestinal Infections',
            'Dengue and other vector-borne febrile illnesses',
            'Sepsis and severe infections',
          ],
        },
        {
          id: 'kidney-renal',
          title: 'Kidney & Renal-related Medical Conditions',
          icon: 'renal',
          conditions: [
            'Acute Kidney Injury (AKI)',
            'Chronic Kidney Disease (CKD)',
            'Electrolyte Imbalances',
            'Diabetic Kidney Disease',
            'Hypertension-related Kidney Disease',
            'Urinary and systemic conditions affecting renal function',
          ],
        },
        {
          id: 'liver-gi',
          title: 'Liver & Gastrointestinal Disorders',
          icon: 'liver',
          conditions: [
            'Fatty Liver Disease',
            'Abnormal Liver Function Tests',
            'Jaundice',
            'Acid Peptic Disorders',
            'Gastroesophageal Reflux Disease (GERD)',
            'Gastritis',
            'Common gastrointestinal complaints',
            'Medical causes of abdominal symptoms',
          ],
        },
        {
          id: 'respiratory-pulmonary',
          title: 'Respiratory & Pulmonary Medical Conditions',
          icon: 'respiratory',
          conditions: [
            'Bronchial Asthma',
            'Chronic Obstructive Pulmonary Disease (COPD)',
            'Respiratory Infections',
            'Breathlessness',
            'Chronic Cough',
            'Other common respiratory disorders',
          ],
        },
        {
          id: 'general-preventive',
          title: 'General & Preventive Medicine',
          icon: 'preventive',
          conditions: [
            'General Weakness and Fatigue',
            'Unexplained Fever',
            'Anemia',
            'Nutritional Deficiencies',
            'Joint and Musculoskeletal Complaints',
            'Lifestyle-related Disorders',
            'Preventive Health Assessment',
            'Comprehensive Medical Check-ups',
          ],
        },
      ],
      clinicalApproach: {
        headingPrefix: 'Clinical ',
        headingHighlight: 'Approach',
        subtitle: 'A structured and patient-focused approach to healthcare.',
        steps: [
          {
            id: 'evaluation',
            title: 'Comprehensive Evaluation',
            description:
              "Understanding the patient's symptoms, medical history, lifestyle and clinical condition.",
            icon: 'evaluation',
          },
          {
            id: 'diagnosis',
            title: 'Accurate Diagnosis',
            description:
              'Using appropriate clinical examination and investigations to establish the diagnosis.',
            icon: 'diagnosis',
          },
          {
            id: 'treatment',
            title: 'Evidence-Based Treatment',
            description:
              "Selecting appropriate treatment according to the patient's medical condition and individual requirements.",
            icon: 'treatment',
          },
          {
            id: 'education',
            title: 'Patient Education',
            description:
              'Explaining medical conditions, treatment options, medication use and lifestyle modifications in understandable language.',
            icon: 'education',
          },
          {
            id: 'continuity',
            title: 'Continuity of Care',
            description:
              'Encouraging regular follow-ups, disease monitoring and preventive healthcare.',
            icon: 'continuity',
          },
        ],
      },
      philosophyHeadingPrefix: 'Professional ',
      philosophyHeadingHighlight: 'Philosophy',
      professionalPhilosophy: [
        'Ethical medical practice.',
        'Evidence-based clinical decisions.',
        'Rational investigations and treatment.',
        'Patient education and awareness.',
        'Preventive healthcare.',
        'Long-term management of chronic diseases.',
        'Clear communication between doctors and patients.',
        'Maintaining patient dignity and confidentiality.',
      ],
      vision: {
        titlePrefix: "Co-Founder's Vision ",
        titleHighlight: 'for UPCHAR PLUS',
        intro:
          'As Co-Founder and Medical Director of Upchar PLUS Polyclinic & Diagnostic Centre, Dr. Vinit envisions developing a comprehensive healthcare facility that integrates medical consultation, diagnostic investigations and preventive healthcare.',
        objectives: [
          'Comprehensive physician consultation.',
          'Integrated diagnostic facilities.',
          'Early detection of medical conditions.',
          'Preventive healthcare and health awareness.',
          'Better coordination between clinical consultation and investigations.',
          'Convenient and patient-friendly healthcare services.',
          'Quality-driven and ethical medical practice.',
        ],
        closing:
          'His long-term vision is to establish Upchar PLUS as a trusted name in comprehensive healthcare in Nashik.',
        showMedicalVisual: true,
      },
      cta: {
        heading: 'Book a Consultation with Dr. Vinit Malgave',
        description:
          'Get medical consultation for a wide range of acute and chronic health conditions at Upchar PLUS.',
        buttonLabel: 'Book an Appointment',
        preselectService: 'General Medicine',
      },
    },
    sampleDraftContent: null,
    showOnHomepage: true,
    showOnAboutPage: true,
    isFeatured: true,
    sortOrder: 1,
    displayOrder: 1,
    status: 'published',
    profileStatus: 'published',
    isPublished: true,
  },

  // 2. Dr. Sapana Malgave (Mahale) — Draft
  {
    id: 'sapana-malgave',
    slug: 'sapana-malgave',
    slugAliases: ['dr-sapana-malgave'],
    displayName: 'Dr. Sapana Malgave (Mahale)',
    fullName: 'Dr. Sapana Malgave (Mahale)',
    eyebrowLabel: 'CEO • DIRECTOR',
    designation: 'CEO & Director',
    professionalTitle: null,
    qualification: 'MBBS, MD (Radiology)',
    qualificationSummary: 'MBBS, MD (Radiology)',
    specialtyIcon: 'imaging-monitor',
    department: 'Management',
    location: 'Nashik, Maharashtra',
    category: 'founders-board',
    directoryCategory: 'our-doctors',
    profileType: 'founder-director',
    profileImage: '/teamphotos/sapana-malgave.webp',
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: {
      heroBadges: [
        { label: 'CEO & Director', icon: 'building' },
        { label: 'Founders & Board of Directors', icon: 'award' },
        { label: 'Management', icon: 'briefcase' },
      ],
      shortIntroduction:
        "Dr. Sapana Malgave (Mahale) is part of the founding leadership of Upchar PLUS, contributing to the organization's overall direction and development.",
      fullIntroduction: [
        "Dr. Sapana Malgave (Mahale) is part of the founding leadership of Upchar PLUS, contributing to the organization's overall direction and development.",
        'Within the Founders & Board of Directors structure, this role supports institutional governance, patient-centred service standards and long-term healthcare development at Upchar PLUS Polyclinic & Diagnostic Centre.',
      ],
      roleOverview:
        'Sample role overview for layout preview: focuses on founding direction, organizational oversight and aligning centre initiatives with ethical, patient-first care.',
      quote:
        'Thoughtful leadership and consistent care standards help build lasting trust with every family we serve.',
      qualifications: [],
      professionalAppointments: [],
      experienceHeadingPrefix: 'Leadership ',
      experienceHeadingHighlight: 'Responsibilities',
      experienceIntro:
        'Sample leadership responsibilities placeholder (pending official profile verification):',
      professionalExperience: [
        'Contributing to strategic direction and institutional governance at Upchar PLUS.',
        'Supporting patient-centred healthcare standards across clinic services.',
        'Coordinating with founding directors on centre growth and service planning.',
        'Guiding quality-focused organizational development initiatives.',
      ],
      areasOfContribution: [
        'Institutional Vision & Governance',
        'Patient-Centred Care Standards',
        'Organizational Development',
        'Leadership Coordination',
      ],
      expertiseCategories: [],
      clinicalApproach: {
        headingPrefix: 'Leadership ',
        headingHighlight: 'Approach',
        subtitle: 'Sample leadership framework for profile layout preview.',
        steps: [
          {
            id: 'direction',
            title: 'Strategic Direction',
            description: 'Aligning organizational goals with patient and community needs.',
            icon: 'strategy',
          },
          {
            id: 'coordination',
            title: 'Team Coordination',
            description: 'Supporting collaboration across medical and operational teams.',
            icon: 'coordination',
          },
          {
            id: 'quality',
            title: 'Quality Focus',
            description: 'Upholding organized, ethical and reliable healthcare delivery.',
            icon: 'quality',
          },
        ],
      },
      philosophyHeadingPrefix: 'Leadership ',
      philosophyHeadingHighlight: 'Philosophy',
      professionalPhilosophy: [
        'Commitment to ethical and transparent healthcare governance.',
        'Consistent focus on patient comfort, dignity and trust.',
        'Collaborative decision-making across leadership and care teams.',
        'Sustainable growth centred on community healthcare needs.',
      ],
      vision: null,
      cta: {
        heading: 'Connect with Upchar PLUS Polyclinic & Diagnostic Centre',
        description:
          'Schedule a consultation or diagnostic visit with our care team in Mhasrul, Nashik.',
        buttonLabel: 'Book an Appointment',
      },
    },
    showOnHomepage: true,
    showOnAboutPage: true,
    isFeatured: true,
    sortOrder: 2,
    displayOrder: 2,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },

  // 3. Dr. Lalit Mahale — Draft
  {
    id: 'lalit-mahale',
    slug: 'lalit-mahale',
    slugAliases: ['dr-lalit-mahale'],
    displayName: 'Dr. Lalit Mahale',
    fullName: 'Dr. Lalit Mahale',
    eyebrowLabel: 'ASSOCIATE DIRECTOR • BOARD OF DIRECTORS',
    designation: 'Associate Director',
    professionalTitle: null,
    qualification: 'BAMS',
    qualificationSummary: 'BAMS',
    specialtyIcon: 'ayurveda-mortar',
    department: 'Management',
    location: 'Nashik, Maharashtra',
    category: 'founders-board',
    directoryCategory: 'our-doctors',
    profileType: 'founder-director',
    profileImage: '/teamphotos/lalit-mahale.webp',
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: {
      heroBadges: [
        { label: 'Associate Director', icon: 'building' },
        { label: 'Founders & Board of Directors', icon: 'award' },
        { label: 'Management', icon: 'briefcase' },
      ],
      shortIntroduction:
        'Dr. Lalit Mahale is part of the leadership team at Upchar PLUS, contributing to organizational coordination and development.',
      fullIntroduction: [
        'Dr. Lalit Mahale is part of the leadership team at Upchar PLUS, contributing to organizational coordination and development.',
        'As Associate Director, this role supports leadership planning, institutional alignment and coordinated service growth across the centre.',
      ],
      roleOverview:
        'Sample role overview for layout preview: supports organizational coordination, board-level planning and ongoing healthcare centre development.',
      quote:
        'Coordinated leadership enables medical and operational teams to focus fully on patient well-being.',
      qualifications: [],
      professionalAppointments: [],
      experienceHeadingPrefix: 'Key ',
      experienceHeadingHighlight: 'Responsibilities',
      experienceIntro:
        'Sample responsibilities placeholder (pending official profile verification):',
      professionalExperience: [
        'Supporting organizational coordination across leadership and management departments.',
        'Contributing to development planning and operational continuity initiatives.',
        'Collaborating with board members on service expansion and quality goals.',
        'Assisting with institutional alignment and governance follow-through.',
      ],
      areasOfContribution: [
        'Organizational Coordination',
        'Board & Management Planning',
        'Institutional Development',
        'Service Quality Alignment',
      ],
      expertiseCategories: [],
      clinicalApproach: null,
      philosophyHeadingPrefix: 'Leadership ',
      philosophyHeadingHighlight: 'Principles',
      professionalPhilosophy: [
        'Clear coordination across leadership and operational functions.',
        'Patient-first decision-making in every institutional initiative.',
        'Accountable and organized healthcare administration.',
        'Long-term commitment to community health services.',
      ],
      vision: null,
      cta: {
        heading: 'Experience Coordinated Care at Upchar PLUS',
        description:
          'Book an OPD consultation, diagnostic test or preventive health check-up in Nashik.',
        buttonLabel: 'Book an Appointment',
      },
    },
    showOnHomepage: true,
    showOnAboutPage: true,
    isFeatured: true,
    sortOrder: 3,
    displayOrder: 3,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },

  // 4. Dr. Gayatri — Draft
  {
    id: 'gayatri',
    slug: 'gayatri',
    slugAliases: ['dr-gayatri'],
    displayName: 'Dr. Gayatri',
    fullName: 'Dr. Gayatri',
    eyebrowLabel: 'CHIEF MEDICAL OFFICER • MEDICAL ADMINISTRATION',
    designation: 'Chief Medical Officer',
    professionalTitle: null,
    qualificationSummary: null,
    department: 'Medical Administration',
    location: 'Nashik, Maharashtra',
    category: 'executive-administration',
    directoryCategory: 'our-doctors',
    profileType: 'medical-leadership',
    profileImage: '/teamphotos/gayatri.webp',
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: {
      heroBadges: [
        { label: 'Chief Medical Officer', icon: 'shield' },
        { label: 'Medical Administration', icon: 'building' },
      ],
      shortIntroduction:
        'Dr. Gayatri is associated with the medical leadership structure of Upchar PLUS, supporting medical administration and clinical coordination.',
      fullIntroduction: [
        'Dr. Gayatri is associated with the medical leadership structure of Upchar PLUS, supporting medical administration and clinical coordination.',
        'This leadership position focuses on organized clinical workflows, protocol alignment and smooth coordination between consultation and diagnostic teams.',
      ],
      roleOverview:
        'Sample role overview for layout preview: supports medical administration, clinical coordination and structured patient-care workflows.',
      quote:
        'Structured medical administration supports safer, smoother and more responsive care for every patient.',
      qualifications: [],
      professionalAppointments: [],
      experienceHeadingPrefix: 'Key ',
      experienceHeadingHighlight: 'Responsibilities',
      experienceIntro:
        'Sample responsibilities placeholder (pending official profile verification):',
      professionalExperience: [
        'Supporting medical administration and clinical workflow coordination.',
        'Assisting with clinical documentation standards and operational protocols.',
        'Coordinating between medical personnel, diagnostic units and support staff.',
        'Promoting organized and patient-friendly care delivery practices.',
      ],
      areasOfContribution: [
        'Medical Administration',
        'Clinical Coordination',
        'Care Workflow Alignment',
        'Patient Safety Support',
      ],
      expertiseCategories: [],
      clinicalApproach: {
        headingPrefix: 'Administrative ',
        headingHighlight: 'Approach',
        subtitle: 'Sample medical administration approach for profile layout preview.',
        steps: [
          {
            id: 'coordination',
            title: 'Clinical Coordination',
            description: 'Supporting smooth alignment across consultation and diagnostic teams.',
            icon: 'coordination',
          },
          {
            id: 'standards',
            title: 'Protocol Discipline',
            description: 'Encouraging structured, consistent healthcare workflows.',
            icon: 'quality',
          },
          {
            id: 'patient-focus',
            title: 'Patient Focus',
            description: 'Prioritizing clarity, safety and responsiveness in daily operations.',
            icon: 'continuity',
          },
        ],
      },
      philosophyHeadingPrefix: 'Professional ',
      philosophyHeadingHighlight: 'Approach',
      professionalPhilosophy: [
        'Organized clinical administration supporting quality patient care.',
        'Clear communication across medical and diagnostic teams.',
        'Attention to safety, hygiene and patient dignity.',
        'Continuous improvement in healthcare service coordination.',
      ],
      vision: null,
      cta: {
        heading: 'Schedule Your Visit at Upchar PLUS',
        description:
          'Access medical consultations and on-site diagnostic services under one roof in Mhasrul, Nashik.',
        buttonLabel: 'Book an Appointment',
      },
    },
    showOnHomepage: false,
    showOnAboutPage: false,
    isFeatured: false,
    sortOrder: 4,
    displayOrder: 4,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },

  // 5. Mr. Jayesh — Draft
  {
    id: 'jayesh',
    slug: 'jayesh',
    slugAliases: ['mr-jayesh'],
    displayName: 'Mr. Jayesh',
    fullName: 'Mr. Jayesh',
    eyebrowLabel: 'CHIEF OPERATING OFFICER • OPERATIONS',
    designation: 'Chief Operating Officer',
    professionalTitle: null,
    qualificationSummary: null,
    department: 'Operations',
    location: 'Nashik, Maharashtra',
    category: 'executive-administration',
    directoryCategory: 'executive-administration',
    profileType: 'executive-leadership',
    profileImage: '/teamphotos/jayesh.webp',
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: {
      heroBadges: [
        { label: 'Chief Operating Officer', icon: 'briefcase' },
        { label: 'Executive Leadership', icon: 'building' },
        { label: 'Operations', icon: 'shield' },
      ],
      shortIntroduction:
        'Mr. Jayesh is part of the executive leadership team, supporting the operational coordination and organizational management of Upchar PLUS.',
      fullIntroduction: [
        'Mr. Jayesh is part of the executive leadership team, supporting the operational coordination and organizational management of Upchar PLUS.',
        'This executive role focuses on day-to-day operational readiness, cross-department coordination and maintaining efficient, organized healthcare centre processes.',
      ],
      roleOverview:
        'Sample role overview for layout preview: oversees operational coordination, resource planning and smooth cross-functional execution across the healthcare centre.',
      quote:
        'Dependable clinic operations create a calm, well-organized environment where patients feel cared for from arrival to follow-up.',
      qualifications: [],
      professionalAppointments: [],
      experienceHeadingPrefix: 'Operational ',
      experienceHeadingHighlight: 'Responsibilities',
      experienceIntro:
        'Sample responsibilities placeholder (pending official profile verification):',
      professionalExperience: [
        'Supporting daily operational coordination across clinic and diagnostic departments.',
        'Assisting with organizational management and operational workflow planning.',
        'Monitoring service readiness, scheduling efficiency and patient flow.',
        'Coordinating between executive management and departmental leads.',
      ],
      areasOfContribution: [
        'Operational Management',
        'Departmental Coordination',
        'Process Organization',
        'Service Readiness',
      ],
      expertiseCategories: [],
      clinicalApproach: null,
      philosophyHeadingPrefix: 'Operational ',
      philosophyHeadingHighlight: 'Principles',
      professionalPhilosophy: [
        'Well-structured processes that minimize patient waiting and confusion.',
        'Clear accountability across administrative and support teams.',
        'Consistent operational readiness for medical and diagnostic services.',
        'Responsive coordination focused on patient convenience.',
      ],
      vision: null,
      cta: {
        heading: 'Book Your Visit at Upchar PLUS',
        description:
          'Plan your consultation, diagnostic test or preventive check-up with our Mhasrul, Nashik team.',
        buttonLabel: 'Book an Appointment',
      },
    },
    showOnHomepage: false,
    showOnAboutPage: false,
    isFeatured: false,
    sortOrder: 5,
    displayOrder: 5,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },

  // 6. Mr. Machindra Bodake — Draft
  {
    id: 'machindra-bodake',
    slug: 'machindra-bodake',
    slugAliases: ['mr-machindra-bodake'],
    displayName: 'Mr. Machindra Bodake',
    fullName: 'Mr. Machindra Bodake',
    eyebrowLabel: 'STRATEGIC ADVISOR • MARKETING & PHARMACY',
    designation: 'Strategic Advisor (Marketing & Pharmacy)',
    professionalTitle: null,
    qualificationSummary: null,
    department: 'Marketing & Pharmacy',
    location: 'Nashik, Maharashtra',
    category: 'executive-administration',
    directoryCategory: 'executive-administration',
    profileType: 'advisory',
    profileImage: '/teamphotos/machindra-bodake.webp',
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: {
      heroBadges: [
        { label: 'Strategic Advisor', icon: 'award' },
        { label: 'Marketing & Pharmacy', icon: 'briefcase' },
      ],
      shortIntroduction:
        'Mr. Machindra Bodake contributes to the strategic advisory structure of Upchar PLUS, with responsibilities associated with marketing and pharmacy.',
      fullIntroduction: [
        'Mr. Machindra Bodake contributes to the strategic advisory structure of Upchar PLUS, with responsibilities associated with marketing and pharmacy.',
        'This advisory role supports outreach planning, pharmacy service organization and community awareness around Upchar PLUS healthcare offerings.',
      ],
      roleOverview:
        'Sample role overview for layout preview: provides strategic guidance on healthcare outreach, communication and organized pharmacy operations.',
      quote:
        'Clear community awareness and convenient pharmacy support help patients complete their care journey with confidence.',
      qualifications: [],
      professionalAppointments: [],
      experienceHeadingPrefix: 'Advisory ',
      experienceHeadingHighlight: 'Responsibilities',
      experienceIntro:
        'Sample responsibilities placeholder (pending official profile verification):',
      professionalExperience: [
        'Providing strategic input on healthcare outreach and marketing initiatives.',
        'Supporting coordination and planning related to pharmacy services.',
        'Assisting leadership with community awareness and communication initiatives.',
        'Advising on patient-friendly service visibility and operational alignment.',
      ],
      areasOfContribution: [
        'Strategic Advisory',
        'Healthcare Outreach & Marketing',
        'Pharmacy Coordination',
        'Community Awareness',
      ],
      expertiseCategories: [],
      clinicalApproach: null,
      philosophyHeadingPrefix: 'Advisory ',
      philosophyHeadingHighlight: 'Principles',
      professionalPhilosophy: [
        'Ethical, transparent and informative healthcare communication.',
        'Supporting convenient access to prescribed medicines and care services.',
        'Aligning outreach initiatives with real community healthcare needs.',
        'Building long-term institutional trust in Nashik.',
      ],
      vision: null,
      cta: {
        heading: 'Learn More About Upchar PLUS Services',
        description:
          'Explore OPD consultations, diagnostics, pharmacy support and preventive health check-ups.',
        buttonLabel: 'Book an Appointment',
      },
    },
    showOnHomepage: false,
    showOnAboutPage: false,
    isFeatured: false,
    sortOrder: 6,
    displayOrder: 7,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },

  // 7. Mr. Pramod Chaudhari — Draft
  {
    id: 'pramod-chaudhari',
    slug: 'pramod-chaudhari',
    slugAliases: ['mr-pramod-chaudhari'],
    displayName: 'Mr. Pramod Chaudhari',
    fullName: 'Mr. Pramod Chaudhari',
    eyebrowLabel: 'HEAD – COMMUNITY RELATIONS • MANAGEMENT',
    designation: 'Head – Community Relations',
    professionalTitle: null,
    qualificationSummary: null,
    department: 'Community Relations',
    location: 'Nashik, Maharashtra',
    category: 'clinical-operations',
    directoryCategory: 'executive-administration',
    profileType: 'clinical-operations',
    profileImage: '/teamphotos/pramod-chaudhari.webp',
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: {
      heroBadges: [
        { label: 'Head – Community Relations', icon: 'users' },
        { label: 'Community Relations', icon: 'heart' },
      ],
      shortIntroduction:
        'Mr. Pramod Chaudhari is associated with community relations at Upchar PLUS, supporting communication and community engagement initiatives.',
      fullIntroduction: [
        'Mr. Pramod Chaudhari is associated with community relations at Upchar PLUS, supporting communication and community engagement initiatives.',
        'This role helps strengthen local outreach, preventive health awareness and clear communication between Upchar PLUS and families across Mhasrul and Nashik.',
      ],
      roleOverview:
        'Sample role overview for layout preview: supports community outreach, local engagement initiatives and accessible health awareness communication.',
      quote:
        'Meaningful community relationships make preventive healthcare more approachable for every household.',
      qualifications: [],
      professionalAppointments: [],
      experienceHeadingPrefix: 'Key ',
      experienceHeadingHighlight: 'Responsibilities',
      experienceIntro:
        'Sample responsibilities placeholder (pending official profile verification):',
      professionalExperience: [
        'Supporting community engagement and local healthcare awareness initiatives.',
        'Facilitating clear communication between the centre and neighbourhood residents.',
        'Coordinating outreach programmes aligned with preventive healthcare goals.',
        'Gathering community feedback to support patient-friendly clinic services.',
      ],
      areasOfContribution: [
        'Community Engagement',
        'Public Communication',
        'Preventive Awareness Outreach',
        'Local Coordination',
      ],
      expertiseCategories: [],
      clinicalApproach: null,
      philosophyHeadingPrefix: 'Engagement ',
      philosophyHeadingHighlight: 'Principles',
      professionalPhilosophy: [
        'Respectful, clear and approachable communication with community members.',
        'Encouraging preventive healthcare awareness across local families.',
        'Listening actively to community needs and feedback.',
        'Representing Upchar PLUS with integrity and warmth.',
      ],
      vision: null,
      cta: {
        heading: 'Visit Upchar PLUS in Mhasrul, Nashik',
        description:
          'Book an appointment or connect with our reception team for healthcare guidance.',
        buttonLabel: 'Book an Appointment',
      },
    },
    showOnHomepage: false,
    showOnAboutPage: false,
    isFeatured: false,
    sortOrder: 7,
    displayOrder: 9,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },

  // 8. Mrs. Pooja — Draft
  {
    id: 'pooja',
    slug: 'pooja',
    slugAliases: ['mrs-pooja'],
    displayName: 'Mrs. Pooja',
    fullName: 'Mrs. Pooja',
    eyebrowLabel: 'FRONT OFFICE & PATIENT EXPERIENCE MANAGER',
    designation: 'Front Office & Patient Experience Manager',
    professionalTitle: null,
    qualificationSummary: null,
    department: 'Front Office',
    location: 'Nashik, Maharashtra',
    category: 'clinical-operations',
    directoryCategory: 'executive-administration',
    profileType: 'clinical-operations',
    profileImage: '/teamphotos/pooja.webp',
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: {
      heroBadges: [
        { label: 'Front Office & Patient Experience', icon: 'heart' },
        { label: 'Front Office', icon: 'users' },
      ],
      shortIntroduction:
        'Mrs. Pooja is associated with front office management and patient experience, supporting an organized and patient-friendly reception process.',
      fullIntroduction: [
        'Mrs. Pooja is associated with front office management and patient experience, supporting an organized and patient-friendly reception process.',
        'This role focuses on welcoming visitors warmly, guiding appointment registration and helping ensure a smooth, reassuring experience at the reception desk.',
      ],
      roleOverview:
        'Sample role overview for layout preview: coordinates front-desk operations, patient guidance and courteous appointment assistance.',
      quote:
        'A warm welcome and clear guidance at reception help every patient feel comfortable from the very first moment.',
      qualifications: [],
      professionalAppointments: [],
      experienceHeadingPrefix: 'Key ',
      experienceHeadingHighlight: 'Responsibilities',
      experienceIntro:
        'Sample responsibilities placeholder (pending official profile verification):',
      professionalExperience: [
        'Supporting organized front-office registration and reception desk coordination.',
        'Assisting patients and families with appointment scheduling and visit guidance.',
        'Helping maintain a courteous, calm and responsive waiting-area experience.',
        'Coordinating front-desk communication with consultation and diagnostic areas.',
      ],
      areasOfContribution: [
        'Front Office Coordination',
        'Patient Reception & Guidance',
        'Appointment Assistance',
        'Patient Experience Support',
      ],
      expertiseCategories: [],
      clinicalApproach: null,
      philosophyHeadingPrefix: 'Service ',
      philosophyHeadingHighlight: 'Principles',
      professionalPhilosophy: [
        'Courteous, empathetic assistance for every patient and caregiver.',
        'Clear information on appointments, visits and diagnostic steps.',
        'Organized reception workflows that respect patient time.',
        'Maintaining a calm, welcoming clinic environment.',
      ],
      vision: null,
      cta: {
        heading: 'Book Your Appointment with Our Reception Desk',
        description:
          'Request your preferred consultation or diagnostic slot and our team will confirm promptly.',
        buttonLabel: 'Book an Appointment',
      },
    },
    showOnHomepage: false,
    showOnAboutPage: false,
    isFeatured: false,
    sortOrder: 8,
    displayOrder: 6,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },

  // 9. Mr. Rahul — Draft
  {
    id: 'rahul',
    slug: 'rahul',
    slugAliases: ['mr-rahul'],
    displayName: 'Mr. Rahul',
    fullName: 'Mr. Rahul',
    eyebrowLabel: 'HEAD TECHNICIAN • TECHNICAL OPERATIONS',
    designation: 'Head Technician',
    professionalTitle: null,
    qualificationSummary: null,
    department: 'Technical Operations',
    location: 'Nashik, Maharashtra',
    category: 'clinical-operations',
    directoryCategory: 'executive-administration',
    profileType: 'technical-leadership',
    profileImage: '/teamphotos/rahul.webp',
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: {
      heroBadges: [
        { label: 'Head Technician', icon: 'shield' },
        { label: 'Technical Operations', icon: 'cpu' },
      ],
      shortIntroduction:
        'Mr. Rahul leads the technical operations role within the Upchar PLUS team, supporting coordination of technical services.',
      fullIntroduction: [
        'Mr. Rahul leads the technical operations role within the Upchar PLUS team, supporting coordination of technical services.',
        'This role supports technical readiness, orderly diagnostic workflows and day-to-day coordination across technical service areas at the centre.',
      ],
      roleOverview:
        'Sample role overview for layout preview: supports coordination of technical services, equipment readiness and safe operational standards.',
      quote:
        'Consistent technical discipline supports dependable diagnostic services and smoother patient visits.',
      qualifications: [],
      professionalAppointments: [],
      experienceHeadingPrefix: 'Technical ',
      experienceHeadingHighlight: 'Responsibilities',
      experienceIntro:
        'Sample responsibilities placeholder (pending official profile verification):',
      professionalExperience: [
        'Supporting coordination of technical operations across centre facilities.',
        'Assisting with day-to-day equipment readiness and orderly service workflows.',
        'Supporting hygiene, safety and procedural discipline in technical areas.',
        'Collaborating with clinical and administrative staff for smooth test coordination.',
      ],
      areasOfContribution: [
        'Technical Service Coordination',
        'Diagnostic Workflow Support',
        'Equipment Readiness',
        'Safety & Hygiene Discipline',
      ],
      expertiseCategories: [],
      clinicalApproach: null,
      philosophyHeadingPrefix: 'Technical ',
      philosophyHeadingHighlight: 'Standards',
      professionalPhilosophy: [
        'Careful attention to accuracy and procedural discipline.',
        'Maintaining clean, organized and well-prepared technical workspaces.',
        'Supporting timely coordination with clinical and reporting teams.',
        'Prioritizing patient comfort and safety during every procedure.',
      ],
      vision: null,
      cta: {
        heading: 'Schedule a Diagnostic Test at Upchar PLUS',
        description:
          'Book laboratory tests, ultrasonography, X-ray, ECG, 2D Echo or PFT under one roof.',
        buttonLabel: 'Book an Appointment',
      },
    },
    showOnHomepage: false,
    showOnAboutPage: false,
    isFeatured: false,
    sortOrder: 9,
    displayOrder: 10,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },

  // 10. Mr. Bhushan — Draft
  {
    id: 'bhushan',
    slug: 'bhushan',
    slugAliases: ['mr-bhushan'],
    displayName: 'Mr. Bhushan',
    fullName: 'Mr. Bhushan',
    eyebrowLabel: 'HEAD – DIGITAL OPERATIONS • TECHNOLOGY',
    designation: 'Head – Digital Operations',
    professionalTitle: null,
    qualificationSummary: null,
    department: 'Digital Operations',
    location: 'Nashik, Maharashtra',
    category: 'clinical-operations',
    directoryCategory: 'executive-administration',
    profileType: 'digital-operations',
    profileImage: '/teamphotos/bhushan.webp',
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: {
      heroBadges: [
        { label: 'Head – Digital Operations', icon: 'cpu' },
        { label: 'Digital Operations', icon: 'briefcase' },
      ],
      shortIntroduction:
        "Mr. Bhushan is associated with digital operations at Upchar PLUS, supporting the organization's digital systems and technology initiatives.",
      fullIntroduction: [
        "Mr. Bhushan is associated with digital operations at Upchar PLUS, supporting the organization's digital systems and technology initiatives.",
        'This role focuses on digital presence, operational technology coordination and user-friendly online patient touchpoints across Upchar PLUS.',
      ],
      roleOverview:
        'Sample role overview for layout preview: supports digital platforms, technology coordination and smooth online communication tools for patients and staff.',
      quote:
        'Thoughtful digital systems make healthcare information clearer and more accessible for patients and families.',
      qualifications: [],
      professionalAppointments: [],
      experienceHeadingPrefix: 'Digital ',
      experienceHeadingHighlight: 'Responsibilities',
      experienceIntro:
        'Sample responsibilities placeholder (pending official profile verification):',
      professionalExperience: [
        'Supporting digital platforms, website systems and online patient touchpoints.',
        'Coordinating technology initiatives that streamline clinic information access.',
        'Assisting internal teams with digital workflow readiness and system reliability.',
        'Supporting clear, accessible and up-to-date digital healthcare information.',
      ],
      areasOfContribution: [
        'Digital Systems Support',
        'Website & Online Presence',
        'Technology Coordination',
        'Digital Patient Experience',
      ],
      expertiseCategories: [],
      clinicalApproach: null,
      philosophyHeadingPrefix: 'Technology ',
      philosophyHeadingHighlight: 'Principles',
      professionalPhilosophy: [
        'Designing simple, accessible digital touchpoints for patients.',
        'Supporting reliable and well-organized clinic technology workflows.',
        'Protecting information clarity, privacy and accuracy online.',
        'Enabling modern healthcare communication with practical tools.',
      ],
      vision: null,
      cta: {
        heading: 'Book Your Appointment Online at Upchar PLUS',
        description:
          'Use our online appointment request flow for quick confirmation from our Mhasrul, Nashik desk.',
        buttonLabel: 'Book an Appointment',
      },
    },
    showOnHomepage: false,
    showOnAboutPage: false,
    isFeatured: false,
    sortOrder: 10,
    displayOrder: 11,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },

  {
    id: 'kaveri-bodake',
    slug: 'kaveri-bodake',
    slugAliases: [],
    displayName: 'Kaveri Bodake',
    fullName: 'Kaveri Bodake',
    eyebrowLabel: 'PHARMACY',
    designation: 'Chief Pharmacist',
    qualificationSummary: null,
    department: 'Pharmacy',
    category: 'clinical-operations',
    directoryCategory: 'executive-administration',
    profileType: 'clinical-operations',
    profileImage: null,
    imageAlt: null,
    shortBio: null,
    publishedContent: null,
    sampleDraftContent: null,
    showOnHomepage: false,
    showOnAboutPage: false,
    isFeatured: false,
    sortOrder: 11,
    displayOrder: 8,
    status: 'published',
    profileStatus: 'draft',
    isPublished: false,
  },
];

export const LEADERSHIP_MOTION = {
  duration: {
    heading: 0.9,
    text: 0.68,
    founderCard: 0.95,
    executiveCard: 0.8,
    operationsCard: 0.78,
    portrait: 1.05,
    timelineLine: 0.85,
  },
  stagger: {
    founders: 0.12,
    executives: 0.11,
    values: 0.08,
    timeline: 0.1,
  },
  ease: {
    heading: 'power4.out',
    standard: 'power3.out',
    image: 'power2.out',
  },
  triggerStart: 'top 88%',
} as const;

export function getPublishedTeamMembers(members: TeamMember[] = TEAM_MEMBERS): TeamMember[] {
  return members
    .filter((member) => member.status === 'published')
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getTeamMembersByCategory(
  category: LeadershipCategory,
  members: TeamMember[] = TEAM_MEMBERS
): TeamMember[] {
  return getPublishedTeamMembers(members).filter((member) => member.category === category);
}

export function getLeadershipDirectoryMembers(
  category: LeadershipDirectoryCategory,
  members: TeamMember[] = TEAM_MEMBERS
): TeamMember[] {
  return getPublishedTeamMembers(members)
    .filter((member) => member.directoryCategory === category)
    .sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getHomepageLeadershipMembers(members: TeamMember[] = TEAM_MEMBERS): TeamMember[] {
  return getPublishedTeamMembers(members)
    .filter((member) => member.showOnHomepage)
    .slice(0, 3);
}

export function getAboutLeadershipMembers(members: TeamMember[] = TEAM_MEMBERS): TeamMember[] {
  return getPublishedTeamMembers(members)
    .filter((member) => member.showOnAboutPage)
    .slice(0, 3);
}

export function getTeamMemberBySlug(
  slug: string,
  members: TeamMember[] = TEAM_MEMBERS
): TeamMember | null {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) return null;
  return (
    getPublishedTeamMembers(members).find(
      (member) =>
        member.slug.toLowerCase() === normalized ||
        member.slugAliases.some((alias) => alias.toLowerCase() === normalized)
    ) ?? null
  );
}

export function getRelatedTeamMembers(
  slug: string,
  limit = 3,
  members: TeamMember[] = TEAM_MEMBERS
): TeamMember[] {
  const current = getTeamMemberBySlug(slug, members);
  if (!current) return [];
  const sameCategory = getPublishedTeamMembers(members).filter(
    (member) => member.category === current.category && member.slug !== current.slug
  );
  if (sameCategory.length >= limit) {
    return sameCategory.slice(0, limit);
  }
  const others = getPublishedTeamMembers(members).filter(
    (member) => member.category !== current.category && member.slug !== current.slug
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function buildPersonJsonLd(
  member: TeamMember,
  origin: string
): Record<string, unknown> {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': member.profileType === 'founder-doctor' ? 'Physician' : 'Person',
    name: member.fullName,
    jobTitle: member.designation,
    url: `${cleanOrigin}/our-team/${member.slug}`,
    worksFor: {
      '@type': 'MedicalClinic',
      name: 'Upchar PLUS Polyclinic & Diagnostic Centre',
      address: {
        '@type': 'PostalAddress',
        streetAddress:
          'Shop No. 1, 2 & 3, Ground Floor, Shri Sai Krupa Residency, Mhasrul–Peth Link Road, Mhasrul',
        addressLocality: 'Nashik',
        addressRegion: 'Maharashtra',
        postalCode: '422003',
        addressCountry: 'IN',
      },
    },
  };

  if (member.isPublished && member.shortBio) {
    data.description = member.shortBio;
  }

  if (member.profileImage) {
    data.image = member.profileImage.startsWith('http')
      ? member.profileImage
      : `${cleanOrigin}${member.profileImage}`;
  }

  return data;
}

export interface TeamLocaleContent {
  langLabel: string;
  organizationName: string;
  viewProfileLabel: string;
  portraitPendingLabel: string;
  banner: {
    breadcrumbHome: string;
    breadcrumbAbout: string;
    breadcrumbCurrent: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    imageAlt: string;
  };
  intro: {
    headingPrefix: string;
    headingHighlight: string;
    paragraph1: string;
    paragraph2: string;
  };
  categories: Record<
    LeadershipDirectoryCategory,
    {
      label: string;
      eyebrow: string;
      headingPrefix: string;
      headingHighlight: string;
      subtitle: string;
    }
  >;
  sharedVision: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    values: { id: string; label: string; icon: 'medical' | 'strategy' | 'patient' | 'tech' }[];
  };
  cta: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    primaryButton: string;
    secondaryButton: string;
    imageAlt: string;
  };
  profile: {
    backToTeam: string;
    bookAppointment: string;
    relatedHeadingPrefix: string;
    relatedHeadingHighlight: string;
    introHeadingLine1: string;
    introHeadingLine2: string;
    qualificationsHeadingPrefix: string;
    qualificationsHeadingHighlight: string;
    completedLabel: string;
    appointmentsHeadingPrefix: string;
    appointmentsHeadingHighlight: string;
    expertiseHeadingPrefix: string;
    expertiseHeadingHighlight: string;
    expertiseSubtitle: string;
    roleOverviewLabel: string;
    areasOfContributionLabel: string;
    pendingProfileHeading: string;
    pendingProfileNotice: string;
    draftBannerTitle: string;
    draftBannerBody: string;
    togglePublicLabel: string;
    toggleSampleLabel: string;
  };
}

export const TEAM_CONTENT_BY_LANG: Record<TeamLanguage, TeamLocaleContent> = {
  en: {
    langLabel: 'EN',
    organizationName: 'Upchar PLUS Polyclinic & Diagnostic Centre',
    viewProfileLabel: 'View Profile',
    portraitPendingLabel: 'Portrait Pending',
    banner: {
      breadcrumbHome: 'Home',
      breadcrumbAbout: 'About Us',
      breadcrumbCurrent: 'Leadership & Management',
      headingPrefix: 'Leadership & ',
      headingHighlight: 'Management',
      subtitle:
        'United by a shared vision of professional, ethical and patient-centred healthcare.',
      imageAlt:
        'Sunlit modern healthcare administration meeting room at Upchar PLUS with natural oak table and frosted glass partitions',
    },
    intro: {
      headingPrefix: 'Working Together for ',
      headingHighlight: 'Better Healthcare.',
      paragraph1:
        "The leadership and management team at Upchar PLUS brings together medical, strategic, administrative and operational responsibilities to support the centre's healthcare objectives.",
      paragraph2:
        'With a shared focus on patient-centred care, professional medical practice, diagnostic support and organized healthcare services, our team works towards creating a convenient and coordinated healthcare experience.',
    },
    categories: {
      'our-doctors': {
        label: 'Our Doctors',
        eyebrow: 'OUR DOCTORS',
        headingPrefix: 'Our ',
        headingHighlight: 'Doctors',
        subtitle:
          'Medical doctors dedicated to clinical excellence, ethical practice and patient-centred care at Upchar PLUS.',
      },
      'executive-administration': {
        label: 'Executive & Medical Administration',
        eyebrow: 'EXECUTIVE & MEDICAL ADMINISTRATION',
        headingPrefix: 'Executive & ',
        headingHighlight: 'Medical Administration',
        subtitle:
          'Supporting the medical, administrative and operational direction of Upchar PLUS.',
      },
    },
    sharedVision: {
      headingPrefix: 'United by a ',
      headingHighlight: 'Shared Vision.',
      subtitle:
        'Across medical leadership, administration and operational services, our team shares the objective of supporting professional healthcare, reliable diagnostic services and a patient-friendly experience.',
      values: [
        { id: 'medical-leadership', label: 'Medical & Clinical Leadership', icon: 'medical' },
        { id: 'strategic-direction', label: 'Strategic & Administrative Direction', icon: 'strategy' },
        {
          id: 'patient-experience',
          label: 'Patient Experience & Service Coordination',
          icon: 'patient',
        },
        { id: 'tech-operations', label: 'Technology & Operational Support', icon: 'tech' },
      ],
    },
    cta: {
      headingPrefix: 'Your Health. ',
      headingHighlight: 'Our Priority.',
      subtitle:
        'Contact Upchar PLUS to learn more about our healthcare and diagnostic services.',
      primaryButton: 'Book an Appointment',
      secondaryButton: 'Contact Us',
      imageAlt: 'Clinical stethoscope beside a medical clipboard on a bright consultation desk',
    },
    profile: {
      backToTeam: 'Back to Leadership & Management',
      bookAppointment: 'Book an Appointment',
      relatedHeadingPrefix: 'Meet Other ',
      relatedHeadingHighlight: 'Leadership Members',
      introHeadingLine1: 'Professional',
      introHeadingLine2: 'Introduction',
      qualificationsHeadingPrefix: 'Academic ',
      qualificationsHeadingHighlight: 'Qualifications',
      completedLabel: 'Completed',
      appointmentsHeadingPrefix: 'Current Professional ',
      appointmentsHeadingHighlight: 'Appointments',
      expertiseHeadingPrefix: 'Areas of Clinical ',
      expertiseHeadingHighlight: 'Expertise',
      expertiseSubtitle: 'Comprehensive care for a wide range of medical conditions, including:',
      roleOverviewLabel: 'Role Overview',
      areasOfContributionLabel: 'Areas of Contribution',
      pendingProfileHeading: 'Profile Update in Progress',
      pendingProfileNotice:
        'Professional profile details are being updated. Please check back soon.',
      draftBannerTitle: 'Development Preview — Unverified Sample Content',
      draftBannerBody:
        'This profile is in draft status. Sample placeholder copy is shown for development preview only and must be replaced with approved information before publication. Public visitors only see the pending-update notice.',
      togglePublicLabel: 'Preview Public View',
      toggleSampleLabel: 'Preview Dev Sample',
    },
  },
  mr: {
    langLabel: 'मराठी',
    organizationName: 'उपचार PLUS पॉलिक्लिनिक अँड डायग्नोस्टिक सेंटर',
    viewProfileLabel: 'प्रोफाइल पहा',
    portraitPendingLabel: 'छायाचित्र लवकरच',
    banner: {
      breadcrumbHome: 'मुख्यपृष्ठ',
      breadcrumbAbout: 'आमच्याबद्दल',
      breadcrumbCurrent: 'नेतृत्व आणि व्यवस्थापन',
      headingPrefix: 'नेतृत्व आणि ',
      headingHighlight: 'व्यवस्थापन',
      subtitle: 'व्यावसायिक, नैतिक आणि रुग्ण-केंद्रित आरोग्यसेवेच्या समान ध्येयाने एकत्रित.',
      imageAlt: 'उपचार PLUS येथील आधुनिक व प्रकाशमय आरोग्य प्रशासन बैठक कक्ष',
    },
    intro: {
      headingPrefix: 'उत्तम आरोग्यसेवेसाठी ',
      headingHighlight: 'एकत्रित कार्य.',
      paragraph1:
        'उपचार PLUS मधील नेतृत्व आणि व्यवस्थापन चमू आरोग्य केंद्राची उद्दिष्टे साध्य करण्यासाठी वैद्यकीय, धोरणात्मक, प्रशासकीय आणि परिचालन जबाबदाऱ्या एकत्र आणतो.',
      paragraph2:
        'रुग्ण-केंद्रित काळजी, व्यावसायिक वैद्यकीय सेवा, निदान सहाय्य आणि सुव्यवस्थित आरोग्यसेवांवर लक्ष केंद्रित करून आमचा चमू सुलभ व समन्वित आरोग्य अनुभव देण्यासाठी कार्यरत आहे.',
    },
    categories: {
      'our-doctors': {
        label: 'आमचे डॉक्टर्स',
        eyebrow: 'आमचे डॉक्टर्स',
        headingPrefix: 'आमचे ',
        headingHighlight: 'डॉक्टर्स',
        subtitle:
          'उपचार PLUS मध्ये क्लिनिकल उत्कृष्टता, नैतिक वैद्यकीय सेवा आणि रुग्ण-केंद्रित काळजी देणारे तज्ज्ञ डॉक्टर्स.',
      },
      'executive-administration': {
        label: 'कार्यकारी आणि वैद्यकीय प्रशासन',
        eyebrow: 'कार्यकारी आणि वैद्यकीय प्रशासन',
        headingPrefix: 'कार्यकारी आणि ',
        headingHighlight: 'वैद्यकीय प्रशासन',
        subtitle: 'उपचार PLUS च्या वैद्यकीय, प्रशासकीय आणि परिचालन दिशेस पाठबळ देणारे नेतृत्व.',
      },
    },
    sharedVision: {
      headingPrefix: 'समान दृष्टिकोनाने ',
      headingHighlight: 'एकत्रित.',
      subtitle:
        'वैद्यकीय नेतृत्व, प्रशासन आणि परिचालन सेवांमध्ये आमच्या चमूचे समान ध्येय व्यावसायिक आरोग्यसेवा, विश्वसनीय निदान सेवा आणि रुग्णस्नेही अनुभव देणे हे आहे.',
      values: [
        { id: 'medical-leadership', label: 'वैद्यकीय आणि क्लिनिकल नेतृत्व', icon: 'medical' },
        { id: 'strategic-direction', label: 'धोरणात्मक आणि प्रशासकीय दिशा', icon: 'strategy' },
        { id: 'patient-experience', label: 'रुग्ण अनुभव आणि सेवा समन्वय', icon: 'patient' },
        { id: 'tech-operations', label: 'तंत्रज्ञान आणि परिचालन सहाय्य', icon: 'tech' },
      ],
    },
    cta: {
      headingPrefix: 'तुमचे आरोग्य. ',
      headingHighlight: 'आमचे प्राधान्य.',
      subtitle: 'आमच्या आरोग्य आणि निदान सेवांविषयी अधिक माहितीसाठी उपचार PLUS शी संपर्क साधा.',
      primaryButton: 'अपॉइंटमेंट बुक करा',
      secondaryButton: 'संपर्क साधा',
      imageAlt: 'वैद्यकीय तपासणी टेबलावरील स्टेथोस्कोप आणि क्लिपबोर्ड',
    },
    profile: {
      backToTeam: 'नेतृत्व आणि व्यवस्थापनाकडे परत जा',
      bookAppointment: 'अपॉइंटमेंट बुक करा',
      relatedHeadingPrefix: 'इतर ',
      relatedHeadingHighlight: 'नेतृत्व सदस्य',
      introHeadingLine1: 'व्यावसायिक',
      introHeadingLine2: 'परिचय',
      qualificationsHeadingPrefix: 'शैक्षणिक ',
      qualificationsHeadingHighlight: 'पात्रता',
      completedLabel: 'पूर्ण',
      appointmentsHeadingPrefix: 'सध्याच्या व्यावसायिक ',
      appointmentsHeadingHighlight: 'नियुक्त्या',
      expertiseHeadingPrefix: 'वैद्यकीय तज्ज्ञतेची ',
      expertiseHeadingHighlight: 'क्षेत्रे',
      expertiseSubtitle: 'विविध वैद्यकीय स्थितींसाठी सर्वसमावेशक काळजी:',
      roleOverviewLabel: 'भूमिकेचा आढावा',
      areasOfContributionLabel: 'योगदानाची क्षेत्रे',
      pendingProfileHeading: 'प्रोफाइल अद्यतनित केले जात आहे',
      pendingProfileNotice:
        'व्यावसायिक प्रोफाइल माहिती अद्यतनित केली जात आहे. कृपया लवकरच पुन्हा तपासा.',
      draftBannerTitle: 'डेव्हलपमेंट प्रीव्ह्यू — अप्रमाणित नमुना मजकूर',
      draftBannerBody:
        'ही प्रोफाइल मसुदा अवस्थेत आहे. हा नमुना मजकूर केवळ लेआउट तपासणीसाठी आहे. सार्वजनिक वेबसाइटवर केवळ प्रोफाइल अद्यतन सूचना दिसते.',
      togglePublicLabel: 'सार्वजनिक दृश्य पहा',
      toggleSampleLabel: 'नमुना प्रीव्ह्यू पहा',
    },
  },
  hi: {
    langLabel: 'हिन्दी',
    organizationName: 'उपचार PLUS पॉलीक्लिनिक एंड डायग्नोस्टिक सेंटर',
    viewProfileLabel: 'प्रोफ़ाइल देखें',
    portraitPendingLabel: 'फ़ोटो शीघ्र',
    banner: {
      breadcrumbHome: 'मुख्य पृष्ठ',
      breadcrumbAbout: 'हमारे बारे में',
      breadcrumbCurrent: 'नेतृत्व और प्रबंधन',
      headingPrefix: 'नेतृत्व और ',
      headingHighlight: 'प्रबंधन',
      subtitle: 'पेशेवर, नैतिक और रोगी-केंद्रित स्वास्थ्य सेवा के साझा दृष्टिकोण से एकजुट।',
      imageAlt: 'उपचार PLUS का आधुनिक और सुव्यवस्थित स्वास्थ्य प्रशासन बैठक कक्ष',
    },
    intro: {
      headingPrefix: 'बेहतर स्वास्थ्य सेवा के लिए ',
      headingHighlight: 'मिलकर कार्य।',
      paragraph1:
        'उपचार PLUS की नेतृत्व और प्रबंधन टीम केंद्र के स्वास्थ्य सेवा उद्देश्यों को पूरा करने के लिए चिकित्सा, रणनीतिक, प्रशासनिक और परिचालन जिम्मेदारियों को एक साथ लाती है।',
      paragraph2:
        'रोगी-केंद्रित देखभाल, पेशेवर चिकित्सा अभ्यास, निदान सहायता और सुव्यवस्थित स्वास्थ्य सेवाओं पर साझा ध्यान के साथ, हमारी टीम एक सुविधाजनक और समन्वित स्वास्थ्य अनुभव प्रदान करने की दिशा में काम करती है।',
    },
    categories: {
      'our-doctors': {
        label: 'हमारे डॉक्टर्स',
        eyebrow: 'हमारे डॉक्टर्स',
        headingPrefix: 'हमारे ',
        headingHighlight: 'डॉक्टर्स',
        subtitle:
          'उपचार PLUS में क्लिनिकल उत्कृष्टता, नैतिक चिकित्सा सेवा और रोगी-केंद्रित देखभाल के लिए समर्पित चिकित्सक।',
      },
      'executive-administration': {
        label: 'कार्यकारी और चिकित्सा प्रशासन',
        eyebrow: 'कार्यकारी और चिकित्सा प्रशासन',
        headingPrefix: 'कार्यकारी और ',
        headingHighlight: 'चिकित्सा प्रशासन',
        subtitle: 'उपचार PLUS की चिकित्सा, प्रशासनिक और परिचालन दिशा का समर्थन।',
      },
    },
    sharedVision: {
      headingPrefix: 'एक साझा दृष्टिकोण से ',
      headingHighlight: 'एकजुट।',
      subtitle:
        'चिकित्सा नेतृत्व, प्रशासन और परिचालन सेवाओं में हमारी टीम का साझा उद्देश्य पेशेवर स्वास्थ्य सेवा, विश्वसनीय निदान सेवाएं और रोगी-अनुकूल अनुभव प्रदान करना है।',
      values: [
        { id: 'medical-leadership', label: 'चिकित्सा और क्लिनिकल नेतृत्व', icon: 'medical' },
        { id: 'strategic-direction', label: 'रणनीतिक और प्रशासनिक दिशा', icon: 'strategy' },
        { id: 'patient-experience', label: 'रोगी अनुभव और सेवा समन्वय', icon: 'patient' },
        { id: 'tech-operations', label: 'प्रौद्योगिकी और परिचालन सहायता', icon: 'tech' },
      ],
    },
    cta: {
      headingPrefix: 'आपका स्वास्थ्य। ',
      headingHighlight: 'हमारी प्राथमिकता।',
      subtitle: 'हमारी स्वास्थ्य और निदान सेवाओं के बारे में अधिक जानने के लिए उपचार PLUS से संपर्क करें।',
      primaryButton: 'अपॉइंटमेंट बुक करें',
      secondaryButton: 'संपर्क करें',
      imageAlt: 'परामर्श डेस्क पर रखा क्लिनिकल स्टेथोस्कोप और क्लिपबोर्ड',
    },
    profile: {
      backToTeam: 'नेतृत्व और प्रबंधन पर वापस जाएं',
      bookAppointment: 'अपॉइंटमेंट बुक करें',
      relatedHeadingPrefix: 'अन्य ',
      relatedHeadingHighlight: 'नेतृत्व सदस्य',
      introHeadingLine1: 'व्यावसायिक',
      introHeadingLine2: 'परिचय',
      qualificationsHeadingPrefix: 'शैक्षणिक ',
      qualificationsHeadingHighlight: 'योग्यता',
      completedLabel: 'पूर्ण',
      appointmentsHeadingPrefix: 'वर्तमान व्यावसायिक ',
      appointmentsHeadingHighlight: 'नियुक्तियां',
      expertiseHeadingPrefix: 'चिकित्सा विशेषज्ञता के ',
      expertiseHeadingHighlight: 'क्षेत्र',
      expertiseSubtitle: 'विभिन्न चिकित्सा स्थितियों के लिए व्यापक देखभाल:',
      roleOverviewLabel: 'भूमिका का अवलोकन',
      areasOfContributionLabel: 'योगदान के क्षेत्र',
      pendingProfileHeading: 'प्रोफ़ाइल अपडेट की जा रही है',
      pendingProfileNotice:
        'व्यावसायिक प्रोफ़ाइल विवरण अपडेट किए जा रहे हैं। कृपया शीघ्र ही पुनः देखें।',
      draftBannerTitle: 'डेवलपमेंट प्रीव्यू — असत्यापित नमूना सामग्री',
      draftBannerBody:
        'यह प्रोफ़ाइल ड्राफ़्ट स्थिति में है। यह नमूना सामग्री केवल लेआउट परीक्षण के लिए है। सार्वजनिक वेबसाइट पर केवल प्रोफ़ाइल अपडेट सूचना दिखाई देती है।',
      togglePublicLabel: 'सार्वजनिक दृश्य देखें',
      toggleSampleLabel: 'नमूना प्रीव्यू देखें',
    },
  },
};

export interface HomepageLeadershipCopy {
  eyebrow: string;
  headingLine1: string;
  headingLine2Prefix: string;
  headingHighlight: string;
  /** Legacy combined prefix preserved for compatibility */
  headingPrefix: string;
  subtitle: string;
  viewProfileLabel: string;
  ctaLabel: string;
}

export const HOMEPAGE_LEADERSHIP_COPY_BY_LANG: Record<TeamLanguage, HomepageLeadershipCopy> = {
  en: {
    eyebrow: 'OUR LEADERSHIP',
    headingLine1: 'The People Behind',
    headingLine2Prefix: 'Our ',
    headingHighlight: 'Vision.',
    headingPrefix: 'The People Behind Our ',
    subtitle:
      'Our leadership team brings together medical expertise, strategic vision and a shared commitment to quality, patient-centred healthcare.',
    viewProfileLabel: 'View Profile',
    ctaLabel: 'Explore Our Leadership',
  },
  mr: {
    eyebrow: 'आमचे नेतृत्व',
    headingLine1: 'आमच्या दृष्टिकोनामागील',
    headingLine2Prefix: 'सक्षम ',
    headingHighlight: 'नेतृत्व.',
    headingPrefix: 'आमच्या दृष्टिकोनामागील सक्षम ',
    subtitle:
      'आमचा नेतृत्व चमू वैद्यकीय तज्ज्ञता, धोरणात्मक दृष्टिकोन आणि दर्जेदार, रुग्ण-केंद्रित आरोग्यसेवेची समान बांधिलकी एकत्र आणतो.',
    viewProfileLabel: 'प्रोफाइल पहा',
    ctaLabel: 'आमचे नेतृत्व जाणून घ्या',
  },
  hi: {
    eyebrow: 'हमारा नेतृत्व',
    headingLine1: 'हमारे दृष्टिकोण के पीछे',
    headingLine2Prefix: 'प्रेरक ',
    headingHighlight: 'नेतृत्व।',
    headingPrefix: 'हमारे दृष्टिकोण के पीछे प्रेरक ',
    subtitle:
      'हमारी नेतृत्व टीम चिकित्सा विशेषज्ञता, रणनीतिक दृष्टिकोण और गुणवत्तापूर्ण, रोगी-केंद्रित स्वास्थ्य सेवा के साझा संकल्प को एक साथ लाती है।',
    viewProfileLabel: 'प्रोफ़ाइल देखें',
    ctaLabel: 'हमारा नेतृत्व जानें',
  },
};

export const HOMEPAGE_LEADERSHIP_COPY = HOMEPAGE_LEADERSHIP_COPY_BY_LANG.en;

export const ABOUT_LEADERSHIP_COPY: Record<
  TeamLanguage,
  {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    paragraph1: string;
    paragraph2: string;
    ctaLabel: string;
    viewProfileLabel: string;
  }
> = {
  en: {
    eyebrow: 'LEADERSHIP & MANAGEMENT',
    headingPrefix: 'Leadership with ',
    headingHighlight: 'Purpose.',
    paragraph1:
      'Upchar PLUS brings together medical, administrative, operational and digital leadership with a shared commitment to professional, organized and patient-centred healthcare.',
    paragraph2:
      "Our leadership structure supports the centre's vision of integrating medical consultation, diagnostic support and a patient-friendly healthcare experience.",
    ctaLabel: 'Meet Our Team',
    viewProfileLabel: 'View Profile',
  },
  mr: {
    eyebrow: 'नेतृत्व आणि व्यवस्थापन',
    headingPrefix: 'उद्दिष्टपूर्ण ',
    headingHighlight: 'नेतृत्व.',
    paragraph1:
      'उपचार PLUS व्यावसायिक, सुव्यवस्थित आणि रुग्ण-केंद्रित आरोग्यसेवेच्या समान बांधिलकीसह वैद्यकीय, प्रशासकीय, परिचालन आणि डिजिटल नेतृत्व एकत्र आणते.',
    paragraph2:
      'आमची नेतृत्व रचना वैद्यकीय सल्लामसलत, निदान सहाय्य आणि रुग्णस्नेही आरोग्य अनुभव एकत्रित करण्याच्या केंद्राच्या दृष्टिकोनास पाठबळ देते.',
    ctaLabel: 'आमच्या चमूला भेटा',
    viewProfileLabel: 'प्रोफाइल पहा',
  },
  hi: {
    eyebrow: 'नेतृत्व और प्रबंधन',
    headingPrefix: 'उद्देश्यपूर्ण ',
    headingHighlight: 'नेतृत्व।',
    paragraph1:
      'उपचार PLUS पेशेवर, सुव्यवस्थित और रोगी-केंद्रित स्वास्थ्य सेवा के साझा संकल्प के साथ चिकित्सा, प्रशासनिक, परिचालन और डिजिटल नेतृत्व को एक साथ लाता है।',
    paragraph2:
      'हमारी नेतृत्व संरचना चिकित्सा परामर्श, निदान सहायता और रोगी-अनुकूल स्वास्थ्य अनुभव को एकीकृत करने के केंद्र के दृष्टिकोण का समर्थन करती है।',
    ctaLabel: 'हमारी टीम से मिलें',
    viewProfileLabel: 'प्रोफ़ाइल देखें',
  },
};
