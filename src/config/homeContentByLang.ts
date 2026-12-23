import type { SiteLanguage } from '../context/LanguageContext';
import type { AppointmentDepartment, AppointmentType } from './appointmentConfig';
import {
  ABOUT_CONTENT,
  APPOINTMENT_CONTENT,
  FACILITIES_CONTENT,
  FAQ_CONTENT,
  HEALTH_AWARENESS_CONTENT,
  HEALTH_PACKAGES_CONTENT,
  HERO_CONTENT,
  MARQUEE_ITEMS,
  QUICK_SERVICES,
  SITE_IMAGES,
  WHY_CHOOSE_CONTENT,
  type FacilityItem,
  type FaqItemData,
  type HealthArticleItem,
  type HealthPackageItem,
  type QuickServiceItem,
  type WhyFeatureItem,
} from './siteContent';

export interface HomeLocaleContent {
  hero: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
  };
  quickServices: QuickServiceItem[];
  quickServiceLines: Record<string, [string, string]>;
  about: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    features: {
      id: string;
      title: string;
      description: string;
      icon: 'doctors' | 'facilities' | 'patient';
    }[];
  };
  marquee: string[];
  whyChoose: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    headingLine3: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    features: WhyFeatureItem[];
  };
  facilities: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    items: FacilityItem[];
  };
  packages: {
    eyebrow: string;
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    introText: string;
    viewDetailsLabel: string;
    packages: HealthPackageItem[];
  };
  appointment: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    description: string;
    formEyebrow: string;
    formTitle: string;
    formSubtitle: string;
    highlights: {
      id: 'callback' | 'under-one-roof' | 'location';
      title: string;
      description: string;
    }[];
    submitLabel: string;
    confirmationNote: string;
  };
  appointmentForm: {
    fullNameLabel: string;
    fullNamePlaceholder: string;
    ageLabel: string;
    agePlaceholder: string;
    ageHint: string;
    phoneLabel: string;
    phonePlaceholder: string;
    appointmentTypeLabel: string;
    appointmentTypePlaceholder: string;
    appointmentTypes: Record<AppointmentType, string>;
    departmentLabel: string;
    departmentPlaceholder: string;
    departments: Record<AppointmentDepartment, string>;
    doctorLabel: string;
    radiologyDoctorLabel: string;
    doctorPlaceholder: string;
    dialogDescription: string;
    dialogClinicType: string;
    dateLabel: string;
    submittingLabel: string;
    duplicateError: string;
    reviewError: string;
    genericError: string;
    networkError: string;
    successEyebrow: string;
    successGreetingPrefix: string;
    successDefaultMessage: string;
    refLabel: string;
    requestedServiceLabel: string;
    preferredDateLabel: string;
    submitAnotherLabel: string;
    serviceOptionLabels: Record<string, string>;
  };
  faqs: {
    eyebrow: string;
    headingLine1: string;
    headingLine2: string;
    headingLine3: string;
    description: string;
    items: FaqItemData[];
  };
  healthAwareness: {
    headingPrefix: string;
    headingHighlight: string;
    subtitle: string;
    exploreAllLabel: string;
    readMoreLabel: string;
    articles: HealthArticleItem[];
  };
  modal: {
    clinicEyebrow: string;
    articleEyebrowPrefix: string;
    keyTakeawaysTitle: string;
    articleDisclaimer: string;
    articleCta: string;
    closeLabel: string;
    doctorsEyebrow: string;
    doctorsTitle: string;
    doctorsP1: string;
    doctorsP2: string;
    doctorsCta: string;
    privacyTitle: string;
    privacyParagraphs: string[];
    termsTitle: string;
    termsParagraphs: string[];
    disclaimerTitle: string;
    disclaimerParagraphs: string[];
  };
}

const EN_SERVICE_OPTION_LABELS: Record<string, string> = {
  'General Medicine': 'General Medicine',
  'Specialist Consultation': 'Specialist Consultation',
  'Ultrasonography (USG)': 'Ultrasonography (USG)',
  'X-ray': 'X-ray',
  'Pathology & Lab Tests': 'Pathology & Lab Tests',
  'Laboratory Services': 'Laboratory Services',
  'ECG & 2D Echo': 'ECG & 2D Echo',
  'ECG (Electrocardiography)': 'ECG (Electrocardiography)',
  '2D Echocardiography': '2D Echocardiography',
  'PFT (Lung Test)': 'PFT (Lung Test)',
  'Pulmonary Function Test (PFT)': 'Pulmonary Function Test (PFT)',
  Pharmacy: 'Pharmacy',
  'Day-care Facilities': 'Day-care Facilities',
  'Basic Health Check-up': 'Basic Health Check-up',
  'Comprehensive Health Check-up': 'Comprehensive Health Check-up',
  'Diabetes Health Check-up': 'Diabetes Health Check-up',
  'Cardiac Risk Assessment': 'Cardiac Risk Assessment',
  'Senior Citizen Health Check-up': 'Senior Citizen Health Check-up',
  "Women's Health Check-up": "Women's Health Check-up",
};

const MR_SERVICE_OPTION_LABELS: Record<string, string> = {
  'General Medicine': 'जनरल मेडिसिन',
  'Specialist Consultation': 'तज्ज्ञ डॉक्टरांचा सल्ला',
  'Ultrasonography (USG)': 'अल्ट्रासोनोग्राफी (USG)',
  'X-ray': 'एक्स-रे',
  'Pathology & Lab Tests': 'पॅथॉलॉजी व प्रयोगशाळा चाचण्या',
  'Laboratory Services': 'प्रयोगशाळा सेवा',
  'ECG & 2D Echo': 'ईसीजी आणि २डी इको',
  'ECG (Electrocardiography)': 'ईसीजी (इलेक्ट्रोकार्डियोग्राफी)',
  '2D Echocardiography': '२डी इकोकार्डियोग्राफी',
  'PFT (Lung Test)': 'पीएफटी (फुफ्फुस तपासणी)',
  'Pulmonary Function Test (PFT)': 'पल्मोनरी फंक्शन टेस्ट (PFT)',
  Pharmacy: 'औषधालय (फार्मसी)',
  'Day-care Facilities': 'डे-केअर सुविधा',
  'Basic Health Check-up': 'प्राथमिक आरोग्य तपासणी',
  'Comprehensive Health Check-up': 'सर्वसमावेशक आरोग्य तपासणी',
  'Diabetes Health Check-up': 'मधुमेह आरोग्य तपासणी',
  'Cardiac Risk Assessment': 'हृदयरोग जोखीम तपासणी',
  'Senior Citizen Health Check-up': 'ज्येष्ठ नागरिक आरोग्य तपासणी',
  "Women's Health Check-up": 'महिला आरोग्य तपासणी',
};

const HI_SERVICE_OPTION_LABELS: Record<string, string> = {
  'General Medicine': 'जनरल मेडिसिन',
  'Specialist Consultation': 'विशेषज्ञ परामर्श',
  'Ultrasonography (USG)': 'अल्ट्रासोनोग्राफी (USG)',
  'X-ray': 'एक्स-रे',
  'Pathology & Lab Tests': 'पैथोलॉजी और लैब जांच',
  'Laboratory Services': 'प्रयोगशाला सेवाएं',
  'ECG & 2D Echo': 'ईसीजी और 2डी इको',
  'ECG (Electrocardiography)': 'ईसीजी (इलेक्ट्रोकार्डियोग्राफी)',
  '2D Echocardiography': '2डी इकोकार्डियोग्राफी',
  'PFT (Lung Test)': 'पीएफटी (फेफड़ों की जांच)',
  'Pulmonary Function Test (PFT)': 'पल्मोनरी फंक्शन टेस्ट (PFT)',
  Pharmacy: 'फार्मेसी (औषधालय)',
  'Day-care Facilities': 'डे-केयर सुविधाएं',
  'Basic Health Check-up': 'बेसिक हेल्थ चेक-अप',
  'Comprehensive Health Check-up': 'संपूर्ण स्वास्थ्य जांच',
  'Diabetes Health Check-up': 'मधुमेह स्वास्थ्य जांच',
  'Cardiac Risk Assessment': 'हृदय जोखिम मूल्यांकन',
  'Senior Citizen Health Check-up': 'वरिष्ठ नागरिक स्वास्थ्य जांच',
  "Women's Health Check-up": 'महिला स्वास्थ्य जांच',
};

export const HOME_CONTENT_BY_LANG: Record<SiteLanguage, HomeLocaleContent> = {
  en: {
    hero: HERO_CONTENT,
    quickServices: QUICK_SERVICES,
    quickServiceLines: {
      'general-medicine': ['General', 'Medicine'],
      usg: ['Ultrasonography', '(USG)'],
      'lab-tests': ['Laboratory', 'Tests'],
      'ecg-echo': ['ECG &', '2D Echo'],
      pft: ['PFT', '(Lung Test)'],
    },
    about: ABOUT_CONTENT,
    marquee: MARQUEE_ITEMS,
    whyChoose: WHY_CHOOSE_CONTENT,
    facilities: {
      eyebrow: FACILITIES_CONTENT.eyebrow,
      headingLine1: FACILITIES_CONTENT.headingLine1,
      headingLine2: FACILITIES_CONTENT.headingLine2,
      description: FACILITIES_CONTENT.description,
      items: FACILITIES_CONTENT.items,
    },
    packages: {
      ...HEALTH_PACKAGES_CONTENT,
      viewDetailsLabel: 'View Details',
    },
    appointment: {
      eyebrow: APPOINTMENT_CONTENT.eyebrow,
      headingLine1: APPOINTMENT_CONTENT.headingLine1,
      headingLine2: APPOINTMENT_CONTENT.headingLine2,
      description: APPOINTMENT_CONTENT.description,
      formEyebrow: APPOINTMENT_CONTENT.formEyebrow,
      formTitle: APPOINTMENT_CONTENT.formTitle,
      formSubtitle: APPOINTMENT_CONTENT.formSubtitle,
      highlights: [...APPOINTMENT_CONTENT.highlights],
      submitLabel: APPOINTMENT_CONTENT.submitLabel,
      confirmationNote: APPOINTMENT_CONTENT.confirmationNote,
    },
    appointmentForm: {
      fullNameLabel: 'Full Name',
      fullNamePlaceholder: 'Enter your full name',
      ageLabel: 'Age (years)',
      agePlaceholder: 'e.g. 35',
      ageHint: 'Enter 0 for patients under 1 year old.',
      phoneLabel: 'Phone Number',
      phonePlaceholder: '+91 XXXXX XXXXX',
      appointmentTypeLabel: 'Appointment Type',
      appointmentTypePlaceholder: 'Choose an appointment type',
      appointmentTypes: { 'new-patient': 'New Patient', 'follow-up': 'Follow-up' },
      departmentLabel: 'Department / Service',
      departmentPlaceholder: 'Choose a department',
      departments: { consultation: 'Consultation', investigation: 'Investigation' },
      doctorLabel: 'Doctor',
      radiologyDoctorLabel: 'Radiology Doctor',
      doctorPlaceholder: 'Choose a doctor',
      dialogDescription: 'Choose an appointment type, department, doctor, and preferred date.',
      dialogClinicType: 'Polyclinic & Diagnostic Centre',
      dateLabel: 'Preferred Date',
      submittingLabel: 'Submitting Request...',
      duplicateError:
        'This exact appointment request has already been submitted. Our reception team will contact you to confirm.',
      reviewError: 'Please review the highlighted fields and try again.',
      genericError: 'Unable to submit your appointment request right now. Please try again.',
      networkError:
        'Network error while connecting to the clinic booking server. Please verify your connection and try again.',
      successEyebrow: 'Request Received · Pending Reception Confirmation',
      successGreetingPrefix: 'Thank you, ',
      successDefaultMessage:
        'Appointment request received. Our reception team will contact you to confirm your appointment.',
      refLabel: 'Reference ID',
      requestedServiceLabel: 'Requested Service',
      preferredDateLabel: 'Preferred Date',
      submitAnotherLabel: 'Submit Another Request',
      serviceOptionLabels: EN_SERVICE_OPTION_LABELS,
    },
    faqs: FAQ_CONTENT,
    healthAwareness: {
      ...HEALTH_AWARENESS_CONTENT,
      exploreAllLabel: 'Explore Health Awareness',
      readMoreLabel: 'Read More',
    },
    modal: {
      clinicEyebrow: 'Upchar PLUS Polyclinic & Diagnostic Center',
      articleEyebrowPrefix: 'Health Awareness',
      keyTakeawaysTitle: 'Key Takeaways',
      articleDisclaimer:
        'This wellness summary is for general awareness and does not replace an in-person clinical consultation.',
      articleCta: 'Request Preventive Check-up',
      closeLabel: 'Close',
      doctorsEyebrow: 'Clinical Team · Upchar PLUS, Mhasrul, Nashik',
      doctorsTitle: 'Meet Our Consulting Doctors',
      doctorsP1:
        'Upchar PLUS brings together General Medicine physicians, visiting specialists, and diagnostic consultants under one roof in Mhasrul, Nashik.',
      doctorsP2:
        'Individual doctor profiles and verified daily OPD rosters are finalized directly with our clinic reception. Submit an appointment request and our reception team will connect you with the right specialist and confirm available timings.',
      doctorsCta: 'Request Specialist Consultation',
      privacyTitle: 'Privacy Policy',
      privacyParagraphs: [
        'Information submitted through the appointment request form (your name, mobile number, selected clinic service, and preferred date) is used solely by the Upchar PLUS reception team in Mhasrul, Nashik to schedule and confirm your visit.',
        'We do not sell or share patient contact details with third-party marketers. Please avoid submitting sensitive diagnostic records through the general booking form; bring prior reports directly to your consultation.',
      ],
      termsTitle: 'Terms & Conditions',
      termsParagraphs: [
        'Online appointment submissions represent a scheduling request and are confirmed only after our reception desk contacts you with an allotted consultation or diagnostic slot.',
        'Health awareness content on this website is intended for educational guidance only and does not substitute for medical diagnosis or emergency care.',
      ],
      disclaimerTitle: 'Medical Disclaimer',
      disclaimerParagraphs: [
        'All health check-up descriptions, diagnostic preparation notes, FAQs, and health awareness articles published on this website are provided solely for general patient education and awareness.',
        'Nothing on this website constitutes a medical diagnosis, prescription, or personalised treatment plan, nor does it replace an in-person evaluation by a qualified physician. In case of a medical emergency, please seek immediate emergency hospital care.',
        'Appointment and enquiry forms submit requests to our reception team in Mhasrul, Nashik and do not create an urgent clinical consultation channel.',
      ],
    },
  },
  mr: {
    hero: {
      eyebrow: 'म्हसरूळ, नाशिक येथील पॉलिक्लिनिक आणि डायग्नोस्टिक सेंटर',
      headingLine1: 'तुमचे आरोग्य.',
      headingLine2: 'आमचे प्राधान्य',
      description:
        'प्रगत वैद्यकीय सुविधा, अनुभवी डॉक्टर्स आणि सेवाभावी चमूसह सर्वसमावेशक, रुग्ण-केंद्रित आरोग्यसेवा.',
      primaryCta: 'अपॉइंटमेंट बुक करा',
      secondaryCta: 'आमचे डॉक्टर्स भेटा',
    },
    quickServices: [
      { id: 'general-medicine', label: 'जनरल मेडिसिन', icon: 'stethoscope', serviceValue: 'General Medicine' },
      { id: 'usg', label: 'अल्ट्रासोनोग्राफी (USG)', icon: 'scan', serviceValue: 'Ultrasonography (USG)' },
      { id: 'lab-tests', label: 'प्रयोगशाळा चाचण्या', icon: 'flask', serviceValue: 'Pathology & Lab Tests' },
      { id: 'digital-xray', label: 'एक्स-रे', icon: 'xray', serviceValue: 'X-ray' },
      { id: 'ecg-echo', label: 'ईसीजी व २डी इको', icon: 'heartPulse', serviceValue: 'ECG & 2D Echo' },
      { id: 'pft', label: 'पीएफटी (फुफ्फुस चाचणी)', icon: 'wind', serviceValue: 'PFT (Lung Test)' },
    ],
    quickServiceLines: {
      'general-medicine': ['जनरल', 'मेडिसिन'],
      usg: ['अल्ट्रासोनोग्राफी', '(USG)'],
      'lab-tests': ['प्रयोगशाळा', 'चाचण्या'],
      'ecg-echo': ['ईसीजी आणि', '२डी इको'],
      pft: ['पीएफटी', '(फुफ्फुस तपासणी)'],
    },
    about: {
      eyebrow: 'आरोग्यसेवेतील विश्वसनीय नाव',
      headingLine1: 'सर्वसमावेशक आरोग्यसेवा',
      headingLine2: 'एकाच छताखाली',
      description:
        'उपचार PLUS वैद्यकीय तज्ज्ञता, आधुनिक तंत्रज्ञान आणि रुग्ण-केंद्रित दृष्टिकोन एकत्र आणून तुमच्या व तुमच्या कुटुंबाच्या संपूर्ण आरोग्यासाठी एकाच छताखाली विश्वासार्ह सेवा देते.',
      features: [
        {
          id: 'doctors',
          title: 'अनुभवी डॉक्टर्स',
          description: 'कौशल्यपूर्ण आणि काळजी घेणारा वैद्यकीय चमू',
          icon: 'doctors',
        },
        {
          id: 'facilities',
          title: 'प्रगत सुविधा',
          description: 'अचूक निदानासाठी आधुनिक वैद्यकीय तंत्रज्ञान',
          icon: 'facilities',
        },
        {
          id: 'patient-centric',
          title: 'रुग्ण-केंद्रित दृष्टिकोन',
          description: 'सुरक्षित, संवेदनशील आणि विश्वासार्ह उपचार',
          icon: 'patient',
        },
      ],
    },
    marquee: [
      'तज्ज्ञ डॉक्टर्स',
      'आधुनिक सुविधा',
      'अचूक निदान',
      'संवेदनशील काळजी',
      'रुग्ण-प्रथम दृष्टिकोन',
    ],
    whyChoose: {
      eyebrow: 'उपचार PLUS का निवडावे',
      headingLine1: 'उत्तम आरोग्यासाठी',
      headingLine2: 'रुग्ण-केंद्रित',
      headingLine3: 'दृष्टिकोन',
      description:
        'फक्त उपचारांपुरते मर्यादित न राहता, आम्ही तुमच्या आराम, सुरक्षितता आणि दीर्घकालीन आरोग्याकडे विशेष लक्ष देतो.',
      primaryCta: 'अपॉइंटमेंट बुक करा',
      secondaryCta: 'अधिक जाणून घ्या',
      features: [
        { id: 'exp-doctors', title: 'अनुभवी आणि संवेदनशील डॉक्टर्स', icon: 'doctors' },
        { id: 'adv-tech', title: 'प्रगत निदान तंत्रज्ञान', icon: 'diagnostic' },
        { id: 'safe-hygienic', title: 'सुरक्षित, स्वच्छ व आधुनिक सुविधा', icon: 'hygiene' },
        { id: 'personalized', title: 'वैयक्तिक आणि समग्र उपचार योजना', icon: 'personalized' },
        { id: 'wide-range', title: 'विश्वसनीय आरोग्य सेवांची विस्तृत श्रेणी', icon: 'services' },
        { id: 'convenient', title: 'सोयीस्कर व रुग्णस्नेही सेवा', icon: 'convenient' },
      ],
    },
    facilities: {
      eyebrow: 'आमच्या सुविधा',
      headingLine1: 'संपूर्ण काळजीसाठी',
      headingLine2: 'आधुनिक सुविधा',
      description:
        'अचूक निदान, प्रभावी उपचार आणि जलद स्वास्थ्यलाभासाठी सुरक्षित, आरामदायी आणि तंत्रज्ञानयुक्त आरोग्य वातावरण.',
      items: [
        { id: 'opd', label: 'ओपीडी सल्लामसलत', icon: 'opd' },
        { id: 'imaging', label: 'निदान व इमेजिंग', icon: 'imaging' },
        { id: 'daycare', label: 'डे-केअर निरीक्षण', icon: 'daycare' },
        { id: 'cardiac', label: 'ईसीजी आणि हृदय तपासणी', icon: 'cardiac' },
        { id: 'lab', label: 'प्रयोगशाळा सेवा', icon: 'lab' },
        { id: 'pharmacy', label: 'औषधालय सहाय्य', icon: 'pharmacy' },
      ],
    },
    packages: {
      eyebrow: 'आरोग्य तपासणी पॅकेजेस',
      headingPrefix: 'निरोगी आयुष्यासाठी ',
      headingHighlight: 'प्रतिबंधात्मक काळजी',
      subtitle:
        'लवकर निदान, नियमित देखरेख आणि उत्तम आरोग्य व्यवस्थापनासाठी तयार केलेली प्रतिबंधात्मक आरोग्य तपासणी पॅकेजेस.',
      introText:
        'वेगवेगळ्या वयोगटांसाठी आणि आरोग्य गरजांसाठी तयार केलेल्या आमच्या प्रतिबंधात्मक तपासणी पॅकेजेसमधून निवडा.',
      viewDetailsLabel: 'तपशील पहा',
      packages: [
        {
          id: 'basic',
          title: 'प्राथमिक आरोग्य तपासणी',
          description: 'सर्वसाधारण आरोग्याचा आढावा आणि नियमित तपासणीसाठी आवश्यक चाचण्या.',
          serviceValue: 'Basic Health Check-up',
          visualType: 'photo',
          image: SITE_IMAGES.basicCheckup,
          imageAlt: 'प्राथमिक आरोग्य तपासणीसाठी वैद्यकीय साधने व तपासणी यादी',
          imagePosition: 'center center',
          icon: 'clipboard',
        },
        {
          id: 'comprehensive',
          title: 'सर्वसमावेशक आरोग्य तपासणी',
          description:
            'महत्त्वाच्या आरोग्य घटकांचे मूल्यांकन करण्यासाठी आणि संपूर्ण तंदुरुस्तीसाठी विस्तृत तपासणी.',
          serviceValue: 'Comprehensive Health Check-up',
          visualType: 'photo',
          image: SITE_IMAGES.serviceFamilyCare,
          imageAlt: 'कुटुंबासोबत प्रतिबंधात्मक आरोग्य अहवालाचा आढावा घेणारे डॉक्टर',
          imagePosition: 'center 22%',
          icon: 'shield',
        },
        {
          id: 'diabetes',
          title: 'मधुमेह आरोग्य तपासणी',
          description: 'मधुमेहाचे निदान, नियमित निरीक्षण आणि व्यवस्थापनासाठी विशेष तपासणी.',
          serviceValue: 'Diabetes Health Check-up',
          visualType: 'photo',
          image: SITE_IMAGES.packageDiabetesCheckup,
          imageAlt: 'रक्तातील साखर तपासणीचे उपकरण व चाचणी पट्ट्या',
          imagePosition: 'center center',
          icon: 'droplet',
        },
        {
          id: 'cardiac',
          title: 'हृदयरोग जोखीम तपासणी',
          description: 'हृदय आरोग्य आणि महत्त्वाच्या हृदयविकार जोखीम घटकांवर लक्ष केंद्रित तपासणी.',
          serviceValue: 'Cardiac Risk Assessment',
          visualType: 'photo',
          image: SITE_IMAGES.serviceCardiacLung,
          imageAlt: 'हृदय जोखीम तपासणीसाठी ईसीजी मॉनिटर आणि स्टेथोस्कोप',
          imagePosition: 'center center',
          icon: 'heart',
        },
        {
          id: 'senior-citizen',
          title: 'ज्येष्ठ नागरिक आरोग्य तपासणी',
          description: 'ज्येष्ठ नागरिकांच्या आरोग्य गरजा लक्षात घेऊन तयार केलेली विशेष प्रतिबंधात्मक तपासणी.',
          serviceValue: 'Senior Citizen Health Check-up',
          visualType: 'photo',
          image: SITE_IMAGES.packageSeniorCitizen,
          imageAlt: 'ज्येष्ठ दाम्पत्याशी संवाद साधणारे डॉक्टर',
          imagePosition: 'center 22%',
          icon: 'senior',
        },
        {
          id: 'womens-health',
          title: 'महिला आरोग्य तपासणी',
          description: 'महिलांच्या संपूर्ण आरोग्यासाठी आणि तंदुरुस्तीसाठी विशेष प्रतिबंधात्मक तपासणी.',
          serviceValue: "Women's Health Check-up",
          visualType: 'photo',
          image: SITE_IMAGES.packageWomensHealth,
          imageAlt: 'महिला रुग्णाशी सल्लामसलत करणाऱ्या महिला डॉक्टर',
          imagePosition: 'center 20%',
          icon: 'women',
        },
      ],
    },
    appointment: {
      eyebrow: 'भेटीची वेळ निश्चित करा',
      headingLine1: 'अपॉइंटमेंट',
      headingLine2: 'बुक करा',
      description:
        'उपचार PLUS मध्ये ओपीडी सल्लामसलत, निदान चाचण्या आणि प्रतिबंधात्मक आरोग्य तपासणीसाठी सोपी व जलद नोंदणी.',
      formEyebrow: 'ऑनलाइन बुकिंग विनंती',
      formTitle: 'रुग्ण अपॉइंटमेंट फॉर्म',
      formSubtitle: 'अपॉइंटमेंटचा प्रकार, विभाग आणि पसंतीची तारीख निवडा. वेळ निश्चित करण्यासाठी आमचा स्वागत कक्ष तुमच्याशी संपर्क साधेल.',
      highlights: [
        {
          id: 'callback',
          title: 'स्वागत कक्षाकडून त्वरित पुष्टी',
          description: 'आमच्या क्लिनिक डेस्ककडून थेट निश्चित वेळेची माहिती दिली जाते.',
        },
        {
          id: 'under-one-roof',
          title: 'ओपीडी आणि निदान एकाच ठिकाणी',
          description: 'सल्लामसलत, प्रयोगशाळा चाचण्या, USG, एक्स-रे, ईसीजी व २डी इको एकाच भेटीत.',
        },
        {
          id: 'location',
          title: 'म्हसरूळ–पेठ लिंक रोड, नाशिक',
          description: 'रुग्णांच्या सोयीसाठी तळमजल्यावर, श्री साई कृपा रेसिडेन्सी येथे सुलभ प्रवेश.',
        },
      ],
      submitLabel: 'अपॉइंटमेंट विनंती पाठवा',
      confirmationNote: 'तुमची अपॉइंटमेंट निश्चित करण्यासाठी आमचा स्वागत कक्ष संपर्क साधेल.',
    },
    appointmentForm: {
      fullNameLabel: 'पूर्ण नाव',
      fullNamePlaceholder: 'तुमचे पूर्ण नाव लिहा',
      ageLabel: 'वय (वर्षे)',
      agePlaceholder: 'उदा. ३५',
      ageHint: '१ वर्षापेक्षा कमी वय असल्यास ० लिहा.',
      phoneLabel: 'मोबाईल क्रमांक',
      phonePlaceholder: '+91 XXXXX XXXXX',
      appointmentTypeLabel: 'अपॉइंटमेंटचा प्रकार',
      appointmentTypePlaceholder: 'अपॉइंटमेंटचा प्रकार निवडा',
      appointmentTypes: { 'new-patient': 'नवीन रुग्ण', 'follow-up': 'पुनर्भेट' },
      departmentLabel: 'विभाग / सेवा',
      departmentPlaceholder: 'विभाग निवडा',
      departments: { consultation: 'सल्लामसलत', investigation: 'तपासणी' },
      doctorLabel: 'डॉक्टर',
      radiologyDoctorLabel: 'रेडिओलॉजी डॉक्टर',
      doctorPlaceholder: 'डॉक्टर निवडा',
      dialogDescription: 'अपॉइंटमेंटचा प्रकार, विभाग, डॉक्टर आणि पसंतीची तारीख निवडा.',
      dialogClinicType: 'पॉलिक्लिनिक अँड डायग्नोस्टिक सेंटर',
      dateLabel: 'पसंतीची तारीख',
      submittingLabel: 'विनंती पाठवत आहे...',
      duplicateError:
        'हीच अपॉइंटमेंट विनंती यापूर्वीच पाठवली गेली आहे. आमचा स्वागत कक्ष वेळ निश्चित करण्यासाठी संपर्क साधेल.',
      reviewError: 'कृपया दाखवलेली माहिती तपासून पुन्हा प्रयत्न करा.',
      genericError: 'सध्या अपॉइंटमेंट विनंती पाठवता आली नाही. कृपया पुन्हा प्रयत्न करा.',
      networkError:
        'सर्व्हरशी संपर्क साधताना नेटवर्क त्रुटी आली. कृपया इंटरनेट तपासा आणि पुन्हा प्रयत्न करा.',
      successEyebrow: 'विनंती प्राप्त · स्वागत कक्षाच्या पुष्टीची प्रतीक्षा',
      successGreetingPrefix: 'धन्यवाद, ',
      successDefaultMessage:
        'तुमची अपॉइंटमेंट विनंती प्राप्त झाली आहे. आमचा स्वागत कक्ष वेळ निश्चित करण्यासाठी संपर्क साधेल.',
      refLabel: 'संदर्भ क्रमांक',
      requestedServiceLabel: 'निवडलेली सेवा',
      preferredDateLabel: 'पसंतीची तारीख',
      submitAnotherLabel: 'आणखी एक विनंती पाठवा',
      serviceOptionLabels: MR_SERVICE_OPTION_LABELS,
    },
    faqs: {
      eyebrow: 'वारंवार विचारले जाणारे प्रश्न',
      headingLine1: 'नेहमी',
      headingLine2: 'विचारले जाणारे',
      headingLine3: 'प्रश्न',
      description: 'आमच्या सेवा, अपॉइंटमेंट्स आणि सुविधांविषयी सर्वसामान्य प्रश्नांची झटपट उत्तरे मिळवा.',
      items: [
        {
          id: 'book-appointment',
          question: 'मी अपॉइंटमेंट कशी बुक करू शकतो?',
          answer:
            'तुम्ही या पृष्ठावरील बुकिंग फॉर्ममध्ये तुमची पसंतीची सेवा आणि तारीख निवडून थेट अपॉइंटमेंट विनंती पाठवू शकता. म्हसरूळ, नाशिक येथील आमचा स्वागत कक्ष तुमची वेळ निश्चित करण्यासाठी त्वरित संपर्क साधेल.',
        },
        {
          id: 'services-provided',
          question: 'उपचार PLUS मध्ये कोणत्या सेवा उपलब्ध आहेत?',
          answer:
            'उपचार PLUS मध्ये जनरल मेडिसिन व तज्ज्ञ ओपीडी सल्लामसलत यासोबतच अल्ट्रासोनोग्राफी (USG), एक्स-रे, पॅथॉलॉजी व प्रयोगशाळा चाचण्या, ईसीजी, २डी इको, पीएफटी (फुफ्फुस चाचणी) आणि प्रतिबंधात्मक आरोग्य तपासणी पॅकेजेस उपलब्ध आहेत.',
        },
        {
          id: 'health-packages',
          question: 'येथे आरोग्य तपासणी पॅकेजेस उपलब्ध आहेत का?',
          answer:
            'होय. आमच्याकडे प्राथमिक, मधुमेह, हृदयरोग जोखीम आणि सर्वसमावेशक आरोग्य तपासणी पॅकेजेस उपलब्ध आहेत. भेटीची वेळ निश्चित करताना स्वागत कक्ष उपवासासंबंधी (fasting) आवश्यक सूचना देतो.',
        },
        {
          id: 'onsite-diagnostics',
          question: 'निदान चाचण्या केंद्रातच उपलब्ध आहेत का?',
          answer:
            'होय, रक्त नमुना संकलन, प्रयोगशाळा चाचण्या, अल्ट्रासोनोग्राफी (USG), एक्स-रे, ईसीजी, २डी इको आणि पीएफटी या सर्व प्रमुख निदान सेवा एकाच छताखाली उपलब्ध आहेत.',
        },
        {
          id: 'consultation-timings',
          question: 'ओपीडी सल्लामसलतीच्या वेळा काय आहेत?',
          answer:
            'ओपीडी सल्लामसलत आणि निदान सेवा सोमवार ते शनिवार सकाळी व संध्याकाळी सुरू असतात. तज्ज्ञ डॉक्टरांच्या वेळा दिवसानुसार बदलू शकतात, त्यामुळे कृपया ऑनलाइन अपॉइंटमेंट विनंती करा किंवा स्वागत कक्षाशी संपर्क साधून अचूक वेळ निश्चित करा.',
        },
      ],
    },
    healthAwareness: {
      headingPrefix: 'माहितीपूर्ण राहा, ',
      headingHighlight: 'निरोगी राहा',
      subtitle: 'तुमच्या आणि तुमच्या कुटुंबाच्या निरोगी आयुष्यासाठी आरोग्य सल्ला, माहिती आणि मार्गदर्शन.',
      exploreAllLabel: 'सर्व आरोग्य मार्गदर्शन पहा',
      readMoreLabel: 'अधिक वाचा',
      articles: [
        {
          id: 'blood-pressure',
          title: 'रक्तदाब नियंत्रणात कसा ठेवावा',
          excerpt: 'रक्तदाब संतुलित ठेवण्यासाठी सोप्या जीवनशैलीच्या सवयी.',
          visualType: 'bp',
          readTime: '३ मिनिटांचे वाचन',
          keyTakeaways: [
            'दररोज एकाच वेळी शांत स्थितीत बसून रक्तदाबाची नोंद घ्या.',
            'पॅकेटबंद अन्नाऐवजी ताज्या घरगुती जेवणाला प्राधान्य देऊन अतिरिक्त मीठ कमी करा.',
            'आठवड्यातील बहुतेक दिवशी किमान ३० मिनिटे वेगाने चालण्याचा प्रयत्न करा.',
          ],
          body: [
            'उच्च रक्तदाब अनेकदा स्पष्ट लक्षणांशिवाय हळूहळू वाढतो, त्यामुळे हृदय व किडनीच्या सुरक्षिततेसाठी नियमित तपासणी अत्यंत आवश्यक आहे.',
            'मीठ कमी करणे, पुरेसे पाणी पिणे, तणाव व्यवस्थापन आणि डॉक्टरांचा नियमित सल्ला घेतल्याने दीर्घकाळात लक्षणीय फरक पडतो.',
            'तुम्ही रक्तदाबाचे औषध घेत असाल तर ते वेळेवर घ्या आणि डॉक्टरांच्या सल्ल्याशिवाय डोस बदलू नका.',
          ],
        },
        {
          id: 'healthy-eating',
          title: 'सशक्त आरोग्यासाठी संतुलित आहार',
          excerpt: 'चांगल्या तंदुरुस्तीसाठी पोषणमूल्ये, संतुलित आहार कल्पना आणि निरोगी सवयी.',
          visualType: 'nutrition',
          readTime: '४ मिनिटांचे वाचन',
          keyTakeaways: [
            'ताटातील अर्धा भाग हंगामी भाज्या आणि फायबरयुक्त पालेभाज्यांनी भरा.',
            'कडधान्ये, दही, अंडी किंवा सुका मेवा यांसारख्या प्रथिनांचा आहारात समावेश करा.',
            'पचन आणि ऊर्जेचे संतुलन राखण्यासाठी जेवणाच्या वेळा नियमित ठेवा.',
          ],
          body: [
            'संतुलित आहारासाठी अवघड डाएटची गरज नसते. संपूर्ण धान्य, ताज्या भाज्या, डाळी आणि आरोग्यदायी स्निग्ध पदार्थांचा समावेश प्रतिकारशक्ती वाढवतो.',
            'साखरेची पेये आणि प्रक्रिया केलेले स्नॅक्स कमी केल्यास थकवा टळतो आणि मधुमेह व हृदयविकाराचा धोका कमी होतो.',
            'प्रतिबंधात्मक तपासणीदरम्यान आमचे डॉक्टर्स तुमच्या दिनचर्येनुसार व्यावहारिक आहार सल्ला देऊ शकतात.',
          ],
        },
        {
          id: 'regular-checkups',
          title: 'नियमित आरोग्य तपासणीचे महत्त्व',
          excerpt: 'लवकर निदान आणि दीर्घकालीन आरोग्यासाठी प्रतिबंधात्मक तपासण्या का गरजेच्या आहेत.',
          visualType: 'checkups',
          readTime: '३ मिनिटांचे वाचन',
          keyTakeaways: [
            'नियमित तपासणीमुळे रक्तातील साखर, कोलेस्टेरॉल आणि थायरॉईडमधील बदल लवकर लक्षात येतात.',
            'वार्षिक चाचण्यांमुळे डॉक्टरांना आरोग्यातील बदल अचूकपणे समजण्यास मदत होते.',
            'लवकर सुरू केलेले उपचार अधिक सोपे आणि प्रभावी ठरतात.',
          ],
          body: [
            'प्रतिबंधात्मक आरोग्यसेवा आजार बळावण्यापूर्वीच काळजी घेण्यावर भर देते. मधुमेह आणि उच्च रक्तदाब यांसारख्या समस्या लक्षणे दिसण्याआधीच सुरू होऊ शकतात.',
            'नियमित रक्त व इमेजिंग तपासण्यांसह डॉक्टरांचा सल्ला तुम्हाला व तुमच्या कुटुंबाला मानसिक शांतता देतो.',
            'उपचार PLUS मध्ये तुमच्या मूलभूत आरोग्य घटकांचा आढावा घेण्यासाठी आजच तपासणी बुक करा.',
          ],
        },
        {
          id: 'daily-glucose-habits',
          title: 'रक्तातील साखर स्थिर ठेवण्यासाठी दैनंदिन सवयी',
          excerpt: 'HbA1c आणि चयापचय संतुलन राखण्यासाठी उपयुक्त दैनंदिन दिनचर्या.',
          visualType: 'glucose',
          readTime: '३ मिनिटांचे वाचन',
          keyTakeaways: [
            'जेवणानंतर १०–१५ मिनिटे हलके चालल्यास साखर अचानक वाढत नाही.',
            'नाश्त्यामध्ये फायबरयुक्त भाज्या व प्रथिनांचा समावेश करा.',
            'डॉक्टरांच्या सल्ल्यानुसार नियमित फास्टिंग शुगर आणि HbA1c तपासा.',
          ],
          body: [
            'योग्य पोषण, नियमित हालचाल, पुरेशी झोप आणि वेळेवर निदान चाचण्या यांच्या समन्वयाने रक्तातील साखर स्थिर राहते.',
            'दुपारच्या किंवा रात्रीच्या जेवणानंतर हलके चालण्याने इन्सुलिनची कार्यक्षमता सुधारते.',
            'आमचे मधुमेह आरोग्य पॅकेज आणि वैद्यकीय सल्ला तुम्हाला टिकाऊ दैनंदिन उद्दिष्टे ठरवण्यास मदत करतात.',
          ],
        },
        {
          id: 'respiratory-wellness',
          title: 'वर्षभर फुफ्फुसांची काळजी कशी घ्यावी',
          excerpt: 'श्वसनाच्या सोप्या सवयी आणि पीएफटी (PFT) तपासणी केव्हा करावी.',
          visualType: 'checkups',
          readTime: '३ मिनिटांचे वाचन',
          keyTakeaways: [
            'सतत दम लागणे किंवा खोकला असल्यास लवकर वैद्यकीय सल्ला घ्या.',
            'घरात शुद्ध हवा खेळती ठेवा आणि धुरापासून दूर राहा.',
            'PFT चाचणीमुळे फुफ्फुसांच्या कार्यक्षमतेचे अचूक मोजमाप मिळते.',
          ],
          body: [
            'हवामानातील धूळ, प्रदूषण आणि अ‍ॅलर्जी यांचा श्वसन आरोग्यावर हळूहळू परिणाम होऊ शकतो.',
            'नियमित व्यायाम, तंबाखू-धूम्रपान टाळणे आणि दीर्घकाळच्या खोकल्याकडे लक्ष देणे फुफ्फुसांना निरोगी ठेवते.',
            'उपचार PLUS मधील PFT तपासणी व तज्ज्ञ सल्ल्यामुळे श्वसन समस्यांचे अचूक निदान शक्य होते.',
          ],
        },
      ],
    },
    modal: {
      clinicEyebrow: 'उपचार PLUS पॉलिक्लिनिक अँड डायग्नोस्टिक सेंटर',
      articleEyebrowPrefix: 'आरोग्य जागरूकता',
      keyTakeawaysTitle: 'महत्त्वाचे मुद्दे',
      articleDisclaimer:
        'हा आरोग्य सारांश केवळ सामान्य जनजागृतीसाठी आहे आणि प्रत्यक्ष डॉक्टरांच्या सल्ल्याचा पर्याय नाही.',
      articleCta: 'प्रतिबंधात्मक तपासणीची विनंती करा',
      closeLabel: 'बंद करा',
      doctorsEyebrow: 'वैद्यकीय चमू · उपचार PLUS, म्हसरूळ, नाशिक',
      doctorsTitle: 'आमचे सल्लागार डॉक्टर्स भेटा',
      doctorsP1:
        'उपचार PLUS मध्ये म्हसरूळ, नाशिक येथे एकाच छताखाली जनरल मेडिसिन फिजिशियन, तज्ज्ञ सल्लागार आणि निदान तज्ज्ञ उपलब्ध आहेत.',
      doctorsP2:
        'डॉक्टरांच्या वैयक्तिक वेळापत्रकाची अचूक माहिती स्वागत कक्षातून दिली जाते. अपॉइंटमेंट विनंती पाठवा आणि आमचा स्वागत कक्ष तुम्हाला योग्य तज्ज्ञांची वेळ निश्चित करून देईल.',
      doctorsCta: 'तज्ज्ञ सल्ल्यासाठी विनंती करा',
      privacyTitle: 'गोपनीयता धोरण',
      privacyParagraphs: [
        'अपॉइंटमेंट विनंती फॉर्मद्वारे दिलेली माहिती (तुमचे नाव, मोबाईल क्रमांक, निवडलेली सेवा आणि पसंतीची तारीख) केवळ म्हसरूळ, नाशिक येथील उपचार PLUS स्वागत कक्षाद्वारे भेटीची वेळ निश्चित करण्यासाठी वापरली जाते.',
        'आम्ही रुग्णांची वैयक्तिक माहिती कोणत्याही तृतीय पक्षाशी शेअर करत नाही. कृपया संवेदनशील वैद्यकीय अहवाल सामान्य बुकिंग फॉर्मद्वारे पाठवू नयेत; थेट तपासणीच्या वेळी सोबत आणावेत.',
      ],
      termsTitle: 'नियम आणि अटी',
      termsParagraphs: [
        'ऑनलाइन अपॉइंटमेंट सबमिशन ही भेटीची विनंती असून, आमच्या स्वागत कक्षाने वेळ कळवल्यानंतरच अपॉइंटमेंट निश्चित मानली जाते.',
        'या वेबसाइटवरील आरोग्य माहिती केवळ शैक्षणिक मार्गदर्शनासाठी आहे आणि वैद्यकीय निदान किंवा आपत्कालीन उपचारांचा पर्याय नाही.',
      ],
      disclaimerTitle: 'वैद्यकीय अस्वीकरण',
      disclaimerParagraphs: [
        'या वेबसाइटवर प्रकाशित केलेली सर्व आरोग्य तपासणी वर्णने, तयारीच्या सूचना, FAQ आणि आरोग्य लेख केवळ सामान्य रुग्ण मार्गदर्शनासाठी आहेत.',
        'येथील कोणतीही माहिती वैद्यकीय निदान, प्रिस्क्रिप्शन किंवा वैयक्तिक उपचार योजना ठरत नाही. वैद्यकीय आपत्कालीन परिस्थितीत कृपया त्वरित जवळच्या रुग्णालयाशी संपर्क साधावा.',
        'अपॉइंटमेंट व चौकशी फॉर्म म्हसरूळ, नाशिक येथील स्वागत कक्षाकडे विनंती पाठवतात आणि तात्काळ वैद्यकीय सल्ल्याचे माध्यम नाहीत.',
      ],
    },
  },
  hi: {
    hero: {
      eyebrow: 'म्हसरूल, नासिक में पॉलीक्लिनिक और डायग्नोस्टिक सेंटर',
      headingLine1: 'आपका स्वास्थ्य.',
      headingLine2: 'हमारी प्राथमिकता',
      description:
        'आधुनिक सुविधाओं, अनुभवी डॉक्टरों और संवेदनशील टीम के साथ संपूर्ण, रोगी-केंद्रित स्वास्थ्य सेवा।',
      primaryCta: 'अपॉइंटमेंट बुक करें',
      secondaryCta: 'हमारे डॉक्टरों से मिलें',
    },
    quickServices: [
      { id: 'general-medicine', label: 'जनरल मेडिसिन', icon: 'stethoscope', serviceValue: 'General Medicine' },
      { id: 'usg', label: 'अल्ट्रासोनोग्राफी (USG)', icon: 'scan', serviceValue: 'Ultrasonography (USG)' },
      { id: 'lab-tests', label: 'प्रयोगशाला जांच', icon: 'flask', serviceValue: 'Pathology & Lab Tests' },
      { id: 'digital-xray', label: 'एक्स-रे', icon: 'xray', serviceValue: 'X-ray' },
      { id: 'ecg-echo', label: 'ईसीजी व 2डी इको', icon: 'heartPulse', serviceValue: 'ECG & 2D Echo' },
      { id: 'pft', label: 'पीएफटी (फेफड़ों की जांच)', icon: 'wind', serviceValue: 'PFT (Lung Test)' },
    ],
    quickServiceLines: {
      'general-medicine': ['जनरल', 'मेडिसिन'],
      usg: ['अल्ट्रासोनोग्राफी', '(USG)'],
      'lab-tests': ['प्रयोगशाला', 'जांच'],
      'ecg-echo': ['ईसीजी और', '2डी इको'],
      pft: ['पीएफटी', '(फेफड़ों की जांच)'],
    },
    about: {
      eyebrow: 'देखभाल में एक विश्वसनीय नाम',
      headingLine1: 'संपूर्ण स्वास्थ्य सेवा',
      headingLine2: 'एक ही छत के नीचे',
      description:
        'उपचार PLUS चिकित्सा विशेषज्ञता, आधुनिक तकनीक और रोगी-प्रथम दृष्टिकोण को एक साथ लाकर आपके और आपके परिवार के लिए संपूर्ण स्वास्थ्य सेवा प्रदान करता है।',
      features: [
        {
          id: 'doctors',
          title: 'अनुभवी डॉक्टर',
          description: 'एक कुशल और देखभाल करने वाली चिकित्सा टीम',
          icon: 'doctors',
        },
        {
          id: 'facilities',
          title: 'आधुनिक सुविधाएं',
          description: 'सटीक जांच के लिए उन्नत चिकित्सा तकनीक',
          icon: 'facilities',
        },
        {
          id: 'patient-centric',
          title: 'रोगी-केंद्रित दृष्टिकोण',
          description: 'सुरक्षित, संवेदनशील और विश्वसनीय उपचार',
          icon: 'patient',
        },
      ],
    },
    marquee: [
      'विशेषज्ञ डॉक्टर',
      'आधुनिक सुविधाएं',
      'सटीक निदान',
      'संवेदनशील देखभाल',
      'रोगी-प्रथम दृष्टिकोण',
    ],
    whyChoose: {
      eyebrow: 'उपचार PLUS क्यों चुनें',
      headingLine1: 'बेहतर स्वास्थ्य के लिए',
      headingLine2: 'रोगी-केंद्रित',
      headingLine3: 'दृष्टिकोण',
      description:
        'उपचार के अलावा हम आपकी सुविधा, सुरक्षा और दीर्घकालिक स्वास्थ्य पर विशेष ध्यान देते हैं।',
      primaryCta: 'अपॉइंटमेंट बुक करें',
      secondaryCta: 'अधिक जानें',
      features: [
        { id: 'exp-doctors', title: 'अनुभवी और संवेदनशील डॉक्टर', icon: 'doctors' },
        { id: 'adv-tech', title: 'उन्नत निदान तकनीक', icon: 'diagnostic' },
        { id: 'safe-hygienic', title: 'सुरक्षित, स्वच्छ और आधुनिक सुविधाएं', icon: 'hygiene' },
        { id: 'personalized', title: 'व्यक्तिगत और समग्र उपचार योजना', icon: 'personalized' },
        { id: 'wide-range', title: 'विश्वसनीय सेवाओं की विस्तृत श्रृंखला', icon: 'services' },
        { id: 'convenient', title: 'सुविधाजनक और रोगी-अनुकूल देखभाल', icon: 'convenient' },
      ],
    },
    facilities: {
      eyebrow: 'हमारी सुविधाएं',
      headingLine1: 'संपूर्ण देखभाल के लिए',
      headingLine2: 'आधुनिक सुविधाएं',
      description:
        'सटीक निदान, प्रभावी उपचार और शीघ्र स्वास्थ्य लाभ के लिए सुरक्षित, आरामदायक और तकनीक-सक्षम वातावरण।',
      items: [
        { id: 'opd', label: 'ओपीडी परामर्श', icon: 'opd' },
        { id: 'imaging', label: 'निदान व इमेजिंग', icon: 'imaging' },
        { id: 'daycare', label: 'डे-केयर निगरानी', icon: 'daycare' },
        { id: 'cardiac', label: 'ईसीजी और हृदय देखभाल', icon: 'cardiac' },
        { id: 'lab', label: 'प्रयोगशाला सेवाएं', icon: 'lab' },
        { id: 'pharmacy', label: 'फार्मेसी सहायता', icon: 'pharmacy' },
      ],
    },
    packages: {
      eyebrow: 'स्वास्थ्य जांच पैकेज',
      headingPrefix: 'स्वस्थ जीवन के लिए ',
      headingHighlight: 'निवारक देखभाल',
      subtitle:
        'शीघ्र पहचान, नियमित निगरानी और बेहतर स्वास्थ्य प्रबंधन के लिए तैयार किए गए निवारक स्वास्थ्य जांच पैकेज।',
      introText:
        'विभिन्न आयु वर्गों और स्वास्थ्य आवश्यकताओं के लिए तैयार किए गए हमारे स्वास्थ्य जांच पैकेजों में से चुनें।',
      viewDetailsLabel: 'विवरण देखें',
      packages: [
        {
          id: 'basic',
          title: 'बेसिक हेल्थ चेक-अप',
          description: 'सामान्य स्वास्थ्य की समीक्षा और नियमित जांच के लिए आवश्यक परीक्षण।',
          serviceValue: 'Basic Health Check-up',
          visualType: 'photo',
          image: SITE_IMAGES.basicCheckup,
          imageAlt: 'बेसिक हेल्थ चेक-अप के लिए स्टेथोस्कोप और स्वास्थ्य जांच सूची',
          imagePosition: 'center center',
          icon: 'clipboard',
        },
        {
          id: 'comprehensive',
          title: 'संपूर्ण स्वास्थ्य जांच',
          description: 'महत्वपूर्ण स्वास्थ्य मानकों के मूल्यांकन और संपूर्ण तंदुरुस्ती के लिए व्यापक जांच।',
          serviceValue: 'Comprehensive Health Check-up',
          visualType: 'photo',
          image: SITE_IMAGES.serviceFamilyCare,
          imageAlt: 'परिवार के साथ स्वास्थ्य रिपोर्ट की समीक्षा करते डॉक्टर',
          imagePosition: 'center 22%',
          icon: 'shield',
        },
        {
          id: 'diabetes',
          title: 'मधुमेह स्वास्थ्य जांच',
          description: 'मधुमेह की जांच, नियमित निगरानी और बेहतर प्रबंधन के लिए विशेष पैकेज।',
          serviceValue: 'Diabetes Health Check-up',
          visualType: 'photo',
          image: SITE_IMAGES.packageDiabetesCheckup,
          imageAlt: 'ब्लड ग्लूकोज मीटर और टेस्ट स्ट्रिप्स',
          imagePosition: 'center center',
          icon: 'droplet',
        },
        {
          id: 'cardiac',
          title: 'हृदय जोखिम मूल्यांकन',
          description: 'हृदय स्वास्थ्य और प्रमुख हृदय जोखिम कारकों पर केंद्रित स्वास्थ्य मूल्यांकन।',
          serviceValue: 'Cardiac Risk Assessment',
          visualType: 'photo',
          image: SITE_IMAGES.serviceCardiacLung,
          imageAlt: 'हृदय जांच के लिए स्टेथोस्कोप और ईसीजी मॉनिटर',
          imagePosition: 'center center',
          icon: 'heart',
        },
        {
          id: 'senior-citizen',
          title: 'वरिष्ठ नागरिक स्वास्थ्य जांच',
          description: 'वरिष्ठ नागरिकों की स्वास्थ्य आवश्यकताओं को ध्यान में रखकर तैयार किया गया विशेष पैकेज।',
          serviceValue: 'Senior Citizen Health Check-up',
          visualType: 'photo',
          image: SITE_IMAGES.packageSeniorCitizen,
          imageAlt: 'वरिष्ठ दंपति से परामर्श करते डॉक्टर',
          imagePosition: 'center 22%',
          icon: 'senior',
        },
        {
          id: 'womens-health',
          title: 'महिला स्वास्थ्य जांच',
          description: 'महिलाओं के संपूर्ण स्वास्थ्य और कल्याण के लिए विशेष निवारक स्वास्थ्य जांच।',
          serviceValue: "Women's Health Check-up",
          visualType: 'photo',
          image: SITE_IMAGES.packageWomensHealth,
          imageAlt: 'महिला रोगी से परामर्श करती महिला डॉक्टर',
          imagePosition: 'center 20%',
          icon: 'women',
        },
      ],
    },
    appointment: {
      eyebrow: 'अपनी विज़िट तय करें',
      headingLine1: 'अपॉइंटमेंट',
      headingLine2: 'बुक करें',
      description:
        'उपचार PLUS में ओपीडी परामर्श, निदान जांच और निवारक स्वास्थ्य चेक-अप के लिए त्वरित और सरल बुकिंग।',
      formEyebrow: 'ऑनलाइन बुकिंग अनुरोध',
      formTitle: 'रोगी अपॉइंटमेंट फ़ॉर्म',
      formSubtitle: 'अपॉइंटमेंट का प्रकार, विभाग और पसंदीदा तारीख चुनें। समय की पुष्टि के लिए हमारी रिसेप्शन टीम आपसे संपर्क करेगी।',
      highlights: [
        {
          id: 'callback',
          title: 'रिसेप्शन से त्वरित पुष्टि',
          description: 'हमारे क्लिनिक डेस्क द्वारा सीधे तय समय की जानकारी दी जाती है।',
        },
        {
          id: 'under-one-roof',
          title: 'ओपीडी व जांच एक ही छत के नीचे',
          description: 'परामर्श, लैब जांच, USG, एक्स-रे, ईसीजी और 2डी इको एक ही विज़िट में।',
        },
        {
          id: 'location',
          title: 'म्हसरूल–पेठ लिंक रोड, नासिक',
          description: 'आसान पहुंच के लिए भूतल, श्री साई कृपा रेजीडेंसी में स्थित।',
        },
      ],
      submitLabel: 'अपॉइंटमेंट अनुरोध भेजें',
      confirmationNote: 'आपकी अपॉइंटमेंट की पुष्टि के लिए हमारी रिसेप्शन टीम आपसे संपर्क करेगी।',
    },
    appointmentForm: {
      fullNameLabel: 'पूरा नाम',
      fullNamePlaceholder: 'अपना पूरा नाम लिखें',
      ageLabel: 'आयु (वर्षों में)',
      agePlaceholder: 'जैसे ३५',
      ageHint: '१ वर्ष से कम आयु होने पर ० लिखें।',
      phoneLabel: 'मोबाइल नंबर',
      phonePlaceholder: '+91 XXXXX XXXXX',
      appointmentTypeLabel: 'अपॉइंटमेंट का प्रकार',
      appointmentTypePlaceholder: 'अपॉइंटमेंट का प्रकार चुनें',
      appointmentTypes: { 'new-patient': 'नया मरीज़', 'follow-up': 'फॉलो-अप' },
      departmentLabel: 'विभाग / सेवा',
      departmentPlaceholder: 'विभाग चुनें',
      departments: { consultation: 'परामर्श', investigation: 'जांच' },
      doctorLabel: 'डॉक्टर',
      radiologyDoctorLabel: 'रेडियोलॉजी डॉक्टर',
      doctorPlaceholder: 'डॉक्टर चुनें',
      dialogDescription: 'अपॉइंटमेंट का प्रकार, विभाग, डॉक्टर और पसंदीदा तारीख चुनें।',
      dialogClinicType: 'पॉलीक्लिनिक एंड डायग्नोस्टिक सेंटर',
      dateLabel: 'पसंदीदा तारीख',
      submittingLabel: 'अनुरोध भेजा जा रहा है...',
      duplicateError:
        'यही अपॉइंटमेंट अनुरोध पहले ही भेजा जा चुका है। हमारी रिसेप्शन टीम पुष्टि के लिए आपसे संपर्क करेगी।',
      reviewError: 'कृपया चिह्नित जानकारी जांचकर दोबारा कोशिश करें।',
      genericError: 'अभी अपॉइंटमेंट अनुरोध नहीं भेजा जा सका। कृपया पुनः प्रयास करें।',
      networkError:
        'सर्वर से जुड़ने में नेटवर्क त्रुटि हुई। कृपया अपना इंटरनेट जांचें और पुनः प्रयास करें।',
      successEyebrow: 'अनुरोध प्राप्त · रिसेप्शन पुष्टि लंबित',
      successGreetingPrefix: 'धन्यवाद, ',
      successDefaultMessage:
        'अपॉइंटमेंट अनुरोध प्राप्त हुआ। हमारी रिसेप्शन टीम समय की पुष्टि के लिए संपर्क करेगी।',
      refLabel: 'संदर्भ आईडी',
      requestedServiceLabel: 'चुनी गई सेवा',
      preferredDateLabel: 'पसंदीदा तारीख',
      submitAnotherLabel: 'एक और अनुरोध भेजें',
      serviceOptionLabels: HI_SERVICE_OPTION_LABELS,
    },
    faqs: {
      eyebrow: 'सामान्य प्रश्न',
      headingLine1: 'अक्सर',
      headingLine2: 'पूछे जाने वाले',
      headingLine3: 'प्रश्न',
      description: 'हमारी सेवाओं, अपॉइंटमेंट और सुविधाओं से जुड़े सामान्य प्रश्नों के उत्तर पाएं।',
      items: [
        {
          id: 'book-appointment',
          question: 'मैं अपॉइंटमेंट कैसे बुक कर सकता हूं?',
          answer:
            'आप इस पृष्ठ पर दिए गए बुकिंग फ़ॉर्म में अपनी पसंदीदा सेवा और तारीख चुनकर सीधे अपॉइंटमेंट अनुरोध भेज सकते हैं। म्हसरूल, नासिक स्थित हमारी रिसेप्शन टीम समय तय करने के लिए आपसे संपर्क करेगी।',
        },
        {
          id: 'services-provided',
          question: 'उपचार PLUS कौन-कौन सी सेवाएं प्रदान करता है?',
          answer:
            'उपचार PLUS में जनरल मेडिसिन और विशेषज्ञ ओपीडी परामर्श के साथ अल्ट्रासोनोग्राफी (USG), एक्स-रे, पैथोलॉजी और लैब टेस्ट, ईसीजी, 2डी इको, पीएफटी (फेफड़ों की जांच) और स्वास्थ्य जांच पैकेज उपलब्ध हैं।',
        },
        {
          id: 'health-packages',
          question: 'क्या आप स्वास्थ्य जांच पैकेज प्रदान करते हैं?',
          answer:
            'हां। हमारे पास बेसिक, मधुमेह, हृदय जोखिम और संपूर्ण स्वास्थ्य जांच पैकेज उपलब्ध हैं। बुकिंग की पुष्टि के समय रिसेप्शन डेस्क उपवास (fasting) संबंधी निर्देश साझा करता है।',
        },
        {
          id: 'onsite-diagnostics',
          question: 'क्या जांच सुविधाएं केंद्र में ही उपलब्ध हैं?',
          answer:
            'हां, रक्त नमूना संग्रह, लैब टेस्ट, अल्ट्रासोनोग्राफी (USG), एक्स-रे, ईसीजी, 2डी इको और पीएफटी जैसी प्रमुख जांच सुविधाएं एक ही छत के नीचे उपलब्ध हैं।',
        },
        {
          id: 'consultation-timings',
          question: 'परामर्श का समय क्या है?',
          answer:
            'ओपीडी परामर्श और जांच सेवाएं सोमवार से शनिवार सुबह और शाम के सत्रों में संचालित होती हैं। कृपया ऑनलाइन अनुरोध भेजें या रिसेप्शन से सटीक समय की पुष्टि करें।',
        },
      ],
    },
    healthAwareness: {
      headingPrefix: 'जागरूक रहें, ',
      headingHighlight: 'स्वस्थ रहें',
      subtitle: 'आपके और आपके परिवार के बेहतर स्वास्थ्य के लिए उपयोगी सलाह और मार्गदर्शन।',
      exploreAllLabel: 'सभी स्वास्थ्य लेख देखें',
      readMoreLabel: 'और पढ़ें',
      articles: HEALTH_AWARENESS_CONTENT.articles,
    },
    modal: {
      clinicEyebrow: 'उपचार PLUS पॉलीक्लिनिक एंड डायग्नोस्टिक सेंटर',
      articleEyebrowPrefix: 'स्वास्थ्य जागरूकता',
      keyTakeawaysTitle: 'मुख्य बिंदु',
      articleDisclaimer:
        'यह स्वास्थ्य सारांश केवल सामान्य जागरूकता के लिए है और डॉक्टर के प्रत्यक्ष परामर्श का विकल्प नहीं है।',
      articleCta: 'स्वास्थ्य जांच का अनुरोध करें',
      closeLabel: 'बंद करें',
      doctorsEyebrow: 'चिकित्सा टीम · उपचार PLUS, म्हसरूल, नासिक',
      doctorsTitle: 'हमारे सलाहकार डॉक्टरों से मिलें',
      doctorsP1:
        'उपचार PLUS में म्हसरूल, नासिक में एक ही छत के नीचे जनरल मेडिसिन चिकित्सक, विशेषज्ञ सलाहकार और निदान विशेषज्ञ उपलब्ध हैं।',
      doctorsP2:
        'डॉक्टरों के दैनिक ओपीडी समय की पुष्टि हमारे रिसेप्शन से की जाती है। अपॉइंटमेंट अनुरोध भेजें और हमारी टीम आपको उचित समय आवंटित करेगी।',
      doctorsCta: 'विशेषज्ञ परामर्श का अनुरोध करें',
      privacyTitle: 'गोपनीयता नीति',
      privacyParagraphs: [
        'अपॉइंटमेंट फ़ॉर्म के माध्यम से दी गई जानकारी केवल म्हसरूल, नासिक में उपचार PLUS रिसेप्शन टीम द्वारा आपकी विज़िट तय करने के लिए उपयोग की जाती है।',
        'हम रोगी का संपर्क विवरण किसी तीसरे पक्ष के साथ साझा नहीं करते। कृपया सामान्य फ़ॉर्म में संवेदनशील मेडिकल रिपोर्ट न भेजें।',
      ],
      termsTitle: 'नियम और शर्तें',
      termsParagraphs: [
        'ऑनलाइन अपॉइंटमेंट सबमिशन एक अनुरोध है और रिसेप्शन डेस्क द्वारा पुष्टि किए जाने के बाद ही स्लॉट निश्चित माना जाता है।',
        'इस वेबसाइट की स्वास्थ्य सामग्री केवल शैक्षणिक मार्गदर्शन के लिए है और आपातकालीन देखभाल का विकल्प नहीं है।',
      ],
      disclaimerTitle: 'चिकित्सा अस्वीकरण',
      disclaimerParagraphs: [
        'इस वेबसाइट पर प्रकाशित सभी विवरण, तैयारी निर्देश, FAQ और लेख केवल सामान्य रोगी शिक्षा के लिए हैं।',
        'यह वेबसाइट चिकित्सा निदान या प्रिस्क्रिप्शन प्रदान नहीं करती। आपात स्थिति में कृपया तुरंत निकटतम अस्पताल से संपर्क करें।',
        'अपॉइंटमेंट फ़ॉर्म केवल रिसेप्शन टीम को अनुरोध भेजता है और तत्काल आपातकालीन परामर्श चैनल नहीं है।',
      ],
    },
  },
};
