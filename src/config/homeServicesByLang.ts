import type { SiteLanguage } from '../context/LanguageContext';
import { getOrderedHomeServices } from '../utils/homeServicesUtils';
import {
  HOME_SERVICES_SECTION_COPY,
  type HomeServiceItem,
} from './homeServicesData';

export interface HomeServicesSectionCopy {
  eyebrow: string;
  headingNavy: string;
  headingGreen: string;
  description: string;
  bookCta: string;
  viewDetailsCta: string;
  selectorAriaLabel: string;
  highlightsAriaLabel: string;
}

export const HOME_SERVICES_SECTION_COPY_BY_LANG: Record<SiteLanguage, HomeServicesSectionCopy> = {
  en: {
    ...HOME_SERVICES_SECTION_COPY,
    highlightsAriaLabel: 'Key service highlights',
  },
  mr: {
    eyebrow: 'आमच्या सेवा',
    headingNavy: 'आमच्या वैद्यकीय आणि ',
    headingGreen: 'निदान सेवा.',
    description: 'एकाच छताखाली सर्वसमावेशक वैद्यकीय सल्लामसलत आणि प्रगत निदान सेवा.',
    bookCta: 'अपॉइंटमेंट बुक करा',
    viewDetailsCta: 'तपशील पहा',
    selectorAriaLabel: 'वैद्यकीय किंवा निदान सेवा निवडा',
    highlightsAriaLabel: 'सेवेची प्रमुख वैशिष्ट्ये',
  },
  hi: {
    eyebrow: 'हमारी सेवाएं',
    headingNavy: 'हमारी चिकित्सा और ',
    headingGreen: 'निदान सेवाएं.',
    description: 'एक ही छत के नीचे संपूर्ण चिकित्सा परामर्श और उन्नत निदान सेवाएं।',
    bookCta: 'अपॉइंटमेंट बुक करें',
    viewDetailsCta: 'विवरण देखें',
    selectorAriaLabel: 'चिकित्सा या निदान सेवा चुनें',
    highlightsAriaLabel: 'सेवा की प्रमुख विशेषताएं',
  },
};

const MR_OVERRIDES: Record<
  string,
  Pick<
    HomeServiceItem,
    'name' | 'shortName' | 'category' | 'description' | 'supportingPoints' | 'imageAlt'
  > & { highlightLabels: [string, string, string] }
> = {
  'general-medicine': {
    name: 'जनरल मेडिसिन व फिजिशियन सल्लामसलत',
    shortName: 'जनरल मेडिसिन',
    category: 'वैद्यकीय सल्लामसलत',
    description:
      'सामान्य आणि दीर्घकालीन आजारांचे निदान, उपचार व व्यवस्थापनासाठी सर्वसमावेशक वैद्यकीय सल्लामसलत.',
    highlightLabels: ['मधुमेह व उच्च रक्तदाब', 'थायरॉईड विकार', 'ताप व सामान्य आजार'],
    supportingPoints: ['वैयक्तिक काळजी', 'दीर्घकालीन आजार व्यवस्थापन', 'प्रतिबंधात्मक मार्गदर्शन'],
    imageAlt: 'उपचार PLUS येथे रुग्णाशी सल्लामसलत करणारे डॉक्टर',
  },
  ultrasonography: {
    name: 'अल्ट्रासोनोग्राफी (USG)',
    shortName: 'अल्ट्रासोनोग्राफी (USG)',
    category: 'निदान इमेजिंग',
    description:
      'अंतर्गत अवयवांची तपासणी आणि अचूक निदानासाठी सुरक्षित व वेदनारहित अल्ट्रासाऊंड तपासणी.',
    highlightLabels: ['संपूर्ण पोट व ओटीपोट', 'प्रसूती अल्ट्रासाऊंड', 'स्त्रीरोग अल्ट्रासाऊंड'],
    supportingPoints: ['वेदनारहित इमेजिंग', 'क्लिनिकल मूल्यांकन', 'निदान सहाय्य'],
    imageAlt: 'आधुनिक अल्ट्रासोनोग्राफी यंत्र व तपासणी कक्ष',
  },
  'laboratory-services': {
    name: 'प्रयोगशाळा सेवा',
    shortName: 'प्रयोगशाळा सेवा',
    category: 'क्लिनिकल डायग्नोस्टिक्स',
    description:
      'आजार ओळखणे, नियमित आरोग्य देखरेख आणि प्रतिबंधात्मक काळजीसाठी विश्वासार्ह प्रयोगशाळा तपासण्या.',
    highlightLabels: ['हिमॅटॉलॉजी व CBC', 'मधुमेह व थायरॉईड चाचण्या', 'किडनी व यकृत कार्य'],
    supportingPoints: ['नियमित तपासण्या', 'आरोग्य देखरेख', 'निदान सहाय्य'],
    imageAlt: 'रक्त नमुना नलिका व सूक्ष्मदर्शकासह क्लिनिकल पॅथॉलॉजी प्रयोगशाळा',
  },
  'digital-xray': {
    name: 'एक्स-रे',
    shortName: 'एक्स-रे',
    category: 'निदान इमेजिंग',
    description:
      'हाडे, सांधे, छाती आणि इतर वैद्यकीय स्थितींच्या तपासणीसाठी आधुनिक एक्स-रे सेवा.',
    highlightLabels: ['छातीचा एक्स-रे', 'हाडे व सांध्यांचा एक्स-रे', 'पाठीचा कणा व हात-पाय'],
    supportingPoints: ['एक्स-रे इमेजिंग', 'क्लिनिकल तपासणी', 'निदान सहाय्य'],
    imageAlt: 'उपचार PLUS येथील आधुनिक एक्स-रे कक्ष',
  },
  ecg: {
    name: 'ईसीजी (ECG)',
    shortName: 'ईसीजी (ECG)',
    category: 'हृदय निदान',
    description:
      'हृदयाच्या विद्युत हालचालींची नोंद करून हृदयाचे ठोके व हृदयविकारांचे मूल्यांकन करणारी तपासणी.',
    highlightLabels: ['हृदयाचे ठोके तपासणी', 'विद्युत क्रिया नोंद', 'हृदय मूल्यांकन'],
    supportingPoints: ['वेदनारहित नोंदणी', 'हृदय मूल्यांकन', 'निदान सहाय्य'],
    imageAlt: 'स्वच्छ हृदय तपासणी कक्षातील क्लिनिकल ईसीजी मशीन',
  },
  '2d-echo': {
    name: '२डी इकोकार्डियोग्राफी',
    shortName: '२डी इको',
    category: 'हृदय इमेजिंग',
    description: 'हृदयाची रचना आणि कार्यक्षमता तपासण्यासाठी अचूक कार्डियाक अल्ट्रासाऊंड तपासणी.',
    highlightLabels: ['हृदय कप्पे तपासणी', 'हृदय झडपा मूल्यांकन', 'हृदय पंपिंग क्षमता'],
    supportingPoints: ['हृदय अल्ट्रासाऊंड', 'संरचनात्मक तपासणी', 'निदान सहाय्य'],
    imageAlt: '२डी इकोकार्डियोग्राफी कलर डॉपलर अल्ट्रासाऊंड यंत्र',
  },
  pft: {
    name: 'पल्मोनरी फंक्शन टेस्ट (PFT)',
    shortName: 'पीएफटी (फुफ्फुस चाचणी)',
    category: 'श्वसन निदान',
    description:
      'फुफ्फुसांची कार्यक्षमता तपासण्यासाठी आणि श्वसन विकारांचे निदान करण्यासाठी पीएफटी चाचणी.',
    highlightLabels: ['फुफ्फुस कार्यक्षमता', 'श्वसन मूल्यांकन', 'क्लिनिकल देखरेख'],
    supportingPoints: ['वेदनारहित चाचणी', 'श्वसनमार्ग तपासणी', 'श्वसन सहाय्य'],
    imageAlt: 'स्वच्छ श्वसन तपासणी कक्षातील पीएफटी स्पायरोमेट्री उपकरण',
  },
  pharmacy: {
    name: 'औषधालय (फार्मसी)',
    shortName: 'फार्मसी',
    category: 'रुग्ण सेवा',
    description:
      'उपलब्धतेनुसार डॉक्टरांनी लिहून दिलेली औषधे आणि निवडक आरोग्य उत्पादने केंद्रातच सहज उपलब्ध.',
    highlightLabels: ['प्रिस्क्रिप्शन औषध वितरण', 'औषध उपलब्धता', 'रुग्ण मार्गदर्शन'],
    supportingPoints: ['प्रिस्क्रिप्शन औषधे', 'उपलब्धतेनुसार', 'रुग्ण सहाय्य'],
    imageAlt: 'व्यवस्थित मांडणी असलेले आधुनिक क्लिनिक औषधालय',
  },
  'daycare-facilities': {
    name: 'डे-केअर सुविधा',
    shortName: 'डे-केअर सुविधा',
    category: 'रुग्ण सेवा',
    description:
      'वैद्यकीय योग्यतेनुसार आणि उपलब्धतेनुसार रुग्णांसाठी अल्पकालीन उपचार व देखरेख सुविधा.',
    highlightLabels: ['वैद्यकीय निरीक्षण', 'अल्पकालीन उपचार', 'रुग्ण सहाय्य'],
    supportingPoints: ['वैद्यकीय योग्यता', 'परिचालन उपलब्धता', 'देखरेखीखाली उपचार'],
    imageAlt: 'उपचार PLUS येथील स्वच्छ डे-केअर निरीक्षण व उपचार कक्ष',
  },
};

const HI_OVERRIDES: Record<
  string,
  Pick<
    HomeServiceItem,
    'name' | 'shortName' | 'category' | 'description' | 'supportingPoints' | 'imageAlt'
  > & { highlightLabels: [string, string, string] }
> = {
  'general-medicine': {
    name: 'जनरल मेडिसिन और फिजिशियन परामर्श',
    shortName: 'जनरल मेडिसिन',
    category: 'चिकित्सा परामर्श',
    description:
      'सामान्य और दीर्घकालिक रोगों के निदान, उपचार और प्रबंधन के लिए संपूर्ण चिकित्सा परामर्श।',
    highlightLabels: ['मधुमेह व उच्च रक्तचाप', 'थायरॉइड विकार', 'बुखार व सामान्य रोग'],
    supportingPoints: ['व्यक्तिगत देखभाल', 'दीर्घकालिक रोग प्रबंधन', 'निवारक मार्गदर्शन'],
    imageAlt: 'उपचार PLUS में रोगी से परामर्श करते चिकित्सक',
  },
  ultrasonography: {
    name: 'अल्ट्रासोनोग्राफी (USG)',
    shortName: 'अल्ट्रासोनोग्राफी (USG)',
    category: 'निदान इमेजिंग',
    description: 'आंतरिक अंगों की जांच और सटीक निदान के लिए गैर-आक्रामक अल्ट्रासाउंड जांच।',
    highlightLabels: ['पूरा पेट व श्रोणि', 'प्रसूति अल्ट्रासाउंड', 'स्त्री रोग अल्ट्रासाउंड'],
    supportingPoints: ['गैर-आक्रामक इमेजिंग', 'क्लिनिकल मूल्यांकन', 'निदान सहायता'],
    imageAlt: 'आधुनिक अल्ट्रासोनोग्राफी कंसोल और जांच कक्ष',
  },
  'laboratory-services': {
    name: 'प्रयोगशाला सेवाएं',
    shortName: 'प्रयोगशाला सेवाएं',
    category: 'क्लिनिकल डायग्नोस्टिक्स',
    description:
      'रोग पहचान, स्वास्थ्य निगरानी और निवारक देखभाल के लिए विश्वसनीय प्रयोगशाला जांच।',
    highlightLabels: ['हेमेटोलॉजी व CBC', 'मधुमेह व थायरॉइड जांच', 'किडनी व लिवर फंक्शन'],
    supportingPoints: ['नियमित जांच', 'स्वास्थ्य निगरानी', 'निदान सहायता'],
    imageAlt: 'रक्त नमूना ट्यूब और माइक्रोस्कोप के साथ पैथोलॉजी प्रयोगशाला',
  },
  'digital-xray': {
    name: 'एक्स-रे',
    shortName: 'एक्स-रे',
    category: 'निदान इमेजिंग',
    description: 'हड्डियों, जोड़ों, छाती और अन्य चिकित्सीय स्थितियों के मूल्यांकन के लिए एक्स-रे।',
    highlightLabels: ['छाती का एक्स-रे', 'हड्डी व जोड़ एक्स-रे', 'रीढ़ व हाथ-पैर'],
    supportingPoints: ['एक्स-रे इमेजिंग', 'क्लिनिकल मूल्यांकन', 'निदान सहायता'],
    imageAlt: 'उपचार PLUS में आधुनिक एक्स-रे कक्ष',
  },
  ecg: {
    name: 'ईसीजी (ECG)',
    shortName: 'ईसीजी (ECG)',
    category: 'हृदय निदान',
    description: 'हृदय की विद्युत गतिविधि को रिकॉर्ड कर हृदय गति और असामान्यताओं का आकलन।',
    highlightLabels: ['हृदय गति मूल्यांकन', 'विद्युत गतिविधि रिकॉर्ड', 'हृदय जांच'],
    supportingPoints: ['गैर-आक्रामक रिकॉर्डिंग', 'हृदय मूल्यांकन', 'निदान सहायता'],
    imageAlt: 'हृदय जांच कक्ष में क्लिनिकल ईसीजी मशीन',
  },
  '2d-echo': {
    name: '2डी इकोकार्डियोग्राफी',
    shortName: '2डी इको',
    category: 'हृदय इमेजिंग',
    description: 'हृदय की संरचना और कार्यप्रणाली के मूल्यांकन के लिए कार्डियक अल्ट्रासाउंड जांच।',
    highlightLabels: ['हृदय कक्ष जांच', 'हृदय वाल्व मूल्यांकन', 'पंपिंग कार्यप्रणाली'],
    supportingPoints: ['हृदय अल्ट्रासाउंड', 'संरचनात्मक मूल्यांकन', 'निदान सहायता'],
    imageAlt: '2डी इकोकार्डियोग्राफी कलर डॉपलर स्क्रीन',
  },
  pft: {
    name: 'पल्मोनरी फंक्शन टेस्ट (PFT)',
    shortName: 'पीएफटी (फेफड़ों की जांच)',
    category: 'श्वसन निदान',
    description: 'फेफड़ों की कार्यक्षमता और श्वसन स्थितियों के आकलन के लिए पीएफटी परीक्षण।',
    highlightLabels: ['फेफड़ों की कार्यक्षमता', 'श्वसन मूल्यांकन', 'क्लिनिकल निगरानी'],
    supportingPoints: ['गैर-आक्रामक जांच', 'वायुमार्ग मूल्यांकन', 'श्वसन सहायता'],
    imageAlt: 'श्वसन कक्ष में पीएफटी स्पाइरोमेट्री उपकरण',
  },
  pharmacy: {
    name: 'फार्मेसी (औषधालय)',
    shortName: 'फार्मेसी',
    category: 'रोगी सेवाएं',
    description: 'उपलब्धता के अनुसार निर्धारित दवाओं और चुनिंदा स्वास्थ्य उत्पादों की सुविधाजनक उपलब्धता।',
    highlightLabels: ['प्रिस्क्रिप्शन दवाएं', 'दवा उपलब्धता', 'रोगी मार्गदर्शन'],
    supportingPoints: ['निर्धारित दवाएं', 'उपलब्धता के अनुसार', 'रोगी सहायता'],
    imageAlt: 'व्यवस्थित क्लिनिक फार्मेसी काउंटर',
  },
  'daycare-facilities': {
    name: 'डे-केयर सुविधाएं',
    shortName: 'डे-केयर सुविधाएं',
    category: 'रोगी देखभाल',
    description: 'चिकित्सीय उपयुक्तता और उपलब्धता के अनुसार अल्पावधि चिकित्सा देखभाल और निगरानी।',
    highlightLabels: ['चिकित्सा निगरानी', 'अल्पावधि देखभाल', 'रोगी सहायता'],
    supportingPoints: ['चिकित्सीय उपयुक्तता', 'परिचालन उपलब्धता', 'निगरानी में देखभाल'],
    imageAlt: 'उपचार PLUS में स्वच्छ डे-केयर निरीक्षण कक्ष',
  },
};

export function getLocalizedHomeServices(language: SiteLanguage): HomeServiceItem[] {
  const ordered = getOrderedHomeServices();
  if (language === 'en') return ordered;

  const map = language === 'mr' ? MR_OVERRIDES : HI_OVERRIDES;
  return ordered.map((item) => {
    const tr = map[item.id];
    if (!tr) return item;
    return {
      ...item,
      name: tr.name,
      shortName: tr.shortName,
      category: tr.category,
      description: tr.description,
      imageAlt: tr.imageAlt,
      supportingPoints: tr.supportingPoints,
      highlights: [
        { ...item.highlights[0], label: tr.highlightLabels[0] },
        { ...item.highlights[1], label: tr.highlightLabels[1] },
        { ...item.highlights[2], label: tr.highlightLabels[2] },
      ],
    };
  });
}
