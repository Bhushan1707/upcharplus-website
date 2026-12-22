import React, { useCallback, useState } from 'react';
import { getContactContentByLang } from '../../config/contactConfig';
import { useLanguage } from '../../context/LanguageContext';
import { scrollToSection } from '../../utils/smoothScroll';
import { RevealOnScroll } from '../motion/MotionPrimitives';
import { ContactHero } from './ContactHero';
import { QuickContactCards } from './QuickContactCards';
import { EnquiryForm } from './EnquiryForm';
import { CentreDetails } from './CentreDetails';
import { ContactBenefits } from './ContactBenefits';
import { AppointmentCTA } from './AppointmentCTA';

interface ContactPageProps {
  onNavigateHome: () => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigateHome,
}) => {
  const { language, setLanguage } = useLanguage();
  const [availabilityNotice, setAvailabilityNotice] = useState<string | null>(null);
  const content = getContactContentByLang(language);

  const handleScrollToEnquiry = useCallback((showPhoneNote = false) => {
    if (showPhoneNote) {
      setAvailabilityNotice(
        'Our official reception phone and WhatsApp numbers will be announced soon. Please send your enquiry below or email care@upcharplus.com and our team will assist you.'
      );
    }
    scrollToSection('#contact-enquiry-form');
  }, []);

  const handleScrollToLocation = useCallback(() => {
    scrollToSection('#centre-location');
  }, []);

  const isDevanagari = language === 'mr' || language === 'hi';

  return (
    <div
      lang={language}
      className={isDevanagari ? "font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]" : ''}
    >
      <ContactHero
        content={content}
        language={language}
        onChangeLanguage={setLanguage}
        onNavigateHome={onNavigateHome}
        onCallUsFallback={() => handleScrollToEnquiry(true)}
      />

      <QuickContactCards
        content={content.quickCards}
        onScrollToEnquiry={() => handleScrollToEnquiry(true)}
        onScrollToLocation={handleScrollToLocation}
      />

      {/* Main Split Container: Left 52% Enquiry Form | Right 48% Centre Details + Google Map */}
      <section
        aria-label="Enquiry Form and Centre Location"
        className="relative py-6 sm:py-8 lg:py-10 bg-gradient-to-b from-[#F4FBF8] via-[#EDF9F3] to-[#FFFFFF]"
      >
        <div className="upchar-container">
          <RevealOnScroll y={22}>
            <div className="relative rounded-[28px] bg-white/94 backdrop-blur-md border border-[#E1EEE8] shadow-[0_24px_64px_rgba(16,43,80,0.075),0_0_0_6px_rgba(221,245,234,0.55)] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,52%)_minmax(0,48%)]">
                {/* Left Column: Enquiry Form */}
                <div className="p-6 sm:p-8 lg:p-10 xl:p-12 lg:border-r lg:border-[#E1EEE8]">
                  <EnquiryForm
                    content={content.form}
                    availabilityNotice={availabilityNotice}
                  />
                </div>

                {/* Right Column: Our Centre + Google Maps Directly Underneath */}
                <div className="p-6 sm:p-8 lg:p-10 xl:p-12 border-t border-[#E1EEE8] lg:border-t-0 bg-gradient-to-br from-white via-[#FBFDFC] to-[#F3FBF7]">
                  <CentreDetails language={language} content={content.centre} />
                </div>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      <ContactBenefits content={content.benefits} />

      <AppointmentCTA
        content={content.finalCta}
        onCallReceptionFallback={() => handleScrollToEnquiry(true)}
      />
    </div>
  );
};
