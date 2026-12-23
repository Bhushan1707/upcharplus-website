import React from 'react';
import { CalendarPlus, Check, Info, MapPin } from 'lucide-react';
import { UPCHAR_SHORT_ADDRESS, WHATSAPP_LABELS, WHATSAPP_SERVICE_MESSAGES } from '../../config/contactConfig';
import { getPatientInfoContent } from '../../config/patientInformationData';
import { SERVICES_CONTENT_BY_LANG } from '../../config/servicesContent';
import { getTeamMemberBySlug } from '../../config/teamData';
import { getLocalizedTeamMember } from '../../config/teamTranslations';
import { useLanguage, type SiteLanguage } from '../../context/LanguageContext';
import { SERVICE_LANDING_COPY } from '../../seo/serviceLandingContent';
import { getServicePage } from '../../seo/servicePages';
import {
  CONTACT_ROUTE_PATH,
  LOCATION_ROUTE_PATH,
  PATIENT_INFO_ROUTE_PATH,
  getTeamMemberPath,
} from '../../utils/routing';
import { ClinicImage } from '../MedicalVisuals';
import { WhatsAppButton } from '../WhatsAppButton';
import { Breadcrumbs } from '../seo/Breadcrumbs';
import { ServiceLinks } from '../seo/ServiceLinks';

interface ServiceDetailPageProps {
  slug: string;
  onNavigate: (href: string, id: string) => void;
  onBookAppointment: (serviceValue: string) => void;
}

const LABELS: Record<SiteLanguage, Record<
  | 'home' | 'services' | 'book' | 'contact' | 'included' | 'preparation' | 'preparationMore'
  | 'doctor' | 'viewProfile' | 'faqs' | 'related' | 'visit' | 'directions' | 'availability' | 'bookNote',
  string
>> = {
  en: {
    home: 'Home',
    services: 'Services',
    book: 'Book an Appointment',
    contact: 'Contact Us',
    included: 'What is included',
    preparation: 'Preparing for your visit',
    preparationMore: 'Read the patient visit guide',
    doctor: 'Doctor at Upchar PLUS',
    viewProfile: 'View profile',
    faqs: 'Frequently asked questions',
    related: 'Related services',
    visit: 'Visit Upchar PLUS in Mhasrul, Nashik',
    directions: 'Address and directions',
    availability: 'Please confirm current availability with the clinic before you visit.',
    bookNote:
      'Send an appointment request and the reception team will contact you. A request is not a confirmed booking.',
  },
  mr: {
    home: 'मुख्यपृष्ठ',
    services: 'सेवा',
    book: 'अपॉइंटमेंट बुक करा',
    contact: 'संपर्क साधा',
    included: 'यामध्ये काय समाविष्ट आहे',
    preparation: 'भेटीची तयारी',
    preparationMore: 'रुग्ण भेट मार्गदर्शिका वाचा',
    doctor: 'उपचार PLUS मधील डॉक्टर',
    viewProfile: 'प्रोफाइल पहा',
    faqs: 'वारंवार विचारले जाणारे प्रश्न',
    related: 'संबंधित सेवा',
    visit: 'म्हसरूळ, नाशिक येथील उपचार PLUS ला भेट द्या',
    directions: 'पत्ता आणि दिशानिर्देश',
    availability: 'कृपया भेट देण्यापूर्वी सेवेची सध्याची उपलब्धता क्लिनिककडून निश्चित करा.',
    bookNote:
      'अपॉइंटमेंटची विनंती पाठवा, आमची रिसेप्शन टीम तुमच्याशी संपर्क साधेल. विनंती म्हणजे निश्चित बुकिंग नाही.',
  },
  hi: {
    home: 'मुख्यपृष्ठ',
    services: 'सेवाएँ',
    book: 'अपॉइंटमेंट बुक करें',
    contact: 'संपर्क करें',
    included: 'इसमें क्या शामिल है',
    preparation: 'अपनी विज़िट की तैयारी',
    preparationMore: 'रोगी विज़िट गाइड पढ़ें',
    doctor: 'उपचार PLUS में डॉक्टर',
    viewProfile: 'प्रोफ़ाइल देखें',
    faqs: 'अक्सर पूछे जाने वाले प्रश्न',
    related: 'संबंधित सेवाएँ',
    visit: 'म्हसरूल, नासिक में उपचार PLUS आएँ',
    directions: 'पता और दिशा-निर्देश',
    availability: 'कृपया आने से पहले क्लिनिक से सेवा की वर्तमान उपलब्धता की पुष्टि करें।',
    bookNote:
      'अपॉइंटमेंट का अनुरोध भेजें, हमारी रिसेप्शन टीम आपसे संपर्क करेगी। अनुरोध का अर्थ पक्की बुकिंग नहीं है।',
  },
};

/** Preparation guide shown on the page, by id in patientInformationData. */
const PREPARATION_GUIDE: Record<string, string> = {
  'diabetes-care': 'blood-tests',
  'pathology-lab': 'blood-tests',
  ultrasonography: 'ultrasonography',
  'x-ray': 'digital-x-ray',
  ecg: 'ecg',
  '2d-echocardiography': 'echocardiography',
  'pulmonary-function-test': 'pft',
};

/** Doctors are listed by their recorded specialty, not as the person performing a test. */
const RELEVANT_DOCTOR: Record<string, string> = {
  'general-medicine': 'vinit-malgave',
  'diabetes-care': 'vinit-malgave',
  hypertension: 'vinit-malgave',
  ecg: 'vinit-malgave',
  '2d-echocardiography': 'vinit-malgave',
  'pulmonary-function-test': 'vinit-malgave',
  'pathology-lab': 'vinit-malgave',
  ultrasonography: 'sapana-malgave',
  'x-ray': 'sapana-malgave',
};

/** Condition pages draw their list from the physician's published areas of expertise. */
const EXPERTISE_CATEGORY: Record<string, string> = {
  'diabetes-care': 'diabetes-metabolic',
  hypertension: 'hypertension-cardio',
};

const headingClass = 'font-heading text-[22px] font-bold leading-tight text-[#09254A] sm:text-[25px]';
const bodyClass = 'text-[15.5px] leading-[1.7] text-[#405B69]';
const linkClass =
  'text-[14.5px] font-semibold text-[#007A3D] underline underline-offset-4 decoration-[#9FD9BC] hover:decoration-[#007A3D]';

export const ServiceDetailPage: React.FC<ServiceDetailPageProps> = ({ slug, onNavigate, onBookAppointment }) => {
  const { language } = useLanguage();
  const page = getServicePage(slug);
  const services = SERVICES_CONTENT_BY_LANG[language].services;
  const service = services.find((item) => item.id === page?.serviceId);
  if (!page || !service) return null;

  const labels = LABELS[language];
  // The long-form copy is English only. Marathi and Hindi use the translated service content.
  const copy = language === 'en' ? SERVICE_LANDING_COPY[slug] : null;

  const doctorRecord = getTeamMemberBySlug(RELEVANT_DOCTOR[slug] ?? '');
  const doctor = doctorRecord ? getLocalizedTeamMember(doctorRecord, language) : null;
  const expertise = doctor?.publishedContent?.expertiseCategories.find(
    (category) => category.id === EXPERTISE_CATEGORY[slug]
  );
  const included = expertise?.conditions ?? service.additionalDetails;
  const preparation = getPatientInfoContent(language).investigationsSection.items.find(
    (item) => item.id === PREPARATION_GUIDE[slug]
  );

  const link = (href: string, label: string) => (
    <a
      href={href}
      onClick={(event) => {
        event.preventDefault();
        onNavigate(href, '');
      }}
      className={linkClass}
    >
      {label}
    </a>
  );

  return (
    <div
      data-service-page={slug}
      className={language === 'en' ? undefined : "font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]"}
    >
      <section
        aria-labelledby="service-page-heading"
        className="bg-gradient-to-br from-[#F4FBF8] via-[#EDF9F3] to-[#E2F4EC] pb-12 pt-7 sm:pt-9 lg:pb-14"
      >
        <div className="upchar-container">
          <Breadcrumbs
            onNavigate={onNavigate}
            items={[
              { label: labels.home, href: '/' },
              { label: labels.services, href: '/services' },
              { label: page.names[language] },
            ]}
          />
          <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
            <div>
              <h1
                id="service-page-heading"
                className="font-heading text-[clamp(2rem,3.4vw,3rem)] font-bold leading-[1.14] tracking-[-0.026em] text-[#09254A]"
              >
                {language === 'en' ? page.h1 : page.names[language]}
              </h1>
              <p className="mt-4 text-[16px] leading-[1.65] text-[#33505F]">
                {EXPERTISE_CATEGORY[slug] && language === 'en' ? page.description : service.detailedDescription}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBookAppointment(service.serviceValue)}
                  className="btn-primary-green inline-flex cursor-pointer items-center gap-2 px-6 py-3 text-[14px] font-semibold"
                >
                  <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                  <span>{labels.book}</span>
                </button>
                <a
                  href={CONTACT_ROUTE_PATH}
                  onClick={(event) => {
                    event.preventDefault();
                    onNavigate(CONTACT_ROUTE_PATH, 'contact');
                  }}
                  className="btn-secondary-outline inline-flex items-center px-6 py-3 text-[14px] font-semibold"
                >
                  {labels.contact}
                </a>
                <WhatsAppButton
                  variant="outline"
                  message={WHATSAPP_SERVICE_MESSAGES[slug]}
                  label={WHATSAPP_LABELS[language].enquire}
                />
              </div>
            </div>
            <div className="aspect-[16/9] overflow-hidden rounded-[28px] border-[3px] border-white/95 bg-[#E3F4EC] shadow-[0_22px_50px_rgba(9,37,74,0.11)]">
              <ClinicImage
                src={service.image}
                alt={service.imageAlt}
                objectPosition={service.imagePosition || 'center center'}
                className="h-full w-full object-cover"
                eager
              />
            </div>
          </div>
        </div>
      </section>

      <div className="bg-white py-12 lg:py-16">
        <div className="upchar-container grid grid-cols-1 gap-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-14">
          <div className="space-y-11">
            <p className="flex items-start gap-2.5 rounded-2xl border border-[#CFE6DB] bg-[#F3FBF7] px-4 py-3.5 text-[14px] leading-[1.6] text-[#33505F]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#00756A]" aria-hidden="true" />
              <span>
                {service.regulatoryNote ? `${service.regulatoryNote} ` : ''}
                {labels.availability}
              </span>
            </p>

            {copy && (
              <section aria-labelledby="service-about">
                <h2 id="service-about" className={headingClass}>{copy.about.heading}</h2>
                <div className={`mt-4 space-y-3.5 ${bodyClass}`}>
                  {copy.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            )}

            <section aria-labelledby="service-included">
              <h2 id="service-included" className={headingClass}>{expertise?.title ?? labels.included}</h2>
              <ul className="mt-5 grid grid-cols-1 gap-x-8 gap-y-3 sm:grid-cols-2">
                {included.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[15px] leading-[1.5] text-[#28455A]">
                    <Check className="mt-1 h-4 w-4 shrink-0 text-[#009747]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {copy && (
              <section aria-labelledby="service-referral">
                <h2 id="service-referral" className={headingClass}>{copy.referral.heading}</h2>
                <p className={`mt-4 ${bodyClass}`}>{copy.referral.intro}</p>
                <ul className={`mt-3 list-disc space-y-2 pl-5 marker:text-[#009747] ${bodyClass}`}>
                  {copy.referral.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            )}

            {preparation && (
              <section aria-labelledby="service-preparation">
                <h2 id="service-preparation" className={headingClass}>{labels.preparation}</h2>
                <ul className={`mt-4 list-disc space-y-2 pl-5 marker:text-[#009747] ${bodyClass}`}>
                  {preparation.instructions.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <p className={`mt-3.5 ${bodyClass}`}>{preparation.importantNote}</p>
                <p className="mt-3.5">{link(PATIENT_INFO_ROUTE_PATH, labels.preparationMore)}</p>
              </section>
            )}

            {copy && (
              <section aria-labelledby="service-coordination">
                <h2 id="service-coordination" className={headingClass}>{copy.coordination.heading}</h2>
                <div className={`mt-4 space-y-3.5 ${bodyClass}`}>
                  {copy.coordination.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                </div>
              </section>
            )}

            {copy && (
              <section aria-labelledby="service-faqs">
                <h2 id="service-faqs" className={headingClass}>{labels.faqs}</h2>
                <dl className="mt-4 divide-y divide-[#E1EEE8]">
                  {copy.faqs.map((faq) => (
                    <div key={faq.question} className="py-4">
                      <dt className="text-[16px] font-bold leading-[1.45] text-[#09254A]">{faq.question}</dt>
                      <dd className={`mt-1.5 ${bodyClass}`}>{faq.answer}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <ServiceLinks heading={labels.related} slugs={page.relatedSlugs} onNavigate={onNavigate} />
          </div>

          <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {doctor && (
              <section
                aria-labelledby="service-doctor"
                className="rounded-[24px] border border-[#DCEEE5] bg-[#F7FCFA] p-6"
              >
                <h2 id="service-doctor" className="text-[14px] font-semibold text-[#00756A]">{labels.doctor}</h2>
                <div className="mt-3 flex items-center gap-4">
                  {doctor.profileImage && (
                    <img
                      src={doctor.profileImage}
                      alt={`${doctor.displayName}, ${doctor.designation}`}
                      width={72}
                      height={72}
                      loading="lazy"
                      className="h-[72px] w-[72px] shrink-0 rounded-2xl object-cover object-top"
                    />
                  )}
                  <div>
                    <p className="text-[16.5px] font-bold leading-snug text-[#09254A]">{doctor.displayName}</p>
                    <p className="mt-0.5 text-[13.5px] leading-snug text-[#405B69]">{doctor.qualification}</p>
                  </div>
                </div>
                <p className="mt-3 text-[14px] leading-[1.55] text-[#405B69]">{doctor.designation}</p>
                <p className="mt-3">{link(getTeamMemberPath(doctor.slug), labels.viewProfile)}</p>
              </section>
            )}

            <section
              aria-labelledby="service-visit"
              className="rounded-[24px] border border-[#DCEEE5] bg-[#F7FCFA] p-6"
            >
              <h2 id="service-visit" className="font-heading text-[18px] font-bold leading-snug text-[#09254A]">
                {labels.visit}
              </h2>
              <p className="mt-3 flex items-start gap-2 text-[14px] leading-[1.6] text-[#405B69]">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#009747]" aria-hidden="true" />
                <span>{UPCHAR_SHORT_ADDRESS}</span>
              </p>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#405B69]">{labels.bookNote}</p>
              <p className="mt-3">{link(LOCATION_ROUTE_PATH, labels.directions)}</p>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
};
