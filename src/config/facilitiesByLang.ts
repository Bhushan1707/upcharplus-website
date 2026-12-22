import type { SiteLanguage } from '../context/LanguageContext';
import {
  FACILITIES_PAGE_CONTENT,
  type ComfortFeatureCardItem,
  type ConsultationHighlightItem,
  type DiagnosticFacilityCardItem,
  type FacilityQuickNavItem,
  type FacilityStatus,
  type PatientJourneyStepItem,
  type SafetyStandardItem,
} from './facilitiesData';

export interface FacilitiesPageLocaleContent {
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
    imageAlt: string;
  };
  quickNav: {
    ariaLabel: string;
    availabilityNote: string;
    items: FacilityQuickNavItem[];
  };
  experienceSection: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    subEyebrow: string;
    subHeadingLine1: string;
    subHeadingLine2: string;
    subDescription: string;
    imageAlt: string;
    highlights: ConsultationHighlightItem[];
  };
  diagnosticFacilitiesSection: {
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    statusFootnote: string;
    cards: DiagnosticFacilityCardItem[];
  };
  comfortSection: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    images: {
      waitingAreaAlt: string;
      receptionAlt: string;
      pharmacyAlt: string;
    };
    cards: ComfortFeatureCardItem[];
  };
  daycareSection: {
    eyebrow: string;
    heading: string;
    status: FacilityStatus;
    description: string;
    infoNotice: string;
    imageAlt: string;
  };
  safetySection: {
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    standards: SafetyStandardItem[];
  };
  journeySection: {
    headingPrefix: string;
    headingHighlight: string;
    steps: PatientJourneyStepItem[];
  };
  ctaSection: {
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
}

export interface FacilitiesUiLabels {
  breadcrumbAriaLabel: string;
  detailsButton: string;
  stepPrefix: string;
  statusLabels: Record<FacilityStatus, string>;
}

export const FACILITIES_UI_LABELS_BY_LANG: Record<SiteLanguage, FacilitiesUiLabels> = {
  en: {
    breadcrumbAriaLabel: 'Breadcrumb',
    detailsButton: 'Details',
    stepPrefix: 'STEP',
    statusLabels: {
      operational: 'Operational',
      planned: 'Planned · Subject to availability',
      unavailable: 'Currently unavailable',
    },
  },
  mr: {
    breadcrumbAriaLabel: 'ब्रेडक्रंब',
    detailsButton: 'तपशील',
    stepPrefix: 'टप्पा',
    statusLabels: {
      operational: 'कार्यरत',
      planned: 'नियोजित · उपलब्धतेनुसार',
      unavailable: 'सध्या अनुपलब्ध',
    },
  },
  hi: {
    breadcrumbAriaLabel: 'ब्रेडक्रंब',
    detailsButton: 'विवरण',
    stepPrefix: 'चरण',
    statusLabels: {
      operational: 'संचालित',
      planned: 'नियोजित · उपलब्धता के अधीन',
      unavailable: 'फिलहाल अनुपलब्ध',
    },
  },
};

export const FACILITIES_PAGE_CONTENT_BY_LANG: Record<SiteLanguage, FacilitiesPageLocaleContent> = {
  en: {
    breadcrumb: { ...FACILITIES_PAGE_CONTENT.breadcrumb },
    hero: { ...FACILITIES_PAGE_CONTENT.hero },
    quickNav: {
      ...FACILITIES_PAGE_CONTENT.quickNav,
      items: FACILITIES_PAGE_CONTENT.quickNav.items.map((item) => ({ ...item })),
    },
    experienceSection: {
      ...FACILITIES_PAGE_CONTENT.experienceSection,
      highlights: FACILITIES_PAGE_CONTENT.experienceSection.highlights.map((item) => ({ ...item })),
    },
    diagnosticFacilitiesSection: {
      ...FACILITIES_PAGE_CONTENT.diagnosticFacilitiesSection,
      cards: FACILITIES_PAGE_CONTENT.diagnosticFacilitiesSection.cards.map((card) => ({ ...card })),
    },
    comfortSection: {
      ...FACILITIES_PAGE_CONTENT.comfortSection,
      images: { ...FACILITIES_PAGE_CONTENT.comfortSection.images },
      cards: FACILITIES_PAGE_CONTENT.comfortSection.cards.map((card) => ({ ...card })),
    },
    daycareSection: { ...FACILITIES_PAGE_CONTENT.daycareSection },
    safetySection: {
      ...FACILITIES_PAGE_CONTENT.safetySection,
      standards: FACILITIES_PAGE_CONTENT.safetySection.standards.map((std) => ({ ...std })),
    },
    journeySection: {
      ...FACILITIES_PAGE_CONTENT.journeySection,
      steps: FACILITIES_PAGE_CONTENT.journeySection.steps.map((step) => ({ ...step })),
    },
    ctaSection: { ...FACILITIES_PAGE_CONTENT.ctaSection },
  },

  mr: {
    breadcrumb: {
      homeLabel: 'मुख्यपृष्ठ',
      currentLabel: 'आमच्या सुविधा',
    },
    hero: {
      eyebrow: 'आमच्या सुविधा',
      headingLine1: 'आधुनिक सुविधा.',
      headingLine2: 'विचारपूर्वक डिझाइन केलेली सेवा.',
      description:
        'वैद्यकीय सल्लामसलत, निदान तपासण्या आणि रुग्ण सेवेला सहाय्य करण्यासाठी डिझाइन केलेले आरामदायी आणि सुसंघटित आरोग्य सेवा वातावरण.',
      primaryCta: 'अपॉइंटमेंट बुक करा',
      secondaryCta: 'आमचे केंद्र पहा',
      imageAlt:
        'उज्ज्वल आधुनिक क्लिनिक रिसेप्शन डेस्क आणि इनडोअर रोपांसह सूर्यप्रकाशित रुग्ण प्रतीक्षालय',
    },
    quickNav: {
      ariaLabel: 'सुविधा जलद नेव्हिगेशन',
      availabilityNote: '*काही सुविधा आणि सेवा कार्यरत उपलब्धतेनुसार असतील.',
      items: [
        {
          id: 'consultation-rooms',
          label: 'सल्लामसलत कक्ष',
          targetSectionId: 'consultation-rooms',
          icon: 'consultation',
        },
        {
          id: 'diagnostic-imaging',
          label: 'निदान इमेजिंग',
          targetSectionId: 'diagnostic-facilities',
          icon: 'imaging',
        },
        {
          id: 'laboratory',
          label: 'प्रयोगशाळा',
          targetSectionId: 'laboratory-area',
          icon: 'laboratory',
        },
        {
          id: 'ecg-cardiac',
          label: 'ईसीजी आणि हृदय तपासणी',
          targetSectionId: 'ecg-cardiac',
          icon: 'cardiac',
        },
        {
          id: 'pharmacy',
          label: 'फार्मसी',
          targetSectionId: 'patient-comfort',
          icon: 'pharmacy',
        },
        {
          id: 'reception',
          label: 'स्वागत कक्ष',
          targetSectionId: 'patient-comfort',
          icon: 'reception',
        },
        {
          id: 'waiting-area',
          label: 'प्रतीक्षा कक्ष',
          targetSectionId: 'patient-comfort',
          icon: 'waiting',
        },
        {
          id: 'day-care-facilities',
          label: 'डे-केअर सुविधा',
          targetSectionId: 'day-care-facilities',
          icon: 'daycare',
          hasAsterisk: true,
        },
      ],
    },
    experienceSection: {
      eyebrow: 'उपचार PLUS अनुभव',
      headingPrefix: 'तुमच्या ',
      headingHighlight: 'आरोग्य प्रवासाभोवती डिझाइन केलेले',
      description:
        'रुग्ण नोंदणीपासून ते सल्लामसलत आणि निदान तपासण्यांपर्यंत, आमचे केंद्र रुग्ण आणि कुटुंबांना सुसंघटित आणि आरामदायी अनुभव देण्यासाठी नियोजित केले आहे.',
      subEyebrow: 'वैयक्तिकृत वैद्यकीय सेवा',
      subHeadingLine1: 'समर्पित वैद्यकीय',
      subHeadingLine2: 'सल्लामसलत कक्ष',
      subDescription:
        'वैद्यकीय सल्लामसलत, उपचार चर्चा आणि क्लिनिकल मूल्यांकनास सहाय्य करण्यासाठी डिझाइन केलेली खाजगी, सुसंघटित जागा.',
      imageAlt:
        'तपासणी बेड, डॉक्टरांचे डेस्क आणि स्टेथोस्कोप असलेला स्वच्छ, उज्ज्वल खाजगी वैद्यकीय सल्लामसलत कक्ष',
      highlights: [
        {
          id: 'private-consultation',
          title: 'खाजगी सल्लामसलत कक्ष',
          icon: 'private',
        },
        {
          id: 'patient-focused',
          title: 'रुग्ण-केंद्रित वातावरण',
          icon: 'patient',
        },
        {
          id: 'clinical-assessment',
          title: 'सुसंघटित क्लिनिकल मूल्यांकन',
          icon: 'clinical',
        },
      ],
    },
    diagnosticFacilitiesSection: {
      headingPrefix: 'निदान सुविधा ',
      headingHighlight: 'एकाच छताखाली',
      description:
        'योग्य उपकरणे आणि सुसंघटित रुग्ण अनुभवासह निदान तपासण्यांसाठी समर्पित कक्ष.',
      statusFootnote:
        'वेळ निश्चित करण्यापूर्वी सुविधेची उपलब्धता कळवली जाते. नियमित निदान सेवा लागू मान्यतांच्या अधीन राहून काटेकोरपणे चालवल्या जातात.',
      cards: [
        {
          id: 'ultrasound-imaging',
          anchorId: 'diagnostic-imaging',
          title: 'अल्ट्रासाऊंड आणि इमेजिंग कक्ष',
          description:
            'अल्ट्रासाऊंड तपासण्या आणि इतर लागू इमेजिंग तपासण्यांसाठी समर्पित कक्ष.',
          imageKey: 'ultrasoundRoom',
          imageAlt:
            'आधुनिक अल्ट्रासाऊंड इमेजिंग सिस्टम आणि तपासणी बेडसह समर्पित अल्ट्रासोनोग्राफी तपासणी कक्ष',
          icon: 'ultrasound',
          row: 1,
          status: 'planned',
          serviceValue: 'Ultrasonography (USG)',
        },
        {
          id: 'laboratory-investigation',
          anchorId: 'laboratory-area',
          title: 'प्रयोगशाळा तपासणी विभाग',
          description: 'निदान तपासण्यांसाठी स्वच्छ आणि सुसंघटित प्रयोगशाळा व्यवस्था.',
          imageKey: 'laboratoryArea',
          imageAlt:
            'लेबल केलेल्या नमुना नळ्या, सूक्ष्मदर्शक आणि निदान उपकरणांसह स्वच्छ पॅथॉलॉजी प्रयोगशाळा कार्यक्षेत्र',
          icon: 'laboratory',
          row: 1,
          status: 'planned',
          serviceValue: 'Laboratory Services',
        },
        {
          id: 'digital-xray-facility',
          anchorId: 'digital-xray-facility',
          title: 'एक्स-रे सुविधा',
          description:
            'विविध वैद्यकीय आणि ऑर्थोपेडिक तपासण्यांसाठी एक्स-रे सेवा.',
          imageKey: 'digitalXray',
          imageAlt:
            'इमेजिंग डिटेक्टर आणि स्वच्छ क्लिनिकल फ्लोअरसह आधुनिक एक्स-रे रेडिओग्राफी सुइट',
          icon: 'xray',
          row: 1,
          status: 'planned',
          serviceValue: 'X-ray',
        },
        {
          id: 'ecg-cardiac-facilities',
          anchorId: 'ecg-cardiac',
          title: 'ईसीजी आणि हृदय निदान सुविधा',
          description:
            'ईसीजी आणि लागू हृदय मूल्यांकन सेवांसाठी समर्पित निदान सुविधा.',
          imageKey: 'ecgCardiac',
          imageAlt:
            'ईसीजी इलेक्ट्रोड लीड्ससह थेट हृदय ताल दर्शवणारे इलेक्ट्रोकार्डिओग्राफी मॉनिटर',
          icon: 'ecg',
          row: 2,
          status: 'planned',
          serviceValue: 'ECG & 2D Echo',
        },
        {
          id: 'pulmonary-function-testing',
          anchorId: 'pft-facility',
          title: 'पल्मोनरी फंक्शन टेस्टिंग (PFT)',
          description: 'श्वसन कार्याच्या मूल्यांकनासाठी समर्पित व्यवस्था.',
          imageKey: 'pftArea',
          imageAlt:
            'तपासणी कक्षातील क्लिनिकल स्पायरोमेट्री उपकरण आणि श्वसन प्रवाह-आकारमान निदान डिस्प्ले',
          icon: 'pft',
          row: 2,
          status: 'planned',
          serviceValue: 'Pulmonary Function Test (PFT)',
        },
      ],
    },
    comfortSection: {
      eyebrow: 'रुग्ण आराम आणि सोय',
      headingLine1: 'आराम, मार्गदर्शन आणि',
      headingLine2: 'सुविधाजनक सेवा',
      description:
        'रुग्ण नोंदणी, स्वागत कक्ष सहाय्य आणि निवडक आरोग्य सेवांच्या सुलभ उपलब्धतेसह प्रत्येक भेट सुसंघटित आणि आरामदायी करण्याचा आमचा प्रयत्न आहे.',
      images: {
        waitingAreaAlt:
          'आरामदायी आसनव्यवस्था आणि इनडोअर रोपांसह शांत, नैसर्गिक प्रकाशमान रुग्ण प्रतीक्षालय आणि क्लिनिक कॉरिडॉर',
        receptionAlt:
          'सूर्यप्रकाशित लॉबीमधील आधुनिक उबदार लाकडी क्लिनिक स्वागत आणि रुग्ण नोंदणी कक्ष',
        pharmacyAlt:
          'प्रकाशाचे रॅक आणि रुग्ण काउंटर असलेले सुसंघटित इन-हाऊस फार्मसी कक्ष',
      },
      cards: [
        {
          id: 'reception-registration',
          anchorId: 'reception-desk',
          title: 'स्वागत कक्ष आणि रुग्ण नोंदणी',
          icon: 'reception',
          status: 'planned',
        },
        {
          id: 'comfortable-waiting',
          anchorId: 'waiting-area',
          title: 'आरामदायी प्रतीक्षा क्षेत्र',
          icon: 'waiting',
          status: 'planned',
        },
        {
          id: 'patient-guidance',
          anchorId: 'patient-guidance',
          title: 'रुग्ण मार्गदर्शन आणि अपॉइंटमेंट सहाय्य',
          icon: 'guidance',
          status: 'planned',
        },
        {
          id: 'pharmacy-facility',
          anchorId: 'pharmacy-facility',
          title: 'फार्मसी सुविधा',
          icon: 'pharmacy',
          status: 'planned',
        },
      ],
    },
    daycareSection: {
      eyebrow: 'अतिरिक्त काळजी',
      heading: 'डे-केअर सुविधा',
      status: 'planned',
      description:
        'उपचार PLUS योग्य वैद्यकीय देखरेख, सहाय्य आणि अल्पकालीन उपचारांची आवश्यकता असलेल्या रुग्णांसाठी क्लिनिकल योग्यता, कर्मचारी उपलब्धता आणि लागू मान्यतांच्या अधीन राहून डे-केअर आरोग्य सुविधा देण्याची योजना आखत आहे.',
      infoNotice: 'उपलब्धता आणि सेवा कार्यरत स्थिती व लागू मान्यतांच्या अधीन आहेत.',
      imageAlt:
        'आधुनिक ॲडजस्टेबल बेड आणि सौम्य नैसर्गिक खिडकीच्या प्रकाशासह स्वच्छ, उज्ज्वल डे-केअर निरीक्षण रुग्ण कक्ष',
    },
    safetySection: {
      headingPrefix: 'सुरक्षा, स्वच्छता आणि ',
      headingHighlight: 'गुणवत्ता मानके',
      description:
        'स्वच्छ, सुसंघटित आणि रुग्ण-स्नेही आरोग्य सेवा वातावरण राखण्याचा आमचा प्रयत्न आहे.',
      standards: [
        {
          id: 'infection-control',
          title: 'संसर्ग नियंत्रण पद्धती',
          icon: 'infection',
        },
        {
          id: 'regular-sanitization',
          title: 'नियमित सॅनिटायझेशन',
          icon: 'sanitization',
        },
        {
          id: 'standard-safety-protocols',
          title: 'मानक सुरक्षा नियम',
          icon: 'protocols',
        },
        {
          id: 'clean-hygienic-spaces',
          title: 'स्वच्छ आणि आरोग्यदायी परिसर',
          icon: 'hygiene',
        },
        {
          id: 'quality-service-standards',
          title: 'गुणवत्तापूर्ण सेवा मानके',
          icon: 'quality',
        },
      ],
    },
    journeySection: {
      headingPrefix: 'प्रत्येक टप्प्यावर ',
      headingHighlight: 'विचारपूर्वक अनुभव',
      steps: [
        {
          stepNumber: '01',
          id: 'step-book-appointment',
          title: 'अपॉइंटमेंट बुक करा',
          description: 'तुम्हाला हवी असलेली सेवा निवडा आणि अपॉइंटमेंटची विनंती करा.',
          icon: 'book',
        },
        {
          stepNumber: '02',
          id: 'step-registration-guidance',
          title: 'नोंदणी आणि मार्गदर्शन',
          description: 'आमच्या टीमच्या मदतीने नोंदणी पूर्ण करा.',
          icon: 'registration',
        },
        {
          stepNumber: '03',
          id: 'step-consultation',
          title: 'सल्लामसलत (आवश्यक असल्यास)',
          description: 'तपासणी आणि सल्ल्यासाठी आमच्या वैद्यकीय टीमचा सल्ला घ्या.',
          icon: 'consultation',
        },
        {
          stepNumber: '04',
          id: 'step-diagnostic-investigation',
          title: 'निदान तपासणी',
          description: 'आमच्या निदान सुविधांमध्ये सुचवलेल्या तपासण्या करून घ्या.',
          icon: 'diagnostic',
        },
        {
          stepNumber: '05',
          id: 'step-reports-next-steps',
          title: 'अहवाल आणि पुढील पावले',
          description: 'सल्ल्यानुसार तुमचे अहवाल आणि पुढील मार्गदर्शन मिळवा.',
          icon: 'reports',
        },
      ],
    },
    ctaSection: {
      headingPrefix: 'तुमचे आरोग्य. ',
      headingHighlight: 'आमचे प्राधान्य.',
      description:
        'अपॉइंटमेंट सहाय्य आणि उपलब्ध सुविधांबद्दल माहितीसाठी आमच्या टीमशी संपर्क साधा.',
      primaryCta: 'अपॉइंटमेंट बुक करा',
      secondaryCta: 'संपर्क साधा',
    },
  },

  hi: {
    breadcrumb: {
      homeLabel: 'होम',
      currentLabel: 'हमारी सुविधाएं',
    },
    hero: {
      eyebrow: 'हमारी सुविधाएं',
      headingLine1: 'आधुनिक सुविधाएं.',
      headingLine2: 'सोच-समझकर डिज़ाइन की गई देखभाल.',
      description:
        'चिकित्सा परामर्श, डायग्नोस्टिक जांच और रोगी देखभाल में सहायता के लिए तैयार एक आरामदायक और सुव्यवस्थित स्वास्थ्य सेवा वातावरण.',
      primaryCta: 'अपॉइंटमेंट बुक करें',
      secondaryCta: 'हमारा केंद्र देखें',
      imageAlt:
        'इनडोर पौधों के साथ उज्ज्वल आधुनिक क्लिनिक रिसेप्शन डेस्क और धूप से रोशन प्रतीक्षा कक्ष',
    },
    quickNav: {
      ariaLabel: 'सुविधाएं त्वरित नेविगेशन',
      availabilityNote: '*कुछ सुविधाएं और सेवाएं परिचालन उपलब्धता के अधीन हैं.',
      items: [
        {
          id: 'consultation-rooms',
          label: 'परामर्श कक्ष',
          targetSectionId: 'consultation-rooms',
          icon: 'consultation',
        },
        {
          id: 'diagnostic-imaging',
          label: 'डायग्नोस्टिक इमेजिंग',
          targetSectionId: 'diagnostic-facilities',
          icon: 'imaging',
        },
        {
          id: 'laboratory',
          label: 'प्रयोगशाला',
          targetSectionId: 'laboratory-area',
          icon: 'laboratory',
        },
        {
          id: 'ecg-cardiac',
          label: 'ईसीजी और हृदय जांच',
          targetSectionId: 'ecg-cardiac',
          icon: 'cardiac',
        },
        {
          id: 'pharmacy',
          label: 'फार्मेसी',
          targetSectionId: 'patient-comfort',
          icon: 'pharmacy',
        },
        {
          id: 'reception',
          label: 'स्वागत कक्ष',
          targetSectionId: 'patient-comfort',
          icon: 'reception',
        },
        {
          id: 'waiting-area',
          label: 'प्रतीक्षा क्षेत्र',
          targetSectionId: 'patient-comfort',
          icon: 'waiting',
        },
        {
          id: 'day-care-facilities',
          label: 'डे-केयर सुविधाएं',
          targetSectionId: 'day-care-facilities',
          icon: 'daycare',
          hasAsterisk: true,
        },
      ],
    },
    experienceSection: {
      eyebrow: 'उपचार PLUS अनुभव',
      headingPrefix: 'आपकी ',
      headingHighlight: 'स्वास्थ्य यात्रा के अनुरूप डिज़ाइन',
      description:
        'रोगी पंजीकरण से लेकर परामर्श और डायग्नोस्टिक जांच तक, हमारा केंद्र रोगियों और परिवारों को सुव्यवस्थित और आरामदायक अनुभव प्रदान करने के लिए नियोजित है.',
      subEyebrow: 'व्यक्तिगत चिकित्सा देखभाल',
      subHeadingLine1: 'समर्पित चिकित्सा',
      subHeadingLine2: 'परामर्श कक्ष',
      subDescription:
        'चिकित्सा परामर्श, उपचार चर्चा और नैदानिक मूल्यांकन में सहयोग के लिए डिज़ाइन किए गए निजी और सुव्यवस्थित कक्ष.',
      imageAlt:
        'परीक्षा बेड, डॉक्टर डेस्क और स्टेथोस्कोप के साथ स्वच्छ, रोशन निजी चिकित्सा परामर्श कक्ष',
      highlights: [
        {
          id: 'private-consultation',
          title: 'निजी परामर्श स्थान',
          icon: 'private',
        },
        {
          id: 'patient-focused',
          title: 'रोगी-केंद्रित वातावरण',
          icon: 'patient',
        },
        {
          id: 'clinical-assessment',
          title: 'सुव्यवस्थित नैदानिक मूल्यांकन',
          icon: 'clinical',
        },
      ],
    },
    diagnosticFacilitiesSection: {
      headingPrefix: 'डायग्नोस्टिक सुविधाएं ',
      headingHighlight: 'एक ही छत के नीचे',
      description:
        'उपयुक्त उपकरणों और सुव्यवस्थित रोगी अनुभव के साथ डायग्नोस्टिक जांच के लिए समर्पित कक्ष.',
      statusFootnote:
        'शेड्यूल करने से पहले सुविधा की उपलब्धता की पुष्टि की जाती है. विनियमित डायग्नोस्टिक सेवाएं लागू स्वीकृतियों के अधीन संचालित होती हैं.',
      cards: [
        {
          id: 'ultrasound-imaging',
          anchorId: 'diagnostic-imaging',
          title: 'अल्ट्रासाउंड और इमेजिंग कक्ष',
          description: 'अल्ट्रासाउंड जांच और अन्य लागू इमेजिंग परीक्षणों के लिए समर्पित कक्ष.',
          imageKey: 'ultrasoundRoom',
          imageAlt:
            'आधुनिक अल्ट्रासाउंड इमेजिंग सिस्टम और जांच बेड के साथ समर्पित अल्ट्रासोनोग्राफी कक्ष',
          icon: 'ultrasound',
          row: 1,
          status: 'planned',
          serviceValue: 'Ultrasonography (USG)',
        },
        {
          id: 'laboratory-investigation',
          anchorId: 'laboratory-area',
          title: 'प्रयोगशाला जांच क्षेत्र',
          description: 'डायग्नोस्टिक जांच के लिए स्वच्छ और सुव्यवस्थित प्रयोगशाला व्यवस्था.',
          imageKey: 'laboratoryArea',
          imageAlt:
            'लेबल की गई सैंपल ट्यूब, माइक्रोस्कोप और डायग्नोस्टिक उपकरणों के साथ स्वच्छ पैथोलॉजी प्रयोगशाला',
          icon: 'laboratory',
          row: 1,
          status: 'planned',
          serviceValue: 'Laboratory Services',
        },
        {
          id: 'digital-xray-facility',
          anchorId: 'digital-xray-facility',
          title: 'एक्स-रे सुविधा',
          description: 'विभिन्न चिकित्सा और ऑर्थोपेडिक जांच के लिए एक्स-रे सेवाएं.',
          imageKey: 'digitalXray',
          imageAlt: 'इमेजिंग डिटेक्टर और स्वच्छ फर्श वाला आधुनिक एक्स-रे सुइट',
          icon: 'xray',
          row: 1,
          status: 'planned',
          serviceValue: 'X-ray',
        },
        {
          id: 'ecg-cardiac-facilities',
          anchorId: 'ecg-cardiac',
          title: 'ईसीजी और हृदय निदान सुविधाएं',
          description: 'ईसीजी और लागू हृदय मूल्यांकन सेवाओं के लिए समर्पित डायग्नोस्टिक सुविधाएं.',
          imageKey: 'ecgCardiac',
          imageAlt: 'ईसीजी इलेक्ट्रोड लीड्स के साथ लाइव हृदय गति दिखाता मॉनिटर',
          icon: 'ecg',
          row: 2,
          status: 'planned',
          serviceValue: 'ECG & 2D Echo',
        },
        {
          id: 'pulmonary-function-testing',
          anchorId: 'pft-facility',
          title: 'पल्मोनरी फंक्शन टेस्टिंग (PFT)',
          description: 'श्वसन कार्य मूल्यांकन के लिए समर्पित व्यवस्था.',
          imageKey: 'pftArea',
          imageAlt: 'परीक्षण कक्ष में क्लिनिकल स्पाइरोमेट्री उपकरण और श्वसन डायग्नोस्टिक डिस्प्ले',
          icon: 'pft',
          row: 2,
          status: 'planned',
          serviceValue: 'Pulmonary Function Test (PFT)',
        },
      ],
    },
    comfortSection: {
      eyebrow: 'रोगी आराम और सुविधा',
      headingLine1: 'आराम, मार्गदर्शन और',
      headingLine2: 'सुविधाजनक सेवाएं',
      description:
        'रोगी पंजीकरण, स्वागत कक्ष सहायता और चयनित स्वास्थ्य सेवाओं तक सुगम पहुंच के साथ हर विज़िट को सुव्यवस्थित और आरामदायक बनाना हमारा लक्ष्य है.',
      images: {
        waitingAreaAlt:
          'आरामदायक बैठने की व्यवस्था और इनडोर पौधों के साथ शांत, प्राकृतिक रोशनी वाला प्रतीक्षा क्षेत्र',
        receptionAlt: 'धूप से रोशन लॉबी में आधुनिक क्लिनिक स्वागत और रोगी पंजीकरण डेस्क',
        pharmacyAlt: 'रोशन अलमारियों और रोगी काउंटर के साथ सुव्यवस्थित इन-हाउस फार्मेसी',
      },
      cards: [
        {
          id: 'reception-registration',
          anchorId: 'reception-desk',
          title: 'स्वागत कक्ष और रोगी पंजीकरण',
          icon: 'reception',
          status: 'planned',
        },
        {
          id: 'comfortable-waiting',
          anchorId: 'waiting-area',
          title: 'आरामदायक प्रतीक्षा क्षेत्र',
          icon: 'waiting',
          status: 'planned',
        },
        {
          id: 'patient-guidance',
          anchorId: 'patient-guidance',
          title: 'रोगी मार्गदर्शन और अपॉइंटमेंट सहायता',
          icon: 'guidance',
          status: 'planned',
        },
        {
          id: 'pharmacy-facility',
          anchorId: 'pharmacy-facility',
          title: 'फार्मेसी सुविधा',
          icon: 'pharmacy',
          status: 'planned',
        },
      ],
    },
    daycareSection: {
      eyebrow: 'अतिरिक्त देखभाल',
      heading: 'डे-केयर सुविधाएं',
      status: 'planned',
      description:
        'उपचार PLUS नैदानिक उपयुक्तता, स्टाफ और लागू स्वीकृतियों के अधीन उचित चिकित्सा निगरानी, सहायता और अल्पकालिक उपचार की आवश्यकता वाले रोगियों के लिए डे-केयर स्वास्थ्य सुविधाएं प्रदान करने की योजना बना रहा है.',
      infoNotice: 'उपलब्धता और सेवाएं परिचालन उपलब्धता और लागू स्वीकृतियों के अधीन हैं.',
      imageAlt:
        'आधुनिक एडजस्टेबल बेड और प्राकृतिक रोशनी वाला स्वच्छ, उज्ज्वल डे-केयर निरीक्षण रोगी कक्ष',
    },
    safetySection: {
      headingPrefix: 'सुरक्षा, स्वच्छता और ',
      headingHighlight: 'गुणवत्ता मानक',
      description: 'हमारा उद्देश्य एक स्वच्छ, सुव्यवस्थित और रोगी-अनुकूल स्वास्थ्य सेवा वातावरण बनाए रखना है.',
      standards: [
        {
          id: 'infection-control',
          title: 'संक्रमण नियंत्रण अभ्यास',
          icon: 'infection',
        },
        {
          id: 'regular-sanitization',
          title: 'नियमित सैनिटाइजेशन',
          icon: 'sanitization',
        },
        {
          id: 'standard-safety-protocols',
          title: 'मानक सुरक्षा प्रोटोकॉल',
          icon: 'protocols',
        },
        {
          id: 'clean-hygienic-spaces',
          title: 'स्वच्छ और स्वास्थ्यकर स्थान',
          icon: 'hygiene',
        },
        {
          id: 'quality-service-standards',
          title: 'गुणवत्तापूर्ण सेवा मानक',
          icon: 'quality',
        },
      ],
    },
    journeySection: {
      headingPrefix: 'हर कदम पर ',
      headingHighlight: 'सराहनीय अनुभव',
      steps: [
        {
          stepNumber: '01',
          id: 'step-book-appointment',
          title: 'अपॉइंटमेंट बुक करें',
          description: 'अपनी आवश्यक सेवा चुनें और अपॉइंटमेंट का अनुरोध करें.',
          icon: 'book',
        },
        {
          stepNumber: '02',
          id: 'step-registration-guidance',
          title: 'पंजीकरण और मार्गदर्शन',
          description: 'हमारी टीम के सहयोग से पंजीकरण पूरा करें.',
          icon: 'registration',
        },
        {
          stepNumber: '03',
          id: 'step-consultation',
          title: 'परामर्श (यदि आवश्यक हो)',
          description: 'मूल्यांकन और सलाह के लिए हमारी चिकित्सा टीम से परामर्श करें.',
          icon: 'consultation',
        },
        {
          stepNumber: '04',
          id: 'step-diagnostic-investigation',
          title: 'डायग्नोस्टिक जांच',
          description: 'हमारी डायग्नोस्टिक सुविधाओं में अनुशंसित परीक्षण कराएं.',
          icon: 'diagnostic',
        },
        {
          stepNumber: '05',
          id: 'step-reports-next-steps',
          title: 'रिपोर्ट और अगले कदम',
          description: 'परामर्श के अनुसार अपनी रिपोर्ट और आगे का मार्गदर्शन प्राप्त करें.',
          icon: 'reports',
        },
      ],
    },
    ctaSection: {
      headingPrefix: 'आपका स्वास्थ्य. ',
      headingHighlight: 'हमारी प्राथमिकता.',
      description: 'अपॉइंटमेंट सहायता और उपलब्ध सुविधाओं की जानकारी के लिए हमारी टीम से जुड़ें.',
      primaryCta: 'अपॉइंटमेंट बुक करें',
      secondaryCta: 'संपर्क करें',
    },
  },
};

export function getLocalizedFacilityStatusLabel(
  status: FacilityStatus,
  language: SiteLanguage
): string {
  return FACILITIES_UI_LABELS_BY_LANG[language].statusLabels[status];
}

export function getLocalizedDiagnosticFacilitiesByRow(
  row: 1 | 2,
  language: SiteLanguage
): DiagnosticFacilityCardItem[] {
  return FACILITIES_PAGE_CONTENT_BY_LANG[language].diagnosticFacilitiesSection.cards.filter(
    (card) => card.row === row
  );
}
