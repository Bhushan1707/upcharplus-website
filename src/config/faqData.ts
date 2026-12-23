export type FaqLanguage = 'en' | 'mr' | 'hi';

export type FaqCategoryId =
  | 'general-information'
  | 'appointments-visits'
  | 'diagnostic-services'
  | 'health-checkup-packages'
  | 'facilities-amenities'
  | 'reports-follow-up';

export type FaqCategoryIconKey =
  | 'general'
  | 'appointments'
  | 'diagnostics'
  | 'packages'
  | 'facilities'
  | 'reports';

export type FaqTrustIconKey = 'clear' | 'guidance' | 'support' | 'trusted';

export interface FaqQuestionItem {
  id: string;
  question: string;
  answerParagraphs: string[];
  bulletItems?: string[];
  closingNote?: string;
  mapLink?: {
    label: string;
    url: string;
  };
}

export interface FaqCategory {
  id: FaqCategoryId;
  title: string;
  shortLines: [string, string];
  icon: FaqCategoryIconKey;
  questions: FaqQuestionItem[];
}

export interface FaqTrustItem {
  id: string;
  title: string;
  description: string;
  icon: FaqTrustIconKey;
}

export interface FaqLocaleContent {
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
  topicSection: {
    headingPrefix: string;
    headingHighlight: string;
    headingSuffix: string;
    subtitle: string;
    ariaLabel: string;
  };
  mainFaqSection: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    headingHighlight: string;
    description: string;
    questionsCountSuffix: string;
    showingTopicPrefix: string;
  };
  categories: FaqCategory[];
  supportStrip: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  trustSection: {
    headingPrefix: string;
    headingHighlight: string;
    description: string;
    items: FaqTrustItem[];
  };
  finalCta: {
    headingLine1: string;
    headingLine2: string;
    description: string;
    buttonLabel: string;
  };
}

export const UPCHAR_GOOGLE_MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=Shop+No.+1%2C+2+%26+3%2C+Ground+Floor%2C+Shri+Sai+Krupa+Residency%2C+Mhasrul-Peth+Link+Road%2C+Mhasrul%2C+Nashik+422003%2C+Maharashtra%2C+India';

const EN_CONTENT: FaqLocaleContent = {
  breadcrumb: {
    homeLabel: 'Home',
    currentLabel: 'FAQs',
  },
  hero: {
    eyebrow: 'FREQUENTLY ASKED QUESTIONS',
    headingLine1: 'Your Questions,',
    headingLine2: 'Our Answers.',
    description:
      'Find answers to common questions about our services, diagnostic facilities, health check-up packages, appointments and your visit to Upchar PLUS.',
    primaryCta: 'Book an Appointment',
    secondaryCta: 'Contact Us',
    imageAlt:
      'Friendly Indian female doctor having an attentive medical consultation with a patient in a bright modern clinic consultation room',
  },
  topicSection: {
    headingPrefix: 'Explore ',
    headingHighlight: 'FAQs',
    headingSuffix: ' by Topic',
    subtitle: 'Choose a category below to find answers related to your specific query.',
    ariaLabel: 'FAQ topic categories',
  },
  mainFaqSection: {
    eyebrow: 'FAQs',
    headingLine1: 'Common',
    headingLine2: 'Questions',
    headingHighlight: 'and Answers',
    description:
      'Browse through frequently asked questions to get the information you need.',
    questionsCountSuffix: 'questions',
    showingTopicPrefix: 'Showing topic:',
  },
  categories: [
    {
      id: 'general-information',
      title: 'General Information',
      shortLines: ['General', 'Information'],
      icon: 'general',
      questions: [
        {
          id: 'gen-what-is-upchar',
          question: 'What is Upchar PLUS Polyclinic & Diagnostic Centre?',
          answerParagraphs: [
            'Upchar PLUS is a healthcare and diagnostic centre in Mhasrul, Nashik, established with the objective of bringing medical consultation, diagnostic investigations and preventive healthcare services under one roof.',
          ],
        },
        {
          id: 'gen-where-located',
          question: 'Where is Upchar PLUS located?',
          answerParagraphs: [
            'Upchar PLUS is located at:',
            'Shop No. 1, 2 & 3, Ground Floor, Shri Sai Krupa Residency, Mhasrul–Peth Link Road, Mhasrul, Nashik – 422003, Maharashtra, India.',
          ],
          mapLink: {
            label: 'View on Google Maps',
            url: UPCHAR_GOOGLE_MAPS_URL,
          },
        },
        {
          id: 'gen-available-services',
          question: 'What services are available at Upchar PLUS?',
          answerParagraphs: [
            "The centre's planned service offerings include General Medicine, Ultrasonography, Laboratory Investigations, X-ray, ECG, 2D Echocardiography, PFT, Pharmacy and Day-care Facilities.",
            'Availability of individual services should be confirmed with reception.',
          ],
        },
        {
          id: 'gen-all-age-groups',
          question: 'Do you provide healthcare services for all age groups?',
          answerParagraphs: [
            'The centre aims to provide medical consultation and healthcare services for individuals and families. Specific services and investigations depend on clinical requirements and availability.',
          ],
        },
        {
          id: 'gen-working-hours',
          question: 'What are the working hours of Upchar PLUS?',
          answerParagraphs: [
            'Working hours will be announced soon.',
            'Please contact reception for the latest information.',
          ],
        },
        {
          id: 'gen-supported-languages',
          question: 'Which languages are supported?',
          answerParagraphs: ['The website supports English, Marathi and Hindi.'],
        },
      ],
    },
    {
      id: 'appointments-visits',
      title: 'Appointments & Visits',
      shortLines: ['Appointments', '& Visits'],
      icon: 'appointments',
      questions: [
        {
          id: 'appt-how-to-book',
          question: 'How can I book an appointment at Upchar PLUS?',
          answerParagraphs: [
            'You can request an appointment through the Book an Appointment option on our website, by calling the centre or by contacting reception through WhatsApp.',
          ],
        },
        {
          id: 'appt-whatsapp',
          question: 'Can I book an appointment through WhatsApp?',
          answerParagraphs: [
            'Yes. You can contact our reception team through the WhatsApp button shown on every page of this website. The team will confirm your appointment.',
          ],
        },
        {
          id: 'appt-walk-in',
          question: 'Can I visit without an appointment?',
          answerParagraphs: [
            'Please contact reception to confirm consultation availability and whether a prior appointment is required.',
          ],
        },
        {
          id: 'appt-confirmation',
          question: 'How will I know whether my appointment is confirmed?',
          answerParagraphs: [
            'Submitting an online appointment request does not automatically confirm your appointment. Our reception team will contact you to confirm the details.',
          ],
        },
        {
          id: 'appt-specific-service',
          question: 'Can I request a particular medical service while booking?',
          answerParagraphs: [
            'Yes. You can select the required service in the appointment request form. Our reception team can assist with availability and further information.',
          ],
        },
        {
          id: 'appt-reschedule',
          question: 'Can I reschedule my appointment?',
          answerParagraphs: [
            'Please contact reception if you need to change your requested appointment date or time.',
          ],
        },
      ],
    },
    {
      id: 'diagnostic-services',
      title: 'Diagnostic Services',
      shortLines: ['Diagnostic', 'Services'],
      icon: 'diagnostics',
      questions: [
        {
          id: 'diag-planned-services',
          question: 'What diagnostic services are planned at Upchar PLUS?',
          answerParagraphs: ['The planned diagnostic services include:'],
          bulletItems: [
            'Ultrasonography (USG)',
            'Laboratory Investigations',
            'X-ray',
            'ECG',
            '2D Echocardiography',
            'Pulmonary Function Test (PFT)',
          ],
          closingNote: 'Please confirm current service availability with reception.',
        },
        {
          id: 'diag-need-appointment',
          question: 'Do I need an appointment for diagnostic tests?',
          answerParagraphs: [
            'Appointment requirements may vary depending on the investigation. Contact reception before visiting to confirm availability and scheduling.',
          ],
        },
        {
          id: 'diag-blood-test-prep',
          question: 'How should I prepare for a blood test?',
          answerParagraphs: [
            'Preparation requirements depend on the specific investigation. Some tests may require fasting, while others may not.',
            'Please confirm the preparation instructions with the laboratory or reception before your visit.',
          ],
        },
        {
          id: 'diag-ultrasound-prep',
          question: 'How should I prepare for an ultrasound examination?',
          answerParagraphs: [
            'Preparation varies according to the type of ultrasound examination.',
            'Please follow the instructions provided by the healthcare team for your specific examination.',
          ],
        },
        {
          id: 'diag-one-location',
          question: 'Are all diagnostic tests available at one location?',
          answerParagraphs: [
            'Upchar PLUS aims to bring multiple diagnostic services together at one centre. Please contact reception to confirm the availability of a specific investigation.',
          ],
        },
        {
          id: 'diag-previous-reports',
          question: 'Can I bring previous diagnostic reports?',
          answerParagraphs: [
            'Yes. You may bring previous relevant investigation reports and medical records to help the consulting doctor understand your medical history.',
          ],
        },
      ],
    },
    {
      id: 'health-checkup-packages',
      title: 'Health Check-up Packages',
      shortLines: ['Health', 'Check-up Packages'],
      icon: 'packages',
      questions: [
        {
          id: 'pkg-planned-list',
          question: 'What health check-up packages are planned at Upchar PLUS?',
          answerParagraphs: ['The proposed packages include:'],
          bulletItems: [
            'Basic Health Check-up',
            'Comprehensive Health Check-up',
            'Diabetes Health Check-up',
            'Cardiac Risk Assessment',
            'Senior Citizen Health Check-up',
            "Women's Health Check-up",
          ],
        },
        {
          id: 'pkg-included-investigations',
          question: 'What investigations are included in each package?',
          answerParagraphs: [
            'The exact investigations included in each package will be published after finalization.',
            'Please contact reception for the latest package information.',
          ],
        },
        {
          id: 'pkg-prices',
          question: 'What is the price of each health check-up package?',
          answerParagraphs: ['Package prices will be announced after finalization.'],
        },
        {
          id: 'pkg-need-appointment',
          question: 'Do I need to book an appointment for a health check-up package?',
          answerParagraphs: [
            'Please contact reception to confirm package availability and appointment requirements.',
          ],
        },
        {
          id: 'pkg-preparation',
          question: 'How should I prepare for a health check-up?',
          answerParagraphs: [
            'Preparation depends on the investigations included in your selected package. Follow the specific instructions provided by the healthcare team.',
          ],
        },
        {
          id: 'pkg-customizable',
          question: 'Are health check-up packages customizable?',
          answerParagraphs: [
            'Please contact our reception team to discuss available packages and the investigations relevant to your requirements.',
          ],
        },
      ],
    },
    {
      id: 'facilities-amenities',
      title: 'Facilities & Amenities',
      shortLines: ['Facilities', '& Amenities'],
      icon: 'facilities',
      questions: [
        {
          id: 'fac-planned-list',
          question: 'What facilities are planned at Upchar PLUS?',
          answerParagraphs: ["The centre's planned facilities include:"],
          bulletItems: [
            'Medical Consultation Rooms',
            'Diagnostic Imaging Facilities',
            'Laboratory Investigation Services',
            'ECG and Cardiac Diagnostic Facilities',
            'Pharmacy',
            'Reception and Patient Registration',
            'Comfortable Waiting Area',
            'Day-care Facilities',
          ],
          closingNote: 'Availability is subject to operational readiness and applicable approvals.',
        },
        {
          id: 'fac-waiting-area',
          question: 'Is there a waiting area for patients?',
          answerParagraphs: [
            'The centre plans to provide a comfortable waiting area for patients and their families.',
          ],
        },
        {
          id: 'fac-pharmacy',
          question: 'Is a pharmacy available at the centre?',
          answerParagraphs: [
            'The centre plans to provide pharmacy services, including prescription-based medicine dispensing, subject to operational availability and stock.',
          ],
        },
        {
          id: 'fac-daycare',
          question: 'Are day-care facilities available?',
          answerParagraphs: [
            'Day-care facilities are planned for suitable patients requiring medical observation or short-duration treatment, subject to staffing, clinical suitability and applicable approvals.',
          ],
        },
        {
          id: 'fac-contact-reception',
          question: 'How can I contact the reception team?',
          answerParagraphs: [
            'You can contact the centre using the official contact details or appointment request options displayed on the website.',
          ],
        },
      ],
    },
    {
      id: 'reports-follow-up',
      title: 'Reports & Follow-up',
      shortLines: ['Reports', '& Follow-up'],
      icon: 'reports',
      questions: [
        {
          id: 'rep-how-receive',
          question: 'How will I receive my diagnostic reports?',
          answerParagraphs: [
            'Please contact reception to understand the reporting and collection process for your specific investigation.',
          ],
        },
        {
          id: 'rep-consult-after',
          question: 'Can I consult the doctor after receiving my reports?',
          answerParagraphs: [
            'You may contact reception to arrange a follow-up consultation and discuss your reports with the appropriate medical professional.',
          ],
        },
        {
          id: 'rep-previous-followup',
          question: 'Can I bring previous reports during a follow-up visit?',
          answerParagraphs: [
            'Yes. Bringing previous relevant reports can help support continuity of medical evaluation.',
          ],
        },
        {
          id: 'rep-online-access',
          question: 'Can I access my reports online?',
          answerParagraphs: [
            'Online patient report access is a proposed future digital feature and is not currently active. Please contact reception for current report collection guidance.',
          ],
        },
        {
          id: 'rep-confidentiality',
          question: 'Will my medical information remain confidential?',
          answerParagraphs: [
            'Patient medical records and reports are handled confidentially and accessed only through authorized channels.',
          ],
        },
        {
          id: 'rep-additional-info',
          question: 'How can I request additional information about my reports?',
          answerParagraphs: [
            'Contact reception for assistance with report-related queries and follow-up arrangements.',
          ],
        },
      ],
    },
  ],
  supportStrip: {
    eyebrow: 'STILL HAVE A QUESTION?',
    headingPrefix: 'Ask Us ',
    headingHighlight: 'Directly.',
    description:
      "Can't find the answer you're looking for? Our team is here to help you with information about our services, appointments and facilities.",
    primaryCta: 'Contact Us',
    secondaryCta: 'Book an Appointment',
  },
  trustSection: {
    headingPrefix: 'A Better, More Informed ',
    headingHighlight: 'Healthcare Experience',
    description:
      'We believe in clear communication, transparency and support at every step of your healthcare journey.',
    items: [
      {
        id: 'clear-info',
        title: 'Clear Information',
        description: 'Easy-to-understand patient information.',
        icon: 'clear',
      },
      {
        id: 'guidance-step',
        title: 'Guidance at Every Step',
        description: 'Assistance with appointments and investigations.',
        icon: 'guidance',
      },
      {
        id: 'patient-support',
        title: 'Patient-focused Support',
        description: 'A convenient and organized patient experience.',
        icon: 'support',
      },
      {
        id: 'trusted-services',
        title: 'Trusted Healthcare Services',
        description: 'Professional and patient-centred healthcare.',
        icon: 'trusted',
      },
    ],
  },
  finalCta: {
    headingLine1: 'Ready to Take the Next Step',
    headingLine2: 'for Your Health?',
    description:
      'Book a consultation, diagnostic service or health check-up at Upchar PLUS.',
    buttonLabel: 'Book an Appointment',
  },
};

const MR_CONTENT: FaqLocaleContent = {
  breadcrumb: {
    homeLabel: 'मुख्यपृष्ठ',
    currentLabel: 'नेहमीचे प्रश्न',
  },
  hero: {
    eyebrow: 'नेहमी विचारले जाणारे प्रश्न',
    headingLine1: 'तुमचे प्रश्न,',
    headingLine2: 'आमची उत्तरे.',
    description:
      'आमच्या सेवा, निदान सुविधा, आरोग्य तपासणी पॅकेजेस, अपॉइंटमेंट्स आणि उपचार प्लस भेटीबद्दलच्या सामान्य प्रश्नांची उत्तरे येथे पहा.',
    primaryCta: 'अपॉइंटमेंट बुक करा',
    secondaryCta: 'संपर्क साधा',
    imageAlt:
      'आधुनिक क्लिनिकमध्ये रुग्णाला आपुलकीने वैद्यकीय मार्गदर्शन करणाऱ्या महिला डॉक्टर',
  },
  topicSection: {
    headingPrefix: 'विषयानुसार ',
    headingHighlight: 'प्रश्नोत्तरे',
    headingSuffix: ' पहा',
    subtitle: 'तुमच्या प्रश्नाशी संबंधित उत्तरे पाहण्यासाठी खालील श्रेणी निवडा.',
    ariaLabel: 'प्रश्नोत्तरे श्रेणी',
  },
  mainFaqSection: {
    eyebrow: 'प्रश्नोत्तरे',
    headingLine1: 'सामान्य',
    headingLine2: 'प्रश्न',
    headingHighlight: 'आणि उत्तरे',
    description: 'आवश्यक माहिती मिळवण्यासाठी नेहमी विचारले जाणारे प्रश्न वाचा.',
    questionsCountSuffix: 'प्रश्न',
    showingTopicPrefix: 'निवडलेला विषय:',
  },
  categories: [
    {
      id: 'general-information',
      title: 'सामान्य माहिती',
      shortLines: ['सामान्य', 'माहिती'],
      icon: 'general',
      questions: [
        {
          id: 'gen-what-is-upchar',
          question: 'उपचार प्लस पॉलीक्लिनिक अँड डायग्नोस्टिक सेंटर काय आहे?',
          answerParagraphs: [
            'उपचार प्लस हे म्हसरूळ, नाशिक येथील आरोग्यसेवा आणि निदान केंद्र आहे, जे वैद्यकीय सल्ला, निदान तपासण्या आणि प्रतिबंधात्मक आरोग्य सेवा एकाच छताखाली उपलब्ध करून देण्याच्या उद्देशाने स्थापन केले आहे.',
          ],
        },
        {
          id: 'gen-where-located',
          question: 'उपचार प्लस कोठे आहे?',
          answerParagraphs: [
            'उपचार प्लसचा पत्ता:',
            'दुकान क्र. १, २ व ३, तळमजला, श्री साई कृपा रेसिडेन्सी, म्हसरूळ–पेठ लिंक रोड, म्हसरूळ, नाशिक – ४२२००३, महाराष्ट्र, भारत.',
          ],
          mapLink: {
            label: 'Google Maps वर पहा',
            url: UPCHAR_GOOGLE_MAPS_URL,
          },
        },
        {
          id: 'gen-available-services',
          question: 'उपचार प्लस येथे कोणत्या सेवा उपलब्ध आहेत?',
          answerParagraphs: [
            'केंद्राच्या नियोजित सेवांमध्ये जनरल मेडिसिन, अल्ट्रासोनोग्राफी, प्रयोगशाळा तपासण्या, एक्स-रे, ईसीजी, २डी इकोकार्डियोग्राफी, पीएफटी, फार्मसी आणि डे-केअर सुविधांचा समावेश आहे.',
            'वैयक्तिक सेवांच्या उपलब्धतेची खात्री रिसेप्शनकडून करावी.',
          ],
        },
        {
          id: 'gen-all-age-groups',
          question: 'तुम्ही सर्व वयोगटांसाठी आरोग्य सेवा देता का?',
          answerParagraphs: [
            'केंद्राचा उद्देश व्यक्ती आणि कुटुंबांसाठी वैद्यकीय सल्ला व आरोग्य सेवा देण्याचा आहे. विशिष्ट सेवा आणि तपासण्या वैद्यकीय गरजा व उपलब्धतेवर अवलंबून असतात.',
          ],
        },
        {
          id: 'gen-working-hours',
          question: 'उपचार प्लसच्या कामाच्या वेळा काय आहेत?',
          answerParagraphs: [
            'कामाच्या वेळा लवकरच जाहीर केल्या जातील.',
            'अद्ययावत माहितीसाठी कृपया रिसेप्शनशी संपर्क साधा.',
          ],
        },
        {
          id: 'gen-supported-languages',
          question: 'कोणत्या भाषा समर्थित आहेत?',
          answerParagraphs: ['वेबसाइट इंग्रजी, मराठी आणि हिंदी भाषांना समर्थन देते.'],
        },
      ],
    },
    {
      id: 'appointments-visits',
      title: 'अपॉइंटमेंट्स व भेटी',
      shortLines: ['अपॉइंटमेंट्स', 'व भेटी'],
      icon: 'appointments',
      questions: [
        {
          id: 'appt-how-to-book',
          question: 'उपचार प्लस येथे अपॉइंटमेंट कशी बुक करावी?',
          answerParagraphs: [
            'तुम्ही आमच्या वेबसाइटवरील अपॉइंटमेंट बुक करा पर्यायाद्वारे, केंद्रावर संपर्क साधून किंवा रिसेप्शनद्वारे अपॉइंटमेंटची विनंती करू शकता.',
          ],
        },
        {
          id: 'appt-whatsapp',
          question: 'मी WhatsApp द्वारे अपॉइंटमेंट बुक करू शकतो का?',
          answerParagraphs: [
            'होय. वेबसाइटच्या प्रत्येक पानावरील WhatsApp बटणाद्वारे तुम्ही आमच्या रिसेप्शन टीमशी संपर्क साधू शकता. टीम तुमची अपॉइंटमेंट निश्चित करेल.',
          ],
        },
        {
          id: 'appt-walk-in',
          question: 'अपॉइंटमेंटशिवाय भेट देता येईल का?',
          answerParagraphs: [
            'सल्लामसलतीची उपलब्धता आणि पूर्व अपॉइंटमेंट आवश्यक आहे का हे जाणून घेण्यासाठी कृपया रिसेप्शनशी संपर्क साधा.',
          ],
        },
        {
          id: 'appt-confirmation',
          question: 'माझी अपॉइंटमेंट निश्चित झाली आहे हे मला कसे कळेल?',
          answerParagraphs: [
            'ऑनलाइन अपॉइंटमेंट विनंती सबमिट केल्याने अपॉइंटमेंट आपोआप निश्चित होत नाही. आमची रिसेप्शन टीम तपशील निश्चित करण्यासाठी तुमच्याशी संपर्क साधेल.',
          ],
        },
        {
          id: 'appt-specific-service',
          question: 'बुकिंग करताना विशिष्ट वैद्यकीय सेवेची विनंती करता येते का?',
          answerParagraphs: [
            'होय. अपॉइंटमेंट विनंती फॉर्ममध्ये तुम्ही आवश्यक सेवा निवडू शकता. आमची रिसेप्शन टीम उपलब्धता व पुढील माहितीसाठी मदत करेल.',
          ],
        },
        {
          id: 'appt-reschedule',
          question: 'मी माझी अपॉइंटमेंट बदलू शकतो का?',
          answerParagraphs: [
            'तुम्हाला विनंती केलेली अपॉइंटमेंट तारीख किंवा वेळ बदलायची असल्यास कृपया रिसेप्शनशी संपर्क साधा.',
          ],
        },
      ],
    },
    {
      id: 'diagnostic-services',
      title: 'निदान सेवा',
      shortLines: ['निदान', 'सेवा'],
      icon: 'diagnostics',
      questions: [
        {
          id: 'diag-planned-services',
          question: 'उपचार प्लस येथे कोणत्या निदान सेवा नियोजित आहेत?',
          answerParagraphs: ['नियोजित निदान सेवांमध्ये खालील सेवांचा समावेश आहे:'],
          bulletItems: [
            'अल्ट्रासोनोग्राफी (USG)',
            'प्रयोगशाळा तपासण्या',
            'एक्स-रे',
            'ईसीजी (ECG)',
            '२डी इकोकार्डियोग्राफी',
            'पल्मनरी फंक्शन टेस्ट (PFT)',
          ],
          closingNote: 'कृपया सध्याच्या सेवा उपलब्धतेची खात्री रिसेप्शनकडून करा.',
        },
        {
          id: 'diag-need-appointment',
          question: 'निदान चाचण्यांसाठी अपॉइंटमेंट आवश्यक आहे का?',
          answerParagraphs: [
            'तपासणीनुसार अपॉइंटमेंटची आवश्यकता बदलू शकते. उपलब्धता व वेळेची खात्री करण्यासाठी भेटीपूर्वी रिसेप्शनशी संपर्क साधा.',
          ],
        },
        {
          id: 'diag-blood-test-prep',
          question: 'रक्त तपासणीसाठी कोणती तयारी करावी?',
          answerParagraphs: [
            'तयारीच्या सूचना विशिष्ट तपासणीवर अवलंबून असतात. काही चाचण्यांसाठी उपाशीपोटी राहणे आवश्यक असू शकते, तर काहींसाठी नाही.',
            'कृपया भेटीपूर्वी प्रयोगशाळा किंवा रिसेप्शनकडून तयारीच्या सूचना तपासून घ्या.',
          ],
        },
        {
          id: 'diag-ultrasound-prep',
          question: 'अल्ट्रासाऊंड तपासणीसाठी कशी तयारी करावी?',
          answerParagraphs: [
            'अल्ट्रासाऊंड तपासणीच्या प्रकारानुसार तयारी बदलते.',
            'तुमच्या विशिष्ट तपासणीसाठी आरोग्य टीमने दिलेल्या सूचनांचे पालन करा.',
          ],
        },
        {
          id: 'diag-one-location',
          question: 'सर्व निदान चाचण्या एकाच ठिकाणी उपलब्ध आहेत का?',
          answerParagraphs: [
            'उपचार प्लसचा उद्देश विविध निदान सेवा एकाच केंद्रात एकत्र उपलब्ध करून देण्याचा आहे. विशिष्ट तपासणीच्या उपलब्धतेसाठी कृपया रिसेप्शनशी संपर्क साधा.',
          ],
        },
        {
          id: 'diag-previous-reports',
          question: 'मी मागील निदान अहवाल सोबत आणू शकतो का?',
          answerParagraphs: [
            'होय. तुमच्या वैद्यकीय इतिहासाची माहिती डॉक्टरांना समजण्यासाठी तुम्ही मागील संबंधित अहवाल व वैद्यकीय नोंदी सोबत आणू शकता.',
          ],
        },
      ],
    },
    {
      id: 'health-checkup-packages',
      title: 'आरोग्य तपासणी पॅकेजेस',
      shortLines: ['आरोग्य तपासणी', 'पॅकेजेस'],
      icon: 'packages',
      questions: [
        {
          id: 'pkg-planned-list',
          question: 'उपचार प्लस येथे कोणती आरोग्य तपासणी पॅकेजेस नियोजित आहेत?',
          answerParagraphs: ['प्रस्तावित पॅकेजेसमध्ये खालील श्रेणींचा समावेश आहे:'],
          bulletItems: [
            'बेसिक हेल्थ चेक-अप',
            'कॉम्प्रिहेन्सिव्ह हेल्थ चेक-अप',
            'डायबिटीज हेल्थ चेक-अप',
            'कार्डियाक रिस्क असेसमेंट',
            'सीनियर सिटीझन हेल्थ चेक-अप',
            'विमेन्स हेल्थ चेक-अप',
          ],
        },
        {
          id: 'pkg-included-investigations',
          question: 'प्रत्येक पॅकेजमध्ये कोणत्या तपासण्या समाविष्ट आहेत?',
          answerParagraphs: [
            'प्रत्येक पॅकेजमधील नेमक्या तपासण्या अंतिम झाल्यानंतर प्रसिद्ध केल्या जातील.',
            'अद्ययावत माहितीसाठी कृपया रिसेप्शनशी संपर्क साधा.',
          ],
        },
        {
          id: 'pkg-prices',
          question: 'प्रत्येक आरोग्य तपासणी पॅकेजची किंमत किती आहे?',
          answerParagraphs: ['पॅकेजच्या किमती अंतिम झाल्यानंतर जाहीर केल्या जातील.'],
        },
        {
          id: 'pkg-need-appointment',
          question: 'आरोग्य तपासणी पॅकेजसाठी अपॉइंटमेंट बुक करणे आवश्यक आहे का?',
          answerParagraphs: [
            'पॅकेजची उपलब्धता आणि अपॉइंटमेंटच्या आवश्यकता जाणून घेण्यासाठी कृपया रिसेप्शनशी संपर्क साधा.',
          ],
        },
        {
          id: 'pkg-preparation',
          question: 'आरोग्य तपासणीसाठी कशी तयारी करावी?',
          answerParagraphs: [
            'तयारी तुमच्या निवडलेल्या पॅकेजमधील तपासण्यांवर अवलंबून असते. आरोग्य टीमने दिलेल्या विशिष्ट सूचनांचे पालन करा.',
          ],
        },
        {
          id: 'pkg-customizable',
          question: 'आरोग्य तपासणी पॅकेजेस गरजेनुसार सानुकूल करता येतात का?',
          answerParagraphs: [
            'उपलब्ध पॅकेजेस आणि तुमच्या गरजेनुसार संबंधित तपासण्यांबाबत चर्चा करण्यासाठी कृपया आमच्या रिसेप्शन टीमशी संपर्क साधा.',
          ],
        },
      ],
    },
    {
      id: 'facilities-amenities',
      title: 'सुविधा व सोयी',
      shortLines: ['सुविधा व', 'सोयी'],
      icon: 'facilities',
      questions: [
        {
          id: 'fac-planned-list',
          question: 'उपचार प्लस येथे कोणत्या सुविधा नियोजित आहेत?',
          answerParagraphs: ['केंद्राच्या नियोजित सुविधांमध्ये खालील बाबींचा समावेश आहे:'],
          bulletItems: [
            'वैद्यकीय सल्लामसलत कक्ष',
            'निदान इमेजिंग सुविधा',
            'प्रयोगशाळा तपासणी सेवा',
            'ईसीजी व हृदय निदान सुविधा',
            'फार्मसी',
            'रिसेप्शन व रुग्ण नोंदणी',
            'आरामदायी प्रतीक्षा कक्ष',
            'डे-केअर सुविधा',
          ],
          closingNote: 'उपलब्धता कार्यरत तयारी आणि लागू मंजुरींवर अवलंबून आहे.',
        },
        {
          id: 'fac-waiting-area',
          question: 'रुग्णांसाठी प्रतीक्षा कक्ष आहे का?',
          answerParagraphs: [
            'केंद्रामध्ये रुग्ण आणि त्यांच्या कुटुंबीयांसाठी आरामदायी प्रतीक्षा कक्ष देण्याची योजना आहे.',
          ],
        },
        {
          id: 'fac-pharmacy',
          question: 'केंद्रामध्ये फार्मसी उपलब्ध आहे का?',
          answerParagraphs: [
            'केंद्रामध्ये प्रिस्क्रिप्शन-आधारित औषध वितरणासह फार्मसी सेवा देण्याची योजना आहे, जी कार्यरत उपलब्धता व साठ्यावर अवलंबून आहे.',
          ],
        },
        {
          id: 'fac-daycare',
          question: 'डे-केअर सुविधा उपलब्ध आहेत का?',
          answerParagraphs: [
            'वैद्यकीय निरीक्षण किंवा अल्प-कालावधीच्या उपचारांची आवश्यकता असलेल्या योग्य रुग्णांसाठी डे-केअर सुविधा नियोजित आहेत, ज्या कर्मचारी, वैद्यकीय योग्यता आणि लागू मंजुरींवर अवलंबून आहेत.',
          ],
        },
        {
          id: 'fac-contact-reception',
          question: 'मी रिसेप्शन टीमशी कसा संपर्क साधू शकतो?',
          answerParagraphs: [
            'तुम्ही वेबसाइटवर दिलेल्या अधिकृत संपर्क माहिती किंवा अपॉइंटमेंट विनंती पर्यायाद्वारे केंद्राशी संपर्क साधू शकता.',
          ],
        },
      ],
    },
    {
      id: 'reports-follow-up',
      title: 'अहवाल व फॉलो-अप',
      shortLines: ['अहवाल व', 'फॉलो-अप'],
      icon: 'reports',
      questions: [
        {
          id: 'rep-how-receive',
          question: 'मला माझे निदान अहवाल कसे मिळतील?',
          answerParagraphs: [
            'तुमच्या विशिष्ट तपासणीसाठी अहवाल व संकलन प्रक्रिया जाणून घेण्यासाठी कृपया रिसेप्शनशी संपर्क साधा.',
          ],
        },
        {
          id: 'rep-consult-after',
          question: 'अहवाल मिळाल्यानंतर मी डॉक्टरांचा सल्ला घेऊ शकतो का?',
          answerParagraphs: [
            'फॉलो-अप सल्लामसलतीसाठी आणि योग्य वैद्यकीय तज्ज्ञांशी अहवालांवर चर्चा करण्यासाठी तुम्ही रिसेप्शनशी संपर्क साधू शकता.',
          ],
        },
        {
          id: 'rep-previous-followup',
          question: 'फॉलो-अप भेटीदरम्यान मी मागील अहवाल आणू शकतो का?',
          answerParagraphs: [
            'होय. मागील संबंधित अहवाल सोबत आणल्यास वैद्यकीय मूल्यमापनातील सातत्य राखण्यास मदत होते.',
          ],
        },
        {
          id: 'rep-online-access',
          question: 'मी माझे अहवाल ऑनलाइन पाहू शकतो का?',
          answerParagraphs: [
            'ऑनलाइन रुग्ण अहवाल प्रवेश ही भविष्यातील प्रस्तावित डिजिटल सुविधा आहे आणि सध्या सुरू नाही. अहवाल संकलनाच्या माहितीसाठी कृपया रिसेप्शनशी संपर्क साधा.',
          ],
        },
        {
          id: 'rep-confidentiality',
          question: 'माझी वैद्यकीय माहिती गोपनीय राहील का?',
          answerParagraphs: [
            'रुग्णांच्या वैद्यकीय नोंदी व अहवाल गोपनीय ठेवले जातात आणि केवळ अधिकृत माध्यमांद्वारेच उपलब्ध केले जातात.',
          ],
        },
        {
          id: 'rep-additional-info',
          question: 'माझ्या अहवालांबद्दल अधिक माहिती कशी मिळवावी?',
          answerParagraphs: [
            'अहवालांशी संबंधित प्रश्न व फॉलो-अप नियोजनासाठी कृपया रिसेप्शनशी संपर्क साधा.',
          ],
        },
      ],
    },
  ],
  supportStrip: {
    eyebrow: 'अजून काही प्रश्न आहे का?',
    headingPrefix: 'आम्हाला ',
    headingHighlight: 'थेट विचारा.',
    description:
      'तुम्हाला हवे असलेले उत्तर सापडले नाही का? आमची टीम सेवा, अपॉइंटमेंट्स आणि सुविधांबद्दल माहिती देण्यासाठी सदैव तयार आहे.',
    primaryCta: 'संपर्क साधा',
    secondaryCta: 'अपॉइंटमेंट बुक करा',
  },
  trustSection: {
    headingPrefix: 'अधिक सुजाण आणि विश्वासार्ह ',
    headingHighlight: 'आरोग्यसेवा अनुभव',
    description:
      'तुमच्या आरोग्य प्रवासाच्या प्रत्येक टप्प्यावर स्पष्ट संवाद, पारदर्शकता आणि सहकार्यावर आमचा विश्वास आहे.',
    items: [
      {
        id: 'clear-info',
        title: 'स्पष्ट माहिती',
        description: 'समजण्यास सोपी रुग्ण माहिती.',
        icon: 'clear',
      },
      {
        id: 'guidance-step',
        title: 'प्रत्येक टप्प्यावर मार्गदर्शन',
        description: 'अपॉइंटमेंट्स आणि तपासण्यांसाठी सहाय्य.',
        icon: 'guidance',
      },
      {
        id: 'patient-support',
        title: 'रुग्ण-केंद्रित सहाय्य',
        description: 'सोयीस्कर आणि सुव्यवस्थित रुग्ण अनुभव.',
        icon: 'support',
      },
      {
        id: 'trusted-services',
        title: 'विश्वासार्ह आरोग्य सेवा',
        description: 'व्यावसायिक आणि रुग्ण-केंद्रित आरोग्यसेवा.',
        icon: 'trusted',
      },
    ],
  },
  finalCta: {
    headingLine1: 'तुमच्या आरोग्यासाठी पुढचे पाऊल',
    headingLine2: 'उचलण्यास तयार आहात का?',
    description:
      'उपचार प्लस येथे सल्लामसलत, निदान सेवा किंवा आरोग्य तपासणीसाठी अपॉइंटमेंट बुक करा.',
    buttonLabel: 'अपॉइंटमेंट बुक करा',
  },
};

const HI_CONTENT: FaqLocaleContent = {
  breadcrumb: {
    homeLabel: 'होम',
    currentLabel: 'सामान्य प्रश्न',
  },
  hero: {
    eyebrow: 'अक्सर पूछे जाने वाले प्रश्न',
    headingLine1: 'आपके सवाल,',
    headingLine2: 'हमारे जवाब।',
    description:
      'हमारी सेवाओं, डायग्नोस्टिक सुविधाओं, हेल्थ चेक-अप पैकेज, अपॉइंटमेंट और उपचार प्लस की आपकी विज़िट से जुड़े सामान्य प्रश्नों के उत्तर यहाँ पाएँ।',
    primaryCta: 'अपॉइंटमेंट बुक करें',
    secondaryCta: 'संपर्क करें',
    imageAlt:
      'आधुनिक क्लिनिक कक्ष में मरीज को विनम्रता से चिकित्सीय परामर्श देती भारतीय महिला डॉक्टर',
  },
  topicSection: {
    headingPrefix: 'विषय के अनुसार ',
    headingHighlight: 'प्रश्नोत्तर',
    headingSuffix: ' देखें',
    subtitle: 'अपने प्रश्न से संबंधित उत्तर देखने के लिए नीचे एक श्रेणी चुनें।',
    ariaLabel: 'सामान्य प्रश्न श्रेणियाँ',
  },
  mainFaqSection: {
    eyebrow: 'प्रश्नोत्तर',
    headingLine1: 'सामान्य',
    headingLine2: 'प्रश्न',
    headingHighlight: 'और उत्तर',
    description: 'आवश्यक जानकारी प्राप्त करने के लिए अक्सर पूछे जाने वाले प्रश्न पढ़ें।',
    questionsCountSuffix: 'प्रश्न',
    showingTopicPrefix: 'चयनित विषय:',
  },
  categories: [
    {
      id: 'general-information',
      title: 'सामान्य जानकारी',
      shortLines: ['सामान्य', 'जानकारी'],
      icon: 'general',
      questions: [
        {
          id: 'gen-what-is-upchar',
          question: 'उपचार प्लस पॉलीक्लिनिक एंड डायग्नोस्टिक सेंटर क्या है?',
          answerParagraphs: [
            'उपचार प्लस म्हसरूल, नाशिक में स्थित एक स्वास्थ्य एवं निदान केंद्र है, जिसे चिकित्सीय परामर्श, डायग्नोस्टिक जांच और निवारक स्वास्थ्य सेवाओं को एक ही छत के नीचे लाने के उद्देश्य से स्थापित किया गया है।',
          ],
        },
        {
          id: 'gen-where-located',
          question: 'उपचार प्लस कहाँ स्थित है?',
          answerParagraphs: [
            'उपचार प्लस का पता है:',
            'दुकान क्र. 1, 2 व 3, ग्राउंड फ्लोर, श्री साई कृपा रेसीडेंसी, म्हसरूल–पेठ लिंक रोड, म्हसरूल, नाशिक – 422003, महाराष्ट्र, भारत।',
          ],
          mapLink: {
            label: 'Google Maps पर देखें',
            url: UPCHAR_GOOGLE_MAPS_URL,
          },
        },
        {
          id: 'gen-available-services',
          question: 'उपचार प्लस में कौन-सी सेवाएँ उपलब्ध हैं?',
          answerParagraphs: [
            'केंद्र की प्रस्तावित सेवाओं में जनरल मेडिसिन, अल्ट्रासोनोग्राफी, लैबोरेटरी जांच, एक्स-रे, ईसीजी, 2डी इकोकार्डियोग्राफी, पीएफटी, फार्मेसी और डे-केयर सुविधाएँ शामिल हैं।',
            'किसी भी सेवा की उपलब्धता की पुष्टि रिसेप्शन से अवश्य करें।',
          ],
        },
        {
          id: 'gen-all-age-groups',
          question: 'क्या आप सभी आयु वर्ग के लिए स्वास्थ्य सेवाएँ प्रदान करते हैं?',
          answerParagraphs: [
            'केंद्र का उद्देश्य व्यक्तियों और परिवारों को चिकित्सीय परामर्श और स्वास्थ्य सेवाएँ प्रदान करना है। विशिष्ट सेवाएँ और जांच चिकित्सीय आवश्यकता व उपलब्धता पर निर्भर करती हैं।',
          ],
        },
        {
          id: 'gen-working-hours',
          question: 'उपचार प्लस के कार्य समय क्या हैं?',
          answerParagraphs: [
            'कार्य समय की घोषणा शीघ्र की जाएगी।',
            'नवीनतम जानकारी के लिए कृपया रिसेप्शन से संपर्क करें।',
          ],
        },
        {
          id: 'gen-supported-languages',
          question: 'कौन-सी भाषाएँ समर्थित हैं?',
          answerParagraphs: ['वेबसाइट अंग्रेज़ी, मराठी और हिंदी भाषाओं का समर्थन करती है।'],
        },
      ],
    },
    {
      id: 'appointments-visits',
      title: 'अपॉइंटमेंट और विज़िट',
      shortLines: ['अपॉइंटमेंट', 'और विज़िट'],
      icon: 'appointments',
      questions: [
        {
          id: 'appt-how-to-book',
          question: 'मैं उपचार प्लस में अपॉइंटमेंट कैसे बुक कर सकता हूँ?',
          answerParagraphs: [
            'आप हमारी वेबसाइट पर अपॉइंटमेंट बुक करें विकल्प के माध्यम से, केंद्र से संपर्क करके या रिसेप्शन के माध्यम से अपॉइंटमेंट का अनुरोध कर सकते हैं।',
          ],
        },
        {
          id: 'appt-whatsapp',
          question: 'क्या मैं WhatsApp के माध्यम से अपॉइंटमेंट बुक कर सकता हूँ?',
          answerParagraphs: [
            'हाँ। वेबसाइट के हर पेज पर दिए गए WhatsApp बटन से आप हमारी रिसेप्शन टीम से संपर्क कर सकते हैं। टीम आपकी अपॉइंटमेंट की पुष्टि करेगी।',
          ],
        },
        {
          id: 'appt-walk-in',
          question: 'क्या मैं बिना अपॉइंटमेंट के आ सकता हूँ?',
          answerParagraphs: [
            'परामर्श की उपलब्धता और पूर्व अपॉइंटमेंट की आवश्यकता की पुष्टि के लिए कृपया रिसेप्शन से संपर्क करें।',
          ],
        },
        {
          id: 'appt-confirmation',
          question: 'मुझे कैसे पता चलेगा कि मेरी अपॉइंटमेंट कन्फर्म हो गई है?',
          answerParagraphs: [
            'ऑनलाइन अपॉइंटमेंट अनुरोध सबमिट करने से अपॉइंटमेंट स्वतः कन्फर्म नहीं होती। विवरण की पुष्टि करने के लिए हमारी रिसेप्शन टीम आपसे संपर्क करेगी।',
          ],
        },
        {
          id: 'appt-specific-service',
          question: 'क्या मैं बुकिंग करते समय किसी विशेष चिकित्सा सेवा का चयन कर सकता हूँ?',
          answerParagraphs: [
            'हाँ। आप अपॉइंटमेंट अनुरोध फ़ॉर्म में आवश्यक सेवा चुन सकते हैं। हमारी रिसेप्शन टीम उपलब्धता और आगे की जानकारी में सहायता करेगी।',
          ],
        },
        {
          id: 'appt-reschedule',
          question: 'क्या मैं अपनी अपॉइंटमेंट का समय बदल सकता हूँ?',
          answerParagraphs: [
            'यदि आपको अनुरोधित अपॉइंटमेंट तिथि या समय बदलना हो, तो कृपया रिसेप्शन से संपर्क करें।',
          ],
        },
      ],
    },
    {
      id: 'diagnostic-services',
      title: 'डायग्नोस्टिक सेवाएँ',
      shortLines: ['डायग्नोस्टिक', 'सेवाएँ'],
      icon: 'diagnostics',
      questions: [
        {
          id: 'diag-planned-services',
          question: 'उपचार प्लस में कौन-सी डायग्नोस्टिक सेवाएँ प्रस्तावित हैं?',
          answerParagraphs: ['प्रस्तावित डायग्नोस्टिक सेवाओं में शामिल हैं:'],
          bulletItems: [
            'अल्ट्रासोनोग्राफी (USG)',
            'लैबोरेटरी जांच',
            'एक्स-रे',
            'ईसीजी (ECG)',
            '2डी इकोकार्डियोग्राफी',
            'पल्मनरी फंक्शन टेस्ट (PFT)',
          ],
          closingNote: 'कृपया वर्तमान सेवा उपलब्धता की पुष्टि रिसेप्शन से करें।',
        },
        {
          id: 'diag-need-appointment',
          question: 'क्या डायग्नोस्टिक जांच के लिए अपॉइंटमेंट आवश्यक है?',
          answerParagraphs: [
            'जांच के अनुसार अपॉइंटमेंट की आवश्यकता भिन्न हो सकती है। उपलब्धता और समय की पुष्टि के लिए आने से पहले रिसेप्शन से संपर्क करें।',
          ],
        },
        {
          id: 'diag-blood-test-prep',
          question: 'रक्त जांच के लिए मुझे कैसे तैयारी करनी चाहिए?',
          answerParagraphs: [
            'तैयारी के नियम विशिष्ट जांच पर निर्भर करते हैं। कुछ जांचों के लिए खाली पेट रहना आवश्यक हो सकता है, जबकि कुछ के लिए नहीं।',
            'कृपया आने से पहले लैबोरेटरी या रिसेप्शन से तैयारी संबंधी निर्देशों की पुष्टि करें।',
          ],
        },
        {
          id: 'diag-ultrasound-prep',
          question: 'अल्ट्रासाउंड जांच के लिए कैसे तैयारी करें?',
          answerParagraphs: [
            'अल्ट्रासाउंड जांच के प्रकार के अनुसार तैयारी भिन्न होती है।',
            'कृपया अपनी विशिष्ट जांच के लिए स्वास्थ्य टीम द्वारा दिए गए निर्देशों का पालन करें।',
          ],
        },
        {
          id: 'diag-one-location',
          question: 'क्या सभी डायग्नोस्टिक जांच एक ही स्थान पर उपलब्ध हैं?',
          answerParagraphs: [
            'उपचार प्लस का लक्ष्य अनेक डायग्नोस्टिक सेवाओं को एक ही केंद्र में उपलब्ध कराना है। किसी विशिष्ट जांच की उपलब्धता के लिए कृपया रिसेप्शन से संपर्क करें।',
          ],
        },
        {
          id: 'diag-previous-reports',
          question: 'क्या मैं अपनी पुरानी जांच रिपोर्ट साथ ला सकता हूँ?',
          answerParagraphs: [
            'हाँ। आप अपने पूर्व संबंधित जांच रिपोर्ट और मेडिकल रिकॉर्ड साथ ला सकते हैं ताकि डॉक्टर को आपका चिकित्सा इतिहास समझने में सहायता मिले।',
          ],
        },
      ],
    },
    {
      id: 'health-checkup-packages',
      title: 'हेल्थ चेक-अप पैकेज',
      shortLines: ['हेल्थ चेक-अप', 'पैकेज'],
      icon: 'packages',
      questions: [
        {
          id: 'pkg-planned-list',
          question: 'उपचार प्लस में कौन-से हेल्थ चेक-अप पैकेज प्रस्तावित हैं?',
          answerParagraphs: ['प्रस्तावित पैकेज में शामिल हैं:'],
          bulletItems: [
            'बेसिक हेल्थ चेक-अप',
            'कॉम्प्रिहेन्सिव हेल्थ चेक-अप',
            'डायबिटीज हेल्थ चेक-अप',
            'कार्डियक रिस्क असेसमेंट',
            'सीनियर सिटीजन हेल्थ चेक-अप',
            'विमेन्स हेल्थ चेक-अप',
          ],
        },
        {
          id: 'pkg-included-investigations',
          question: 'प्रत्येक पैकेज में कौन-सी जांच शामिल हैं?',
          answerParagraphs: [
            'प्रत्येक पैकेज में शामिल सटीक जांच अंतिम रूप दिए जाने के बाद प्रकाशित की जाएँगी।',
            'नवीनतम पैकेज जानकारी के लिए कृपया रिसेप्शन से संपर्क करें।',
          ],
        },
        {
          id: 'pkg-prices',
          question: 'प्रत्येक हेल्थ चेक-अप पैकेज का शुल्क क्या है?',
          answerParagraphs: ['पैकेज शुल्क की घोषणा अंतिम रूप दिए जाने के बाद की जाएगी।'],
        },
        {
          id: 'pkg-need-appointment',
          question: 'क्या हेल्थ चेक-अप पैकेज के लिए अपॉइंटमेंट बुक करना आवश्यक है?',
          answerParagraphs: [
            'पैकेज की उपलब्धता और अपॉइंटमेंट आवश्यकताओं की पुष्टि के लिए कृपया रिसेप्शन से संपर्क करें।',
          ],
        },
        {
          id: 'pkg-preparation',
          question: 'हेल्थ चेक-अप के लिए कैसे तैयारी करनी चाहिए?',
          answerParagraphs: [
            'तैयारी आपके चुने हुए पैकेज में शामिल जांचों पर निर्भर करती है। स्वास्थ्य टीम द्वारा दिए गए विशिष्ट निर्देशों का पालन करें।',
          ],
        },
        {
          id: 'pkg-customizable',
          question: 'क्या हेल्थ चेक-अप पैकेज को आवश्यकतानुसार बदला जा सकता है?',
          answerParagraphs: [
            'उपलब्ध पैकेज और आपकी आवश्यकताओं के अनुरूप जांचों पर चर्चा करने के लिए कृपया हमारी रिसेप्शन टीम से संपर्क करें।',
          ],
        },
      ],
    },
    {
      id: 'facilities-amenities',
      title: 'सुविधाएँ और व्यवस्थाएँ',
      shortLines: ['सुविधाएँ और', 'व्यवस्थाएँ'],
      icon: 'facilities',
      questions: [
        {
          id: 'fac-planned-list',
          question: 'उपचार प्लस में कौन-सी सुविधाएँ प्रस्तावित हैं?',
          answerParagraphs: ['केंद्र की प्रस्तावित सुविधाओं में शामिल हैं:'],
          bulletItems: [
            'चिकित्सीय परामर्श कक्ष',
            'डायग्नोस्टिक इमेजिंग सुविधाएँ',
            'लैबोरेटरी जांच सेवाएँ',
            'ईसीजी व कार्डियक डायग्नोस्टिक सुविधाएँ',
            'फार्मेसी',
            'रिसेप्शन व रोगी पंजीकरण',
            'आरामदायक प्रतीक्षा क्षेत्र',
            'डे-केयर सुविधाएँ',
          ],
          closingNote: 'उपलब्धता परिचालन तैयारी और लागू अनुमोदनों के अधीन है।',
        },
        {
          id: 'fac-waiting-area',
          question: 'क्या मरीजों के लिए प्रतीक्षा क्षेत्र उपलब्ध है?',
          answerParagraphs: [
            'केंद्र में मरीजों और उनके परिवारों के लिए एक आरामदायक प्रतीक्षा क्षेत्र की योजना है।',
          ],
        },
        {
          id: 'fac-pharmacy',
          question: 'क्या केंद्र में फार्मेसी उपलब्ध है?',
          answerParagraphs: [
            'केंद्र में प्रिस्क्रिप्शन-आधारित दवा वितरण सहित फार्मेसी सेवाएँ प्रदान करने की योजना है, जो परिचालन उपलब्धता और स्टॉक के अधीन है।',
          ],
        },
        {
          id: 'fac-daycare',
          question: 'क्या डे-केयर सुविधाएँ उपलब्ध हैं?',
          answerParagraphs: [
            'चिकित्सीय निगरानी या अल्पकालिक उपचार की आवश्यकता वाले उपयुक्त मरीजों के लिए डे-केयर सुविधाएँ प्रस्तावित हैं, जो स्टाफ, चिकित्सीय उपयुक्तता और लागू अनुमोदनों के अधीन हैं।',
          ],
        },
        {
          id: 'fac-contact-reception',
          question: 'मैं रिसेप्शन टीम से कैसे संपर्क कर सकता हूँ?',
          answerParagraphs: [
            'आप वेबसाइट पर प्रदर्शित आधिकारिक संपर्क जानकारी या अपॉइंटमेंट अनुरोध विकल्प का उपयोग करके केंद्र से संपर्क कर सकते हैं।',
          ],
        },
      ],
    },
    {
      id: 'reports-follow-up',
      title: 'रिपोर्ट और फॉलो-अप',
      shortLines: ['रिपोर्ट और', 'फॉलो-अप'],
      icon: 'reports',
      questions: [
        {
          id: 'rep-how-receive',
          question: 'मुझे अपनी डायग्नोस्टिक रिपोर्ट कैसे प्राप्त होंगी?',
          answerParagraphs: [
            'अपनी विशिष्ट जांच की रिपोर्टिंग और संग्रहण प्रक्रिया जानने के लिए कृपया रिसेप्शन से संपर्क करें।',
          ],
        },
        {
          id: 'rep-consult-after',
          question: 'क्या मैं रिपोर्ट मिलने के बाद डॉक्टर से परामर्श ले सकता हूँ?',
          answerParagraphs: [
            'आप उपयुक्त चिकित्सा विशेषज्ञ के साथ अपनी रिपोर्ट पर चर्चा करने और फॉलो-अप परामर्श के लिए रिसेप्शन से संपर्क कर सकते हैं।',
          ],
        },
        {
          id: 'rep-previous-followup',
          question: 'क्या मैं फॉलो-अप विज़िट के दौरान पुरानी रिपोर्ट ला सकता हूँ?',
          answerParagraphs: [
            'हाँ। पूर्व संबंधित रिपोर्ट साथ लाने से चिकित्सीय मूल्यांकन की निरंतरता में सहायता मिलती है।',
          ],
        },
        {
          id: 'rep-online-access',
          question: 'क्या मैं अपनी रिपोर्ट ऑनलाइन देख सकता हूँ?',
          answerParagraphs: [
            'ऑनलाइन रोगी रिपोर्ट एक्सेस एक प्रस्तावित भविष्य की डिजिटल सुविधा है और वर्तमान में सक्रिय नहीं है। रिपोर्ट प्राप्त करने की प्रक्रिया के लिए कृपया रिसेप्शन से संपर्क करें।',
          ],
        },
        {
          id: 'rep-confidentiality',
          question: 'क्या मेरी चिकित्सीय जानकारी गोपनीय रहेगी?',
          answerParagraphs: [
            'मरीज के मेडिकल रिकॉर्ड और रिपोर्ट गोपनीय रखे जाते हैं और केवल अधिकृत माध्यमों से ही देखे जा सकते हैं।',
          ],
        },
        {
          id: 'rep-additional-info',
          question: 'अपनी रिपोर्ट के बारे में अतिरिक्त जानकारी कैसे प्राप्त करूँ?',
          answerParagraphs: [
            'रिपोर्ट संबंधी प्रश्नों और फॉलो-अप व्यवस्था के लिए रिसेप्शन से संपर्क करें।',
          ],
        },
      ],
    },
  ],
  supportStrip: {
    eyebrow: 'क्या आपका कोई और प्रश्न है?',
    headingPrefix: 'हमसे ',
    headingHighlight: 'सीधे पूछें।',
    description:
      'क्या आपको अपना उत्तर नहीं मिला? हमारी टीम सेवाओं, अपॉइंटमेंट और सुविधाओं की जानकारी के लिए आपकी सहायता हेतु तत्पर है।',
    primaryCta: 'संपर्क करें',
    secondaryCta: 'अपॉइंटमेंट बुक करें',
  },
  trustSection: {
    headingPrefix: 'एक बेहतर और अधिक सूचित ',
    headingHighlight: 'स्वास्थ्य अनुभव',
    description:
      'हम आपकी स्वास्थ्य यात्रा के हर चरण में स्पष्ट संवाद, पारदर्शिता और सहयोग में विश्वास रखते हैं।',
    items: [
      {
        id: 'clear-info',
        title: 'स्पष्ट जानकारी',
        description: 'आसानी से समझ आने वाली रोगी जानकारी।',
        icon: 'clear',
      },
      {
        id: 'guidance-step',
        title: 'हर कदम पर मार्गदर्शन',
        description: 'अपॉइंटमेंट और जांच में सहायता।',
        icon: 'guidance',
      },
      {
        id: 'patient-support',
        title: 'मरीज-केंद्रित सहयोग',
        description: 'सुविधाजनक और सुव्यवस्थित रोगी अनुभव।',
        icon: 'support',
      },
      {
        id: 'trusted-services',
        title: 'विश्वसनीय स्वास्थ्य सेवाएँ',
        description: 'पेशेवर और रोगी-केंद्रित देखभाल।',
        icon: 'trusted',
      },
    ],
  },
  finalCta: {
    headingLine1: 'क्या आप अपने स्वास्थ्य के लिए',
    headingLine2: 'अगला कदम उठाने को तैयार हैं?',
    description:
      'उपचार प्लस में परामर्श, डायग्नोस्टिक सेवा या हेल्थ चेक-अप के लिए अपॉइंटमेंट बुक करें।',
    buttonLabel: 'अपॉइंटमेंट बुक करें',
  },
};

export const FAQ_PAGE_CONTENT_BY_LANG: Record<FaqLanguage, FaqLocaleContent> = {
  en: EN_CONTENT,
  mr: MR_CONTENT,
  hi: HI_CONTENT,
};

export function getFaqContentByLang(lang: FaqLanguage): FaqLocaleContent {
  return FAQ_PAGE_CONTENT_BY_LANG[lang] ?? EN_CONTENT;
}

export function getFaqCategoryById(lang: FaqLanguage, categoryId: FaqCategoryId): FaqCategory {
  const content = getFaqContentByLang(lang);
  return content.categories.find((cat) => cat.id === categoryId) ?? content.categories[0];
}

export function getTotalFaqCount(lang: FaqLanguage): number {
  return getFaqContentByLang(lang).categories.reduce(
    (sum, cat) => sum + cat.questions.length,
    0
  );
}

/**
 * Pure one-open-at-a-time accordion toggle helper.
 */
export function toggleAccordionItem(
  currentOpenId: string | null,
  clickedId: string
): string | null {
  return currentOpenId === clickedId ? null : clickedId;
}
