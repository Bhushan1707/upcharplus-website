import type { SiteLanguage } from '../context/LanguageContext';

export type HealthCategoryId =
  | 'all'
  | 'diabetes'
  | 'hypertension'
  | 'heart-health'
  | 'healthy-nutrition'
  | 'weight-management'
  | 'thyroid-health'
  | 'kidney-health'
  | 'liver-health'
  | 'respiratory-health'
  | 'regular-checkups'
  | 'healthy-lifestyle';

export type HealthTopicGroupId =
  | 'preventive-care'
  | 'healthy-lifestyle'
  | 'common-conditions'
  | 'patient-education';

export type HealthSortOption = 'latest' | 'oldest' | 'title-asc';

export type HealthCategoryIconKey =
  | 'all'
  | 'diabetes'
  | 'hypertension'
  | 'heart'
  | 'nutrition'
  | 'weight'
  | 'thyroid'
  | 'kidney'
  | 'liver'
  | 'respiratory'
  | 'checkups'
  | 'lifestyle';

export interface ArticleSectionBlock {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export interface ArticleTranslation {
  title: string;
  summary: string;
  imageAlt: string;
  keyTakeaways: string[];
  sections: ArticleSectionBlock[];
  whenToSeekCare: string;
}

export interface HealthArticle {
  id: string;
  slug: string;
  categoryId: Exclude<HealthCategoryId, 'all'>;
  topicGroupIds: Exclude<HealthTopicGroupId, 'patient-education'>[];
  tags: string[];
  featuredImage: string;
  imagePosition?: string;
  displayOrder: number;
  featuredOrder?: number;
  readingTimeMinutes: number;
  isFeatured: boolean;
  isRecommended: boolean;
  /** Governance fields: sample/development articles remain draft & unreviewed until clinical sign-off */
  status: 'draft' | 'published';
  medicallyReviewed: boolean;
  isSamplePreview: boolean;
  publishedAt?: string;
  updatedAt?: string;
  authorName?: string;
  reviewerName?: string;
  translations: Record<SiteLanguage, ArticleTranslation>;
}

export interface HealthCategory {
  id: HealthCategoryId;
  slug: string;
  icon: HealthCategoryIconKey;
  displayOrder: number;
  labels: Record<SiteLanguage, string>;
  shortLabels: Record<SiteLanguage, string>;
}

export interface HealthTopicCardItem {
  id: HealthTopicGroupId;
  icon: 'shield' | 'lifestyle' | 'medical-kit' | 'book';
  tintVariant: 'mint' | 'teal' | 'sky' | 'warm';
  targetRoute?: string;
  titles: Record<SiteLanguage, string>;
  descriptions: Record<SiteLanguage, string>;
}

export interface PreventiveScreeningFocusItem {
  id: string;
  icon: 'heart' | 'diabetes' | 'liver-kidney' | 'lungs' | 'checkup';
  labels: Record<SiteLanguage, string>;
}

export interface EverydayHealthTipItem {
  id: string;
  icon: 'hydrate' | 'diet' | 'active' | 'sleep' | 'stress' | 'vaccination';
  targetCategoryId: Exclude<HealthCategoryId, 'all'>;
  targetArticleSlug: string;
  labels: Record<SiteLanguage, string>;
}

export interface HealthAwarenessLocaleCopy {
  breadcrumb: {
    home: string;
    patientGuide: string;
    current: string;
  };
  hero: {
    eyebrow: string;
    headingNavy: string;
    headingLine2Navy?: string;
    headingGreen: string;
    description: string;
    imageAlt: string;
  };
  categories: {
    regionLabel: string;
    scrollLeft: string;
    scrollRight: string;
  };
  featured: {
    sectionLabel: string;
    readArticle: string;
    prevSlide: string;
    nextSlide: string;
    goToSlide: string;
    minReadSuffix: string;
    previewLabel: string;
  };
  sidebar: {
    searchHeading: string;
    searchPlaceholder: string;
    searchLabel: string;
    clearSearch: string;
    recommendedHeading: string;
    recommendedSubtitle: string;
  };
  latest: {
    heading: string;
    sortLabel: string;
    sortOptions: Record<HealthSortOption, string>;
    showingSummary: string;
    loadMore: string;
    emptyTitle: string;
    emptyDescription: string;
    resetFilters: string;
    readArticleLabel: string;
  };
  topics: {
    heading: string;
    subtitle: string;
    viewAllTopics: string;
    exploreCta: string;
  };
  preventive: {
    heading: string;
    description: string;
    ctaLabel: string;
    imageAlt: string;
  };
  tips: {
    heading: string;
    subtitle: string;
  };
  updatesCta: {
    heading: string;
    descriptionConfigured: string;
    descriptionFallback: string;
    emailPlaceholder: string;
    subscribeLabel: string;
    exploreArticlesLabel: string;
    emailInvalidMessage: string;
    submittingLabel: string;
    submitErrorMessage: string;
    submitSuccessMessage: string;
  };
  detail: {
    backToAwareness: string;
    previewBannerTitle: string;
    previewBannerBody: string;
    readingTimeLabel: string;
    keyTakeawaysHeading: string;
    whenToSeekCareHeading: string;
    authorLabel: string;
    reviewerLabel: string;
    publishedLabel: string;
    updatedLabel: string;
    relatedHeading: string;
    relatedSubtitle: string;
    disclaimerTitle: string;
    disclaimerText: string;
    bookConsultationCta: string;
    explorePackagesCta: string;
  };
}

export const HEALTH_AWARENESS_ASSETS = {
  heroHeartStethoscope: '/src/assets/images/health_awareness_hero_heart_1797244598660.webp',
  balancedDietBowl: '/src/assets/images/health_nutrition_balanced_bowl_1797244599396.webp',
  heartModelCare: '/src/assets/images/health_heart_care_model_1797244600773.webp',
  respiratoryLungs: '/src/assets/images/health_respiratory_lungs_care_1797244602474.webp',
  preventiveChecklistDesk: '/src/assets/images/health_preventive_checklist_desk_1797244601489.webp',
  sleepLifestyleMorning: '/src/assets/images/health_lifestyle_sleep_wellness_1797244603408.webp',
  diabetesGlucoseMeter: '/src/assets/images/package_diabetes_checkup_1797147413469.webp',
  hypertensionEcgMonitor: '/src/assets/images/services_ecg_machine_1797152013773.webp',
  thyroidLabDiagnostics: '/src/assets/images/pathology_lab_samples_1797111189184.webp',
  kidneyUltrasoundRoom: '/src/assets/images/ultrasound_diagnostic_room_1797111188638.webp',
  liverBiochemistryLab: '/src/assets/images/service_pathology_lab_1797145655215.webp',
  regularCheckupConsult: '/src/assets/images/basic_health_checkup_1797111190426.webp',
  weightBalancedLifestyle: '/src/assets/images/who_preventive_couple_1797167255346.webp',
  healthyActiveFamily: '/src/assets/images/hero_health_family_1797167253438.webp',
} as const;

export const NEWSLETTER_CONFIG: { endpoint: string | null } = {
  endpoint:
    (typeof import.meta !== 'undefined' &&
      (import.meta as unknown as { env?: Record<string, string | undefined> }).env
        ?.VITE_NEWSLETTER_ENDPOINT) ||
    null,
};

export const HEALTH_CATEGORIES: HealthCategory[] = [
  {
    id: 'all',
    slug: 'all',
    icon: 'all',
    displayOrder: 1,
    labels: { en: 'All Articles', mr: 'सर्व लेख', hi: 'सभी लेख' },
    shortLabels: { en: 'All Articles', mr: 'सर्व लेख', hi: 'सभी लेख' },
  },
  {
    id: 'diabetes',
    slug: 'diabetes',
    icon: 'diabetes',
    displayOrder: 2,
    labels: {
      en: 'Diabetes Prevention & Management',
      mr: 'मधुमेह प्रतिबंध व व्यवस्थापन',
      hi: 'मधुमेह रोकथाम और प्रबंधन',
    },
    shortLabels: {
      en: 'Diabetes Care',
      mr: 'मधुमेह काळजी',
      hi: 'मधुमेह देखभाल',
    },
  },
  {
    id: 'hypertension',
    slug: 'hypertension',
    icon: 'hypertension',
    displayOrder: 3,
    labels: {
      en: 'Hypertension Awareness',
      mr: 'उच्च रक्तदाब जागरूकता',
      hi: 'उच्च रक्तचाप जागरूकता',
    },
    shortLabels: {
      en: 'Hypertension',
      mr: 'उच्च रक्तदाब',
      hi: 'उच्च रक्तचाप',
    },
  },
  {
    id: 'heart-health',
    slug: 'heart-health',
    icon: 'heart',
    displayOrder: 4,
    labels: { en: 'Heart Health', mr: 'हृदयाचे आरोग्य', hi: 'हृदय स्वास्थ्य' },
    shortLabels: { en: 'Heart Health', mr: 'हृदयाचे आरोग्य', hi: 'हृदय स्वास्थ्य' },
  },
  {
    id: 'healthy-nutrition',
    slug: 'healthy-nutrition',
    icon: 'nutrition',
    displayOrder: 5,
    labels: { en: 'Healthy Nutrition', mr: 'संतुलित पोषण', hi: 'स्वस्थ पोषण' },
    shortLabels: { en: 'Healthy Nutrition', mr: 'संतुलित पोषण', hi: 'स्वस्थ पोषण' },
  },
  {
    id: 'weight-management',
    slug: 'weight-management',
    icon: 'weight',
    displayOrder: 6,
    labels: { en: 'Weight Management', mr: 'वजन व्यवस्थापन', hi: 'वजन प्रबंधन' },
    shortLabels: { en: 'Weight Management', mr: 'वजन व्यवस्थापन', hi: 'वजन प्रबंधन' },
  },
  {
    id: 'thyroid-health',
    slug: 'thyroid-health',
    icon: 'thyroid',
    displayOrder: 7,
    labels: { en: 'Thyroid Health', mr: 'थायरॉईड आरोग्य', hi: 'थायरॉइड स्वास्थ्य' },
    shortLabels: { en: 'Thyroid Health', mr: 'थायरॉईड आरोग्य', hi: 'थायरॉइड स्वास्थ्य' },
  },
  {
    id: 'kidney-health',
    slug: 'kidney-health',
    icon: 'kidney',
    displayOrder: 8,
    labels: { en: 'Kidney Health', mr: 'किडनी आरोग्य', hi: 'किडनी स्वास्थ्य' },
    shortLabels: { en: 'Kidney Health', mr: 'किडनी आरोग्य', hi: 'किडनी स्वास्थ्य' },
  },
  {
    id: 'liver-health',
    slug: 'liver-health',
    icon: 'liver',
    displayOrder: 9,
    labels: { en: 'Liver Health', mr: 'यकृताचे आरोग्य', hi: 'लिवर स्वास्थ्य' },
    shortLabels: { en: 'Liver Health', mr: 'यकृताचे आरोग्य', hi: 'लिवर स्वास्थ्य' },
  },
  {
    id: 'respiratory-health',
    slug: 'respiratory-health',
    icon: 'respiratory',
    displayOrder: 10,
    labels: { en: 'Respiratory Health', mr: 'श्वसन आरोग्य', hi: 'श्वसन स्वास्थ्य' },
    shortLabels: { en: 'Respiratory Health', mr: 'श्वसन आरोग्य', hi: 'श्वसन स्वास्थ्य' },
  },
  {
    id: 'regular-checkups',
    slug: 'regular-checkups',
    icon: 'checkups',
    displayOrder: 11,
    labels: {
      en: 'Regular Health Check-ups',
      mr: 'नियमित आरोग्य तपासणी',
      hi: 'नियमित स्वास्थ्य जाँच',
    },
    shortLabels: {
      en: 'Health Check-ups',
      mr: 'आरोग्य तपासणी',
      hi: 'स्वास्थ्य जाँच',
    },
  },
  {
    id: 'healthy-lifestyle',
    slug: 'healthy-lifestyle',
    icon: 'lifestyle',
    displayOrder: 12,
    labels: {
      en: 'Healthy Lifestyle & Physical Activity',
      mr: 'निरोगी जीवनशैली व व्यायाम',
      hi: 'स्वस्थ जीवनशैली और व्यायाम',
    },
    shortLabels: {
      en: 'Healthy Lifestyle',
      mr: 'निरोगी जीवनशैली',
      hi: 'स्वस्थ जीवनशैली',
    },
  },
];

export const HEALTH_ARTICLES: HealthArticle[] = [
  {
    id: 'balanced-diet-better-health',
    slug: 'a-balanced-diet-for-better-health',
    categoryId: 'healthy-nutrition',
    topicGroupIds: ['healthy-lifestyle', 'preventive-care'],
    tags: ['nutrition', 'balanced diet', 'vegetables', 'whole grains', 'hydration', 'immunity'],
    featuredImage: HEALTH_AWARENESS_ASSETS.balancedDietBowl,
    imagePosition: 'center center',
    displayOrder: 13,
    featuredOrder: 1,
    readingTimeMinutes: 5,
    isFeatured: true,
    isRecommended: false,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'A Balanced Diet for Better Health',
        summary:
          'Learn how a varied, everyday meal pattern built around whole foods supports daily energy, immunity and long-term well-being.',
        imageAlt: 'Colorful bowl of fresh vegetables, whole grains, avocado, berries, nuts and a glass of water on a bright table',
        keyTakeaways: [
          'Include seasonal vegetables, whole grains, pulses and adequate protein across daily meals.',
          'Favor freshly prepared home meals over heavily processed snacks and sugary drinks.',
          'Stay consistently hydrated and discuss personalized dietary needs with a qualified doctor.',
        ],
        sections: [
          {
            heading: 'What Makes an Everyday Meal Balanced',
            paragraphs: [
              'Healthy nutrition focuses on steady, practical variety rather than strict rules or restrictive trends. Combining colorful vegetables, fiber-rich whole grains, pulses or lean proteins, and modest healthy fats helps supply essential nutrients throughout the day.',
              'Traditional Indian home-cooked meals—such as dal, seasonal sabzi, chapati or millet rotis, curd, and fresh salads—can provide a strong nutritional foundation when portions and cooking oils are kept balanced.',
            ],
          },
          {
            heading: 'Small Daily Habits That Support Nutrition',
            paragraphs: [
              'Consistent meal timings and mindful eating help support comfortable digestion and steady energy levels across busy workdays.',
            ],
            bulletPoints: [
              'Add at least one fresh vegetable or salad serving to lunch and dinner.',
              'Choose whole fruits and unsalted nuts instead of packaged sweet or salty snacks.',
              'Limit sweetened beverages and make plain water your primary drink.',
            ],
          },
        ],
        whenToSeekCare:
          'If you live with diabetes, kidney conditions, thyroid imbalances, food intolerances or unintended weight changes, consult a qualified doctor or registered dietitian for individualized nutrition advice.',
      },
      mr: {
        title: 'चांगल्या आरोग्यासाठी संतुलित आहार',
        summary:
          'संतुलित आणि विविधतेने युक्त घरगुती आहार रोगप्रतिकारक शक्ती, ऊर्जा आणि दीर्घकालीन आरोग्यासाठी कसा उपयुक्त ठरतो ते जाणून घ्या.',
        imageAlt: 'ताज्या भाज्या, धान्ये, फळे, बदाम आणि पाण्याचा ग्लास असलेला संतुलित आहार',
        keyTakeaways: [
          'रोजच्या जेवणात हंगामी भाज्या, संपूर्ण धान्ये, डाळी आणि प्रथिनांचा समतोल राखा.',
          'अतिप्रक्रिया केलेले पदार्थ आणि गोड पेयांऐवजी ताजे घरगुती अन्न निवडा.',
          'पुरेसे पाणी प्या आणि वैयक्तिक आहार गरजांसाठी डॉक्टरांचा सल्ला घ्या.',
        ],
        sections: [
          {
            heading: 'संतुलित आहार म्हणजे काय?',
            paragraphs: [
              'निरोगी पोषण म्हणजे कठोर बंधने नव्हे तर रोजच्या आहारात योग्य समतोल राखणे. विविध रंगांच्या भाज्या, कडधान्ये, संपूर्ण धान्ये आणि मर्यादित आरोग्यदायी स्निग्ध पदार्थ शरीराला आवश्यक पोषक तत्त्वे देतात.',
            ],
          },
          {
            heading: 'दैनंदिन पोषणासाठी सोप्या सवयी',
            paragraphs: [
              'वेळेवर आणि शांतपणे जेवण केल्यास पचन सुधारते आणि दिवसभर उत्साह टिकून राहतो.',
            ],
            bulletPoints: [
              'दुपारच्या व रात्रीच्या जेवणात किमान एक ताजी भाजी किंवा कोशिंबीर समाविष्ट करा.',
              'पॅकेज्ड स्नॅक्सऐवजी ताजी फळे आणि मूठभर सुकामेवा निवडा.',
              'साखरयुक्त पेये टाळून स्वच्छ पाण्याला प्राधान्य द्या.',
            ],
          },
        ],
        whenToSeekCare:
          'मधुमेह, किडनीचे आजार, थायरॉईड किंवा अचानक वजनात बदल होत असल्यास वैयक्तिक आहार मार्गदर्शनासाठी डॉक्टरांचा सल्ला घ्या.',
      },
      hi: {
        title: 'बेहतर स्वास्थ्य के लिए संतुलित आहार',
        summary:
          'जानें कि विविध और संतुलित घरेलू भोजन किस प्रकार रोग प्रतिरोधक क्षमता, ऊर्जा और दीर्घकालिक स्वास्थ्य को सहारा देता है।',
        imageAlt: 'ताज़ी सब्ज़ियाँ, साबुत अनाज, फल, बादाम और पानी का गिलास के साथ संतुलित भोजन',
        keyTakeaways: [
          'दैनिक भोजन में मौसमी सब्ज़ियाँ, साबुत अनाज, दालें और संतुलित प्रोटीन शामिल करें।',
          'अधिक प्रोसेस्ड स्नैक्स और मीठे पेय के बजाय ताज़ा घर का बना भोजन चुनें।',
          'पर्याप्त पानी पिएँ और व्यक्तिगत आहार आवश्यकताओं के लिए योग्य चिकित्सक से परामर्श लें।',
        ],
        sections: [
          {
            heading: 'संतुलित भोजन के मूल तत्व',
            paragraphs: [
              'स्वस्थ पोषण का अर्थ सख्त पाबंदियाँ नहीं, बल्कि रोज़मर्रा के भोजन में संतुलन और विविधता बनाए रखना है। मौसमी सब्ज़ियाँ, साबुत अनाज, दालें और सीमित स्वस्थ वसा शरीर को आवश्यक पोषक तत्व प्रदान करते हैं।',
            ],
          },
          {
            heading: 'दैनिक पोषण की सरल आदतें',
            paragraphs: [
              'नियमित समय पर भोजन करने से पाचन बेहतर रहता है और दिनभर स्थिर ऊर्जा मिलती है।',
            ],
            bulletPoints: [
              'दोपहर और रात के भोजन में ताज़ी सब्ज़ी या सलाद अवश्य शामिल करें।',
              'पैकेज्ड स्नैक्स की जगह मौसमी फल और सूखे मेवे चुनें।',
              'मीठे पेय कम करें और पर्याप्त स्वच्छ पानी पिएँ।',
            ],
          },
        ],
        whenToSeekCare:
          'यदि आपको मधुमेह, किडनी या थायरॉइड की समस्या है या वजन में अचानक बदलाव हो रहा है, तो व्यक्तिगत आहार योजना के लिए डॉक्टर से सलाह लें।',
      },
    },
  },
  {
    id: 'keep-your-heart-healthy',
    slug: 'keep-your-heart-healthy',
    categoryId: 'heart-health',
    topicGroupIds: ['common-conditions', 'preventive-care'],
    tags: ['heart', 'cardiovascular', 'walking', 'blood pressure', 'cholesterol', 'preventive'],
    featuredImage: HEALTH_AWARENESS_ASSETS.heartModelCare,
    imagePosition: 'center center',
    displayOrder: 2,
    readingTimeMinutes: 4,
    isFeatured: false,
    isRecommended: false,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'Keep Your Heart Healthy',
        summary:
          'Practical everyday steps—from regular movement and mindful eating to routine health check-ups—to support long-term heart health.',
        imageAlt: 'Anatomical heart model beside a medical stethoscope on a clean sunlit clinic desk',
        keyTakeaways: [
          'Regular physical activity and tobacco-free habits are foundational for cardiovascular wellness.',
          'Routine check-ups help track blood pressure, blood sugar and lipid health early.',
          'Discuss family history or chest discomfort promptly with a qualified physician.',
        ],
        sections: [
          {
            heading: 'Everyday Habits That Protect Your Heart',
            paragraphs: [
              'Heart health is shaped gradually by daily routines. Staying physically active, preparing meals with modest salt and cooking oil, getting restorative sleep, and avoiding tobacco smoke all work together to support cardiovascular resilience.',
              'Because risk factors such as elevated blood pressure or cholesterol often cause no early symptoms, periodic physician consultations help you stay aware of your baseline health.',
            ],
          },
          {
            heading: 'Why Preventive Heart Discussions Matter',
            paragraphs: [
              'Sharing your personal and family health history with a doctor allows them to recommend appropriate routine evaluations—such as blood pressure checks, blood tests, ECG or 2D Echocardiography when clinically appropriate.',
            ],
            bulletPoints: [
              'Stay active with regular walking or doctor-approved exercise.',
              'Manage everyday stress with rest, breathing breaks and consistent sleep.',
              'Keep scheduled follow-ups if you are already under medical care.',
            ],
          },
        ],
        whenToSeekCare:
          'Seek immediate medical attention for chest pain or tightness, sudden shortness of breath, dizziness, fainting or unexplained pain radiating to the arm, jaw or back.',
      },
      mr: {
        title: 'तुमचे हृदय निरोगी ठेवा',
        summary:
          'नियमित चालणे, संतुलित आहार आणि वेळेवर आरोग्य तपासण्यांच्या माध्यमातून हृदयाचे आरोग्य जपण्यासाठी सोपे दैनंदिन उपाय.',
        imageAlt: 'स्वच्छ वैद्यकीय टेबलावर स्टेथोस्कोपसोबत हृदयाचे शैक्षणिक मॉडेल',
        keyTakeaways: [
          'नियमित व्यायाम आणि तंबाखूमुक्त जीवनशैली हृदयाच्या आरोग्याचा पाया आहे.',
          'नियमित तपासणीमुळे रक्तदाब, साखर आणि कोलेस्टेरॉलची माहिती वेळेवर मिळते.',
          'छातीत अस्वस्थता किंवा कौटुंबिक इतिहास असल्यास डॉक्टरांचा सल्ला घ्या.',
        ],
        sections: [
          {
            heading: 'हृदयाचे संरक्षण करणाऱ्या दैनंदिन सवयी',
            paragraphs: [
              'हृदयाचे आरोग्य रोजच्या सवयींवर अवलंबून असते. नियमित चालणे, कमी मीठ व कमी तेलाचा संतुलित आहार, पुरेशी झोप आणि तंबाखूपासून दूर राहणे हृदयासाठी लाभदायी ठरते.',
            ],
          },
        ],
        whenToSeekCare:
          'छातीत दुखणे, दडपण येणे, अचानक श्वास लागणे किंवा चक्कर येणे अशी लक्षणे दिसल्यास त्वरित वैद्यकीय मदत घ्या.',
      },
      hi: {
        title: 'अपने हृदय को स्वस्थ रखें',
        summary:
          'नियमित शारीरिक गतिविधि, संतुलित आहार और समय पर स्वास्थ्य जाँच के माध्यम से हृदय स्वास्थ्य बनाए रखने के सरल उपाय।',
        imageAlt: 'साफ़ क्लिनिक डेस्क पर स्टेथोस्कोप के पास हृदय का शैक्षणिक मॉडल',
        keyTakeaways: [
          'नियमित चलना और तंबाकू से दूरी हृदय स्वास्थ्य के लिए महत्वपूर्ण हैं।',
          'नियमित जाँच से रक्तचाप, ब्लड शुगर और लिपिड स्तरों की समय पर जानकारी मिलती है।',
          'सीने में बेचैनी या पारिवारिक इतिहास होने पर योग्य चिकित्सक से परामर्श करें।',
        ],
        sections: [
          {
            heading: 'हृदय को सहारा देने वाली दैनिक आदतें',
            paragraphs: [
              'दैनिक जीवनशैली के छोटे बदलाव—जैसे नियमित पैदल चलना, कम नमक व संतुलित तेल वाला घर का भोजन, पर्याप्त नींद और तनाव प्रबंधन—लंबे समय तक हृदय स्वास्थ्य को मज़बूत रखते हैं।',
            ],
          },
        ],
        whenToSeekCare:
          'सीने में दर्द या जकड़न, अचानक साँस फूलना, चक्कर आना या पसीना आने पर तुरंत चिकित्सा सहायता लें।',
      },
    },
  },
  {
    id: 'understanding-diabetes-everyday-care',
    slug: 'understanding-diabetes-and-everyday-care',
    categoryId: 'diabetes',
    topicGroupIds: ['common-conditions', 'preventive-care'],
    tags: ['diabetes', 'blood sugar', 'lifestyle', 'meal routine', 'monitoring', 'preventive'],
    featuredImage: HEALTH_AWARENESS_ASSETS.diabetesGlucoseMeter,
    imagePosition: 'center center',
    displayOrder: 3,
    readingTimeMinutes: 5,
    isFeatured: true,
    isRecommended: false,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'Understanding Diabetes and Everyday Care',
        summary:
          'Practical awareness on daily meal balance, regular physical activity and timely physician follow-ups for diabetes prevention and care.',
        imageAlt: 'Blood glucose meter and test strips on a clean clinical consultation surface',
        keyTakeaways: [
          'Steady meal routines, fiber-rich vegetables and active daily movement support metabolic health.',
          'Periodic blood sugar testing guided by your doctor helps detect changes early.',
          'Never adjust prescribed diabetes medications without consulting your treating physician.',
        ],
        sections: [
          {
            heading: 'Awareness Starts with Everyday Habits',
            paragraphs: [
              'Diabetes affects how the body processes glucose for energy. Early stages often develop gradually with few noticeable symptoms, making awareness and periodic check-ups particularly valuable—especially for adults with a family history or sedentary routines.',
              'Balanced meals that pair fiber-rich vegetables and pulses with measured grain portions, combined with light activity such as walking after meals, help support steady energy.',
            ],
          },
          {
            heading: 'Partnering with Your Physician',
            paragraphs: [
              'Every individual has unique health goals and medical history. A qualified physician can guide which routine blood assessments are appropriate, how often follow-ups are needed, and how lifestyle care fits alongside any prescribed treatment.',
            ],
            bulletPoints: [
              'Keep track of symptoms such as unusual thirst, fatigue or frequent urination.',
              'Bring previous lab records and current medication lists to consultations.',
              'Schedule regular eye, kidney and foot check-ups when advised by your doctor.',
            ],
          },
        ],
        whenToSeekCare:
          'Consult a physician promptly if you experience persistent excessive thirst, frequent urination, unexplained tiredness, blurred vision, slow-healing wounds or sudden dizziness.',
      },
      mr: {
        title: 'मधुमेह समजून घेणे आणि दैनंदिन काळजी',
        summary:
          'मधुमेह प्रतिबंध व व्यवस्थापनासाठी संतुलित आहार, नियमित व्यायाम आणि वेळेवर वैद्यकीय तपासणीचे महत्त्व.',
        imageAlt: 'वैद्यकीय टेबलावर रक्तातील साखर तपासण्याचे ग्लुकोमीटर उपकरण',
        keyTakeaways: [
          'संतुलित जेवण, तंतुमय भाज्या आणि नियमित चालणे चयापचय आरोग्यासाठी उपयुक्त ठरते.',
          'डॉक्टरांच्या सल्ल्याने वेळोवेळी तपासणी केल्यास बदलांची लवकर माहिती मिळते.',
          'डॉक्टरांच्या सल्ल्याशिवाय औषधांमध्ये कोणताही बदल करू नका.',
        ],
        sections: [
          {
            heading: 'दैनंदिन सवयींमधून जागरूकता',
            paragraphs: [
              'सुरुवातीच्या टप्प्यात मधुमेहाची लक्षणे अनेकदा सौम्य असतात. त्यामुळे नियमित आरोग्य तपासणी, संतुलित घरगुती आहार आणि जेवणानंतर हलके चालणे दीर्घकालीन आरोग्यासाठी फायदेशीर ठरते.',
            ],
          },
        ],
        whenToSeekCare:
          'सतत तहान लागणे, वारंवार लघवी होणे, अकारण थकवा किंवा अंधुक दिसणे यांसारखी लक्षणे असल्यास डॉक्टरांचा सल्ला घ्या.',
      },
      hi: {
        title: 'मधुमेह को समझना और दैनिक देखभाल',
        summary:
          'मधुमेह की रोकथाम और बेहतर प्रबंधन के लिए संतुलित आहार, नियमित गतिविधि और समय पर चिकित्सकीय फॉलो-अप की जानकारी।',
        imageAlt: 'स्वच्छ क्लिनिक सतह पर ब्लड ग्लूकोज़ मीटर और टेस्ट स्ट्रिप्स',
        keyTakeaways: [
          'नियमित भोजन समय, रेशेदार सब्ज़ियाँ और सक्रिय दिनचर्या चयापचय स्वास्थ्य को सहारा देती हैं।',
          'डॉक्टर की सलाह से समय-समय पर जाँच कराने से बदलावों का जल्दी पता चलता है।',
          'बिना चिकित्सक के परामर्श के निर्धारित दवाओं में बदलाव न करें।',
        ],
        sections: [
          {
            heading: 'दैनिक आदतों से शुरुआत',
            paragraphs: [
              'मधुमेह के शुरुआती लक्षण कई बार स्पष्ट नहीं होते। संतुलित भोजन, नियमित पैदल चलना और समय पर डॉक्टर से परामर्श लंबे समय के स्वास्थ्य के लिए महत्वपूर्ण हैं।',
            ],
          },
        ],
        whenToSeekCare:
          'अत्यधिक प्यास, बार-बार पेशाब आना, लगातार थकान, धुंधली दृष्टि या घाव देर से भरने पर डॉक्टर से परामर्श करें।',
      },
    },
  },
  {
    id: 'take-care-of-your-lungs',
    slug: 'take-care-of-your-lungs',
    categoryId: 'respiratory-health',
    topicGroupIds: ['common-conditions', 'preventive-care'],
    tags: ['lungs', 'respiratory', 'breathing', 'pft', 'air quality', 'cough'],
    featuredImage: HEALTH_AWARENESS_ASSETS.respiratoryLungs,
    imagePosition: 'center center',
    displayOrder: 4,
    readingTimeMinutes: 4,
    isFeatured: false,
    isRecommended: false,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'Take Care of Your Lungs',
        summary:
          'Simple everyday steps to protect respiratory comfort, reduce indoor air irritants and know when to seek a medical evaluation.',
        imageAlt: 'Clean anatomical lungs educational model on a bright pale mint clinical background',
        keyTakeaways: [
          'Avoiding tobacco smoke and improving indoor ventilation help protect airway comfort.',
          'Regular physical activity supports natural breathing endurance.',
          'Persistent cough, wheezing or breathlessness should be evaluated by a physician.',
        ],
        sections: [
          {
            heading: 'Protecting Everyday Breathing Comfort',
            paragraphs: [
              'Your lungs work continuously to deliver oxygen throughout the body. Seasonal dust, smoke, urban air pollution and allergens can irritate airways over time, even in otherwise active individuals.',
              'Simple habits—keeping living spaces well ventilated, avoiding smoke exposure, staying hydrated and practicing good hand hygiene during seasonal changes—help support everyday respiratory well-being.',
            ],
          },
          {
            heading: 'When Breathing Evaluations Help',
            paragraphs: [
              'When symptoms like lingering cough or breathlessness continue, a doctor can evaluate your respiratory health and advise whether diagnostic tests such as a Pulmonary Function Test (PFT) or imaging are appropriate.',
            ],
          },
        ],
        whenToSeekCare:
          'Seek medical care if you notice persistent cough lasting more than a couple of weeks, wheezing, chest tightness, or difficulty breathing during routine activities.',
      },
      mr: {
        title: 'तुमच्या फुफ्फुसांची काळजी घ्या',
        summary:
          'श्वसन आरोग्य जपण्यासाठी, धूर व धुळीपासून संरक्षण करण्यासाठी आणि वेळेवर तपासणी करण्यासाठी उपयुक्त माहिती.',
        imageAlt: 'स्वच्छ फिकट मिंट पार्श्वभूमीवर फुफ्फुसांचे शैक्षणिक मॉडेल',
        keyTakeaways: [
          'धूर, धूळ व तंबाखूपासून दूर राहणे आणि घरात खेळती हवा ठेवणे फुफ्फुसांसाठी उपयुक्त आहे.',
          'नियमित शारीरिक हालचाल श्वसन क्षमता टिकवून ठेवण्यास मदत करते.',
          'सतत खोकला किंवा दम लागल्यास डॉक्टरांकडून तपासणी करून घ्या.',
        ],
        sections: [
          {
            heading: 'श्वसन आरोग्यासाठी दैनंदिन काळजी',
            paragraphs: [
              'हवामानातील बदल, धूळ आणि प्रदूषण यांचा श्वसनमार्गावर परिणाम होऊ शकतो. स्वच्छ हवा, पुरेसे पाणी आणि नियमित व्यायाम फुफ्फुसांचे आरोग्य जपण्यास मदत करतात.',
            ],
          },
        ],
        whenToSeekCare:
          'दीर्घकाळ टिकणारा खोकला, धाप लागणे किंवा श्वास घेताना घरघर आवाज येत असल्यास डॉक्टरांचा सल्ला घ्या.',
      },
      hi: {
        title: 'अपने फेफड़ों की देखभाल करें',
        summary:
          'श्वसन स्वास्थ्य बनाए रखने, धुएँ व धूल से बचाव करने और समय पर चिकित्सकीय मूल्यांकन के सरल उपाय।',
        imageAlt: 'साफ़ हल्के मिंट बैकग्राउंड पर फेफड़ों का शैक्षणिक मॉडल',
        keyTakeaways: [
          'धूम्रपान से दूरी और घर में स्वच्छ हवा का प्रवाह श्वसन मार्ग को सुरक्षित रखता है।',
          'नियमित शारीरिक गतिविधि श्वसन क्षमता को सहारा देती है।',
          'लगातार खाँसी या साँस फूलने पर योग्य डॉक्टर से परामर्श लें।',
        ],
        sections: [
          {
            heading: 'दैनिक श्वसन देखभाल',
            paragraphs: [
              'मौसमी धूल, धुआँ और प्रदूषण श्वसन तंत्र को प्रभावित कर सकते हैं। स्वच्छ वातावरण, पर्याप्त पानी और नियमित व्यायाम फेफड़ों की देखभाल में सहायक होते हैं।',
            ],
          },
        ],
        whenToSeekCare:
          'लंबे समय से खाँसी, घरघराहट या सामान्य काम में साँस फूलने की समस्या होने पर चिकित्सक से मिलें।',
      },
    },
  },
  {
    id: 'understanding-blood-pressure-heart-health',
    slug: 'understanding-blood-pressure-and-heart-health',
    categoryId: 'hypertension',
    topicGroupIds: ['common-conditions', 'preventive-care'],
    tags: ['hypertension', 'blood pressure', 'salt', 'stress', 'heart', 'monitoring'],
    featuredImage: HEALTH_AWARENESS_ASSETS.hypertensionEcgMonitor,
    imagePosition: 'center center',
    displayOrder: 5,
    readingTimeMinutes: 4,
    isFeatured: true,
    isRecommended: true,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'Understanding Blood Pressure and Heart Health',
        summary:
          'Why blood pressure often changes quietly, how everyday routines support healthy levels, and why periodic checks matter.',
        imageAlt: 'Clinical ECG and cardiac monitoring equipment in a bright diagnostic room',
        keyTakeaways: [
          'Elevated blood pressure often develops without noticeable symptoms, making periodic checks essential.',
          'Moderating excess salt, staying active and managing daily stress support vascular health.',
          'Always follow your doctor’s guidance for blood pressure monitoring and prescribed treatment.',
        ],
        sections: [
          {
            heading: 'Why Routine Checks Are Important',
            paragraphs: [
              'Blood pressure measures the force of blood moving through your arteries. Because higher levels rarely cause obvious day-to-day warning signs, routine clinic measurements are the most reliable way to stay informed.',
              'Over time, supporting healthy blood pressure protects not only the heart, but also the brain, kidneys and blood vessels.',
            ],
          },
          {
            heading: 'Supportive Everyday Choices',
            paragraphs: [
              'Practical adjustments—such as seasoning home-cooked meals lightly with salt, reducing packaged salty snacks, taking regular walks and prioritizing restful sleep—complement medical guidance.',
            ],
          },
        ],
        whenToSeekCare:
          'Consult a doctor for repeated elevated readings, or seek urgent care for severe headache, vision changes, chest pain or shortness of breath.',
      },
      mr: {
        title: 'रक्तदाब आणि हृदयाचे आरोग्य समजून घ्या',
        summary:
          'उच्च रक्तदाब अनेकदा लक्षणांशिवाय का वाढतो, दैनंदिन सवयी कशी मदत करतात आणि नियमित तपासणी का गरजेची आहे.',
        imageAlt: 'स्वच्छ डायग्नोस्टिक खोलीतील हृदय तपासणी उपकरणे',
        keyTakeaways: [
          'उच्च रक्तदाब अनेकदा लक्षणांशिवाय विकसित होतो, त्यामुळे नियमित तपासणी आवश्यक आहे.',
          'अतिरिक्त मीठ कमी करणे, नियमित चालणे आणि ताण नियंत्रण उपयुक्त ठरते.',
          'रक्तदाबाच्या औषधांबाबत नेहमी डॉक्टरांच्या मार्गदर्शनाचे पालन करा.',
        ],
        sections: [
          {
            heading: 'नियमित तपासणीचे महत्त्व',
            paragraphs: [
              'रक्तदाब नियंत्रणात ठेवल्यास हृदय, किडनी आणि रक्तवाहिन्यांचे दीर्घकालीन संरक्षण होते. नियमित भेटीदरम्यान रक्तदाब मोजून घेणे ही सुरक्षित सवय आहे.',
            ],
          },
        ],
        whenToSeekCare:
          'वारंवार वाढलेला रक्तदाब, तीव्र डोकेदुखी, छातीत दुखणे किंवा श्वास लागणे यांसारख्या लक्षणांसाठी डॉक्टरांशी संपर्क साधा.',
      },
      hi: {
        title: 'रक्तचाप और हृदय स्वास्थ्य को समझें',
        summary:
          'उच्च रक्तचाप कई बार बिना लक्षणों के क्यों बढ़ता है, दैनिक आदतें कैसे सहायक होती हैं और नियमित जाँच क्यों आवश्यक है।',
        imageAlt: 'स्वच्छ डायग्नोस्टिक कक्ष में हृदय एवं ईसीजी जाँच उपकरण',
        keyTakeaways: [
          'उच्च रक्तचाप अक्सर बिना स्पष्ट लक्षणों के बढ़ता है, इसलिए नियमित जाँच ज़रूरी है।',
          'अतिरिक्त नमक कम करना, नियमित चलना और तनाव प्रबंधन लाभदायक होते हैं।',
          'ब्लड प्रेशर की निगरानी व दवा के लिए हमेशा डॉक्टर की सलाह का पालन करें।',
        ],
        sections: [
          {
            heading: 'नियमित जाँच क्यों ज़रूरी है',
            paragraphs: [
              'स्वस्थ रक्तचाप हृदय, मस्तिष्क और किडनी को दीर्घकालिक सुरक्षा देता है। समय-समय पर क्लिनिक में रक्तचाप की जाँच कराना एक सरल और प्रभावी कदम है।',
            ],
          },
        ],
        whenToSeekCare:
          'लगातार बढ़े हुए रक्तचाप, तेज़ सिरदर्द, दृष्टि में बदलाव या सीने में दर्द होने पर तुरंत डॉक्टर से परामर्श लें।',
      },
    },
  },
  {
    id: 'importance-of-regular-health-checkups',
    slug: 'why-regular-health-checkups-matter',
    categoryId: 'regular-checkups',
    topicGroupIds: ['preventive-care'],
    tags: ['checkup', 'preventive', 'screening', 'baseline', 'early detection'],
    featuredImage: HEALTH_AWARENESS_ASSETS.regularCheckupConsult,
    imagePosition: 'center 25%',
    displayOrder: 6,
    readingTimeMinutes: 4,
    isFeatured: false,
    isRecommended: false,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'Why Regular Health Check-ups Matter',
        summary:
          'How periodic preventive evaluations help establish your personal health baseline and support timely medical conversations.',
        imageAlt: 'Physician conducting a calm preventive health check-up consultation with a patient',
        keyTakeaways: [
          'Preventive check-ups help identify gradual health changes before symptoms become disruptive.',
          'Keeping organized records of past reports makes health trends easier for your doctor to review.',
          'Your physician can recommend the right check-up scope based on age, lifestyle and history.',
        ],
        sections: [
          {
            heading: 'Moving from Reactive Care to Preventive Awareness',
            paragraphs: [
              'Many individuals visit a clinic only when they feel unwell. Yet routine preventive consultations give you and your doctor a calm opportunity to review overall well-being, blood pressure, metabolic markers and organ health.',
              'Establishing a clear baseline makes it much easier to notice subtle shifts over the years and adopt timely lifestyle or clinical steps.',
            ],
          },
        ],
        whenToSeekCare:
          'Talk with a physician to decide which routine screenings suit your age, personal medical history and family risk factors.',
      },
      mr: {
        title: 'नियमित आरोग्य तपासणी का महत्त्वाची आहे',
        summary:
          'वेळोवेळी प्रतिबंधात्मक तपासण्या केल्याने तुमच्या आरोग्याचा अचूक आढावा कसा राहतो आणि लवकर निदानास कशी मदत होते.',
        imageAlt: 'डॉक्टर आणि रुग्ण यांच्यातील शांत प्रतिबंधात्मक आरोग्य तपासणी सल्लामसलत',
        keyTakeaways: [
          'लक्षणे तीव्र होण्यापूर्वीच आरोग्यातील बदल ओळखण्यास नियमित तपासणी मदत करते.',
          'मागील रिपोर्ट्स जपून ठेवल्यास डॉक्टरांना आरोग्याचा कल समजण्यास सोपे जाते.',
          'वय व कौटुंबिक इतिहास पाहून योग्य तपासण्या डॉक्टरांच्या सल्ल्याने निवडा.',
        ],
        sections: [
          {
            heading: 'प्रतिबंधात्मक आरोग्याकडे एक पाऊल',
            paragraphs: [
              'आजारी पडल्यावरच नव्हे तर निरोगी असतानाही नियमित तपासणी केल्याने दीर्घकालीन आरोग्याची काळजी घेणे सोपे होते.',
            ],
          },
        ],
        whenToSeekCare:
          'तुमच्या वयानुसार आणि आरोग्याच्या गरजेनुसार कोणती तपासणी योग्य आहे यासाठी डॉक्टरांचा सल्ला घ्या.',
      },
      hi: {
        title: 'नियमित स्वास्थ्य जाँच क्यों महत्वपूर्ण है',
        summary:
          'समय-समय पर निवारक स्वास्थ्य जाँच आपके स्वास्थ्य का सही आधार समझने और समय रहते मार्गदर्शन पाने में कैसे मदद करती है।',
        imageAlt: 'रोगी के साथ निवारक स्वास्थ्य परामर्श करते चिकित्सक',
        keyTakeaways: [
          'नियमित जाँच लक्षण बढ़ने से पहले स्वास्थ्य बदलावों की पहचान में सहायक होती है।',
          'पिछली रिपोर्ट्स सहेजकर रखने से डॉक्टर को स्वास्थ्य प्रवृत्ति समझने में आसानी होती है।',
          'उम्र और पारिवारिक इतिहास के अनुसार उपयुक्त जाँच का चुनाव डॉक्टर की सलाह से करें।',
        ],
        sections: [
          {
            heading: 'रोकथाम पर केंद्रित स्वास्थ्य देखभाल',
            paragraphs: [
              'केवल बीमार होने पर ही नहीं, बल्कि स्वस्थ रहते हुए भी समय-समय पर स्वास्थ्य जाँच कराने से भविष्य की जटिलताओं से बचाव में मदद मिलती है।',
            ],
          },
        ],
        whenToSeekCare:
          'अपनी उम्र, जीवनशैली और पारिवारिक इतिहास के अनुसार उपयुक्त स्वास्थ्य पैकेज जानने के लिए चिकित्सक से बात करें।',
      },
    },
  },
  {
    id: 'understanding-thyroid-health',
    slug: 'understanding-thyroid-health',
    categoryId: 'thyroid-health',
    topicGroupIds: ['common-conditions', 'preventive-care'],
    tags: ['thyroid', 'hormones', 'metabolism', 'fatigue', 'blood test'],
    featuredImage: HEALTH_AWARENESS_ASSETS.thyroidLabDiagnostics,
    imagePosition: 'center center',
    displayOrder: 7,
    readingTimeMinutes: 4,
    isFeatured: false,
    isRecommended: false,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'Understanding Thyroid Health',
        summary:
          'An easy-to-follow overview of what the thyroid gland does, common signs worth discussing with a doctor, and routine evaluation.',
        imageAlt: 'Clinical pathology laboratory sample tubes prepared for routine hormone and blood analysis',
        keyTakeaways: [
          'The thyroid gland helps regulate energy use, temperature balance and overall metabolism.',
          'Symptoms of thyroid imbalance can overlap with everyday stress, making proper evaluation important.',
          'Simple blood tests recommended by a doctor clarify thyroid function reliably.',
        ],
        sections: [
          {
            heading: 'The Role of the Thyroid Gland',
            paragraphs: [
              'Located at the front of the neck, the small butterfly-shaped thyroid gland releases hormones that influence heart rate, energy levels, digestion and body temperature.',
              'When thyroid hormone levels become either too low or too high, people may notice gradual changes in energy, sleep, weight or sensitivity to heat and cold.',
            ],
          },
        ],
        whenToSeekCare:
          'Consult a physician if you experience persistent fatigue, unexplained weight changes, hair thinning, neck swelling, palpitations or menstrual irregularities.',
      },
      mr: {
        title: 'थायरॉईड आरोग्य समजून घ्या',
        summary:
          'थायरॉईड ग्रंथीचे कार्य, सामान्य लक्षणे आणि डॉक्टरांच्या सल्ल्याने होणाऱ्या तपासणीची सोपी माहिती.',
        imageAlt: 'नियमित रक्त आणि हार्मोन तपासणीसाठी पॅथॉलॉजी प्रयोगशाळेतील नमुने',
        keyTakeaways: [
          'थायरॉईड ग्रंथी शरीराची ऊर्जा आणि चयापचय नियंत्रित करण्यात महत्त्वाची भूमिका बजावते.',
          'थायरॉईडची लक्षणे दैनंदिन थकव्यासारखी वाटू शकतात, त्यामुळे योग्य तपासणी गरजेची आहे.',
          'डॉक्टरांच्या सल्ल्याने साध्या रक्त तपासणीतून थायरॉईड स्थिती स्पष्ट होते.',
        ],
        sections: [
          {
            heading: 'थायरॉईड ग्रंथीचे कार्य',
            paragraphs: [
              'गळ्याच्या पुढील भागात असलेली थायरॉईड ग्रंथी शरीरातील चयापचय, तापमान आणि ऊर्जेचा समतोल राखण्यास मदत करते.',
            ],
          },
        ],
        whenToSeekCare:
          'सतत थकवा, अकारण वजनात बदल, गळ्याजवळ सूज किंवा अनियमित मासिक पाळी असल्यास डॉक्टरांचा सल्ला घ्या.',
      },
      hi: {
        title: 'थायरॉइड स्वास्थ्य को समझें',
        summary:
          'थायरॉइड ग्रंथि के कार्य, ध्यान देने योग्य सामान्य संकेतों और नियमित चिकित्सकीय जाँच का सरल परिचय।',
        imageAlt: 'नियमित रक्त व हार्मोन जाँच के लिए तैयार पैथोलॉजी लैब सैंपल',
        keyTakeaways: [
          'थायरॉइड ग्रंथि शरीर के चयापचय और ऊर्जा स्तर को संतुलित रखने में मदद करती है।',
          'इसके लक्षण कई बार सामान्य थकान जैसे लग सकते हैं, इसलिए सही जाँच आवश्यक है।',
          'डॉक्टर की सलाह से साधारण रक्त जाँच द्वारा थायरॉइड की स्थिति जानी जा सकती है।',
        ],
        sections: [
          {
            heading: 'थायरॉइड ग्रंथि की भूमिका',
            paragraphs: [
              'गले के सामने स्थित यह छोटी ग्रंथि ऐसे हार्मोन बनाती है जो ऊर्जा, तापमान और पाचन प्रक्रिया को प्रभावित करते हैं।',
            ],
          },
        ],
        whenToSeekCare:
          'लगातार थकान, अचानक वजन बदलाव, गले में सूजन या अनियमित मासिक चक्र होने पर चिकित्सक से मिलें।',
      },
    },
  },
  {
    id: 'healthy-habits-everyday-wellbeing',
    slug: 'healthy-habits-for-everyday-wellbeing',
    categoryId: 'healthy-lifestyle',
    topicGroupIds: ['healthy-lifestyle', 'preventive-care'],
    tags: ['lifestyle', 'physical activity', 'walking', 'stress', 'daily routine'],
    featuredImage: HEALTH_AWARENESS_ASSETS.healthyActiveFamily,
    imagePosition: 'center 22%',
    displayOrder: 8,
    readingTimeMinutes: 4,
    isFeatured: true,
    isRecommended: true,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'Healthy Habits for Everyday Well-being',
        summary:
          'How small, sustainable daily routines—regular movement, hydration, balanced meals and restorative rest—build lasting wellness.',
        imageAlt: 'Smiling family walking outdoors together in soft morning light for everyday health',
        keyTakeaways: [
          'Consistent, manageable daily movement matters more than occasional intense workouts.',
          'Regular breaks from prolonged sitting support joint comfort, posture and circulation.',
          'Sustainable routines work best when adapted to your age, schedule and doctor’s advice.',
        ],
        sections: [
          {
            heading: 'Consistency Over Perfection',
            paragraphs: [
              'Building a healthier lifestyle rarely requires dramatic overnight changes. Choosing repeatable everyday actions—such as a daily walk, taking the stairs when comfortable, drinking water regularly and keeping consistent sleep hours—creates steady benefits over time.',
            ],
          },
        ],
        whenToSeekCare:
          'Before beginning a new or strenuous exercise routine—especially if you have heart, joint or metabolic conditions—speak with a qualified physician.',
      },
      mr: {
        title: 'दैनंदिन तंदुरुस्तीसाठी निरोगी सवयी',
        summary:
          'नियमित चालणे, पुरेसे पाणी, संतुलित आहार आणि शांत झोप यांसारख्या छोट्या सवयी दीर्घकालीन आरोग्याचा पाया कसा रचतात.',
        imageAlt: 'सकाळच्या प्रकाशात आनंदाने चालणारे निरोगी कुटुंब',
        keyTakeaways: [
          'कधीतरी खूप व्यायाम करण्यापेक्षा रोजची नियमित हालचाल अधिक फायदेशीर ठरते.',
          'दीर्घकाळ बसून राहणे टाळून मधूनमधून हलके चालणे उपयुक्त आहे.',
          'वय आणि आरोग्य स्थितीनुसार डॉक्टरांच्या सल्ल्याने दिनचर्या ठरवा.',
        ],
        sections: [
          {
            heading: 'सातत्य महत्त्वाचे',
            paragraphs: [
              'निरोगी जीवनशैलीसाठी मोठ्या बदलांपेक्षा रोज पाळता येतील अशा साध्या आणि सातत्यपूर्ण सवयी अधिक परिणामकारक ठरतात.',
            ],
          },
        ],
        whenToSeekCare:
          'कोणत्याही नवीन किंवा जड व्यायामाला सुरुवात करण्यापूर्वी—विशेषतः हृदय किंवा सांधेदुखी असल्यास—डॉक्टरांचा सल्ला घ्या.',
      },
      hi: {
        title: 'दैनिक तंदुरुस्ती के लिए स्वस्थ आदतें',
        summary:
          'नियमित पैदल चलना, पर्याप्त पानी, संतुलित भोजन और अच्छी नींद जैसी सरल आदतें दीर्घकालिक सेहत को कैसे मज़बूत करती हैं।',
        imageAlt: 'सुबह की रोशनी में साथ टहलता स्वस्थ और मुस्कुराता परिवार',
        keyTakeaways: [
          'कभी-कभी कठिन व्यायाम के बजाय रोज़ाना नियमित शारीरिक गतिविधि अधिक लाभकारी होती है।',
          'लंबे समय तक बैठने के बीच छोटे ब्रेक लेने से शरीर सक्रिय रहता है।',
          'अपनी उम्र व स्वास्थ्य के अनुसार दिनचर्या तय करने के लिए डॉक्टर से सलाह लें।',
        ],
        sections: [
          {
            heading: 'निरंतरता ही सबसे बड़ा आधार है',
            paragraphs: [
              'स्वस्थ जीवनशैली के लिए बड़े बदलावों की बजाय रोज़ निभाई जा सकने वाली छोटी और व्यावहारिक आदतें अधिक असरदार साबित होती हैं।',
            ],
          },
        ],
        whenToSeekCare:
          'यदि आपको हृदय, जोड़ों या चयापचय से जुड़ी कोई समस्या है, तो नया व्यायाम शुरू करने से पहले डॉक्टर से परामर्श लें।',
      },
    },
  },
  {
    id: 'supporting-kidney-health-daily-habits',
    slug: 'supporting-kidney-health-through-daily-care',
    categoryId: 'kidney-health',
    topicGroupIds: ['common-conditions', 'preventive-care'],
    tags: ['kidney', 'hydration', 'blood pressure', 'diabetes', 'renal', 'screening'],
    featuredImage: HEALTH_AWARENESS_ASSETS.kidneyUltrasoundRoom,
    imagePosition: 'center center',
    displayOrder: 9,
    readingTimeMinutes: 4,
    isFeatured: false,
    isRecommended: false,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'Supporting Kidney Health Through Daily Care',
        summary:
          'Understand how kidneys filter waste, why blood pressure and blood sugar awareness matter, and how to avoid avoidable kidney strain.',
        imageAlt: 'Modern diagnostic ultrasound examination room used for non-invasive abdominal and renal evaluation',
        keyTakeaways: [
          'Kidneys filter waste and help maintain fluid and mineral balance every day.',
          'Managing blood pressure and blood sugar protects long-term kidney function.',
          'Avoid frequent self-medication with over-the-counter painkillers without medical advice.',
        ],
        sections: [
          {
            heading: 'Everyday Habits That Help Protect Kidneys',
            paragraphs: [
              'Healthy kidneys quietly filter the blood and regulate hydration. Staying reasonably hydrated according to your climate and activity level, moderating excess salt, and avoiding unnecessary self-prescribed pain medicines all help reduce avoidable strain.',
              'For individuals with diabetes or hypertension, periodic doctor-guided blood and urine checks are an important part of routine preventive care.',
            ],
          },
        ],
        whenToSeekCare:
          'Consult a physician if you notice persistent swelling around the eyes or ankles, foamy or discolored urine, burning during urination, or unexplained fatigue.',
      },
      mr: {
        title: 'दैनंदिन काळजीतून किडनीचे आरोग्य जपा',
        summary:
          'किडनीचे कार्य, रक्तदाब व मधुमेह नियंत्रणाचे महत्त्व आणि डॉक्टरांच्या सल्ल्याशिवाय वेदनाशामक औषधे टाळण्याची काळजी.',
        imageAlt: 'पोट आणि किडनी तपासणीसाठी आधुनिक अल्ट्रासोनोग्राफी कक्ष',
        keyTakeaways: [
          'किडनी शरीरातील टाकाऊ घटक गाळून पाणी व खनिजांचा समतोल राखते.',
          'रक्तदाब व मधुमेह नियंत्रित ठेवल्याने किडनीचे दीर्घकालीन रक्षण होते.',
          'डॉक्टरांच्या सल्ल्याशिवाय वारंवार वेदनाशामक गोळ्या घेणे टाळा.',
        ],
        sections: [
          {
            heading: 'किडनीच्या आरोग्यासाठी काळजी',
            paragraphs: [
              'पुरेसे पाणी पिणे, कमी मीठ खाणे आणि डॉक्टरांच्या मार्गदर्शनानुसार वेळोवेळी तपासणी करणे किडनीच्या आरोग्यासाठी उपयुक्त ठरते.',
            ],
          },
        ],
        whenToSeekCare:
          'पायांवर किंवा डोळ्यांखाली सूज, लघवीत बदल किंवा जळजळ जाणवल्यास त्वरित डॉक्टरांचा सल्ला घ्या.',
      },
      hi: {
        title: 'दैनिक देखभाल से किडनी स्वास्थ्य को सहारा दें',
        summary:
          'किडनी के कार्य, रक्तचाप व शुगर नियंत्रण के महत्व और बिना सलाह दर्द निवारक दवाओं से बचने की जानकारी।',
        imageAlt: 'पेट और किडनी के मूल्यांकन के लिए आधुनिक अल्ट्रासाउंड जाँच कक्ष',
        keyTakeaways: [
          'किडनी शरीर से अपशिष्ट पदार्थ बाहर निकालकर तरल संतुलन बनाए रखती है।',
          'रक्तचाप और ब्लड शुगर का संतुलन किडनी की सुरक्षा के लिए अत्यंत महत्वपूर्ण है।',
          'बिना डॉक्टर की सलाह बार-बार पेनकिलर दवाएँ लेने से बचें।',
        ],
        sections: [
          {
            heading: 'किडनी की सुरक्षा के सरल कदम',
            paragraphs: [
              'पर्याप्त पानी, सीमित नमक और समय पर डॉक्टर की सलाह से रक्त व मूत्र जाँच किडनी स्वास्थ्य बनाए रखने में सहायक हैं।',
            ],
          },
        ],
        whenToSeekCare:
          'आँखों या पैरों में सूजन, पेशाब में बदलाव या जलन, या लगातार थकान होने पर चिकित्सक से मिलें।',
      },
    },
  },
  {
    id: 'caring-for-your-liver-health',
    slug: 'caring-for-your-liver-health',
    categoryId: 'liver-health',
    topicGroupIds: ['common-conditions', 'preventive-care'],
    tags: ['liver', 'digestion', 'nutrition', 'fatty liver', 'biochemistry', 'preventive'],
    featuredImage: HEALTH_AWARENESS_ASSETS.liverBiochemistryLab,
    imagePosition: 'center center',
    displayOrder: 10,
    readingTimeMinutes: 4,
    isFeatured: false,
    isRecommended: false,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'Caring for Your Liver Health',
        summary:
          'Learn how balanced everyday nutrition, active routines and safe medication habits support healthy liver function.',
        imageAlt: 'Clean medical pathology laboratory used for liver function and routine biochemistry testing',
        keyTakeaways: [
          'The liver supports digestion, nutrient storage and everyday metabolic processing.',
          'Balanced home-cooked meals, regular movement and avoiding excess alcohol support liver wellness.',
          'Discuss unverified supplements or herbal mixes with a qualified doctor before use.',
        ],
        sections: [
          {
            heading: 'Supporting Your Liver Every Day',
            paragraphs: [
              'The liver performs hundreds of essential metabolic tasks each day. Maintaining balanced nutrition, limiting heavily fried and sugary foods, staying physically active and avoiding alcohol excess are key lifestyle foundations.',
              'Because liver changes can occur quietly, physicians may include liver function tests or abdominal ultrasound as part of a routine preventive evaluation when appropriate.',
            ],
          },
        ],
        whenToSeekCare:
          'Seek medical evaluation for yellowing of the eyes or skin, persistent right-upper abdominal discomfort, dark urine, ongoing nausea or unexplained fatigue.',
      },
      mr: {
        title: 'यकृताच्या आरोग्याची काळजी',
        summary:
          'संतुलित आहार, सक्रिय दिनचर्या आणि सुरक्षित औषधोपचार सवयींमुळे यकृताचे कार्य निरोगी कसे राहते ते जाणून घ्या.',
        imageAlt: 'यकृत व बायोकेमिस्ट्री तपासणीसाठी स्वच्छ पॅथॉलॉजी प्रयोगशाळा',
        keyTakeaways: [
          'यकृत पचन, पोषण साठवण आणि चयापचय प्रक्रियेत महत्त्वाची भूमिका बजावते.',
          'तळलेले व अतिगोड अन्न कमी करणे आणि मद्यपान टाळणे यकृतासाठी उपयुक्त आहे.',
          'कोणतेही अनधिकृत सप्लिमेंट्स घेण्यापूर्वी डॉक्टरांचा सल्ला घ्या.',
        ],
        sections: [
          {
            heading: 'यकृताचे संरक्षण',
            paragraphs: [
              'संतुलित घरगुती आहार, नियमित चालणे आणि डॉक्टरांच्या सल्ल्याने वेळोवेळी तपासणी यकृताचे आरोग्य टिकवून ठेवण्यास मदत करते.',
            ],
          },
        ],
        whenToSeekCare:
          'डोळे किंवा त्वचा पिवळसर होणे, उजव्या बाजूला वरच्या पोटात दुखणे किंवा सतत मळमळ होत असल्यास डॉक्टरांशी संपर्क साधा.',
      },
      hi: {
        title: 'अपने लिवर के स्वास्थ्य की देखभाल',
        summary:
          'जानें कि संतुलित भोजन, सक्रिय दिनचर्या और सुरक्षित दवा आदतें लिवर के स्वस्थ कार्य को कैसे सहारा देती हैं।',
        imageAlt: 'लिवर फंक्शन और बायोकेमिस्ट्री जाँच के लिए स्वच्छ पैथोलॉजी प्रयोगशाला',
        keyTakeaways: [
          'लिवर पाचन, पोषक तत्व भंडारण और चयापचय प्रक्रियाओं में मुख्य भूमिका निभाता है।',
          'अधिक तले व मीठे भोजन को सीमित करना और शराब से दूरी लिवर के लिए लाभकारी है।',
          'किसी भी अपुष्ट सप्लीमेंट को लेने से पहले योग्य डॉक्टर से सलाह लें।',
        ],
        sections: [
          {
            heading: 'लिवर की दैनिक देखभाल',
            paragraphs: [
              'संतुलित घर का भोजन, नियमित शारीरिक गतिविधि और आवश्यकतानुसार चिकित्सकीय जाँच लिवर स्वास्थ्य को बनाए रखती हैं।',
            ],
          },
        ],
        whenToSeekCare:
          'आँखों या त्वचा में पीलापन, पेट के ऊपरी दाएँ हिस्से में दर्द, गहरे रंग का पेशाब या लगातार मतली होने पर डॉक्टर से मिलें।',
      },
    },
  },
  {
    id: 'balanced-approach-weight-management',
    slug: 'a-balanced-approach-to-weight-management',
    categoryId: 'weight-management',
    topicGroupIds: ['healthy-lifestyle', 'preventive-care'],
    tags: ['weight management', 'sustainable habits', 'nutrition', 'movement', 'sleep'],
    featuredImage: HEALTH_AWARENESS_ASSETS.weightBalancedLifestyle,
    imagePosition: 'center 22%',
    displayOrder: 11,
    readingTimeMinutes: 4,
    isFeatured: false,
    isRecommended: false,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'A Balanced Approach to Weight Management',
        summary:
          'Respectful, sustainable lifestyle habits—focused on nourishment, regular movement and sleep—rather than extreme or restrictive plans.',
        imageAlt: 'Healthy couple enjoying an active balanced lifestyle together in bright daylight',
        keyTakeaways: [
          'Healthy weight management centers on overall metabolic well-being, energy and sustainable routines.',
          'Avoid extreme crash diets; steady, balanced meals and daily activity are safer long-term.',
          'Medical factors such as thyroid status, sleep and medications can also influence weight.',
        ],
        sections: [
          {
            heading: 'Focus on Sustainable Health, Not Quick Fixes',
            paragraphs: [
              'Every person’s body and health context are different. Sustainable weight management prioritizes steady nourishment, regular enjoyable movement, stress management and adequate sleep over rigid rules.',
              'When weight feels difficult to manage despite steady routines, a physician can evaluate underlying metabolic, hormonal or lifestyle factors respectfully and safely.',
            ],
          },
        ],
        whenToSeekCare:
          'Consult a qualified physician for personalized guidance, or promptly if you experience sudden unintended weight loss or gain.',
      },
      mr: {
        title: 'वजन व्यवस्थापनाचा संतुलित दृष्टिकोन',
        summary:
          'अतिरेकी डाएटऐवजी शाश्वत पोषण, नियमित हालचाल आणि शांत झोप यांवर आधारित आरोग्यदायी सवयी.',
        imageAlt: 'निरोगी आणि सक्रिय जीवनशैलीचा आनंद घेणारे आनंदी जोडपे',
        keyTakeaways: [
          'आरोग्यदायी वजन व्यवस्थापन म्हणजे केवळ आकडे नव्हे तर संपूर्ण चयापचय स्वास्थ्य.',
          'कठोर क्रॅश डाएट टाळून संतुलित आहार आणि नियमित व्यायाम निवडा.',
          'थायरॉईड, झोप आणि औषधांचाही वजनावर परिणाम होऊ शकतो.',
        ],
        sections: [
          {
            heading: 'शाश्वत सवयींवर भर',
            paragraphs: [
              'प्रत्येकाची शरीररचना आणि आरोग्य गरजा वेगळ्या असतात. डॉक्टरांच्या मार्गदर्शनाने संतुलित आणि सुरक्षित दिनचर्या तयार करणे दीर्घकाळ उपयोगी ठरते.',
            ],
          },
        ],
        whenToSeekCare:
          'वैयक्तिक मार्गदर्शनासाठी किंवा अकारण अचानक वजन कमी किंवा जास्त होत असल्यास डॉक्टरांचा सल्ला घ्या.',
      },
      hi: {
        title: 'वजन प्रबंधन के प्रति संतुलित दृष्टिकोण',
        summary:
          'कठोर या अत्यधिक प्रतिबंधित योजनाओं के बजाय टिकाऊ पोषण, नियमित गतिविधि और अच्छी नींद पर आधारित स्वस्थ आदतें।',
        imageAlt: 'सक्रिय और संतुलित जीवनशैली का आनंद लेता स्वस्थ दंपत्ति',
        keyTakeaways: [
          'स्वस्थ वजन प्रबंधन का उद्देश्य समग्र ऊर्जा, चयापचय स्वास्थ्य और टिकाऊ दिनचर्या है।',
          'अत्यधिक सख्त क्रैश डाइट के बजाय संतुलित भोजन और नियमित गतिविधि अधिक सुरक्षित हैं।',
          'थायरॉइड, नींद और दवाएँ भी वजन को प्रभावित कर सकती हैं।',
        ],
        sections: [
          {
            heading: 'त्वरित उपायों के बजाय टिकाऊ सेहत',
            paragraphs: [
              'हर व्यक्ति की शारीरिक आवश्यकताएँ अलग होती हैं। संतुलित भोजन, नियमित चलना और पर्याप्त नींद दीर्घकालिक स्वास्थ्य को सहारा देते हैं।',
            ],
          },
        ],
        whenToSeekCare:
          'व्यक्तिगत मार्गदर्शन या बिना कारण अचानक वजन घटने-बढ़ने पर योग्य चिकित्सक से परामर्श लें।',
      },
    },
  },
  {
    id: 'role-of-restorative-sleep-everyday-health',
    slug: 'the-role-of-good-sleep-in-everyday-health',
    categoryId: 'healthy-lifestyle',
    topicGroupIds: ['healthy-lifestyle'],
    tags: ['sleep', 'rest', 'stress', 'mental wellbeing', 'routine'],
    featuredImage: HEALTH_AWARENESS_ASSETS.sleepLifestyleMorning,
    imagePosition: 'center 25%',
    displayOrder: 12,
    readingTimeMinutes: 4,
    isFeatured: false,
    isRecommended: true,
    status: 'draft',
    medicallyReviewed: false,
    isSamplePreview: true,
    translations: {
      en: {
        title: 'The Role of Good Sleep in Everyday Health',
        summary:
          'How consistent sleep schedules and calm evening routines support daily focus, mood, immunity and physical recovery.',
        imageAlt: 'Person stretching peacefully in bright morning sunlight beside a calm bedroom window',
        keyTakeaways: [
          'Restorative sleep supports daytime concentration, mood stability and metabolic balance.',
          'Keeping consistent sleep and wake times helps regulate your natural body clock.',
          'Discuss persistent snoring, daytime sleepiness or ongoing insomnia with a doctor.',
        ],
        sections: [
          {
            heading: 'Creating a Calmer Evening Routine',
            paragraphs: [
              'Quality sleep is just as essential to everyday health as nutrition and physical activity. Dimming bright screens before bedtime, keeping the sleeping environment quiet and comfortable, and avoiding heavy meals or caffeine late in the evening can make resting easier.',
            ],
          },
        ],
        whenToSeekCare:
          'Speak with a physician if difficulty sleeping lasts for several weeks, or if you experience loud snoring, gasping during sleep or persistent daytime exhaustion.',
      },
      mr: {
        title: 'दैनंदिन आरोग्यात चांगल्या झोपेचे महत्त्व',
        summary:
          'नियमित झोपेची वेळ आणि शांत रात्रीची दिनचर्या एकाग्रता, मनःस्थिती आणि शारीरिक तंदुरुस्तीसाठी कशी मदत करते.',
        imageAlt: 'सकाळच्या प्रकाशात शांतपणे स्ट्रेचिंग करणारी निरोगी व्यक्ती',
        keyTakeaways: [
          'शांत झोप एकाग्रता, रोगप्रतिकारक शक्ती आणि चयापचय समतोलासाठी आवश्यक आहे.',
          'झोपण्याची व उठण्याची वेळ नियमित ठेवल्यास शरीराचे नैसर्गिक चक्र सुरळीत राहते.',
          'सतत निद्रानाश किंवा दिवसा जास्त झोप येत असल्यास डॉक्टरांचा सल्ला घ्या.',
        ],
        sections: [
          {
            heading: 'रात्रीची शांत दिनचर्या',
            paragraphs: [
              'झोपण्यापूर्वी मोबाईल किंवा स्क्रीनचा वापर कमी करणे आणि खोली शांत ठेवणे चांगल्या झोपेसाठी उपयुक्त ठरते.',
            ],
          },
        ],
        whenToSeekCare:
          'अनेक आठवडे झोपेची समस्या राहिल्यास किंवा झोपेत जोरात घोरणे व श्वास अडकणे जाणवल्यास डॉक्टरांशी संपर्क साधा.',
      },
      hi: {
        title: 'दैनिक स्वास्थ्य में अच्छी नींद की भूमिका',
        summary:
          'नियमित सोने का समय और शांत शाम की दिनचर्या किस प्रकार एकाग्रता, मनोदशा और शारीरिक विश्राम को बेहतर बनाती है।',
        imageAlt: 'सुबह की धूप में खिड़की के पास शांति से स्ट्रेचिंग करती स्वस्थ व्यक्ति',
        keyTakeaways: [
          'अच्छी नींद दिनभर की एकाग्रता, रोग प्रतिरोधक क्षमता और संतुलित ऊर्जा के लिए आवश्यक है।',
          'सोने और जागने का समय नियमित रखने से शरीर की जैविक घड़ी संतुलित रहती है।',
          'लंबे समय से नींद न आने या दिन में अत्यधिक थकान रहने पर डॉक्टर से बात करें।',
        ],
        sections: [
          {
            heading: 'शाम की शांत दिनचर्या',
            paragraphs: [
              'सोने से पहले स्क्रीन का उपयोग कम करना, शांत वातावरण रखना और देर रात भारी भोजन या कैफीन से बचना बेहतर नींद में मदद करता है।',
            ],
          },
        ],
        whenToSeekCare:
          'यदि कई सप्ताह से नींद की कठिनाई है, या तेज़ खर्राटे और दिन में अत्यधिक नींद की समस्या है, तो डॉक्टर से परामर्श लें।',
      },
    },
  },
];

export const HEALTH_TOPIC_CARDS: HealthTopicCardItem[] = [
  {
    id: 'preventive-care',
    icon: 'shield',
    tintVariant: 'mint',
    titles: {
      en: 'Preventive Care',
      mr: 'प्रतिबंधात्मक काळजी',
      hi: 'निवारक देखभाल',
    },
    descriptions: {
      en: 'Understand routine health check-ups, early screening and long-term preventive steps.',
      mr: 'नियमित आरोग्य तपासणी, लवकर निदान आणि दीर्घकालीन प्रतिबंधात्मक उपायांची माहिती.',
      hi: 'नियमित स्वास्थ्य जाँच, प्रारंभिक स्क्रीनिंग और दीर्घकालिक रोकथाम को समझें।',
    },
  },
  {
    id: 'healthy-lifestyle',
    icon: 'lifestyle',
    tintVariant: 'teal',
    titles: {
      en: 'Healthy Lifestyle',
      mr: 'निरोगी जीवनशैली',
      hi: 'स्वस्थ जीवनशैली',
    },
    descriptions: {
      en: 'Everyday habits for nutrition, movement, restful sleep and sustainable well-being.',
      mr: 'पोषण, नियमित हालचाल, शांत झोप आणि दैनंदिन तंदुरुस्तीसाठी सोप्या सवयी.',
      hi: 'पोषण, नियमित गतिविधि, अच्छी नींद और दैनिक तंदुरुस्ती के लिए सरल आदतें।',
    },
  },
  {
    id: 'common-conditions',
    icon: 'medical-kit',
    tintVariant: 'sky',
    titles: {
      en: 'Common Health Conditions',
      mr: 'सामान्य आरोग्य समस्या',
      hi: 'सामान्य स्वास्थ्य स्थितियाँ',
    },
    descriptions: {
      en: 'Clear, accessible awareness on common health conditions and when to consult a doctor.',
      mr: 'सामान्य आजारांची सोपी माहिती आणि डॉक्टरांचा सल्ला केव्हा घ्यावा याचे मार्गदर्शन.',
      hi: 'सामान्य स्वास्थ्य स्थितियों की सरल जानकारी और डॉक्टर से कब मिलें।',
    },
  },
  {
    id: 'patient-education',
    icon: 'book',
    tintVariant: 'warm',
    targetRoute: '/patient-information',
    titles: {
      en: 'Patient Education',
      mr: 'रुग्ण शिक्षण',
      hi: 'रोगी शिक्षा',
    },
    descriptions: {
      en: 'Practical visit guides, investigation preparation checklists and helpful patient resources.',
      mr: 'भेट नियोजन, तपासणीपूर्व तयारी आणि रुग्णांसाठी उपयुक्त मार्गदर्शन.',
      hi: 'विज़िट गाइड, जाँच की तैयारी और रोगियों के लिए उपयोगी संसाधन।',
    },
  },
];

export const PREVENTIVE_SCREENING_AREAS: PreventiveScreeningFocusItem[] = [
  {
    id: 'heart-health',
    icon: 'heart',
    labels: { en: 'Heart Health', mr: 'हृदयाचे आरोग्य', hi: 'हृदय स्वास्थ्य' },
  },
  {
    id: 'diabetes-assessment',
    icon: 'diabetes',
    labels: { en: 'Diabetes Assessment', mr: 'मधुमेह तपासणी', hi: 'मधुमेह मूल्यांकन' },
  },
  {
    id: 'liver-kidney',
    icon: 'liver-kidney',
    labels: {
      en: 'Liver & Kidney Health',
      mr: 'यकृत व किडनी आरोग्य',
      hi: 'लिवर और किडनी स्वास्थ्य',
    },
  },
  {
    id: 'lung-function',
    icon: 'lungs',
    labels: { en: 'Lung Function', mr: 'फुफ्फुस कार्यक्षमता', hi: 'फेफड़ों की कार्यक्षमता' },
  },
  {
    id: 'routine-checkups',
    icon: 'checkup',
    labels: {
      en: 'Routine Health Check-ups',
      mr: 'नियमित आरोग्य तपासणी',
      hi: 'नियमित स्वास्थ्य जाँच',
    },
  },
];

export const EVERYDAY_HEALTH_TIPS: EverydayHealthTipItem[] = [
  {
    id: 'stay-hydrated',
    icon: 'hydrate',
    targetCategoryId: 'kidney-health',
    targetArticleSlug: 'supporting-kidney-health-through-daily-care',
    labels: { en: 'Stay Hydrated', mr: 'पुरेसे पाणी प्या', hi: 'पर्याप्त पानी पिएँ' },
  },
  {
    id: 'balanced-diet',
    icon: 'diet',
    targetCategoryId: 'healthy-nutrition',
    targetArticleSlug: 'a-balanced-diet-for-better-health',
    labels: { en: 'Eat a Balanced Diet', mr: 'संतुलित आहार घ्या', hi: 'संतुलित आहार लें' },
  },
  {
    id: 'physically-active',
    icon: 'active',
    targetCategoryId: 'healthy-lifestyle',
    targetArticleSlug: 'healthy-habits-for-everyday-wellbeing',
    labels: { en: 'Stay Physically Active', mr: 'शारीरिकदृष्ट्या सक्रिय राहा', hi: 'शारीरिक रूप से सक्रिय रहें' },
  },
  {
    id: 'adequate-sleep',
    icon: 'sleep',
    targetCategoryId: 'healthy-lifestyle',
    targetArticleSlug: 'the-role-of-good-sleep-in-everyday-health',
    labels: { en: 'Get Adequate Sleep', mr: 'पुरेशी झोप घ्या', hi: 'पर्याप्त नींद लें' },
  },
  {
    id: 'manage-stress',
    icon: 'stress',
    targetCategoryId: 'hypertension',
    targetArticleSlug: 'understanding-blood-pressure-and-heart-health',
    labels: { en: 'Manage Everyday Stress', mr: 'दैनंदिन ताण नियंत्रित करा', hi: 'दैनिक तनाव प्रबंधित करें' },
  },
  {
    id: 'vaccination-guidance',
    icon: 'vaccination',
    targetCategoryId: 'regular-checkups',
    targetArticleSlug: 'why-regular-health-checkups-matter',
    labels: {
      en: 'Follow Recommended Vaccination Guidance',
      mr: 'शिफारस केलेले लसीकरण मार्गदर्शन पाळा',
      hi: 'अनुशंसित टीकाकरण मार्गदर्शन अपनाएँ',
    },
  },
];

export const HEALTH_AWARENESS_COPY_BY_LANG: Record<SiteLanguage, HealthAwarenessLocaleCopy> = {
  en: {
    breadcrumb: {
      home: 'Home',
      patientGuide: 'Patient Guide',
      current: 'Health Awareness',
    },
    hero: {
      eyebrow: 'HEALTH AWARENESS',
      headingNavy: 'Health Knowledge',
      headingLine2Navy: 'for a ',
      headingGreen: 'Healthier Life.',
      description:
        'Simple, reliable and practical health information to help you understand common health conditions, explore preventive healthcare and make informed decisions.',
      imageAlt:
        'Medical stethoscope beside a red heart model with an ECG heartbeat line and natural healthcare icon blocks on a clean clinical desk',
    },
    categories: {
      regionLabel: 'Health awareness article categories',
      scrollLeft: 'Scroll categories left',
      scrollRight: 'Scroll categories right',
    },
    featured: {
      sectionLabel: 'Featured health articles',
      readArticle: 'Read Article',
      prevSlide: 'Previous featured article',
      nextSlide: 'Next featured article',
      goToSlide: 'Go to featured article',
      minReadSuffix: 'min read',
      previewLabel: 'Educational Preview',
    },
    sidebar: {
      searchHeading: 'Search Articles',
      searchPlaceholder: 'Search health topics, articles...',
      searchLabel: 'Search health awareness articles',
      clearSearch: 'Clear search query',
      recommendedHeading: 'Recommended Articles',
      recommendedSubtitle: 'Curated introductory reads',
    },
    latest: {
      heading: 'Latest Health Articles',
      sortLabel: 'Sort by:',
      sortOptions: {
        latest: 'Latest',
        oldest: 'Oldest',
        'title-asc': 'Title A–Z',
      },
      showingSummary: 'Showing {shown} of {total} articles',
      loadMore: 'Load More Articles',
      emptyTitle: 'Articles on this topic will be available soon.',
      emptyDescription:
        'Try selecting another health category or clearing your search filter to explore available educational topics.',
      resetFilters: 'Show All Articles',
      readArticleLabel: 'Read article',
    },
    topics: {
      heading: 'Health Awareness Topics',
      subtitle: 'Explore important health topics, preventive care guidance and everyday wellness resources.',
      viewAllTopics: 'View All Topics',
      exploreCta: 'Explore',
    },
    preventive: {
      heading: 'Preventive Health & Screening',
      description:
        'Periodic preventive health evaluations can help you stay aware of your overall health markers and discuss timely care with a physician.',
      ctaLabel: 'Explore Health Packages',
      imageAlt: 'Medical check-up checklist on a clipboard with a stainless-steel stethoscope on a clean clinical desk',
    },
    tips: {
      heading: 'Everyday Health Tips',
      subtitle: 'Simple, practical everyday reminders to support long-term well-being for you and your family.',
    },
    updatesCta: {
      heading: 'Get Health Updates',
      descriptionConfigured:
        'Receive new health awareness articles, preventive care guides and clinic updates directly in your inbox.',
      descriptionFallback:
        'Explore our growing library of clear, patient-friendly health awareness guides and preventive care topics.',
      emailPlaceholder: 'Enter your email address',
      subscribeLabel: 'Subscribe',
      exploreArticlesLabel: 'Explore More Health Articles',
      emailInvalidMessage: 'Please enter a valid email address.',
      submittingLabel: 'Subscribing...',
      submitErrorMessage: 'Unable to subscribe right now. Please try again later.',
      submitSuccessMessage: 'Thank you. Your subscription request has been recorded.',
    },
    detail: {
      backToAwareness: 'Back to Health Awareness',
      previewBannerTitle: 'Educational Preview Content',
      previewBannerBody:
        'This sample health awareness article is prepared for development preview and will undergo clinical review before final publication.',
      readingTimeLabel: 'min read',
      keyTakeawaysHeading: 'Key Takeaways',
      whenToSeekCareHeading: 'When to Consult a Doctor',
      authorLabel: 'Author',
      reviewerLabel: 'Medically Reviewed By',
      publishedLabel: 'Published',
      updatedLabel: 'Last Updated',
      relatedHeading: 'Related Health Articles',
      relatedSubtitle: 'Continue reading on related preventive and everyday health topics.',
      disclaimerTitle: 'Medical Disclaimer',
      disclaimerText:
        'The information provided on this page is for general health awareness and educational purposes only. It is not intended as medical advice, diagnosis or treatment. Always consult a qualified doctor regarding any medical condition or health concern.',
      bookConsultationCta: 'Book a Consultation',
      explorePackagesCta: 'Explore Health Packages',
    },
  },
  mr: {
    breadcrumb: {
      home: 'मुख्यपृष्ठ',
      patientGuide: 'रुग्ण मार्गदर्शन',
      current: 'आरोग्य जनजागृती',
    },
    hero: {
      eyebrow: 'आरोग्य जनजागृती',
      headingNavy: 'निरोगी जीवनासाठी',
      headingGreen: 'आरोग्याचे ज्ञान.',
      description:
        'सामान्य आरोग्य समस्या समजून घेण्यासाठी, प्रतिबंधात्मक काळजी जाणून घेण्यासाठी आणि योग्य निर्णय घेण्यासाठी सोपी, विश्वासार्ह व उपयुक्त आरोग्य माहिती.',
      imageAlt: 'स्वच्छ वैद्यकीय टेबलावर स्टेथोस्कोप, लाल हृदयाचे मॉडेल आणि आरोग्य चिन्हे',
    },
    categories: {
      regionLabel: 'आरोग्य जनजागृती लेख श्रेणी',
      scrollLeft: 'डावीकडे स्क्रोल करा',
      scrollRight: 'उजवीकडे स्क्रोल करा',
    },
    featured: {
      sectionLabel: 'प्रमुख आरोग्य लेख',
      readArticle: 'लेख वाचा',
      prevSlide: 'मागील प्रमुख लेख',
      nextSlide: 'पुढील प्रमुख लेख',
      goToSlide: 'प्रमुख लेखावर जा',
      minReadSuffix: 'मिनिटे वाचन',
      previewLabel: 'शैक्षणिक पूर्वावलोकन',
    },
    sidebar: {
      searchHeading: 'लेख शोधा',
      searchPlaceholder: 'आरोग्य विषय, लेख शोधा...',
      searchLabel: 'आरोग्य लेख शोधा',
      clearSearch: 'शोध साफ करा',
      recommendedHeading: 'शिफारस केलेले लेख',
      recommendedSubtitle: 'निवडक उपयुक्त लेख',
    },
    latest: {
      heading: 'नवीनतम आरोग्य लेख',
      sortLabel: 'क्रमवारी:',
      sortOptions: {
        latest: 'नवीनतम',
        oldest: 'जुने',
        'title-asc': 'शीर्षक अ–ज्ञ',
      },
      showingSummary: '{total} पैकी {shown} लेख दाखवत आहे',
      loadMore: 'अधिक लेख पहा',
      emptyTitle: 'या विषयावरील लेख लवकरच उपलब्ध होतील.',
      emptyDescription: 'उपलब्ध लेख पाहण्यासाठी दुसरी श्रेणी निवडा किंवा शोध साफ करा.',
      resetFilters: 'सर्व लेख पहा',
      readArticleLabel: 'लेख वाचा',
    },
    topics: {
      heading: 'आरोग्य जनजागृती विषय',
      subtitle: 'महत्त्वाचे आरोग्य विषय, प्रतिबंधात्मक काळजी आणि दैनंदिन आरोग्याचे मार्गदर्शन पहा.',
      viewAllTopics: 'सर्व विषय पहा',
      exploreCta: 'अधिक पहा',
    },
    preventive: {
      heading: 'प्रतिबंधात्मक आरोग्य व तपासणी',
      description:
        'नियमित प्रतिबंधात्मक आरोग्य तपासण्यांमुळे आरोग्याची स्थिती समजते आणि वेळेवर वैद्यकीय सल्ला घेणे सोपे होते.',
      ctaLabel: 'आरोग्य पॅकेजेस पहा',
      imageAlt: 'आरोग्य तपासणी चेकलिस्ट आणि स्टेथोस्कोप',
    },
    tips: {
      heading: 'दैनंदिन आरोग्य टिप्स',
      subtitle: 'तुमच्या आणि कुटुंबाच्या दीर्घकालीन आरोग्यासाठी सोप्या व उपयुक्त दैनंदिन सवयी.',
    },
    updatesCta: {
      heading: 'आरोग्य माहिती मिळवा',
      descriptionConfigured: 'नवीन आरोग्य लेख आणि प्रतिबंधात्मक मार्गदर्शन थेट तुमच्या इनबॉक्समध्ये मिळवा.',
      descriptionFallback: 'सोपे, रुग्णांसाठी उपयुक्त आरोग्य जनजागृती लेख आणि प्रतिबंधात्मक विषय वाचा.',
      emailPlaceholder: 'तुमचा ईमेल पत्ता टाका',
      subscribeLabel: 'सदस्यता घ्या',
      exploreArticlesLabel: 'अधिक आरोग्य लेख पहा',
      emailInvalidMessage: 'कृपया वैध ईमेल पत्ता प्रविष्ट करा.',
      submittingLabel: 'पाठवत आहे...',
      submitErrorMessage: 'सध्या नोंदणी होऊ शकली नाही. कृपया नंतर पुन्हा प्रयत्न करा.',
      submitSuccessMessage: 'धन्यवाद. तुमची विनंती नोंदवली गेली आहे.',
    },
    detail: {
      backToAwareness: 'आरोग्य जनजागृतीकडे परत जा',
      previewBannerTitle: 'शैक्षणिक पूर्वावलोकन मजकूर',
      previewBannerBody:
        'हा नमुना आरोग्य लेख विकासाच्या पूर्वावलोकनासाठी असून अंतिम प्रकाशनापूर्वी वैद्यकीय पुनरावलोकनाखाली आहे.',
      readingTimeLabel: 'मिनिटे वाचन',
      keyTakeawaysHeading: 'महत्त्वाचे मुद्दे',
      whenToSeekCareHeading: 'डॉक्टरांचा सल्ला केव्हा घ्यावा',
      authorLabel: 'लेखक',
      reviewerLabel: 'वैद्यकीय पुनरावलोकन',
      publishedLabel: 'प्रकाशन दिनांक',
      updatedLabel: 'अद्ययावत दिनांक',
      relatedHeading: 'संबंधित आरोग्य लेख',
      relatedSubtitle: 'प्रतिबंधात्मक आणि दैनंदिन आरोग्यावरील इतर लेख वाचा.',
      disclaimerTitle: 'वैद्यकीय अस्वीकरण',
      disclaimerText:
        'या पृष्ठावर दिलेली माहिती केवळ सामान्य आरोग्य जनजागृती आणि शैक्षणिक उद्देशासाठी आहे. ही वैद्यकीय सल्ला, निदान किंवा उपचाराचा पर्याय नाही. कोणत्याही आरोग्य समस्येसाठी नेहमी पात्र डॉक्टरांचा सल्ला घ्या.',
      bookConsultationCta: 'अपॉइंटमेंट बुक करा',
      explorePackagesCta: 'आरोग्य पॅकेजेस पहा',
    },
  },
  hi: {
    breadcrumb: {
      home: 'होम',
      patientGuide: 'रोगी मार्गदर्शन',
      current: 'स्वास्थ्य जागरूकता',
    },
    hero: {
      eyebrow: 'स्वास्थ्य जागरूकता',
      headingNavy: 'स्वस्थ जीवन के लिए',
      headingGreen: 'स्वास्थ्य का ज्ञान।',
      description:
        'सामान्य स्वास्थ्य स्थितियों को समझने, निवारक स्वास्थ्य देखभाल जानने और सही निर्णय लेने में मदद करने वाली सरल, विश्वसनीय और उपयोगी स्वास्थ्य जानकारी।',
      imageAlt: 'स्वच्छ क्लिनिक डेस्क पर स्टेथोस्कोप, लाल हृदय मॉडल और स्वास्थ्य चिह्न',
    },
    categories: {
      regionLabel: 'स्वास्थ्य जागरूकता लेख श्रेणियाँ',
      scrollLeft: 'बाईं ओर स्क्रॉल करें',
      scrollRight: 'दाईं ओर स्क्रॉल करें',
    },
    featured: {
      sectionLabel: 'प्रमुख स्वास्थ्य लेख',
      readArticle: 'लेख पढ़ें',
      prevSlide: 'पिछला प्रमुख लेख',
      nextSlide: 'अगला प्रमुख लेख',
      goToSlide: 'प्रमुख लेख पर जाएँ',
      minReadSuffix: 'मिनट पठन',
      previewLabel: 'शैक्षणिक पूर्वावलोकन',
    },
    sidebar: {
      searchHeading: 'लेख खोजें',
      searchPlaceholder: 'स्वास्थ्य विषय, लेख खोजें...',
      searchLabel: 'स्वास्थ्य लेख खोजें',
      clearSearch: 'खोज साफ़ करें',
      recommendedHeading: 'अनुशंसित लेख',
      recommendedSubtitle: 'चुनिंदा परिचयात्मक लेख',
    },
    latest: {
      heading: 'नवीनतम स्वास्थ्य लेख',
      sortLabel: 'क्रमबद्ध करें:',
      sortOptions: {
        latest: 'नवीनतम',
        oldest: 'पुराने',
        'title-asc': 'शीर्षक A–Z',
      },
      showingSummary: '{total} में से {shown} लेख दिखाए जा रहे हैं',
      loadMore: 'और लेख देखें',
      emptyTitle: 'इस विषय पर लेख जल्द ही उपलब्ध होंगे।',
      emptyDescription: 'उपलब्ध लेख देखने के लिए दूसरी श्रेणी चुनें या खोज फ़िल्टर साफ़ करें।',
      resetFilters: 'सभी लेख दिखाएँ',
      readArticleLabel: 'लेख पढ़ें',
    },
    topics: {
      heading: 'स्वास्थ्य जागरूकता विषय',
      subtitle: 'महत्वपूर्ण स्वास्थ्य विषय, निवारक देखभाल मार्गदर्शन और दैनिक कल्याण संसाधन देखें।',
      viewAllTopics: 'सभी विषय देखें',
      exploreCta: 'देखें',
    },
    preventive: {
      heading: 'निवारक स्वास्थ्य और स्क्रीनिंग',
      description:
        'समय-समय पर निवारक स्वास्थ्य जाँच आपको अपने स्वास्थ्य संकेतकों के प्रति जागरूक रहने और डॉक्टर से समय पर सलाह लेने में मदद करती है।',
      ctaLabel: 'हेल्थ पैकेजेस देखें',
      imageAlt: 'क्लिपबोर्ड पर स्वास्थ्य जाँच चेकलिस्ट और स्टेथोस्कोप',
    },
    tips: {
      heading: 'दैनिक स्वास्थ्य सुझाव',
      subtitle: 'आपके और आपके परिवार के दीर्घकालिक स्वास्थ्य के लिए सरल और व्यावहारिक दैनिक आदतें।',
    },
    updatesCta: {
      heading: 'स्वास्थ्य अपडेट प्राप्त करें',
      descriptionConfigured: 'नवीनतम स्वास्थ्य लेख और निवारक देखभाल जानकारी सीधे अपने इनबॉक्स में प्राप्त करें।',
      descriptionFallback: 'रोगी-अनुकूल स्वास्थ्य जागरूकता लेखों और निवारक देखभाल विषयों का संग्रह देखें।',
      emailPlaceholder: 'अपना ईमेल पता दर्ज करें',
      subscribeLabel: 'सदस्यता लें',
      exploreArticlesLabel: 'और स्वास्थ्य लेख देखें',
      emailInvalidMessage: 'कृपया एक मान्य ईमेल पता दर्ज करें।',
      submittingLabel: 'भेजा जा रहा है...',
      submitErrorMessage: 'अभी सदस्यता दर्ज नहीं हो सकी। कृपया बाद में प्रयास करें।',
      submitSuccessMessage: 'धन्यवाद। आपका अनुरोध दर्ज कर लिया गया है।',
    },
    detail: {
      backToAwareness: 'स्वास्थ्य जागरूकता पर वापस जाएँ',
      previewBannerTitle: 'शैक्षणिक पूर्वावलोकन सामग्री',
      previewBannerBody:
        'यह नमूना स्वास्थ्य जागरूकता लेख विकास पूर्वावलोकन के लिए तैयार किया गया है और अंतिम प्रकाशन से पहले चिकित्सकीय समीक्षा से गुज़रेगा।',
      readingTimeLabel: 'मिनट पठन',
      keyTakeawaysHeading: 'मुख्य बातें',
      whenToSeekCareHeading: 'डॉक्टर से कब परामर्श लें',
      authorLabel: 'लेखक',
      reviewerLabel: 'चिकित्सकीय समीक्षा',
      publishedLabel: 'प्रकाशन तिथि',
      updatedLabel: 'अंतिम अपडेट',
      relatedHeading: 'संबंधित स्वास्थ्य लेख',
      relatedSubtitle: 'निवारक और दैनिक स्वास्थ्य से जुड़े अन्य लेख पढ़ें।',
      disclaimerTitle: 'चिकित्सा अस्वीकरण',
      disclaimerText:
        'इस पृष्ठ पर दी गई जानकारी केवल सामान्य स्वास्थ्य जागरूकता और शैक्षणिक उद्देश्य के लिए है। यह चिकित्सकीय सलाह, निदान या उपचार का विकल्प नहीं है। किसी भी स्वास्थ्य समस्या के लिए हमेशा योग्य डॉक्टर से परामर्श लें।',
      bookConsultationCta: 'परामर्श बुक करें',
      explorePackagesCta: 'हेल्थ पैकेजेस देखें',
    },
  },
};

export const HEALTH_AWARENESS_MOTION = {
  duration: {
    heading: 0.9,
    paragraph: 0.65,
    image: 1.05,
    card: 0.72,
    hover: 0.24,
  },
  stagger: {
    headingLines: 0.1,
    cards: 0.1,
    categories: 0.04,
  },
  easing: {
    heading: 'power4.out',
    standard: 'power3.out',
    image: 'power2.out',
  },
} as const;
