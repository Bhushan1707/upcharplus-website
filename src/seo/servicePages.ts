import type { SiteLanguage } from '../context/LanguageContext';

/**
 * Registry of the individual service landing pages.
 * Kept small on purpose: routing and metadata load it on every page, while the
 * long-form copy in serviceLandingContent.ts only loads with a service page.
 *
 * One primary search intent maps to one page. See SEO_KEYWORD_MAPPING.md.
 */
export interface ServicePageDefinition {
  slug: string;
  /** Matching card id in SERVICES_CONTENT_BY_LANG. */
  serviceId: string;
  names: Record<SiteLanguage, string>;
  h1: string;
  title: string;
  description: string;
  /** Only services the project content marks as available are described with Service JSON-LD. */
  isAvailable: boolean;
  relatedSlugs: string[];
}

export const SERVICE_PAGES: ServicePageDefinition[] = [
  {
    slug: 'general-medicine',
    serviceId: 'general-medicine',
    names: { en: 'General Medicine', mr: 'जनरल मेडिसिन', hi: 'जनरल मेडिसिन' },
    h1: 'General Physician & Medicine Clinic in Mhasrul, Nashik',
    title: 'General Physician in Nashik | Upchar PLUS, Mhasrul',
    description:
      'Consult an MD Medicine physician at Upchar PLUS in Mhasrul, Nashik for fever, infections, diabetes, blood pressure, thyroid and other adult health concerns.',
    isAvailable: true,
    relatedSlugs: ['diabetes-care', 'hypertension', 'pathology-lab', 'ecg'],
  },
  {
    slug: 'diabetes-care',
    serviceId: 'general-medicine',
    names: { en: 'Diabetes Care', mr: 'मधुमेह काळजी', hi: 'मधुमेह देखभाल' },
    h1: 'Diabetes Care & Physician Consultation in Nashik',
    title: 'Diabetes Doctor in Nashik | Diabetes Care, Upchar PLUS',
    description:
      'Diabetes consultation in Mhasrul, Nashik with an MD Medicine physician: evaluation, blood sugar and HbA1c review, individual treatment planning and follow-up.',
    isAvailable: true,
    relatedSlugs: ['general-medicine', 'pathology-lab', 'hypertension'],
  },
  {
    slug: 'hypertension',
    serviceId: 'general-medicine',
    names: { en: 'Hypertension Care', mr: 'उच्च रक्तदाब काळजी', hi: 'उच्च रक्तचाप देखभाल' },
    h1: 'Hypertension & Blood Pressure Care in Nashik',
    title: 'High Blood Pressure Doctor in Nashik | Upchar PLUS',
    description:
      'Blood pressure consultation in Mhasrul, Nashik: physician evaluation of hypertension, cardiovascular risk review, treatment planning and regular follow-up.',
    isAvailable: true,
    relatedSlugs: ['general-medicine', 'ecg', '2d-echocardiography', 'diabetes-care'],
  },
  {
    slug: 'ultrasonography',
    serviceId: 'ultrasonography',
    names: { en: 'Ultrasonography (USG)', mr: 'अल्ट्रासोनोग्राफी (USG)', hi: 'अल्ट्रासोनोग्राफी (USG)' },
    h1: 'Sonography (USG) Centre in Mhasrul, Nashik',
    title: 'Sonography Centre in Nashik | USG at Upchar PLUS',
    description:
      'Learn about abdominal, pelvic, KUB, thyroid and other ultrasound (USG) examinations at Upchar PLUS, Mhasrul, Nashik. Confirm current availability before visiting.',
    isAvailable: false,
    relatedSlugs: ['x-ray', 'pathology-lab', 'general-medicine'],
  },
  {
    slug: 'x-ray',
    serviceId: 'digital-xray',
    names: { en: 'X-ray', mr: 'एक्स-रे', hi: 'एक्स-रे' },
    h1: 'X-ray Centre in Mhasrul, Nashik',
    title: 'X-ray Centre in Nashik | Upchar PLUS, Mhasrul',
    description:
      'Chest, bone, joint, spine and limb X-ray information at Upchar PLUS, Mhasrul, Nashik, including what to bring. Confirm current availability before visiting.',
    isAvailable: false,
    relatedSlugs: ['ultrasonography', 'general-medicine', 'pulmonary-function-test'],
  },
  {
    slug: 'pathology-lab',
    serviceId: 'laboratory-services',
    names: { en: 'Pathology & Laboratory', mr: 'पॅथॉलॉजी व प्रयोगशाळा', hi: 'पैथोलॉजी व प्रयोगशाला' },
    h1: 'Pathology Lab & Blood Tests in Mhasrul, Nashik',
    title: 'Pathology Lab in Nashik | Blood Tests, Upchar PLUS',
    description:
      'Blood and urine investigations at Upchar PLUS, Mhasrul, Nashik: CBC, blood sugar, HbA1c, thyroid, kidney, liver and lipid tests, with preparation guidance.',
    isAvailable: true,
    relatedSlugs: ['general-medicine', 'diabetes-care', 'ultrasonography'],
  },
  {
    slug: 'ecg',
    serviceId: 'ecg',
    names: { en: 'ECG', mr: 'ईसीजी', hi: 'ईसीजी' },
    h1: 'ECG Test in Mhasrul, Nashik',
    title: 'ECG Test in Nashik | Upchar PLUS, Mhasrul',
    description:
      'ECG (electrocardiography) at Upchar PLUS, Mhasrul, Nashik: a non-invasive recording of heart rhythm and electrical activity, reviewed with your physician.',
    isAvailable: true,
    relatedSlugs: ['2d-echocardiography', 'hypertension', 'general-medicine'],
  },
  {
    slug: '2d-echocardiography',
    serviceId: '2d-echo',
    names: { en: '2D Echocardiography', mr: '2D इकोकार्डियोग्राफी', hi: '2D इकोकार्डियोग्राफी' },
    h1: '2D Echocardiography in Mhasrul, Nashik',
    title: '2D Echo in Nashik | Echocardiography, Upchar PLUS',
    description:
      'What a 2D Echo shows about heart chambers, valves and pumping function, and how it is arranged at Upchar PLUS, Mhasrul, Nashik. Confirm availability first.',
    isAvailable: false,
    relatedSlugs: ['ecg', 'hypertension', 'general-medicine'],
  },
  {
    slug: 'pulmonary-function-test',
    serviceId: 'pft',
    names: { en: 'Pulmonary Function Test (PFT)', mr: 'फुफ्फुस कार्य चाचणी (PFT)', hi: 'फेफड़ों की कार्य जाँच (PFT)' },
    h1: 'Pulmonary Function Test (PFT) in Mhasrul, Nashik',
    title: 'PFT Test in Nashik | Lung Function, Upchar PLUS',
    description:
      'Spirometry-based pulmonary function testing at Upchar PLUS, Mhasrul, Nashik to support evaluation and monitoring of asthma, COPD, cough and breathlessness.',
    isAvailable: true,
    relatedSlugs: ['general-medicine', 'x-ray', 'ecg'],
  },
  {
    slug: 'pharmacy',
    serviceId: 'pharmacy',
    names: { en: 'Pharmacy', mr: 'फार्मसी', hi: 'फार्मेसी' },
    h1: 'Pharmacy at Upchar PLUS, Mhasrul, Nashik',
    title: 'Pharmacy in Mhasrul, Nashik | Upchar PLUS',
    description:
      'About the planned on-site pharmacy at Upchar PLUS Polyclinic in Mhasrul, Nashik, for prescribed medicines and selected healthcare products.',
    isAvailable: false,
    relatedSlugs: ['general-medicine', 'daycare', 'diabetes-care'],
  },
  {
    slug: 'daycare',
    serviceId: 'day-care',
    names: { en: 'Day-care Facilities', mr: 'डे-केअर सुविधा', hi: 'डे-केयर सुविधाएँ' },
    h1: 'Medical Day-care Facility in Mhasrul, Nashik',
    title: 'Medical Day-care in Mhasrul, Nashik | Upchar PLUS',
    description:
      'About the planned medical day-care facility at Upchar PLUS, Mhasrul, Nashik, for short observation and physician-advised treatment without admission.',
    isAvailable: false,
    relatedSlugs: ['general-medicine', 'pathology-lab', 'pharmacy'],
  },
];

export function getServicePage(slug: string | null | undefined): ServicePageDefinition | null {
  return SERVICE_PAGES.find((page) => page.slug === slug) ?? null;
}

export function getServicePagePath(slug: string): string {
  return `/services/${slug}`;
}
