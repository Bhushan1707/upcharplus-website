import React, { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SERVICES_CONTENT_BY_LANG } from '../../config/servicesContent';
import { useLanguage } from '../../context/LanguageContext';
import { scrollToSection } from '../../utils/smoothScroll';
import { ServicesHero } from './ServicesHero';
import { ServicesGlanceStrip } from './ServicesGlanceStrip';
import { ServicesGrid } from './ServicesGrid';
import { GeneralMedicineCare } from './GeneralMedicineCare';
import { WhyChooseServices } from './WhyChooseServices';
import { ServicesHealthPackages } from './ServicesHealthPackages';
import { CareJourney } from './CareJourney';
import { ServicesCTA } from './ServicesCTA';
import { ServiceDetailModal, type ServicesModalItem } from './ServiceDetailModal';

interface ServicesPageProps {
  initialServiceId?: string | null;
  onNavigateHome: () => void;
  onContactUs: () => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({
  initialServiceId = null,
  onNavigateHome,
  onContactUs,
}) => {
  const { language, setLanguage } = useLanguage();
  const [activeServiceId, setActiveServiceId] = useState<string | null>(initialServiceId);
  const [modalItem, setModalItem] = useState<ServicesModalItem>(null);
  const content = SERVICES_CONTENT_BY_LANG[language];

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 120);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }
    return () => window.clearTimeout(timer);
  }, [language]);

  // If user landed directly on a service/diagnostic sub-route, focus that service card and open its details
  useEffect(() => {
    if (!initialServiceId) return;
    const matched = content.services.find((s) => s.id === initialServiceId);
    if (!matched) return;
    setActiveServiceId(matched.id);
    const timer = window.setTimeout(() => {
      scrollToSection(`#service-${matched.id}`);
      setModalItem({ kind: 'service', item: matched });
    }, 180);
    return () => window.clearTimeout(timer);
    // Only respond to initial route sub-path changes
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialServiceId]);

  const handleSelectShortcut = useCallback((serviceId: string) => {
    setActiveServiceId(serviceId);
    scrollToSection(`#service-${serviceId}`);
  }, []);

  const isDevanagari = language === 'mr' || language === 'hi';

  return (
    <div
      data-services-page
      data-services-lang={language}
      className={
        isDevanagari
          ? "font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]"
          : undefined
      }
    >
      {/* Section 02: Medical & Diagnostic Services Hero */}
      <ServicesHero
        content={content.hero}
        language={language}
        onChangeLanguage={setLanguage}
        onNavigateHome={onNavigateHome}
        onContactUs={onContactUs}
      />

      {/* Section 03: Floating Glass Service Navigation Strip */}
      <ServicesGlanceStrip
        label={content.glance}
        services={content.services}
        activeServiceId={activeServiceId}
        onSelectShortcut={handleSelectShortcut}
      />

      {/* Section 04: Nine Medical & Diagnostic Service Cards (3x3 Grid) */}
      <ServicesGrid
        heading={content.grid}
        services={content.services}
        highlightedServiceId={activeServiceId}
        onViewDetails={(service) => {
          setActiveServiceId(service.id);
          setModalItem({ kind: 'service', item: service });
        }}
      />

      {/* Section 05: General Medicine & Ongoing Care (All 11 Official Areas) */}
      <GeneralMedicineCare content={content.ongoingCare} />

      {/* Section 06: Why Choose Upchar PLUS for Services? (6 Official Features) */}
      <WhyChooseServices content={content.whyChoose} />

      {/* Section 07: Health Check-up Packages (6 Official Packages) */}
      <ServicesHealthPackages
        content={content.packages}
        onViewPackage={(pkg) => setModalItem({ kind: 'package', item: pkg })}
      />

      {/* Section 08: Your Care Journey with Us (4 Connected Steps) */}
      <CareJourney content={content.journey} />

      {/* Section 09: Appointment CTA Banner */}
      <ServicesCTA
        content={content.cta}
        onContactUs={onContactUs}
      />

      {/* Accessible Detail Modal for Services & Health Packages */}
      <ServiceDetailModal
        modal={modalItem}
        labels={content.modal}
        onClose={() => setModalItem(null)}
      />
    </div>
  );
};
