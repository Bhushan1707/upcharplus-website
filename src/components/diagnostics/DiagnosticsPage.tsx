import React, { useCallback, useEffect, useState } from 'react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  DIAGNOSTICS_CONTENT_BY_LANG,
  type DiagnosticService,
} from '../../config/diagnosticsData';
import { useLanguage } from '../../context/LanguageContext';
import { ServiceLinks } from '../seo/ServiceLinks';
import { scrollToSection } from '../../utils/smoothScroll';
import { DiagnosticsHero } from './DiagnosticsHero';
import { DiagnosticsGlanceStrip } from './DiagnosticsGlanceStrip';
import { UltrasonographySection } from './UltrasonographySection';
import { LaboratorySection } from './LaboratorySection';
import { DigitalXraySection } from './DigitalXraySection';
import { CardiacDiagnosticsSection } from './CardiacDiagnosticsSection';
import { PftSection } from './PftSection';
import { PatientPreparationSection } from './PatientPreparationSection';
import { DiagnosticsCTA } from './DiagnosticsCTA';

interface DiagnosticsPageProps {
  initialSectionAnchor?: string | null;
  onNavigateHome: () => void;
  onContactUs: () => void;
  onNavigate: (href: string, id: string) => void;
}

const TEST_PAGES_HEADING = {
  en: 'Read more about each test',
  mr: 'प्रत्येक चाचणीबद्दल अधिक माहिती',
  hi: 'प्रत्येक जाँच के बारे में और जानें',
};

const DIAGNOSTIC_SERVICE_SLUGS = [
  'ultrasonography',
  'pathology-lab',
  'x-ray',
  'ecg',
  '2d-echocardiography',
  'pulmonary-function-test',
];

const SECTION_IDS: DiagnosticService['id'][] = [
  'ultrasonography',
  'laboratory',
  'x-ray',
  'ecg',
  'echocardiography',
  'pft',
];

export const DiagnosticsPage: React.FC<DiagnosticsPageProps> = ({
  initialSectionAnchor = null,
  onNavigateHome,
  onContactUs,
  onNavigate,
}) => {
  const { language } = useLanguage();
  const [activeServiceId, setActiveServiceId] = useState<string | null>(
    initialSectionAnchor || 'ultrasonography'
  );

  const content = DIAGNOSTICS_CONTENT_BY_LANG[language];

  const usgService = content.services[0];
  const xrayService = content.services[2];
  const ecgService = content.services[3];
  const echoService = content.services[4];
  const pftService = content.services[5];

  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh();
    const timer = window.setTimeout(refresh, 130);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(refresh);
    }
    return () => window.clearTimeout(timer);
  }, [language]);

  // Support direct links such as /diagnostics#pft
  useEffect(() => {
    const hashAnchor =
      typeof window !== 'undefined' ? window.location.hash.replace(/^#/, '') : '';
    const anchor = initialSectionAnchor || hashAnchor;
    const targetId = anchor === 'digital-x-ray' ? 'x-ray' : anchor;
    if (!targetId) return;

    if ((SECTION_IDS as string[]).includes(targetId)) {
      setActiveServiceId(targetId);
    }

    const timer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      scrollToSection(`#${targetId}`);
    }, 180);

    return () => window.clearTimeout(timer);
  }, [initialSectionAnchor]);

  // Subtle scroll-spy updating the active shortcut in Diagnostics at a Glance
  useEffect(() => {
    let rafId = 0;

    const updateActive = () => {
      rafId = 0;
      const threshold = Math.max(140, window.innerHeight * 0.36);
      let current: string = 'ultrasonography';

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= threshold) {
          current = id;
        }
      }
      setActiveServiceId(current);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActive);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  const handleSelectShortcut = useCallback((serviceId: DiagnosticService['id']) => {
    setActiveServiceId(serviceId);
    scrollToSection(`#${serviceId}`);
  }, []);

  const isDevanagari = language === 'mr' || language === 'hi';

  return (
    <div
      data-diagnostics-page
      data-diagnostics-lang={language}
      className={
        isDevanagari
          ? "font-['Noto_Sans_Devanagari','Plus_Jakarta_Sans',sans-serif]"
          : undefined
      }
    >
      {/* Section 02: Diagnostic Centre Hero Banner */}
      <DiagnosticsHero
        content={content.hero}
        onNavigateHome={onNavigateHome}
        onExploreDiagnostics={() => handleSelectShortcut('ultrasonography')}
      />

      {/* Section 03: Floating Glass Diagnostics at a Glance Strip */}
      <DiagnosticsGlanceStrip
        ariaLabel={content.glanceAriaLabel}
        services={content.services}
        activeServiceId={activeServiceId}
        onSelectShortcut={handleSelectShortcut}
      />

      {/* Section 04: Ultrasonography (USG) */}
      <UltrasonographySection
        service={usgService}
        regulatoryNote={content.usgSection.regulatoryHeadingNote}
        statusConfirmationNote={content.usgSection.statusConfirmationNote}
        highlighted={activeServiceId === 'ultrasonography'}
      />

      {/* Section 05: Comprehensive Laboratory Investigations */}
      <LaboratorySection content={content.laboratorySection} />

      {/* Section 06: X-ray */}
      <DigitalXraySection service={xrayService} />

      {/* Section 07: Cardiac Diagnostics — ECG and 2D Echo */}
      <CardiacDiagnosticsSection
        eyebrow={content.cardiacSection.eyebrow}
        heading={content.cardiacSection.heading}
        ecgService={ecgService}
        echoService={echoService}
      />

      {/* Section 08: Pulmonary Function Test (PFT) */}
      <PftSection
        service={pftService}
        conditionsLabel={content.pftSection.conditionsLabel}
      />

      {/* Links to each test's own page */}
      <div className="bg-white py-12">
        <div className="upchar-container">
          <ServiceLinks
            heading={TEST_PAGES_HEADING[language]}
            slugs={DIAGNOSTIC_SERVICE_SLUGS}
            onNavigate={onNavigate}
          />
        </div>
      </div>

      {/* Section 09: Patient Information & Preparation */}
      <PatientPreparationSection
        content={content.preparationSection}
        onContactReception={onContactUs}
      />

      {/* Section 10: Appointment CTA Banner */}
      <DiagnosticsCTA
        content={content.cta}
        onContactUs={onContactUs}
      />
    </div>
  );
};
