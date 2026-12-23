export type ContactLanguage = 'en' | 'mr' | 'hi';

export const UPCHAR_OFFICIAL_ADDRESS =
  'Shop No. 1, 2 & 3, Ground Floor, Shri Sai Krupa Residency, Mhasrul–Peth Link Road, Mhasrul, Nashik – 422003, Maharashtra, India.';

export const UPCHAR_SHORT_ADDRESS = 'Mhasrul–Peth Link Road, Nashik – 422003.';

export const UPCHAR_MAP_QUERY =
  'Shri Sai Krupa Residency, Mhasrul-Peth Link Road, Mhasrul, Nashik, Maharashtra 422003, India';

export const UPCHAR_DEFAULT_MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
  UPCHAR_MAP_QUERY
)}`;

export interface ContactSocialLinks {
  facebook: string | null;
  instagram: string | null;
  youtube: string | null;
  whatsapp: string | null;
}

export interface ContactConfig {
  clinicName: string;
  clinicSubtitle: string;
  marathiName: string;
  tagline: string;
  address: string;
  shortAddress: string;
  phone: string | null;
  whatsapp: string | null;
  email: string | null;
  mapsUrl: string;
  customMapEmbedUrl: string | null;
  workingHours: string;
  turnstileSiteKey: string | null;
  enquiryEndpoint: string;
  socialLinks: ContactSocialLinks;
}

function readEnvValue(key: string): string | null {
  try {
    const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env;
    const value = env?.[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value.trim();
    }
  } catch {
    // Non-Vite runtime (e.g. node:test)
  }
  return null;
}

export function normalizeDialableNumber(phone: string | null): string | null {
  if (!phone) return null;
  const cleaned = phone.replace(/[^\d+]/g, '');
  return cleaned.length >= 10 ? cleaned : null;
}

/** The clinic's official number, for calls and WhatsApp. The VITE_CLINIC_* settings override it. */
export const UPCHAR_OFFICIAL_NUMBER = '+91 93256 39461';

export const WHATSAPP_DEFAULT_MESSAGE =
  'Hello Upchar PLUS, I would like to enquire about an appointment. Please share the available timings and details. Thank you.';

/** Prefilled messages by service page slug (see seo/servicePages.ts). */
export const WHATSAPP_SERVICE_MESSAGES: Record<string, string> = {
  'general-medicine': 'Hello Upchar PLUS, I would like to enquire about a General Medicine appointment.',
  'diabetes-care': 'Hello Upchar PLUS, I would like to enquire about a Diabetes Care appointment.',
  hypertension: 'Hello Upchar PLUS, I would like to enquire about a Hypertension Care appointment.',
  ultrasonography: 'Hello Upchar PLUS, I would like to enquire about USG / Sonography services.',
  'x-ray': 'Hello Upchar PLUS, I would like to enquire about X-ray services.',
  'pathology-lab': 'Hello Upchar PLUS, I would like to enquire about Pathology and Lab Tests.',
  ecg: 'Hello Upchar PLUS, I would like to enquire about ECG services.',
  '2d-echocardiography': 'Hello Upchar PLUS, I would like to enquire about 2D Echo services.',
  'pulmonary-function-test':
    'Hello Upchar PLUS, I would like to enquire about PFT (Pulmonary Function Test) services.',
  pharmacy: 'Hello Upchar PLUS, I would like to enquire about Pharmacy services.',
  daycare: 'Hello Upchar PLUS, I would like to enquire about Daycare services.',
};

export const WHATSAPP_LABELS: Record<
  ContactLanguage,
  { chat: string; enquire: string; floating: string; prefer: string; chatWithTeam: string }
> = {
  en: {
    chat: 'Chat on WhatsApp',
    enquire: 'Enquire on WhatsApp',
    floating: 'Chat with Upchar PLUS on WhatsApp',
    prefer: 'Prefer WhatsApp?',
    chatWithTeam: 'Chat with our team.',
  },
  mr: {
    chat: 'WhatsApp वर चॅट करा',
    enquire: 'WhatsApp वर चौकशी करा',
    floating: 'उपचार PLUS शी WhatsApp वर चॅट करा',
    prefer: 'WhatsApp सोयीचे आहे?',
    chatWithTeam: 'आमच्या टीमशी चॅट करा.',
  },
  hi: {
    chat: 'WhatsApp पर चैट करें',
    enquire: 'WhatsApp पर पूछताछ करें',
    floating: 'उपचार PLUS से WhatsApp पर चैट करें',
    prefer: 'WhatsApp पसंद है?',
    chatWithTeam: 'हमारी टीम से चैट करें।',
  },
};

export function buildWhatsappHref(
  whatsapp: string | null,
  message: string = WHATSAPP_DEFAULT_MESSAGE
): string | null {
  if (!whatsapp) return null;
  const digits = whatsapp.replace(/\D/g, '');
  if (digits.length < 10) return null;
  const normalized = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`;
}

export function buildGoogleMapsEmbedUrl(options: {
  apiKey: string | null;
  query?: string;
  language?: ContactLanguage;
  zoom?: number;
  customEmbedUrl?: string | null;
}): string | null {
  if (options.customEmbedUrl && options.customEmbedUrl.trim().length > 0) {
    return options.customEmbedUrl.trim();
  }
  if (!options.apiKey || options.apiKey.trim().length === 0) {
    return null;
  }

  const params = new URLSearchParams({
    key: options.apiKey.trim(),
    q: options.query || UPCHAR_MAP_QUERY,
    zoom: String(options.zoom ?? 16),
    maptype: 'roadmap',
    region: 'IN',
    language: options.language || 'en',
  });

  return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
}

export const contactConfig: ContactConfig = {
  clinicName: 'UPCHAR PLUS',
  clinicSubtitle: 'POLYCLINIC & DIAGNOSTIC CENTRE',
  marathiName: 'उपचार PLUS',
  tagline: 'Your Health. Our Priority.',
  address: UPCHAR_OFFICIAL_ADDRESS,
  shortAddress: UPCHAR_SHORT_ADDRESS,
  phone: readEnvValue('VITE_CLINIC_PHONE') || UPCHAR_OFFICIAL_NUMBER,
  whatsapp: readEnvValue('VITE_CLINIC_WHATSAPP') || UPCHAR_OFFICIAL_NUMBER,
  email: readEnvValue('VITE_CLINIC_EMAIL') || 'care@upcharplus.com',
  mapsUrl: readEnvValue('VITE_CLINIC_MAPS_URL') || UPCHAR_DEFAULT_MAPS_URL,
  customMapEmbedUrl: readEnvValue('VITE_CLINIC_MAP_EMBED_URL'),
  workingHours: readEnvValue('VITE_CLINIC_WORKING_HOURS') || 'To be announced',
  turnstileSiteKey: readEnvValue('VITE_TURNSTILE_SITE_KEY'),
  enquiryEndpoint: '/api/contact-enquiries',
  socialLinks: {
    facebook: readEnvValue('VITE_SOCIAL_FACEBOOK'),
    instagram: readEnvValue('VITE_SOCIAL_INSTAGRAM'),
    youtube: readEnvValue('VITE_SOCIAL_YOUTUBE'),
    whatsapp: buildWhatsappHref(readEnvValue('VITE_CLINIC_WHATSAPP') || UPCHAR_OFFICIAL_NUMBER),
  },
};

export interface ContactLocaleContent {
  breadcrumb: {
    homeLabel: string;
    currentLabel: string;
  };
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    callUsCta: string;
    bookAppointmentCta: string;
    imageAlt: string;
  };
  quickCards: {
    call: { title: string; description: string; fallbackLabel: string };
    whatsapp: { title: string; description: string; fallbackLabel: string };
    email: { title: string; description: string; fallbackLabel: string };
    visit: { title: string; description: string };
  };
  form: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    fields: {
      fullNameLabel: string;
      fullNamePlaceholder: string;
      mobileLabel: string;
      mobilePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      topicLabel: string;
      topicPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
    };
    submitLabel: string;
    submittingLabel: string;
    turnstileNotConfiguredNote: string;
    successMessage: string;
    referencePrefix: string;
  };
  centre: {
    eyebrow: string;
    locationLabel: string;
    phoneLabel: string;
    emailLabel: string;
    whatsappLabel: string;
    workingHoursLabel: string;
    pendingLabel: string;
    getDirectionsCta: string;
    mapTitle: string;
    mapFallbackTitle: string;
    mapFallbackDescription: string;
  };
  benefits: {
    sectionLabel: string;
    items: Array<{
      id: string;
      icon: 'calendar' | 'whatsapp' | 'location' | 'guidance';
      title: string;
      description: string;
    }>;
  };
  finalCta: {
    headingLine1: string;
    headingLine2Prefix: string;
    headingLine2Highlight: string;
    description: string;
    bookCta: string;
    callCta: string;
  };
}

export const CONTACT_LOCALE_CONTENT: Record<ContactLanguage, ContactLocaleContent> = {
  en: {
    breadcrumb: {
      homeLabel: 'Home',
      currentLabel: 'Contact Us',
    },
    hero: {
      eyebrow: 'CONTACT US',
      headingLine1: "Let's Connect for",
      headingLine2: 'Better Care.',
      description:
        'Book an appointment, send an enquiry, or get assistance about our services, diagnostics, health check-ups, or facilities. Our team is here to help you.',
      callUsCta: 'Call Us',
      bookAppointmentCta: 'Book Appointment',
      imageAlt:
        'Spacious and bright modern healthcare clinic reception desk with warm wood paneling, clean seating and indoor greenery',
    },
    quickCards: {
      call: {
        title: 'Call Us',
        description: 'Speak with our reception team.',
        fallbackLabel: 'Phone number to be announced',
      },
      whatsapp: {
        title: 'WhatsApp',
        description: 'Get quick assistance and appointment support.',
        fallbackLabel: 'WhatsApp number to be announced',
      },
      email: {
        title: 'Email Us',
        description: 'Reach out for queries and support.',
        fallbackLabel: 'Email to be announced',
      },
      visit: {
        title: 'Visit Us',
        description: UPCHAR_SHORT_ADDRESS,
      },
    },
    form: {
      eyebrow: 'ENQUIRY FORM',
      headingPrefix: 'Send Us a ',
      headingHighlight: 'Message',
      description: 'Fill in the form and our team will get back to you shortly.',
      fields: {
        fullNameLabel: 'Your Name',
        fullNamePlaceholder: 'Enter your full name',
        mobileLabel: 'Mobile Number',
        mobilePlaceholder: '+91 XXXXX XXXXX',
        emailLabel: 'Email Address',
        emailPlaceholder: 'Enter your email address',
        topicLabel: 'Enquiry About',
        topicPlaceholder: 'Select a topic',
        messageLabel: 'Your Message',
        messagePlaceholder: 'How can we help you?',
      },
      submitLabel: 'Send Message',
      submittingLabel: 'Sending Message...',
      turnstileNotConfiguredNote:
        'Protected by Cloudflare Turnstile spam verification when enabled for this site.',
      successMessage:
        'Thank you for contacting UPCHAR PLUS. Your enquiry has been submitted successfully. Our team will get back to you shortly.',
      referencePrefix: 'Enquiry Reference:',
    },
    centre: {
      eyebrow: 'OUR CENTRE',
      locationLabel: 'Address',
      phoneLabel: 'Phone',
      emailLabel: 'Email',
      whatsappLabel: 'WhatsApp',
      workingHoursLabel: 'Working Hours',
      pendingLabel: 'To be announced',
      getDirectionsCta: 'Get Directions',
      mapTitle: 'Upchar PLUS Polyclinic & Diagnostic Centre location on Google Maps',
      mapFallbackTitle: 'View Clinic Location on Google Maps',
      mapFallbackDescription:
        'Use Get Directions above to open live navigation to our clinic in Mhasrul, Nashik.',
    },
    benefits: {
      sectionLabel: 'Contact Benefits',
      items: [
        {
          id: 'appointment-assistance',
          icon: 'calendar',
          title: 'Easy Appointment Assistance',
          description: 'Book, reschedule, or get help with your appointment quickly.',
        },
        {
          id: 'whatsapp-support',
          icon: 'whatsapp',
          title: 'WhatsApp Support',
          description: 'Get quick responses to your enquiries on WhatsApp.',
        },
        {
          id: 'convenient-location',
          icon: 'location',
          title: 'Convenient Location',
          description: 'Easily accessible at Mhasrul–Peth Link Road, Nashik.',
        },
        {
          id: 'patient-guidance',
          icon: 'guidance',
          title: 'Patient-Friendly Guidance',
          description: 'Clear information and support for a smooth healthcare experience.',
        },
      ],
    },
    finalCta: {
      headingLine1: 'Book an Appointment or',
      headingLine2Prefix: 'Contact Our ',
      headingLine2Highlight: 'Reception',
      description:
        'Reach out to our team for appointments, test enquiries, or any assistance related to our services and facilities.',
      bookCta: 'Book Appointment',
      callCta: 'Call Reception',
    },
  },
  mr: {
    breadcrumb: {
      homeLabel: 'मुख्यपृष्ठ',
      currentLabel: 'संपर्क साधा',
    },
    hero: {
      eyebrow: 'संपर्क साधा',
      headingLine1: 'उत्तम आरोग्यासाठी',
      headingLine2: 'आमच्याशी जोडून घ्या.',
      description:
        'अपॉइंटमेंट बुक करा, चौकशी पाठवा किंवा आमच्या सेवा, निदान सुविधा, आरोग्य तपासणी पॅकेजेस व सुविधांबद्दल माहिती मिळवा. आमची टीम तुमच्या मदतीसाठी सदैव तयार आहे.',
      callUsCta: 'कॉल करा',
      bookAppointmentCta: 'अपॉइंटमेंट बुक करा',
      imageAlt: 'आधुनिक व स्वच्छ आरोग्य केंद्राचे रिसेप्शन दालन',
    },
    quickCards: {
      call: {
        title: 'कॉल करा',
        description: 'आमच्या रिसेप्शन टीमशी बोला.',
        fallbackLabel: 'फोन नंबर लवकरच जाहीर होईल',
      },
      whatsapp: {
        title: 'व्हॉट्सअॅप',
        description: 'त्वरित मदत व अपॉइंटमेंट सहाय्य मिळवा.',
        fallbackLabel: 'व्हॉट्सअॅप नंबर लवकरच जाहीर होईल',
      },
      email: {
        title: 'ईमेल करा',
        description: 'चौकशी आणि सहाय्यासाठी ईमेल पाठवा.',
        fallbackLabel: 'ईमेल लवकरच जाहीर होईल',
      },
      visit: {
        title: 'भेट द्या',
        description: 'म्हसरूळ–पेठ लिंक रोड, नाशिक – ४२२००३.',
      },
    },
    form: {
      eyebrow: 'चौकशी अर्ज',
      headingPrefix: 'आम्हाला ',
      headingHighlight: 'संदेश पाठवा',
      description: 'खालील माहिती भरा, आमची टीम लवकरच तुमच्याशी संपर्क साधेल.',
      fields: {
        fullNameLabel: 'तुमचे नाव',
        fullNamePlaceholder: 'तुमचे पूर्ण नाव लिहा',
        mobileLabel: 'मोबाईल नंबर',
        mobilePlaceholder: '+91 XXXXX XXXXX',
        emailLabel: 'ईमेल पत्ता',
        emailPlaceholder: 'तुमचा ईमेल पत्ता लिहा',
        topicLabel: 'चौकशीचा विषय',
        topicPlaceholder: 'विषय निवडा',
        messageLabel: 'तुमचा संदेश',
        messagePlaceholder: 'आम्ही तुम्हाला कशी मदत करू शकतो?',
      },
      submitLabel: 'संदेश पाठवा',
      submittingLabel: 'संदेश पाठवत आहे...',
      turnstileNotConfiguredNote:
        'या साइटसाठी सक्रिय केल्यावर Cloudflare Turnstile सुरक्षा पडताळणी आपोआप लागू होते.',
      successMessage:
        'Thank you for contacting UPCHAR PLUS. Your enquiry has been submitted successfully. Our team will get back to you shortly.',
      referencePrefix: 'चौकशी संदर्भ क्रमांक:',
    },
    centre: {
      eyebrow: 'आमचे केंद्र',
      locationLabel: 'पत्ता',
      phoneLabel: 'फोन',
      emailLabel: 'ईमेल',
      whatsappLabel: 'व्हॉट्सअॅप',
      workingHoursLabel: 'कामकाजाची वेळ',
      pendingLabel: 'लवकरच जाहीर होईल',
      getDirectionsCta: 'दिशादर्शक मिळवा',
      mapTitle: 'उपचार PLUS पॉलिक्लिनिक व डायग्नोस्टिक सेंटरचे Google Maps वरील ठिकाण',
      mapFallbackTitle: 'Google Maps वर केंद्राचे ठिकाण पहा',
      mapFallbackDescription:
        'म्हसरूळ, नाशिक येथील आमच्या केंद्राच्या दिशांसाठी वरील दिशादर्शक बटणावर क्लिक करा.',
    },
    benefits: {
      sectionLabel: 'संपर्क फायदे',
      items: [
        {
          id: 'appointment-assistance',
          icon: 'calendar',
          title: 'सोपी अपॉइंटमेंट मदत',
          description: 'अपॉइंटमेंट बुक करणे किंवा बदलणे यासाठी जलद सहाय्य.',
        },
        {
          id: 'whatsapp-support',
          icon: 'whatsapp',
          title: 'व्हॉट्सअॅप सहाय्य',
          description: 'तुमच्या प्रश्नांसाठी व्हॉट्सअॅपवर त्वरित प्रतिसाद.',
        },
        {
          id: 'convenient-location',
          icon: 'location',
          title: 'सोयीचे ठिकाण',
          description: 'म्हसरूळ–पेठ लिंक रोड, नाशिक येथे सहज पोहोचण्यायोग्य.',
        },
        {
          id: 'patient-guidance',
          icon: 'guidance',
          title: 'रुग्णस्नेही मार्गदर्शन',
          description: 'सहज आणि विश्वासार्ह आरोग्य अनुभवासाठी स्पष्ट माहिती.',
        },
      ],
    },
    finalCta: {
      headingLine1: 'अपॉइंटमेंट बुक करा किंवा',
      headingLine2Prefix: 'आमच्या ',
      headingLine2Highlight: 'रिसेप्शनशी संपर्क साधा',
      description:
        'अपॉइंटमेंट, निदान तपासणी चौकशी किंवा सेवा व सुविधांबद्दल माहितीसाठी आमच्या टीमशी संपर्क साधा.',
      bookCta: 'अपॉइंटमेंट बुक करा',
      callCta: 'रिसेप्शनला कॉल करा',
    },
  },
  hi: {
    breadcrumb: {
      homeLabel: 'होम',
      currentLabel: 'संपर्क करें',
    },
    hero: {
      eyebrow: 'संपर्क करें',
      headingLine1: 'बेहतर देखभाल के लिए',
      headingLine2: 'हमसे जुड़ें।',
      description:
        'अपॉइंटमेंट बुक करें, पूछताछ भेजें, या हमारी सेवाओं, डायग्नोस्टिक्स, हेल्थ चेक-अप या सुविधाओं के बारे में सहायता प्राप्त करें। हमारी टीम आपकी मदद के लिए तत्पर है।',
      callUsCta: 'कॉल करें',
      bookAppointmentCta: 'अपॉइंटमेंट बुक करें',
      imageAlt: 'आधुनिक और स्वच्छ हेल्थकेयर क्लिनिक का रिसेप्शन क्षेत्र',
    },
    quickCards: {
      call: {
        title: 'कॉल करें',
        description: 'हमारी रिसेप्शन टीम से बात करें।',
        fallbackLabel: 'फोन नंबर जल्द घोषित होगा',
      },
      whatsapp: {
        title: 'व्हाट्सएप',
        description: 'त्वरित सहायता और अपॉइंटमेंट सपोर्ट पाएं।',
        fallbackLabel: 'व्हाट्सएप नंबर जल्द घोषित होगा',
      },
      email: {
        title: 'ईमेल करें',
        description: 'प्रश्नों और सहायता के लिए संपर्क करें।',
        fallbackLabel: 'ईमेल जल्द घोषित होगा',
      },
      visit: {
        title: 'हमसे मिलें',
        description: 'म्हसरूल–पेठ लिंक रोड, नाशिक – 422003।',
      },
    },
    form: {
      eyebrow: 'पूछताछ फॉर्म',
      headingPrefix: 'हमें एक ',
      headingHighlight: 'संदेश भेजें',
      description: 'फॉर्म भरें और हमारी टीम जल्द ही आपसे संपर्क करेगी।',
      fields: {
        fullNameLabel: 'आपका नाम',
        fullNamePlaceholder: 'अपना पूरा नाम दर्ज करें',
        mobileLabel: 'मोबाइल नंबर',
        mobilePlaceholder: '+91 XXXXX XXXXX',
        emailLabel: 'ईमेल पता',
        emailPlaceholder: 'अपना ईमेल पता दर्ज करें',
        topicLabel: 'पूछताछ का विषय',
        topicPlaceholder: 'एक विषय चुनें',
        messageLabel: 'आपका संदेश',
        messagePlaceholder: 'हम आपकी कैसे मदद कर सकते हैं?',
      },
      submitLabel: 'संदेश भेजें',
      submittingLabel: 'संदेश भेजा जा रहा है...',
      turnstileNotConfiguredNote:
        'इस साइट के लिए सक्षम होने पर Cloudflare Turnstile स्पैम सुरक्षा स्वतः सक्रिय होती है।',
      successMessage:
        'Thank you for contacting UPCHAR PLUS. Your enquiry has been submitted successfully. Our team will get back to you shortly.',
      referencePrefix: 'पूछताछ संदर्भ संख्या:',
    },
    centre: {
      eyebrow: 'हमारा केंद्र',
      locationLabel: 'पता',
      phoneLabel: 'फोन',
      emailLabel: 'ईमेल',
      whatsappLabel: 'व्हाट्सएप',
      workingHoursLabel: 'कार्य समय',
      pendingLabel: 'जल्द घोषित होगा',
      getDirectionsCta: 'दिशा-निर्देश प्राप्त करें',
      mapTitle: 'Google Maps पर उपचार PLUS पॉलिक्लिनिक और डायग्नोस्टिक सेंटर का स्थान',
      mapFallbackTitle: 'Google Maps पर क्लिनिक का स्थान देखें',
      mapFallbackDescription:
        'म्हसरूल, नाशिक में हमारे क्लिनिक के लिए ऊपर दिशा-निर्देश पर क्लिक करें।',
    },
    benefits: {
      sectionLabel: 'संपर्क लाभ',
      items: [
        {
          id: 'appointment-assistance',
          icon: 'calendar',
          title: 'आसान अपॉइंटमेंट सहायता',
          description: 'जल्दी से अपॉइंटमेंट बुक करें, बदलें या सहायता पाएं।',
        },
        {
          id: 'whatsapp-support',
          icon: 'whatsapp',
          title: 'व्हाट्सएप सहायता',
          description: 'व्हाट्सएप पर अपनी पूछताछ का त्वरित उत्तर पाएं।',
        },
        {
          id: 'convenient-location',
          icon: 'location',
          title: 'सुविधाजनक स्थान',
          description: 'म्हसरूल–पेठ लिंक रोड, नाशिक में आसानी से पहुंच योग्य।',
        },
        {
          id: 'patient-guidance',
          icon: 'guidance',
          title: 'रोगी-अनुकूल मार्गदर्शन',
          description: 'सहज स्वास्थ्य अनुभव के लिए स्पष्ट जानकारी और सहयोग।',
        },
      ],
    },
    finalCta: {
      headingLine1: 'अपॉइंटमेंट बुक करें या',
      headingLine2Prefix: 'हमारे ',
      headingLine2Highlight: 'रिसेप्शन से संपर्क करें',
      description:
        'अपॉइंटमेंट, जांच पूछताछ या हमारी सेवाओं और सुविधाओं से जुड़ी किसी भी सहायता के लिए हमारी टीम से संपर्क करें।',
      bookCta: 'अपॉइंटमेंट बुक करें',
      callCta: 'रिसेप्शन को कॉल करें',
    },
  },
};

export function getContactContentByLang(lang: ContactLanguage): ContactLocaleContent {
  return CONTACT_LOCALE_CONTENT[lang] ?? CONTACT_LOCALE_CONTENT.en;
}
