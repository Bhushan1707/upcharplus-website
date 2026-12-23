import React from 'react';
import { CalendarPlus, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import {
  CONTACT_LOCALE_CONTENT,
  contactConfig,
  normalizeDialableNumber,
} from '../../config/contactConfig';
import { FOOTER_CLINIC_BY_LANG } from '../../config/navigationConfig';
import { useLanguage, type SiteLanguage } from '../../context/LanguageContext';
import { SERVICE_PAGES } from '../../seo/servicePages';
import { CONTACT_ROUTE_PATH, TEAM_ROUTE_PATH } from '../../utils/routing';
import { GoogleMap } from '../contact/GoogleMap';
import { Breadcrumbs } from '../seo/Breadcrumbs';
import { ServiceLinks } from '../seo/ServiceLinks';

interface LocationPageProps {
  onNavigate: (href: string, id: string) => void;
  onBookAppointment: () => void;
}

interface LocationCopy {
  home: string;
  current: string;
  h1: string;
  intro: string;
  book: string;
  directions: string;
  detailsHeading: string;
  hours: string;
  hoursPending: string;
  travelHeading: string;
  travel: string[];
  services: string;
  visitHeading: string;
  visit: string[];
  contact: string;
  doctors: string;
}

/* No landmarks, bus stops, parking or travel times are stated: none are confirmed yet. */
const COPY: Record<SiteLanguage, LocationCopy> = {
  en: {
    home: 'Home',
    current: 'Clinic in Mhasrul, Nashik',
    h1: 'Clinic in Mhasrul, Nashik',
    intro:
      'Upchar PLUS Polyclinic & Diagnostic Centre is on the ground floor of Shri Sai Krupa Residency, on Mhasrul-Peth Link Road. This is our only location.',
    book: 'Book an Appointment',
    directions: 'Get directions',
    detailsHeading: 'Address and contact details',
    hours: 'Working hours',
    hoursPending: 'To be announced. Please confirm before you travel.',
    travelHeading: 'Finding the clinic',
    travel: [
      'The clinic is in Mhasrul, in the northern part of Nashik city, on the link road that connects Mhasrul with Peth Road. Search for “Upchar PLUS” or “Shri Sai Krupa Residency, Mhasrul” in Google Maps, or use the directions button on this page.',
      'If you are coming from Panchavati, Adgaon, Dindori Road or Peth Road, the live route in Google Maps will show the quickest way for the traffic at that time. From Nashik Road, Indira Nagar or Gangapur Road, allow extra time to cross the city.',
    ],
    services: 'Services at this location',
    visitHeading: 'Before you visit',
    visit: [
      'Request an appointment first and wait for the reception team to confirm it. Some services are planned or subject to approval, so ask about the test or service you need.',
      'Bring your earlier prescriptions, reports and any referral note. The clinic has no emergency department; in an emergency, go to the nearest hospital.',
    ],
    contact: 'Contact the clinic',
    doctors: 'Meet the doctors',
  },
  mr: {
    home: 'मुख्यपृष्ठ',
    current: 'म्हसरूळ, नाशिक येथील क्लिनिक',
    h1: 'म्हसरूळ, नाशिक येथील क्लिनिक',
    intro:
      'उपचार PLUS पॉलिक्लिनिक अँड डायग्नोस्टिक सेंटर म्हसरूळ–पेठ लिंक रोडवरील श्री साई कृपा रेसिडेन्सीच्या तळमजल्यावर आहे. हे आमचे एकमेव केंद्र आहे.',
    book: 'अपॉइंटमेंट बुक करा',
    directions: 'दिशानिर्देश मिळवा',
    detailsHeading: 'पत्ता आणि संपर्क',
    hours: 'कामाची वेळ',
    hoursPending: 'लवकरच जाहीर केली जाईल. कृपया निघण्यापूर्वी खात्री करा.',
    travelHeading: 'क्लिनिकपर्यंत कसे पोहोचाल',
    travel: [
      'क्लिनिक नाशिक शहराच्या उत्तर भागातील म्हसरूळ येथे, म्हसरूळ आणि पेठ रोडला जोडणाऱ्या लिंक रोडवर आहे. Google Maps मध्ये “Upchar PLUS” शोधा किंवा या पानावरील दिशानिर्देश बटण वापरा.',
    ],
    services: 'या केंद्रातील सेवा',
    visitHeading: 'भेट देण्यापूर्वी',
    visit: [
      'आधी अपॉइंटमेंटची विनंती पाठवा आणि रिसेप्शन टीमकडून निश्चिती होण्याची वाट पहा. काही सेवा नियोजित किंवा मंजुरीच्या अधीन आहेत.',
      'जुनी प्रिस्क्रिप्शन, अहवाल आणि रेफरल नोट सोबत आणा. येथे आपत्कालीन विभाग नाही; आपत्कालीन स्थितीत जवळच्या रुग्णालयात जा.',
    ],
    contact: 'क्लिनिकशी संपर्क साधा',
    doctors: 'आमच्या डॉक्टरांना भेटा',
  },
  hi: {
    home: 'मुख्यपृष्ठ',
    current: 'म्हसरूल, नासिक में क्लिनिक',
    h1: 'म्हसरूल, नासिक में क्लिनिक',
    intro:
      'उपचार PLUS पॉलीक्लिनिक एंड डायग्नोस्टिक सेंटर म्हसरूल–पेठ लिंक रोड पर श्री साई कृपा रेजीडेंसी के भूतल पर है। यह हमारा एकमात्र केंद्र है।',
    book: 'अपॉइंटमेंट बुक करें',
    directions: 'दिशा-निर्देश पाएँ',
    detailsHeading: 'पता और संपर्क',
    hours: 'कार्य समय',
    hoursPending: 'शीघ्र घोषित किया जाएगा। कृपया निकलने से पहले पुष्टि करें।',
    travelHeading: 'क्लिनिक तक कैसे पहुँचें',
    travel: [
      'क्लिनिक नासिक शहर के उत्तरी भाग म्हसरूल में, म्हसरूल और पेठ रोड को जोड़ने वाली लिंक रोड पर है। Google Maps में “Upchar PLUS” खोजें या इस पेज का दिशा-निर्देश बटन इस्तेमाल करें।',
    ],
    services: 'इस केंद्र की सेवाएँ',
    visitHeading: 'आने से पहले',
    visit: [
      'पहले अपॉइंटमेंट का अनुरोध भेजें और रिसेप्शन टीम की पुष्टि का इंतज़ार करें। कुछ सेवाएँ नियोजित हैं या मंज़ूरी के अधीन हैं।',
      'पुराने प्रिस्क्रिप्शन, रिपोर्ट और रेफ़रल नोट साथ लाएँ। यहाँ आपातकालीन विभाग नहीं है; आपात स्थिति में नज़दीकी अस्पताल जाएँ।',
    ],
    contact: 'क्लिनिक से संपर्क करें',
    doctors: 'हमारे डॉक्टरों से मिलें',
  },
};

const headingClass = 'font-heading text-[22px] font-bold leading-tight text-[#09254A] sm:text-[25px]';
const bodyClass = 'text-[15.5px] leading-[1.7] text-[#405B69]';
const inlineLinkClass =
  'font-semibold text-[#007A3D] underline underline-offset-4 decoration-[#9FD9BC] hover:decoration-[#007A3D]';

export const LocationPage: React.FC<LocationPageProps> = ({ onNavigate, onBookAppointment }) => {
  const { language } = useLanguage();
  const copy = COPY[language];
  const phone = normalizeDialableNumber(contactConfig.phone);
  const hasHours = !/to be announced/i.test(contactConfig.workingHours);

  const link = (href: string, label: string) => (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(href, '');
      }}
      className={`text-[14.5px] ${inlineLinkClass}`}
    >
      {label}
    </a>
  );

  return (
    <div className={language === 'en' ? undefined : "font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]"}>
      <section
        aria-labelledby="location-heading"
        className="bg-gradient-to-br from-[#F4FBF8] via-[#EDF9F3] to-[#E2F4EC] pb-12 pt-7 sm:pt-9 lg:pb-14"
      >
        <div className="upchar-container">
          <Breadcrumbs
            onNavigate={onNavigate}
            items={[{ label: copy.home, href: '/' }, { label: copy.current }]}
          />
          <h1
            id="location-heading"
            className="mt-6 font-heading text-[clamp(2rem,3.6vw,3.2rem)] font-bold leading-[1.14] tracking-[-0.026em] text-[#09254A]"
          >
            {copy.h1}
          </h1>
          <p className="mt-4 max-w-[680px] text-[16px] leading-[1.65] text-[#33505F]">{copy.intro}</p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={contactConfig.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-green inline-flex items-center gap-2 px-6 py-3 text-[14px] font-semibold"
            >
              <Navigation className="h-4 w-4" aria-hidden="true" />
              <span>{copy.directions}</span>
            </a>
            <button
              type="button"
              onClick={onBookAppointment}
              className="btn-secondary-outline inline-flex cursor-pointer items-center gap-2 px-6 py-3 text-[14px] font-semibold"
            >
              <CalendarPlus className="h-4 w-4" aria-hidden="true" />
              <span>{copy.book}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="bg-white py-12 lg:py-16">
        <div className="upchar-container grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="space-y-11">
            <section aria-labelledby="location-details">
              <h2 id="location-details" className={headingClass}>{copy.detailsHeading}</h2>
              <address className="mt-5 space-y-4 not-italic">
                <p className={`flex items-start gap-3 ${bodyClass}`}>
                  <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#009747]" aria-hidden="true" />
                  <span>{FOOTER_CLINIC_BY_LANG[language].address}</span>
                </p>
                {phone && (
                  <p className={`flex items-start gap-3 ${bodyClass}`}>
                    <Phone className="mt-1 h-4 w-4 shrink-0 text-[#009747]" aria-hidden="true" />
                    <a href={`tel:${phone}`} className={inlineLinkClass}>{contactConfig.phone}</a>
                  </p>
                )}
                {contactConfig.email && (
                  <p className={`flex items-start gap-3 ${bodyClass}`}>
                    <Mail className="mt-1 h-4 w-4 shrink-0 text-[#009747]" aria-hidden="true" />
                    <a href={`mailto:${contactConfig.email}`} className={inlineLinkClass}>{contactConfig.email}</a>
                  </p>
                )}
                <p className={`flex items-start gap-3 ${bodyClass}`}>
                  <Clock className="mt-1 h-4 w-4 shrink-0 text-[#009747]" aria-hidden="true" />
                  <span>
                    {copy.hours}: {hasHours ? contactConfig.workingHours : copy.hoursPending}
                  </span>
                </p>
              </address>
            </section>

            <section aria-labelledby="location-travel">
              <h2 id="location-travel" className={headingClass}>{copy.travelHeading}</h2>
              <div className={`mt-4 space-y-3.5 ${bodyClass}`}>
                {copy.travel.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
            </section>

            <section aria-labelledby="location-visit">
              <h2 id="location-visit" className={headingClass}>{copy.visitHeading}</h2>
              <div className={`mt-4 space-y-3.5 ${bodyClass}`}>
                {copy.visit.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              <p className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
                {link(CONTACT_ROUTE_PATH, copy.contact)}
                {link(TEAM_ROUTE_PATH, copy.doctors)}
              </p>
            </section>
          </div>

          <div className="space-y-11">
            <GoogleMap language={language} content={CONTACT_LOCALE_CONTENT[language].centre} />
            <ServiceLinks
              heading={copy.services}
              slugs={SERVICE_PAGES.map((page) => page.slug)}
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
