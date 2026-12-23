import bannerInteriorImg from '../assets/images/about_banner_interior_1797148702993.webp';
import consultationRoomImg from '../assets/images/about_consultation_room_1797148699557.webp';
import compassionateHandsImg from '../assets/images/about_compassionate_hands_1797148702418.webp';
import clinicCorridorImg from '../assets/images/about_clinic_corridor_1797148702510.webp';
import ctaStethoscopeImg from '../assets/images/about_cta_stethoscope_1797148702454.webp';

export type AboutLanguage = 'en' | 'mr' | 'hi';

export interface PhilosophyStepItem {
  number: string;
  label: string;
  description: string;
  icon: 'listen' | 'evaluate' | 'diagnose' | 'treat' | 'followup';
}

export interface FocusAreaItem {
  id: string;
  title: string;
  description: string;
  icon: 'patient' | 'diagnostic' | 'safety' | 'preventive';
}

export interface CoreValueItem {
  id: string;
  title: string;
  description: string;
  icon: 'care' | 'integrity' | 'reliability' | 'awareness';
}

export interface DifferenceFeatureItem {
  id: string;
  title: string;
  description: string;
  icon: 'roof' | 'organized' | 'integrated' | 'families';
}

export interface AboutLocaleContent {
  langLabel: string;
  banner: {
    breadcrumbHome: string;
    breadcrumbCurrent: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    imageAlt: string;
  };
  whoWeAre: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    tagline: string;
    paragraphs: [string, string, string, string];
    imageAlt: string;
  };
  visionMission: {
    visionTitle: string;
    visionText: string;
    missionTitle: string;
    missionPoints: string[];
  };
  philosophy: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    steps: PhilosophyStepItem[];
  };
  focusAreas: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    items: FocusAreaItem[];
  };
  coreValues: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    items: CoreValueItem[];
    imageAlt: string;
  };
  difference: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    items: DifferenceFeatureItem[];
    imageAlt: string;
  };
  cta: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    primaryButton: string;
    secondaryButton: string;
    imageAlt: string;
  };
}

export const ABOUT_IMAGES = {
  bannerInterior: bannerInteriorImg,
  consultationRoom: consultationRoomImg,
  compassionateHands: compassionateHandsImg,
  clinicCorridor: clinicCorridorImg,
  ctaStethoscope: ctaStethoscopeImg,
} as const;

export const ABOUT_MOTION_CONFIG = {
  headingDuration: 0.95,
  textDuration: 0.7,
  imageDuration: 1.15,
  cardDuration: 0.85,
  featureDuration: 0.65,
  stagger: 0.1,
  cardStagger: 0.14,
  hoverDuration: 0.3,
  headingEase: 'power4.out',
  standardEase: 'power3.out',
  imageEase: 'power2.out',
  scrollTrigger: {
    start: 'top 88%',
    once: true,
  },
} as const;

export const ABOUT_CONTENT_BY_LANG: Record<AboutLanguage, AboutLocaleContent> = {
  en: {
    langLabel: 'EN',
    banner: {
      breadcrumbHome: 'Home',
      breadcrumbCurrent: 'About Us',
      headingPrefix: 'About ',
      headingHighlight: 'Upchar PLUS',
      description:
        'Comprehensive healthcare, advanced diagnostics and personalized care under one roof.',
      imageAlt:
        'Bright modern outpatient polyclinic reception desk and sunlit waiting area with glass partitions and indoor plants',
    },
    whoWeAre: {
      eyebrow: 'WHO WE ARE',
      headingPrefix: 'Comprehensive Healthcare with ',
      headingHighlight: 'Diagnostic Support.',
      tagline: 'Professional. Ethical. Patient-friendly.',
      paragraphs: [
        'Upchar PLUS Polyclinic & Diagnostic Centre is established with the objective of providing comprehensive healthcare services in a professional, ethical and patient-friendly environment.',
        'Our focus is on integrating medical consultation with diagnostic support to facilitate appropriate evaluation and management of various health conditions.',
        'We emphasize clinical assessment, evidence-based medical practice, diagnostic support, preventive healthcare and continuity of patient care.',
        'Our goal is to become a trusted healthcare destination for individuals and families in Nashik.',
      ],
      imageAlt:
        'Clean modern physician consultation room with desk, stethoscope, teal examination couch and natural daylight',
    },
    visionMission: {
      visionTitle: 'Our Vision',
      visionText:
        'To become a trusted healthcare destination in Nashik, recognized for clinical excellence, reliable diagnostics, compassionate patient care and professional medical services.',
      missionTitle: 'Our Mission',
      missionPoints: [
        'To provide accessible and quality healthcare under one roof.',
        'To promote early diagnosis and preventive healthcare.',
        'To provide reliable diagnostic investigations.',
        'To offer personalized medical consultation and treatment.',
        'To maintain high standards of hygiene, safety and patient care.',
        'To create awareness about healthy lifestyles and disease prevention.',
      ],
    },
    philosophy: {
      headingPrefix: 'Our Healthcare ',
      headingHighlight: 'Philosophy',
      subtitle:
        'We believe healthcare is not limited to treating an illness. It involves understanding the patient as a whole.',
      steps: [
        {
          number: '1',
          label: 'Listen',
          description: "Understand the patient's symptoms, history and concerns.",
          icon: 'listen',
        },
        {
          number: '2',
          label: 'Evaluate',
          description: 'Perform appropriate clinical assessments and investigations.',
          icon: 'evaluate',
        },
        {
          number: '3',
          label: 'Diagnose',
          description: 'Establish a diagnosis using clinical expertise and diagnostic support.',
          icon: 'diagnose',
        },
        {
          number: '4',
          label: 'Treat',
          description: "Provide individualized treatment according to the patient's needs.",
          icon: 'treat',
        },
        {
          number: '5',
          label: 'Follow Up',
          description: 'Support patients through monitoring, follow-up and preventive guidance.',
          icon: 'followup',
        },
      ],
    },
    focusAreas: {
      headingPrefix: 'Our Key ',
      headingHighlight: 'Focus Areas',
      subtitle: 'An organized, patient-centred approach to comprehensive healthcare and diagnostics.',
      items: [
        {
          id: 'patient-centred',
          title: 'Patient-Centred Care',
          description: 'Individual attention and compassionate healthcare.',
          icon: 'patient',
        },
        {
          id: 'diagnostic-support',
          title: 'Diagnostic Support',
          description: 'Technology-supported clinical evaluation.',
          icon: 'diagnostic',
        },
        {
          id: 'safety-hygiene',
          title: 'Safety & Hygiene',
          description: 'A commitment to professional standards of patient care.',
          icon: 'safety',
        },
        {
          id: 'preventive-healthcare',
          title: 'Preventive Healthcare',
          description: 'Early assessment, health awareness and continuity of care.',
          icon: 'preventive',
        },
      ],
    },
    coreValues: {
      headingPrefix: 'Our Core ',
      headingHighlight: 'Values',
      subtitle: 'The principles that guide our care, services and patient experience.',
      items: [
        {
          id: 'care-respect',
          title: 'Care & Respect',
          description: 'We value every patient and aim to treat them with empathy and dignity.',
          icon: 'care',
        },
        {
          id: 'integrity-ethics',
          title: 'Integrity & Ethics',
          description: 'We emphasize professional and ethical medical practice.',
          icon: 'integrity',
        },
        {
          id: 'reliability-trust',
          title: 'Reliability & Trust',
          description: 'We strive to provide dependable healthcare services and diagnostic support.',
          icon: 'reliability',
        },
        {
          id: 'health-awareness',
          title: 'Health Awareness',
          description: 'We encourage preventive care and healthy lifestyle practices.',
          icon: 'awareness',
        },
      ],
      imageAlt:
        'Compassionate clinician placing reassuring hands over a patient during a consultation',
    },
    difference: {
      headingPrefix: 'The Upchar PLUS ',
      headingHighlight: 'Difference',
      subtitle: 'A healthcare experience designed around your needs.',
      items: [
        {
          id: 'one-roof',
          title: 'Healthcare Under One Roof',
          description: 'Medical consultation and multiple diagnostic services at one location.',
          icon: 'roof',
        },
        {
          id: 'organized',
          title: 'Organized & Patient-Friendly',
          description: 'A comfortable and organized healthcare environment.',
          icon: 'organized',
        },
        {
          id: 'integrated',
          title: 'Integrated Care Approach',
          description: 'Clinical consultation, diagnostic support and follow-up guidance.',
          icon: 'integrated',
        },
        {
          id: 'families',
          title: 'For Individuals & Families',
          description: 'Patient-centred medical services supporting individual and family healthcare needs.',
          icon: 'families',
        },
      ],
      imageAlt:
        'Bright organized clinic corridor with wood-framed glass consultation rooms and comfortable waiting lounge',
    },
    cta: {
      headingPrefix: 'Your Health. ',
      headingHighlight: 'Our Priority.',
      subtitle: 'Take the next step towards better health with Upchar PLUS.',
      primaryButton: 'Book an Appointment',
      secondaryButton: 'Contact Us',
      imageAlt: 'Clinical stethoscope beside a medical clipboard and pen on a bright consultation desk',
    },
  },
  mr: {
    langLabel: 'मराठी',
    banner: {
      breadcrumbHome: 'मुख्यपृष्ठ',
      breadcrumbCurrent: 'आमच्याबद्दल',
      headingPrefix: 'उपचार PLUS ',
      headingHighlight: 'बद्दल',
      description: 'एकाच छताखाली सर्वसमावेशक आरोग्यसेवा, आधुनिक निदान आणि वैयक्तिक उपचार.',
      imageAlt: 'आधुनिक पॉलीक्लिनिक स्वागत कक्ष आणि स्वच्छ प्रतीक्षालय',
    },
    whoWeAre: {
      eyebrow: 'आम्ही कोण आहोत',
      headingPrefix: 'निदान सुविधांसह ',
      headingHighlight: 'सर्वसमावेशक आरोग्यसेवा.',
      tagline: 'व्यावसायिक. नैतिक. रुग्णस्नेही.',
      paragraphs: [
        'उपचार PLUS पॉलीक्लिनिक अँड डायग्नोस्टिक सेंटरची स्थापना व्यावसायिक, नैतिक आणि रुग्णस्नेही वातावरणात सर्वसमावेशक आरोग्यसेवा देण्याच्या उद्देशाने करण्यात आली आहे.',
        'विविध आजारांचे योग्य मूल्यमापन आणि उपचार सुलभ करण्यासाठी वैद्यकीय सल्लामसलत आणि निदान सेवांचा समन्वय साधण्यावर आमचा भर आहे.',
        'आम्ही क्लिनिकल तपासणी, पुराव्यावर आधारित वैद्यकीय उपचार, विश्वसनीय निदान सहाय्य, प्रतिबंधात्मक आरोग्यसेवा आणि सातत्यपूर्ण रुग्णसेवेला प्राधान्य देतो.',
        'नाशिकमधील व्यक्ती आणि कुटुंबांसाठी एक विश्वासार्ह आरोग्य केंद्र बनणे हे आमचे ध्येय आहे.',
      ],
      imageAlt: 'आधुनिक डॉक्टरांचे तपासणी कक्ष आणि वैद्यकीय उपकरणे',
    },
    visionMission: {
      visionTitle: 'आमची दृष्टी',
      visionText:
        'उत्कृष्ट वैद्यकीय सेवा, विश्वसनीय निदान, सहानुभूतीपूर्ण रुग्णसेवा आणि व्यावसायिक आरोग्य सुविधांसाठी ओळखले जाणारे नाशिकमधील विश्वासार्ह आरोग्य केंद्र बनणे.',
      missionTitle: 'आमचे ध्येय',
      missionPoints: [
        'एकाच छताखाली सुलभ आणि दर्जेदार आरोग्यसेवा उपलब्ध करून देणे.',
        'लवकर निदान आणि प्रतिबंधात्मक आरोग्यसेवेला प्रोत्साहन देणे.',
        'विश्वसनीय आणि अचूक निदान तपासण्या उपलब्ध करून देणे.',
        'रुग्णाच्या गरजेनुसार वैयक्तिक वैद्यकीय सल्ला आणि उपचार देणे.',
        'स्वच्छता, सुरक्षितता आणि रुग्णसेवेचे उच्च मानक जपणे.',
        'निरोगी जीवनशैली आणि आजार प्रतिबंधाबाबत जनजागृती करणे.',
      ],
    },
    philosophy: {
      headingPrefix: 'आमचे आरोग्यसेवा ',
      headingHighlight: 'तत्त्वज्ञान',
      subtitle:
        'आरोग्यसेवा केवळ आजारावर उपचार करण्यापुरती मर्यादित नाही; त्यामध्ये रुग्णाला सर्वांगीणपणे समजून घेणे समाविष्ट आहे.',
      steps: [
        {
          number: '1',
          label: 'ऐकणे',
          description: 'रुग्णाची लक्षणे, वैद्यकीय इतिहास आणि शंका काळजीपूर्वक समजून घेणे.',
          icon: 'listen',
        },
        {
          number: '2',
          label: 'मूल्यांकन',
          description: 'योग्य क्लिनिकल तपासणी आणि आवश्यक निदान चाचण्या करणे.',
          icon: 'evaluate',
        },
        {
          number: '3',
          label: 'निदान',
          description: 'वैद्यकीय तज्ज्ञता आणि निदान अहवालांच्या मदतीने अचूक निदान निश्चित करणे.',
          icon: 'diagnose',
        },
        {
          number: '4',
          label: 'उपचार',
          description: 'प्रत्येक रुग्णाच्या गरजेनुसार वैयक्तिक उपचार योजना देणे.',
          icon: 'treat',
        },
        {
          number: '5',
          label: 'पाठपुरावा',
          description: 'नियमित तपासणी, पाठपुरावा आणि प्रतिबंधात्मक मार्गदर्शनाद्वारे साथ देणे.',
          icon: 'followup',
        },
      ],
    },
    focusAreas: {
      headingPrefix: 'आमचे प्रमुख ',
      headingHighlight: 'लक्ष्य क्षेत्र',
      subtitle: 'सर्वसमावेशक आरोग्यसेवा आणि निदानासाठी सुसंघटित, रुग्णकेंद्री दृष्टिकोन.',
      items: [
        {
          id: 'patient-centred',
          title: 'रुग्णकेंद्री सेवा',
          description: 'वैयक्तिक लक्ष आणि सहानुभूतीपूर्ण आरोग्यसेवा.',
          icon: 'patient',
        },
        {
          id: 'diagnostic-support',
          title: 'निदान सहाय्य',
          description: 'तंत्रज्ञानाधारित अचूक क्लिनिकल मूल्यमापन.',
          icon: 'diagnostic',
        },
        {
          id: 'safety-hygiene',
          title: 'सुरक्षितता व स्वच्छता',
          description: 'रुग्णसेवेच्या व्यावसायिक मानकांची बांधिलकी.',
          icon: 'safety',
        },
        {
          id: 'preventive-healthcare',
          title: 'प्रतिबंधात्मक आरोग्यसेवा',
          description: 'लवकर तपासणी, आरोग्य जागरूकता आणि सेवेतील सातत्य.',
          icon: 'preventive',
        },
      ],
    },
    coreValues: {
      headingPrefix: 'आमची मूळ ',
      headingHighlight: 'मूल्ये',
      subtitle: 'आमची सेवा, उपचार आणि रुग्णांच्या अनुभवाला मार्गदर्शन करणारी तत्त्वे.',
      items: [
        {
          id: 'care-respect',
          title: 'काळजी आणि आदर',
          description: 'प्रत्येक रुग्णाचा सन्मान राखत सहानुभूती आणि आपुलकीने सेवा देणे.',
          icon: 'care',
        },
        {
          id: 'integrity-ethics',
          title: 'प्रामाणिकपणा आणि नैतिकता',
          description: 'व्यावसायिक आणि नैतिक वैद्यकीय पद्धतींवर आमचा भर आहे.',
          icon: 'integrity',
        },
        {
          id: 'reliability-trust',
          title: 'विश्वासार्हता आणि भरोसा',
          description: 'विश्वसनीय आरोग्यसेवा आणि अचूक निदान सहाय्य देण्याचा आमचा प्रयत्न आहे.',
          icon: 'reliability',
        },
        {
          id: 'health-awareness',
          title: 'आरोग्य जागरूकता',
          description: 'प्रतिबंधात्मक काळजी आणि निरोगी जीवनशैलीला प्रोत्साहन देणे.',
          icon: 'awareness',
        },
      ],
      imageAlt: 'सल्लामसलतीदरम्यान रुग्णाला दिलासा देणारे डॉक्टर',
    },
    difference: {
      headingPrefix: 'उपचार PLUS चे ',
      headingHighlight: 'वेगळेपण',
      subtitle: 'तुमच्या गरजांनुसार तयार केलेला विश्वासार्ह आरोग्य अनुभव.',
      items: [
        {
          id: 'one-roof',
          title: 'एकाच छताखाली आरोग्यसेवा',
          description: 'एकाच ठिकाणी वैद्यकीय सल्ला आणि विविध निदान सुविधा.',
          icon: 'roof',
        },
        {
          id: 'organized',
          title: 'सुसंघटित व रुग्णस्नेही',
          description: 'आरामदायक, स्वच्छ आणि सुव्यवस्थित आरोग्य वातावरण.',
          icon: 'organized',
        },
        {
          id: 'integrated',
          title: 'एकात्मिक उपचार पद्धती',
          description: 'वैद्यकीय तपासणी, निदान सहाय्य आणि पाठपुरावा मार्गदर्शन.',
          icon: 'integrated',
        },
        {
          id: 'families',
          title: 'व्यक्ती आणि कुटुंबांसाठी',
          description: 'व्यक्ती आणि संपूर्ण कुटुंबाच्या आरोग्य गरजांसाठी रुग्णकेंद्री सेवा.',
          icon: 'families',
        },
      ],
      imageAlt: 'स्वच्छ आणि सुसंघटित क्लिनिक कॉरिडॉर व प्रतीक्षा विभाग',
    },
    cta: {
      headingPrefix: 'तुमचे आरोग्य. ',
      headingHighlight: 'आमचे प्राधान्य.',
      subtitle: 'उपचार PLUS सोबत उत्तम आरोग्याकडे पुढचे पाऊल टाका.',
      primaryButton: 'अपॉइंटमेंट बुक करा',
      secondaryButton: 'संपर्क साधा',
      imageAlt: 'तपासणी टेबलावर स्टेथोस्कोप आणि मेडिकल क्लिपबोर्ड',
    },
  },
  hi: {
    langLabel: 'हिन्दी',
    banner: {
      breadcrumbHome: 'होम',
      breadcrumbCurrent: 'हमारे बारे में',
      headingPrefix: 'उपचार PLUS ',
      headingHighlight: 'के बारे में',
      description: 'एक ही छत के नीचे समग्र स्वास्थ्य सेवा, आधुनिक निदान और व्यक्तिगत देखभाल।',
      imageAlt: 'आधुनिक पॉलीक्लिनिक रिसेप्शन और स्वच्छ प्रतीक्षा क्षेत्र',
    },
    whoWeAre: {
      eyebrow: 'हम कौन हैं',
      headingPrefix: 'निदान सहायता के साथ ',
      headingHighlight: 'समग्र स्वास्थ्य सेवा।',
      tagline: 'पेशेवर। नैतिक। रोगी-अनुकूल।',
      paragraphs: [
        'उपचार PLUS पॉलीक्लिनिक एंड डायग्नोस्टिक सेंटर की स्थापना पेशेवर, नैतिक और रोगी-अनुकूल वातावरण में समग्र स्वास्थ्य सेवाएं प्रदान करने के उद्देश्य से की गई है।',
        'हमारा ध्यान चिकित्सा परामर्श को निदान सहायता के साथ जोड़ने पर है ताकि विभिन्न स्वास्थ्य स्थितियों का उचित मूल्यांकन और प्रबंधन किया जा सके।',
        'हम क्लिनिकल जांच, साक्ष्य-आधारित चिकित्सा पद्धति, विश्वसनीय निदान सहयोग, निवारक स्वास्थ्य देखभाल और निरंतर रोगी देखभाल पर जोर देते हैं।',
        'हमारा लक्ष्य नाशिक में व्यक्तियों और परिवारों के लिए एक विश्वसनीय स्वास्थ्य केंद्र बनना है।',
      ],
      imageAlt: 'आधुनिक चिकित्सक परामर्श कक्ष और स्वच्छ चिकित्सा सुविधाएं',
    },
    visionMission: {
      visionTitle: 'हमारी दृष्टि',
      visionText:
        'नाशिक में एक विश्वसनीय स्वास्थ्य केंद्र बनना, जो नैदानिक उत्कृष्टता, भरोसेमंद जांच, संवेदनशील रोगी देखभाल और पेशेवर चिकित्सा सेवाओं के लिए जाना जाए।',
      missionTitle: 'हमारा उद्देश्य',
      missionPoints: [
        'एक ही छत के नीचे सुलभ और गुणवत्तापूर्ण स्वास्थ्य सेवा प्रदान करना।',
        'समय पर निदान और निवारक स्वास्थ्य देखभाल को बढ़ावा देना।',
        'विश्वसनीय निदान जांच सुविधाएं उपलब्ध कराना।',
        'रोगी की आवश्यकता के अनुसार व्यक्तिगत चिकित्सा परामर्श और उपचार देना।',
        'स्वच्छता, सुरक्षा और रोगी देखभाल के उच्च मानक बनाए रखना।',
        'स्वस्थ जीवनशैली और रोग की रोकथाम के प्रति जागरूकता बढ़ाना।',
      ],
    },
    philosophy: {
      headingPrefix: 'हमारा स्वास्थ्य सेवा ',
      headingHighlight: 'दर्शन',
      subtitle:
        'हमारा मानना है कि स्वास्थ्य सेवा केवल बीमारी के इलाज तक सीमित नहीं है; इसमें रोगी को समग्र रूप से समझना शामिल है।',
      steps: [
        {
          number: '1',
          label: 'सुनना',
          description: 'रोगी के लक्षणों, चिकित्सा इतिहास और चिंताओं को ध्यान से समझना।',
          icon: 'listen',
        },
        {
          number: '2',
          label: 'मूल्यांकन',
          description: 'उपयुक्त क्लिनिकल आकलन और आवश्यक जांच करना।',
          icon: 'evaluate',
        },
        {
          number: '3',
          label: 'निदान',
          description: 'चिकित्सा विशेषज्ञता और जांच सहयोग से सटीक निदान सुनिश्चित करना।',
          icon: 'diagnose',
        },
        {
          number: '4',
          label: 'उपचार',
          description: 'रोगी की आवश्यकताओं के अनुसार व्यक्तिगत उपचार प्रदान करना।',
          icon: 'treat',
        },
        {
          number: '5',
          label: 'फॉलो-अप',
          description: 'निगरानी, फॉलो-अप और निवारक मार्गदर्शन से निरंतर सहयोग देना।',
          icon: 'followup',
        },
      ],
    },
    focusAreas: {
      headingPrefix: 'हमारे प्रमुख ',
      headingHighlight: 'फोकस क्षेत्र',
      subtitle: 'समग्र स्वास्थ्य सेवा और निदान के लिए एक सुव्यवस्थित, रोगी-केंद्रित दृष्टिकोण।',
      items: [
        {
          id: 'patient-centred',
          title: 'रोगी-केंद्रित देखभाल',
          description: 'व्यक्तिगत ध्यान और संवेदनशील स्वास्थ्य सेवा।',
          icon: 'patient',
        },
        {
          id: 'diagnostic-support',
          title: 'निदान सहयोग',
          description: 'प्रौद्योगिकी-सहायता प्राप्त क्लिनिकल मूल्यांकन।',
          icon: 'diagnostic',
        },
        {
          id: 'safety-hygiene',
          title: 'सुरक्षा और स्वच्छता',
          description: 'रोगी देखभाल के पेशेवर मानकों के प्रति प्रतिबद्धता।',
          icon: 'safety',
        },
        {
          id: 'preventive-healthcare',
          title: 'निवारक स्वास्थ्य सेवा',
          description: 'समय पर जांच, स्वास्थ्य जागरूकता और निरंतर देखभाल।',
          icon: 'preventive',
        },
      ],
    },
    coreValues: {
      headingPrefix: 'हमारे मूल ',
      headingHighlight: 'मूल्य',
      subtitle: 'वे सिद्धांत जो हमारी देखभाल, सेवाओं और रोगी अनुभव का मार्गदर्शन करते हैं।',
      items: [
        {
          id: 'care-respect',
          title: 'देखभाल और सम्मान',
          description: 'हम प्रत्येक रोगी को महत्व देते हैं और सहानुभूति व सम्मान के साथ सेवा करते हैं।',
          icon: 'care',
        },
        {
          id: 'integrity-ethics',
          title: 'ईमानदारी और नैतिकता',
          description: 'हम पेशेवर और नैतिक चिकित्सा पद्धति पर बल देते हैं।',
          icon: 'integrity',
        },
        {
          id: 'reliability-trust',
          title: 'विश्वसनीयता और भरोसा',
          description: 'हम भरोसेमंद स्वास्थ्य सेवाएं और निदान सहयोग प्रदान करने का प्रयास करते हैं।',
          icon: 'reliability',
        },
        {
          id: 'health-awareness',
          title: 'स्वास्थ्य जागरूकता',
          description: 'हम निवारक देखभाल और स्वस्थ जीवनशैली को प्रोत्साहित करते हैं।',
          icon: 'awareness',
        },
      ],
      imageAlt: 'परामर्श के दौरान रोगी को आश्वासन देते हुए चिकित्सक',
    },
    difference: {
      headingPrefix: 'उपचार PLUS का ',
      headingHighlight: 'अंतर',
      subtitle: 'आपकी आवश्यकताओं के अनुरूप तैयार किया गया स्वास्थ्य सेवा अनुभव।',
      items: [
        {
          id: 'one-roof',
          title: 'एक ही छत के नीचे स्वास्थ्य सेवा',
          description: 'एक ही स्थान पर चिकित्सा परामर्श और अनेक निदान सेवाएं।',
          icon: 'roof',
        },
        {
          id: 'organized',
          title: 'सुव्यवस्थित और रोगी-अनुकूल',
          description: 'एक आरामदायक, स्वच्छ और व्यवस्थित चिकित्सा वातावरण।',
          icon: 'organized',
        },
        {
          id: 'integrated',
          title: 'एकीकृत देखभाल दृष्टिकोण',
          description: 'चिकित्सा परामर्श, निदान सहयोग और फॉलो-अप मार्गदर्शन।',
          icon: 'integrated',
        },
        {
          id: 'families',
          title: 'व्यक्तियों और परिवारों के लिए',
          description: 'व्यक्तिगत और पारिवारिक स्वास्थ्य आवश्यकताओं के लिए रोगी-केंद्रित सेवाएं।',
          icon: 'families',
        },
      ],
      imageAlt: 'आधुनिक क्लिनिक कॉरिडोर और आरामदायक प्रतीक्षा कक्ष',
    },
    cta: {
      headingPrefix: 'आपका स्वास्थ्य। ',
      headingHighlight: 'हमारी प्राथमिकता।',
      subtitle: 'उपचार PLUS के साथ बेहतर स्वास्थ्य की ओर अगला कदम बढ़ाएं।',
      primaryButton: 'अपॉइंटमेंट बुक करें',
      secondaryButton: 'संपर्क करें',
      imageAlt: 'परामर्श डेस्क पर स्टेथोस्कोप और मेडिकल क्लिपबोर्ड',
    },
  },
};
