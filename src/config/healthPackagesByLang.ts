import type { SiteLanguage } from '../context/LanguageContext';
import {
  HEALTH_PACKAGES_PAGE_CONTENT,
  PACKAGE_DETAILS_MODAL_COPY,
  type AudienceCategoryItem,
  type BenefitStripItem,
  type CheckupJourneyStep,
  type DiagnosticSupportAvailability,
  type DiagnosticSupportItem,
  type HealthPackageImageId,
  type OfficialHealthPackage,
  type WhyChoosePackageItem,
} from './healthPackagesData';

export type PackageDetailTabId =
  | 'overview'
  | 'focus-areas'
  | 'investigations'
  | 'preparation'
  | 'faqs';

export interface PackageModalUiCopy {
  investigationsEmptyStandardNotice: string;
  preparationVariesNote: string;
  enquiryHeading: string;
  enquiryDescription: string;
  enquiryButtonFallback: string;
  enquiryRequestNote: string;
  toBeAnnounced: string;
  closeAriaLabel: string;
  packageHighlightsHeading: string;
  packageInfoHeading: string;
  tablistAriaLabel: string;
  tabs: Record<PackageDetailTabId, string>;
  infoLabels: {
    price: string;
    investigations: string;
    availability: string;
    preparation: string;
    appointment: string;
  };
  overviewHeading: string;
  keyObjectivesHeading: string;
  whoMayConsiderHeading: string;
  focusAreasHeading: string;
  focusAreasSubtitle: (title: string) => string;
  includedInvestigationsHeading: string;
  includedInvestigationsSubtitle: (title: string) => string;
  preparationPrefix: string;
  approvedInvestigationsNote: string;
  preparationHeading: string;
  beforeYourVisitHeading: string;
  faqsHeading: string;
  faqsSubtitle: (title: string) => string;
  investigationSingular: string;
  investigationPlural: string;
}

export interface HealthPackagesUiLabels {
  breadcrumbAriaLabel: string;
  benefitsStripAriaLabel: string;
  stepPrefix: string;
  viewDetailsAria: (title: string) => string;
  enquireNowAria: (title: string) => string;
  availabilityLabels: Record<DiagnosticSupportAvailability, string>;
}

export interface HealthPackagesLocaleContent {
  breadcrumb: {
    homeLabel: string;
    currentLabel: string;
  };
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    imageKey: HealthPackageImageId;
    imageAlt: string;
  };
  benefitsStrip: BenefitStripItem[];
  packagesSection: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    announcementNotice: string;
    viewDetailsLabel: string;
    ctaLabel: string;
    packages: OfficialHealthPackage[];
  };
  journeySection: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    footnote: string;
    steps: CheckupJourneyStep[];
  };
  diagnosticSupportSection: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    scopeNote: string;
    ctaLabel: string;
    services: DiagnosticSupportItem[];
  };
  preparationSection: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    leftCard: {
      title: string;
      points: string[];
    };
    rightCard: {
      title: string;
      points: string[];
    };
  };
  whoShouldExploreSection: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    disclaimer: string;
    categories: AudienceCategoryItem[];
  };
  whyChooseSection: {
    headingPrefix: string;
    headingHighlight: string;
    benefits: WhyChoosePackageItem[];
  };
  ctaSection: {
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
}

export const HEALTH_PACKAGES_UI_LABELS_BY_LANG: Record<SiteLanguage, HealthPackagesUiLabels> = {
  en: {
    breadcrumbAriaLabel: 'Breadcrumb',
    benefitsStripAriaLabel: 'Key Health Check-up Benefits',
    stepPrefix: 'STEP',
    viewDetailsAria: (title) => `View Details for ${title}`,
    enquireNowAria: (title) => `Enquire Now for ${title}`,
    availabilityLabels: {
      operational: 'Available at Centre',
      planned: 'Planned · Subject to availability',
    },
  },
  mr: {
    breadcrumbAriaLabel: 'ब्रेडक्रंब',
    benefitsStripAriaLabel: 'आरोग्य तपासणीचे मुख्य फायदे',
    stepPrefix: 'टप्पा',
    viewDetailsAria: (title) => `${title} चा तपशील पहा`,
    enquireNowAria: (title) => `${title} साठी चौकशी करा`,
    availabilityLabels: {
      operational: 'केंद्रात उपलब्ध',
      planned: 'नियोजित · उपलब्धतेनुसार',
    },
  },
  hi: {
    breadcrumbAriaLabel: 'ब्रेडक्रंब',
    benefitsStripAriaLabel: 'स्वास्थ्य जांच के प्रमुख लाभ',
    stepPrefix: 'चरण',
    viewDetailsAria: (title) => `${title} का विवरण देखें`,
    enquireNowAria: (title) => `${title} के लिए पूछताछ करें`,
    availabilityLabels: {
      operational: 'केंद्र में उपलब्ध',
      planned: 'नियोजित · उपलब्धता के अधीन',
    },
  },
};

export const PACKAGE_DETAILS_MODAL_COPY_BY_LANG: Record<SiteLanguage, PackageModalUiCopy> = {
  en: {
    ...PACKAGE_DETAILS_MODAL_COPY,
    closeAriaLabel: 'Close package details',
    packageHighlightsHeading: 'Package Highlights',
    packageInfoHeading: 'Package Information',
    tablistAriaLabel: 'Package detail sections',
    tabs: {
      overview: 'Overview',
      'focus-areas': 'Health Focus Areas',
      investigations: 'Included Investigations',
      preparation: 'Preparation',
      faqs: 'FAQs',
    },
    infoLabels: {
      price: 'Package Price',
      investigations: 'Included Investigations',
      availability: 'Package Availability',
      preparation: 'Preparation Requirements',
      appointment: 'Appointment Information',
    },
    overviewHeading: 'Package Overview',
    keyObjectivesHeading: 'Key Objectives',
    whoMayConsiderHeading: 'Who May Consider This Package?',
    focusAreasHeading: 'Health Focus Areas',
    focusAreasSubtitle: (title) =>
      `Key preventive health areas emphasized within the ${title} category.`,
    includedInvestigationsHeading: 'Included Investigations',
    includedInvestigationsSubtitle: (title) =>
      `Confirmed investigation categories and test details for ${title}.`,
    preparationPrefix: 'Preparation: ',
    approvedInvestigationsNote:
      'Only clinic-approved investigations will be published once finalized.',
    preparationHeading: 'Preparation Guidelines',
    beforeYourVisitHeading: 'Before Your Visit',
    faqsHeading: 'Frequently Asked Questions',
    faqsSubtitle: (title) => `Common questions about ${title} at Upchar PLUS.`,
    investigationSingular: 'investigation',
    investigationPlural: 'investigations',
  },
  mr: {
    investigationsEmptyStandardNotice:
      'तपासणीचे तपशील अंतिम केले जात आहेत. पॅकेजच्या अद्ययावत माहितीसाठी कृपया आमच्या टीमशी संपर्क साधा.',
    preparationVariesNote:
      'अंतिम पॅकेजमध्ये समाविष्ट असलेल्या वैयक्तिक तपासण्यांनुसार पूर्वतयारीच्या आवश्यकता बदलतात. कृपया आमच्या स्वागत कक्षाशी खात्री केल्याशिवाय सामान्य पूर्वतयारीचे नियम पाळू नका.',
    enquiryHeading: 'या पॅकेजमध्ये स्वारस्य आहे का?',
    enquiryDescription:
      'पॅकेजचे तपशील, उपलब्धता आणि अपॉइंटमेंट सहाय्याबद्दल अधिक जाणून घेण्यासाठी आमच्या टीमशी संपर्क साधा.',
    enquiryButtonFallback: 'या पॅकेजबद्दल चौकशी करा',
    enquiryRequestNote:
      'बुकिंग फॉर्म सबमिट केल्याने अपॉइंटमेंटची विनंती पाठवली जाते (निश्चित अपॉइंटमेंट नाही). उपलब्धता आणि पुढील टप्प्यांची पुष्टी करण्यासाठी आमची स्वागत कक्ष टीम तुमच्याशी संपर्क साधेल.',
    toBeAnnounced: 'लवकरच जाहीर केले जाईल',
    closeAriaLabel: 'पॅकेज तपशील बंद करा',
    packageHighlightsHeading: 'पॅकेजची वैशिष्ट्ये',
    packageInfoHeading: 'पॅकेज माहिती',
    tablistAriaLabel: 'पॅकेज तपशील विभाग',
    tabs: {
      overview: 'सारांश',
      'focus-areas': 'आरोग्य लक्ष केंद्रित क्षेत्रे',
      investigations: 'समाविष्ट तपासण्या',
      preparation: 'पूर्वतयारी',
      faqs: 'नेहमीचे प्रश्न',
    },
    infoLabels: {
      price: 'पॅकेज शुल्क',
      investigations: 'समाविष्ट तपासण्या',
      availability: 'पॅकेज उपलब्धता',
      preparation: 'पूर्वतयारीच्या आवश्यकता',
      appointment: 'अपॉइंटमेंट माहिती',
    },
    overviewHeading: 'पॅकेज सारांश',
    keyObjectivesHeading: 'मुख्य उद्दिष्टे',
    whoMayConsiderHeading: 'हे पॅकेज कोणी विचारात घ्यावे?',
    focusAreasHeading: 'आरोग्य लक्ष केंद्रित क्षेत्रे',
    focusAreasSubtitle: (title) =>
      `${title} श्रेणीमध्ये भर दिलेली प्रमुख प्रतिबंधात्मक आरोग्य क्षेत्रे.`,
    includedInvestigationsHeading: 'समाविष्ट तपासण्या',
    includedInvestigationsSubtitle: (title) =>
      `${title} साठी निश्चित केलेल्या तपासणी श्रेण्या आणि चाचण्यांचे तपशील.`,
    preparationPrefix: 'पूर्वतयारी: ',
    approvedInvestigationsNote:
      'अंतिम झाल्यावर केवळ क्लिनिक-मान्यताप्राप्त तपासण्याच प्रकाशित केल्या जातील.',
    preparationHeading: 'पूर्वतयारी मार्गदर्शक तत्त्वे',
    beforeYourVisitHeading: 'तुमच्या भेटीपूर्वी',
    faqsHeading: 'नेहमी विचारले जाणारे प्रश्न',
    faqsSubtitle: (title) => `उपचार PLUS येथे ${title} बद्दल नेहमी विचारले जाणारे प्रश्न.`,
    investigationSingular: 'तपासणी',
    investigationPlural: 'तपासण्या',
  },
  hi: {
    investigationsEmptyStandardNotice:
      'जांच का विवरण अंतिम किया जा रहा है. नवीनतम पैकेज जानकारी के लिए कृपया हमारी टीम से संपर्क करें.',
    preparationVariesNote:
      'अंतिम पैकेज में शामिल व्यक्तिगत जांच के अनुसार तैयारी की आवश्यकताएं बदलती हैं. कृपया हमारी रिसेप्शन टीम से पुष्टि किए बिना सामान्य तैयारी नियमों का पालन न करें.',
    enquiryHeading: 'क्या आप इस पैकेज में रुचि रखते हैं?',
    enquiryDescription:
      'पैकेज विवरण, उपलब्धता और अपॉइंटमेंट सहायता के बारे में अधिक जानने के लिए हमारी टीम से संपर्क करें.',
    enquiryButtonFallback: 'इस पैकेज के बारे में पूछताछ करें',
    enquiryRequestNote:
      'बुकिंग फॉर्म जमा करने से अपॉइंटमेंट अनुरोध भेजा जाता है (पक्की अपॉइंटमेंट नहीं). उपलब्धता और अगले चरणों की पुष्टि के लिए हमारी रिसेप्शन टीम आपसे संपर्क करेगी.',
    toBeAnnounced: 'जल्द घोषित किया जाएगा',
    closeAriaLabel: 'पैकेज विवरण बंद करें',
    packageHighlightsHeading: 'पैकेज की मुख्य बातें',
    packageInfoHeading: 'पैकेज जानकारी',
    tablistAriaLabel: 'पैकेज विवरण अनुभाग',
    tabs: {
      overview: 'सारांश',
      'focus-areas': 'स्वास्थ्य फोकस क्षेत्र',
      investigations: 'शामिल जांच',
      preparation: 'तैयारी',
      faqs: 'सामान्य प्रश्न',
    },
    infoLabels: {
      price: 'पैकेज मूल्य',
      investigations: 'शामिल जांच',
      availability: 'पैकेज उपलब्धता',
      preparation: 'तैयारी की आवश्यकताएं',
      appointment: 'अपॉइंटमेंट जानकारी',
    },
    overviewHeading: 'पैकेज सारांश',
    keyObjectivesHeading: 'मुख्य उद्देश्य',
    whoMayConsiderHeading: 'इस पैकेज पर कौन विचार कर सकता है?',
    focusAreasHeading: 'स्वास्थ्य फोकस क्षेत्र',
    focusAreasSubtitle: (title) => `${title} श्रेणी में प्रमुख निवारक स्वास्थ्य क्षेत्र.`,
    includedInvestigationsHeading: 'शामिल जांच',
    includedInvestigationsSubtitle: (title) =>
      `${title} के लिए पुष्टि की गई जांच श्रेणियां और परीक्षण विवरण.`,
    preparationPrefix: 'तैयारी: ',
    approvedInvestigationsNote: 'अंतिम होने के बाद केवल क्लिनिक-अनुमोदित जांच ही प्रकाशित की जाएंगी.',
    preparationHeading: 'तैयारी दिशानिर्देश',
    beforeYourVisitHeading: 'आपकी विज़िट से पहले',
    faqsHeading: 'अक्सर पूछे जाने वाले प्रश्न',
    faqsSubtitle: (title) => `उपचार PLUS में ${title} के बारे में सामान्य प्रश्न.`,
    investigationSingular: 'जांच',
    investigationPlural: 'जांच',
  },
};

export const HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG: Record<
  SiteLanguage,
  HealthPackagesLocaleContent
> = {
  en: {
    breadcrumb: { ...HEALTH_PACKAGES_PAGE_CONTENT.breadcrumb },
    hero: { ...HEALTH_PACKAGES_PAGE_CONTENT.hero },
    benefitsStrip: HEALTH_PACKAGES_PAGE_CONTENT.benefitsStrip.map((b) => ({ ...b })),
    packagesSection: {
      ...HEALTH_PACKAGES_PAGE_CONTENT.packagesSection,
      packages: HEALTH_PACKAGES_PAGE_CONTENT.packagesSection.packages.map((p) => ({ ...p })),
    },
    journeySection: {
      ...HEALTH_PACKAGES_PAGE_CONTENT.journeySection,
      steps: HEALTH_PACKAGES_PAGE_CONTENT.journeySection.steps.map((s) => ({ ...s })),
    },
    diagnosticSupportSection: {
      ...HEALTH_PACKAGES_PAGE_CONTENT.diagnosticSupportSection,
      services: HEALTH_PACKAGES_PAGE_CONTENT.diagnosticSupportSection.services.map((s) => ({ ...s })),
    },
    preparationSection: {
      ...HEALTH_PACKAGES_PAGE_CONTENT.preparationSection,
      leftCard: {
        ...HEALTH_PACKAGES_PAGE_CONTENT.preparationSection.leftCard,
        points: [...HEALTH_PACKAGES_PAGE_CONTENT.preparationSection.leftCard.points],
      },
      rightCard: {
        ...HEALTH_PACKAGES_PAGE_CONTENT.preparationSection.rightCard,
        points: [...HEALTH_PACKAGES_PAGE_CONTENT.preparationSection.rightCard.points],
      },
    },
    whoShouldExploreSection: {
      ...HEALTH_PACKAGES_PAGE_CONTENT.whoShouldExploreSection,
      categories: HEALTH_PACKAGES_PAGE_CONTENT.whoShouldExploreSection.categories.map((c) => ({
        ...c,
      })),
    },
    whyChooseSection: {
      ...HEALTH_PACKAGES_PAGE_CONTENT.whyChooseSection,
      benefits: HEALTH_PACKAGES_PAGE_CONTENT.whyChooseSection.benefits.map((b) => ({ ...b })),
    },
    ctaSection: { ...HEALTH_PACKAGES_PAGE_CONTENT.ctaSection },
  },

  mr: {
    breadcrumb: {
      homeLabel: 'मुख्यपृष्ठ',
      currentLabel: 'आरोग्य तपासणी पॅकेजेस',
    },
    hero: {
      eyebrow: 'आरोग्य तपासणी पॅकेजेस',
      headingLine1: 'उद्याच्या निरोगी आयुष्यासाठी',
      headingLine2: 'प्रतिबंधात्मक काळजी.',
      description:
        'तुमच्या आरोग्याचे निरीक्षण करण्यासाठी, आरोग्याच्या गरजा समजून घेण्यासाठी आणि प्रतिबंधात्मक आरोग्य सेवेबाबत योग्य निर्णय घेण्यास मदत करणारी सर्वसमावेशक व सुविचारित आरोग्य तपासणी पॅकेजेस.',
      primaryCta: 'तपासणी बुक करा',
      secondaryCta: 'पॅकेजेस पहा',
      imageKey: 'heroFamily',
      imageAlt:
        'उपचार PLUS मधील प्रतिबंधात्मक कौटुंबिक आरोग्य सेवेचे प्रतीक असलेले सकाळच्या सौम्य उन्हात हसणारे आनंदी भारतीय पालक आणि त्यांची लहान मुलगी',
    },
    benefitsStrip: [
      { id: 'early-detection', label: 'लवकर निदान', icon: 'earlyDetection' },
      { id: 'preventive-healthcare', label: 'प्रतिबंधात्मक आरोग्य सेवा', icon: 'preventiveCare' },
      { id: 'comprehensive-evaluation', label: 'सर्वसमावेशक मूल्यांकन', icon: 'comprehensiveEval' },
      { id: 'suitable-categories', label: 'योग्य पॅकेज श्रेण्या', icon: 'packageCategories' },
      { id: 'planned-organized', label: 'नियोजित आणि सुसंघटित', icon: 'plannedOrganized' },
      { id: 'medical-guidance', label: 'वैद्यकीय मार्गदर्शन', icon: 'medicalGuidance' },
    ],
    packagesSection: {
      eyebrow: 'आमची आरोग्य पॅकेजेस',
      headingPrefix: 'निवडा एक ',
      headingHighlight: 'आरोग्य तपासणी पॅकेज',
      description:
        'आमच्या आरोग्य तपासणी श्रेण्या पहा आणि तुमच्या आरोग्य गरजांसाठी योग्य पर्याय शोधा. पॅकेजमधील घटक आणि तपासण्या अंतिम झाल्यावर अद्ययावत केल्या जातील.',
      announcementNotice: 'पॅकेजचे तपशील आणि समाविष्ट तपासण्या लवकरच जाहीर केल्या जातील.',
      viewDetailsLabel: 'तपशील पहा',
      ctaLabel: 'चौकशी करा',
      packages: [
        {
          id: 'basic-health-checkup',
          title: 'बेसिक हेल्थ चेक-अप',
          category: 'सामान्य प्रतिबंधात्मक आरोग्य सेवा',
          categoryLabel: 'सामान्य प्रतिबंधात्मक आरोग्य सेवा',
          shortDescription:
            'सामान्य आरोग्याची नियमित तपासणी करू इच्छिणाऱ्या व्यक्तींसाठी डिझाइन केलेली आरोग्य तपासणी श्रेणी.',
          description:
            'सामान्य आरोग्याची नियमित तपासणी करू इच्छिणाऱ्या व्यक्तींसाठी डिझाइन केलेली आरोग्य तपासणी श्रेणी.',
          fullDescription: [
            'बेसिक हेल्थ चेक-अप अशा व्यक्तींसाठी तयार केले आहे ज्यांना त्यांच्या सामान्य आरोग्याची स्थिती जाणून घ्यायची आहे आणि प्रतिबंधात्मक आरोग्य सेवेकडे पहिले पाऊल टाकायचे आहे.',
            'हे नियमित आरोग्य मूल्यांकन करणे, संभाव्य आरोग्य समस्या ओळखणे आणि वेळेवर वैद्यकीय तपासणीस प्रोत्साहन देण्यावर लक्ष केंद्रित करते.',
          ],
          keyObjectives: [
            'सामान्य आरोग्याची स्थिती समजून घेणे.',
            'नियमित आरोग्य निरीक्षणास सहाय्य करणे.',
            'संभाव्य आरोग्य समस्या ओळखणे.',
            'प्रतिबंधात्मक आरोग्य सेवेस प्रोत्साहन देणे.',
            'वेळेवर वैद्यकीय सल्लामसलतीस सहाय्य करणे.',
          ],
          healthFocusAreas: [
            {
              id: 'basic-general-assessment',
              title: 'सामान्य आरोग्य मूल्यांकन',
              description:
                'एकूण शारीरिक स्वास्थ्य आणि दैनंदिन आरोग्य स्थितीचा आढावा घेण्यासाठी सुसंघटित मूलभूत मूल्यांकन.',
              icon: 'stethoscope',
            },
            {
              id: 'basic-routine-indicators',
              title: 'नियमित आरोग्य निर्देशक',
              description:
                'नियमित क्लिनिकल आढाव्यामध्ये डॉक्टरांना मदत करणाऱ्या मूलभूत आरोग्य घटकांकडे लक्ष.',
              icon: 'clipboard',
            },
            {
              id: 'basic-general-wellness',
              title: 'सामान्य स्वास्थ्य मूल्यांकन',
              description:
                'व्यक्तींना त्यांच्या आरोग्याबद्दल जागरूक राहण्यास मदत करणारा दैनंदिन स्वास्थ्याचा आढावा.',
              icon: 'sparkles',
            },
            {
              id: 'basic-preventive-monitoring',
              title: 'प्रतिबंधात्मक आरोग्य निरीक्षण',
              description:
                'नियमित तपासणीस प्रोत्साहन देते जेणेकरून संभाव्य बदलांवर डॉक्टरांशी लवकर चर्चा करता येईल.',
              icon: 'shield',
            },
          ],
          suitableFor: 'नियमित आरोग्य तपासणी आणि प्रतिबंधात्मक आरोग्य सेवेमध्ये स्वारस्य असलेल्या व्यक्ती.',
          highlights: [
            'नियमित सामान्य आरोग्य मूल्यांकनावर लक्ष केंद्रित',
            'वेळेवर प्रतिबंधात्मक वैद्यकीय मूल्यांकनास सहाय्य',
            'उपचार PLUS येथे एकाच छताखाली सुसंघटित',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'या पॅकेजमध्ये समाविष्ट असलेल्या तपासण्या लवकरच जाहीर केल्या जातील.',
          preparationSummary:
            'पूर्वतयारीच्या आवश्यकता या पॅकेजसाठी अंतिम केलेल्या तपासण्यांवर अवलंबून असतील. भेटीपूर्वी कृपया स्वागत कक्षाशी सूचनांची खात्री करा.',
          preparationGuidelines: [
            'भेटीपूर्वी स्वागत कक्षाशी बेसिक हेल्थ चेक-अप तपशील आणि सध्याच्या उपलब्धतेची खात्री करा.',
            'तुमची तपासणी यादी निश्चित झाल्यावर कोणत्याही विशेष पूर्वतयारीची आवश्यकता आहे का ते विचारा.',
            'तुमच्याकडे मागील आरोग्य अहवाल किंवा प्रिस्क्रिप्शन असल्यास सोबत आणा.',
            'सध्या सुरू असलेली औषधे किंवा ज्ञात आरोग्य स्थितींबद्दल आमच्या क्लिनिकल टीमला कळवा.',
          ],
          faqs: [
            {
              id: 'basic-faq-1',
              question: 'बेसिक हेल्थ चेक-अपमध्ये काय समाविष्ट आहे?',
              answer:
                'बेसिक हेल्थ चेक-अप ही एक सामान्य प्रतिबंधात्मक आरोग्य सेवा श्रेणी आहे जी नियमित आरोग्य मूल्यांकन, सामान्य आरोग्य स्थितीचे निरीक्षण आणि वेळेवर वैद्यकीय मूल्यांकनास सहाय्य करण्यासाठी डिझाइन केलेली आहे. केंद्राने अंतिम केल्यानंतर विशिष्ट तपासणी तपशील प्रकाशित केले जातील.',
            },
            {
              id: 'basic-faq-2',
              question: 'हे पॅकेज कोणी विचारात घ्यावे?',
              answer:
                'नियमित आरोग्य तपासणी आणि प्रतिबंधात्मक आरोग्य सेवेकडे पहिले पाऊल टाकण्यास इच्छुक असलेल्या व्यक्ती आमच्या टीमशी सल्लामसलत करून या श्रेणीचा विचार करू शकतात.',
            },
            {
              id: 'basic-faq-3',
              question: 'बेसिक हेल्थ चेक-अपसाठी अपॉइंटमेंट आवश्यक आहे का?',
              answer:
                'होय. अपॉइंटमेंट विनंती सबमिट केल्याने आमच्या स्वागत कक्ष टीमला पॅकेजची उपलब्धता, अंतिम तपशील आणि तुमच्या भेटीसाठी सोयीची वेळ निश्चित करणे सोपे होते.',
            },
            {
              id: 'basic-faq-4',
              question: 'भेटीपूर्वी मी कशी पूर्वतयारी करावी?',
              answer:
                'पूर्वतयारीच्या आवश्यकता या पॅकेजसाठी अंतिम केलेल्या तपासण्यांवर अवलंबून असतात. तुमची अपॉइंटमेंट निश्चित करताना आमची स्वागत कक्ष टीम अचूक सूचना शेअर करेल.',
            },
            {
              id: 'basic-faq-5',
              question: 'अंतिम तपासणीचे तपशील केव्हा उपलब्ध होतील?',
              answer:
                'या पॅकेजमध्ये समाविष्ट असलेल्या तपासण्या लवकरच जाहीर केल्या जातील. तुम्ही आता चौकशी सबमिट करू शकता आणि आमची टीम नवीनतम निश्चित माहिती देईल.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम चाचण्यांनुसार स्वागत कक्षाद्वारे निश्चित',
          appointmentInfo: 'अपॉइंटमेंट विनंती स्वागत कक्षाद्वारे निश्चित केली जाते',
          ctaLabel: 'बेसिक हेल्थ चेक-अपबद्दल चौकशी करा',
          visibility: 'public',
          serviceValue: 'Basic Health Check-up',
          icon: 'basic',
          imageKey: 'pkgBasic',
          imageAlt: 'बेसिक हेल्थ चेक-अपसाठी सुबकपणे ठेवलेला क्लिनिकल स्टेथोस्कोप आणि आरोग्य तपासणी यादी',
          imagePosition: 'center center',
        },
        {
          id: 'comprehensive-health-checkup',
          title: 'कॉम्प्रिहेन्सिव्ह हेल्थ चेक-अप',
          category: 'सर्वसमावेशक प्रतिबंधात्मक आरोग्य सेवा',
          categoryLabel: 'सर्वसमावेशक प्रतिबंधात्मक आरोग्य सेवा',
          shortDescription:
            'सामान्य आरोग्याचा अधिक व्यापक आढावा देण्यासाठी डिझाइन केलेली विस्तृत आरोग्य मूल्यांकन श्रेणी.',
          description:
            'सामान्य आरोग्याचा अधिक व्यापक आढावा देण्यासाठी डिझाइन केलेली विस्तृत आरोग्य मूल्यांकन श्रेणी.',
          fullDescription: [
            'कॉम्प्रिहेन्सिव्ह हेल्थ चेक-अप हे नियोजित प्रतिबंधात्मक आरोग्य मूल्यांकनाद्वारे व्यक्तीच्या आरोग्याचा अधिक व्यापक आढावा देण्यासाठी डिझाइन केले आहे.',
            'याचा उद्देश सामान्य आरोग्याच्या विविध पैलूंच्या मूल्यांकनास मदत करणे आणि अधिक वैद्यकीय लक्ष देण्याची गरज असलेली क्षेत्रे ओळखणे हा आहे.',
          ],
          keyObjectives: [
            'अधिक व्यापक आरोग्य मूल्यांकन.',
            'प्रतिबंधात्मक आरोग्य तपासणी.',
            'संभाव्य आरोग्य समस्या लवकर ओळखण्यास मदत करणे.',
            'नियमित आरोग्य निरीक्षणास प्रोत्साहन देणे.',
            'माहितीपूर्ण वैद्यकीय सल्लामसलतीस सहाय्य करणे.',
          ],
          healthFocusAreas: [
            {
              id: 'comp-general-eval',
              title: 'सामान्य आरोग्य मूल्यांकन',
              description: 'प्रमुख दैनंदिन स्वास्थ्य पैलूंवर सामान्य शारीरिक आरोग्याचा व्यापक आढावा.',
              icon: 'stethoscope',
            },
            {
              id: 'comp-metabolic',
              title: 'चयापचय (मेटाबॉलिक) आरोग्य',
              description: 'नियोजित प्रतिबंधात्मक आढाव्याचा भाग म्हणून मुख्य चयापचय आरोग्य घटकांचा विचार करते.',
              icon: 'activity',
            },
            {
              id: 'comp-organ-assessment',
              title: 'अवयव-संबंधित आरोग्य मूल्यांकन',
              description:
                'अंतिम केल्यानुसार प्रमुख अवयव-संबंधित आरोग्य बाबींच्या सुसंघटित मूल्यांकनास सहाय्य करते.',
              icon: 'clipboard',
            },
            {
              id: 'comp-wellness-indicators',
              title: 'सामान्य स्वास्थ्य निर्देशक',
              description:
                'वैद्यकीय फॉलो-अपसाठी एकूण स्वास्थ्य निर्देशकांचे अधिक स्पष्ट चित्र देण्यास मदत करते.',
              icon: 'sparkles',
            },
            {
              id: 'comp-preventive-healthcare',
              title: 'प्रतिबंधात्मक आरोग्य सेवा',
              description:
                'सक्रिय, नियतकालिक आरोग्य मूल्यांकन आणि माहितीपूर्ण क्लिनिकल मार्गदर्शनास प्रोत्साहन देण्यासाठी डिझाइन केलेले.',
              icon: 'shield',
            },
          ],
          suitableFor: 'अधिक व्यापक प्रतिबंधात्मक आरोग्य मूल्यांकनाच्या शोधात असलेल्या व्यक्ती.',
          highlights: [
            'बहु-क्षेत्रीय व्यापक प्रतिबंधात्मक आरोग्य आढावा',
            'माहितीपूर्ण वैद्यकीय सल्लामसलत आणि फॉलो-अपला सहाय्य',
            'उपचार PLUS येथे नियोजित मूल्यांकन समन्वयित',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage:
            'पॅकेज अंतिम झाल्यानंतर संपूर्ण तपासणी तपशील अद्ययावत केले जातील.',
          preparationSummary: 'अंतिम तपासणी यादीनुसार पूर्वतयारीच्या सूचना दिल्या जातील.',
          preparationGuidelines: [
            'स्वागत कक्षाशी कॉम्प्रिहेन्सिव्ह हेल्थ चेक-अपचे अंतिम घटक आणि वेळेची खात्री करा.',
            'निश्चित केलेल्या प्रत्येक तपासणीसाठी दिलेल्या विशिष्ट पूर्वतयारीच्या सूचनांचे पालन करा.',
            'विनंती केल्यास मागील निदान सारांश किंवा वैद्यकीय अहवाल सोबत आणा.',
            'संबंधित वैद्यकीय इतिहास आणि सध्याची औषधे आरोग्य टीमसोबत शेअर करा.',
          ],
          faqs: [
            {
              id: 'comp-faq-1',
              question: 'कॉम्प्रिहेन्सिव्ह हेल्थ चेक-अपमध्ये काय समाविष्ट आहे?',
              answer:
                'ही श्रेणी सामान्य आरोग्य, चयापचय आरोग्य, अवयव-संबंधित बाबी आणि स्वास्थ्य निर्देशक यांचा समावेश असलेल्या व्यापक प्रतिबंधात्मक आरोग्य मूल्यांकनासाठी डिझाइन केलेली आहे. अंतिम तपासणी यादी निश्चित झाल्यावर प्रकाशित केली जाईल.',
            },
            {
              id: 'comp-faq-2',
              question: 'हे पॅकेज कोणी विचारात घ्यावे?',
              answer:
                'अधिक व्यापक प्रतिबंधात्मक आरोग्य मूल्यांकन आणि सुसंघटित सामान्य आरोग्य आढाव्याच्या शोधात असलेल्या व्यक्ती आमच्या क्लिनिक टीमशी या पॅकेजबद्दल चर्चा करू शकतात.',
            },
            {
              id: 'comp-faq-3',
              question: 'मला आगाऊ अपॉइंटमेंट घेणे आवश्यक आहे का?',
              answer:
                'होय. आगाऊ अपॉइंटमेंटची विनंती केल्याने आमच्या स्वागत कक्ष टीमला उपलब्धतेचा समन्वय साधण्यास आणि तुमच्या भेटीपूर्वी सर्व अंतिम पॅकेज तपशील स्पष्टपणे कळवण्यास मदत होते.',
            },
            {
              id: 'comp-faq-4',
              question: 'कॉम्प्रिहेन्सिव्ह हेल्थ चेक-अपसाठी मी कशी तयारी करावी?',
              answer:
                'तुमच्या अपॉइंटमेंटसाठी निश्चित केलेल्या अंतिम तपासणी यादीनुसार पूर्वतयारीच्या सूचना दिल्या जातील, कारण वैयक्तिक तपासण्यांमध्ये आवश्यकता भिन्न असतात.',
            },
            {
              id: 'comp-faq-5',
              question: 'समाविष्ट तपासण्यांची संपूर्ण यादी केव्हा उपलब्ध होईल?',
              answer:
                'पॅकेज अंतिम झाल्यानंतर संपूर्ण तपासणी तपशील अद्ययावत केले जातील. नवीनतम अद्यतनांसाठी कृपया आमच्या स्वागत कक्ष टीमकडे चौकशी करा.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम तपासणी यादीनुसार दिले जाते',
          appointmentInfo: 'अपॉइंटमेंट विनंती स्वागत कक्षाद्वारे निश्चित केली जाते',
          ctaLabel: 'कॉम्प्रिहेन्सिव्ह हेल्थ चेक-अपबद्दल चौकशी करा',
          visibility: 'public',
          serviceValue: 'Comprehensive Health Check-up',
          icon: 'comprehensive',
          imageKey: 'pkgComprehensive',
          imageAlt: 'उपचार PLUS येथे कुटुंबाशी प्रतिबंधात्मक आरोग्य तपासणीबाबत चर्चा करणारे डॉक्टर',
          imagePosition: 'center 22%',
        },
        {
          id: 'diabetes-health-checkup',
          title: 'मधुमेह (डायबिटीज) आरोग्य तपासणी',
          category: 'मधुमेह-संबंधित आरोग्य मूल्यांकन',
          categoryLabel: 'मधुमेह-संबंधित आरोग्य मूल्यांकन',
          shortDescription:
            'मधुमेह-संबंधित आरोग्य मूल्यांकनावर लक्ष केंद्रित करणारी समर्पित आरोग्य तपासणी श्रेणी.',
          description:
            'मधुमेह-संबंधित आरोग्य मूल्यांकनावर लक्ष केंद्रित करणारी समर्पित आरोग्य तपासणी श्रेणी.',
          fullDescription: [
            'डायबिटीज हेल्थ चेक-अप हे मधुमेह-संबंधित आरोग्य मूल्यांकन आणि निरीक्षणाभोवती डिझाइन केलेले आहे.',
            'हे रक्तातील साखरेसंबंधित आरोग्य निर्देशकांचे मूल्यांकन आणि मधुमेहाशी संबंधित व्यापक आरोग्य बाबींना सहाय्य करण्यावर लक्ष केंद्रित करते.',
          ],
          keyObjectives: [
            'मधुमेह-संबंधित आरोग्य निरीक्षणास सहाय्य करणे.',
            'नियमित आरोग्य मूल्यांकनास प्रोत्साहन देणे.',
            'मधुमेह-संबंधित आरोग्य समस्यांच्या मूल्यांकनास सहाय्य करणे.',
            'प्रतिबंधात्मक आरोग्य सेवेस चालना देणे.',
            'योग्य वैद्यकीय फॉलो-अपला प्रोत्साहन देणे.',
          ],
          healthFocusAreas: [
            {
              id: 'diab-glucose-assessment',
              title: 'रक्तातील साखरेसंबंधित मूल्यांकन',
              description:
                'केंद्राने अंतिम केल्यानुसार रक्तातील साखरेसंबंधित आरोग्य निर्देशकांचे मूल्यांकन करण्यावर समर्पित लक्ष.',
              icon: 'droplets',
            },
            {
              id: 'diab-monitoring',
              title: 'मधुमेह निरीक्षण',
              description:
                'मधुमेह-संबंधित आरोग्याचा मागोवा घेणाऱ्या व्यक्तींसाठी सुसंघटित, नियतकालिक मूल्यांकनास सहाय्य करते.',
              icon: 'activity',
            },
            {
              id: 'diab-metabolic',
              title: 'चयापचय आरोग्य',
              description:
                'मधुमेह-संबंधित व्यापक स्वास्थ्य प्राधान्यांसोबत चयापचय संतुलनाचा विचार करते.',
              icon: 'clipboard',
            },
            {
              id: 'diab-related-considerations',
              title: 'मधुमेह-संबंधित आरोग्य बाबी',
              description:
                'फॉलो-अप दरम्यान डॉक्टर सामान्यतः तपासत असलेल्या संबंधित आरोग्य क्षेत्रांबद्दल जागरूकता वाढवते.',
              icon: 'stethoscope',
            },
            {
              id: 'diab-preventive',
              title: 'सामान्य प्रतिबंधात्मक आरोग्य सेवा',
              description: 'सुसंघटित प्रतिबंधात्मक मूल्यांकन आणि वेळेवर क्लिनिकल मार्गदर्शनास चालना देते.',
              icon: 'shield',
            },
          ],
          suitableFor: 'मधुमेह-संबंधित आरोग्य मूल्यांकन आणि निरीक्षणात स्वारस्य असलेल्या व्यक्ती.',
          highlights: [
            'मधुमेह-संबंधित आरोग्य मूल्यांकनावर लक्ष केंद्रित',
            'नियतकालिक निरीक्षण आणि वैद्यकीय फॉलो-अपला सहाय्य',
            'उपचार PLUS म्हसरूळ, नाशिक येथे समन्वयित',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'मधुमेह-संबंधित तपासणीचे तपशील लवकरच जाहीर केले जातील.',
          preparationSummary:
            'विशिष्ट पूर्वतयारीच्या सूचना अंतिम पॅकेजमध्ये समाविष्ट केलेल्या तपासण्यांवर अवलंबून असतील.',
          preparationGuidelines: [
            'तुमच्या अपॉइंटमेंटपूर्वी स्वागत कक्षाशी अंतिम मधुमेह आरोग्य तपासणीचे तपशील निश्चित करा.',
            'जेवण किंवा औषधांमध्ये बदल गृहीत न धरता तपासणी-विशिष्ट पूर्वतयारीच्या सूचनांबद्दल विचारा.',
            'कोणत्याही मधुमेहाच्या औषधांबद्दल किंवा संबंधित वैद्यकीय इतिहासाबद्दल वैद्यकीय टीमला कळवा.',
            'स्वागत कक्षाने विनंती केल्यास मागील ग्लुकोज नोंदी किंवा वैद्यकीय अहवाल सोबत आणा.',
          ],
          faqs: [
            {
              id: 'diab-faq-1',
              question: 'मधुमेह आरोग्य तपासणीमध्ये काय समाविष्ट आहे?',
              answer:
                'ही पॅकेज श्रेणी मधुमेह-संबंधित आरोग्य मूल्यांकन, रक्तातील साखरेसंबंधित निर्देशकांचे निरीक्षण आणि संबंधित व्यापक आरोग्य बाबींचा आढावा घेण्यावर केंद्रित आहे. अंतिम झाल्यावर निश्चित तपासण्या जाहीर केल्या जातील.',
            },
            {
              id: 'diab-faq-2',
              question: 'हे पॅकेज कोणी विचारात घ्यावे?',
              answer:
                'मधुमेह-संबंधित आरोग्य मूल्यांकन, नियमित निरीक्षण आणि प्रतिबंधात्मक क्लिनिकल फॉलो-अपमध्ये स्वारस्य असलेल्या व्यक्ती या श्रेणीचा विचार करू शकतात.',
            },
            {
              id: 'diab-faq-3',
              question: 'भेटीपूर्वी अपॉइंटमेंट घेणे आवश्यक आहे का?',
              answer:
                'होय. अपॉइंटमेंट विनंती सबमिट केल्याने आमच्या स्वागत कक्ष टीमला पॅकेज तपशील, वेळापत्रक आणि लागू पूर्वतयारी सूचनांची पुष्टी करण्यास मदत होते.',
            },
            {
              id: 'diab-faq-4',
              question: 'या तपासणीसाठी मी कशी तयारी करावी?',
              answer:
                'विशिष्ट पूर्वतयारीच्या सूचना अंतिम पॅकेजमध्ये समाविष्ट तपासण्यांवर अवलंबून असतात. नेहमी स्वागत कक्षाशी खात्री करा आणि वैद्यकीय सल्ल्याशिवाय लिहून दिलेली औषधे बदलू नका.',
            },
            {
              id: 'diab-faq-5',
              question: 'मधुमेह तपासणी यादी केव्हा अंतिम केली जाईल?',
              answer:
                'क्लिनिकच्या मान्यतेनंतर मधुमेह-संबंधित तपासणी तपशील लवकरच जाहीर केले जातील. सध्याच्या अद्यतनांसाठी आमच्या टीमशी संपर्क साधा.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम केलेल्या तपासण्यांवर अवलंबून',
          appointmentInfo: 'अपॉइंटमेंट विनंती स्वागत कक्षाद्वारे निश्चित केली जाते',
          ctaLabel: 'मधुमेह आरोग्य तपासणीबद्दल चौकशी करा',
          visibility: 'public',
          serviceValue: 'Diabetes Health Check-up',
          icon: 'diabetes',
          imageKey: 'pkgDiabetes',
          imageAlt: 'स्वच्छ क्लिनिकल सल्लामसलत पृष्ठभागावर सुबकपणे ठेवलेले ब्लड ग्लुकोज मीटर आणि टेस्टिंग स्ट्रिप्स',
          imagePosition: 'center center',
        },
        {
          id: 'cardiac-risk-assessment',
          title: 'हृदय जोखीम मूल्यांकन (कार्डियाक रिस्क असिसमेंट)',
          category: 'हृदय व रक्तवाहिन्यासंबंधित आरोग्य मूल्यांकन',
          categoryLabel: 'हृदय व रक्तवाहिन्यासंबंधित आरोग्य मूल्यांकन',
          shortDescription:
            'हृदय आरोग्य आणि संबंधित जोखीम घटकांचे मूल्यांकन करण्यावर लक्ष केंद्रित करणारी आरोग्य मूल्यांकन श्रेणी.',
          description:
            'हृदय आरोग्य आणि संबंधित जोखीम घटकांचे मूल्यांकन करण्यावर लक्ष केंद्रित करणारी आरोग्य मूल्यांकन श्रेणी.',
          fullDescription: [
            'कार्डियाक रिस्क असिसमेंट हे हृदय व रक्तवाहिन्यांचे आरोग्य आणि संबंधित जोखीम घटकांच्या मूल्यांकनास सहाय्य करण्यासाठी डिझाइन केले आहे.',
            'हे संबंधित आरोग्य निर्देशक समजून घेणे आणि हृदय आरोग्याच्या उत्तम जागरूकतेसाठी वेळेवर वैद्यकीय मूल्यांकनास प्रोत्साहन देण्यावर लक्ष केंद्रित करते.',
          ],
          keyObjectives: [
            'हृदय व रक्तवाहिन्यांच्या आरोग्याविषयी जागरूकता वाढवणे.',
            'संबंधित जोखीम घटकांच्या मूल्यांकनास सहाय्य करणे.',
            'प्रतिबंधात्मक हृदय आरोग्य सेवेस प्रोत्साहन देणे.',
            'योग्य वैद्यकीय मूल्यांकनास सहाय्य करणे.',
            'नियमित आरोग्य निरीक्षणास चालना देणे.',
          ],
          healthFocusAreas: [
            {
              id: 'cardiac-cardiovascular',
              title: 'हृदय व रक्तवाहिन्यांचे आरोग्य',
              description:
                'एकूण हृदय व रक्तवाहिन्यासंबंधित आरोग्य निर्देशकांची सुसंघटित जागरूकता आणि मूल्यांकनास सहाय्य करते.',
              icon: 'heart',
            },
            {
              id: 'cardiac-bp-risk',
              title: 'रक्तदाब-संबंधित जोखीम घटक',
              description: 'रक्तदाब आणि संबंधित हृदय जोखीम बाबींच्या आढाव्यावर लक्ष केंद्रित करते.',
              icon: 'activity',
            },
            {
              id: 'cardiac-metabolic',
              title: 'चयापचय आरोग्य बाबी',
              description:
                'दीर्घकालीन हृदय आणि रक्तवाहिन्यांच्या स्वास्थ्याशी संबंधित चयापचय निर्देशकांचा विचार करते.',
              icon: 'clipboard',
            },
            {
              id: 'cardiac-heart-assessment',
              title: 'हृदय आरोग्य मूल्यांकन',
              description:
                'वेळेवर क्लिनिकल मूल्यांकन आणि सुसंघटित हृदय-केंद्रित प्रतिबंधात्मक फॉलो-अपला प्रोत्साहन देते.',
              icon: 'stethoscope',
            },
            {
              id: 'cardiac-preventive',
              title: 'सामान्य प्रतिबंधात्मक काळजी',
              description: 'सातत्यपूर्ण प्रतिबंधात्मक आरोग्य सवयी आणि नियतकालिक वैद्यकीय तपासणीस चालना देते.',
              icon: 'shield',
            },
          ],
          suitableFor:
            'आपले हृदय व रक्तवाहिन्यांचे आरोग्य आणि संबंधित जोखीम घटक समजून घेण्यात स्वारस्य असलेल्या व्यक्ती.',
          highlights: [
            'हृदय व रक्तवाहिन्यांच्या आरोग्य जागरूकतेवर लक्ष केंद्रित',
            'हृदयाशी संबंधित जोखीम घटकांच्या मूल्यांकनास सहाय्य',
            'वेळेवर प्रतिबंधात्मक वैद्यकीय सल्लामसलतीसाठी मार्गदर्शन',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'हृदय मूल्यांकन तपासण्या लवकरच जाहीर केल्या जातील.',
          preparationSummary: 'अंतिम केलेल्या तपासण्यांनुसार सूचना दिल्या जातील.',
          preparationGuidelines: [
            'स्वागत कक्षाशी अंतिम कार्डियाक रिस्क असिसमेंट तपशील आणि उपलब्धतेची खात्री करा.',
            'निश्चित केलेल्या तपासण्यांसाठी दिलेल्या अचूक पूर्वतयारी सूचनांचे पालन करा.',
            'रक्तदाबाचा इतिहास, हृदयाशी संबंधित लक्षणे किंवा सुरू असलेल्या औषधांबद्दल वैद्यकीय टीमला कळवा.',
            'उपलब्ध असल्यास मागील हृदय किंवा सामान्य वैद्यकीय अहवाल सोबत आणा.',
          ],
          faqs: [
            {
              id: 'cardiac-faq-1',
              question: 'हृदय जोखीम मूल्यांकनामध्ये काय समाविष्ट आहे?',
              answer:
                'ही श्रेणी हृदय व रक्तवाहिन्यांच्या आरोग्याची जागरूकता आणि संबंधित हृदय जोखीम घटकांच्या मूल्यांकनास सहाय्य करण्यासाठी डिझाइन केलेली आहे. क्लिनिकने पॅकेज अंतिम केल्यानंतरच विशिष्ट तपासण्या जाहीर केल्या जातील.',
            },
            {
              id: 'cardiac-faq-2',
              question: 'हे पॅकेज कोणी विचारात घ्यावे?',
              answer:
                'आपले हृदय व रक्तवाहिन्यांचे आरोग्य समजून घेण्यात, संबंधित जोखीम घटकांचा आढावा घेण्यात आणि प्रतिबंधात्मक हृदय आरोग्य सेवेचा अवलंब करण्यात स्वारस्य असलेल्या व्यक्ती या श्रेणीचा विचार करू शकतात.',
            },
            {
              id: 'cardiac-faq-3',
              question: 'हृदय जोखीम मूल्यांकनासाठी मला अपॉइंटमेंटची गरज आहे का?',
              answer:
                'होय. कृपया अपॉइंटमेंट विनंती सबमिट करा जेणेकरून आमची स्वागत कक्ष टीम पॅकेजची उपलब्धता, तपासणी तपशील आणि वेळापत्रक निश्चित करू शकेल.',
            },
            {
              id: 'cardiac-faq-4',
              question: 'भेटीपूर्वी मी कशी पूर्वतयारी करावी?',
              answer:
                'तुमच्या भेटीसाठी निश्चित केलेल्या अंतिम तपासण्यांनुसार पूर्वतयारीच्या सूचना दिल्या जातील. कृपया तुमच्या डॉक्टरांच्या सल्ल्याशिवाय लिहून दिलेली हृदय किंवा रक्तदाबाची औषधे बंद करू नका.',
            },
            {
              id: 'cardiac-faq-5',
              question: 'हृदय तपासणीचे तपशील केव्हा जाहीर केले जातील?',
              answer:
                'क्लिनिकल अंतिम रूप दिल्यानंतर लवकरच हृदय मूल्यांकन तपासण्या जाहीर केल्या जातील. नवीनतम माहितीसाठी आमच्या स्वागत कक्ष टीमशी संपर्क साधा.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम तपासण्यांनुसार दिले जाते',
          appointmentInfo: 'अपॉइंटमेंट विनंती स्वागत कक्षाद्वारे निश्चित केली जाते',
          ctaLabel: 'हृदय जोखीम मूल्यांकनाबद्दल चौकशी करा',
          visibility: 'public',
          serviceValue: 'Cardiac Risk Assessment',
          icon: 'cardiac',
          imageKey: 'pkgCardiac',
          imageAlt: 'हृदय जोखीम मूल्यांकनास सहाय्य करणाऱ्या कार्डियाक ईसीजी मॉनिटर स्क्रीनशेजारी स्टेथोस्कोप',
          imagePosition: 'center center',
        },
        {
          id: 'senior-citizen-health-checkup',
          title: 'ज्येष्ठ नागरिक आरोग्य तपासणी',
          category: 'ज्येष्ठ नागरिक प्रतिबंधात्मक आरोग्य सेवा',
          categoryLabel: 'ज्येष्ठ नागरिक प्रतिबंधात्मक आरोग्य सेवा',
          shortDescription:
            'ज्येष्ठ नागरिकांच्या आरोग्य मूल्यांकनाच्या गरजांभोवती डिझाइन केलेली प्रतिबंधात्मक आरोग्य सेवा श्रेणी.',
          description:
            'ज्येष्ठ नागरिकांच्या आरोग्य मूल्यांकनाच्या गरजांभोवती डिझाइन केलेली प्रतिबंधात्मक आरोग्य सेवा श्रेणी.',
          fullDescription: [
            'ज्येष्ठ नागरिक आरोग्य तपासणी ही वृद्ध व्यक्तींच्या सामान्य आरोग्य मूल्यांकनाच्या गरजांभोवती डिझाइन केलेली आहे.',
            'हे प्रतिबंधात्मक आरोग्य मूल्यांकन, नियमित आरोग्य निरीक्षण आणि अधिक वैद्यकीय लक्ष देण्याची गरज असलेल्या आरोग्य समस्या ओळखण्यावर भर देते.',
          ],
          keyObjectives: [
            'वयानुसार आरोग्य मूल्यांकनास सहाय्य करणे.',
            'नियमित आरोग्य निरीक्षणास प्रोत्साहन देणे.',
            'प्रतिबंधात्मक आरोग्य सेवेस चालना देणे.',
            'सामान्य आरोग्य समस्यांच्या मूल्यांकनास सहाय्य करणे.',
            'योग्य वैद्यकीय सल्लामसलतीस प्रोत्साहन देणे.',
          ],
          healthFocusAreas: [
            {
              id: 'senior-general',
              title: 'सामान्य आरोग्य मूल्यांकन',
              description: 'दैनंदिन आरोग्य स्थिती आणि वयानुसार योग्य प्रतिबंधात्मक मूल्यांकनाकडे सर्वसमावेशक लक्ष.',
              icon: 'userCheck',
            },
            {
              id: 'senior-metabolic',
              title: 'चयापचय आरोग्य',
              description:
                'नियतकालिक निरीक्षणादरम्यान वृद्ध प्रौढांसाठी महत्त्वाच्या असलेल्या चयापचय बाबींचा आढावा घेते.',
              icon: 'activity',
            },
            {
              id: 'senior-cardiovascular',
              title: 'हृदय व रक्तवाहिन्यांसंबंधित आरोग्य बाबी',
              description:
                'वाढत्या वयाच्या टप्प्यांत महत्त्वाच्या असलेल्या हृदय व रक्तवाहिन्यांच्या स्वास्थ्य निर्देशकांबद्दल जागरूकतेस सहाय्य करते.',
              icon: 'heart',
            },
            {
              id: 'senior-kidney-liver',
              title: 'मूत्रपिंड (किडनी) आणि यकृत (लिव्हर) आरोग्य बाबी',
              description:
                'सततच्या वैद्यकीय सल्लामसलतीला मार्गदर्शन करणाऱ्या महत्त्वाच्या अवयवांच्या स्वास्थ्य प्राधान्यांचा विचार करते.',
              icon: 'clipboard',
            },
            {
              id: 'senior-wellness',
              title: 'सामान्य स्वास्थ्य आणि प्रतिबंधात्मक काळजी',
              description:
                'ज्येष्ठांच्या वैयक्तिक गरजांनुसार आरामदायी, सुसंघटित प्रतिबंधात्मक काळजीस प्रोत्साहन देते.',
              icon: 'shield',
            },
          ],
          suitableFor:
            'नियमित प्रतिबंधात्मक आरोग्य मूल्यांकनामध्ये स्वारस्य असलेले ज्येष्ठ नागरिक आणि वृद्ध व्यक्ती.',
          highlights: [
            'ज्येष्ठ नागरिकांच्या प्रतिबंधात्मक काळजी गरजांनुसार डिझाइन केलेले',
            'आरामदायी, सुसंघटित नियमित निरीक्षणास सहाय्य',
            'वैयक्तिक आरोग्यावर आधारित सानुकूलित क्लिनिकल मार्गदर्शन',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'ज्येष्ठ नागरिक आरोग्य तपासणीच्या चाचण्या लवकरच जाहीर केल्या जातील.',
          preparationSummary:
            'निवडलेल्या तपासण्या आणि वैयक्तिक आवश्यकतांनुसार पूर्वतयारीच्या सूचना शेअर केल्या जातील.',
          preparationGuidelines: [
            'स्वागत कक्षाशी अंतिम ज्येष्ठ नागरिक आरोग्य तपासणीचे तपशील आणि पसंतीच्या वेळेची खात्री करा.',
            'निवडलेल्या तपासण्यांसाठी शेअर केलेल्या सानुकूलित पूर्वतयारी सूचनांचे पालन करा.',
            'सुरू असलेल्या औषधांची संपूर्ण यादी आणि मागील वैद्यकीय सारांश सोबत आणा.',
            'तुमच्या भेटीदरम्यान हालचाल किंवा आरामासाठी मदतीची आवश्यकता असल्यास टीमला कळवा.',
          ],
          faqs: [
            {
              id: 'senior-faq-1',
              question: 'ज्येष्ठ नागरिक आरोग्य तपासणीमध्ये काय समाविष्ट आहे?',
              answer:
                'ही श्रेणी ज्येष्ठ नागरिकांच्या प्रतिबंधात्मक आरोग्य सेवेभोवती डिझाइन केलेली आहे, ज्यामध्ये सामान्य आरोग्य मूल्यांकन, चयापचय, हृदय व रक्तवाहिन्या, मूत्रपिंड आणि यकृत आरोग्य बाबी तसेच नियमित निरीक्षणावर भर दिला जातो. अंतिम झाल्यावर नेमक्या तपासण्या शेअर केल्या जातील.',
            },
            {
              id: 'senior-faq-2',
              question: 'हे पॅकेज कोणी विचारात घ्यावे?',
              answer:
                'नियमित प्रतिबंधात्मक आरोग्य मूल्यांकन आणि नियमित क्लिनिकल आढाव्यामध्ये स्वारस्य असलेले ज्येष्ठ नागरिक आणि वृद्ध व्यक्ती वैयक्तिक गरजा आणि वैद्यकीय मार्गदर्शनानुसार या श्रेणीचा विचार करू शकतात.',
            },
            {
              id: 'senior-faq-3',
              question: 'आगाऊ अपॉइंटमेंट घेणे आवश्यक आहे का?',
              answer:
                'होय. अपॉइंटमेंटची विनंती केल्याने आमच्या टीमला सहज, आरामदायी भेटीची व्यवस्था करण्यास आणि सर्व पॅकेज तपशील आगाऊ निश्चित करण्यास मदत होते.',
            },
            {
              id: 'senior-faq-4',
              question: 'ज्येष्ठ नागरिकांनी या तपासणीसाठी कशी तयारी करावी?',
              answer:
                'निवडलेल्या तपासण्या आणि वैयक्तिक आरोग्य आवश्यकतांनुसार पूर्वतयारीच्या सूचना दिल्या जातात. जेवणाच्या वेळा किंवा नियमित औषधांमध्ये बदल करण्यापूर्वी कृपया स्वागत कक्षाशी सल्लामसलत करा.',
            },
            {
              id: 'senior-faq-5',
              question: 'तपासणीची यादी केव्हा अंतिम केली जाईल?',
              answer:
                'ज्येष्ठ नागरिक आरोग्य तपासणीच्या चाचण्या लवकरच जाहीर केल्या जातील. नवीनतम पॅकेज तपशील आणि वैयक्तिक मार्गदर्शनासाठी स्वागत कक्षाशी संपर्क साधा.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'निवडलेल्या तपासण्या व गरजांनुसार शेअर केले जाते',
          appointmentInfo: 'अपॉइंटमेंट विनंती स्वागत कक्षाद्वारे निश्चित केली जाते',
          ctaLabel: 'ज्येष्ठ नागरिक आरोग्य तपासणीबद्दल चौकशी करा',
          visibility: 'public',
          serviceValue: 'Senior Citizen Health Check-up',
          icon: 'senior',
          imageKey: 'pkgSenior',
          imageAlt: 'प्रतिबंधात्मक आरोग्य तपासणी भेटीदरम्यान एका ज्येष्ठ जोडप्याशी आपुलकीने संवाद साधणारे डॉक्टर',
          imagePosition: 'center 22%',
        },
        {
          id: 'womens-health-checkup',
          title: 'महिला आरोग्य तपासणी (वुमन्स हेल्थ चेक-अप)',
          category: 'महिला प्रतिबंधात्मक आरोग्य सेवा',
          categoryLabel: 'महिला प्रतिबंधात्मक आरोग्य सेवा',
          shortDescription:
            'महिलांच्या प्रतिबंधात्मक आरोग्य सेवा गरजांवर लक्ष केंद्रित करणारी समर्पित आरोग्य तपासणी श्रेणी.',
          description:
            'महिलांच्या प्रतिबंधात्मक आरोग्य सेवा गरजांवर लक्ष केंद्रित करणारी समर्पित आरोग्य तपासणी श्रेणी.',
          fullDescription: [
            'महिला आरोग्य तपासणी ही महिलांच्या प्रतिबंधात्मक आरोग्य सेवेला आणि सामान्य आरोग्य मूल्यांकनाला सहाय्य करण्यासाठी डिझाइन केलेली आहे.',
            'हे महिलांचे स्वास्थ्य, सामान्य आरोग्य मूल्यांकन आणि संबंधित आरोग्य समस्यांसाठी वेळेवर वैद्यकीय सल्लामसलतीस प्रोत्साहन देण्यावर लक्ष केंद्रित करते.',
          ],
          keyObjectives: [
            'महिलांच्या प्रतिबंधात्मक आरोग्य सेवेस चालना देणे.',
            'नियमित आरोग्य मूल्यांकनास प्रोत्साहन देणे.',
            'सामान्य स्वास्थ्य मूल्यांकनास सहाय्य करणे.',
            'महिलांच्या आरोग्याविषयी जागरूकता वाढवणे.',
            'योग्य वैद्यकीय सल्लामसलतीस प्रोत्साहन देणे.',
          ],
          healthFocusAreas: [
            {
              id: 'womens-general',
              title: 'सामान्य आरोग्य मूल्यांकन',
              description: 'दैनंदिन ऊर्जा आणि स्वास्थ्यास सहाय्य करणाऱ्या सामान्य आरोग्य घटकांचा मूलभूत आढावा.',
              icon: 'stethoscope',
            },
            {
              id: 'womens-wellness',
              title: 'महिलांचे स्वास्थ्य',
              description: 'महिलांच्या प्रतिबंधात्मक आरोग्य प्राधान्यांकडे आणि एकूण स्वास्थ्याकडे समर्पित लक्ष.',
              icon: 'sparkles',
            },
            {
              id: 'womens-thyroid-metabolic',
              title: 'थायरॉईड आणि चयापचय आरोग्य बाबी',
              description:
                'महिलांच्या प्रतिबंधात्मक मूल्यांकनाशी संबंधित थायरॉईड आणि चयापचय स्वास्थ्य घटकांचा विचार करते.',
              icon: 'activity',
            },
            {
              id: 'womens-preventive',
              title: 'सामान्य प्रतिबंधात्मक आरोग्य सेवा',
              description:
                'सक्रिय नियतकालिक आरोग्य तपासणी आणि माहितीपूर्ण वैद्यकीय सल्लामसलतीस सहाय्य करते.',
              icon: 'shield',
            },
            {
              id: 'womens-age-appropriate',
              title: 'वयानुसार योग्य आरोग्य मूल्यांकन',
              description:
                'जीवनाच्या विविध टप्प्यांतील वैयक्तिक आरोग्य गरजांशी सुसंगत विचारपूर्वक मूल्यांकनास प्रोत्साहन देते.',
              icon: 'userCheck',
            },
          ],
          suitableFor: 'प्रतिबंधात्मक आरोग्य सेवा आणि सामान्य आरोग्य मूल्यांकनामध्ये स्वारस्य असलेल्या महिला.',
          highlights: [
            'महिलांच्या प्रतिबंधात्मक आरोग्य सेवेस समर्पित',
            'सामान्य, थायरॉईड आणि चयापचय स्वास्थ्य जागरूकतेस सहाय्य',
            'सन्मानजनक, खाजगी सल्लामसलत वातावरण',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'महिला आरोग्य तपासणीच्या चाचण्या लवकरच जाहीर केल्या जातील.',
          preparationSummary: 'अंतिम केलेल्या तपासण्यांवर पूर्वतयारीच्या सूचना अवलंबून असतील.',
          preparationGuidelines: [
            'स्वागत कक्षाशी अंतिम महिला आरोग्य तपासणी तपशील आणि उपलब्धतेची खात्री करा.',
            'तुमच्या भेटीपूर्वी अंतिम केलेल्या तपासण्यांना लागू असलेल्या पूर्वतयारी सूचनांबद्दल विचारा.',
            'विनंती केल्यास मागील आरोग्य अहवाल किंवा प्रिस्क्रिप्शन सोबत आणा.',
            'संबंधित वैद्यकीय इतिहास आणि सुरू असलेली औषधे वैद्यकीय टीमसोबत शेअर करा.',
          ],
          faqs: [
            {
              id: 'womens-faq-1',
              question: 'महिला आरोग्य तपासणीमध्ये काय समाविष्ट आहे?',
              answer:
                'ही श्रेणी महिलांची प्रतिबंधात्मक आरोग्य सेवा, सामान्य आरोग्य मूल्यांकन, थायरॉईड व चयापचय बाबी आणि वयानुसार स्वास्थ्य मूल्यांकनास सहाय्य करण्यासाठी डिझाइन केलेली आहे. क्लिनिकच्या मान्यतेनंतर अंतिम तपासण्या प्रकाशित केल्या जातील.',
            },
            {
              id: 'womens-faq-2',
              question: 'हे पॅकेज कोणी विचारात घ्यावे?',
              answer:
                'प्रतिबंधात्मक आरोग्य सेवा, नियमित स्वास्थ्य मूल्यांकन आणि वयानुसार सामान्य आरोग्य तपासणीमध्ये स्वारस्य असलेल्या महिला आमच्या टीमशी सल्लामसलत करून या श्रेणीचा विचार करू शकतात.',
            },
            {
              id: 'womens-faq-3',
              question: 'भेटीपूर्वी अपॉइंटमेंट घेणे आवश्यक आहे का?',
              answer:
                'होय. अपॉइंटमेंट विनंती सबमिट केल्याने आमच्या स्वागत कक्ष टीमला तुमच्या भेटीपूर्वी पॅकेज तपशील, वेळापत्रक आणि पूर्वतयारी मार्गदर्शनाची खात्री करणे शक्य होते.',
            },
            {
              id: 'womens-faq-4',
              question: 'या तपासणीसाठी मी कशी तयारी करावी?',
              answer:
                'पूर्वतयारीच्या सूचना पॅकेजमध्ये समाविष्ट अंतिम तपासण्यांवर अवलंबून असतील. तुमची अपॉइंटमेंट निश्चित करताना आमची स्वागत कक्ष टीम अचूक मार्गदर्शन करेल.',
            },
            {
              id: 'womens-faq-5',
              question: 'महिला आरोग्य तपासणीचे तपशील केव्हा उपलब्ध होतील?',
              answer:
                'महिला आरोग्य तपासणीच्या चाचण्या लवकरच जाहीर केल्या जातील. नवीनतम निश्चित माहितीसाठी कृपया आमच्या टीमशी संपर्क साधा.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम केलेल्या तपासण्यांवर अवलंबून',
          appointmentInfo: 'अपॉइंटमेंट विनंती स्वागत कक्षाद्वारे निश्चित केली जाते',
          ctaLabel: 'महिला आरोग्य तपासणीबद्दल चौकशी करा',
          visibility: 'public',
          serviceValue: "Women's Health Check-up",
          icon: 'womens',
          imageKey: 'pkgWomens',
          imageAlt: 'महिला आरोग्य तपासणीसाठी प्रौढ महिला रुग्णाशी सल्लामसलत करणाऱ्या महिला डॉक्टर',
          imagePosition: 'center 20%',
        },
      ],
    },
    journeySection: {
      eyebrow: 'आरोग्य तपासणी अनुभव',
      headingPrefix: 'तुमचा ',
      headingHighlight: 'आरोग्य तपासणी प्रवास',
      description:
        'तुम्हाला योग्य आरोग्य तपासणी श्रेणी निश्चित करण्यात आणि योग्य क्लिनिकल मार्गदर्शन मिळवण्यात मदत करण्यासाठी डिझाइन केलेली स्पष्ट, सुसंघटित प्रक्रिया.',
      footnote:
        'समाविष्ट तपासण्या आणि सल्लामसलत टप्पे स्वागत कक्षाशी निश्चित केलेल्या विशिष्ट आरोग्य तपासणी श्रेणीवर अवलंबून असतात.',
      steps: [
        {
          id: 'choose-package',
          stepNumber: '01',
          title: 'तुमचे पॅकेज निवडा',
          description: 'उपलब्ध आरोग्य तपासणी श्रेण्या पहा.',
          icon: 'choose',
        },
        {
          id: 'confirm-appointment',
          stepNumber: '02',
          title: 'तुमची अपॉइंटमेंट निश्चित करा',
          description: 'पॅकेज तपशील आणि उपलब्धतेची खात्री करण्यासाठी आमच्या स्वागत कक्ष टीमशी संपर्क साधा.',
          icon: 'confirm',
        },
        {
          id: 'visit-centre',
          stepNumber: '03',
          title: 'आमच्या केंद्राला भेट द्या',
          description: 'निश्चित केलेल्या आरोग्य सेवांसाठी उपचार PLUS ला भेट द्या.',
          icon: 'visit',
        },
        {
          id: 'medical-guidance',
          stepNumber: '04',
          title: 'वैद्यकीय मार्गदर्शन',
          description: 'तुमच्या सल्लामसलत आणि तपासण्यांवर आधारित योग्य मार्गदर्शन मिळवा.',
          icon: 'guidance',
        },
      ],
    },
    diagnosticSupportSection: {
      eyebrow: 'निदान सहाय्य',
      headingPrefix: 'आरोग्य सेवा आणि निदान सहाय्य ',
      headingHighlight: 'एकाच छताखाली',
      description:
        'सुसंघटित आरोग्य मूल्यांकनास सहाय्य करण्यासाठी उपचार PLUS वैद्यकीय सल्लामसलत आणि निदान सेवा एकत्र आणते.',
      scopeNote:
        'खाली सूचीबद्ध केलेल्या निदान सेवा कार्यरत वेळापत्रक आणि लागू मान्यतांच्या अधीन राहून उपचार PLUS मधील उपलब्ध आणि नियोजित क्षमता दर्शवतात. प्रत्येक आरोग्य तपासणी पॅकेजमध्ये प्रत्येक निदान सेवा समाविष्ट नसते.',
      ctaLabel: 'सेवा पहा',
      services: [
        {
          id: 'laboratory-investigations',
          title: 'प्रयोगशाळा तपासण्या',
          description:
            'प्रतिबंधात्मक तपासणी आणि क्लिनिकल निरीक्षणास सहाय्य करण्यासाठी सुसंघटित पॅथॉलॉजी आणि नियमित रक्त तपासण्या.',
          availability: 'operational',
          detailHref: '/services/pathology-lab',
          imageKey: 'diagLab',
          imageAlt: 'प्रयोगशाळा उपकरणांजवळ लेबल केलेल्या रक्त तपासणी नळ्या हाताळणारे पॅथॉलॉजी तज्ञ',
          imagePosition: 'center center',
        },
        {
          id: 'ultrasonography-usg',
          title: 'अल्ट्रासोनोग्राफी (USG)',
          description:
            'वैद्यकीय आवश्यकतेनुसार अंतर्गत अवयवांच्या मूल्यांकनास सहाय्य करण्यासाठी नॉन-इनव्हेसिव्ह अल्ट्रासाऊंड इमेजिंग तपासण्या.',
          availability: 'operational',
          detailHref: '/services/ultrasonography',
          imageKey: 'diagUsg',
          imageAlt: 'उपचार PLUS येथील आधुनिक अल्ट्रासोनोग्राफी कन्सोल आणि तपासणी कक्ष',
          imagePosition: 'center center',
        },
        {
          id: 'digital-xray',
          title: 'एक्स-रे',
          description:
            'छाती, ऑर्थोपेडिक आणि सामान्य निदान मूल्यांकनास मदत करण्यासाठी एक्स-रे इमेजिंग.',
          availability: 'operational',
          detailHref: '/services/x-ray',
          imageKey: 'diagXray',
          imageAlt: 'निदान इमेजिंगसाठी सज्ज आधुनिक एक्स-रे रेडिओग्राफी सुइट',
          imagePosition: 'center center',
        },
        {
          id: 'ecg-2d-echo',
          title: 'ईसीजी आणि 2D इकोकार्डिओग्राफी',
          description:
            'हृदय व रक्तवाहिन्यांच्या मूल्यांकनास सहाय्य करणारी हृदय विद्युत ताल नोंदणी आणि अल्ट्रासाऊंड हृदय तपासणी.',
          availability: 'planned',
          detailHref: '/services/ecg',
          imageKey: 'diagEcgEcho',
          imageAlt: '2D इकोकार्डिओग्राफी हृदय अल्ट्रासाऊंड मॉनिटर आणि निदान ट्रान्सड्यूसर',
          imagePosition: 'center center',
        },
        {
          id: 'pft',
          title: 'पल्मोनरी फंक्शन टेस्ट (PFT)',
          description:
            'फुफ्फुसांची क्षमता मोजण्यासाठी आणि श्वसनमार्ग आरोग्य मूल्यांकनात मदत करण्यासाठी श्वसन स्पायरोमेट्री तपासणी.',
          availability: 'planned',
          detailHref: '/services/pulmonary-function-test',
          imageKey: 'diagPft',
          imageAlt: 'पल्मोनरी फंक्शन टेस्ट स्पायरोमीटर आणि श्वसन निदान चार्ट डिस्प्ले',
          imagePosition: 'center center',
        },
      ],
    },
    preparationSection: {
      eyebrow: 'पूर्वतयारी आणि मार्गदर्शन',
      headingPrefix: 'पूर्वतयारी मार्गदर्शक तत्त्वे आणि ',
      headingHighlight: 'महत्त्वाची माहिती',
      leftCard: {
        title: 'तुमच्या आरोग्य तपासणीपूर्वी',
        points: [
          'निवडलेल्या पॅकेजबद्दल स्वागत कक्षाशी खात्री करा.',
          'तुमच्या भेटीपूर्वी पूर्वतयारीच्या आवश्यकतांबद्दल विचारा.',
          'वैयक्तिक तपासण्यांसाठी दिलेल्या सूचनांचे पालन करा.',
          'विनंती केल्यास मागील वैद्यकीय अहवाल सोबत आणा.',
          'संबंधित वैद्यकीय इतिहास आणि औषधांबद्दल वैद्यकीय टीमला कळवा.',
        ],
      },
      rightCard: {
        title: 'महत्त्वाची माहिती',
        points: [
          'विविध तपासण्यांमध्ये पूर्वतयारीच्या आवश्यकता बदलू शकतात.',
          'काही तपासण्यांसाठी विशिष्ट पूर्वतयारीची आवश्यकता असू शकते.',
          'अंतिम झाल्यावर पॅकेजमधील घटक कळवले जातील.',
          'क्लिनिकल आवश्यकतांवर आधारित अतिरिक्त तपासण्या सुचवल्या जाऊ शकतात.',
          'तुमच्या अपॉइंटमेंटपूर्वी मदतीची आवश्यकता असल्यास स्वागत कक्षाशी संपर्क साधा.',
        ],
      },
    },
    whoShouldExploreSection: {
      eyebrow: 'हे कोणासाठी आहे?',
      headingPrefix: 'ही पॅकेजेस ',
      headingHighlight: 'कोणी पहावीत?',
      description:
        'जीवनाच्या विविध टप्प्यांतील व्यक्ती आणि कुटुंबांना सहाय्य करण्यासाठी प्रतिबंधात्मक आरोग्य तपासणी श्रेण्यांची रचना केली आहे.',
      disclaimer:
        'अस्वीकरण: योग्य आरोग्य तपासणी पॅकेज आणि वैयक्तिक तपासण्यांची निवड वैयक्तिक आरोग्य गरजा आणि पात्र वैद्यकीय मार्गदर्शनानुसार केली पाहिजे.',
      categories: [
        {
          id: 'routine-assessments',
          title: 'नियमित आरोग्य तपासणी',
          description: 'त्यांच्या मूलभूत आरोग्याबद्दल जागरूक राहण्यासाठी नियमित आरोग्य तपासणीचे नियोजन करणाऱ्या व्यक्ती.',
          imageKey: 'whoRoutine',
          imageAlt: 'सूर्यप्रकाशित घरातील शांत वातावरणात हसणारी निरोगी भारतीय व्यक्ती',
          imagePosition: 'center 22%',
        },
        {
          id: 'preventive-healthcare',
          title: 'प्रतिबंधात्मक आरोग्य सेवा इच्छुक',
          description:
            'प्रतिबंधात्मक आरोग्य सेवा आणि सुसंघटित नियतकालिक आरोग्य निरीक्षणात स्वारस्य असलेले लोक.',
          imageKey: 'whoPreventive',
          imageAlt: 'सूर्यप्रकाशित हिरव्या मार्गावर सकाळच्या उत्साही चालण्याचा आनंद घेणारे निरोगी भारतीय जोडपे',
          imagePosition: 'center 26%',
        },
        {
          id: 'senior-citizens',
          title: 'ज्येष्ठ नागरिक',
          description:
            'वयानुसार योग्य आरोग्य तपासणी आणि नियमित क्लिनिकल आढावा घेणारे ज्येष्ठ नागरिक.',
          imageKey: 'whoSenior',
          imageAlt: 'सकाळच्या नैसर्गिक बागेच्या प्रकाशात एकत्र हसणारे आनंदी भारतीय ज्येष्ठ जोडपे',
          imagePosition: 'center 22%',
        },
        {
          id: 'womens-preventive',
          title: 'महिला प्रतिबंधात्मक आरोग्य',
          description:
            'महिलांच्या स्वास्थ्याच्या गरजांनुसार प्रतिबंधात्मक आरोग्य तपासणी पर्यायांचा शोध घेणाऱ्या महिला.',
          imageKey: 'whoWomens',
          imageAlt: 'दैनंदिन स्वास्थ्य दर्शवणारी उज्ज्वल हवेशीर दिवाणखान्यात हसणारी भारतीय महिला',
          imagePosition: 'center 22%',
        },
      ],
    },
    whyChooseSection: {
      headingPrefix: 'उपचार PLUS ',
      headingHighlight: 'का निवडावे?',
      benefits: [
        {
          id: 'comprehensive-healthcare',
          title: 'सर्वसमावेशक आरोग्य सेवा',
          description: 'एकाच छताखाली वैद्यकीय सल्लामसलत आणि निदान सेवा.',
          icon: 'comprehensive',
        },
        {
          id: 'modern-infrastructure',
          title: 'आधुनिक निदान पायाभूत सुविधा',
          description: 'तंत्रज्ञानावर आधारित निदान सुविधा.',
          icon: 'infrastructure',
        },
        {
          id: 'patient-centred-care',
          title: 'रुग्ण-केंद्रित काळजी',
          description: 'वैयक्तिक लक्ष आणि रुग्ण-स्नेही संवाद.',
          icon: 'patientCentred',
        },
        {
          id: 'preventive-healthcare',
          title: 'प्रतिबंधात्मक आरोग्य सेवा',
          description: 'आरोग्य जागरूकता आणि लवकर मूल्यांकनावर लक्ष.',
          icon: 'preventive',
        },
      ],
    },
    ctaSection: {
      headingPrefix: 'उत्तम आरोग्याकडे एक ',
      headingHighlight: 'सक्रिय पाऊल टाका.',
      description:
        'आजच तुमची आरोग्य तपासणी बुक करा आणि प्रतिबंधात्मक आरोग्य सेवेकडे माहितीपूर्ण पाऊल टाका.',
      primaryCta: 'तपासणी बुक करा',
      secondaryCta: 'संपर्क साधा',
    },
  },

  hi: {
    breadcrumb: {
      homeLabel: 'होम',
      currentLabel: 'स्वास्थ्य जांच पैकेज',
    },
    hero: {
      eyebrow: 'स्वास्थ्य जांच पैकेज',
      headingLine1: 'स्वस्थ कल के लिए',
      headingLine2: 'निवारक देखभाल.',
      description:
        'आपके स्वास्थ्य की निगरानी करने, आपकी स्वास्थ्य आवश्यकताओं को समझने और निवारक स्वास्थ्य देखभाल के बारे में सूचित निर्णय लेने में मदद के लिए व्यापक और सुविचारित स्वास्थ्य जांच पैकेज.',
      primaryCta: 'जांच बुक करें',
      secondaryCta: 'पैकेज देखें',
      imageKey: 'heroFamily',
      imageAlt:
        'उपचार PLUS में निवारक पारिवारिक स्वास्थ्य सेवा का प्रतिनिधित्व करते हुए सुबह की हल्की धूप में मुस्कुराते खुश भारतीय माता-पिता और उनकी छोटी बेटी',
    },
    benefitsStrip: [
      { id: 'early-detection', label: 'प्रारंभिक पहचान', icon: 'earlyDetection' },
      { id: 'preventive-healthcare', label: 'निवारक स्वास्थ्य देखभाल', icon: 'preventiveCare' },
      { id: 'comprehensive-evaluation', label: 'व्यापक मूल्यांकन', icon: 'comprehensiveEval' },
      { id: 'suitable-categories', label: 'उपयुक्त पैकेज श्रेणियां', icon: 'packageCategories' },
      { id: 'planned-organized', label: 'नियोजित और सुव्यवस्थित', icon: 'plannedOrganized' },
      { id: 'medical-guidance', label: 'चिकित्सा मार्गदर्शन', icon: 'medicalGuidance' },
    ],
    packagesSection: {
      eyebrow: 'हमारे स्वास्थ्य पैकेज',
      headingPrefix: 'चुनें एक ',
      headingHighlight: 'स्वास्थ्य जांच पैकेज',
      description:
        'हमारी स्वास्थ्य जांच श्रेणियां देखें और अपनी स्वास्थ्य आवश्यकताओं के अनुकूल विकल्प खोजें. पैकेज की सामग्री और जांच को अंतिम रूप देने के बाद अपडेट किया जाएगा.',
      announcementNotice: 'पैकेज का विवरण और शामिल जांच जल्द ही घोषित की जाएंगी.',
      viewDetailsLabel: 'विवरण देखें',
      ctaLabel: 'पूछताछ करें',
      packages: [
        {
          id: 'basic-health-checkup',
          title: 'बेसिक हेल्थ चेक-अप',
          category: 'सामान्य निवारक स्वास्थ्य देखभाल',
          categoryLabel: 'सामान्य निवारक स्वास्थ्य देखभाल',
          shortDescription:
            'सामान्य स्वास्थ्य के नियमित मूल्यांकन की तलाश कर रहे व्यक्तियों के लिए डिज़ाइन की गई स्वास्थ्य जांच श्रेणी.',
          description:
            'सामान्य स्वास्थ्य के नियमित मूल्यांकन की तलाश कर रहे व्यक्तियों के लिए डिज़ाइन की गई स्वास्थ्य जांच श्रेणी.',
          fullDescription: [
            'बेसिक हेल्थ चेक-अप उन व्यक्तियों के लिए डिज़ाइन किया गया है जो अपनी सामान्य स्वास्थ्य स्थिति को समझना चाहते हैं और निवारक स्वास्थ्य देखभाल की दिशा में प्रारंभिक कदम उठाना चाहते हैं.',
            'यह नियमित स्वास्थ्य मूल्यांकन, संभावित स्वास्थ्य चिंताओं की पहचान करने और समय पर चिकित्सा मूल्यांकन को प्रोत्साहित करने पर केंद्रित है.',
          ],
          keyObjectives: [
            'सामान्य स्वास्थ्य स्थिति को समझना.',
            'नियमित स्वास्थ्य निगरानी का समर्थन करना.',
            'संभावित स्वास्थ्य चिंताओं की पहचान करना.',
            'निवारक स्वास्थ्य देखभाल को प्रोत्साहित करना.',
            'समय पर चिकित्सा परामर्श का समर्थन करना.',
          ],
          healthFocusAreas: [
            {
              id: 'basic-general-assessment',
              title: 'सामान्य स्वास्थ्य मूल्यांकन',
              description:
                'समग्र शारीरिक कल्याण और दैनिक स्वास्थ्य स्थिति की समीक्षा के लिए संरचित आधारभूत मूल्यांकन.',
              icon: 'stethoscope',
            },
            {
              id: 'basic-routine-indicators',
              title: 'नियमित स्वास्थ्य संकेतक',
              description:
                'बुनियादी स्वास्थ्य मानकों पर ध्यान जो नियमित नैदानिक समीक्षा में डॉक्टरों की सहायता करते हैं.',
              icon: 'clipboard',
            },
            {
              id: 'basic-general-wellness',
              title: 'सामान्य कल्याण मूल्यांकन',
              description:
                'व्यक्तियों को अपने स्वास्थ्य के प्रति जागरूक रहने में मदद करने के लिए दैनिक कल्याण का सहायक अवलोकन.',
              icon: 'sparkles',
            },
            {
              id: 'basic-preventive-monitoring',
              title: 'निवारक स्वास्थ्य निगरानी',
              description:
                'नियमित जांच को प्रोत्साहित करता है ताकि संभावित परिवर्तनों पर चिकित्सक के साथ समय रहते चर्चा की जा सके.',
              icon: 'shield',
            },
          ],
          suitableFor: 'नियमित स्वास्थ्य मूल्यांकन और निवारक स्वास्थ्य देखभाल में रुचि रखने वाले व्यक्ति.',
          highlights: [
            'नियमित सामान्य स्वास्थ्य मूल्यांकन पर केंद्रित',
            'समय पर निवारक चिकित्सा मूल्यांकन का समर्थन',
            'उपचार PLUS में एक ही छत के नीचे सुव्यवस्थित',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'इस पैकेज में शामिल जांच जल्द ही घोषित की जाएंगी.',
          preparationSummary:
            'तैयारी की आवश्यकताएं इस पैकेज के लिए अंतिम की गई जांच पर निर्भर करेंगी. कृपया विज़िट से पहले रिसेप्शन से निर्देशों की पुष्टि करें.',
          preparationGuidelines: [
            'विज़िट से पहले रिसेप्शन से बेसिक हेल्थ चेक-अप विवरण और वर्तमान उपलब्धता की पुष्टि करें.',
            'जांच सूची की पुष्टि होने के बाद रिसेप्शन से पूछें कि क्या किसी विशेष तैयारी की आवश्यकता है.',
            'यदि आपके पास पिछले स्वास्थ्य रिकॉर्ड या पर्चे हैं तो उन्हें साथ लाएं.',
            'किसी भी चल रही दवा या ज्ञात स्वास्थ्य स्थिति के बारे में हमारी नैदानिक टीम को सूचित करें.',
          ],
          faqs: [
            {
              id: 'basic-faq-1',
              question: 'बेसिक हेल्थ चेक-अप में क्या शामिल है?',
              answer:
                'बेसिक हेल्थ चेक-अप एक सामान्य निवारक स्वास्थ्य देखभाल श्रेणी है जिसे नियमित स्वास्थ्य मूल्यांकन, सामान्य स्वास्थ्य स्थिति की निगरानी और समय पर चिकित्सा मूल्यांकन का समर्थन करने के लिए डिज़ाइन किया गया है. केंद्र द्वारा अंतिम रूप देने के बाद विशिष्ट जांच विवरण प्रकाशित किए जाएंगे.',
            },
            {
              id: 'basic-faq-2',
              question: 'इस पैकेज पर कौन विचार कर सकता है?',
              answer:
                'नियमित स्वास्थ्य मूल्यांकन और निवारक स्वास्थ्य देखभाल की ओर प्रारंभिक कदम उठाने में रुचि रखने वाले व्यक्ति हमारी टीम के परामर्श से इस श्रेणी पर विचार कर सकते हैं.',
            },
            {
              id: 'basic-faq-3',
              question: 'क्या बेसिक हेल्थ चेक-अप के लिए मुझे अपॉइंटमेंट की आवश्यकता है?',
              answer:
                'हां. अपॉइंटमेंट अनुरोध सबमिट करने से हमारी रिसेप्शन टीम को पैकेज की उपलब्धता, अंतिम विवरण और आपकी विज़िट के लिए सुविधाजनक समय की पुष्टि करने में मदद मिलती है.',
            },
            {
              id: 'basic-faq-4',
              question: 'विज़िट से पहले मुझे कैसे तैयारी करनी चाहिए?',
              answer:
                'तैयारी की आवश्यकताएं इस पैकेज के लिए अंतिम की गई जांच पर निर्भर करती हैं. आपकी अपॉइंटमेंट की पुष्टि करते समय हमारी रिसेप्शन टीम आपकी विज़िट पर लागू सटीक निर्देश साझा करेगी.',
            },
            {
              id: 'basic-faq-5',
              question: 'अंतिम जांच विवरण कब उपलब्ध होंगे?',
              answer:
                'इस पैकेज में शामिल जांच जल्द ही घोषित की जाएंगी. आप अभी पूछताछ सबमिट कर सकते हैं और हमारी टीम नवीनतम पुष्टि की गई जानकारी साझा करेगी.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम परीक्षणों के अनुसार रिसेप्शन द्वारा पुष्ट',
          appointmentInfo: 'अपॉइंटमेंट अनुरोध रिसेप्शन द्वारा पुष्ट',
          ctaLabel: 'बेसिक हेल्थ चेक-अप के बारे में पूछताछ करें',
          visibility: 'public',
          serviceValue: 'Basic Health Check-up',
          icon: 'basic',
          imageKey: 'pkgBasic',
          imageAlt: 'बेसिक हेल्थ चेक-अप के लिए सुव्यवस्थित क्लिनिकल स्टेथोस्कोप और स्वास्थ्य जांच सूची',
          imagePosition: 'center center',
        },
        {
          id: 'comprehensive-health-checkup',
          title: 'कॉम्प्रिहेंसिव हेल्थ चेक-अप',
          category: 'व्यापक निवारक स्वास्थ्य देखभाल',
          categoryLabel: 'व्यापक निवारक स्वास्थ्य देखभाल',
          shortDescription:
            'सामान्य स्वास्थ्य का अधिक व्यापक अवलोकन प्रदान करने के लिए डिज़ाइन की गई विस्तृत स्वास्थ्य मूल्यांकन श्रेणी.',
          description:
            'सामान्य स्वास्थ्य का अधिक व्यापक अवलोकन प्रदान करने के लिए डिज़ाइन की गई विस्तृत स्वास्थ्य मूल्यांकन श्रेणी.',
          fullDescription: [
            'कॉम्प्रिहेंसिव हेल्थ चेक-अप एक नियोजित निवारक स्वास्थ्य मूल्यांकन के माध्यम से व्यक्ति के स्वास्थ्य का व्यापक अवलोकन प्रदान करने के लिए डिज़ाइन किया गया है.',
            'इसका उद्देश्य सामान्य स्वास्थ्य के विभिन्न पहलुओं के मूल्यांकन का समर्थन करना और उन क्षेत्रों की पहचान करना है जिन पर अधिक चिकित्सा ध्यान देने की आवश्यकता हो सकती है.',
          ],
          keyObjectives: [
            'अधिक व्यापक स्वास्थ्य मूल्यांकन.',
            'निवारक स्वास्थ्य मूल्यांकन.',
            'संभावित स्वास्थ्य चिंताओं की प्रारंभिक पहचान में सहायता.',
            'नियमित स्वास्थ्य निगरानी को प्रोत्साहित करना.',
            'सूचित चिकित्सा परामर्श का समर्थन करना.',
          ],
          healthFocusAreas: [
            {
              id: 'comp-general-eval',
              title: 'सामान्य स्वास्थ्य मूल्यांकन',
              description: 'प्रमुख दैनिक कल्याण आयामों में सामान्य शारीरिक स्वास्थ्य की व्यापक समीक्षा.',
              icon: 'stethoscope',
            },
            {
              id: 'comp-metabolic',
              title: 'मेटाबॉलिक स्वास्थ्य',
              description: 'नियोजित निवारक अवलोकन के हिस्से के रूप में प्रमुख मेटाबॉलिक स्वास्थ्य कारकों पर विचार करता है.',
              icon: 'activity',
            },
            {
              id: 'comp-organ-assessment',
              title: 'अंग-संबंधित स्वास्थ्य मूल्यांकन',
              description:
                'अंतिम रूप दिए जाने के अनुसार प्रमुख अंग-संबंधित स्वास्थ्य पहलुओं के संरचित मूल्यांकन का समर्थन करता है.',
              icon: 'clipboard',
            },
            {
              id: 'comp-wellness-indicators',
              title: 'सामान्य कल्याण संकेतक',
              description:
                'चिकित्सा फॉलो-अप के लिए समग्र कल्याण संकेतकों की स्पष्ट तस्वीर प्रदान करने में मदद करता है.',
              icon: 'sparkles',
            },
            {
              id: 'comp-preventive-healthcare',
              title: 'निवारक स्वास्थ्य देखभाल',
              description:
                'सक्रिय, आवधिक स्वास्थ्य मूल्यांकन और सूचित नैदानिक मार्गदर्शन को प्रोत्साहित करने के लिए डिज़ाइन किया गया.',
              icon: 'shield',
            },
          ],
          suitableFor: 'अधिक व्यापक निवारक स्वास्थ्य मूल्यांकन की तलाश कर रहे व्यक्ति.',
          highlights: [
            'व्यापक बहु-क्षेत्रीय निवारक स्वास्थ्य अवलोकन',
            'सूचित चिकित्सा परामर्श और फॉलो-अप का समर्थन',
            'उपचार PLUS में नियोजित मूल्यांकन समन्वित',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'पैकेज को अंतिम रूप देने के बाद पूर्ण जांच विवरण अपडेट किए जाएंगे.',
          preparationSummary: 'अंतिम जांच सूची के अनुसार तैयारी के निर्देश प्रदान किए जाएंगे.',
          preparationGuidelines: [
            'रिसेप्शन से अंतिम कॉम्प्रिहेंसिव हेल्थ चेक-अप समावेशन और समय की पुष्टि करें.',
            'प्रत्येक पुष्टि की गई जांच के लिए साझा किए गए विशिष्ट तैयारी निर्देशों का पालन करें.',
            'अनुरोध किए जाने पर पिछले डायग्नोस्टिक सारांश या मेडिकल रिकॉर्ड साथ लाएं.',
            'स्वास्थ्य सेवा टीम के साथ प्रासंगिक चिकित्सा इतिहास और वर्तमान दवाएं साझा करें.',
          ],
          faqs: [
            {
              id: 'comp-faq-1',
              question: 'कॉम्प्रिहेंसिव हेल्थ चेक-अप में क्या शामिल है?',
              answer:
                'यह श्रेणी सामान्य स्वास्थ्य, मेटाबॉलिक स्वास्थ्य, अंग-संबंधित पहलुओं और कल्याण संकेतकों को कवर करने वाले व्यापक निवारक स्वास्थ्य मूल्यांकन के लिए डिज़ाइन की गई है. पुष्टि के बाद अंतिम जांच सूची प्रकाशित की जाएगी.',
            },
            {
              id: 'comp-faq-2',
              question: 'इस पैकेज पर कौन विचार कर सकता है?',
              answer:
                'व्यापक निवारक स्वास्थ्य मूल्यांकन और संरचित सामान्य स्वास्थ्य अवलोकन की तलाश कर रहे व्यक्ति हमारी क्लिनिक टीम के साथ इस पैकेज पर चर्चा कर सकते हैं.',
            },
            {
              id: 'comp-faq-3',
              question: 'क्या मुझे पहले से अपॉइंटमेंट लेने की आवश्यकता है?',
              answer:
                'हां. पहले से अपॉइंटमेंट अनुरोध करने से हमारी रिसेप्शन टीम को उपलब्धता का समन्वय करने और आपकी विज़िट से पहले सभी अंतिम पैकेज विवरण स्पष्ट रूप से संप्रेषित करने में मदद मिलती है.',
            },
            {
              id: 'comp-faq-4',
              question: 'कॉम्प्रिहेंसिव हेल्थ चेक-अप के लिए मुझे कैसे तैयारी करनी चाहिए?',
              answer:
                'आपकी अपॉइंटमेंट के लिए पुष्टि की गई अंतिम जांच सूची के अनुसार तैयारी के निर्देश प्रदान किए जाएंगे, क्योंकि व्यक्तिगत जांच के बीच आवश्यकताएं भिन्न होती हैं.',
            },
            {
              id: 'comp-faq-5',
              question: 'शामिल जांचों की पूरी सूची कब उपलब्ध होगी?',
              answer:
                'पैकेज को अंतिम रूप देने के बाद पूर्ण जांच विवरण अपडेट किए जाएंगे. नवीनतम अपडेट के लिए कृपया हमारी रिसेप्शन टीम से पूछताछ करें.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम जांच सूची के अनुसार प्रदान किया जाता है',
          appointmentInfo: 'अपॉइंटमेंट अनुरोध रिसेप्शन द्वारा पुष्ट',
          ctaLabel: 'कॉम्प्रिहेंसिव हेल्थ चेक-अप के बारे में पूछताछ करें',
          visibility: 'public',
          serviceValue: 'Comprehensive Health Check-up',
          icon: 'comprehensive',
          imageKey: 'pkgComprehensive',
          imageAlt: 'उपचार PLUS में एक परिवार के साथ निवारक स्वास्थ्य जांच के बारे में चर्चा करते चिकित्सक',
          imagePosition: 'center 22%',
        },
        {
          id: 'diabetes-health-checkup',
          title: 'मधुमेह (डायबिटीज) स्वास्थ्य जांच',
          category: 'मधुमेह-संबंधित स्वास्थ्य मूल्यांकन',
          categoryLabel: 'मधुमेह-संबंधित स्वास्थ्य मूल्यांकन',
          shortDescription:
            'मधुमेह-संबंधित स्वास्थ्य मूल्यांकन पर केंद्रित एक समर्पित स्वास्थ्य जांच श्रेणी.',
          description:
            'मधुमेह-संबंधित स्वास्थ्य मूल्यांकन पर केंद्रित एक समर्पित स्वास्थ्य जांच श्रेणी.',
          fullDescription: [
            'डायबिटीज हेल्थ चेक-अप मधुमेह-संबंधित स्वास्थ्य मूल्यांकन और निगरानी के आसपास डिज़ाइन किया गया है.',
            'यह रक्त शर्करा-संबंधित स्वास्थ्य संकेतकों के मूल्यांकन और मधुमेह से जुड़े व्यापक स्वास्थ्य पहलुओं के समर्थन पर केंद्रित है.',
          ],
          keyObjectives: [
            'मधुमेह-संबंधित स्वास्थ्य निगरानी का समर्थन करना.',
            'नियमित स्वास्थ्य मूल्यांकन को प्रोत्साहित करना.',
            'मधुमेह-संबंधित स्वास्थ्य चिंताओं के मूल्यांकन का समर्थन करना.',
            'निवारक स्वास्थ्य देखभाल को बढ़ावा देना.',
            'उपयुक्त चिकित्सा फॉलो-अप को प्रोत्साहित करना.',
          ],
          healthFocusAreas: [
            {
              id: 'diab-glucose-assessment',
              title: 'रक्त शर्करा-संबंधित मूल्यांकन',
              description:
                'केंद्र द्वारा अंतिम रूप दिए जाने के अनुसार रक्त शर्करा-संबंधित स्वास्थ्य संकेतकों के मूल्यांकन पर समर्पित ध्यान.',
              icon: 'droplets',
            },
            {
              id: 'diab-monitoring',
              title: 'मधुमेह निगरानी',
              description:
                'मधुमेह-संबंधित स्वास्थ्य को ट्रैक करने वाले व्यक्तियों के लिए संरचित, आवधिक मूल्यांकन का समर्थन करता है.',
              icon: 'activity',
            },
            {
              id: 'diab-metabolic',
              title: 'मेटाबॉलिक स्वास्थ्य',
              description:
                'व्यापक मधुमेह-संबंधित कल्याण प्राथमिकताओं के साथ मेटाबॉलिक संतुलन पर विचार करता है.',
              icon: 'clipboard',
            },
            {
              id: 'diab-related-considerations',
              title: 'मधुमेह-संबंधित स्वास्थ्य पहलू',
              description:
                'उन संबंधित स्वास्थ्य क्षेत्रों के बारे में जागरूकता को प्रोत्साहित करता है जिनकी डॉक्टर आमतौर पर फॉलो-अप के दौरान समीक्षा करते हैं.',
              icon: 'stethoscope',
            },
            {
              id: 'diab-preventive',
              title: 'सामान्य निवारक स्वास्थ्य देखभाल',
              description: 'सुव्यवस्थित निवारक मूल्यांकन और समय पर नैदानिक मार्गदर्शन को बढ़ावा देता है.',
              icon: 'shield',
            },
          ],
          suitableFor: 'मधुमेह-संबंधित स्वास्थ्य मूल्यांकन और निगरानी में रुचि रखने वाले व्यक्ति.',
          highlights: [
            'मधुमेह-संबंधित स्वास्थ्य मूल्यांकन पर केंद्रित',
            'आवधिक निगरानी और चिकित्सा फॉलो-अप का समर्थन',
            'उपचार PLUS म्हसरूल, नासिक में समन्वित',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'मधुमेह-संबंधित जांच विवरण जल्द ही घोषित किए जाएंगे.',
          preparationSummary:
            'विशिष्ट तैयारी निर्देश अंतिम पैकेज में शामिल जांच पर निर्भर करेंगे.',
          preparationGuidelines: [
            'अपनी अपॉइंटमेंट से पहले रिसेप्शन से अंतिम मधुमेह स्वास्थ्य जांच विवरण की पुष्टि करें.',
            'भोजन या दवा में बदलाव मानने के बजाय जांच-विशिष्ट तैयारी निर्देशों के बारे में पूछें.',
            'किसी भी मधुमेह दवा या प्रासंगिक चिकित्सा इतिहास के बारे में चिकित्सा टीम को सूचित करें.',
            'रिसेप्शन द्वारा अनुरोध किए जाने पर पिछले ग्लूकोज रिकॉर्ड या मेडिकल रिपोर्ट साथ लाएं.',
          ],
          faqs: [
            {
              id: 'diab-faq-1',
              question: 'मधुमेह स्वास्थ्य जांच में क्या शामिल है?',
              answer:
                'यह पैकेज श्रेणी मधुमेह-संबंधित स्वास्थ्य मूल्यांकन, रक्त शर्करा-संबंधित संकेतकों की निगरानी और व्यापक संबंधित स्वास्थ्य पहलुओं की समीक्षा पर केंद्रित है. अंतिम रूप देने के बाद पुष्टि की गई जांच घोषित की जाएंगी.',
            },
            {
              id: 'diab-faq-2',
              question: 'इस पैकेज पर कौन विचार कर सकता है?',
              answer:
                'मधुमेह-संबंधित स्वास्थ्य मूल्यांकन, नियमित निगरानी और निवारक नैदानिक फॉलो-अप में रुचि रखने वाले व्यक्ति इस श्रेणी का पता लगाने पर विचार कर सकते हैं.',
            },
            {
              id: 'diab-faq-3',
              question: 'क्या विज़िट से पहले अपॉइंटमेंट लेना आवश्यक है?',
              answer:
                'हां. अपॉइंटमेंट अनुरोध सबमिट करने से हमारी रिसेप्शन टीम को पैकेज विवरण, शेड्यूलिंग और किसी भी लागू तैयारी निर्देश की पुष्टि करने में मदद मिलती है.',
            },
            {
              id: 'diab-faq-4',
              question: 'इस जांच के लिए मुझे कैसे तैयारी करनी चाहिए?',
              answer:
                'विशिष्ट तैयारी निर्देश अंतिम पैकेज में शामिल जांच पर निर्भर करते हैं. हमेशा रिसेप्शन से पुष्टि करें और चिकित्सा सलाह के बिना निर्धारित दवाओं में बदलाव न करें.',
            },
            {
              id: 'diab-faq-5',
              question: 'मधुमेह जांच सूची कब अंतिम की जाएगी?',
              answer:
                'क्लिनिक की स्वीकृति के बाद मधुमेह-संबंधित जांच विवरण जल्द ही घोषित किए जाएंगे. वर्तमान अपडेट के लिए हमारी टीम से संपर्क करें.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम जांच पर निर्भर करता है',
          appointmentInfo: 'अपॉइंटमेंट अनुरोध रिसेप्शन द्वारा पुष्ट',
          ctaLabel: 'मधुमेह स्वास्थ्य जांच के बारे में पूछताछ करें',
          visibility: 'public',
          serviceValue: 'Diabetes Health Check-up',
          icon: 'diabetes',
          imageKey: 'pkgDiabetes',
          imageAlt: 'स्वच्छ नैदानिक परामर्श सतह पर करीने से रखा गया ब्लड ग्लूकोज मीटर और टेस्टिंग स्ट्रिप्स',
          imagePosition: 'center center',
        },
        {
          id: 'cardiac-risk-assessment',
          title: 'हृदय जोखिम मूल्यांकन (कार्डियक रिस्क असेसमेंट)',
          category: 'हृदय एवं रक्तवाहिका स्वास्थ्य मूल्यांकन',
          categoryLabel: 'हृदय एवं रक्तवाहिका स्वास्थ्य मूल्यांकन',
          shortDescription:
            'हृदय स्वास्थ्य और संबंधित जोखिम कारकों के मूल्यांकन पर केंद्रित एक स्वास्थ्य मूल्यांकन श्रेणी.',
          description:
            'हृदय स्वास्थ्य और संबंधित जोखिम कारकों के मूल्यांकन पर केंद्रित एक स्वास्थ्य मूल्यांकन श्रेणी.',
          fullDescription: [
            'कार्डियक रिस्क असेसमेंट हृदय स्वास्थ्य और संबंधित जोखिम कारकों के मूल्यांकन का समर्थन करने के लिए डिज़ाइन किया गया है.',
            'यह प्रासंगिक स्वास्थ्य संकेतकों को समझने और बेहतर हृदय स्वास्थ्य जागरूकता के लिए समय पर चिकित्सा मूल्यांकन को प्रोत्साहित करने पर केंद्रित है.',
          ],
          keyObjectives: [
            'हृदय स्वास्थ्य जागरूकता को बढ़ावा देना.',
            'प्रासंगिक जोखिम कारकों के मूल्यांकन का समर्थन करना.',
            'निवारक हृदय स्वास्थ्य देखभाल को प्रोत्साहित करना.',
            'उपयुक्त चिकित्सा मूल्यांकन का समर्थन करना.',
            'नियमित स्वास्थ्य निगरानी को बढ़ावा देना.',
          ],
          healthFocusAreas: [
            {
              id: 'cardiac-cardiovascular',
              title: 'हृदय और रक्तवाहिका स्वास्थ्य',
              description: 'समग्र हृदय स्वास्थ्य संकेतकों की संरचित जागरूकता और मूल्यांकन का समर्थन करता है.',
              icon: 'heart',
            },
            {
              id: 'cardiac-bp-risk',
              title: 'रक्तचाप-संबंधित जोखिम कारक',
              description: 'रक्तचाप और संबंधित हृदय जोखिम पहलुओं की समीक्षा पर केंद्रित है.',
              icon: 'activity',
            },
            {
              id: 'cardiac-metabolic',
              title: 'मेटाबॉलिक स्वास्थ्य पहलू',
              description:
                'दीर्घकालिक हृदय और संवहनी कल्याण से संबंधित मेटाबॉलिक संकेतकों पर विचार करता है.',
              icon: 'clipboard',
            },
            {
              id: 'cardiac-heart-assessment',
              title: 'हृदय स्वास्थ्य मूल्यांकन',
              description:
                'समय पर नैदानिक मूल्यांकन और सुव्यवस्थित हृदय-केंद्रित निवारक फॉलो-अप को प्रोत्साहित करता है.',
              icon: 'stethoscope',
            },
            {
              id: 'cardiac-preventive',
              title: 'सामान्य निवारक देखभाल',
              description: 'लगातार निवारक स्वास्थ्य आदतों और आवधिक चिकित्सा समीक्षा को बढ़ावा देता है.',
              icon: 'shield',
            },
          ],
          suitableFor: 'अपने हृदय स्वास्थ्य और संबंधित जोखिम कारकों को समझने में रुचि रखने वाले व्यक्ति.',
          highlights: [
            'हृदय स्वास्थ्य जागरूकता पर केंद्रित',
            'हृदय-संबंधित जोखिम कारकों के मूल्यांकन का समर्थन',
            'समय पर निवारक चिकित्सा परामर्श के लिए मार्गदर्शन',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'हृदय मूल्यांकन जांच जल्द ही घोषित की जाएंगी.',
          preparationSummary: 'अंतिम की गई जांच के अनुसार निर्देश प्रदान किए जाएंगे.',
          preparationGuidelines: [
            'रिसेप्शन से अंतिम कार्डियक रिस्क असेसमेंट विवरण और उपलब्धता की पुष्टि करें.',
            'पुष्टि की गई जांच के लिए दिए गए सटीक तैयारी निर्देशों का पालन करें.',
            'रक्तचाप के इतिहास, हृदय के लक्षणों या चल रही दवाओं के बारे में चिकित्सा टीम को सूचित करें.',
            'उपलब्ध होने पर पिछली हृदय या सामान्य चिकित्सा रिपोर्ट साथ लाएं.',
          ],
          faqs: [
            {
              id: 'cardiac-faq-1',
              question: 'कार्डियक रिस्क असेसमेंट में क्या शामिल है?',
              answer:
                'यह श्रेणी हृदय स्वास्थ्य जागरूकता और प्रासंगिक हृदय-संबंधित जोखिम कारकों के मूल्यांकन का समर्थन करने के लिए डिज़ाइन की गई है. क्लिनिक द्वारा पैकेज को अंतिम रूप देने के बाद ही विशिष्ट जांच घोषित की जाएंगी.',
            },
            {
              id: 'cardiac-faq-2',
              question: 'इस पैकेज पर कौन विचार कर सकता है?',
              answer:
                'अपने हृदय स्वास्थ्य को समझने, संबंधित जोखिम कारकों की समीक्षा करने और निवारक हृदय स्वास्थ्य देखभाल अपनाने में रुचि रखने वाले व्यक्ति इस श्रेणी पर विचार कर सकते हैं.',
            },
            {
              id: 'cardiac-faq-3',
              question: 'क्या मुझे कार्डियक रिस्क असेसमेंट के लिए अपॉइंटमेंट की आवश्यकता है?',
              answer:
                'हां. कृपया अपॉइंटमेंट अनुरोध सबमिट करें ताकि हमारी रिसेप्शन टीम पैकेज की उपलब्धता, जांच विवरण और शेड्यूलिंग की पुष्टि कर सके.',
            },
            {
              id: 'cardiac-faq-4',
              question: 'विज़िट से पहले मुझे कैसे तैयारी करनी चाहिए?',
              answer:
                'आपकी विज़िट के लिए पुष्टि की गई अंतिम जांच के अनुसार तैयारी के निर्देश प्रदान किए जाएंगे. कृपया अपने डॉक्टर की सलाह के बिना निर्धारित हृदय या रक्तचाप की दवाएं बंद न करें.',
            },
            {
              id: 'cardiac-faq-5',
              question: 'हृदय जांच का विवरण कब घोषित किया जाएगा?',
              answer:
                'नैदानिक अंतिम रूप देने के तुरंत बाद हृदय मूल्यांकन जांच घोषित की जाएंगी. नवीनतम जानकारी के लिए हमारी रिसेप्शन टीम से संपर्क करें.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम जांच के अनुसार प्रदान किया जाता है',
          appointmentInfo: 'अपॉइंटमेंट अनुरोध रिसेप्शन द्वारा पुष्ट',
          ctaLabel: 'हृदय जोखिम मूल्यांकन के बारे में पूछताछ करें',
          visibility: 'public',
          serviceValue: 'Cardiac Risk Assessment',
          icon: 'cardiac',
          imageKey: 'pkgCardiac',
          imageAlt: 'हृदय जोखिम मूल्यांकन का समर्थन करने वाली कार्डियक ईसीजी मॉनिटर स्क्रीन के पास स्टेथोस्कोप',
          imagePosition: 'center center',
        },
        {
          id: 'senior-citizen-health-checkup',
          title: 'वरिष्ठ नागरिक स्वास्थ्य जांच',
          category: 'वरिष्ठ नागरिक निवारक स्वास्थ्य देखभाल',
          categoryLabel: 'वरिष्ठ नागरिक निवारक स्वास्थ्य देखभाल',
          shortDescription:
            'वरिष्ठ नागरिकों की स्वास्थ्य मूल्यांकन आवश्यकताओं के अनुरूप डिज़ाइन की गई निवारक स्वास्थ्य सेवा श्रेणी.',
          description:
            'वरिष्ठ नागरिकों की स्वास्थ्य मूल्यांकन आवश्यकताओं के अनुरूप डिज़ाइन की गई निवारक स्वास्थ्य सेवा श्रेणी.',
          fullDescription: [
            'वरिष्ठ नागरिक स्वास्थ्य जांच वृद्ध वयस्कों की सामान्य स्वास्थ्य मूल्यांकन आवश्यकताओं के अनुरूप डिज़ाइन की गई है.',
            'यह निवारक स्वास्थ्य मूल्यांकन, नियमित स्वास्थ्य निगरानी और उन स्वास्थ्य चिंताओं की पहचान करने पर जोर देती है जिन पर अधिक चिकित्सा ध्यान देने की आवश्यकता हो सकती है.',
          ],
          keyObjectives: [
            'आयु-संबंधित स्वास्थ्य मूल्यांकन का समर्थन करना.',
            'नियमित स्वास्थ्य निगरानी को प्रोत्साहित करना.',
            'निवारक स्वास्थ्य देखभाल को बढ़ावा देना.',
            'सामान्य स्वास्थ्य चिंताओं के मूल्यांकन का समर्थन करना.',
            'उपयुक्त चिकित्सा परामर्श को प्रोत्साहित करना.',
          ],
          healthFocusAreas: [
            {
              id: 'senior-general',
              title: 'सामान्य स्वास्थ्य मूल्यांकन',
              description: 'दैनिक स्वास्थ्य स्थिति और आयु-उपयुक्त निवारक मूल्यांकन पर व्यापक ध्यान.',
              icon: 'userCheck',
            },
            {
              id: 'senior-metabolic',
              title: 'मेटाबॉलिक स्वास्थ्य',
              description:
                'आवधिक निगरानी के दौरान वृद्ध वयस्कों के लिए प्रासंगिक प्रमुख मेटाबॉलिक पहलुओं की समीक्षा करता है.',
              icon: 'activity',
            },
            {
              id: 'senior-cardiovascular',
              title: 'हृदय और रक्तवाहिका स्वास्थ्य पहलू',
              description:
                'जीवन के बाद के चरणों में महत्वपूर्ण हृदय कल्याण संकेतकों के बारे में जागरूकता का समर्थन करता है.',
              icon: 'heart',
            },
            {
              id: 'senior-kidney-liver',
              title: 'किडनी और लिवर स्वास्थ्य पहलू',
              description:
                'महत्वपूर्ण अंगों की कल्याण प्राथमिकताओं पर विचार करता है जो निरंतर चिकित्सा परामर्श का मार्गदर्शन करने में मदद करते हैं.',
              icon: 'clipboard',
            },
            {
              id: 'senior-wellness',
              title: 'सामान्य कल्याण और निवारक देखभाल',
              description:
                'व्यक्तिगत वरिष्ठ आवश्यकताओं के अनुरूप आरामदायक, सुव्यवस्थित निवारक देखभाल को प्रोत्साहित करता है.',
              icon: 'shield',
            },
          ],
          suitableFor: 'नियमित निवारक स्वास्थ्य मूल्यांकन में रुचि रखने वाले वरिष्ठ नागरिक और वृद्ध वयस्क.',
          highlights: [
            'वृद्ध वयस्क निवारक देखभाल आवश्यकताओं के अनुरूप डिज़ाइन',
            'आरामदायक, सुव्यवस्थित नियमित निगरानी का समर्थन',
            'व्यक्तिगत स्वास्थ्य पर आधारित अनुरूप नैदानिक मार्गदर्शन',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'वरिष्ठ नागरिक स्वास्थ्य जांच परीक्षण जल्द ही घोषित किए जाएंगे.',
          preparationSummary:
            'चयनित जांच और व्यक्तिगत आवश्यकताओं के अनुसार तैयारी की आवश्यकताएं साझा की जाएंगी.',
          preparationGuidelines: [
            'रिसेप्शन से अंतिम वरिष्ठ नागरिक स्वास्थ्य जांच विवरण और पसंदीदा समय की पुष्टि करें.',
            'चयनित जांच के लिए साझा किए गए अनुरूप तैयारी निर्देशों का पालन करें.',
            'चल रही दवाओं की पूरी सूची और पिछले चिकित्सा सारांश साथ लाएं.',
            'यदि आपकी विज़िट के दौरान चलने-फिरने या आराम में सहायता उपयोगी हो तो टीम को सूचित करें.',
          ],
          faqs: [
            {
              id: 'senior-faq-1',
              question: 'वरिष्ठ नागरिक स्वास्थ्य जांच में क्या शामिल है?',
              answer:
                'यह श्रेणी वृद्ध वयस्क निवारक स्वास्थ्य देखभाल के अनुरूप डिज़ाइन की गई है, जिसमें सामान्य स्वास्थ्य मूल्यांकन, मेटाबॉलिक, हृदय, किडनी और लिवर स्वास्थ्य पहलुओं और नियमित निगरानी पर जोर दिया गया है. अंतिम होने पर सटीक जांच साझा की जाएंगी.',
            },
            {
              id: 'senior-faq-2',
              question: 'इस पैकेज पर कौन विचार कर सकता है?',
              answer:
                'नियमित निवारक स्वास्थ्य मूल्यांकन और नियमित नैदानिक समीक्षा में रुचि रखने वाले वरिष्ठ नागरिक और वृद्ध वयस्क व्यक्तिगत आवश्यकताओं और चिकित्सा मार्गदर्शन के आधार पर इस श्रेणी पर विचार कर सकते हैं.',
            },
            {
              id: 'senior-faq-3',
              question: 'क्या पहले से अपॉइंटमेंट लेना आवश्यक है?',
              answer:
                'हां. अपॉइंटमेंट अनुरोध करने से हमारी टीम को सुगम, आरामदायक विज़िट की व्यवस्था करने और पहले से सभी पैकेज विवरणों की पुष्टि करने में मदद मिलती है.',
            },
            {
              id: 'senior-faq-4',
              question: 'वरिष्ठ नागरिकों को इस जांच के लिए कैसे तैयारी करनी चाहिए?',
              answer:
                'चयनित जांच और व्यक्तिगत स्वास्थ्य आवश्यकताओं के अनुसार तैयारी की आवश्यकताएं साझा की जाती हैं. भोजन के समय या नियमित दवाओं में बदलाव करने से पहले कृपया रिसेप्शन से परामर्श करें.',
            },
            {
              id: 'senior-faq-5',
              question: 'जांच सूची कब अंतिम की जाएगी?',
              answer:
                'वरिष्ठ नागरिक स्वास्थ्य जांच परीक्षण जल्द ही घोषित किए जाएंगे. नवीनतम पैकेज विवरण और व्यक्तिगत मार्गदर्शन के लिए रिसेप्शन से संपर्क करें.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'चयनित जांच और आवश्यकताओं के अनुसार साझा',
          appointmentInfo: 'अपॉइंटमेंट अनुरोध रिसेप्शन द्वारा पुष्ट',
          ctaLabel: 'वरिष्ठ नागरिक स्वास्थ्य जांच के बारे में पूछताछ करें',
          visibility: 'public',
          serviceValue: 'Senior Citizen Health Check-up',
          icon: 'senior',
          imageKey: 'pkgSenior',
          imageAlt: 'निवारक स्वास्थ्य जांच विज़िट के दौरान एक वरिष्ठ दंपत्ति के साथ गर्मजोशी से बातचीत करते डॉक्टर',
          imagePosition: 'center 22%',
        },
        {
          id: 'womens-health-checkup',
          title: 'महिला स्वास्थ्य जांच (वुमेन्स हेल्थ चेक-अप)',
          category: 'महिला निवारक स्वास्थ्य देखभाल',
          categoryLabel: 'महिला निवारक स्वास्थ्य देखभाल',
          shortDescription:
            'महिलाओं की निवारक स्वास्थ्य देखभाल आवश्यकताओं पर केंद्रित एक समर्पित स्वास्थ्य जांच श्रेणी.',
          description:
            'महिलाओं की निवारक स्वास्थ्य देखभाल आवश्यकताओं पर केंद्रित एक समर्पित स्वास्थ्य जांच श्रेणी.',
          fullDescription: [
            'महिला स्वास्थ्य जांच महिलाओं की निवारक स्वास्थ्य देखभाल और सामान्य स्वास्थ्य मूल्यांकन का समर्थन करने के लिए डिज़ाइन की गई है.',
            'यह महिलाओं के कल्याण, सामान्य स्वास्थ्य मूल्यांकन और प्रासंगिक स्वास्थ्य चिंताओं के लिए समय पर चिकित्सा परामर्श को प्रोत्साहित करने पर केंद्रित है.',
          ],
          keyObjectives: [
            'महिलाओं की निवारक स्वास्थ्य देखभाल को बढ़ावा देना.',
            'नियमित स्वास्थ्य मूल्यांकन को प्रोत्साहित करना.',
            'सामान्य कल्याण मूल्यांकन का समर्थन करना.',
            'महिला स्वास्थ्य के प्रति जागरूकता बढ़ाना.',
            'उपयुक्त चिकित्सा परामर्श को प्रोत्साहित करना.',
          ],
          healthFocusAreas: [
            {
              id: 'womens-general',
              title: 'सामान्य स्वास्थ्य मूल्यांकन',
              description: 'दैनिक जीवन शक्ति और कल्याण का समर्थन करने वाले सामान्य स्वास्थ्य मानकों की बुनियादी समीक्षा.',
              icon: 'stethoscope',
            },
            {
              id: 'womens-wellness',
              title: 'महिला कल्याण',
              description: 'महिलाओं की निवारक स्वास्थ्य प्राथमिकताओं और समग्र कल्याण पर समर्पित ध्यान.',
              icon: 'sparkles',
            },
            {
              id: 'womens-thyroid-metabolic',
              title: 'थायरॉइड और मेटाबॉलिक स्वास्थ्य पहलू',
              description:
                'महिलाओं के निवारक मूल्यांकन के लिए प्रासंगिक थायरॉइड और मेटाबॉलिक कल्याण कारकों पर विचार करता है.',
              icon: 'activity',
            },
            {
              id: 'womens-preventive',
              title: 'सामान्य निवारक स्वास्थ्य देखभाल',
              description: 'सक्रिय आवधिक स्वास्थ्य जांच और सूचित चिकित्सा परामर्श का समर्थन करता है.',
              icon: 'shield',
            },
            {
              id: 'womens-age-appropriate',
              title: 'आयु-उपयुक्त स्वास्थ्य मूल्यांकन',
              description:
                'जीवन चरण की व्यक्तिगत स्वास्थ्य आवश्यकताओं के अनुरूप विचारशील मूल्यांकन को प्रोत्साहित करता है.',
              icon: 'userCheck',
            },
          ],
          suitableFor: 'निवारक स्वास्थ्य देखभाल और सामान्य स्वास्थ्य मूल्यांकन में रुचि रखने वाली महिलाएं.',
          highlights: [
            'महिलाओं की निवारक स्वास्थ्य देखभाल को समर्पित',
            'सामान्य, थायरॉइड और मेटाबॉलिक कल्याण जागरूकता का समर्थन',
            'सम्मानजनक, निजी परामर्श वातावरण',
          ],
          investigationCategories: [],
          includedInvestigations: [],
          investigationsPendingMessage: 'महिला स्वास्थ्य जांच परीक्षण जल्द ही घोषित किए जाएंगे.',
          preparationSummary: 'तैयारी के निर्देश अंतिम की गई जांच पर निर्भर करेंगे.',
          preparationGuidelines: [
            'रिसेप्शन से अंतिम महिला स्वास्थ्य जांच विवरण और उपलब्धता की पुष्टि करें.',
            'अपनी विज़िट से पहले अंतिम जांच पर लागू तैयारी निर्देशों के बारे में पूछें.',
            'अनुरोध किए जाने पर पिछली स्वास्थ्य रिपोर्ट या पर्चे साथ लाएं.',
            'चिकित्सा टीम के साथ प्रासंगिक चिकित्सा इतिहास और चल रही दवाएं साझा करें.',
          ],
          faqs: [
            {
              id: 'womens-faq-1',
              question: 'महिला स्वास्थ्य जांच में क्या शामिल है?',
              answer:
                'यह श्रेणी महिलाओं की निवारक स्वास्थ्य देखभाल, सामान्य स्वास्थ्य मूल्यांकन, थायरॉइड और मेटाबॉलिक पहलुओं और आयु-उपयुक्त कल्याण मूल्यांकन का समर्थन करने के लिए डिज़ाइन की गई है. क्लिनिक की स्वीकृति के बाद अंतिम जांच प्रकाशित की जाएंगी.',
            },
            {
              id: 'womens-faq-2',
              question: 'इस पैकेज पर कौन विचार कर सकता है?',
              answer:
                'निवारक स्वास्थ्य देखभाल, नियमित कल्याण मूल्यांकन और आयु-उपयुक्त सामान्य स्वास्थ्य मूल्यांकन में रुचि रखने वाली महिलाएं हमारी टीम के परामर्श से इस श्रेणी पर विचार कर सकती हैं.',
            },
            {
              id: 'womens-faq-3',
              question: 'क्या विज़िट से पहले अपॉइंटमेंट लेना आवश्यक है?',
              answer:
                'हां. अपॉइंटमेंट अनुरोध सबमिट करने से हमारी रिसेप्शन टीम को आपकी विज़िट से पहले पैकेज विवरण, शेड्यूलिंग और किसी भी तैयारी मार्गदर्शन की पुष्टि करने में मदद मिलती है.',
            },
            {
              id: 'womens-faq-4',
              question: 'इस जांच के लिए मुझे कैसे तैयारी करनी चाहिए?',
              answer:
                'तैयारी के निर्देश पैकेज में शामिल अंतिम जांच पर निर्भर करेंगे. आपकी अपॉइंटमेंट की पुष्टि करते समय हमारी रिसेप्शन टीम सटीक मार्गदर्शन प्रदान करेगी.',
            },
            {
              id: 'womens-faq-5',
              question: 'महिला स्वास्थ्य जांच के विवरण कब उपलब्ध होंगे?',
              answer:
                'महिला स्वास्थ्य जांच परीक्षण जल्द ही घोषित किए जाएंगे. नवीनतम पुष्टि की गई जानकारी के लिए कृपया हमारी टीम से संपर्क करें.',
            },
          ],
          price: null,
          availability: null,
          preparationStatus: 'अंतिम की गई जांच पर निर्भर',
          appointmentInfo: 'अपॉइंटमेंट अनुरोध रिसेप्शन द्वारा पुष्ट',
          ctaLabel: 'महिला स्वास्थ्य जांच के बारे में पूछताछ करें',
          visibility: 'public',
          serviceValue: "Women's Health Check-up",
          icon: 'womens',
          imageKey: 'pkgWomens',
          imageAlt: 'महिला स्वास्थ्य जांच के लिए एक वयस्क महिला रोगी से परामर्श करती महिला डॉक्टर',
          imagePosition: 'center 20%',
        },
      ],
    },
    journeySection: {
      eyebrow: 'स्वास्थ्य जांच अनुभव',
      headingPrefix: 'आपकी ',
      headingHighlight: 'स्वास्थ्य जांच यात्रा',
      description:
        'सही स्वास्थ्य जांच श्रेणी की पुष्टि करने और उपयुक्त नैदानिक मार्गदर्शन प्राप्त करने में आपकी सहायता करने के लिए डिज़ाइन की गई एक स्पष्ट, सुव्यवस्थित प्रक्रिया.',
      footnote:
        'शामिल जांच और परामर्श चरण रिसेप्शन के साथ पुष्टि की गई विशिष्ट स्वास्थ्य जांच श्रेणी पर निर्भर करते हैं.',
      steps: [
        {
          id: 'choose-package',
          stepNumber: '01',
          title: 'अपना पैकेज चुनें',
          description: 'उपलब्ध स्वास्थ्य जांच श्रेणियां देखें.',
          icon: 'choose',
        },
        {
          id: 'confirm-appointment',
          stepNumber: '02',
          title: 'अपनी अपॉइंटमेंट की पुष्टि करें',
          description: 'पैकेज विवरण और उपलब्धता की पुष्टि करने के लिए हमारी रिसेप्शन टीम से संपर्क करें.',
          icon: 'confirm',
        },
        {
          id: 'visit-centre',
          stepNumber: '03',
          title: 'हमारे केंद्र पर आएं',
          description: 'पुष्टि की गई स्वास्थ्य सेवाओं के लिए उपचार PLUS पर आएं.',
          icon: 'visit',
        },
        {
          id: 'medical-guidance',
          stepNumber: '04',
          title: 'चिकित्सा मार्गदर्शन',
          description: 'अपने परामर्श और जांच के आधार पर उपयुक्त मार्गदर्शन प्राप्त करें.',
          icon: 'guidance',
        },
      ],
    },
    diagnosticSupportSection: {
      eyebrow: 'डायग्नोस्टिक सहायता',
      headingPrefix: 'स्वास्थ्य सेवा और डायग्नोस्टिक सहायता ',
      headingHighlight: 'एक ही छत के नीचे',
      description:
        'सुव्यवस्थित स्वास्थ्य मूल्यांकन में सहायता के लिए उपचार PLUS चिकित्सा परामर्श और डायग्नोस्टिक सेवाओं को एक साथ लाता है.',
      scopeNote:
        'नीचे सूचीबद्ध डायग्नोस्टिक सेवाएं परिचालन कार्यक्रम और लागू स्वीकृतियों के अधीन उपचार PLUS में उपलब्ध और नियोजित क्षमताओं को दर्शाती हैं. हर स्वास्थ्य जांच पैकेज में हर डायग्नोस्टिक सेवा शामिल नहीं है.',
      ctaLabel: 'सेवा देखें',
      services: [
        {
          id: 'laboratory-investigations',
          title: 'प्रयोगशाला जांच',
          description:
            'निवारक स्क्रीनिंग और नैदानिक निगरानी का समर्थन करने के लिए सुव्यवस्थित पैथोलॉजी और नियमित रक्त जांच.',
          availability: 'operational',
          detailHref: '/services/pathology-lab',
          imageKey: 'diagLab',
          imageAlt: 'प्रयोगशाला उपकरणों के पास लेबल की गई रक्त जांच ट्यूब संभालते पैथोलॉजी विशेषज्ञ',
          imagePosition: 'center center',
        },
        {
          id: 'ultrasonography-usg',
          title: 'अल्ट्रासोनोग्राफी (USG)',
          description:
            'चिकित्सकीय रूप से संकेतित आंतरिक अंग मूल्यांकन का समर्थन करने के लिए नॉन-इनवेसिव अल्ट्रासाउंड इमेजिंग परीक्षण.',
          availability: 'operational',
          detailHref: '/services/ultrasonography',
          imageKey: 'diagUsg',
          imageAlt: 'उपचार PLUS में आधुनिक अल्ट्रासोनोग्राफी कंसोल और जांच कक्ष',
          imagePosition: 'center center',
        },
        {
          id: 'digital-xray',
          title: 'एक्स-रे',
          description:
            'छाती, ऑर्थोपेडिक और सामान्य डायग्नोस्टिक मूल्यांकन में सहायता के लिए एक्स-रे इमेजिंग.',
          availability: 'operational',
          detailHref: '/services/x-ray',
          imageKey: 'diagXray',
          imageAlt: 'डायग्नोस्टिक इमेजिंग के लिए तैयार आधुनिक एक्स-रे रेडियोग्राफी सुइट',
          imagePosition: 'center center',
        },
        {
          id: 'ecg-2d-echo',
          title: 'ईसीजी और 2D इकोकार्डियोग्राफी',
          description:
            'हृदय मूल्यांकन का समर्थन करने वाली कार्डियक इलेक्ट्रिकल रिदम रिकॉर्डिंग और अल्ट्रासाउंड हृदय मूल्यांकन.',
          availability: 'planned',
          detailHref: '/services/ecg',
          imageKey: 'diagEcgEcho',
          imageAlt: '2D इकोकार्डियोग्राफी कार्डियक अल्ट्रासाउंड मॉनिटर और डायग्नोस्टिक ट्रांसड्यूसर',
          imagePosition: 'center center',
        },
        {
          id: 'pft',
          title: 'पल्मोनरी फंक्शन टेस्ट (PFT)',
          description:
            'फेफड़ों की क्षमता मापने और वायुमार्ग स्वास्थ्य मूल्यांकन में सहायता के लिए श्वसन स्पायरोमेट्री मूल्यांकन.',
          availability: 'planned',
          detailHref: '/services/pulmonary-function-test',
          imageKey: 'diagPft',
          imageAlt: 'पल्मोनरी फंक्शन टेस्ट स्पायरोमीटर और श्वसन डायग्नोस्टिक चार्ट डिस्प्ले',
          imagePosition: 'center center',
        },
      ],
    },
    preparationSection: {
      eyebrow: 'तैयारी और मार्गदर्शन',
      headingPrefix: 'तैयारी दिशानिर्देश और ',
      headingHighlight: 'महत्वपूर्ण जानकारी',
      leftCard: {
        title: 'आपकी स्वास्थ्य जांच से पहले',
        points: [
          'रिसेप्शन से चयनित पैकेज की पुष्टि करें.',
          'अपनी विज़िट से पहले तैयारी की आवश्यकताओं के बारे में पूछें.',
          'व्यक्तिगत जांच के लिए दिए गए निर्देशों का पालन करें.',
          'अनुरोध किए जाने पर पिछली मेडिकल रिपोर्ट साथ लाएं.',
          'चिकित्सा टीम को प्रासंगिक चिकित्सा इतिहास और दवाओं के बारे में सूचित करें.',
        ],
      },
      rightCard: {
        title: 'महत्वपूर्ण जानकारी',
        points: [
          'विभिन्न जांचों के बीच तैयारी की आवश्यकताएं भिन्न हो सकती हैं.',
          'कुछ जांचों के लिए विशिष्ट तैयारी की आवश्यकता हो सकती है.',
          'पैकेज सामग्री को अंतिम रूप देने के बाद सूचित किया जाएगा.',
          'नैदानिक आवश्यकताओं के आधार पर अतिरिक्त जांच की सलाह दी जा सकती है.',
          'यदि आपको अपनी अपॉइंटमेंट से पहले सहायता की आवश्यकता है तो रिसेप्शन से संपर्क करें.',
        ],
      },
    },
    whoShouldExploreSection: {
      eyebrow: 'यह किसके लिए है?',
      headingPrefix: 'ये पैकेज ',
      headingHighlight: 'किन्हें देखने चाहिए?',
      description:
        'जीवन के विभिन्न चरणों में व्यक्तियों और परिवारों का समर्थन करने के लिए निवारक स्वास्थ्य जांच श्रेणियां तैयार की गई हैं.',
      disclaimer:
        'अस्वीकरण: उपयुक्त स्वास्थ्य जांच पैकेज और व्यक्तिगत जांच का चयन व्यक्तिगत स्वास्थ्य आवश्यकताओं और योग्य चिकित्सा मार्गदर्शन के आधार पर किया जाना चाहिए.',
      categories: [
        {
          id: 'routine-assessments',
          title: 'नियमित स्वास्थ्य मूल्यांकन',
          description:
            'अपने आधारभूत स्वास्थ्य के प्रति जागरूक रहने के लिए नियमित स्वास्थ्य मूल्यांकन की योजना बना रहे व्यक्ति.',
          imageKey: 'whoRoutine',
          imageAlt: 'धूप से रोशन घर के शांत वातावरण में मुस्कुराते स्वस्थ भारतीय वयस्क',
          imagePosition: 'center 22%',
        },
        {
          id: 'preventive-healthcare',
          title: 'निवारक स्वास्थ्य देखभाल साधक',
          description: 'निवारक स्वास्थ्य देखभाल और सुव्यवस्थित आवधिक स्वास्थ्य निगरानी में रुचि रखने वाले लोग.',
          imageKey: 'whoPreventive',
          imageAlt: 'धूप से रोशन हरे रास्ते पर सक्रिय सुबह की सैर का आनंद लेते स्वस्थ भारतीय दंपत्ति',
          imagePosition: 'center 26%',
        },
        {
          id: 'senior-citizens',
          title: 'वरिष्ठ नागरिक',
          description: 'आयु-उपयुक्त स्वास्थ्य मूल्यांकन और नियमित नैदानिक समीक्षा तलाश रहे वरिष्ठ नागरिक.',
          imageKey: 'whoSenior',
          imageAlt: 'सुबह की प्राकृतिक बगीचे की रोशनी में एक साथ मुस्कुराते खुश भारतीय वरिष्ठ दंपत्ति',
          imagePosition: 'center 22%',
        },
        {
          id: 'womens-preventive',
          title: 'महिला निवारक स्वास्थ्य',
          description:
            'महिलाओं की कल्याण आवश्यकताओं के अनुरूप निवारक स्वास्थ्य जांच विकल्प तलाश रही महिलाएं.',
          imageKey: 'whoWomens',
          imageAlt: 'दैनिक कल्याण को दर्शाती एक उज्ज्वल हवादार बैठक में मुस्कुराती भारतीय महिला',
          imagePosition: 'center 22%',
        },
      ],
    },
    whyChooseSection: {
      headingPrefix: 'उपचार PLUS ',
      headingHighlight: 'क्यों चुनें?',
      benefits: [
        {
          id: 'comprehensive-healthcare',
          title: 'व्यापक स्वास्थ्य देखभाल',
          description: 'एक ही छत के नीचे चिकित्सा परामर्श और डायग्नोस्टिक सेवाएं.',
          icon: 'comprehensive',
        },
        {
          id: 'modern-infrastructure',
          title: 'आधुनिक डायग्नोस्टिक बुनियादी ढांचा',
          description: 'प्रौद्योगिकी-समर्थित डायग्नोस्टिक सुविधाएं.',
          icon: 'infrastructure',
        },
        {
          id: 'patient-centred-care',
          title: 'रोगी-केंद्रित देखभाल',
          description: 'व्यक्तिगत ध्यान और रोगी-अनुकूल संवाद.',
          icon: 'patientCentred',
        },
        {
          id: 'preventive-healthcare',
          title: 'निवारक स्वास्थ्य देखभाल',
          description: 'स्वास्थ्य जागरूकता और प्रारंभिक मूल्यांकन पर ध्यान.',
          icon: 'preventive',
        },
      ],
    },
    ctaSection: {
      headingPrefix: 'बेहतर स्वास्थ्य की ओर एक ',
      headingHighlight: 'सक्रिय कदम बढ़ाएं.',
      description:
        'आज ही अपनी स्वास्थ्य जांच बुक करें और निवारक स्वास्थ्य देखभाल की दिशा में एक सूचित कदम उठाएं.',
      primaryCta: 'जांच बुक करें',
      secondaryCta: 'संपर्क करें',
    },
  },
};

export function getLocalizedDiagnosticAvailabilityLabel(
  availability: DiagnosticSupportAvailability,
  language: SiteLanguage
): string {
  return HEALTH_PACKAGES_UI_LABELS_BY_LANG[language].availabilityLabels[availability];
}

export function getLocalizedVisibleHealthPackages(
  language: SiteLanguage
): OfficialHealthPackage[] {
  return HEALTH_PACKAGES_PAGE_CONTENT_BY_LANG[language].packagesSection.packages.filter(
    (pkg) => pkg.visibility === 'public'
  );
}

export function getLocalizedPackageFieldValue(
  value: string | null | undefined,
  language: SiteLanguage
): string {
  const trimmed = value?.trim();
  return trimmed ? trimmed : PACKAGE_DETAILS_MODAL_COPY_BY_LANG[language].toBeAnnounced;
}

export function getLocalizedPackageInvestigationCountLabel(
  pkg: OfficialHealthPackage,
  language: SiteLanguage
): string {
  const copy = PACKAGE_DETAILS_MODAL_COPY_BY_LANG[language];
  const categorizedCount = pkg.investigationCategories.reduce(
    (sum, cat) => sum + cat.investigations.length,
    0
  );
  const totalCount = categorizedCount > 0 ? categorizedCount : pkg.includedInvestigations.length;
  if (totalCount === 0) {
    return copy.toBeAnnounced;
  }
  return `${totalCount} ${totalCount === 1 ? copy.investigationSingular : copy.investigationPlural}`;
}
