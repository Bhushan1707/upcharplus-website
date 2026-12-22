import type { SiteLanguage } from '../context/LanguageContext';
import type { AppRoute } from '../utils/routing';
import {
  ABOUT_ROUTE_PATH,
  CONTACT_ROUTE_PATH,
  DIAGNOSTICS_ROUTE_PATH,
  FACILITIES_ROUTE_PATH,
  FAQS_ROUTE_PATH,
  HEALTH_AWARENESS_ROUTE_PATH,
  HOME_ROUTE_PATH,
  PACKAGES_ROUTE_PATH,
  PATIENT_INFO_ROUTE_PATH,
  SERVICES_ROUTE_PATH,
  TEAM_ROUTE_PATH,
} from '../utils/routing';

export type NavIconName =
  | 'building'
  | 'users'
  | 'stethoscope'
  | 'microscope'
  | 'facilities'
  | 'clipboard'
  | 'help'
  | 'heartPulse'
  | 'images';

export type NavTranslationKey =
  | 'navigation.home'
  | 'navigation.about'
  | 'navigation.aboutUs'
  | 'navigation.leadership'
  | 'navigation.services'
  | 'navigation.medicalServices'
  | 'navigation.diagnostics'
  | 'navigation.facilities'
  | 'navigation.healthPackages'
  | 'navigation.patientGuide'
  | 'navigation.patientInformation'
  | 'navigation.faqs'
  | 'navigation.healthAwareness'
  | 'navigation.gallery'
  | 'navigation.contact';

export interface NavChildItem {
  id: string;
  label: string;
  translationKey: NavTranslationKey;
  path: string;
  icon: NavIconName;
  displayOrder: number;
  isVisible: boolean;
  isEnabled: boolean;
  activeRoutes?: AppRoute[];
  activeRoutePatterns?: string[];
  activeHomeSections?: string[];
}

export interface NavMenuItem {
  id: string;
  label: string;
  translationKey: NavTranslationKey;
  path?: string;
  displayOrder: number;
  isVisible: boolean;
  isEnabled: boolean;
  dropdownWidthClass?: string;
  activeRoutes?: AppRoute[];
  activeRoutePatterns?: string[];
  activeHomeSections?: string[];
  children?: NavChildItem[];
}

/**
 * Centralized single source of truth for Desktop Navigation, Mobile Drawer,
 * and Footer link groupings. Future pages (e.g., Patient Information or Gallery)
 * can be enabled by flipping `isEnabled: true` once their dedicated pages exist.
 */
export const NAVIGATION_ITEMS: NavMenuItem[] = [
  {
    id: 'home',
    label: 'Home',
    translationKey: 'navigation.home',
    path: HOME_ROUTE_PATH,
    displayOrder: 1,
    isVisible: true,
    isEnabled: true,
    activeRoutes: ['home'],
    activeRoutePatterns: ['/'],
    activeHomeSections: ['home'],
  },
  {
    id: 'about',
    label: 'About',
    translationKey: 'navigation.about',
    displayOrder: 2,
    isVisible: true,
    isEnabled: true,
    dropdownWidthClass: 'w-[268px]',
    activeRoutes: ['about', 'team', 'team-member'],
    activeRoutePatterns: ['/about-us', '/about', '/our-team', '/our-team/*', '/team', '/team/*', '/leadership'],
    activeHomeSections: ['about', 'leadership'],
    children: [
      {
        id: 'about-us',
        label: 'About Us',
        translationKey: 'navigation.aboutUs',
        path: ABOUT_ROUTE_PATH,
        icon: 'building',
        displayOrder: 1,
        isVisible: true,
        isEnabled: true,
        activeRoutes: ['about'],
        activeRoutePatterns: ['/about-us', '/about'],
        activeHomeSections: ['about'],
      },
      {
        id: 'leadership',
        label: 'Leadership & Management',
        translationKey: 'navigation.leadership',
        path: TEAM_ROUTE_PATH,
        icon: 'users',
        displayOrder: 2,
        isVisible: true,
        isEnabled: true,
        activeRoutes: ['team', 'team-member'],
        activeRoutePatterns: ['/our-team', '/our-team/*', '/team', '/team/*', '/leadership'],
        activeHomeSections: ['leadership'],
      },
    ],
  },
  {
    id: 'services',
    label: 'Services',
    translationKey: 'navigation.services',
    displayOrder: 3,
    isVisible: true,
    isEnabled: true,
    dropdownWidthClass: 'w-[276px]',
    activeRoutes: ['services', 'diagnostics', 'facilities'],
    activeRoutePatterns: [
      '/services',
      '/services/*',
      '/our-services',
      '/diagnostics',
      '/diagnostics/*',
      '/diagnostic-centre',
      '/facilities',
      '/our-facilities',
    ],
    activeHomeSections: ['services', 'diagnostics', 'facilities'],
    children: [
      {
        id: 'medical-services',
        label: 'Our Medical Services',
        translationKey: 'navigation.medicalServices',
        path: SERVICES_ROUTE_PATH,
        icon: 'stethoscope',
        displayOrder: 1,
        isVisible: true,
        isEnabled: true,
        activeRoutes: ['services'],
        activeRoutePatterns: ['/services', '/services/*', '/our-services'],
        activeHomeSections: ['services'],
      },
      {
        id: 'diagnostics',
        label: 'Diagnostic Centre',
        translationKey: 'navigation.diagnostics',
        path: DIAGNOSTICS_ROUTE_PATH,
        icon: 'microscope',
        displayOrder: 2,
        isVisible: true,
        isEnabled: true,
        activeRoutes: ['diagnostics'],
        activeRoutePatterns: ['/diagnostics', '/diagnostics/*', '/diagnostic-centre'],
        activeHomeSections: ['diagnostics'],
      },
      {
        id: 'facilities',
        label: 'Our Facilities',
        translationKey: 'navigation.facilities',
        path: FACILITIES_ROUTE_PATH,
        icon: 'facilities',
        displayOrder: 3,
        isVisible: true,
        isEnabled: true,
        activeRoutes: ['facilities'],
        activeRoutePatterns: ['/facilities', '/our-facilities'],
        activeHomeSections: ['facilities'],
      },
    ],
  },
  {
    id: 'health-packages',
    label: 'Health Packages',
    translationKey: 'navigation.healthPackages',
    path: PACKAGES_ROUTE_PATH,
    displayOrder: 4,
    isVisible: true,
    isEnabled: true,
    activeRoutes: ['packages'],
    activeRoutePatterns: ['/health-checkup-packages', '/health-packages', '/health-checkup', '/packages'],
    activeHomeSections: ['packages'],
  },
  {
    id: 'patient-guide',
    label: 'Patient Guide',
    translationKey: 'navigation.patientGuide',
    displayOrder: 5,
    isVisible: true,
    isEnabled: true,
    dropdownWidthClass: 'w-[270px]',
    activeRoutes: ['patient-info', 'faqs', 'health-awareness', 'health-article'],
    activeRoutePatterns: [
      '/patient-information',
      '/patient-guide',
      '/faqs',
      '/faq',
      '/frequently-asked-questions',
      '/health-awareness',
      '/health-awareness/*',
      '/gallery',
    ],
    activeHomeSections: ['faqs', 'health-awareness'],
    children: [
      {
        id: 'patient-information',
        label: 'Patient Information',
        translationKey: 'navigation.patientInformation',
        path: PATIENT_INFO_ROUTE_PATH,
        icon: 'clipboard',
        displayOrder: 1,
        isVisible: true,
        isEnabled: true,
        activeRoutes: ['patient-info'],
        activeRoutePatterns: ['/patient-information', '/patient-guide'],
      },
      {
        id: 'faqs',
        label: 'FAQs',
        translationKey: 'navigation.faqs',
        path: FAQS_ROUTE_PATH,
        icon: 'help',
        displayOrder: 2,
        isVisible: true,
        isEnabled: true,
        activeRoutes: ['faqs'],
        activeRoutePatterns: ['/faqs', '/faq', '/frequently-asked-questions'],
        activeHomeSections: ['faqs'],
      },
      {
        id: 'health-awareness',
        label: 'Health Awareness',
        translationKey: 'navigation.healthAwareness',
        path: HEALTH_AWARENESS_ROUTE_PATH,
        icon: 'heartPulse',
        displayOrder: 3,
        isVisible: true,
        isEnabled: true,
        activeRoutes: ['health-awareness', 'health-article'],
        activeRoutePatterns: ['/health-awareness', '/health-awareness/*'],
        activeHomeSections: ['health-awareness'],
      },
      {
        id: 'gallery',
        label: 'Gallery',
        translationKey: 'navigation.gallery',
        path: '/gallery',
        icon: 'images',
        displayOrder: 4,
        isVisible: true,
        isEnabled: false,
        activeRoutePatterns: ['/gallery'],
      },
    ],
  },
  {
    id: 'contact',
    label: 'Contact Us',
    translationKey: 'navigation.contact',
    path: CONTACT_ROUTE_PATH,
    displayOrder: 6,
    isVisible: true,
    isEnabled: true,
    activeRoutes: ['contact'],
    activeRoutePatterns: ['/contact-us', '/contact'],
    activeHomeSections: ['contact'],
  },
];

export interface NavigationLocaleStrings {
  items: Record<NavTranslationKey, string>;
  bookAppointment: string;
  bookAppointmentShort: string;
  comingSoon: string;
  openMenuLabel: string;
  closeMenuLabel: string;
  languageLabel: string;
  footerGroups: {
    about: string;
    services: string;
    patientResources: string;
    contact: string;
  };
  legal: {
    privacy: string;
    terms: string;
    medicalDisclaimer: string;
  };
}

export const NAVIGATION_TRANSLATIONS: Record<SiteLanguage, NavigationLocaleStrings> = {
  en: {
    items: {
      'navigation.home': 'Home',
      'navigation.about': 'About',
      'navigation.aboutUs': 'About Us',
      'navigation.leadership': 'Leadership & Management',
      'navigation.services': 'Services',
      'navigation.medicalServices': 'Our Medical Services',
      'navigation.diagnostics': 'Diagnostic Centre',
      'navigation.facilities': 'Our Facilities',
      'navigation.healthPackages': 'Health Packages',
      'navigation.patientGuide': 'Patient Guide',
      'navigation.patientInformation': 'Patient Information',
      'navigation.faqs': 'FAQs',
      'navigation.healthAwareness': 'Health Awareness',
      'navigation.gallery': 'Gallery',
      'navigation.contact': 'Contact Us',
    },
    bookAppointment: 'Book Appointment',
    bookAppointmentShort: 'Book',
    comingSoon: 'Soon',
    openMenuLabel: 'Open navigation menu',
    closeMenuLabel: 'Close navigation menu',
    languageLabel: 'Language',
    footerGroups: {
      about: 'About',
      services: 'Services',
      patientResources: 'Patient Resources',
      contact: 'Contact',
    },
    legal: {
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      medicalDisclaimer: 'Medical Disclaimer',
    },
  },
  mr: {
    items: {
      'navigation.home': 'मुख्यपृष्ठ',
      'navigation.about': 'आमच्याबद्दल',
      'navigation.aboutUs': 'उपचार PLUS बद्दल',
      'navigation.leadership': 'नेतृत्व आणि व्यवस्थापन',
      'navigation.services': 'सेवा',
      'navigation.medicalServices': 'वैद्यकीय सेवा',
      'navigation.diagnostics': 'डायग्नोस्टिक सेंटर',
      'navigation.facilities': 'आमच्या सुविधा',
      'navigation.healthPackages': 'आरोग्य पॅकेजेस',
      'navigation.patientGuide': 'रुग्ण मार्गदर्शन',
      'navigation.patientInformation': 'रुग्ण माहिती',
      'navigation.faqs': 'नेहमीचे प्रश्न',
      'navigation.healthAwareness': 'आरोग्य जनजागृती',
      'navigation.gallery': 'गॅलरी',
      'navigation.contact': 'संपर्क',
    },
    bookAppointment: 'अपॉइंटमेंट बुक करा',
    bookAppointmentShort: 'अपॉइंटमेंट',
    comingSoon: 'लवकरच',
    openMenuLabel: 'नेव्हिगेशन मेनू उघडा',
    closeMenuLabel: 'नेव्हिगेशन मेनू बंद करा',
    languageLabel: 'भाषा',
    footerGroups: {
      about: 'आमच्याबद्दल',
      services: 'सेवा',
      patientResources: 'रुग्ण माहिती',
      contact: 'संपर्क',
    },
    legal: {
      privacy: 'गोपनीयता धोरण',
      terms: 'अटी व शर्ती',
      medicalDisclaimer: 'वैद्यकीय अस्वीकरण',
    },
  },
  hi: {
    items: {
      'navigation.home': 'होम',
      'navigation.about': 'हमारे बारे में',
      'navigation.aboutUs': 'उपचार PLUS के बारे में',
      'navigation.leadership': 'नेतृत्व एवं प्रबंधन',
      'navigation.services': 'सेवाएँ',
      'navigation.medicalServices': 'हमारी चिकित्सा सेवाएँ',
      'navigation.diagnostics': 'डायग्नोस्टिक सेंटर',
      'navigation.facilities': 'हमारी सुविधाएँ',
      'navigation.healthPackages': 'हेल्थ पैकेजेस',
      'navigation.patientGuide': 'रोगी मार्गदर्शन',
      'navigation.patientInformation': 'रोगी जानकारी',
      'navigation.faqs': 'सामान्य प्रश्न',
      'navigation.healthAwareness': 'स्वास्थ्य जागरूकता',
      'navigation.gallery': 'गैलरी',
      'navigation.contact': 'संपर्क करें',
    },
    bookAppointment: 'अपॉइंटमेंट बुक करें',
    bookAppointmentShort: 'अपॉइंटमेंट',
    comingSoon: 'शीघ्र',
    openMenuLabel: 'नेविगेशन मेनू खोलें',
    closeMenuLabel: 'नेविगेशन मेनू बंद करें',
    languageLabel: 'भाषा',
    footerGroups: {
      about: 'हमारे बारे में',
      services: 'सेवाएँ',
      patientResources: 'रोगी संसाधन',
      contact: 'संपर्क',
    },
    legal: {
      privacy: 'गोपनीयता नीति',
      terms: 'नियम एवं शर्तें',
      medicalDisclaimer: 'चिकित्सा अस्वीकरण',
    },
  },
};

export function getNavLabel(key: NavTranslationKey, language: SiteLanguage): string {
  return NAVIGATION_TRANSLATIONS[language]?.items[key] ?? NAVIGATION_TRANSLATIONS.en.items[key];
}

export interface FooterClinicLocaleStrings {
  description: string;
  address: string;
  timings: string;
  copyright: string;
}

export const FOOTER_CLINIC_BY_LANG: Record<SiteLanguage, FooterClinicLocaleStrings> = {
  en: {
    description: 'Compassionate, reliable and patient-focused healthcare for you and your family.',
    address:
      'Shop No. 1, 2 & 3, Ground Floor, Shri Sai Krupa Residency, Mhasrul–Peth Link Road, Mhasrul, Nashik – 422003, Maharashtra, India.',
    timings: 'Working Hours: To be announced',
    copyright: '© 2025 Upchar PLUS Polyclinic & Diagnostic Centre. All Rights Reserved.',
  },
  mr: {
    description: 'तुमच्या आणि तुमच्या कुटुंबासाठी संवेदनशील, विश्वासार्ह आणि रुग्ण-केंद्रित आरोग्यसेवा.',
    address:
      'दुकान क्र. १, २ व ३, तळमजला, श्री साई कृपा रेसिडेन्सी, म्हसरूळ–पेठ लिंक रोड, म्हसरूळ, नाशिक – ४२२००३, महाराष्ट्र, भारत.',
    timings: 'कामाची वेळ: लवकरच जाहीर केली जाईल',
    copyright: '© २०२५ उपचार PLUS पॉलिक्लिनिक अँड डायग्नोस्टिक सेंटर. सर्व हक्क राखीव.',
  },
  hi: {
    description: 'आपके और आपके परिवार के लिए संवेदनशील, विश्वसनीय और रोगी-केंद्रित स्वास्थ्य सेवा।',
    address:
      'शॉप नं. 1, 2 व 3, भूतल, श्री साई कृपा रेजीडेंसी, म्हसरूल–पेठ लिंक रोड, म्हसरूल, नासिक – 422003, महाराष्ट्र, भारत।',
    timings: 'कार्य समय: शीघ्र घोषित किया जाएगा',
    copyright: '© 2025 उपचार PLUS पॉलीक्लिनिक एंड डायग्नोस्टिक सेंटर। सर्वाधिकार सुरक्षित।',
  },
};
